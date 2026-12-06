"""Find CSS declarations that are always overridden later by an identical selector in the same at-rule context.
Usage: python3 dead.py <cssdir> [--apply]"""
import sys,os,glob,re,json
D=sys.argv[1];APPLY='--apply' in sys.argv
files=sorted(glob.glob(os.path.join(D,'*.css')))
UNSAFE=re.compile(r'dvh|svh|lvh|dvw|svw|lvw|color-mix|clamp\(|min\(|max\(|env\(|-webkit-|-moz-|oklch|oklab|\blch\(|\blab\(|hwb\(|round\(|light-dark|cq[whib]|\brlh\b|\blh\b|fit-content\(|anchor|text-wrap|@')
def parse(txt):
    """yield (ctx, selector, decls[(prop,val,imp,start,end)], rule_start, rule_end)"""
    out=[];i=0;n=len(txt);stack=[]  # stack of (kind,prelude)
    def skip_ws_comments(j):
        while j<n:
            if txt.startswith('/*',j):
                k=txt.find('*/',j+2);j=n if k<0 else k+2
            elif txt[j].isspace():j+=1
            else:break
        return j
    def read_prelude(j):
        s=j;depth=0
        while j<n:
            c=txt[j]
            if txt.startswith('/*',j):k=txt.find('*/',j+2);j=k+2;continue
            if c in '"\'':k=j+1
            if c in '"\'':
                q=c;j+=1
                while j<n and txt[j]!=q:
                    if txt[j]=='\\':j+=1
                    j+=1
                j+=1;continue
            if c=='(':depth+=1
            elif c==')':depth-=1
            elif depth==0 and c in '{;}':return s,j
            j+=1
        return s,j
    def read_block_decls(j):
        """j after '{' ; return list of decls and index after matching '}'"""
        decls=[];
        while True:
            j=skip_ws_comments(j)
            if j>=n:return decls,j
            if txt[j]=='}':return decls,j+1
            s=j;depth=0;bd=0
            while j<n:
                c=txt[j]
                if txt.startswith('/*',j):k=txt.find('*/',j+2);j=k+2;continue
                if c in '"\'':
                    q=c;j+=1
                    while j<n and txt[j]!=q:
                        if txt[j]=='\\':j+=1
                        j+=1
                    j+=1;continue
                if c in '([':depth+=1
                elif c in ')]':depth-=1
                elif c=='{':bd+=1
                elif c=='}':
                    if bd==0 and depth==0:break
                    bd-=1
                elif c==';' and depth==0 and bd==0:break
                j+=1
            raw=txt[s:j];end=j+1 if j<n and txt[j]==';' else j
            if ':' in raw and '{' not in raw:
                p,v=raw.split(':',1);p=p.strip();v=v.strip();imp=False
                m=re.search(r'!\s*important\s*$',v,re.I)
                if m:imp=True;v=v[:m.start()].strip()
                decls.append((p if p.startswith('--') else p.lower(),v,imp,s,end))
            else:
                decls.append((None,raw,False,s,end))
            j=end
    def block(j,ctx):
        while True:
            j=skip_ws_comments(j)
            if j>=n:return j
            if txt[j]=='}':return j+1
            s,e=read_prelude(j);pre=txt[s:e].strip();pre=re.sub(r'/\*.*?\*/','',pre,flags=re.S).strip()
            if e>=n:return n
            if txt[e]==';':j=e+1;continue
            if txt[e]=='}':return e+1
            # '{'
            if pre.startswith('@'):
                kw=pre.split()[0].split('(')[0].lower()
                if kw in('@media','@supports','@container','@layer'):
                    j=block(e+1,ctx+(re.sub(r'\s+',' ',pre),))
                else:  # keyframes, font-face, property: skip contents
                    d=0;k=e
                    while k<n:
                        if txt[k]=='{':d+=1
                        elif txt[k]=='}':
                            d-=1
                            if d==0:break
                        k+=1
                    j=k+1
                continue
            decls,j2=read_block_decls(e+1)
            out.append((ctx,re.sub(r'\s+',' ',pre),decls,s,j2))
            j=j2
    block(0,())
    return out
texts={f:open(f,encoding='utf-8').read() for f in files}
seq=[]
for f in files:
    for r in parse(texts[f]):seq.append((f,)+r)
# last occurrence index per key
dead=[]  # (file,start,end)
later={}
for idx in range(len(seq)-1,-1,-1):
    f,ctx,sel,decls,rs,re_=seq[idx]
    for di in range(len(decls)-1,-1,-1):
        p,v,imp,s,e=decls[di]
        if p is None:continue
        k=(ctx,sel,p)
        si,sa=later.get(k,(False,False))
        if si or (sa and not imp):
            dead.append((f,s,e,sel,p,v));continue
        safe=p.startswith('--') or not UNSAFE.search(v)
        if safe:later[k]=(si or imp, True)
print('rules',len(seq),'dead decls',len(dead))
from collections import Counter
print(Counter(os.path.basename(x[0]) for x in dead).most_common(50))
if APPLY:
    byf={}
    for f,s,e,*_ in dead:byf.setdefault(f,[]).append((s,e))
    for f,spans in byf.items():
        t=texts[f]
        for s,e in sorted(spans,reverse=True):t=t[:s]+t[e:]
        # remove now-empty rules  sel{ } (only simple: selector followed by braces with only whitespace/semicolons)
        prev=None
        while prev!=t:
            prev=t
            t=re.sub(r'(^|[}\n;])([ \t]*)([^{}@;\n][^{}@;]*?)\{[\s;]*\}',lambda m:m.group(1)+m.group(2),t)
            t=re.sub(r'@(media|supports)[^{};]*\{\s*\}','',t)
        open(f,'w',encoding='utf-8').write(t)
    print('applied')
