import * as T from './three.module.js';
import {SoftwareRenderer} from './software-renderer.js';
import {FILTERS,PAPERS,COLORS,paperSpec,renderPhoto} from './film-lab.js';
import {initWall,stagePrint,archivePending,getPendingPrint,refreshRollButton,saveRoll,wasCut} from './photo-wall.js?v=walls-20261228';
import {loadWorkspace,storeWorkspace,decodeBlob,canvasBlob} from './progress.js?v=walls-20261228';
import {shutterClick} from './shutter.js';
const $=id=>document.getElementById(id), stage=$('stage'), rand=(()=>{let x=28421;return()=>((x=Math.imul(1664525,x)+1013904223|0)>>>0)/4294967296})(); 
const mobileMedia=matchMedia('(max-width:700px), (max-width:1100px) and (max-height:550px) and (orientation:landscape)');
let mobileLayout=mobileMedia.matches, renderDirty=true, wasVisible=false;
let renderer;try{if(!document.createElement('canvas').getContext('webgl2'))throw new Error('WebGL unavailable');renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});}catch(e){renderer=new SoftwareRenderer();}
renderer.setPixelRatio(Math.min(devicePixelRatio,mobileLayout?1.4:1.65));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.32;renderer.outputColorSpace=T.SRGBColorSpace;stage.append(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color('#e9e5d9');scene.fog=new T.Fog('#e9e5d9',13,36);
const camera=new T.OrthographicCamera(-4,4,3,-3,.01,80);camera.position.set(1.6,2.4,10);camera.lookAt(0,.67,.1);
const hemi=new T.HemisphereLight(0xfff9e9,0x777c77,2.05);scene.add(hemi);
function light(c,i,pos,shadow=false){let l=new T.DirectionalLight(c,i);l.position.set(...pos);if(shadow){l.castShadow=true;l.shadow.mapSize.set(mobileLayout?1024:2048,mobileLayout?1024:2048);Object.assign(l.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24});l.shadow.normalBias=.025;l.shadow.bias=-.0004;l.shadow.radius=5;}scene.add(l);return l}
light(0xfff5de,3.25,[-4,8,6],true);light(0xe5f3ff,1.65,[6,3,-4]);light(0xffffff,.85,[0,6,-8]);
const floor=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:0xe9e5da,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-8;floor.receiveShadow=true;scene.add(floor);
const rig=new T.Group();scene.add(rig);
let yaw=-.08,pitch=0,targetYaw=-.08,targetPitch=0,transparent=false,held=false,lastX=0,lastY=0,dragged=0;
const mat=(color,roughness=.45,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
const frontBoard=mat(0x243d4a,.63),ivory=mat(0xd5d5c9,.44),white=mat(0xf3f1e5,.32),edge=mat(0xa9ada0,.5),black=mat(0x202522,.68),dark=mat(0x30362e,.44),rubber=mat(0x141c1c,.78),metal=mat(0x999f9d,.3,.76),chrome=mat(0xd9d9ce,.23,.7),copper=mat(0x947044,.43,.7),pcb=mat(0x526b56,.72),red=mat(0xbf4938,.37),shellM=new T.MeshPhysicalMaterial({color:0xeceee1,roughness:.31,metalness:.03,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,clearcoat:.48}),glass=new T.MeshPhysicalMaterial({color:0x122b32,roughness:.13,metalness:.35,clearcoat:1,transparent:true,opacity:.94}),mirror=mat(0xadc5c2,.13,.86),tint=mat(0xa7bbb0,.19,.18,{transparent:true,opacity:.48,depthWrite:false});
function mesh(g,m,x=0,y=0,z=0,p=rig){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!m.transparent;o.receiveShadow=true;p.add(o);return o}
function rbox(w,h,d,r,m,x,y,z,p=rig){const s=new T.Shape(),a=-w/2,b=-h/2; r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.quadraticCurveTo(a+w,b,a+w,b+r);s.lineTo(a+w,b+h-r);s.quadraticCurveTo(a+w,b+h,a+w-r,b+h);s.lineTo(a+r,b+h);s.quadraticCurveTo(a,b+h,a,b+h-r);s.lineTo(a,b+r);s.quadraticCurveTo(a,b,a+r,b);let g=new T.ExtrudeGeometry(s,{depth:d-r*.6,bevelEnabled:true,bevelSegments:renderer.software?1:mobileLayout?2:3,steps:1,bevelSize:r*.3,bevelThickness:r*.3,curveSegments:renderer.software?3:mobileLayout?5:8});g.translate(0,0,-(d-r*.6)/2);return mesh(g,m,x,y,z,p)}
function box(w,h,d,m,x,y,z,p=rig){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p)}
function cyl(r1,r2,dep,m,x,y,z,axis='z',p=rig,segments=64){let o=mesh(new T.CylinderGeometry(r1,r2,dep,renderer.software?Math.min(segments,24):mobileLayout?Math.min(segments,40):segments),m,x,y,z,p);if(axis==='z')o.rotation.x=Math.PI/2;if(axis==='x')o.rotation.z=Math.PI/2;return o}
function tor(r,t,m,x,y,z,p=rig){return mesh(new T.TorusGeometry(r,t,renderer.software?5:mobileLayout?8:10,renderer.software?24:mobileLayout?40:64),m,x,y,z,p)}
function screw(x,y,z,p=rig,axis='z'){let g=new T.Group();p.add(g);g.position.set(x,y,z);if(axis==='y')g.rotation.x=-Math.PI/2; if(axis==='x')g.rotation.y=Math.PI/2;cyl(.046,.046,.035,chrome,0,0,0,'z',g,24);box(.048,.009,.005,dark,0,0,.021,g);box(.009,.048,.005,dark,0,0,.021,g)}
// Lower deck and photo ejection slot.
rbox(3.17,.56,2.36,.115,ivory,0,.23,0);rbox(3.04,.27,2.28,.10,dark,0,.045,0);rbox(3.18,.22,2.39,.085,white,0,.49,0);
for(let x of [-1.19,1.19])for(let z of [-.81,.81])rbox(.38,.08,.35,.035,rubber,x,-.075,z);
rbox(2.62,.18,.09,.045,black,0,.31,1.195);rbox(2.46,.048,.12,.017,metal,0,.383,1.225);rbox(2.43,.036,.14,.015,rubber,0,.244,1.225);
for(let i=0;i<20;i++)box(.015,.016,.025,edge,-1.18+i*.124,.26,1.30);
screw(-1.41,.31,1.202);screw(1.41,.31,1.202);
// Inner frame, open instrument architecture.
for(const x of [-1.43,1.43]){rbox(.12,1.33,2.11,.04,ivory,x,1.12,0); // replace solid side with perimeter rails and cutaway opening via separate mesh removal
rig.remove(rig.children[rig.children.length-1]);for(const z of [-.99,.93])rbox(.13,1.31,.12,.025,ivory,x,1.14,z);rbox(.13,.11,2.05,.022,ivory,x,1.77,-.015);rbox(.13,.12,2.05,.025,ivory,x,.61,-.015)}
rbox(2.9,.10,2.0,.035,edge,0,.63,-.02);rbox(2.63,.10,1.73,.025,pcb,0,.73,-.06);
for(let i=0;i<40;i++){let x=-1.23+rand()*2.46,z=-.82+rand()*1.6;box(.025+rand()*.11,.027,.04+rand()*.025,copper,x,.804,z);if(i%3===0)box(.12,.055,.1,dark,x,.82,z)}
for(let i=0;i<10;i++){let x=-1.14+i*.25;box(.015,.012,1.1,copper,x,.787,-.12)}for(let i=0;i<5;i++)box(2.26,.012,.013,copper,0,.79,-.64+i*.12);
rbox(.60,.16,.60,.025,black,-.84,.9,-.48);for(let i=0;i<10;i++){box(.055,.04,.095,metal,-1.12+i*.061,.853,-.83);box(.055,.04,.095,metal,-1.12+i*.061,.853,-.12)}
// Film cassette, optical mirror and circuit boards on the back.
rbox(2.02,.18,1.08,.035,black,0,1.38,-.39);rbox(1.78,.08,.96,.025,white,0,1.49,-.39);
for(let i=0;i<5;i++)rbox(1.70,.017,.92,.011,white,0,1.54+i*.022,-.39);
rbox(1.83,.085,1.1,.04,mirror,0,1.06,.04).rotation.x=-.48;for(let x of [-.99,.99])rbox(.085,.12,1.4,.015,metal,x,1.13,0);
rbox(2.66,.53,.09,.025,pcb,0,1.12,-.91);for(let i=0;i<13;i++){let x=-1.16+i*.185;box(.08,.13,.075,(i%3===0?chrome:dark),x,1.15,-.84)}
for(let i=0;i<4;i++){let x=1.13-i*.14;cyl(.045,.045,.19,chrome,x,.99,-.66,'y',rig,24)}
const rollers=[];for(let i=0;i<2;i++){let g=new T.Group();rig.add(g);g.position.set(0,.63+i*.20,.91);let roll=cyl(.093,.093,2.31,i?rubber:chrome,0,0,0,'x',g);for(let j=0;j<22;j++){let a=j*Math.PI*2/22;box(2.22,.009,.009,i?edge:metal,0,Math.cos(a)*.095,Math.sin(a)*.095,g)}rollers.push(g)}
const gears=[];function gear(x,y,z,r,n){let g=new T.Group();rig.add(g);g.position.set(x,y,z);cyl(r*.87,r*.87,.08,white,0,0,0,'x',g,48);cyl(r*.27,r*.27,.1,metal,0,0,0,'x',g,32);for(let i=0;i<n;i++){const a=i*2*Math.PI/n;let q=box(.075,.09,r*.38,white,0,Math.sin(a)*r*.87,Math.cos(a)*r*.87,g);q.rotation.x=-a;}for(let i=0;i<5;i++){let a=i*2*Math.PI/5;let q=cyl(r*.13,r*.13,.083,dark,.004,Math.sin(a)*r*.54,Math.cos(a)*r*.54,'x',g,24)}gears.push(g);return g}
gear(1.15,1.07,.51,.27,16);gear(1.15,.93,.03,.22,14);gear(1.15,1.28,-.26,.30,20);gear(-1.17,1.05,.46,.23,15);gear(-1.17,.88,-.03,.23,15);gear(-1.17,1.25,-.4,.29,18);
// Frosted skin: clear side plates, top with an authentic dark intake slot.
const shells=[];function skin(w,h,d,r,x,y,z){let o=rbox(w,h,d,r,shellM,x,y,z);o.renderOrder=4;shells.push(o);return o}
skin(.075,1.23,2.04,.025,-1.5,1.16,-.015);skin(.075,1.23,2.04,.025,1.5,1.16,-.015);skin(2.94,1.16,.075,.028,0,1.16,-1.03);skin(3.02,.10,1.32,.035,0,1.82,-.33);skin(3.02,.10,.47,.035,0,1.82,.79);rbox(2.20,.045,.16,.017,black,0,1.841,.36);rbox(1.98,.016,.064,.008,rubber,0,1.87,.36);
for(let x of [-1.34,1.34])for(let z of [-.82,.8])screw(x,1.88,z,rig,'y');
// Front fascia and protruding optical lens.
skin(3.01,1.19,.095,.04,0,1.16,1.012);const frontPCB=rbox(2.81,1.03,.10,.045,frontBoard,0,1.15,.985);frontPCB.userData.frontBoard=true;frontPCB.material.transparent=true;for(let i=0;i<22;i++){let x=-1.3+rand()*2.6,y=.68+rand()*.87;box(.06+rand()*.06,.04+rand()*.04,.035,i%3===0?copper:dark,x,y,1.056)}
rbox(1.02,1.06,.13,.045,dark,0,1.24,1.075);cyl(.565,.565,.16,black,0,1.14,1.16);cyl(.505,.53,.16,dark,0,1.14,1.29);cyl(.45,.47,.105,rubber,0,1.14,1.41);
for(let i=0;i<64;i++){let a=i*Math.PI*2/64,q=box(.022,.08,.12,black,Math.sin(a)*.499,1.14+Math.cos(a)*.499,1.30);q.rotation.z=-a}
tor(.436,.017,chrome,0,1.14,1.476);tor(.374,.025,metal,0,1.14,1.473);cyl(.343,.343,.047,glass,0,1.14,1.482);let gl=mesh(new T.SphereGeometry(.326,renderer.software?20:48,renderer.software?12:32),glass,0,1.14,1.487);gl.scale.z=.24;tor(.251,.016,mat(0x526967,.21,.45),0,1.14,1.506);cyl(.143,.143,.045,black,0,1.14,1.51);gl=mesh(new T.SphereGeometry(.13,renderer.software?16:32,renderer.software?10:24),glass,0,1.14,1.535);gl.scale.z=.32;
const gleam=mesh(new T.SphereGeometry(.1,24,16),mat(0xb5d5c6,.25,.1,{transparent:true,opacity:.42,depthWrite:false}),-.117,1.29,1.55);gleam.scale.set(.68,.37,.18);gleam.rotation.z=-.4;
rbox(.45,.69,.14,.045,black,-1.04,1.39,1.10);rbox(.36,.59,.09,.024,chrome,-1.04,1.39,1.194);rbox(.31,.52,.045,.02,white,-1.04,1.39,1.25);for(let i=0;i<22;i++)box(.26,.009,.017,edge,-1.04,1.15+i*.022,1.28);
rbox(.49,.28,.155,.032,black,.98,1.53,1.13);rbox(.35,.16,.07,.016,tint,.98,1.53,1.236);rbox(.21,.11,.048,.01,glass,.98,1.53,1.277);
cyl(.112,.112,.085,black,-1.05,.80,1.107);const shutter=cyl(.128,.128,.095,red,-1.05,.80,1.162);shutter.userData.shutter=true;
rbox(.40,.22,.052,.020,ivory,0,.525,1.213);for(let i=0;i<5;i++)box(.057,.20,.025,mat([0xe5523d,0xe3a93b,0xe3cc62,0x66976d,0x557d9e][i],.47),-.13+i*.063,.525,1.246);
rbox(.39,.11,.075,.025,black,1.10,.80,1.115);cyl(.037,.037,.037,mat(0x91b96a,.35,0,{emissive:0x709d45,emissiveIntensity:.6}),1.10,.80,1.176);for(let x of [-1.39,1.39])screw(x,.72,1.1);
for(let i=0;i<9;i++)box(.027,.12,.027,edge,1.19+i*.024,.62,1.12);
const lensGlint=mesh(new T.SphereGeometry(.045,20,12),mat(0x73bb97,.23,.1,{transparent:true,opacity:.75,depthWrite:false}),.05,1.09,1.55);lensGlint.scale.set(.75,.43,.19);const rearView=rbox(.55,.26,.10,.023,black,.98,1.55,-1.10);rbox(.29,.13,.06,.012,tint,.98,1.55,-1.166);rbox(2.1,.11,.08,.018,ivory,0,.91,-1.09);for(let i=0;i<14;i++)box(.095,.04,.02,dark,-.96+i*.146,.91,-1.14);
// Local image development: no upload or remote storage. 
const W=640,H=454,PH=418,PW=528;
let format='film',lastPaper='square',paperColor='#f6f1e2',strength=.78;
let original,selected=0,frames=[],busy=true,active=null,strip=null,cutting=null,pendingMesh=null,toastTimer,sourceName='sample';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function makePhoto(img,mode=selected,power=strength,paper=format,color=paperColor,scale=1){return renderPhoto(img,mode,power,paper,color,scale)}
let photos=[],chosenIndex=-1;original=null;let restoring=true,persistQueue=Promise.resolve(),settingsTimer=0;
function emptyPreview(){const c=canvas(640,454),g=c.getContext('2d');g.fillStyle='#d4d0c4';g.fillRect(0,0,640,454);g.strokeStyle='#a3a096';g.lineWidth=3;g.strokeRect(180,115,280,224);g.beginPath();g.moveTo(320,175);g.lineTo(320,279);g.moveTo(268,227);g.lineTo(372,227);g.stroke();return c}
// Film thumbnails are cached so sliding the filter strength never regenerates
// every imported image. Preserve shelf scroll when the active image changes.
function thumbnail(p,isChosen){
 const key=isChosen?[selected,strength,format,paperColor].join('|'):'base';
 if(key==='base'){if(!p.baseThumb)p.baseThumb=makePhoto(p.img,0,.78,'film',paperColor,.25).toDataURL('image/jpeg',.86);return p.baseThumb}
 if(p.thumbKey!==key){p.thumbKey=key;p.thumb=makePhoto(p.img,selected,strength,format,paperColor,.25).toDataURL('image/jpeg',.86)}
 return p.thumb
}
function refresh(){
 const list=$('photoList'),left=list.scrollLeft,top=list.scrollTop;
 document.querySelector('.photoShelf').classList.toggle('emptyShelf',!photos.length);
 $('deleteSource').hidden=chosenIndex<0||!photos[chosenIndex];
 list.replaceChildren(...photos.map((p,i)=>{
  const b=document.createElement('button'),im=document.createElement('img');
  b.className='photoItem';b.setAttribute('aria-label','照片 '+(i+1)+' '+p.name);b.setAttribute('aria-pressed',i===chosenIndex);b.title=p.name;im.alt=p.name;im.draggable=false;b.draggable=!mobileLayout;im.src=thumbnail(p,i===chosenIndex);b.append(im);
  let drag=null,ghost=null,suppress=false;
  const clean=()=>{ghost?.remove();ghost=null;stage.classList.remove('mobile-drop');b.classList.remove('dragging');drag=null};
  const inStage=e=>{const r=stage.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
  b.onclick=()=>{if(!suppress)choosePhoto(i);suppress=false};
  b.ondragstart=e=>{e.dataTransfer.clearData();e.dataTransfer.setData('application/x-instant-film',String(i));e.dataTransfer.setData('text/plain','instant-photo:'+i);e.dataTransfer.effectAllowed='copy';b.classList.add('dragging')};
  b.ondragend=()=>{b.classList.remove('dragging');document.body.classList.remove('drag')};
  b.onpointerdown=e=>{if(!mobileLayout||e.pointerType==='mouse'||busy)return;suppress=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,active:false}};
  b.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,landscape=matchMedia('(orientation:landscape)').matches;
   // A sideways swipe scrolls the portrait shelf; an upward swipe feeds the
   // camera. On the landscape shelf the two gestures exchange axes.
   if(!drag.active){if(landscape?dx>12&&dx>Math.abs(dy)*1.25:dy<-12&&-dy>Math.abs(dx)*1.25){drag.active=true;suppress=true;try{b.setPointerCapture(e.pointerId)}catch(_){};b.classList.add('dragging');ghost=document.createElement('div');ghost.className='touchPhotoGhost';ghost.append(im.cloneNode());document.body.append(ghost)}else return}
   e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';stage.classList.toggle('mobile-drop',inStage(e));
  };
  b.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;const feed=drag.active&&inStage(e);clean();if(feed&&!busy){choosePhoto(i);capture()}};
  b.onpointercancel=clean;
  return b
 }));
 list.scrollLeft=left;list.scrollTop=top;
}
function choosePhoto(i){if(!photos[i])return;chosenIndex=i;original=photos[i].img;refresh();if(!$('lab').hidden){buildFilterGrid();updateLabPreview()}saveProgress()}
function deleteSelectedSource(){
 if(busy){toast('请等待出片完成');return}
 if(chosenIndex<0||!photos[chosenIndex])return;
 const index=chosenIndex;
 photos.splice(index,1);
 if(photos.length)choosePhoto(Math.min(index,photos.length-1));
 else {chosenIndex=-1;original=null;refresh();if(!$('lab').hidden){buildFilterGrid();updateLabPreview()}saveProgress()}
 toast('素材已删除');
 if(!photos.length)$('upload').focus();else $('deleteSource').focus();
}
$('deleteSource').onclick=deleteSelectedSource;
refresh();
function toast(s){clearTimeout(toastTimer);$('status').textContent=s;$('status').classList.add('show');toastTimer=setTimeout(()=>$('status').classList.remove('show'),2300)}
function readFile(file){if(restoring)return toast('正在恢复上次进度');if(!file||!file.type.startsWith('image/'))return toast('请选择图片');if(file.size>35*1024*1024)return toast('请选择 35 MB 以下的照片');const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{photos.push({img,name:file.name,blob:file});choosePhoto(photos.length-1);if(mobileLayout)requestAnimationFrame(()=>{const list=$('photoList');const b=list.lastElementChild;if(b){list.scrollLeft=Math.max(0,b.offsetLeft+b.offsetWidth-list.clientWidth);list.scrollTop=Math.max(0,b.offsetTop+b.offsetHeight-list.clientHeight)}});URL.revokeObjectURL(url);toast('照片已装入')};img.onerror=()=>{URL.revokeObjectURL(url);toast('无法读取这张照片')};img.src=url}
$('upload').onclick=()=>$('input').click();$('input').onchange=e=>{for(const file of e.target.files)readFile(file);e.target.value=''};
let depth=0;window.addEventListener('dragenter',e=>{e.preventDefault();depth++;document.body.classList.add('drag')});window.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy'});window.addEventListener('dragleave',e=>{if(--depth<=0){depth=0;document.body.classList.remove('drag')}});window.addEventListener('drop',e=>{e.preventDefault();depth=0;document.body.classList.remove('drag');document.querySelectorAll('.dragging').forEach(b=>b.classList.remove('dragging'));let p=e.dataTransfer.getData('text/plain'),n=e.dataTransfer.getData('application/x-instant-film');if(n!==''||p.startsWith('instant-photo:')){choosePhoto(Number(n!==''?n:p.split(':')[1]));capture()}else if(e.dataTransfer.files.length){for(const file of e.dataTransfer.files)readFile(file)}});
function setFormat(id){if(busy)return;format=paperSpec(id).id;if(format!=='film')lastPaper=format;syncFormat();if(!$('lab').hidden){buildFilterGrid();updateLabPreview()}refresh();saveProgress()}
function syncFormat(){renderDirty=true;const film=format==='film';$('formatSwitch').setAttribute('aria-pressed',String(!film));$('formatSwitch').title=film?'切换拍立得相纸':'切换 135 胶卷';$('formatGlyph').innerHTML=film?'<rect x="5" y="4" width="13" height="17" rx="1"/><path d="M8 7h7v9H8zM19 7l2 1v11l-2 1"/>':'<rect x="5" y="3" width="14" height="18" rx="1"/><rect x="7.5" y="5.5" width="9" height="10" rx=".3"/>'; $('paperDot').classList.toggle('paper',!film);$('paperDot').style.background=paperColor; $('colorArea').hidden=film;document.querySelectorAll('.sheetButton').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.format===format))); if(strip)strip.visible=film;if(pendingMesh)pendingMesh.visible=!film;$('pendingSave').hidden=film||!pendingMesh||!pendingMesh.userData.unsaved;syncRollControls()}
function buildFormatButtons(){$('paperFormats').replaceChildren(...PAPERS.map(p=>{let b=document.createElement('button'),i=document.createElement('i');b.className='sheetButton';b.dataset.format=p.id;b.setAttribute('aria-pressed',String(format===p.id));i.className='sheetIcon '+p.id;b.append(i,document.createTextNode(p.label));b.onclick=()=>setFormat(p.id);return b}))}
function setColor(c){paperColor=c;$('customColor').value=c;document.querySelectorAll('.colorChip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===c)));syncFormat();updateLabPreview();refresh();scheduleProgress()}
function buildColors(){$('paperColors').replaceChildren(...COLORS.map((c,i)=>{let b=document.createElement('button');b.className='colorChip';b.style.setProperty('--paper',c);b.dataset.color=c;b.title=['暖白','纯白','浅粉','青绿','雾蓝','芥末黄','炭黑','玫瑰红'][i];b.setAttribute('aria-label',b.title+'相纸');b.setAttribute('aria-pressed',String(c===paperColor));b.onclick=()=>setColor(c);return b}))}
function buildFilterGrid(){$('filterGrid').replaceChildren(...FILTERS.map((f,i)=>{let b=document.createElement('button'),im=new Image(),t=document.createElement('span');b.className='filterTile';b.title=f.name;b.dataset.filter=i;b.setAttribute('aria-label',f.name);b.setAttribute('aria-pressed',String(selected===i));im.alt='';im.src=(original?makePhoto(original,i,.92,'film',paperColor,.21):emptyPreview()).toDataURL('image/jpeg',.87);t.textContent=f.name;b.append(im,t);b.onclick=()=>{selected=i;document.querySelectorAll('.filterTile').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.filter)===i)));updateLabPreview();refresh();saveProgress()};return b}))}
let previewJob=0;
function updateLabPreview(){cancelAnimationFrame(previewJob);previewJob=requestAnimationFrame(()=>{if($('lab').hidden)return;$('labPhoto').src=(original?makePhoto(original,selected,strength,format,paperColor,.78):emptyPreview()).toDataURL('image/png');$('strengthValue').textContent=Math.round(strength*100)+'%';$('strength').value=Math.round(strength*100)})}
function openLab(){if(busy)return;$('lab').hidden=false;buildFilterGrid();syncFormat();updateLabPreview();$('labClose').focus()}
function closeLab(){$('lab').hidden=true;refresh();$('labOpen').focus()}
buildFormatButtons();buildColors();syncFormat();
$('labOpen').onclick=openLab;$('labClose').onclick=closeLab;$('lab').onclick=e=>{if(e.target===$('lab'))closeLab()};$('formatSwitch').onclick=()=>{if(!busy)setFormat(format==='film'?lastPaper:'film')};
$('strength').oninput=e=>{strength=Number(e.target.value)/100;$('strengthValue').textContent=e.target.value+'%';updateLabPreview();scheduleProgress()};$('strength').onchange=()=>{refresh();saveProgress()};$('customColor').oninput=e=>setColor(e.target.value);$('customColor').onchange=saveProgress;
initWall({empty:()=>{setFormat(lastPaper);openLab()},toast});
$('reset').onclick=()=>{targetYaw=-.08;targetPitch=0;saveProgress()};$('shell').onclick=()=>{transparent=!transparent;$('shell').setAttribute('aria-pressed',transparent);saveProgress()};
const ray=new T.Raycaster(),pointer=new T.Vector2();
stage.addEventListener('pointerdown',e=>{held=true;lastX=e.clientX;lastY=e.clientY;dragged=0;stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(!held)return;let dx=e.clientX-lastX,dy=e.clientY-lastY;dragged+=Math.abs(dx)+Math.abs(dy);targetYaw+=dx*.009;targetPitch=T.MathUtils.clamp(targetPitch+dy*.006,-.45,.40);lastX=e.clientX;lastY=e.clientY});
stage.addEventListener('pointerup',e=>{held=false;saveProgress();if(dragged<7&&!busy){const r=stage.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);let hits=ray.intersectObject(shutter);if(hits.length)capture()}});stage.addEventListener('pointercancel',()=>held=false);stage.addEventListener('dblclick',()=>{targetYaw=-.08;targetPitch=0;saveProgress()});
const path=new T.CatmullRomCurve3([new T.Vector3(0,2.8,.36),new T.Vector3(0,2.15,.36),new T.Vector3(0,1.86,.36),new T.Vector3(0,1.27,.30),new T.Vector3(0,.85,.50),new T.Vector3(0,.55,.94),new T.Vector3(0,.31,1.23),new T.Vector3(0,.18,1.47),new T.Vector3(0,-.32,1.56),new T.Vector3(0,-1.1,1.57)]);
const length=path.getLength(),cardLen=1.54*H/W,cardW=1.54;
// The material travels along one curved guide. s=0 is the slot lip.
let exitD=0,best=Infinity;const lip=new T.Vector3(0,.31,1.23);
for(let i=0;i<=400;i++){let d=length*i/400,q=path.getPointAt(i/400),dist=q.distanceToSquared(lip);if(dist<best){best=dist;exitD=d}}
function pathPoint(d){if(d<0)return path.getPointAt(0).addScaledVector(path.getTangentAt(0),d);if(d>length)return path.getPointAt(1).addScaledVector(path.getTangentAt(1),d-length);return path.getPointAt(d/length)}
function transport(s){return pathPoint(exitD+s)}
function setStripStart(o,start,amount){shapeFilm(o,start+amount,amount,transport)}
function filmMesh(tex,w,rows=40){let geom=new T.PlaneGeometry(w,1,1,rows);let m=new T.MeshStandardMaterial({map:tex,roughness:.78,side:T.DoubleSide,metalness:0});let o=new T.Mesh(geom,m);o.castShadow=true;o.receiveShadow=true;o.userData.width=w;rig.add(o);return o}
function shapeFilm(o,leading,amount,curve=pathPoint){let a=o.geometry.attributes.position,rows=a.count/2-1;for(let i=0;i<=rows;i++){let p=curve(leading-amount*(1-i/rows));for(let j=0;j<2;j++)a.setXYZ(i*2+j,p.x+(j-.5)*(o.userData.width||cardW),p.y,p.z)}a.needsUpdate=true;o.geometry.computeVertexNormals();o.frustumCulled=false}
function texture(c){let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
function disposeFilm(o){if(!o)return;rig.remove(o);o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}
function stripCanvas(newFrame=null){const old=frames.slice(-3).reverse(),count=old.length+(newFrame?1:0),c=canvas(W,H*count),g=c.getContext('2d');if(newFrame)g.drawImage(newFrame,0,0);old.forEach((f,i)=>g.drawImage(f,0,H*(i+(newFrame?1:0))));return c}
async function capture(){if(busy||!$('lab').hidden||!$('wall').hidden||$('gallery').classList.contains('open'))return;if(!original){toast('请先添加照片');$('input').click();return}if(format==='film'&&frames.length>=28)return toast('胶卷已满，请剪断并收藏整卷');busy=true;syncRollControls();shutterClick();$('take').disabled=true;const chosenFormat=format,chosenColor=paperColor,spec=paperSpec(chosenFormat),isPaper=chosenFormat!=='film',width=isPaper?(chosenFormat==='mini'?1.10:chosenFormat==='wide'?1.79:1.49):cardW,feedLen=width*spec.h/spec.w;
 $('flash').classList.add('on');setTimeout(()=>$('flash').classList.remove('on'),80);shutter.position.z=1.128;setTimeout(()=>shutter.position.z=1.162,150);
 try{if(await archivePending()){toast('上一张相纸已收藏');removePendingMesh()}}catch(e){busy=false;$('take').disabled=false;syncRollControls();toast('上一张相纸保存失败，请重试');return}if(pendingMesh)removePendingMesh();
 // Build the full developed image once; no per-frame pixel filtering.
 const styled=makePhoto(original,selected,strength,chosenFormat,chosenColor);
 const develop=isPaper?styled:stripCanvas(styled),count=isPaper?1:develop.height/H,amount=isPaper?feedLen:cardLen*count;
 if(!isPaper){disposeFilm(strip);strip=null}
 const o=filmMesh(texture(develop),width,renderer.software?Math.max(18,Math.min(54,Math.ceil(amount*14))):Math.max(30,Math.ceil(amount*25)));
 active={start:performance.now(),styled,o,format:chosenFormat,color:chosenColor,paper:isPaper,len:feedLen,amount,count};
 setStripStart(o,-feedLen,amount);if(reduced){setStripStart(o,0,amount);finishFrame()}
}
async function finishFrame(){if(!active)return;const current=active,{o,styled,paper,format:shotFormat,color}=current;active=null;renderDirty=true;o.userData.staticFilm=true;
 if(paper){pendingMesh=o;pendingMesh.userData.unsaved=true;syncFormat();try{await stagePrint(styled,shotFormat,color);toast('相纸已出片，下一张自动收藏')}catch(e){console.warn('Stage print failed',e);toast('相纸保存失败，请重试')}}else{frames.push(styled);strip=o;await saveProgress();$('view').disabled=false;$('save').disabled=false}
 busy=false;$('take').disabled=false;syncFormat()}
function removePendingMesh(){if(!pendingMesh)return;rig.remove(pendingMesh);pendingMesh.geometry.dispose();pendingMesh.material.map.dispose();pendingMesh.material.dispose();pendingMesh=null;renderDirty=true;syncFormat()}
function displayPendingMesh(c,kind){removePendingMesh();const width=kind==='mini'?1.10:kind==='wide'?1.79:1.49,h=width*c.height/c.width;pendingMesh=filmMesh(texture(c),width,32);pendingMesh.userData.unsaved=true;setStripStart(pendingMesh,0,h);pendingMesh.userData.staticFilm=true;renderDirty=true;syncFormat()}
$('pendingSave').onclick=async()=>{if(busy)return;busy=true;try{if(await archivePending()){if(pendingMesh)pendingMesh.userData.unsaved=false;syncFormat();toast('已加入收藏夹')}}catch(e){toast('收藏失败，请重试')}finally{busy=false;syncRollControls()}};

function fullRoll(){let c=canvas(W,H*frames.length),g=c.getContext('2d');[...frames].reverse().forEach((f,i)=>g.drawImage(f,0,H*i));return c}
const newRollSession=()=>crypto.randomUUID?.()||Date.now()+'-'+Math.random();
let rollSession=newRollSession();
function rollId(){return 'film-'+rollSession+'-'+frames.length}
// Capture the exact snapshot at invocation; queued writes finish in order.
// Canvas blobs are memoised, so changing a filter doesn't re-encode old frames.
function saveProgress(){
 if(restoring)return Promise.resolve(false);
 clearTimeout(settingsTimer);
 const state={photos:photos.map(p=>({name:p.name,blob:p.blob})),chosenIndex,selected,format,lastPaper,paperColor,strength,rollSession,targetYaw,targetPitch,transparent},captured=frames.slice();
 persistQueue=persistQueue.catch(()=>false).then(async()=>{try{state.frames=await Promise.all(captured.map(canvasBlob));await storeWorkspace(state);return true}catch(e){console.warn('Workspace autosave failed',e);toast('自动保存失败，请检查浏览器存储');return false}});
 return persistQueue;
}
function scheduleProgress(){if(!restoring){clearTimeout(settingsTimer);settingsTimer=setTimeout(saveProgress,180)}}
async function restoreProgress(){
 $('take').disabled=true;$('upload').disabled=true;syncRollControls();
 let saved=null;
 try{
  saved=await loadWorkspace();
  if(saved){
   const restored=await Promise.all((saved.photos||[]).map(async p=>{try{return {...p,img:await decodeBlob(p.blob)}}catch(e){return null}}));
   const selectedItem=restored[saved.chosenIndex];photos=restored.filter(Boolean);chosenIndex=selectedItem?photos.indexOf(selectedItem):photos.length?0:-1;original=chosenIndex>=0?photos[chosenIndex].img:null;
   selected=Math.max(0,Math.min(FILTERS.length-1,Number(saved.selected)||0));format=paperSpec(saved.format||'film').id;lastPaper=paperSpec(saved.lastPaper||'square').id;if(lastPaper==='film')lastPaper='square';paperColor=/^#[0-9a-f]{6}$/i.test(saved.paperColor||'')?saved.paperColor:'#f6f1e2';strength=Number.isFinite(saved.strength)?Math.max(0,Math.min(1,saved.strength)):.78;
   rollSession=typeof saved.rollSession==='string'?saved.rollSession:newRollSession();
   if(saved.frames?.length&&!(await wasCut('film-'+rollSession+'-'+saved.frames.length))){
    frames=(await Promise.all(saved.frames.map(async b=>{try{const im=await decodeBlob(b),c=canvas(im.naturalWidth,im.naturalHeight);c.getContext('2d').drawImage(im,0,0);c._workspaceBlob=b;return c}catch(e){return null}}))).filter(Boolean);
    if(frames.length){const c=stripCanvas(),amount=cardLen*c.height/H;strip=filmMesh(texture(c),cardW,Math.max(30,Math.ceil(amount*20)));setStripStart(strip,0,amount);strip.userData.staticFilm=true}
   }else if(saved.frames?.length){rollSession=newRollSession()}
   if(Number.isFinite(saved.targetYaw))yaw=targetYaw=saved.targetYaw;
   if(Number.isFinite(saved.targetPitch))pitch=targetPitch=saved.targetPitch;
   transparent=Boolean(saved.transparent);$('shell').setAttribute('aria-pressed',String(transparent));$('customColor').value=paperColor;buildColors();
  }
  const r=await getPendingPrint();
  if(r&&!pendingMesh){const im=await decodeBlob(r.blob),c=canvas(im.naturalWidth,im.naturalHeight);c.getContext('2d').drawImage(im,0,0);if(!saved){format=r.format;lastPaper=r.format;paperColor=r.color||paperColor}displayPendingMesh(c,r.format)}
 }catch(e){console.warn('Workspace restore failed',e);toast('恢复进度失败，请检查浏览器存储')}
 finally{restoring=false;busy=false;$('take').disabled=false;$('upload').disabled=false;refresh();syncFormat();renderDirty=true}
}
window.addEventListener('pagehide',()=>{if(settingsTimer)saveProgress()});

function syncRollControls(){
 const has=frames.length>0,film=format==='film';
 $('cutRoll').hidden=!film;$('cutRoll').disabled=busy||!has;
 $('galleryCut').disabled=busy||!has;$('galleryFavorite').disabled=busy||!has;
 $('view').disabled=busy||!has;$('save').disabled=busy||!has;$('gallerySave').disabled=busy||!has;
}
function rollBlob(){return new Promise((resolve,reject)=>{try{fullRoll().toBlob(b=>b?resolve(b):reject(new Error('Film encoding failed')),'image/png')}catch(e){reject(e)}})}
$('galleryFavorite').onclick=async()=>{
 if(busy||!frames.length)return;busy=true;syncRollControls();$('take').disabled=true;
 try{await saveRoll(await rollBlob(),rollId(),frames.length,$('galleryFavorite'))}
 catch(e){toast('胶卷收藏失败，请重试')}
 finally{busy=false;$('take').disabled=false;syncRollControls()}
};
async function finishCut(){
 if(cutting){disposeFilm(cutting.o);cutting=null}
 if(strip){disposeFilm(strip);strip=null}
 frames=[];rollSession=newRollSession();await saveProgress();busy=false;$('take').disabled=false;syncFormat();renderDirty=true;toast('胶卷已剪断并收藏，可继续拍摄');
}
async function cutRoll(){
 if(busy||!frames.length)return;
 busy=true;$('take').disabled=true;syncRollControls();
 try{
  // Persist every developed frame before clearing the camera. A failed save
  // must leave the original continuous roll intact.
  await saveRoll(await rollBlob(),rollId(),frames.length,null,{requirePersistence:true,quiet:true,markCut:true});
  if($('gallery').classList.contains('open'))closeGallery();
  if(strip&&format==='film'&&!reduced){cutting={start:performance.now(),o:strip};strip=null;cutting.o.material.transparent=true;renderDirty=true;}
  else finishCut();
 }catch(e){console.warn('Cut roll failed',e);busy=false;$('take').disabled=false;syncRollControls();toast('胶卷收藏失败，原胶卷仍保留');}
}
$('cutRoll').onclick=cutRoll;$('galleryCut').onclick=cutRoll;
function download(){if(!frames.length)return;fullRoll().toBlob(b=>{if(!b)return;let a=document.createElement('a'),url=URL.createObjectURL(b);a.href=url;a.download='instant-film-'+new Date().toISOString().slice(0,10)+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)},'image/png')}
$('take').onclick=capture;$('save').onclick=download;$('gallerySave').onclick=download;
function openGallery(){if(!frames.length)return;$('roll').replaceChildren(...[...frames].reverse().map((c,i)=>{let img=new Image();img.src=c.toDataURL('image/jpeg',.94);img.alt='照片 '+(i+1);return img}));$('gallery').classList.add('open');$('roll').scrollTop=0;syncRollControls();refreshRollButton($('galleryFavorite'),rollId());$('close').focus()}
function closeGallery(){$('gallery').classList.remove('open');$('view').focus()}
$('view').onclick=openGallery;$('close').onclick=closeGallery;$('gallery').onclick=e=>{if(e.target===$('gallery'))closeGallery()};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('lab').hidden)closeLab();else if(e.key==='Escape'&&$('gallery').classList.contains('open'))closeGallery();else if(e.code==='Space'&&(e.target===document.body||e.target===stage)&&!$('gallery').classList.contains('open')&&$('lab').hidden&&$('wall').hidden){e.preventDefault();capture()}else if(e.key==='ArrowLeft'){targetYaw-=.22;saveProgress()}else if(e.key==='ArrowRight'){targetYaw+=.22;saveProgress()}});
function resize(){
 const next=mobileMedia.matches,changed=next!==mobileLayout;mobileLayout=next;
 const rect=stage.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height),aspect=w/h;
 const view=mobileLayout?Math.max(4.55,4.05/aspect):(aspect<.85?Math.max(5.6,4.35/aspect):5.25);
 camera.left=-view*aspect/2;camera.right=view*aspect/2;camera.top=view/2;camera.bottom=-view/2;camera.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,mobileLayout?1.4:1.65));renderer.setSize(w,h,false);renderDirty=true;
 if(changed)refresh();
}
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
resize();
restoreProgress();

