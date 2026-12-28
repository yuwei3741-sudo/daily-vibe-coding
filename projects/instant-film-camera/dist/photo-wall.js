import {MATERIALS,defaultTheme,normalizeTheme,applyMaterial} from './wall-materials.js';
import {photographWall} from './wall-export.js';
const $=id=>document.getElementById(id);
const DB='instant-film-wall-v1',STORE='prints',WALL_META='__wall_pages_v8__';
const positions=[[12,19,-5],[36,21,4],[57,20,-4],[82,18,6],[19,50,5],[42,47,-6],[67,48,4],[88,53,-5],[15,80,7],[40,80,-4],[64,81,3],[85,81,-7]];
const mobile=[[19,15,-6],[80,39,4],[51,61,-4],[82,15,6],[19,39,-5],[51,15,5],[19,61,-5],[19,84,7],[51,84,-4],[81,61,4],[81,84,-7],[51,39,5]];
const pins=['#dfadab','#91a9a0','#c1b9a2','#ad747d','#71898c','#edc8b1'];
let records=[],pending=null,db=null,page=0,pages=[defaultTheme()],wallShotBlob=null,wallShotUrl=null,wallShotName='',lightRecord=null,previousFocus=null,onEmpty=null,notify=()=>{},ready=null;
function openDB(){return new Promise((resolve,reject)=>{let req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:'id'})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function query(){return new Promise((resolve,reject)=>{let req=db.transaction(STORE,'readonly').objectStore(STORE).getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function storeRecord(r){return new Promise((resolve,reject)=>{let tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(r);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
function dataURL(blob){return Promise.resolve(URL.createObjectURL(blob))}
function saveBlob(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function currentTheme(){return normalizeTheme(pages[page])}
function savePages(){if(!db)return Promise.resolve(false);return storeRecord({id:WALL_META,meta:true,page,open:!$('wall').hidden,pages:pages.map(normalizeTheme)}).then(()=>true).catch(e=>{console.warn('Wall page save failed',e);notify('墙面设置未能保存，请检查浏览器存储');return false})}
function selectPage(index){if(index<0)return;if(index>=pages.length)pages.push({...currentTheme()});page=Math.min(index,pages.length-1);update();savePages()}
function updateTheme(){const theme=currentTheme();applyMaterial($('feltBoard'),theme);$('boardBase').value=theme.base;$('boardAccent').value=theme.accent;document.querySelectorAll('.boardSwatch').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.material===theme.material)))}
function setTheme(theme){pages[page]=normalizeTheme(theme);updateTheme();savePages()}
function update(newId=null){page=Math.min(Math.max(0,page),pages.length-1);const slice=records.filter(r=>r.wallPage===page),n=slice.length,dense=n>12,cols=Math.ceil(Math.sqrt(n*1.67)),rows=Math.max(1,Math.ceil(n/Math.max(1,cols))),scale=dense?Math.min(1,Math.sqrt(12/n)*.87):1;updateTheme();$('pinLayer').replaceChildren(...slice.map((r,i)=>{
 const p=dense?[7+(i%cols+.5)/cols*86,7+(Math.floor(i/cols)+.5)/rows*86,positions[i%positions.length][2]]:positions[i%positions.length],m=p,b=document.createElement('button'),img=new Image(),shape=r.format,w=(shape==='film'?10.5:shape==='mini'?8.7:shape==='wide'?15.2:12.5)*scale;const mw=(shape==='film'?21:shape==='mini'?19:shape==='wide'?29:24)*scale;
 b.className='pinPhoto'+(shape==='film'?' pinFilm':'')+(r.id===newId?' new':'');b.setAttribute('aria-label',(shape==='film'?'查看胶卷 ':'查看相纸 ')+(i+1));b.title=shape==='film'?'查看完整胶卷':'查看相纸';img.src=r.url;img.alt=shape==='film'?'已钉在墙上的胶卷':'已钉在墙上的相纸';img.draggable=false;b.append(img);
 if(shape==='film'){const count=document.createElement('span');count.className='filmPinCount';count.setAttribute('aria-hidden','true');count.textContent=r.count?r.count+' 张':'';b.append(count);const updateCount=()=>{const n=r.count||Math.max(1,Math.round(img.naturalHeight/img.naturalWidth*640/454));count.textContent=n+' 张';b.title='查看完整胶卷 · '+n+' 张';b.setAttribute('aria-label','查看胶卷 '+(i+1)+'，共 '+n+' 张')};if(img.complete&&img.naturalWidth)updateCount();else img.addEventListener('load',updateCount,{once:true})}

 // A natural, asymmetric placement: formats vary in scale, angle and pin color.
 b.style.setProperty('--x',(r.x??p[0])+'%');b.style.setProperty('--y',(r.y??p[1])+'%');b.style.setProperty('--mx',(r.x??m[0])+'%');b.style.setProperty('--my',(r.y??m[1])+'%');b.style.setProperty('--size',w+'%');b.style.setProperty('--msize',mw+'%');b.style.setProperty('--rot',p[2]+'deg');b.style.setProperty('--pin',pins[i%pins.length]);b.style.setProperty('--stack',String(i+1));let drag=null,moved=false;b.onpointerdown=e=>{if(e.button!==0)return;moved=false;drag={sx:e.clientX,sy:e.clientY};b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(!drag)return;if(!moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<7)return;moved=true;b.classList.add('dragging');const board=$('feltBoard').getBoundingClientRect(),w=b.offsetWidth/board.width*50+2,h=b.offsetHeight/board.height*50+2;r.x=Math.max(w,Math.min(100-w,(e.clientX-board.left)/board.width*100));r.y=Math.max(h,Math.min(100-h,(e.clientY-board.top)/board.height*100));for(const key of ['--x','--mx'])b.style.setProperty(key,r.x+'%');for(const key of ['--y','--my'])b.style.setProperty(key,r.y+'%')};b.onpointerup=b.onpointercancel=()=>{drag=null;b.classList.remove('dragging');if(moved&&db){const {url,...record}=r;storeRecord(record).catch(e=>console.warn('Position save unavailable',e))}};b.onclick=()=>{if(!moved)openLight(r,b);moved=false};return b
 }));$('emptyWall').hidden=slice.length!==0;$('wallPages').hidden=false;$('wallPage').textContent=(page+1)+' / '+pages.length;$('wallPrev').disabled=page<=0;$('wallNext').disabled=false;const nextTitle=page+1>=pages.length?'新建下一面墙':'下一面墙';$('wallNext').title=nextTitle;$('wallNext').setAttribute('aria-label',nextTitle);}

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
 const film=record.format==='film';
 const move=$('wallMove');move.replaceChildren(new Option('移动到…',''),...pages.map((_,i)=>new Option('第 '+(i+1)+' 面墙',String(i))),new Option('新建一面墙',String(pages.length)));move.value='';move.options[page+1].disabled=true;
 $('wallFilmCount').hidden=!film;$('wallFilmCount').textContent=film&&record.count?'01 / '+String(record.count).padStart(2,'0')+' 张':'';
 $('wallLarge').onload=refreshFilmCounter;$('wallLarge').src=record.url;$('wallPreviewScroll').classList.toggle('filmPreview',film);for(const [id,label] of [['wallDelete',record.format==='film'?'删除胶卷':'删除相纸'],['wallDownload',record.format==='film'?'下载整条胶卷':'下载这张相纸']]){$(id).title=label;$(id).setAttribute('aria-label',label)}$('wallPreviewScroll').scrollTop=0;$('wallLightbox').hidden=false;$('wallLightClose').focus();requestAnimationFrame(refreshFilmCounter)}
function closeLight(){$('wallLightbox').hidden=true;lightRecord=null;previousFocus?.focus()}
export async function openWall(newId=null){await ready;if(newId){const record=records.find(x=>x.id===newId);if(record)page=record.wallPage??page;}$('wall').hidden=false;update(newId);savePages();$('wallClose').focus();if(matchMedia('(max-width:700px), (max-width:1100px) and (max-height:550px) and (orientation:landscape)').matches){requestAnimationFrame(()=>{const wall=$('wall');wall.scrollLeft=records.length?0:Math.max(0,(wall.scrollWidth-wall.clientWidth)/2)})}}
export function closeWall(){$('wallStylePanel').hidden=true;$('wallStyle').setAttribute('aria-expanded','false');$('wall').hidden=true;savePages();$('wallEntry').focus()}
// The current print stays at the camera output. Only the next exposure or a
// deliberate bookmark commits it to the wall. Pending prints survive reload.
export async function getPendingPrint(){await ready;return pending}
export async function stagePrint(c,format,color){await ready;const blob=await new Promise(res=>c.toBlob(res,'image/png'));if(!blob)throw Error('No print');const id=crypto.randomUUID?.()||Date.now()+'-'+Math.random(),record={id,format,color,created:Date.now(),blob,pending:true};if(db)await storeRecord(record);pending={...record,url:await dataURL(blob)};return pending}
export async function archivePending(){await ready;if(!pending)return false;const {url,...r}=pending;const record={...r,pending:false,wallPage:page};if(db)await storeRecord(record);records.push({...record,url});pending=null;update();return true}
function eraseRecord(id){return new Promise((resolve,reject)=>{if(!db)return resolve();const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
// Import old collection snapshots once; preserve old wall prints and positions.
async function migrateLegacy(list){const legacy=await new Promise((resolve,reject)=>{const req=indexedDB.open('instant-film-favorites-v1',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('favorites'))req.result.createObjectStore('favorites',{keyPath:'id'})};req.onsuccess=()=>{let old=req.result,q=old.transaction('favorites','readonly').objectStore('favorites').getAll();q.onsuccess=()=>{old.close();resolve(q.result)};q.onerror=()=>{old.close();reject(q.error)}};req.onerror=()=>reject(req.error)});for(const x of legacy){if(!x.blob)continue;const id=x.kind==='paper'?x.id.replace(/^paper-/,''):x.id;if(list.some(r=>r.id===id))continue;const r={id,format:x.kind==='film'?'film':x.format||'square',count:x.count,created:x.created,blob:x.blob,pending:false};await storeRecord(r);list.push(r)}}
export async function refreshRollButton(button,id){await ready;const on=records.some(r=>r.id===id);button.setAttribute('aria-pressed',String(on));button.title=on?'已收藏胶卷':'收藏整条胶卷';button.setAttribute('aria-label',button.title)}
export async function wasCut(id){await ready;return records.some(r=>r.id===id&&r.cut===true)}
export async function saveRoll(blob,id,count,button,{requirePersistence=false,quiet=false,markCut=false}={}){
 await ready;
 if(requirePersistence&&!db)throw new Error('照片墙本地存储不可用');
 const existing=records.find(r=>r.id===id);
 if(existing){if(markCut&&!existing.cut){const {url,...r}=existing;r.cut=true;if(db)await storeRecord(r);existing.cut=true}if(button)await refreshRollButton(button,id);if(!quiet)notify('这条胶卷已收藏');return true}
 const r={id,format:'film',count,created:Date.now(),blob,pending:false,wallPage:page,cut:markCut};
 const url=await dataURL(blob);if(db)await storeRecord(r);records.push({...r,url});
 if(button)await refreshRollButton(button,id);update();if(!quiet)notify('整卷 '+count+' 张已收藏至照片墙');return true
}
export function initWall({empty,toast}){onEmpty=empty;notify=toast;ready=(async()=>{try{db=await openDB();const list=await query();if(!list.some(r=>r.id==='__v4_migrated__')){try{await migrateLegacy(list);await storeRecord({id:'__v4_migrated__',meta:true})}catch(e){console.warn('Legacy favorites migration deferred',e)}}const loaded=await Promise.all(list.filter(r=>!r.meta&&r.blob).sort((a,b)=>a.created-b.created).map(async r=>({...r,url:await dataURL(r.blob)})));records=loaded.filter(r=>!r.pending);pending=loaded.find(r=>r.pending)||null;
 const meta=list.find(r=>r.id===WALL_META);
 if(meta?.pages?.length){pages=meta.pages.map(normalizeTheme);page=Math.max(0,Math.min(pages.length-1,Number(meta.page)||0))}
 // Keep old walls as they were. Only V1–V7 records are assigned once to
 // their former 12-item pages; all new records pin to the selected page.
 for(let i=0;i<records.length;i++){const r=records[i];if(!Number.isInteger(r.wallPage)||r.wallPage<0){r.wallPage=Math.floor(i/12);const {url,...stored}=r;try{await storeRecord(stored)}catch(e){console.warn('Legacy page migration deferred',e)}}while(pages.length<=r.wallPage)pages.push(defaultTheme())}
 if(meta?.open)$('wall').hidden=false;await savePages();update()}catch(e){console.warn('Photo wall storage unavailable',e);db=null;update()}})();
 $('wallPreviewScroll').addEventListener('scroll',refreshFilmCounter,{passive:true});window.addEventListener('resize',refreshFilmCounter);$('wallEntry').onclick=()=>openWall();$('wallClose').onclick=closeWall;$('emptyWall').onclick=()=>{closeWall();onEmpty?.()};$('wallPrev').onclick=()=>selectPage(page-1);$('wallNext').onclick=()=>selectPage(page+1);
 $('boardSwatches').replaceChildren(...MATERIALS.map(m=>{const b=document.createElement('button'),sample=document.createElement('i'),label=document.createElement('span');b.className='boardSwatch';b.dataset.material=m.id;b.setAttribute('aria-label',m.name);sample.className='boardMini';applyMaterial(sample,defaultTheme(m.id));label.textContent=m.name;b.append(sample,label);b.onclick=()=>setTheme(defaultTheme(m.id));return b}));
 const toggleStyle=()=>{const panel=$('wallStylePanel');panel.hidden=!panel.hidden;$('wallStyle').setAttribute('aria-expanded',String(!panel.hidden))};
 $('wallStyle').onclick=toggleStyle;$('wallStyleDone').onclick=()=>{if(!$('wallStylePanel').hidden)toggleStyle()};
 for(const [id,key] of [['boardBase','base'],['boardAccent','accent']]){$(id).oninput=e=>{pages[page]={...currentTheme(),[key]:e.target.value};updateTheme()};$(id).onchange=savePages}
 $('wallPhoto').onclick=async()=>{const b=$('wallPhoto');if(b.disabled)return;b.disabled=true;try{const blob=await photographWall($('feltBoard'),currentTheme());if(wallShotUrl)URL.revokeObjectURL(wallShotUrl);wallShotBlob=blob;wallShotUrl=URL.createObjectURL(blob);wallShotName='光隙-照片墙-'+String(page+1).padStart(2,'0')+'-'+new Date().toISOString().slice(0,10)+'.png';$('wallShotImage').src=wallShotUrl;$('wallShotSave').href=wallShotUrl;$('wallShotSave').download=wallShotName;$('wallShotPreview').hidden=false;$('wallShotSave').focus();const flash=document.createElement('div');flash.className='wallFlash';document.body.append(flash);setTimeout(()=>flash.remove(),500)}catch(e){console.warn('Wall export failed',e);notify('照片墙拍照失败，请重试')}finally{b.disabled=false}};
 $('wallShotClose').onclick=()=>{$('wallShotPreview').hidden=true;$('wallPhoto').focus()};

 $('wallMove').onchange=async e=>{if(!lightRecord||e.target.value==='')return;const to=Number(e.target.value),r=lightRecord;try{if(to>=pages.length)pages.push({...currentTheme()});const {url,...stored}=r;stored.wallPage=to;delete stored.x;delete stored.y;if(db)await storeRecord(stored);Object.assign(r,stored);delete r.x;delete r.y;closeLight();await savePages();update();notify('已移到第 '+(to+1)+' 面墙')}catch(e){notify('移动失败，请重试')}};
 $('wallLightClose').onclick=closeLight;$('wallLightbox').onclick=e=>{if(e.target===$('wallLightbox'))closeLight()};$('wallDelete').onclick=async()=>{if(!lightRecord||!confirm(lightRecord.format==='film'?'删除这条胶卷？':'删除这张相纸？'))return;const id=lightRecord.id;try{await eraseRecord(id);URL.revokeObjectURL(lightRecord.url);records=records.filter(r=>r.id!==id);closeLight();update();notify('已删除')}catch(e){notify('删除失败，请重试')}};$('wallDownload').onclick=()=>{if(lightRecord)saveBlob(lightRecord.blob,(lightRecord.format==='film'?'instant-film-':'instant-print-')+lightRecord.created+'.png')};
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('wallShotPreview').hidden){e.stopImmediatePropagation();$('wallShotClose').click()}else if(!$('wallLightbox').hidden){e.stopImmediatePropagation();closeLight()}else if(!$('wall').hidden){e.stopImmediatePropagation();closeWall()}}},true)
}
