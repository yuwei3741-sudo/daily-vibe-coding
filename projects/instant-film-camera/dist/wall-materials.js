// A small palette of physical board finishes, with independent colors per wall.
export const MATERIALS=[
 {id:'circles',name:'圆形毛毡',base:'#1f304b',accent:'#679a96'},
 {id:'felt',name:'纯色毛毡',base:'#766e59',accent:'#c3aa86'},
 {id:'cork',name:'天然软木',base:'#ad8053',accent:'#e4bb82'},
 {id:'linen',name:'织物亚麻',base:'#b5ab91',accent:'#e1d4b8'},
 {id:'wood',name:'橡木纹理',base:'#b48960',accent:'#e8c69a'},
 {id:'peg',name:'金属洞洞板',base:'#65727a',accent:'#343c44'}
];
export function defaultTheme(id='circles'){const m=MATERIALS.find(x=>x.id===id)||MATERIALS[0];return {material:m.id,base:m.base,accent:m.accent}}
export function normalizeTheme(theme){const t=defaultTheme(theme?.material),valid=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);return {...t,base:valid(theme?.base)?theme.base:t.base,accent:valid(theme?.accent)?theme.accent:t.accent}}
export function applyMaterial(el,theme){const t=normalizeTheme(theme);el.dataset.material=t.material;el.style.setProperty('--board-base',t.base);el.style.setProperty('--board-accent',t.accent)}
