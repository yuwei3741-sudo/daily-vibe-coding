(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const cfg = window.PORTFOLIO;
  const channels = Array.isArray(cfg?.channels) ? cfg.channels.filter(c=>c.projects?.length) : [];
  const tracks = Array.isArray(cfg?.tracks) ? cfg.tracks.filter(t=>local(t.src)) : [];
  let selected=0, loaded=-1, mode='home', prevFocus=null, archiveDrag=null, noticeTimer, lastGlitch=0;
  let audio=null, trackIndex=0, playButton=null, lcd=null, tape=null, audioCtx=null, soundOn=false;
  const overlay=$("overlay"), body=$("overlayBody"), screen=$("screen");
  function local(path){if(typeof path!=="string"||!path.trim())return null;try{const u=new URL(path,location.href);if(u.origin!==location.origin||!['http:','https:','file:'].includes(u.protocol))return null;return u.href}catch{return null}}
  function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
  function button(cls,label,fn){const b=element("button",cls,label);b.onclick=fn;return b}
  function image(path,alt,lazy=false){const im=new Image();im.alt=alt||"";if(lazy)im.loading="lazy";im.decoding="async";const url=local(path);im.onerror=()=>{im.removeAttribute("src");im.style.background="linear-gradient(140deg,#44504d,#282f30)"};if(url)im.src=url;return im}
  const number=i=>String(i+1).padStart(2,"0");
  const wrap=i=>(i+channels.length)%channels.length;
  function toast(text){clearTimeout(noticeTimer);$("notice").textContent=text;$("notice").classList.add("show");noticeTimer=setTimeout(()=>$("notice").classList.remove("show"),1800)}
  // Original short, non-musical interface tick. Off until explicitly enabled.
  function tick(){if(!soundOn)return;try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();const t=audioCtx.currentTime,buffer=audioCtx.createBuffer(1,Math.ceil(audioCtx.sampleRate*.035),audioCtx.sampleRate),samples=buffer.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.exp(-i/(samples.length*.17));const n=audioCtx.createBufferSource(),f=audioCtx.createBiquadFilter(),g=audioCtx.createGain();n.buffer=buffer;f.type="bandpass";f.frequency.value=1200;g.gain.value=.16;n.connect(f).connect(g).connect(audioCtx.destination);n.start(t)}catch{}}
  function updateCount(){
    $("discCount").replaceChildren(document.createTextNode(channels.length?number(selected):"00"),element("span",null,"/"+String(channels.length).padStart(2,"0")));
    $("spines").querySelectorAll(".spine").forEach((b,i)=>b.classList.toggle("selected",i===selected));
  }
  function select(i){if(!channels.length)return;selected=wrap(i);updateCount()}
  function buildSpines(){
    $("spines").replaceChildren(...channels.map((c,i)=>{
      const b=button("spine",null,()=>{select(i);openCase(i)});
      b.setAttribute("aria-label","查看光盘 "+c.title);b.title=c.title;
      b.append(element("span","disc-mark","CD"),element("span","spine-title",c.title),element("span","spine-no",number(i)));
      return b;
    }));updateCount();
  }
  function tune(){
    screen.classList.remove("tune");void screen.offsetWidth;screen.classList.add("tune");
    if(loaded>=0){const c=channels[loaded],p=c.projects[0],im=$("tvArt");im.src=local(p.cover)||"";im.alt=c.title;im.hidden=false;$("ident").hidden=true;$("osd").textContent="CH "+number(loaded);screen.querySelector(".screenHint").textContent="OPEN PROJECTS";screen.setAttribute("aria-label","打开 "+c.title)}
    else{$("tvArt").hidden=true;$("ident").hidden=false;$("osd").textContent="CH 00";screen.querySelector(".screenHint").textContent="SELECT A DISC"}
  }
  function show(name){
    if(overlay.hidden)prevFocus=document.activeElement;
    mode=name;overlay.hidden=false;body.replaceChildren();body.scrollTop=0;
    // Modal navigation remains reachable; hide room controls from the tab order.
    ["hud","screen","spines","archiveButton"].forEach(id=>$(id).inert=true);
    $("back").focus({preventScroll:true});
  }
  function close(){
    if(body.querySelector(".lightbox")){body.querySelector(".lightbox").remove();return}
    overlay.hidden=true;mode="home";
    ["hud","screen","spines","archiveButton"].forEach(id=>$(id).inert=false);
    prevFocus?.focus({preventScroll:true})
  }
  function header(panel,title,kicker){const h=element("h1",null,title);h.append(element("small",null,kicker));panel.append(h,element("div","rule"))}
  function openGuide(){
    show("guide");const panel=element("section","panel"),grid=element("div","guideGrid");
    header(panel,"节目单","CHANNEL GUIDE");
    channels.forEach((c,i)=>{const b=button("guideCard",null,()=>{select(i);loaded=i;tune();openChannel(i)});let strong=element("strong");strong.append(element("span",null,"CH "+number(i)),document.createTextNode(c.title));b.append(image(c.projects[0].cover,c.title,i>3),strong,element("small",null,c.en||""));grid.append(b)});
    panel.append(grid);body.append(panel)
  }
  function openArchive(){
    show("archive");const scene=element("section","archiveScene"),carousel=element("div","carousel"),bottom=element("div","archiveBottom"),name=element("h1"),nav=element("div","archiveNav"),dots=element("div","dots");
    let swipeUntil=0;
    const cards=channels.map((c,i)=>{const b=button("case",null,()=>{if(performance.now()<swipeUntil)return;if(i===selected)openCase(i);else{select(i);pose()}});b.setAttribute("aria-label","光盘 "+c.title);b.append(image(c.projects[0].cover,c.title,i!==selected),element("span","cd"));carousel.append(b);dots.append(element("i"));return b});
    function pose(){
      cards.forEach((b,i)=>{let d=i-selected;const half=channels.length/2;if(d>half)d-=channels.length;if(d<-half)d+=channels.length;const a=Math.abs(d);b.style.setProperty("--dx",d*13+"cqw");b.style.setProperty("--dy",a*1.4+"cqw");b.style.setProperty("--ry",(-d*22)+"deg");b.style.setProperty("--rz",(d*8-9)+"deg");b.style.setProperty("--sz",Math.max(.64,1-a*.10));b.style.zIndex=10-a;b.style.opacity=a>3?.12:1;b.classList.toggle("active",!d);b.setAttribute("aria-pressed",String(!d));b.tabIndex=a>3?-1:0;dots.children[i].classList.toggle("active",i===selected)});
      const c=channels[selected];name.replaceChildren(document.createTextNode(c?.title||"ARCHIVE"),element("small",null,c?.en||""));updateCount()
    }
    function step(d){tick();select(selected+d);pose()}
    nav.append(button("action","←",()=>step(-1)),dots,button("action","→",()=>step(1)));
    bottom.append(name,nav,button("action","[ 查看光盘 ↗ ]",()=>openCase(selected)));
    scene.append(carousel,bottom);body.append(scene);pose();
    carousel.addEventListener("pointerdown",e=>{archiveDrag={x:e.clientX,id:e.pointerId}});
    carousel.addEventListener("pointerup",e=>{if(archiveDrag&&Math.abs(archiveDrag.x-e.clientX)>38){e.preventDefault();e.stopPropagation();swipeUntil=performance.now()+250;step(archiveDrag.x>e.clientX?1:-1)}archiveDrag=null},true);
    carousel.addEventListener("pointercancel",()=>archiveDrag=null);
    let wheel=0;carousel.addEventListener("wheel",e=>{if(Math.abs(e.deltaX)+Math.abs(e.deltaY)>15&&performance.now()-wheel>280){e.preventDefault();wheel=performance.now();step((Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)>0?1:-1)}},{passive:false});
    scene.step=step;
  }
  function openCase(i){
    if(!channels.length)return;select(i);show("case");const c=channels[i],detail=element("section","caseDetail"),jewel=element("div","jewelOpen"),cover=element("div","cover"),tray=element("div","tray"),disc=element("div","largeCD");
    cover.append(image(c.projects[0].cover,c.title));disc.append(image(c.projects[0].cover,""));tray.append(disc);jewel.append(cover,tray);
    const load=button("action","▶ 放入电视 · "+c.title,()=>{loaded=i;tick();close();tune()});detail.append(jewel,load);body.append(detail)
  }
  function openChannel(i){
    const c=channels[i];if(!c)return;show("channel");const panel=element("section","panel"),grid=element("div","projects");header(panel,c.title,c.en||"");
    for(const [j,p] of c.projects.entries()){
      const b=button("projectCard",null,()=>openReader(i,j));b.append(image(p.cover,p.title,j>0),element("strong",null,p.title),element("small",null,p.subtitle||""));grid.append(b)
    }panel.append(grid);body.append(panel)
  }
  function openReader(i,j){
    show("reader");const p=channels[i]?.projects[j];if(!p){openChannel(i);return}
    const reader=element("section","reader"),head=element("header"),pages=element("div","pages");
    head.append(button("action","← 项目",()=>openChannel(i)),element("strong",null,p.title),element("span",null,(p.images||[]).length+" FILES"));reader.append(head,pages);body.append(reader);
    const list=p.images?.length?p.images:[p.cover];
    list.forEach((src,k)=>{const b=button("",null,()=>openLightbox(src,p.title+" / "+(k+1)));b.setAttribute("aria-label","放大 "+p.title+" "+(k+1));b.append(image(src,p.title+" "+(k+1),k>0));pages.append(b)})
  }
  function openLightbox(src,alt){const box=element("div","lightbox"),im=image(src,alt),b=button("","×",()=>box.remove());b.setAttribute("aria-label","关闭大图");box.append(im,b);body.append(box);b.focus()}
  function setupAudio(){
    if(audio)return;audio=new Audio();audio.preload="none";audio.addEventListener("play",syncRadio);audio.addEventListener("pause",syncRadio);audio.addEventListener("ended",()=>switchTrack(trackIndex+1,true));audio.addEventListener("error",()=>{toast("音频无法加载");syncRadio()});
    if(tracks.length)audio.src=local(tracks[0].src)
  }
  function syncRadio(){if(!playButton)return;playButton.textContent=audio?.paused?"▶":"Ⅱ";if(lcd)lcd.textContent=tracks.length?(tracks[trackIndex].title||"TRACK "+number(trackIndex)):"NO TAPE";if(tape){tape.style.setProperty("--tape",/^#[a-f0-9]{6}$/i.test(tracks[trackIndex]?.color||"")?tracks[trackIndex].color:"#7e9289");tape.querySelector("b").textContent=tracks[trackIndex]?.artist||"SILENT"}}
  function switchTrack(i,play=false){if(!tracks.length)return;setupAudio();trackIndex=(i+tracks.length)%tracks.length;audio.src=local(tracks[trackIndex].src);syncRadio();if(play)audio.play().catch(()=>toast("点击播放以启动音频"))}
  function openRadio(){
    setupAudio();show("radio");const panel=element("section","radio"),top=element("div","radioTop"),bay=element("div","tapeBay"),controls=element("div","radioControls"),choices=element("div","tapeChoices");
    top.append(element("b",null,"ARCHIVE FM"),button("",soundOn?"SFX ON":"SFX OFF",e=>{soundOn=!soundOn;e.currentTarget.textContent=soundOn?"SFX ON":"SFX OFF";tick()}));lcd=element("div","radioLCD");tape=element("div","cassette");tape.append(element("b"));bay.append(tape);
    playButton=button("","▶",()=>{if(audio.paused)audio.play().catch(()=>toast("音频无法播放"));else audio.pause()});
    const prev=button("","⏮",()=>switchTrack(trackIndex-1,true)),next=button("","⏭",()=>switchTrack(trackIndex+1,true)),stop=button("","■",()=>{audio.pause();audio.currentTime=0});controls.append(prev,playButton,next,stop);
    if(!tracks.length)[prev,playButton,next,stop].forEach(b=>b.disabled=true);
    tracks.forEach((t,i)=>choices.append(button("",t.title||"TAPE "+number(i),()=>switchTrack(i,true))));panel.append(top,lcd,bay,controls,choices);body.append(panel);syncRadio()
  }
  function openHelp(){show("help");const panel=element("section","panel");header(panel,"操作指南","FIELD GUIDE");const list=element("ul","helpList");["点击右侧光盘书脊，打开盒子后将光盘放入电视。","点击电视屏幕，进入当前频道作品。节目单提供快捷入口。","在光盘收藏架中点击、滑动或使用左右方向键切换光盘。","在项目中点击图像放大，Esc 返回；手机会自动采用横向画面。","电台仅播放作品所有者已授权、配置的本地音频。"].forEach(t=>list.append(element("li",null,t)));panel.append(list);body.append(panel)}
  function back(){if(mode==="reader"){close();return}if(mode==="case"){openArchive();return}close()}
  $("back").onclick=back;$("guideButton").onclick=openGuide;$("archiveButton").onclick=openArchive;$("radioButton").onclick=openRadio;$("helpButton").onclick=openHelp;
  screen.onclick=()=>loaded<0?openGuide():openChannel(loaded);
  screen.addEventListener("pointermove",()=>{if(performance.now()-lastGlitch>530){lastGlitch=performance.now();screen.classList.remove("glitch");void screen.offsetWidth;screen.classList.add("glitch")}});
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&!overlay.hidden){e.preventDefault();back();return}
    if(mode==="archive"&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();body.querySelector(".archiveScene")?.step(e.key==="ArrowLeft"?-1:1)}
    if(overlay.hidden&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();select(selected+(e.key==="ArrowLeft"?-1:1));openCase(selected)}
  });
  const title=cfg?.title||"DESIGN ARCHIVE";$("mainTitle").textContent=title;$("subTitle").textContent=cfg?.subtitle||"INTERACTIVE PORTFOLIO";document.title=title+" · Interactive Portfolio";
  if(local(cfg?.pdf)){const a=$("pdfButton");a.href=local(cfg.pdf);a.hidden=false}
  buildSpines();tune();
  if(!channels.length)toast("请在 content.js 添加项目频道");
})();
