import json,os,urllib.request,base64
from concurrent.futures import ThreadPoolExecutor
B='/tmp/claude-0/s/145974620983/scratchpad/barkademy/'; D=B+'reel2/'
def ref(f): return 'data:audio/mpeg;base64,'+base64.b64encode(open(B+'reel1/'+f,'rb').read()).decode()
R={'africa':ref('en-sweet-dim-1.mp3'),'motita':ref('en-sarcastic-1.mp3')}
L=[('01','motita',"Africa. Your vet is a criminal.",.6),
('02','africa',"Doctor Steve? No way! Doctor Steve gives me cheese.",.5),
('03','motita',"Oh, he gave me cheese too. And while I was chewing... he took my temperature.",.65),
('04','malos',"So? Every vet takes your temperature.",.5),
('05','motita',"Not from the front, he didn't!",.8),
('06','africa',"Wait. There's a front?",.5),
('07','malos',"Africa... how often do you see this guy?",.5),
('08','africa',"Twice a week. I'm not even sick.",.5)]
def go(l):
    n,q,t,ex=l
    try:
        if q=='malos':
            req=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/uveYYwxEmcASWl2p0jsv?output_format=mp3_44100_128',data=json.dumps({'text':t,'model_id':'eleven_multilingual_v2','voice_settings':{'stability':.4,'similarity_boost':.85,'style':.35}}).encode(),headers={'xi-api-key':os.environ['ELEVENLABS_LABS_KEY'],'Content-Type':'application/json'})
            open(D+n+'.mp3','wb').write(urllib.request.urlopen(req,timeout=60).read())
        else:
            req=urllib.request.Request('https://fal.run/fal-ai/chatterbox/text-to-speech',data=json.dumps({'text':t,'audio_url':R[q],'exaggeration':ex}).encode(),headers={'Authorization':'Key '+os.environ['BARKADEMY'],'Content-Type':'application/json'})
            u=json.load(urllib.request.urlopen(req,timeout=80))['audio']['url']; open(D+n+'.wav','wb').write(urllib.request.urlopen(u,timeout=40).read())
        return n,'ok'
    except urllib.error.HTTPError as e: return n,e.code,e.read()[:200]
with ThreadPoolExecutor(3) as ex: print(list(ex.map(go,L)))
