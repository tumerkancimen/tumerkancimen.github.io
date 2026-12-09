#!/usr/bin/env python3
"""
build_docx.py — Yapılandırılmış JSON çeviriyi gerçek Word dipnotları ve
dinamik İçindekiler (TOC) alanı içeren tek bir .docx dosyasına dönüştürür.

Kullanım:
    python3 build_docx.py ceviri.json kitap_cevirisi.docx
    python3 build_docx.py part_01.json part_02.json part_03.json kitap.docx

Birden fazla JSON verilirse sırayla birleştirilir: başlık/ayarlar ilk
dosyadan alınır, tüm "blocks" uç uca eklenir, tüm "footnotes" sözlükleri
birleştirilir (anahtar çakışması hata verir).

Satır içi işaretleme:
    **kalın**   *italik*   ***kalın italik***   [^anahtar] dipnot çağrısı
    \\*  → düz yıldız karakteri

Blok türleri:
    heading (level 1-3), paragraph, bullet_list, numbered_list, table,
    page_break
Paragraf için isteğe bağlı: "align": "left" | "center" | "right" | "justify"
                            "rtl": true  (Arapça vb. sağdan sola paragraf)

Gereksinim: pip install python-docx
"""

import copy
import json
import re
import sys

try:
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
    from docx.opc.constants import RELATIONSHIP_TYPE as RT
    from docx.opc.packuri import PackURI
    from docx.opc.part import Part
    from docx.oxml import parse_xml
    from docx.oxml.ns import qn, nsdecls
    from docx.shared import Pt, Cm
except ImportError:  # pragma: no cover
    sys.exit("HATA: python-docx gerekli → pip install python-docx")

W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
FOOTNOTES_CT = (
    "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml"
)

ALIGN = {
    "left": WD_ALIGN_PARAGRAPH.LEFT,
    "center": WD_ALIGN_PARAGRAPH.CENTER,
    "right": WD_ALIGN_PARAGRAPH.RIGHT,
    "justify": WD_ALIGN_PARAGRAPH.JUSTIFY,
}

FN_REF_RE = re.compile(r"\[\^([^\]\s]+)\]")


# --------------------------------------------------------------------------
# JSON yükleme / birleştirme
# --------------------------------------------------------------------------
def load_inputs(paths):
    merged = None
    for p in paths:
        with open(p, encoding="utf-8") as f:
            data = json.load(f)
        if merged is None:
            merged = {k: v for k, v in data.items() if k not in ("blocks", "footnotes")}
            merged["blocks"] = []
            merged["footnotes"] = {}
        merged["blocks"].extend(data.get("blocks", []))
        for k, v in (data.get("footnotes") or {}).items():
            k = str(k)
            if k in merged["footnotes"]:
                sys.exit(f"HATA: '{k}' dipnot anahtarı birden fazla dosyada var ({p}). "
                         "Benzersiz anahtarlar kullanın (ör. p1_1, p2_1).")
            merged["footnotes"][k] = v
    return merged


# --------------------------------------------------------------------------
# Satır içi işaretleme ayrıştırıcı
# --------------------------------------------------------------------------
def tokenize(text):
    """Metni (tür, değer, kalın, italik) parçalarına ayırır.
    tür: 'text' veya 'fn'."""
    out = []
    bold = italic = False
    buf = []
    i, n = 0, len(text)

    def flush():
        if buf:
            out.append(("text", "".join(buf), bold, italic))
            buf.clear()

    while i < n:
        c = text[i]
        if c == "\\" and i + 1 < n and text[i + 1] in "*[\\":
            buf.append(text[i + 1])
            i += 2
            continue
        if c == "[":
            m = FN_REF_RE.match(text, i)
            if m:
                flush()
                out.append(("fn", m.group(1), bold, italic))
                i = m.end()
                continue
        if text.startswith("***", i):
            flush()
            if bold and italic:
                bold = italic = False
            elif not bold and not italic:
                bold = italic = True
            else:  # yarım kalmış durumları güvenle çöz
                bold, italic = not bold, not italic
            i += 3
            continue
        if text.startswith("**", i):
            flush()
            bold = not bold
            i += 2
            continue
        if c == "*":
            flush()
            italic = not italic
            i += 1
            continue
        buf.append(c)
        i += 1
    flush()
    return out


