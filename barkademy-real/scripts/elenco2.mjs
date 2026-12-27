import { readFile, writeFile } from 'node:fs/promises';
const D='/tmp/claude-0/s/145974620983/scratchpad/barkademy/';
const EP='https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent';
const SOFA='on a beige fabric sofa in a warm living room with a lamp, blurred background';
const PARK='on the grass of a leafy city dog park with a colorful blurred mural behind, soft late-afternoon light';
const ONE='Photorealistic photograph of ONE animal only: the exact individual in the reference photos, not a generic example of the breed. Copy its real markings, ears, muzzle, coat texture and proportions. Ignore people and other animals in the references. No leash, harness or collar. Whole head and chest visible, looking near the camera, mouth slightly open, 85mm lens. No text. The animal sits ';
const J={
 africa:[['africa-frente','africa-perfil','africa-parque'],'Female GIANT schnauzer, large and sturdy, pure jet black with neutral cool-black highlights and NO brown or reddish tint, SHAGGY wavy grown-out coat, long messy fringe partly covering the eyes, very full long beard, NATURAL DROPPED folded ears hanging at the sides, curly thick leg hair. Not freshly groomed.',ONE+SOFA],
 asia:[['asia-sentada','asia-cerca'],'Young slim shorthaired BLACK CAT, large pointed ears with pale tufts inside, yellow-green eyes, narrow face, long thin tail, a few scattered single white hairs in the coat and a small faint white tuft low on the throat.',ONE+SOFA],
 boxer:[['boxer-cara','boxer-cuerpo'],'Boxer, rich reddish-fawn coat, full black mask reaching around the eyes, deeply wrinkled forehead, natural folded dark ears, heavy jowls, big worried brown eyes. Chest and body are solid reddish-fawn with NO white patch; only the toes are white. Framed as a head-and-chest portrait cropped above the belly, tongue hanging out.',ONE+PARK],
 husky:[['husky'],'All-white husky, short dense coat, upright ears with pink inside, pale ice-blue eyes, pinkish-brown nose, lean, fluffy curled tail.',ONE+PARK],
 golden:[['golden-frente','golden-perfil'],'Pale cream-golden retriever, whitish legs and face, light gold back, faded brownish-pink nose, soft hanging ears, long feathered coat, heavy build.',ONE+PARK],
 doberman:[['doberman'],'Chocolate BROWN and rust doberman (not black), tall cropped erect ears, brown nose, slim long muzzle, rust markings on muzzle and chest.',ONE+PARK],
 'pepe-africa':[['pepe','africa-frente','africa-perfil'],'Photorealistic wholesome family photo of the boy in the first reference kneeling next to the black giant schnauzer of the other references, his arm around her, both cheerful and looking near the camera. Keep the boy\'s real face, age, very short dark hair and brown eyes; he wears a plain blue t-shirt and shorts. The dog is large, shaggy, solid black, with a long fringe, full beard and dropped folded ears.','Setting: '+PARK+'. Natural skin and fur, 50mm lens. No text or logos.'],
};
const only=process.argv.slice(2);
await Promise.all(Object.entries(J).filter(([n])=>!only.length||only.includes(n)).map(async([n,[refs,d,b]])=>{
 const parts=[]; for(const r of refs) parts.push({inlineData:{mimeType:'image/png',data:(await readFile(D+'real-refs/'+r+'.png')).toString('base64')}});
 parts.push({text:d+'\n\n'+b});
 for(let i=1;i<=4;i++){
  const r=await fetch(EP,{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts}],generationConfig:{responseModalities:['TEXT','IMAGE'],imageConfig:{aspectRatio:'9:16'}}})});
  if(r.ok){const j=await r.json();const c=j.candidates?.[0];const p=c?.content?.parts?.find(x=>x.inlineData); if(p){await writeFile(D+'elenco/'+n+'.png',Buffer.from(p.inlineData.data,'base64'));console.log('ok',n);return;} console.log(n,'sin imagen',c?.finishReason,j.promptFeedback?.blockReason);if(i>=2)break;}
  else console.log(n,r.status);
  await new Promise(s=>setTimeout(s,3000*i));
 } console.log('FALLO',n);
}));
