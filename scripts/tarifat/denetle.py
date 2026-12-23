import json,re,glob,os
D=os.path.dirname(os.path.abspath(__file__))
P=json.load(open(D+'/metin.json')); T={}
for f in sorted(glob.glob(D+'/[0-9]*.txt')):
    for l in open(f):
        l=l.rstrip('\n')
        if l.startswith('#'): cur=T.setdefault(int(l[1:]),[])
        elif l.strip(): cur.append(l)
BAB=re.compile(r'^باب\s+(?:ال)?(\S+?)\s*:?$')
HARF='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'
AD=dict(zip('ألف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين صاد ضاد طاء ظاء عين غين فاء قاف كاف لام ميم نون هاء واو ياء'.split(),HARF))
cur_h='ا'
def lines(b):
    global cur_h
    r=[]
    for x in (y.strip() for y in b.split('\n')):
        m=BAB.match(x)
        if m:
            cur_h=AD[m.group(1)]; continue
        if x and not x.startswith('تم كتاب التعريفات'): r.append(x)
    return r
E=[];bad=0
for pid in sorted(T):
    a=lines(P[str(pid)]['b']); t=T[pid]
    if len(a)!=len(t):
        bad+=1; print('UYUMSUZ',pid,'ar',len(a),'tr',len(t))
        for i in range(max(len(a),len(t))): print('  ',(a[i][:38] if i<len(a) else '-'),' || ',(t[i][:38] if i<len(t) else '-'))
        continue
    for x,y in zip(a,t):
        if y=='+': E[-1]['a']+=' '+x; continue
        k,m,d=y.split('|',2); E.append({'k':k,'t':m,'m':d,'a':x,'p':P[str(pid)]['p'],'s':pid,'h':cur_h})
json.dump(E,open(D+'/maddeler.json','w'),ensure_ascii=False,indent=0)
print('madde',len(E),'uyumsuz sayfa',bad,'cevrilen sayfa',len(T))