# --------------------------------------------------------------------------
# Dipnot altyapısı
# --------------------------------------------------------------------------
class Footnotes:
    def __init__(self, doc, texts):
        self.doc = doc
        self.texts = {str(k): v for k, v in (texts or {}).items()}
        self.ids = {}          # anahtar → Word id
        self.next_id = 1
        self._ensure_styles()
        self._ensure_part()

    # --- stiller ---------------------------------------------------------
    def _ensure_styles(self):
        styles = self.doc.styles.element
        existing = {s.get(qn("w:styleId")) for s in styles.findall(qn("w:style"))}
        if "FootnoteText" not in existing:
            styles.append(parse_xml(
                f'<w:style {nsdecls("w")} w:type="paragraph" w:styleId="FootnoteText">'
                '<w:name w:val="footnote text"/><w:basedOn w:val="Normal"/>'
                '<w:link w:val="FootnoteTextChar"/><w:uiPriority w:val="99"/>'
                '<w:unhideWhenUsed/>'
                '<w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/>'
                '<w:jc w:val="both"/></w:pPr>'
                '<w:rPr><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:style>'))
        if "FootnoteTextChar" not in existing:
            styles.append(parse_xml(
                f'<w:style {nsdecls("w")} w:type="character" w:customStyle="1" '
                'w:styleId="FootnoteTextChar"><w:name w:val="Footnote Text Char"/>'
                '<w:link w:val="FootnoteText"/><w:uiPriority w:val="99"/>'
                '<w:rPr><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:style>'))
        if "FootnoteReference" not in existing:
            styles.append(parse_xml(
                f'<w:style {nsdecls("w")} w:type="character" w:styleId="FootnoteReference">'
                '<w:name w:val="footnote reference"/><w:uiPriority w:val="99"/>'
                '<w:unhideWhenUsed/><w:rPr><w:vertAlign w:val="superscript"/></w:rPr>'
                '</w:style>'))

    # --- footnotes.xml parçası ------------------------------------------
    def _ensure_part(self):
        doc_part = self.doc.part
        for rel in doc_part.rels.values():
            if rel.reltype == RT.FOOTNOTES:
                self.part = rel.target_part
                self.root = parse_xml(self.part.blob)
                return
        xml = (
            f'<w:footnotes {nsdecls("w", "r")}>'
            '<w:footnote w:type="separator" w:id="-1"><w:p>'
            '<w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr>'
            '<w:r><w:separator/></w:r></w:p></w:footnote>'
            '<w:footnote w:type="continuationSeparator" w:id="0"><w:p>'
            '<w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr>'
            '<w:r><w:continuationSeparator/></w:r></w:p></w:footnote>'
            '</w:footnotes>'
        )
        self.root = parse_xml(xml)
        self.part = Part(PackURI("/word/footnotes.xml"), FOOTNOTES_CT,
                         b"", doc_part.package)
        doc_part.relate_to(self.part, RT.FOOTNOTES)

        # settings.xml: dipnot ayırıcılarını bildir
        settings = self.doc.settings.element
        if settings.find(qn("w:footnotePr")) is None:
            fp = parse_xml(
                f'<w:footnotePr {nsdecls("w")}>'
                '<w:footnote w:id="-1"/><w:footnote w:id="0"/></w:footnotePr>')
            # şema sırası için uygun bir yere ekle
            anchor = None
            for tag in ("w:endnotePr", "w:compat", "w:rsids", "m:mathPr",
                        "w:themeFontLang", "w:clrSchemeMapping",
                        "w:decimalSymbol", "w:listSeparator"):
                try:
                    anchor = settings.find(qn(tag))
                except KeyError:
                    anchor = None
                if anchor is not None:
                    break
            if anchor is not None:
                anchor.addprevious(fp)
            else:
                settings.append(fp)

    # --- dipnot ekleme ---------------------------------------------------
    def add_reference(self, paragraph, key, bold=False, italic=False):
        key = str(key)
        if key not in self.texts:
            sys.exit(f"HATA: Metinde [^{key}] çağrısı var ama 'footnotes' içinde "
                     f"'{key}' açıklaması yok.")
        if key in self.ids:
            # Aynı dipnota ikinci çağrı: Word'de her çağrı ayrı dipnottur.
            print(f"UYARI: [^{key}] birden fazla kez çağrılmış; her çağrı ayrı "
                  "dipnot olarak eklendi.", file=sys.stderr)
        fid = self.next_id
        self.next_id += 1
        self.ids.setdefault(key, fid)

        run = paragraph.add_run()
        rPr = run._r.get_or_add_rPr()
        rPr.append(parse_xml(f'<w:rStyle {nsdecls("w")} w:val="FootnoteReference"/>'))
        run._r.append(parse_xml(f'<w:footnoteReference {nsdecls("w")} w:id="{fid}"/>'))

        self._write_note(fid, self.texts[key])

    def _write_note(self, fid, text):
        fn = parse_xml(f'<w:footnote {nsdecls("w")} w:id="{fid}"/>')
        paras = str(text).split("\n\n") if text else [""]
        for pi, ptxt in enumerate(paras):
            p = parse_xml(
                f'<w:p {nsdecls("w")}><w:pPr><w:pStyle w:val="FootnoteText"/></w:pPr></w:p>')
            if pi == 0:
                p.append(parse_xml(
                    f'<w:r {nsdecls("w")}><w:rPr><w:rStyle w:val="FootnoteReference"/>'
                    '</w:rPr><w:footnoteRef/></w:r>'))
                p.append(parse_xml(
                    f'<w:r {nsdecls("w")}><w:t xml:space="preserve"> </w:t></w:r>'))
            for kind, val, b, it in tokenize(ptxt):
                if kind == "fn":
                    # Dipnot içinde dipnot Word'de desteklenmez; düz metin bırak.
                    val = f"[^{val}]"
                r = parse_xml(f'<w:r {nsdecls("w")}/>')
                if b or it:
                    rpr = parse_xml(f'<w:rPr {nsdecls("w")}/>')
                    if b:
                        rpr.append(parse_xml(f'<w:b {nsdecls("w")}/>'))
                        rpr.append(parse_xml(f'<w:bCs {nsdecls("w")}/>'))
                    if it:
                        rpr.append(parse_xml(f'<w:i {nsdecls("w")}/>'))
                        rpr.append(parse_xml(f'<w:iCs {nsdecls("w")}/>'))
                    r.append(rpr)
                t = parse_xml(f'<w:t {nsdecls("w")} xml:space="preserve"/>')
                t.text = val
                r.append(t)
                p.append(r)
            fn.append(p)
        self.root.append(fn)

    def finalize(self):
        from lxml import etree
        self.part._blob = etree.tostring(
            self.root, xml_declaration=True, encoding="UTF-8", standalone=True)
        unused = sorted(set(self.texts) - set(self.ids))
        if unused:
            print("UYARI: Şu dipnot açıklamaları metinde hiç çağrılmadı: "
                  + ", ".join(unused), file=sys.stderr)
        return self.next_id - 1


