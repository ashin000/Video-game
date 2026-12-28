'use strict';
const key='lastseen.video.v2';
let data={files:{},active:0,sound:true,hd:false,big:false,static:false}, memoryOnly=false;
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch(_){memoryOnly=true}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch(_){memoryOnly=true}}
let page='home',from='home',prev='home',filter='All',query='',storedScroll=0,noticeTimer=0,audioCtx;
let c,p,t,state,animation=0,deadline=0,preferSmall=false;
const count=()=>Object.values(data.files).filter(p=>p.solved).length;
function nextOpen(id){
 for(let n=1;n<=missions.length;n++){
  const i=(id+n)%missions.length;
  if(!data.files[i]||!data.files[i].solved)return i
 }
 return -1
}
const fileTag=id=>label('FILE '+serial(id),'orange');
const framePic=(film,n,cl='')=>`<i class="stillPic ${cl}" style="background-image:url('film/${film}-frames.webp');background-position:${(n%3)*50}% ${Math.floor(n/3)*50}%"></i>`;
function home(){
 const f=missions[data.active],st=data.files[f.id],num=count(),done=num===100&&st&&st.done;
 return `<section class="title">
 <div class="poster"></div><div class="shade"></div>
 <div class="toolbar"><div class="brand">${icon('lens',23)}<span>THE ARCHIVE &nbsp; / &nbsp; 03</span></div>
 <div class="group">${roundBtn('sound',data.sound?'volume':'mute','Toggle sounds')}${roundBtn('settings','options','Game settings')}</div></div>
 <div class="landing">
 <div class="super"><i></i>THE INDIA FILES<i></i></div>
 <h1>LAST SEEN<span>.</span></h1>
 ${btn('cold','<span>'+icon('lens',22)+'</span><div><b>Cold cases</b><small>Three long investigations</small></div>'+icon('right',18),'coldDoor')}
 <div class="lead">${done?'All films recovered':'File '+serial(f.id)+' &nbsp;·&nbsp; '+f.city}</div>
 <div class="episode">${done?'100 cases closed':f.title}</div>
 ${cta(done?'files':'case:'+f.id,done?'Review your cases':st?'Continue investigation':f.id?'Play this case':'Play video case 001',done?'folder':'play')}
 ${btn('files',icon('folder')+'<b>Video cases</b><span>'+num+' / 100</span>'+icon('right',17),'linkrow')}
 <div class="total"><i style="width:${num}%"></i></div>
 ${btn('how',icon('help',16)+' How to play','smalllink')}
 </div></section>`
}
function listRows(){
 const term=query.trim().toLowerCase();
 return missions.filter(x=>{
 const st=data.files[x.id];
 return (filter==='All'||(filter==='Open'&&st&&!st.done)||(filter==='New'&&!st)||(filter==='Solved'&&st&&st.solved))&&
 [x.title,x.city,x.intro,serial(x.id),...x.shots.map(s=>methods[s.kind][0])].join(' ').toLowerCase().includes(term)
 }).map(x=>{
 const s=data.files[x.id],first=x.shots[s&&!s.done?s.step:0];
 return btn('case:'+x.id,`<span class="pic" style="background-image:url('film/${first.film}.webp')"><em>${serial(x.id)}</em></span><div class="info">${label(x.city+(s?(s.done?' · SOLVED':' · OPEN'):''),s?(s.done?'mint':'orange'):'')}<b>${x.title}</b><small>${methods[first.kind][0]} · ${x.shots.length} ${x.shots.length===1?'scene':'scenes'}</small></div>${icon(s&&s.done?'check':'right',18)}`,'fileitem')
 }).join('')||'<p class="quiet">Try another search or filter.</p>'
}
function files(){
 return `${topBar('Video cases',label(count()+'/100','orange'))}<div class="content">
 <h2>Investigations</h2>
 <div class="find">${icon('search',19)}<input id="query" value="${esc(query)}" placeholder="Case, city or method" aria-label="Search all cases" autocomplete="off" type="search"></div>
 <div class="chips">${['All','New','Open','Solved'].map(t=>btn('filter:'+t,t,filter===t?'selected':'')).join('')}</div>
 <div id="lib">${listRows()}</div></div>`
}
function settings(){
 return topBar('Settings')+`<div class="content"><h2>Field kit</h2>
 ${[['sound','Sound effects','Interface feedback','sound'],['hd','Prefer 720p','Lower power use on slower phones','camera'],['big','Larger text','Increase story text size','paper'],['static','Reduce motion','Start clips paused and limit animation','pause']].filter(allowSetting).map(([k,n,d,i])=>btn('set:'+k,icon(i)+'<span class="info"><b>'+n+'</b><small>'+d+'</small></span><span class="switch '+(data[k]?'checked':'')+'"></span>','approw')).join('')}
 <p>${memoryOnly?'Storage is unavailable. Progress lasts only for this session.':'Your progress is saved here after each scene. Uninstalling clears this copy.'}</p>
 ${btn('credits','Film credits '+icon('right',17),'linkrow')}
 ${btn('how','How to play '+icon('right',17),'linkrow')}
 ${btn('classic','Play the original cases '+icon('right',17),'linkrow')}
 <p class="quiet">Classic mode has the original interviews and codes. It keeps a separate save on this device.</p></div>`
}
function credits(){
 return topBar('Credits')+`<div class="content"><h2>Behind the files</h2><p>Last Seen · Cold Cases · 3.1</p><p>All cases are fictional. Stock footage illustrates the clues. The people and places filmed have no connection to the stories. Some locations stand in for others.</p>
 <p>${film.length} silent live-action clips from Pexels appear across the cases. ${hdOnly?'Each is packaged in 1280 × 720.':'Each is packaged in 3840 × 2160 and 1280 × 720.'} Display resolution depends on your device. Video puzzles also use smaller extracts and still frames. Cold Cases adds five source films, atmospheric effects and reconstructed exhibits. The cover artwork was AI-generated.</p>
 ${label('Camera credits · Pexels')}
 ${film.map(f=>'<div class="credit"><b>'+esc(f.by)+'</b> · '+f.id+'<small>'+esc(f.title)+'</small></div>').join('')}
 <p>Bebas Neue and DM Sans · SIL Open Font License. License texts are included with the fonts.</p></div>`
}
function how(){
 return topBar('Field guide')+`<div class="content"><h2>Follow the film</h2><p>Read the dispatch and use the film to solve it. A new task appears with each piece of evidence. All 100 short cases are open. For longer investigations, open Cold cases on the home screen. You can start anywhere.</p>
 <p>Pause, drag the timeline, or use half speed. Tap the light bulb for help. A missed clue costs no lives. ${hdOnly?'Tap 720p to reload a clip.':'Tap the resolution to switch between 4K and 720p.'}</p>
 <p lang="ta">காணொளியைப் பார்த்து தடயங்களைத் தேடுங்கள். தேவைப்பட்டால் காணொளியை நிறுத்தி மீண்டும் பாருங்கள். உதவிக்கு விளக்கு சின்னத்தைத் தொடுங்கள்.</p>
 ${Object.values(methods).map(([title,desc])=>'<div class="guide">'+label(title,'orange')+'<p>'+desc+'</p></div>').join('')}
 ${cta('back','Got it','check')}</div>`
}
function initScene(){
 t=c.shots[p.step];
 const salt=501+c.id*421+p.step*347;
 let choices=t.pool?mix(t.pool,salt):[t.film];
 state={salt,choices,film:choices[0],selected:[],grid:t.cols?shuffle(Array.from({length:t.cols*2},(_,i)=>i),salt):[],
  pick:-1,flip:t.flip||0,frames:t.frames?shuffle(t.frames,salt):[],amount:0,elapsed:0,speed:1,
  progress:0,holding:null,swipe:null,help:false,part:0,cutting:false,hints:0,watched:new Set()};
}
function player(){
 return `<div class="viewer">
 <div class="viewport" id="frame">
 <video id="clip" preload="auto" muted playsinline loop disablepictureinpicture></video>
 ${t.kind==='grid'?'<canvas id="puzzle" width="960" height="540"></canvas>':''}
 ${t.kind==='cut'?'<video id="insert" muted loop playsinline preload="auto" hidden></video>':''}
 <div id="trace" hidden></div><i id="touchDot" hidden></i>
 <div id="buffer">Loading film…</div>
 </div>
 <div class="control">
 ${btn('play',icon('play',18),'compact','Play or pause')}
 <input id="scrub" type="range" min="0" max="1000" step="1" value="0" aria-label="Video timeline">
 <span id="clock">0:00.0</span>
 ${btn('speed','1×','rate','Playback speed')}${resolutionButton()}${btn('zoom',icon('zoom',17),'compact','Enlarge video')}
 </div></div>`
}
function scene(){
 const st=p.step;
 return `<header>${roundBtn('back','back','Leave case')}<div class="casehead">${fileTag(c.id)}<b>${c.title}</b></div>${roundBtn('hint','bulb','Show a hint')}</header>
 <div class="bars">${c.shots.map((_,i)=>`<i class="${i<st?'found':i===st?'current':''}"></i>`).join('')}</div>
 <div class="situation">${label(c.city+' &nbsp; / &nbsp; '+(st===0?'Dispatch':'Scene '+(st+1)+' of '+c.shots.length))}<p>${c.intro}</p></div>
 ${player()}
 <section class="workbench"><div class="barline">${label(methods[t.kind][0],'orange')}<span class="over" id="status"></span></div>
 <h3>${t.prompt}</h3><div id="kit"></div>
 <div id="instruction" class="instruction">${methods[t.kind][1]}</div>
 <div id="help" role="status" hidden></div></section>`
}
function outcome(){
 const next=nextOpen(c.id);
 return `${topBar('File '+serial(c.id),roundBtn('files','folder','Video cases'))}
 <div class="content">
 <div class="wrapFilm"><video id="clip" preload="auto" muted playsinline loop></video><div class="endTitle">${label(icon('check',16)+' CASE CLOSED','mint')}<h2>${c.title}</h2></div></div>
 <p class="resolutionText">${c.outcome}</p>
 <div class="filmRoll">${c.shots.map((s,i)=>`<div>${framePic(s.film,s.frame??4)}<small>${methods[s.kind][0]}</small></div>`).join('')}</div>
 ${next<0?cta('files','All 100 closed','check'):cta('case:'+next,'Next investigation','play')}
 ${btn('replay',icon('loop',17)+' Replay this case','smalllink')}</div>`
}
function kit(){
 const s=state, n=s.selected.length, pair=(a,b)=>`<div class="refs"><div>${framePic(t.film,a)}${label(t.kind==='trim'?'In':'Before')}</div>${icon('next',16)}<div>${framePic(t.film,b)}${label(t.kind==='trim'?'Out':'After')}</div></div>`;
 const strip=()=>`<div class="strip ${s.frames.length===4?'four':''}">${s.frames.map((f,i)=>{
 const picked=s.selected.indexOf(f);return btn('still:'+i,framePic(t.film,f)+(picked<0?'':'<b>'+(picked+1)+'</b>'),picked<0?'':'chosen','Recovered image '+(i+1))
 }).join('')}</div>`;
 const confirm=title=>cta('confirm',title,'check');
 const tools=()=>{
 switch(t.kind){
 case 'source':case 'route':
  return `<div class="feeds">${s.choices.map((f,i)=>btn('feed:'+i,'<b>'+String.fromCharCode(65+i)+'</b>'+(s.selected.includes(f)?icon('check',14):'<i></i>'),(s.film===f?'live ':'')+(s.selected.includes(f)?'kept':''),'Camera '+String.fromCharCode(65+i))).join('')}</div>`+confirm(t.kind==='source'?'Keep this feed':'Save stop '+(n+1));
 case 'grid':return `<div class="gridstatus">${icon('scan',18)} ${s.pick<0?'Select the first tile':'Choose a tile to swap with it'} ${btn('reset','Reset','reset')}</div>`;
 case 'follow':return '<div class="meter"><i id="meter"></i></div>';
 case 'crop':return `<div class="cropBox">${framePic(t.film,t.frame)}<i></i></div>`;
 case 'mark':return `<div class="pinRow">${t.marks.map((m,i)=>`<i class="${i<n?'found':i===n?'current':''}">${i<n?icon('check',16):i+1}</i>`).join('')}</div>`;
 case 'vector':return '<div class="gest">'+icon('next',22)+' Swipe on the film</div>';
 case 'tally':return `<div class="counter">${btn('add:-1','−','','Subtract one')}<b>${s.amount}</b>${btn('add:1','+','','Add one')}</div>`+confirm('Log count');
 case 'orient':return `<div class="twins">${btn('flip:1','↔ &nbsp; Left / right')}${btn('flip:2','↕ &nbsp; Up / down')}</div>`+confirm('Verify view');
 case 'cut':return cta('confirm','Flag the splice','camera');
 case 'match':return `<div class="align">${framePic(t.film,t.frame)}${cta('confirm','Lock frame','lock')}</div>`;
 case 'trim':return pair(t.first,t.last)+`<div class="twins">${btn('start',s.part?'✓ Start saved':'Mark start',s.part?'kept':'')}${btn('end','Mark end')}</div>`;
 case 'freeze':return cta('confirm','Capture moment','camera');
 case 'order':return strip()+(n===s.frames.length?confirm('Verify order'):'');
 case 'gap':return pair(t.first,t.last)+strip();
 }
 };
 $('#kit').innerHTML=tools();
 if(t.kind==='crop'){
 const pic=$('.cropBox .stillPic');
 pic.style.transformOrigin=t.x+'% '+t.y+'%';
 pic.style.transform='translate('+(50-t.x)+'%,'+(50-t.y)+'%) scale(3.6)'
 }
 const status=()=>{
 switch(t.kind){
 case 'route':return (n+1)+' / '+t.path.length;
 case 'order':return n+' / '+s.frames.length;
 case 'mark':return n+' / '+t.marks.length;
 case 'grid':return t.cols+' × 2';
 case 'source':return s.choices.length+' feeds';
 case 'trim':return s.part?'Find end':'Find start';
 default:return 'Scene '+(p.step+1)+' / '+c.shots.length
 }
 }
 $('#status').textContent=status();
 if(t.kind==='orient')$('#clip').style.transform='scale('+(s.flip&1?-1:1)+','+(s.flip&2?-1:1)+')';
 if(t.kind==='grid')paint();
}
function closeFilm(){
 clearTimeout(deadline);cancelAnimationFrame(animation);
 document.querySelectorAll('video').forEach(v=>{
  v.onloadeddata=v.onerror=v.onplay=v.onpause=v.onseeked=v.ontimeupdate=null;
  v.pause();v.removeAttribute('src');v.load()
 })
}
function paint(){
 const cv=$('#puzzle'),v=$('#clip');
 if(!cv||!v||v.readyState<2)return;
 const g=cv.getContext('2d'),w=cv.width/t.cols,h=cv.height/2,sw=v.videoWidth/t.cols,sh=v.videoHeight/2;
 state.grid.forEach((k,i)=>{
 const x=(i%t.cols)*w,y=Math.floor(i/t.cols)*h;
 g.drawImage(v,(k%t.cols)*sw,Math.floor(k/t.cols)*sh,sw,sh,x,y,w,h);
 g.strokeStyle=i===state.pick?'#ff8758':'#0a1416aa';g.lineWidth=i===state.pick?11:3;g.strokeRect(x+1,y+1,w-2,h-2);
 if(i===state.pick){g.fillStyle='#ff875840';g.fillRect(x,y,w,h)}
 })
}
function contains(point,target){
 if(!point||!target)return false;
 const [x,y,rx,ry]=target;
 return Math.abs(point[0]-x)<=rx&&Math.abs(point[1]-y)<=ry
}
function getTarget(){
 const s=state;
 if(t.kind==='crop')return [t.x,t.y,12,17];
 if(t.kind==='follow')return targetAt(t,t.mark,s.progress);
 if(t.kind==='mark')return targetAt(t,t.marks[s.selected.length],s.progress)
}
function update(){
 const v=$('#clip'),s=state;
 if(!v||page!=='scene')return;
 const pos=v.currentTime,percent=100*pos/film[s.film].duration;
 s.progress=percent;
 $('#scrub').value=percent*10;$('#clock').textContent=stamp(pos);
 if(t.kind==='cut'){
  const insert=$('#insert'),inside=percent>=t.start&&percent<=t.end;
  insert.hidden=!inside;
  if(inside&&v.paused&&insert.readyState>=1){
   const pos=Math.min(insert.duration-.05,(percent-t.start)/100*film[t.film].duration);
   if(Math.abs(insert.currentTime-pos)>.042)insert.currentTime=pos
  }
 }
 if(t.kind==='grid')paint();
 if(s.help){
  const target=getTarget();
  if(target){const m=$('#trace');m.hidden=false;m.style.left=target[0]+'%';m.style.top=target[1]+'%'}
 }
 if(t.kind==='follow'){
  const delta=pos-s.last;
  if(!v.paused&&!v.seeking&&delta>0&&delta<.4&&contains(s.holding,getTarget()))s.elapsed+=delta;
  s.last=pos;
  $('#meter').style.width=Math.min(100,100*s.elapsed/t.hold)+'%';
  if(s.elapsed>=t.hold)return accept()
 }
}
function looping(){
 cancelAnimationFrame(animation);
 const v=$('#clip');
 if(page!=='scene'||!v)return;
 const old=state;update();
 if(state===old&&!v.paused&&page==='scene')animation=requestAnimationFrame(looping)
}
function play(){
 const v=$('#clip'),insert=$('#insert');
 if(!v)return;
 v.play().catch(err=>{if(v.isConnected&&err.name!=='AbortError')toast(hdOnly?'Tap 720p to retry.':'Tap play again or switch to 720p.')});
 if(insert)insert.play().catch(()=>{})
}
function pause(){
 document.querySelectorAll('video').forEach(v=>v.pause());
 if(page==='scene')update()
}
function seek(percent){
 const v=$('#clip');if(!v||v.readyState<1)return;
 pause();v.currentTime=Math.max(0,Math.min(v.duration-.045,v.duration*percent/100));update()
}
function loadFilm(keep=false){
 const v=$('#clip'),insert=$('#insert'),index=page==='outcome'?c.shots[c.shots.length-1].film:state.film;
 const sceneView=page==='scene',offset=keep?v.currentTime:0,run=keep?!v.paused:!data.static;
 let quality=hdOnly||data.hd||preferSmall?'s':'u';
 clearTimeout(deadline);cancelAnimationFrame(animation);
 if(sceneView){
  $('#buffer').hidden=false;$('#buffer').textContent='Loading film…';
  state.holding=null;state.last=0;
  v.onplay=()=>{$('[data-do="play"]').innerHTML=icon('pause',18);looping()};
  v.onpause=()=>{$('[data-do="play"]').innerHTML=icon('play',18);update()};
  v.onseeked=update;
  if(insert){
   insert.muted=true;
   if(!insert.hasAttribute('src'))insert.src='film/'+t.foreign+'s.mp4';
   insert.onerror=()=>toast('Insert unavailable. Reopen this case to retry.')
  }
 }
 function fail(){
  if(!v.isConnected)return;
  clearTimeout(deadline);
  if(quality==='u'){preferSmall=true;quality='s';load();toast('Switched to the 720p copy.');return}
  if(sceneView)$('#buffer').textContent='Video unavailable. Tap 720p to reload.'
 }
 function load(){
  v.onloadeddata=()=>{
   if(!v.isConnected)return;
   clearTimeout(deadline);
   if(sceneView){
    $('#buffer').hidden=true;state.watched.add(index);v.playbackRate=state.speed;
    if(insert)insert.playbackRate=state.speed;
    if(offset>0)v.currentTime=offset;update()
   }
   if(run)play()
  };
  v.muted=true;
  if(sceneView)$('.quality').textContent=quality==='s'?'720p':'4K';
  v.poster='film/'+index+'.webp';v.src='film/'+index+quality+'.mp4';
  v.onerror=fail;
  deadline=setTimeout(()=>{if(v.isConnected&&v.readyState<2)fail()},10000)
 }
 load();
 if(sceneView)bindTouch()
}
function bindTouch(){
 const frame=$('#frame');
 function xy(ev){
  const r=frame.getBoundingClientRect(),x=100*(ev.clientX-r.left)/r.width,y=100*(ev.clientY-r.top)/r.height;
  return $('.viewer.full')&&matchMedia('(orientation:portrait)').matches?[y,100-x]:[x,y]
 }
 function hold(point){
  state.holding=point;
  const dot=$('#touchDot');dot.hidden=!point;
  if(point){dot.style.left=point[0]+'%';dot.style.top=point[1]+'%'}
 }
 const drawing=t.kind==='follow'||t.kind==='vector';
 frame.style.touchAction=drawing?'none':'manipulation';
 frame.onpointerdown=e=>{
  if(!e.isPrimary||!ready())return;
  if(drawing&&e.isTrusted)frame.setPointerCapture(e.pointerId);
  if(t.kind==='follow'){hold(xy(e));if($('#clip').paused)play()}
  state.swipe=xy(e)
 };
 frame.onpointermove=e=>{if(e.isPrimary&&state.holding)hold(xy(e))};
 frame.onpointercancel=()=>{hold(null);state.swipe=null};
 frame.onpointerup=e=>{
  if(!e.isPrimary||!state.swipe||!frame.isConnected)return;
  const [x,y]=xy(e),[x0,y0]=state.swipe;
  state.swipe=null;
  if(t.kind==='follow'){hold(null);return}
  if(t.kind==='vector'){
   const dx=(x-x0)*1.78,dy=y-y0;
   if(Math.hypot(dx,dy)<22)return toast('Swipe further across the film.');
   const dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
   return dir===t.dir?accept():miss('Follow the object itself. Try another direction.')
  }
  if(Math.hypot(x-x0,y-y0)>8)return;
  if(t.kind==='mark'||t.kind==='crop'){
   if(!contains([x,y],getTarget()))return miss('That spot does not match. Pause and check the details.');
   state.selected.push([x,y]);
   if(t.kind==='crop'||state.selected.length===t.marks.length)return accept();
   tick('snap');kit();update();toast('Marked. Find the next detail.');return
  }
  if(t.kind==='grid'){
   const index=Math.min(t.cols-1,Math.max(0,Math.floor(x*t.cols/100)))+(y>=50?t.cols:0);
   const g=state.grid,i=state.pick;
   if(i<0)state.pick=index;
   else{[g[i],g[index]]=[g[index],g[i]];state.pick=-1}
   if(g.every((n,i)=>n===i))return accept();
   kit();tick();return
  }
  if($('#clip').paused)play();else pause()
 };
 $('#scrub').oninput=e=>seek(Number(e.target.value)/10);
}
function ready(){
 const v=$('#clip');
 if(v&&v.readyState>=2&&(!$('#insert')||$('#insert').readyState>=1))return true;
 toast('Wait for the film to load.');return false
}
function accept(){
 tick('snap');
 p.step++;
 if(p.step===c.shots.length){
  p.solved=true;p.done=true;
  const next=nextOpen(c.id);data.active=next<0?c.id:next;
  save();render('outcome')
 }else{
  save();initScene();render('scene');toast('Evidence saved · Scene '+(p.step+1))
 }
}
function miss(message){tick('warn');p.misses++;save();toast(message)}
function confirmShot(){
 if(!ready())return;
 const s=state,kind=t.kind;
 if(isFeed(t)){
  if(s.film!==t.path[s.selected.length])return miss(kind==='route'?'That camera does not fit the next stop.':'That view misses a detail. Compare another feed.');
  s.selected.push(s.film);
  if(s.selected.length===t.path.length)return accept();
  tick('snap');kit();toast('Stop saved. Switch to the next camera.');return
 }
 if(kind==='freeze'||kind==='match'||kind==='cut'){
  const lo=kind==='match'?framePercent(t.frame)-7:t.start,hi=kind==='match'?framePercent(t.frame)+7:t.end;
  const at=100*$('#clip').currentTime/film[t.film].duration;
  if(at>=lo&&at<=hi)return accept();
  pause();return miss(at<lo?'Too early. Move forward a little.':'Too late. Drag the timeline back.')
 }
 if(kind==='orient')return s.flip===0?accept():miss('Check the sides and the top of the frame again.');
 if(kind==='tally')return s.amount===t.answer?accept():miss('Check that count once more. Use half speed for a closer look.');
 if(kind==='order'){
  if(s.selected.length===t.frames.length&&s.selected.every((v,i)=>v===t.frames[i]))return accept();
  s.selected=[];kit();seek(0);play();return miss('The order breaks the motion. Watch the replay.')
 }
}
function hint(){
 state.hints++;p.hints++;save();
 const s=state,v=$('#clip');let help='';
 const g=s.grid,clock=percent=>stamp(percent*film[s.film].duration/100);
 switch(t.kind){
 case 'mark':case 'crop':case 'follow':
  s.help=true;
  if(t.kind==='follow'){s.speed=.5;v.playbackRate=.5;$('.rate').textContent='½×';help='Hold the circle as it moves. Your progress is cumulative.'}
  else{pause();help='Tap the marked part of the picture.'}
  break;
 case 'orient':help=s.flip===0?'The view is ready to verify.':(s.flip&1?'Flip left and right. ':'')+(s.flip&2?'Flip up and down.':'');break;
 case 'vector':help='Trace the motion towards the '+({left:'left edge',right:'right edge',up:'top',down:'bottom'})[t.dir]+'.';break;
 case 'order':help='Read the pictures from left to right as slots. The first image is in slot '+(s.frames.indexOf(t.frames[0])+1)+'.';
  if(s.hints>1)help='Tap these slots in order, starting from the top left. '+t.frames.map(n=>s.frames.indexOf(n)+1).join(' → ');break;
 case 'grid':{
  const i=g.findIndex((k,n)=>k!==n);
  help='Count across from the top left. Swap tiles '+(i+1)+' and '+(g.indexOf(i)+1)+'.';break
 }
 case 'tally':help=s.hints===1?t.tip:'The count is '+t.answer+'.';break;
 case 'route':case 'source':help='Inspect camera '+String.fromCharCode(65+s.choices.indexOf(t.path[s.selected.length]))+' closely.';break;
 case 'gap':help='Look at image '+(s.frames.indexOf(t.frame)+1)+' in the bottom row.';break;
 default:{
  const pos=t.kind==='trim'?framePercent(s.part?t.last:t.first):t.kind==='match'?framePercent(t.frame):(t.start+t.end)/2;
  help='Look around '+clock(pos)+'.';if(s.hints>1)seek(pos)
 }
 }
 update();$('#help').hidden=false;$('#help').textContent=help;
 if(!$('.viewer.full')&&$('#help').getBoundingClientRect().bottom>innerHeight)$('#help').scrollIntoView({block:'nearest'});
 if($('.viewer.full'))toast(help)
}
function render(target,keep=false){
 const scroll=main.scrollTop;closeFilm();clearTimeout(noticeTimer);$('#notice').classList.remove('show');
 page=target;
 document.body.className=(data.big?'big ':'')+(data.static?'still':'');
 main.className='page-'+target;
 main.innerHTML=({home,files,scene,outcome,settings,how,credits})[target]();
 if($('#query'))$('#query').oninput=e=>{query=e.target.value;$('#lib').innerHTML=listRows();storedScroll=0};
 if(target==='scene')kit();
 if($('#clip'))loadFilm();
 main.scrollTop=keep?scroll:page==='files'?storedScroll:0
}
function openFile(id,replay=false){
 if(page==='files'){storedScroll=main.scrollTop;from='files'}else if(page==='home')from='home';
 c=missions[id];
 if(!data.files[id]||replay)data.files[id]={step:0,hints:0,misses:0,solved:replay};
 p=data.files[id];
 if(p.done)return render('outcome');
 data.active=id;save();initScene();render('scene')
}
function back(){
 if($('.viewer.full')){$('.viewer').classList.remove('full');return true}
 if(page==='home')return false;
 if(page==='credits')render('settings');
 else if(page==='how')render(prev);
 else if(page==='scene'||page==='outcome')render(from);
 else render('home');
 return true
}
window.deviceBack=back;
function action(what){
 const [k,a]=what.split(':'),n=Number(a),s=state,v=$('#clip');
 tick();
 switch(k){
 case 'back':return back();
 case 'case':return openFile(n);
 case 'replay':return openFile(c.id,true);
 case 'files':storedScroll=0;filter='All';query='';return render('files');
 case 'filter':filter=a;storedScroll=0;return render('files');
 case 'sound':data.sound=!data.sound;save();render('home');return toast(data.sound?'Sound on':'Sound off');
 case 'set':data[a]=!data[a];if(a==='hd')preferSmall=false;save();return render('settings',true);
 case 'how':prev=page;return render('how');
 case 'home':case 'settings':case 'credits':return render(k);
 case 'cold':return location.replace('cold.html');
 case 'classic':return location.replace('classic.html');
 case 'hint':return hint();
 case 'play':return v.paused?play():pause();
 case 'quality':if(hdOnly)return loadFilm(true);data.hd=$('.quality').textContent==='4K';preferSmall=false;save();return loadFilm(true);
 case 'zoom':return $('.viewer').classList.toggle('full');
 case 'speed':
  s.speed=s.speed===1?.5:1;v.playbackRate=s.speed;
  if($('#insert'))$('#insert').playbackRate=s.speed;
  $('.rate').textContent=s.speed===1?'1×':'½×';return;
 case 'feed':
  if(s.film===s.choices[n])return;
  s.film=s.choices[n];loadFilm();kit();return;
 case 'add':s.amount=Math.max(0,Math.min(99,s.amount+n));return kit();
 case 'flip':s.flip^=n;return kit();
 case 'reset':s.grid=shuffle(Array.from({length:t.cols*2},(_,i)=>i),s.salt);s.pick=-1;return kit();
 case 'still':{
  if(!ready())return;
  const f=s.frames[n],i=s.selected.indexOf(f);
  if(t.kind==='gap')return f===t.frame?accept():miss('That image comes outside the gap. Check the motion.');
  if(i<0)s.selected.push(f);else s.selected.splice(i,1);
  kit();return
 }
 case 'start':case 'end':{
  if(!ready())return;
  if(k==='end'&&!s.part)return toast('Mark the start first.');
  pause();
  const n=k==='start'?t.first:t.last;
  if(Math.abs(s.progress-framePercent(n))>7)return miss('The frame does not match the '+(k==='start'?'in':'out')+' point.');
  if(k==='end')return accept();
  s.part=1;s.hints=0;$('#help').hidden=true;kit();return toast('Start saved. Find the end frame.')
 }
 case 'confirm':return confirmShot()
 }
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-do]');
 if(el&&el.isConnected){ev.preventDefault();action(el.dataset.do)}
});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.preventDefault();back()}});
render('home');if(memoryOnly)toast('No storage. Progress lasts only for this session.')
