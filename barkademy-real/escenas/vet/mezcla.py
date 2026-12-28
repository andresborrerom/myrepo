import wave,json,math
D='/tmp/claude-0/s/145974620983/scratchpad/barkademy/reel2/'
def rd(n):
    w=wave.open(D+f'l{n}.wav'); return w.readframes(w.getnframes())
SR=44100
P={'p1':[(.5,'01','Motita'),(.35,'02','Africa'),(.3,'03','Motita')],'p2':[(.4,'04','Malostragos'),(.25,'05','Motita'),(.9,'06','Africa'),(.7,'07','Malostragos'),(.45,'08','Africa')]}
T={}
for k,seq in P.items():
    b=b''; t=[]
    for gap,n,q in seq:
        b+=b'\0\0'*int(gap*SR); a=len(b)/2/SR; b+=rd(n); t.append((n,q,round(a,2),round(len(b)/2/SR,2)))
    d=len(b)/2/SR; tot=math.ceil(d+.6); b+=b'\0\0'*int((tot-d)*SR)
    w=wave.open(D+k+'.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(b); w.close(); T[k]={'dur':tot,'t':t}; print(k,T[k])
json.dump(T,open(D+'tiempos.json','w'))