# --------------------------------------------------------------------------
# Belge ayarları
# --------------------------------------------------------------------------
def setup_document(doc, font_name, font_size):
    # Varsayılan dil ve yazı tipi (docDefaults)
    styles = doc.styles.element
    rpr_default = styles.find(qn("w:docDefaults"))
    if rpr_default is None:
        rpr_default = parse_xml(f'<w:docDefaults {nsdecls("w")}/>')
        styles.insert(0, rpr_default)
    rPrDefault = rpr_default.find(qn("w:rPrDefault"))
    if rPrDefault is None:
        rPrDefault = parse_xml(f'<w:rPrDefault {nsdecls("w")}/>')
        rpr_default.insert(0, rPrDefault)
    rPr = rPrDefault.find(qn("w:rPr"))
    if rPr is None:
        rPr = parse_xml(f'<w:rPr {nsdecls("w")}/>')
        rPrDefault.append(rPr)
    for old in rPr.findall(qn("w:lang")):
        rPr.remove(old)
    rPr.append(parse_xml(
        f'<w:lang {nsdecls("w")} w:val="tr-TR" w:eastAsia="en-US" w:bidi="ar-SA"/>'))

    normal = doc.styles["Normal"]
    normal.font.name = font_name
    normal.font.size = Pt(font_size)
    rpr = normal.element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = parse_xml(f'<w:rFonts {nsdecls("w")}/>')
        rpr.insert(0, rfonts)
    for attr in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        rfonts.set(qn(attr), font_name)
    szcs = rpr.find(qn("w:szCs"))
    if szcs is None:
        rpr.append(parse_xml(f'<w:szCs {nsdecls("w")} w:val="{int(font_size*2)}"/>'))
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.15

    # Başlık stillerinde de yazı tipini eşitle
    for name in ("Heading 1", "Heading 2", "Heading 3", "Title", "TOC Heading"):
        try:
            st = doc.styles[name]
        except KeyError:
            continue
        st.font.name = font_name
        r = st.element.get_or_add_rPr()
        rf = r.find(qn("w:rFonts"))
        if rf is None:
            rf = parse_xml(f'<w:rFonts {nsdecls("w")}/>')
            r.insert(0, rf)
        for attr in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
            rf.set(qn(attr), font_name)
        for attr in ("w:asciiTheme", "w:hAnsiTheme", "w:cstheme", "w:eastAsiaTheme"):
            if rf.get(qn(attr)) is not None:
                del rf.attrib[qn(attr)]

    # Sayfa: A4, 2.5 cm kenar boşlukları
    for s in doc.sections:
        s.page_width, s.page_height = Cm(21), Cm(29.7)
        s.left_margin = s.right_margin = Cm(2.5)
        s.top_margin = s.bottom_margin = Cm(2.5)

    # Sayfa numarası (alt bilgi, ortada)
    footer_p = doc.sections[0].footer.paragraphs[0]
    footer_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_field(footer_p, "PAGE", "1")


