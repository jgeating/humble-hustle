"""Every library against the live version (origin/main), field by field: filled, LOST, changed; and records whose first source moved (it is
the link beside the price). Run it from libraries/ before every release: it caught three bad ones on 2026-12-23."""
import json,subprocess,collections,glob
E=(None,'',[],{}); Q=('sources','progress','drops','derived','field_src','doubts','flags','notes','motor_ref','filled_by')
t=lambda d:max((v for v in d.values() if isinstance(v,list)),key=len)
for b in sorted(glob.glob('*/data/*.json')):
    L=b.split('/')[0]
    if b!=f'{L}/data/{L}.json' or L in('vendors','shops'): continue
    h=subprocess.run(['git','show',f'origin/main:libraries/{b}'],capture_output=True)
    if h.returncode: continue
    o={r['id']:r for r in t(json.loads(h.stdout))}; n={r['id']:r for r in t(json.load(open(b)))}; g=collections.Counter(); l=collections.Counter(); c=collections.Counter(); ex={}
    for i in set(o)&set(n):
        for k in set(o[i])|set(n[i]):
            a,z=o[i].get(k),n[i].get(k)
            if a in E and z not in E: g[k]+=1
            elif a not in E and z in E: l[k]+=1; ex.setdefault(k,(i,str(a)[:50]))
            elif a!=z: c[k]+=1; ex.setdefault(k,(i,str(a)[:50],str(z)[:50]))
    if g or l or c: print(L,len(o),len(n),'gained',dict(g.most_common(12)),'LOST',{k:(v,ex[k]) for k,v in l.items()},'changed',{k:(v,ex[k]) if k not in Q else v for k,v in c.most_common(14)})
    a = t(json.loads(h.stdout)); z = {r['id']: r for r in t(json.load(open(b)))}
    first = lambda r: ((r.get('sources') or [{}])[0] or {}).get('url')
    moved = [r['id'] for r in a if r['id'] in z and first(r) and first(r) != first(z[r['id']])]
    if moved: print('  FIRST SOURCE MOVED', L, len(moved), moved[:8])
