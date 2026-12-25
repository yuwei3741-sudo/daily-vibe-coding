// Original analog-film simulations. No external presets, images or network.
export const FILTERS=[
 {name:'经典负片',code:'35',kind:'classic'}, {name:'斑点撕纸',code:'P',kind:'paper'},
 {name:'丝网印刷',code:'S',kind:'screen'}, {name:'银盐黑白',code:'B/W',kind:'mono'},
 {name:'傻瓜相机',code:'F',kind:'flash'}, {name:'电影胶卷',code:'C',kind:'cine'},
 {name:'钨丝夜景',code:'800',kind:'tungsten'}, {name:'复古 CCD',code:'D',kind:'ccd'},
 {name:'反转片',code:'E',kind:'slide'}, {name:'暖调拍立得',code:'I',kind:'instant'},
 {name:'漏光胶片',code:'L',kind:'leak'}, {name:'柔焦回忆',code:'M',kind:'soft'}
];
export const PAPERS=[
 {id:'film',label:'135 胶卷',w:640,h:454},
 {id:'square',label:'方形相纸',w:540,h:630},
 {id:'mini',label:'Mini 相纸',w:420,h:640},
 {id:'wide',label:'宽幅相纸',w:680,h:470}
];
export const COLORS=['#f6f1e2','#ffffff','#d8b9a7','#a6beb5','#8097b7','#e2c87e','#3a3935','#c58079'];
const clamp=(x,a=0,b=255)=>Math.max(a,Math.min(b,x));
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
export function paperSpec(id){return PAPERS.find(p=>p.id===id)||PAPERS[0]}
function fit(g,img,x,y,w,h){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,k=Math.max(w/iw,h/ih);g.drawImage(img,(iw-w/k)/2,(ih-h/k)/2,w/k,h/k,x,y,w,h)}
function contrast(v,c,mid=128){return (v-mid)*c+mid}
function shade(r,g,b,lum,k){
 switch(k){
 case 'classic':return [r*.86+lum*.14+9,g*.89+lum*.11+4,b*.83+lum*.17-6];
 case 'paper':return [lum*.89+30,lum*.78+38,lum*.60+49];
 case 'screen':return [[29,50,49],[49,82,73],[122,135,102],[192,151,91],[233,188,123],[241,217,167]][clamp(Math.round(lum/51),0,5)];
 case 'mono':{let y=contrast(r*.31+g*.56+b*.13,1.38);return [y+3,y+2,y];}
 case 'flash':{let f=Math.max(0,1-lum/220),h=Math.max(0,lum/255);return [contrast(r,1.16)+18*h+3,contrast(g,1.13)+9+7*f,contrast(b,1.10)-12+5*f];}
 case 'cine':{let lo=Math.pow(1-lum/255,1.6),hi=Math.pow(lum/255,.85);return [contrast(r*.80+lum*.2,1.12)-28*lo+19*hi+7,contrast(g*.87+lum*.13,1.02)+13*lo+4*hi+4,contrast(b*.82+lum*.18,.93)+20*lo-23*hi+9];}
 case 'tungsten':{let lo=1-lum/255,hi=lum/255;return [contrast(r,1.08)-9*lo+20*hi,contrast(g,.98)+1,contrast(b,1.04)+26*lo-17*hi];}
 case 'ccd':return [contrast(r*1.08-lum*.08,1.19)+6,contrast(g*1.15-lum*.15,1.11)+5,contrast(b*1.19-lum*.19,1.06)+14];
 case 'slide':return [contrast(r*1.25-lum*.25,1.3),contrast(g*1.20-lum*.20,1.24),contrast(b*1.19-lum*.19,1.24)+3];
 case 'instant':return [r*.73+lum*.19+29,g*.71+lum*.18+20,b*.68+lum*.18+18];
 case 'leak':return [contrast(r,.92)+11,contrast(g,.88)+5,contrast(b,.88)-8];
 case 'soft':return [r*.81+lum*.12+25,g*.81+lum*.12+23,b*.82+lum*.12+22];
 default:return [r,g,b];
 }
}
export function transformRGB(r,g,b,index,strength,x=0,y=0,noise=0){
 const kind=FILTERS[index]?.kind||'classic',s=clamp(strength,0,1),lum=r*.299+g*.587+b*.114;
 const q=shade(r,g,b,lum,kind),radius=Math.min(1,Math.hypot(x,y)*.78);
 let grain=kind==='mono'?20:kind==='paper'?21:kind==='flash'?15:kind==='ccd'?5:kind==='screen'?4:kind==='tungsten'?16:kind==='soft'?5:10;
 let vignette=kind==='flash'?.39:kind==='cine'?.19:kind==='mono'?.23:kind==='instant'?.09:kind==='leak'?.15:kind==='ccd'?.13:.10;
 if(kind==='flash'){let spot=(1-radius)*12;q[0]+=spot;q[1]+=spot;q[2]+=spot}
 if(kind==='leak'){let l=Math.pow(Math.max(0,1-(x+1)/.72),2)*(.55+.45*Math.sin((y+1)*1.4));q[0]+=120*l;q[1]+=37*l;q[2]-=16*l}
 return [r,g,b].map((v,i)=>clamp(v+s*(q[i]*(1-vignette*radius*radius)+noise*grain-v)));
}
export function renderPhoto(img,index=0,strength=.78,format='film',paperColor='#f6f1e2',scale=1){
 const spec=paperSpec(format),w=Math.max(24,Math.round(spec.w*scale)),h=Math.max(24,Math.round(spec.h*scale)),film=format==='film',kind=FILTERS[index]?.kind||'classic',s=clamp(strength,0,1);
 const c=canvas(w,h),g=c.getContext('2d'),edge=film?Math.round(w*.0875):Math.round(w*.055),top=film?Math.round(h*.035):Math.round(w*.055),bottom=film?top:Math.round(h*.16),pw=w-2*edge,ph=h-top-bottom,p=canvas(pw,ph),q=p.getContext('2d',{willReadFrequently:true});
 fit(q,img,0,0,pw,ph);
 if(kind==='soft'&&s>.005){const blur=canvas(pw,ph),b=blur.getContext('2d');b.filter='blur('+ Math.max(.1,3.3*scale*s)+'px)';b.drawImage(p,0,0);q.globalAlpha=.45*s;q.drawImage(blur,0,0);q.globalAlpha=1}
 let im=q.getImageData(0,0,pw,ph),d=im.data,r=rng(5411);
 if(s>0){
 for(let i=0;i<d.length;i+=4){let pixel=i/4,x=(pixel%pw)/(pw-1)*2-1,y=Math.floor(pixel/pw)/(ph-1)*2-1,noise=(r()-.5)*2;let v=transformRGB(d[i],d[i+1],d[i+2],index,s,x,y,noise);if(kind==='paper'&&r()>.965){v[0]+=(227-v[0])*.66*s;v[1]+=(215-v[1])*.66*s;v[2]+=(188-v[2])*.66*s}d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2]}
 q.putImageData(im,0,0);
 if(kind==='screen'){q.globalCompositeOperation='multiply';q.fillStyle='rgba(32,54,47,'+(.30*s)+')';let k=Math.max(2,5*scale);for(let y=k/2;y<ph;y+=k)for(let x=k/2+(Math.round(y/k)%2?k/2:0);x<pw;x+=k){q.beginPath();q.arc(x,y,k*.23,0,Math.PI*2);q.fill()}q.globalCompositeOperation='source-over'}
 if(['leak','tungsten','classic','flash','mono'].includes(kind)){q.globalAlpha=.44*s;q.fillStyle=kind==='mono'?'#c8c8c0':'#f3e2b6';for(let j=0;j<Math.round(32*scale);j++){let x=r()*pw,y=r()*ph;q.fillRect(x,y,Math.max(.4,r()*2.0*scale),Math.max(.5,r()*3.1*scale))}q.globalAlpha=1}
 }
 g.fillStyle=film?'#22231f':paperColor;g.fillRect(0,0,w,h);
 if(film){g.fillStyle='#f6f2e4';g.fillRect(edge-2,top-2,pw+4,ph+4)}
 else {let texture=g.createLinearGradient(0,0,w,h);texture.addColorStop(0,'#ffffff29');texture.addColorStop(.55,'#ffffff00');texture.addColorStop(1,'#27201514');g.fillStyle=texture;g.fillRect(0,0,w,h);g.fillStyle='#27201535';g.fillRect(edge-1,top-1,pw+2,ph+2)}
 g.save();if(kind==='paper'&&s>.02){let a=Math.max(1,7*scale*s),step=Math.max(3,8*scale);g.beginPath();g.moveTo(edge,top);for(let x=edge;x<edge+pw;x+=step)g.lineTo(x,top+r()*a);for(let y=top;y<top+ph;y+=step)g.lineTo(edge+pw-r()*a,y);for(let x=edge+pw;x>edge;x-=step)g.lineTo(x,top+ph-r()*a);for(let y=top+ph;y>top;y-=step)g.lineTo(edge+r()*a,y);g.closePath();g.clip()}
 g.drawImage(p,edge,top);g.restore();
 if(film){g.fillStyle='#eeeade';let step=Math.max(6,44*scale),bw=Math.max(3,19*scale),bh=Math.max(4,28*scale);for(let y=12*scale;y<h-10*scale;y+=step)for(let x of [15*scale,w-33*scale]){g.beginPath();g.roundRect(x,y,bw,bh,Math.max(1,4*scale));g.fill()}}
 else{g.strokeStyle='#ffffff18';g.lineWidth=1;g.strokeRect(.5,.5,w-1,h-1)}
 return c
}
