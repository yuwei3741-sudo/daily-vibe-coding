// Private, browser-local autosave. Blob data never leaves the device.
const NAME='instant-film-workspace-v1',STORE='workspace';
let connection;
function open(){
 if(connection)return connection;
 connection=new Promise((resolve,reject)=>{const q=indexedDB.open(NAME,1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains(STORE))q.result.createObjectStore(STORE)};q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);q.onblocked=()=>reject(new Error('Storage blocked'))});
 return connection;
}
export async function loadWorkspace(){
 const db=await open();
 return new Promise((resolve,reject)=>{const q=db.transaction(STORE,'readonly').objectStore(STORE).get('current');q.onsuccess=()=>resolve(q.result||null);q.onerror=()=>reject(q.error)})
}
export async function storeWorkspace(state){
 const db=await open();
 return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(state,'current');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error('Storage error'));tx.onabort=()=>reject(tx.error||new Error('Storage aborted'))})
}
export function decodeBlob(blob){
 return new Promise((resolve,reject)=>{const im=new Image(),url=URL.createObjectURL(blob);im.onload=()=>{URL.revokeObjectURL(url);resolve(im)};im.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Image decoding failed'))};im.src=url})
}
export function canvasBlob(c){return new Promise((resolve,reject)=>{if(c._workspaceBlob){resolve(c._workspaceBlob);return}try{c.toBlob(b=>{if(b){c._workspaceBlob=b;resolve(b)}else reject(new Error('Image encoding failed'))},'image/png')}catch(e){reject(e)}})}