def add_field(paragraph, instr, placeholder=""):
    r = paragraph.add_run()._r
    r.append(parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="begin" w:dirty="true"/>'))
    r2 = paragraph.add_run()._r
    it = parse_xml(f'<w:instrText {nsdecls("w")} xml:space="preserve"/>')
    it.text = f" {instr} "
    r2.append(it)
    r3 = paragraph.add_run()._r
    r3.append(parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="separate"/>'))
    if placeholder:
        paragraph.add_run(placeholder)
    r4 = paragraph.add_run()._r
    r4.append(parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="end"/>'))


def enable_update_fields(doc):
    settings = doc.settings.element
    if settings.find(qn("w:updateFields")) is None:
        uf = parse_xml(f'<w:updateFields {nsdecls("w")} w:val="true"/>')
        # şema sırasında updateFields, hyphenation/evenAndOddHeaders vb. öncesinde
        # gelir; çoğu okuyucu sıraya toleranslıdır ama güvenli konum seçelim.
        anchor = None
        for tag in ("w:defaultTabStop", "w:autoHyphenation", "w:evenAndOddHeaders",
                    "w:characterSpacingControl", "w:compat"):
            anchor = settings.find(qn(tag))
            if anchor is not None:
                break
        if anchor is not None:
            anchor.addprevious(uf)
        else:
            settings.append(uf)


# --------------------------------------------------------------------------
# Numaralı listeleri her listede 1'den başlatma
# --------------------------------------------------------------------------
class NumberingHelper:
    def __init__(self, doc):
        self.doc = doc
        self.abstract_id = None
        try:
            style = doc.styles["List Number"]
            numPr = style.element.pPr.find(qn("w:numPr"))
            num_id = numPr.find(qn("w:numId")).get(qn("w:val"))
            numbering = doc.part.numbering_part.element
            for num in numbering.findall(qn("w:num")):
                if num.get(qn("w:numId")) == num_id:
                    self.abstract_id = num.find(qn("w:abstractNumId")).get(qn("w:val"))
                    break
            self.numbering = numbering
        except Exception:
            self.numbering = None

    def new_list(self):
        if self.numbering is None or self.abstract_id is None:
            return None
        existing = [int(n.get(qn("w:numId"))) for n in self.numbering.findall(qn("w:num"))]
        new_id = max(existing + [0]) + 1
        num = parse_xml(
            f'<w:num {nsdecls("w")} w:numId="{new_id}">'
            f'<w:abstractNumId w:val="{self.abstract_id}"/>'
            '<w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride>'
            '</w:num>')
        self.numbering.append(num)
        return new_id


# --------------------------------------------------------------------------
# Blok yazıcılar
# --------------------------------------------------------------------------
def fill_paragraph(p, text, fns):
    for kind, val, b, it in tokenize(text or ""):
        if kind == "fn":
            fns.add_reference(p, val, b, it)
        else:
            run = p.add_run(val)
            if b:
                run.bold = True
                run._r.get_or_add_rPr().append(parse_xml(f'<w:bCs {nsdecls("w")}/>'))
            if it:
                run.italic = True
                run._r.get_or_add_rPr().append(parse_xml(f'<w:iCs {nsdecls("w")}/>'))


def set_rtl(p):
    pPr = p._p.get_or_add_pPr()
    pPr.insert(0, parse_xml(f'<w:bidi {nsdecls("w")}/>'))
    for r in p.runs:
        r._r.get_or_add_rPr().append(parse_xml(f'<w:rtl {nsdecls("w")}/>'))


def add_toc(doc, title):
    if title:
        try:
            h = doc.add_paragraph(title, style="TOC Heading")
        except KeyError:
            h = doc.add_paragraph()
            h.add_run(title).bold = True
    p = doc.add_paragraph()
    add_field(p, 'TOC \\o "1-3" \\h \\z \\u',
              "İçindekiler tablosunu güncellemek için sağ tıklayıp "
              "\"Alanı Güncelleştir\" seçin.")
    pb = doc.add_paragraph()
    pb.add_run().add_break(WD_BREAK.PAGE)


def build(data, out_path):
    doc = Document()
    setup_document(doc, data.get("font", "Times New Roman"),
                   float(data.get("font_size", 12)))
    fns = Footnotes(doc, data.get("footnotes"))
    numbering = NumberingHelper(doc)
    default_align = ALIGN.get(data.get("align", "justify"), WD_ALIGN_PARAGRAPH.JUSTIFY)

    if data.get("title"):
        t = doc.add_paragraph(style="Title")
        fill_paragraph(t, data["title"], fns)
        t.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if data.get("subtitle"):
        try:
            st = doc.add_paragraph(style="Subtitle")
        except KeyError:
            st = doc.add_paragraph()
        fill_paragraph(st, data["subtitle"], fns)
        st.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for r in st.runs:
            r.italic = True

    if data.get("include_toc"):
        if data.get("title") or data.get("subtitle"):
            doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
        add_toc(doc, data.get("toc_title", "İçindekiler"))
        enable_update_fields(doc)

    counts = {}
    for idx, blk in enumerate(data.get("blocks", [])):
        btype = blk.get("type")
        counts[btype] = counts.get(btype, 0) + 1

        if btype == "heading":
            level = int(blk.get("level", 1))
            level = min(max(level, 1), 3)
            h = doc.add_paragraph(style=f"Heading {level}")
            fill_paragraph(h, blk.get("text", ""), fns)
            if blk.get("rtl"):
                set_rtl(h)

        elif btype == "paragraph":
            p = doc.add_paragraph()
            fill_paragraph(p, blk.get("text", ""), fns)
            p.alignment = ALIGN.get(blk.get("align"), default_align)
            if blk.get("rtl"):
                set_rtl(p)
                if not blk.get("align"):
                    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT

        elif btype == "bullet_list":
            for item in blk.get("items", []):
                p = doc.add_paragraph(style="List Bullet")
                fill_paragraph(p, item, fns)

        elif btype == "numbered_list":
            num_id = numbering.new_list()
            for item in blk.get("items", []):
                p = doc.add_paragraph(style="List Number")
                if num_id is not None:
                    pPr = p._p.get_or_add_pPr()
                    pPr.append(parse_xml(
                        f'<w:numPr {nsdecls("w")}><w:ilvl w:val="0"/>'
                        f'<w:numId w:val="{num_id}"/></w:numPr>'))
                fill_paragraph(p, item, fns)

        elif btype == "table":
            headers = blk.get("headers") or []
            rows = blk.get("rows") or []
            ncols = max([len(headers)] + [len(r) for r in rows] + [1])
            table = doc.add_table(rows=0, cols=ncols)
            table.style = "Table Grid"
            if headers:
                cells = table.add_row().cells
                for i in range(ncols):
                    cp = cells[i].paragraphs[0]
                    fill_paragraph(cp, headers[i] if i < len(headers) else "", fns)
                    for r in cp.runs:
                        r.bold = True
                # başlık satırını her sayfada tekrarla
                trPr = table.rows[0]._tr.get_or_add_trPr()
                trPr.append(parse_xml(f'<w:tblHeader {nsdecls("w")}/>'))
            for row in rows:
                cells = table.add_row().cells
                for i in range(ncols):
                    fill_paragraph(cells[i].paragraphs[0],
                                   row[i] if i < len(row) else "", fns)
            doc.add_paragraph()

        elif btype == "page_break":
            doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

        else:
            sys.exit(f"HATA: {idx}. blokta bilinmeyen tür: {btype!r}")

    n_fn = fns.finalize()
    doc.save(out_path)

    summary = ", ".join(f"{k}: {v}" for k, v in counts.items())
    print(f"OK → {out_path}")
    print(f"   Bloklar: {summary or 'yok'}")
    print(f"   Word dipnotu: {n_fn}")
    print(f"   İçindekiler alanı: {'var' if data.get('include_toc') else 'yok'}")


def main(argv):
    if len(argv) < 3 or not argv[-1].lower().endswith(".docx"):
        sys.exit(__doc__)
    inputs, out = argv[1:-1], argv[-1]
    data = load_inputs(inputs)
    build(data, out)


if __name__ == "__main__":
    main(sys.argv)
