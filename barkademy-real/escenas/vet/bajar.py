import json,os,urllib.request,time,sys
D='/tmp/claude-0/s/145974620983/scratchpad/barkademy/reel2/'; H={'Authorization':'Key '+os.environ['BARKADEMY']}
jobs=json.load(open(D+'jobs.json')); t0=time.time(); lim=float(sys.argv[1]) if len(sys.argv)>1 else 80
def get(u): return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=30))
pend=[k for k in jobs if not os.path.exists(D+k+'.mp4') and not jobs[k].get('err')]
while pend and time.time()-t0<lim:
    for k in list(pend):
        try: st=get(jobs[k]['s']).get('status')
        except Exception as e: st='?'
        if st=='COMPLETED':
            try:
                r=get(jobs[k]['r']); u=(r.get('video') or {}).get('url')
                if u: open(D+k+'.mp4','wb').write(urllib.request.urlopen(u,timeout=60).read()); print(k,'listo')
                else: print(k,'sin video',str(r)[:200]); jobs[k]['err']=1
            except urllib.error.HTTPError as e: print(k,'error',e.code,e.read()[:250]); jobs[k]['err']=1
            pend.remove(k)
    if pend: time.sleep(5)
json.dump(jobs,open(D+'jobs.json','w')); print('pendientes:',pend)