let cameraY=.67,lastFrame=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,Math.max(.001,(now-(lastFrame||now-16))/1000));lastFrame=now;let shown=format==='film'?Math.min(frames.length+(active?1:0),3):(active||pendingMesh?1:0),zoomGoal=shown===0?1:shown===1?.91:shown===2?.82:.70;let targetY=.67-shown*.39;const ease=1-Math.exp(-dt*7.5);cameraY+=(targetY-cameraY)*ease;camera.position.y=2.4+(cameraY-.67);camera.lookAt(0,cameraY,.1);if(Math.abs(camera.zoom-zoomGoal)>.002){camera.zoom+=(zoomGoal-camera.zoom)*ease;camera.updateProjectionMatrix();}yaw+=(targetYaw-yaw)*ease;pitch+=(targetPitch-pitch)*ease;rig.rotation.set(pitch,yaw,0);frontPCB.material.opacity+=((transparent?.18:active?.36:1)-frontPCB.material.opacity)*ease;frontPCB.material.depthWrite=frontPCB.material.opacity>.96;shellM.opacity+=((transparent?.09:active?.24:.42)-shellM.opacity)*ease;
 if(active){const p=Math.min(1,(now-active.start)/2350),e=p*p*(3-2*p);setStripStart(active.o,-active.len*(1-e),active.amount);for(let i=0;i<gears.length;i++)gears[i].rotation.x+=(i%2?-5:6)*dt;for(const r of rollers)r.rotation.x+=5*dt;if(p===1)finishFrame()}
 if(cutting){const t=Math.min(1,(now-cutting.start)/620),e=t*t;cutting.o.position.y=-3.7*e;cutting.o.position.z=.24*t;cutting.o.rotation.z=.10*t;cutting.o.material.opacity=1-Math.pow(t,4);renderDirty=true;if(t>=1)finishCut()}
 const visible=$('lab').hidden&&$('wall').hidden&&!$('gallery').classList.contains('open');
 const moving=!!active||!!cutting||Math.abs(cameraY-targetY)>.0008||Math.abs(camera.zoom-zoomGoal)>.0021||Math.abs(yaw-targetYaw)>.0008||Math.abs(pitch-targetPitch)>.0008||Math.abs(frontPCB.material.opacity-(transparent?.18:active?.36:1))>.002||Math.abs(shellM.opacity-(transparent?.09:active?.24:.42))>.002;
 // Mobile GPU sleeps once the mechanics settle; still render the first frame
 // after a resize, mode change, overlay dismissal or finished exposure.
 if(visible&&(!mobileLayout||moving||renderDirty||!wasVisible)){if(renderer.software)renderer.setMotion(!!active||!!cutting);renderer.render(scene,camera)}
 if(active)renderDirty=true;else if(visible)renderDirty=false;wasVisible=visible;
}
requestAnimationFrame(loop);
