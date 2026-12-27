import { readFile, writeFile } from 'node:fs/promises';
const D='/tmp/claude-0/s/145974620983/scratchpad/barkademy/';
const EP='https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent';
const BASE='Photorealistic photograph of ONE dog only: the exact individual dog in the reference photos, not a generic example of the breed. Copy its real markings, ear carriage, muzzle, coat texture and proportions. Ignore the people, fences, wires, other dogs, bandanas and leashes in the references; no collar. The dog sits on a beige fabric sofa in a warm living room with a lamp, blurred background, 85mm lens, whole head and chest visible, looking near the camera, mouth slightly open. Natural eyes, no flash glow. No text.';
const J={
 malostragos:[['malos-calle','malos-grupo','malos-rio'],'Large mixed-breed, deep reddish-ginger long coat, long narrow snout with GRAYING whitish muzzle and lighter speckled fur around the mouth, large pointed ears tilted outward with dark edges, small amber-brown almond eyes, white patch only on the chest.'],
 soborno:[['soborno-grupo','soborno-cerca'],'Large tricolor mixed-breed: black saddle and back, tan/golden face and legs, white chest blaze and white front paws, FOLDED drooping ears with long shaggy black-and-tan fur (not erect), broad tan face with a little darker shading, brown eyes, black nose.'],
 kala:[['kala-grupo'],'Airedale terrier, curly wiry tan coat, black-grizzled saddle on the back, long rectangular bearded muzzle, small folded V ears, unclipped slightly shaggy look.'],
 motita:[['motita-grupo','motita-cama'],'MINIATURE schnauzer, very small, salt-and-pepper light gray coat, whitish beard, eyebrows and legs, upright pointed ears, compact body. She should look small on the sofa.'],
 molly:[['molly'],'Border collie, dark chocolate-brown/black and white: white blaze between the eyes widening over the muzzle, full white collar and chest, white front legs, dark ears semi-erect, dark brown nose, soft brown eyes.'],
};
await Promise.all(Object.entries(J).map(async([n,[refs,desc]])=>{
 const parts=[]; for(const r of refs) parts.push({inlineData:{mimeType:'image/png',data:(await readFile(D+'real-refs/'+r+'.png')).toString('base64')}});
 parts.push({text:desc+'\n\n'+BASE});
 for(let i=1;i<=5;i++){
  const r=await fetch(EP,{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts}],generationConfig:{responseModalities:['TEXT','IMAGE'],imageConfig:{aspectRatio:'9:16'}}})});
  if(r.ok){const p=(await r.json()).candidates?.[0]?.content?.parts?.find(x=>x.inlineData); if(p){await writeFile(D+'elenco/'+n+'.png',Buffer.from(p.inlineData.data,'base64'));console.log('ok',n);return;}}
  else console.log(n,r.status);
  await new Promise(s=>setTimeout(s,3000*i));
 } console.log('FALLO',n);
}));
