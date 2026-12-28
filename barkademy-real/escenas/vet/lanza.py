import json,os,urllib.request,base64,sys
D='/tmp/claude-0/s/145974620983/scratchpad/barkademy/reel2/'; part=sys.argv[1]; name=sys.argv[2]
def uri(f,m): return f'data:{m};base64,'+base64.b64encode(open(D+f,'rb').read()).decode()
T=json.load(open(D+'tiempos.json'))[part]
TXT={'01':"Africa. Your vet is a criminal.",'02':"Doctor Steve? No way! Doctor Steve gives me cheese.",'03':"Oh, he gave me cheese too. And while I was chewing... he took my temperature.",'04':"So? Every vet takes your temperature.",'05':"Not from the front, he didn't!",'06':"Wait. There's a front?",'07':"Africa... how often do you see this guy?",'08':"Twice a week. I'm not even sick."}
WHO={'Motita':'the tiny gray miniature schnauzer','Africa':'the huge black giant schnauzer','Malostragos':'the copper-red mixed-breed dog'}
ACT={'01':'close-up, indignant, leaning in','02':'close-up, naive and defensive, happy when saying cheese','03':'close-up, outraged, dramatic pause before the last words','04':'close-up, calm, tilts his head','05':'close-up, snaps, scandalized','06':'close-up, slow realization, eyes widen, freezes','07':'close-up, worried, turns toward the black dog','08':'close-up, innocent and cheerful, then slowly looks uneasy'}
shots='\n'.join(f"[{a}s-{b}s] Cut to {ACT[n]}: ONLY {WHO[q]} speaks: \"{TXT[n]}\" The others keep their mouths closed and react." for n,q,a,b in T['t'])
prompt=f"""Photorealistic live-action 1990s multi-camera sitcom scene with three real talking dogs on a cream sofa, in the exact living room of @Image1. Cast, keep identical in every shot: huge shaggy jet-black giant schnauzer with long fringe, full black beard and dropped ears (@Image2); large copper-red mixed-breed dog with graying long muzzle and big outward ears (@Image3); tiny salt-and-pepper gray miniature schnauzer with white beard and UPRIGHT pointed ears (@Image4). Seating: black dog left, tiny gray dog center, red dog right, as in @Image1.
Use @Audio1 as the exact and only dialogue soundtrack: same voices, words and timing, starting at 0s. Lips, jaw and beard move naturally and precisely in sync with @Audio1, like a real animal acting, with expressive eyebrows, head tilts and small gestures.
Quick sitcom cuts between close-ups that match who is talking:
{shots}
Framing: TIGHT close-ups, the speaking dog's head fills most of the frame so the mouth is clearly visible. Big comic acting: strong head tilts, ears and eyebrows moving, leaning toward each other, eye contact between the dogs, stunned looks to each other in the pauses. Never stiff or still.
Real fur, real dog anatomy, the black dog's beard is pure black, bright warm light. No people, no music, no laugh track, no extra words, no text, no subtitles."""
b={'prompt':prompt,'image_urls':[uri(f,'image/jpeg') for f in ('trio.jpg','r-africa.jpg','r-malos.jpg','r-motita.jpg')],'audio_urls':[uri(part+'.mp3','audio/mpeg')],'aspect_ratio':'9:16','resolution':'720p','duration':str(T['dur']),'generate_audio':True}
try: r=json.load(urllib.request.urlopen(urllib.request.Request('https://queue.fal.run/bytedance/seedance-2.6/flash/reference-to-video',data=json.dumps(b).encode(),headers={'Authorization':'Key '+os.environ['BARKADEMY'],'Content-Type':'application/json'}),timeout=90))
except urllib.error.HTTPError as e: print(e.code,e.read()[:400]); sys.exit(1)
f=D+'jobs.json'; j=json.load(open(f)) if os.path.exists(f) else {}; j[name]={'s':r['status_url'],'r':r['response_url']}; json.dump(j,open(f,'w')); print(name,'ok')
