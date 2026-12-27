import { readFile, writeFile } from 'node:fs/promises';
const D='/tmp/claude-0/s/145974620983/scratchpad/barkademy/';
const EP='https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent';
const T=`All reference photos show the SAME individual dog. Photograph this exact dog, not a generic golden or shepherd.
Identity, must match: narrow wedge-shaped head with a LONG straight tapering snout; muzzle clearly GRAYING, pale gray-white around the nose and mouth with small dark speckles, contrasting with the red face; smoky darker shading around small, close, almond-shaped dark amber eyes; LARGE pointed ears set wide apart, both upright and symmetrical but angled OUTWARD, dark-edged, with wispy hair at the base; deep COPPER-RED coat (redder and darker than golden), long silky fur on neck and chest, thick ruff; one narrow irregular white patch low on the chest only; lighter tan paws; big plumed tail; lean adult body.
Realistic photo, natural slightly rough fur, 85mm lens, soft warm lamp light. He sits on a beige fabric sofa in a living room, blurred background, body facing the camera, calm friendly look. No people, leash or collar, no text. `;
const V={a:'Mouth slightly open as if talking.',b:'Mouth open, relaxed, tongue slightly out.',c:'Tighter head-and-chest portrait, mouth slightly open.'};
await Promise.all(Object.entries(V).map(async([k,v])=>{
 const parts=[]; for(const r of ['m-cara','m-frente','m-cuerpo','m-lado']) parts.push({inlineData:{mimeType:'image/png',data:(await readFile(D+'real-refs/'+r+'.png')).toString('base64')}});
 parts.push({text:T+v});
 for(let i=1;i<=3;i++){const r=await fetch(EP,{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts}],generationConfig:{responseModalities:['TEXT','IMAGE'],imageConfig:{aspectRatio:'9:16'}}})});
 const p=r.ok&&(await r.json()).candidates?.[0]?.content?.parts?.find(x=>x.inlineData); if(p){await writeFile(D+`elenco/malos-${k}.png`,Buffer.from(p.inlineData.data,'base64'));console.log('ok',k);return;} console.log(k,r.status); await new Promise(s=>setTimeout(s,3000));}
}));
