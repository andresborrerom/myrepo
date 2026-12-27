import { readFile, writeFile } from 'node:fs/promises';
const D='/tmp/claude-0/s/145974620983/scratchpad/barkademy/';
const EP='https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent';
const T=`All reference photos show the SAME boy, about 8 years old. Make a wholesome photorealistic photo of this exact boy, keeping his real face faithfully: very short dark brown buzz-cut hair with a straight hairline, warm tan skin, large dark brown eyes with long lashes, thick straight eyebrows, small rounded nose, full lips, slightly prominent ears, slim build. Natural skin, daylight, 50mm lens. He wears a plain blue t-shirt and dark shorts. No text or logos. `;
const V={a:[['pepe','pepe-sonrisa','pepe-lado','pepe-serio'],'Head-and-shoulders portrait in a leafy city dog park, blurred background, gentle closed-mouth smile, looking at the camera.'],
 b:[['pepe','pepe-sonrisa','pepe-lado','pepe-serio'],'He sits on the grass of a leafy dog park, laughing with an open smile, upper body visible, looking near the camera.'],
 c:[['pepe','pepe-sonrisa','pepe-lado','pepe-serio'],'He sits on a beige sofa in a warm living room, upper body visible, amused half-smile with raised eyebrows as if reacting to something funny.']};
await Promise.all(Object.entries(V).map(async([k,[refs,v]])=>{
 const parts=[]; for(const r of refs) parts.push({inlineData:{mimeType:'image/png',data:(await readFile(D+'real-refs/'+r+'.png')).toString('base64')}});
 parts.push({text:T+v});
 for(let i=1;i<=3;i++){const r=await fetch(EP,{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts}],generationConfig:{responseModalities:['TEXT','IMAGE'],imageConfig:{aspectRatio:'9:16'}}})});
 const j=r.ok&&await r.json(); const p=j&&j.candidates?.[0]?.content?.parts?.find(x=>x.inlineData); if(p){await writeFile(D+`elenco/pepe-${k}.png`,Buffer.from(p.inlineData.data,'base64'));console.log('ok',k);return;} console.log(k,r.status,j&&j.candidates?.[0]?.finishReason); await new Promise(s=>setTimeout(s,3000));}
}));
