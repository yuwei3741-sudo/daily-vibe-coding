// Draw an editorial photograph of the board, not a screenshot of the interface.
import {normalizeTheme} from './wall-materials.js';
const TAU=Math.PI*2;
function rect(ctx,x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}
function random(seed=321){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function gradient(ctx,x,y,w,h,a,b){const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function mix(hex,amount){const v=parseInt(hex.slice(1),16),f=x=>Math.max(0,Math.min(255,Math.round(x+(amount>0?255-x:x)*Math.abs(amount)*Math.sign(amount))));return 'rgb('+[f(v>>16),f(v>>8&255),f(v&255)].join(',')+')'}
function noise(ctx,x,y,w,h,opacity,texture){ctx.save();ctx.globalAlpha=opacity;ctx.globalCompositeOperation='soft-light';if(texture){ctx.fillStyle=ctx.createPattern(texture,'repeat');ctx.fillRect(x,y,w,h)}else{const r=random();for(let i=0;i<12000;i++){ctx.fillStyle=i%2?'#fff':'#111';ctx.fillRect(x+r()*w,y+r()*h,1+r()*2,1+r()*2)}}ctx.restore()}
async function loadTexture(){try{const im=new Image();im.src='./felt-fiber.png';await im.decode();return im}catch(e){return null}}
function material(ctx,x,y,w,h,t,texture){
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 rect(ctx,x,y,w,h,gradient(ctx,x,y,w,h,mix(t.base,.07),mix(t.base,-.10)));
 if(t.material==='circles'){const cw=w*.94/5,ch=h*.94/3,r=Math.min(cw,ch)*.44;ctx.shadowColor='#12233b65';ctx.shadowBlur=2;ctx.shadowOffsetY=2;for(let j=0;j<3;j++)for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(x+w*.03+cw*(i+.5),y+h*.03+ch*(j+.5),r,0,TAU);ctx.fillStyle=t.accent;ctx.fill()}ctx.shadowColor='transparent'}
 else if(t.material==='cork'){const r=random();ctx.globalAlpha=.29;for(let i=0;i<Math.round(w*h/25);i++){ctx.fillStyle=i%3===0?t.accent:mix(t.base,-.24);const x1=x+r()*w,y1=y+r()*h,rad=.7+r()*2.6;ctx.beginPath();ctx.ellipse(x1,y1,rad,rad*.7,r()*TAU,0,TAU);ctx.fill()}ctx.globalAlpha=1}
 else if(t.material==='linen'){ctx.globalAlpha=.18;for(let i=x;i<x+w;i+=4)rect(ctx,i,y,1,h,t.accent);for(let j=y;j<y+h;j+=4)rect(ctx,x,j,w,1,mix(t.base,-.38));ctx.globalAlpha=1}
 else if(t.material==='wood'){const r=random(71);for(let i=0;i<140;i++){ctx.beginPath();ctx.strokeStyle=i%2?t.accent:mix(t.base,-.35);ctx.globalAlpha=.08+r()*.11;ctx.lineWidth=.4+r()*1.8;const yy=y+r()*h;ctx.moveTo(x,yy);ctx.bezierCurveTo(x+w*.28,yy+(r()-.5)*25,x+w*.72,yy+(r()-.5)*20,x+w,yy);ctx.stroke()}ctx.globalAlpha=1}
 else if(t.material==='peg'){const step=24;for(let j=y+12;j<y+h;j+=step)for(let i=x+12;i<x+w;i+=step){ctx.beginPath();ctx.arc(i,j,2.8,0,TAU);ctx.fillStyle=t.accent;ctx.fill();ctx.beginPath();ctx.arc(i,j,.9,0,TAU);ctx.fillStyle='#171d22';ctx.fill()}}
 noise(ctx,x,y,w,h,t.material==='felt'||t.material==='circles'?.56:.22,texture);ctx.restore()
}
export async function photographWall(board,theme){
 const W=board.clientWidth,H=board.clientHeight;if(!W||!H)throw new Error('Board not visible');
 const margin=Math.max(26,Math.min(W,H)*.085),scale=Math.min(3,2400/(W+margin*2),2200/(H+margin*2));
 const c=document.createElement('canvas');c.width=Math.round((W+margin*2)*scale);c.height=Math.round((H+margin*2)*scale);const g=c.getContext('2d');g.scale(scale,scale);
 const tex=await loadTexture();rect(g,0,0,W+2*margin,H+2*margin,gradient(g,0,0,W+2*margin,H+2*margin,'#f5eedb','#c6b392'));noise(g,0,0,W+2*margin,H+2*margin,.16,tex);
 g.save();g.shadowColor='#44372a66';g.shadowBlur=18;g.shadowOffsetX=4;g.shadowOffsetY=8;rect(g,margin,margin,W,H,theme.base);g.restore();
 rect(g,margin+3,margin+3,W,H,'#54473744');material(g,margin,margin,W,H,normalizeTheme(theme),tex);
 // Real pin coordinates and rotation are read from the board. UI controls,
 // tooltips, page counter, film count badges and empty placeholder aren't drawn.
 const pins=Array.from(board.querySelectorAll('.pinPhoto')).sort((a,b)=>Number(getComputedStyle(a).zIndex)-Number(getComputedStyle(b).zIndex));
 await Promise.all(pins.map(async pin=>{const img=pin.querySelector('img');if(img&&!img.complete)try{await img.decode()}catch(e){} }));
 for(const pin of pins){
  const img=pin.querySelector('img');if(!img?.naturalWidth)continue;
  const st=getComputedStyle(pin),boxW=img.clientWidth,boxH=img.clientHeight;
  if(!boxW||!boxH)continue;
  const fit=Math.min(boxW/img.naturalWidth,boxH/img.naturalHeight),iw=img.naturalWidth*fit,ih=img.naturalHeight*fit;
  const x=margin+pin.offsetLeft,y=margin+pin.offsetTop,rot=parseFloat(st.getPropertyValue('--rot'))||0,pc=st.getPropertyValue('--pin').trim()||'#9eb8a3';
  g.save();g.translate(x,y);g.rotate(rot*Math.PI/180);g.shadowColor='#16212888';g.shadowBlur=5;g.shadowOffsetX=3;g.shadowOffsetY=6;g.drawImage(img,-iw/2,-boxH/2,iw,ih);g.shadowColor='transparent';
  const rad=Math.max(4,Math.min(13,W*.011));g.shadowColor='#16212a75';g.shadowBlur=2;g.shadowOffsetY=2;const pg=g.createRadialGradient(-rad*.3,-boxH/2-rad*.4,1,0,-boxH/2,rad);pg.addColorStop(0,'#ffffffe6');pg.addColorStop(.34,pc);pg.addColorStop(1,mix(pc,-.24));g.fillStyle=pg;g.beginPath();g.arc(0,-boxH/2,rad,0,TAU);g.fill();g.restore();
 }
 return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error('Export failed')),'image/png'))
}
