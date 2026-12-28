const $=id=>document.getElementById(id);
const DB='instant-film-wall-v1',STORE='prints',PER=12;
const positions=[[12,19,-5],[36,21,4],[57,20,-4],[82,18,6],[19,50,5],[42,47,-6],[67,48,4],[88,53,-5],[15,80,7],[40,80,-4],[64,81,3],[85,81,-7]];
const mobile=[[19,15,-6],[80,39,4],[51,61,-4],[82,15,6],[19,39,-5],[51,15,5],[19,61,-5],[19,84,7],[51,84,-4],[81,61,4],[81,84,-7],[51,39,5]];
const pins=['#dfadab','#91a9a0','#c1b9a2','#ad747d','#71898c','#edc8b1'];
let records=[],pending=null,db=null,page=0,lightRecord=null,previousFocus=null,onEmpty=null,notify=()=>{},ready=null;
function openDB(){return new Promise((resolve,reject)=>{let req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:'id'})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function query(){return new Promise((resolve,reject)=>{let req=db.transaction(STORE,'readonly').objectStore(STORE).getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function storeRecord(r){return new Promise((resolve,reject)=>{let tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(r);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
function dataURL(blob){return new Promise((resolve,reject)=>{let f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=()=>reject(f.error);f.readAsDataURL(blob)})}
function saveBlob(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function update(newId=null){const total=Math.max(1,Math.ceil(records.length/PER));page=Math.min(Math.max(0,page),total-1);const slice=records.slice(page*PER,(page+1)*PER);$('pinLayer').replaceChildren(...slice.map((r,i)=>{
 const p=positions[i],m=mobile[i],b=document.createElement('button'),img=new Image(),shape=r.format,w=shape==='film'?10.5:shape==='mini'?8.7:shape==='wide'?15.2:12.5;const mw=shape==='film'?21:shape==='mini'?19:shape==='wide'?29:24;
 b.className='pinPhoto'+(shape==='film'?' pinFilm':'')+(r.id===newId?' new':'');b.setAttribute('aria-label',(shape==='film'?'查看胶卷 ':'查看相纸 ')+(page*PER+i+1));b.title=shape==='film'?'查看完整胶卷':'查看相纸';img.src=r.url;img.alt=shape==='film'?'已钉在墙上的胶卷':'已钉在墙上的相纸';img.draggable=false;b.append(img);
 if(shape==='film'){const count=document.createElement('span');count.className='filmPinCount';count.setAttribute('aria-hidden','true');count.textContent=r.count?r.count+' 张':'';b.append(count);const updateCount=()=>{const n=r.count||Math.max(1,Math.round(img.naturalHeight/img.naturalWidth*640/454));count.textContent=n+' 张';b.title='查看完整胶卷 · '+n+' 张';b.setAttribute('aria-label','查看胶卷 '+(page*PER+i+1)+'，共 '+n+' 张')};if(img.complete&&img.naturalWidth)updateCount();else img.addEventListener('load',updateCount,{once:true})}

 // A natural, asymmetric placement: formats vary in scale, angle and pin color.
 b.style.setProperty('--x',(r.x??p[0])+'%');b.style.setProperty('--y',(r.y??p[1])+'%');b.style.setProperty('--mx',(r.x??m[0])+'%');b.style.setProperty('--my',(r.y??m[1])+'%');b.style.setProperty('--size',w+'%');b.style.setProperty('--msize',mw+'%');b.style.setProperty('--rot',p[2]+'deg');b.style.setProperty('--pin',pins[(page*PER+i)%pins.length]);b.style.setProperty('--stack',String(i+1));let drag=null,moved=false;b.onpointerdown=e=>{if(e.button!==0)return;moved=false;drag={sx:e.clientX,sy:e.clientY};b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(!drag)return;if(!moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<7)return;moved=true;b.classList.add('dragging');const board=$('feltBoard').getBoundingClientRect(),w=b.offsetWidth/board.width*50+2,h=b.offsetHeight/board.height*50+2;r.x=Math.max(w,Math.min(100-w,(e.clientX-board.left)/board.width*100));r.y=Math.max(h,Math.min(100-h,(e.clientY-board.top)/board.height*100));for(const key of ['--x','--mx'])b.style.setProperty(key,r.x+'%');for(const key of ['--y','--my'])b.style.setProperty(key,r.y+'%')};b.onpointerup=b.onpointercancel=()=>{drag=null;b.classList.remove('dragging');if(moved&&db){const {url,...record}=r;storeRecord(record).catch(e=>console.warn('Position save unavailable',e))}};b.onclick=()=>{if(!moved)openLight(r,b);moved=false};return b
 }));$('emptyWall').hidden=records.length!==0;$('wallPages').hidden=total<=1;$('wallPage').textContent=(page+1)+' / '+total;$('wallPrev').disabled=page<=0;$('wallNext').disabled=page>=total-1;}
function refreshFilmCounter(){
 if(!lightRecord||lightRecord.format!=='film')return;
 const img=$('wallLarge'),scroll=$('wallPreviewScroll');
 if(!img.naturalWidth||!img.clientHeight)return;
 const n=lightRecord.count||Math.max(1,Math.round(img.naturalHeight/img.naturalWidth*640/454));
 const frameH=img.clientHeight/n;
 const first=Math.max(1,Math.min(n,Math.floor(scroll.scrollTop/frameH)+1));
 const last=Math.max(first,Math.min(n,Math.ceil((scroll.scrollTop+scroll.clientHeight)/frameH)));
 const label=(first===last?String(first).padStart(2,'0'):String(first).padStart(2,'0')+'–'+String(last).padStart(2,'0'))+' / '+String(n).padStart(2,'0')+' 张';
 if($('wallFilmCount').textContent!==label)$('wallFilmCount').textContent=label;
}
function openLight(record,button){lightRecord=record;previousFocus=button;
 const film=record.format==='film';$('wallFilmCount').hidden=!film;$('wallFilmCount').textContent=film&&record.count?'01 / '+String(record.count).padStart(2,'0')+' 张':'';
 $('wallLarge').onload=refreshFilmCounter;$('wallLarge').src=record.url;$('wallPreviewScroll').classList.toggle('filmPreview',film);for(const [id,label] of [['wallDelete',record.format==='film'?'删除胶卷':'删除相纸'],['wallDownload',record.format==='film'?'下载整条胶卷':'下载这张相纸']]){$(id).title=label;$(id).setAttribute('aria-label',label)}$('wallPreviewScroll').scrollTop=0;$('wallLightbox').hidden=false;$('wallLightClose').focus();requestAnimationFrame(refreshFilmCounter)}
function closeLight(){$('wallLightbox').hidden=true;lightRecord=null;previousFocus?.focus()}
export async function openWall(newId=null){await ready;page=newId?Math.floor(Math.max(0,records.findIndex(x=>x.id===newId))/PER):Math.floor(Math.max(0,records.length-1)/PER);$('wall').hidden=false;update(newId);$('wallClose').focus();if(matchMedia('(max-width:700px), (max-width:1100px) and (max-height:550px) and (orientation:landscape)').matches){requestAnimationFrame(()=>{const wall=$('wall');wall.scrollLeft=records.length?0:Math.max(0,(wall.scrollWidth-wall.clientWidth)/2)})}}
export function closeWall(){$('wall').hidden=true;$('wallEntry').focus()}
// The current print stays at the camera output. Only the next exposure or a
// deliberate bookmark commits it to the wall. Pending prints survive reload.
export async function getPendingPrint(){await ready;return pending}
export async function stagePrint(c,format,color){await ready;const blob=await new Promise(res=>c.toBlob(res,'image/png'));if(!blob)throw Error('No print');const id=crypto.randomUUID?.()||Date.now()+'-'+Math.random(),record={id,format,color,created:Date.now(),blob,pending:true};if(db)await storeRecord(record);pending={...record,url:await dataURL(blob)};return pending}
export async function archivePending(){await ready;if(!pending)return false;const {url,...r}=pending;const record={...r,pending:false};if(db)await storeRecord(record);records.push({...record,url});pending=null;update();return true}
function eraseRecord(id){return new Promise((resolve,reject)=>{if(!db)return resolve();const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
// Import old collection snapshots once; preserve old wall prints and positions.
async function migrateLegacy(list){const legacy=await new Promise((resolve,reject)=>{const req=indexedDB.open('instant-film-favorites-v1',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('favorites'))req.result.createObjectStore('favorites',{keyPath:'id'})};req.onsuccess=()=>{let old=req.result,q=old.transaction('favorites','readonly').objectStore('favorites').getAll();q.onsuccess=()=>{old.close();resolve(q.result)};q.onerror=()=>{old.close();reject(q.error)}};req.onerror=()=>reject(req.error)});for(const x of legacy){if(!x.blob)continue;const id=x.kind==='paper'?x.id.replace(/^paper-/,''):x.id;if(list.some(r=>r.id===id))continue;const r={id,format:x.kind==='film'?'film':x.format||'square',count:x.count,created:x.created,blob:x.blob,pending:false};await storeRecord(r);list.push(r)}}
export async function refreshRollButton(button,id){await ready;const on=records.some(r=>r.id===id);button.setAttribute('aria-pressed',String(on));button.title=on?'已收藏胶卷':'收藏整条胶卷';button.setAttribute('aria-label',button.title)}
export async function saveRoll(blob,id,count,button,{requirePersistence=false,quiet=false}={}){
 await ready;
 if(requirePersistence&&!db)throw new Error('照片墙本地存储不可用');
 if(records.some(r=>r.id===id)){if(button)await refreshRollButton(button,id);if(!quiet)notify('这条胶卷已收藏');return true}
 const r={id,format:'film',count,created:Date.now(),blob,pending:false};
 const url=await dataURL(blob);if(db)await storeRecord(r);records.push({...r,url});
 if(button)await refreshRollButton(button,id);update();if(!quiet)notify('整卷 '+count+' 张已收藏至照片墙');return true
}
export function initWall({empty,toast}){onEmpty=empty;notify=toast;ready=(async()=>{try{db=await openDB();const list=await query();if(!list.some(r=>r.id==='__v4_migrated__')){try{await migrateLegacy(list);await storeRecord({id:'__v4_migrated__',meta:true})}catch(e){console.warn('Legacy favorites migration deferred',e)}}const loaded=await Promise.all(list.filter(r=>!r.meta&&r.blob).sort((a,b)=>a.created-b.created).map(async r=>({...r,url:await dataURL(r.blob)})));records=loaded.filter(r=>!r.pending);pending=loaded.find(r=>r.pending)||null;update()}catch(e){console.warn('Photo wall storage unavailable',e);db=null;update()}})();
 $('wallPreviewScroll').addEventListener('scroll',refreshFilmCounter,{passive:true});window.addEventListener('resize',refreshFilmCounter);$('wallEntry').onclick=()=>openWall();$('wallClose').onclick=closeWall;$('emptyWall').onclick=()=>{closeWall();onEmpty?.()};$('wallPrev').onclick=()=>{page--;update()};$('wallNext').onclick=()=>{page++;update()};$('wallLightClose').onclick=closeLight;$('wallLightbox').onclick=e=>{if(e.target===$('wallLightbox'))closeLight()};$('wallDelete').onclick=async()=>{if(!lightRecord||!confirm(lightRecord.format==='film'?'删除这条胶卷？':'删除这张相纸？'))return;const id=lightRecord.id;try{await eraseRecord(id);records=records.filter(r=>r.id!==id);closeLight();update();notify('已删除')}catch(e){notify('删除失败，请重试')}};$('wallDownload').onclick=()=>{if(lightRecord)saveBlob(lightRecord.blob,(lightRecord.format==='film'?'instant-film-':'instant-print-')+lightRecord.created+'.png')};
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('wallLightbox').hidden){e.stopImmediatePropagation();closeLight()}else if(!$('wall').hidden){e.stopImmediatePropagation();closeWall()}}},true)
}
