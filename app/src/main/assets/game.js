'use strict';
const cases=Array.from({length:100},(_,i)=>makeCase(i));
const key='lastseen.india.v1';
let data={files:{},active:0,sound:true,hd:false,big:false,static:false}, memoryOnly=false;
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch(_){memoryOnly=true}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch(_){memoryOnly=true}}
const count=()=>Object.values(data.files).filter(v=>v.solved||v.done).length;
const progress=p=>p.done?4:p.report?3:p.site?2:p.talk===3?1:0;
const nextOpen=from=>{for(let i=1;i<=100;i++){let t=(from+i)%100;if(!(data.files[t]||{}).solved)return t}return 100};
let page='home',prev='home',from='home',filter='All',query='',storedScroll=0,guess='',hint=0,filmIndex=0,filmTimer=0,noticeTimer=0;
let c,p, audioCtx;
const badge=(n)=>label('CASE '+serial(n),'orange');
function home(){
 const id=data.active,f=cases[id],st=data.files[id],num=count(),done=num===100&&(!st||st.done);
 return `<section class="title">
 <div class="poster"></div><div class="shade"></div>
 <div class="toolbar"><div class="brand">${icon('lens',23)}<span>CLASSIC FILES</span></div>
 <div class="group">${roundBtn('sound',data.sound?'volume':'mute','Toggle sounds')}${roundBtn('settings','options','Game settings')}</div></div>
 <div class="landing">
 <div class="super"><i></i>THE INDIA FILES<i></i></div>
 <h1>LAST SEEN<span>.</span></h1>
 <div class="lead">${done?'You closed every file.':(st?'Resume case ':'Case ')+serial(id)+' &nbsp;·&nbsp; '+f.city}</div>
 <div class="episode">${done?'100 investigations':f.title}</div>
 ${cta(done?'files':'case:'+id,done?'Review your cases':st?'Continue':'Start investigation')}
 ${btn('files',icon('folder')+'<b>Case files</b><span>'+num+' / 100</span>'+icon('right',17),'linkrow')}
 <div class="total"><i style="width:${num}%"></i></div>
 ${btn('how',icon('help',16)+' How to play','smalllink')}
 ${btn('director',icon('camera',16)+' Return to video edition','smalllink')}
 </div></section>`
}
function listRows(){
 const term=query.trim().toLowerCase();
 return cases.filter(x=>{
 const stat=data.files[x.id];
 return (filter==='All'||(filter==='Open'&&stat&&!stat.done)||(filter==='New'&&!stat)||(filter==='Solved'&&stat&&stat.solved))&&
 [x.title,x.name,x.city,x.state,x.hook,serial(x.id)].join(' ').toLowerCase().includes(term)
 }).map(x=>{
 const s=data.files[x.id];
 return btn('case:'+x.id,`<span class="pic" style="background-image:url('film/${x.area}.webp')"><em>${serial(x.id)}</em></span><div class="info">${label(x.city+' '+(s?(s.done?' · SOLVED':' · OPEN'):''),s?(s.done?'mint':'orange'):'')}<b>${x.title}</b></div>${icon(s&&s.done?'check':'right',18)}`,'fileitem')
 }).join('')||'<p class="quiet">No cases here. Try another search or filter.</p>'
}
function files(){
 return `${topBar('Case files',label(count()+'/100','orange'))}<div class="content">
 <h2>Investigations</h2>
 <div class="find">${icon('search',19)}<input id="query" value="${esc(query)}" placeholder="Case, place or witness" aria-label="Search all cases" autocomplete="off" type="search"></div>
 <div class="chips">${['All','New','Open','Solved'].map(t=>btn('filter:'+t,t,filter===t?'selected':'')).join('')}</div>
 <div id="lib">${listRows()}</div></div>`
}
const appNames=['Messages','Scene video','Records','Decision'];
const step=(i,description)=>{
 const n=progress(p),a=['talk','scene','records','verdict'][i],s=['msg','scan','folder','paper'][i],active=i===n,done=n>i;
 return btn(i>n?'locked':a,`<span class="appicon">${icon(s,23)}</span><span class="info"><b>${appNames[i]}</b><small>${description}</small></span>${icon(done?'check':active?'right':'lock',19)}`,'approw '+(done?'complete':active?'active':'waiting'))
};
const intro=(f)=>`<div class="local">${icon('pin',16)}${f.city}, ${f.state}</div><h2>${f.title}</h2><p class="hook">${f.hook}</p>`;
function hub(){
 return `<div class="hero" style="--still:url('film/${c.area}.webp')">${topBar('Case '+serial(c.id),roundBtn('how','help','Instructions'))}
 <div class="content">${intro(c)}</div></div>
 <div class="content">
 <div class="barline">${label('Investigation') + label(progress(p)+' / 4','orange')}</div>
 <div class="steps">${[0,1,2,3].map(i=>'<b class="'+(i<progress(p)?'lit':'')+'"></b>').join('')}</div>
 ${step(0,c.name+' · '+(p.talk===3?'Statement saved':'Ask two questions'))}
 ${step(1,p.site?'Field note saved':c.station)}
 ${step(2,p.report?'Record recovered':c.source+' · Match the file')}
 ${step(3,p.done?'Review the outcome':p.wrong?'Revisit your lead':'Compare the evidence')}
 ${p.done?cta('result','View resolution','paper'):''}
 ${btn('notes',icon('paper',17)+(p.note?'Read your notes':'Add a private note'),'smalllink')}
 </div>`
}
const asks=['What do you remember?','Where should I look?'];
function talk(){
 let messages=(p.order||[]).map(i=>`<div class="userbubble">${asks[i]}</div><div class="bubble">${i===0?c.chat:`I marked ${c.station} for the team. Find ${c.spot[0]} in the survey video. There’s a field note attached to that spot.`}</div>`).join('');
 return `${topBar('Messages · '+serial(c.id))}<div class="content stack">
 <div class="identity"><span>${c.name.slice(0,1)}</span><div><h3>${c.name}</h3>${label('Witness · '+c.city)}</div>${icon('msg',24)}</div>
 <div class="transcript"><div class="dispatch">${label('Case brief')}<p>${c.hook}</p></div>${messages}</div>
 <div class="foot">${p.talk===3?cta('scene',p.site?'Review footage':'Open scene video','camera'):label('Select a reply')+asks.map((q,i)=>p.talk&(1<<i)?'':btn('ask:'+i,q+icon('next',18),'choice')).join('')}</div></div>`
}
function notes(){
 return `${topBar('Notebook')}<div class="content">${badge(c.id)}<h2>${c.title}</h2><p>Write your theory here. Your notes stay on this device.</p><textarea id="memo" aria-label="Private notes" rows="7" placeholder="Who, where, when…" maxlength="3000">${esc(p.note||'')}</textarea>${cta('hub','Done','check')}</div>`
}
let preferSmall=false;
function player(id,mode) {
 const poster='film/'+id+'.webp';
 return `<div class="viewer" data-mode="${mode}"><div class="viewport" id="frame" data-id="${id}" role="button" tabindex="0" aria-label="${mode==='site'?'Locate '+c.spot[0]:'Pause or play archive footage'}">
 <video muted playsinline preload="auto" poster="${poster}"></video>
 <div class="fallback" hidden style="background-image:url('${poster}')"></div>
 <i class="edge"></i><div class="hud">${mode==='site'?'SURVEY':'RECORD'} / ${serial(c.id)}</div>
 <span id="trace" hidden></span>
 ${mode==='archive'?'<div id="refstamp"></div>':''}
 </div><div class="control">
 ${btn('play',icon('play',17),'compact','Play or pause')}
 <input id="scrub" type="range" min="0" max="1000" value="0" aria-label="Video position">
 <span id="clock">0:00</span>${resolutionButton()}${btn('zoom',icon('zoom',17),'compact','Enlarge video')}</div></div>`
}
function fieldRow(){
 return `<div class="serial"><div>${label('Field ref')}<strong>LS-${c.ref}</strong></div><div>${label(c.kind===1?'Camera time':'Field time')}<strong>${c.lookup}</strong></div></div>`
}
function scene(){
 return `${topBar('Scene video',roundBtn('hint','bulb','Show landmark hint'))}<div class="content filmview">
 ${label(c.station,'orange')}<h3>${p.site?'Location confirmed':'Find the landmark'}</h3>
 <p>${p.site?'You identified':'Tap'} <b>${c.spot[0]}</b> in the footage.</p>
 ${player(c.area,'site')}
 ${p.site?`<div class="evidence">${label('Attached field note','mint')}<p>${c.log}</p>${fieldRow()}</div>${cta('records','Open records','folder')}`:
 `<div class="explain">${icon('scan',22)}<span>Pause or drag the timeline to inspect a frame. Tap the feature itself to collect the field note.</span></div>${btn('hint',icon('bulb',17)+' Reveal the area','smalllink')}`}
 </div>`
}
function numpad(){
 return `<div class="lockbox">${label('Archive check','orange')}<p>${c.challenge}</p>${fieldRow()}<div class="digits" aria-live="polite"></div>
 <div class="keys">${[1,2,3,4,5,6,7,8,9,'hint',0,'del'].map(i=>btn('key:'+i,i==='del'?icon('del'):i==='hint'?icon('bulb'):String(i),'',i==='hint'?'Help':i==='del'?'Delete digit':'Digit '+i)).join('')}</div>
 <p class="support" id="keyhelp" role="status">Enter four digits to open the record.</p></div>`
}
function records(){
 const text=p.report?'Report recovered':p.captured?'Verify the reference':'Match the record';
 return `${topBar('Records · '+serial(c.id),roundBtn('hint','bulb','Get a hint'))}<div class="content filmview">
 ${label(c.source,'orange')}<h3>${text}</h3>
 ${p.captured?'':`<p>Freeze the clip when <b>LS-${c.ref}</b> appears. Each number links to a different file.</p>`}
 ${p.captured&&!p.report?numpad():player(c.reel,'archive')}
 ${p.report?`<div class="evidence">${label('Verified record · LS-'+c.ref,'mint')}<p>${c.report}</p></div>${cta('verdict','Compare evidence')}`:p.captured?btn('recap',icon('loop',18)+' Review the clip','smalllink'):
 `<div class="logbar">${c.frames.map((v,i)=>btn('seek:'+i,'0:0'+[0,2,4][i],'mark')).join('')}</div>${cta('freeze','Freeze record','scan')}${btn('hint',icon('bulb',17)+' Get a hint','smalllink')}`}
 </div>`
}
function digits(){if($('.digits'))$('.digits').innerHTML=Array.from({length:4},(_,i)=>'<b>'+(guess[i]||'–')+'</b>').join('')}
function capture(){
 const vid=$('video');if(!vid)return;vid.pause();
 if(filmIndex!==c.segment){tick('warn');toast('Different file. Find LS-'+c.ref+' on the timeline.');return}
 p.captured=true;guess='';hint=0;save();tick('snap');render('records')
}
let showingStill=false;
function mountFilm(){
 const v=$('video'),frame=$('#frame');if(!v||!frame)return;
 const index=Number(frame.dataset.id), file=window.film[index];
 const archive=$('.viewer').dataset.mode==='archive',small=hdOnly||data.hd||preferSmall;
 const seek=$('#scrub'),play=$('[data-do="play"]');
 let q=small?'s':'u',fileTime=0;
 showingStill=false;
 function update(){
  if(!v.isConnected)return;
  const t=(showingStill||!v.readyState)?fileTime:v.currentTime||0;
  seek.value=String(Math.round(1000*t/file.duration));
  $('#clock').textContent='0:'+pad(Math.floor(t));
  filmIndex=t<1.67?0:t<3.33?1:2;
  if(archive){
    $('#refstamp').textContent='LS-'+(p.report?c.ref:c.frames[filmIndex].code);
    document.querySelectorAll('.mark').forEach((el,i)=>el.classList.toggle('on',i===filmIndex))
  }else{
    const [x,y]=position(c,showingStill ? 0.05 : t/file.duration),el=$('#trace');
    el.style.left=x+'%';el.style.top=y+'%';el.hidden=!(hint||p.site)
  }
 }
 function restore(){
  if(!v.isConnected)return;
  clearTimeout(filmTimer);
  if(showingStill)return;
  if(q==='u'){q='s';preferSmall=true;load();toast('Using the 720p compatibility video.');return}
  showingStill=true;v.pause();v.hidden=true;$('.fallback').hidden=false;$('.quality').textContent='STILL';
  play.disabled=true;update();toast('Video unavailable. Use the still and timeline.')
 }
 function load(){
   $('.quality').textContent=q==='s'?'720p':'4K';
   v.muted=true;v.src='film/'+index+q+'.mp4';
   clearTimeout(filmTimer);
   filmTimer=setTimeout(()=>{if(v.isConnected&&v.readyState<2)restore()},9500)
 }
 v.onerror=restore;
 v.onloadeddata=()=>{
   if(!v.isConnected)return;
   clearTimeout(filmTimer);if(fileTime>0)v.currentTime=fileTime;update();
   if(fileTime===0&&!data.static&&((archive&&!p.report)||(!archive&&!p.site)))v.play().catch(()=>{})
 };
 v.onplay=()=>{play.innerHTML=icon('pause',17)};
 v.onpause=()=>{play.innerHTML=icon('play',17)};
 v.onended=()=>{play.innerHTML=icon('loop',18)};
 v.ontimeupdate=update;
 v.onseeked=update;
 frame.seekClip=t=>{v.pause();fileTime=t;if(!showingStill&&v.readyState>=1)v.currentTime=t;update()};
 seek.oninput=()=>frame.seekClip(file.duration*Number(seek.value)/1000);
 frame.onclick=e=>{
   if(archive){action('play');return}
   if(p.site){action('play');return}
   const box=frame.getBoundingClientRect(),ratio=showingStill?0.05:v.currentTime/file.duration;
   const [x,y,w,h]=position(c,ratio),sx=(e.clientX-box.left)*100/box.width,sy=(e.clientY-box.top)*100/box.height;
   // The enlarged portrait player is rotated clockwise. Convert back to video space.
   const rotated=frame.parentElement.classList.contains('full')&&matchMedia('(orientation: portrait)').matches;
   const [tx,ty]=rotated?[sy,100-sx]:[sx,sy];
   if(Math.abs(tx-x)<=w&&Math.abs(ty-y)<=h){
      p.site=true;save();tick('snap');render('scene');toast('Landmark matched. Field note attached.');
   }else{v.pause();tick('warn');toast('Try again. Look for '+c.spot[0]+'.')}
 };
 frame.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(archive||p.site){action('play')}else{hint=1;update();frame.onclick({clientX:$('#trace').getBoundingClientRect().left+16,clientY:$('#trace').getBoundingClientRect().top+16})}}};
 frame.syncTrace=update;load();update()
}
function verdict(){
 return `${topBar('Decision · '+serial(c.id),roundBtn('notes','paper','Notes'))}<div class="content">
 ${label(c.title,'orange')}<h3>${c.question}</h3><p class="muted">${c.hook}</p>
 <div class="board">${[[c.name,c.chat,'talk'],['Field note',c.log,'scene'],[c.source,c.report,'records']].map(([a,b,s])=>btn(s,label(a)+b,'entry')).join('')}</div>
 ${p.note?'<p class="note">'+esc(p.note)+'</p>':''}
 ${p.done?cta('result','Read resolution'):label('Choose the best supported lead')+c.options.map((s,i)=>btn('choose:'+i,`<span>${'ABC'[i]}</span><b>${s}</b>${icon('right',16)}`,'choice answer'+(p.wrong===s?' ruled':''))).join('')}
 </div>`
}
function result(){
 const next=nextOpen(c.id),won=p.done;
 return `${topBar('Outcome · '+serial(c.id),roundBtn('files','folder','Case files'))}<div class="content">
 <div class="stamped ${won?'win':''}" style="background-image:linear-gradient(0deg,#0a1519ef,#0a151966),url('film/${won?c.area:c.reel}.webp')">
 <span>${icon(won?'check':'loop',30)}</span>${label(won?'Case closed':'Lead unconfirmed')}<h2>${c.title}</h2></div>
 <div class="evidence">${label(won?'Your finding':'Your lead',won?'mint':'orange')}<h3>${won?c.truth:p.wrong}</h3>
 <p>${won?c.ending:'The desk cannot confirm this lead. Check the independent record before you send a new decision.'}</p></div>
 ${won?`<div class="resolution">${label('Why it fits')}<p>${c.log} ${c.report}</p></div>
 ${next===100?cta('files','All 100 closed','check'):cta('case:'+next,'Next investigation')}
 ${btn('replay',icon('loop',17)+' Replay this case','smalllink')}`:
 `<div class="resolution">${label('Check this detail')}<p>${c.report}</p></div>${cta('verdict','Reopen decision','loop')}${btn('hub','Return to case','smalllink')}`}</div>`
}
function settings(){
 return topBar('Settings')+`<div class="content"><h2>Field kit</h2>
 ${[['sound','Sound effects','Message and camera sounds','sound'],['hd','Prefer 720p','Use less decoding power than 4K','camera'],['big','Larger text','Increase story text size','paper'],['static','Reduce motion','Start clips paused and limit animation','pause']].filter(allowSetting).map(([k,n,d,i])=>btn('set:'+k,icon(i)+'<span class="info"><b>'+n+'</b><small>'+d+'</small></span><span class="switch '+(data[k]?'checked':'')+'"></span>','approw')).join('')}
 <p>${memoryOnly?'Storage is unavailable. Progress lasts only for this session.':'Your progress and notes are saved on this device. Uninstalling clears them.'}</p>
 ${btn('credits','Film credits and information '+icon('right',17),'linkrow')}
 ${btn('how','How to play '+icon('right',17),'linkrow')}</div>`
}
function credits(){
 return topBar('Credits')+`<div class="content"><h2>Behind the files</h2><p>Last Seen · The India Files<br>Video edition · Classic mode</p><p>These stories, witnesses and records are fictional. Scenes are illustrative. The people and real places in the footage have no connection to the incidents. Your own phone, contacts and photos are never accessed.</p>
 <p>Classic mode uses the first twenty clips in this collection. ${hdOnly?'This edition includes 1280 × 720 clips.':'Source files are 3840 × 2160 with sound removed. 4K describes the video file.'} Playback depends on the display and decoder. Cover artwork was AI-generated.</p>
 ${label('Cinematography · Pexels license')}
 ${window.film.map(f=>'<div class="credit"><b>'+esc(f.by)+'</b> · '+f.id+'<small>'+esc(f.title)+'</small></div>').join('')}
 <p>Bebas Neue and DM Sans · SIL Open Font License. License texts are included in the app assets.</p></div>`
}
function how(){
 return topBar('Field guide')+`<div class="content"><h2>How to play</h2><p>You are the investigator. Each file is a separate fictional mystery in India. You can start anywhere. There is no time limit.</p>
 ${[['Interview','Ask both questions in Messages. Remember the landmark.'],['Look closely','Tap the landmark in the survey. Pause, enlarge or drag the timeline. The light bulb shows where to look.'],['Verify','Match the LS number to the changing record. Freeze it and use the instructions to enter a four-digit check. The light bulb gives help in stages.'],['Decide','Compare the witness, field note and record. Pick the answer the evidence supports. Reopen any lead and try again.']].map(([t,d],i)=>'<div class="guide">'+label('0'+(i+1)+' / '+t,'orange')+'<p>'+d+'</p></div>').join('')}
 <p lang="ta">இது ஒரு கற்பனை விசாரணை விளையாட்டு. இரண்டு கேள்விகளையும் கேளுங்கள். காணொளியில் சொன்ன இடத்தைத் தொட்டு, சரியான LS எண்ணைத் தேர்ந்தெடுங்கள். உதவிக்கு விளக்கு சின்னத்தைத் தொடுங்கள். சாட்சியங்களை ஒப்பிட்டு முடிவெடுங்கள்.</p>
 ${cta('back','Got it','check')}</div>`
}
const screens={home,files,hub,talk,scene,records,verdict,result,settings,how,notes,credits};
function render(target,keep=false){
 const oldScroll=main.scrollTop;
 clearTimeout(filmTimer);clearTimeout(noticeTimer);$('#notice').classList.remove('show');
 let old=$('video');if(old){old.pause();old.onerror=null;old.removeAttribute('src');old.load()}
 if(page!==target){hint=0;guess=''}
 page=target;
 document.body.className=(data.big?'big ':'')+(data.static?'still':'');
 main.className='page-'+target;main.innerHTML=screens[target]();
 main.scrollTop=keep?oldScroll:page==='files'?storedScroll:0;
 if($('#query'))$('#query').oninput=e=>{query=e.target.value;$('#lib').innerHTML=listRows();storedScroll=0};
 if($('#memo'))$('#memo').oninput=e=>{p.note=e.target.value;save()};
 if($('.digits'))digits();
 if($('video'))mountFilm();
}
function openFile(id){
 if(page==='files'){storedScroll=main.scrollTop;from='files'}else from='home';
 c=cases[id];p=data.files[id]||(data.files[id]={talk:0,order:[]});
 if(!p.done)data.active=id;
 save();render('hub')
}
function back(){
 if($('.viewer.full')){$('.viewer').classList.remove('full');return true}
 switch(page){
 case 'home':location.replace('index.html');return true;
 case 'hub':render(from);break;
 case 'files':case 'settings':render('home');break;
 case 'credits':render('settings');break;
 case 'notes':case 'how':render(prev);break;
 default:render('hub')
 }
 return true
}
window.deviceBack=back;
function showHint(){
 hint++;
 if(page==='scene'&&p.site){toast('Field note collected. Open Records to continue.');return}
 if(page==='scene'){$('video').pause();$('#frame').syncTrace();toast('Tap the orange marker to read the field note.');return}
 if(page!=='records')return;
 if(p.report){toast('The record is already verified.');return}
 if(!p.captured){$('#frame').seekClip([.4,2.2,4.2][c.segment]);toast('Reference located. Tap Freeze record.');return}
 $('#keyhelp').textContent=hint===1?c.clue:'Enter '+c.pin+' to verify the record.'
}
function enterDigit(a){
 if(a==='hint'){showHint();return}
 if(a==='del'){guess=guess.slice(0,-1);digits();return}
 guess+=a;digits();
 if(guess.length===4){
  if(guess===c.pin){p.report=true;save();tick('snap');render('records');toast('Record verified.')}
  else{tick('warn');guess='';digits();$('#keyhelp').textContent='That code did not match. '+c.clue}
 }
}
function action(what){
 const [k,a]=what.split(':');tick();
 switch(k){
 case 'director':location.replace('index.html');return;
 case 'back':back();return;
 case 'case':openFile(Number(a));return;
 case 'files':storedScroll=0;filter='All';query='';render('files');return;
 case 'filter':filter=a;storedScroll=0;render('files');return;
 case 'sound':data.sound=!data.sound;save();render('home');toast(data.sound?'Sound on':'Sound off');return;
 case 'set':data[a]=!data[a];save();render('settings',true);return;
 case 'how':case 'notes':prev=page;render(k);return;
 case 'ask':if(!(p.talk&(1<<a))){p.talk|=1<<a;p.order.push(Number(a));save();tick('msg')}render('talk',true);main.scrollTop=main.scrollHeight;return;
 case 'locked':toast('Collect the previous clue first.');return;
 case 'hint':showHint();return;
 case 'play':{let v=$('video');if(showingStill){toast('Still image mode. Use the timeline.');return}
 if(v.paused)v.play().catch(()=>toast(hdOnly?'Tap 720p to retry.':'Try the 720p option.'));else v.pause();return}
 case 'zoom':$('.viewer').classList.toggle('full');return;
 case 'quality':if(hdOnly)return render(page,true);data.hd=$('.quality').textContent==='4K';preferSmall=false;save();render(page,true);toast(data.hd?'720p selected':'Trying 4K');return;
 case 'freeze':capture();return;
 case 'seek':$('#frame').seekClip([.35,2,4][a]);return;
 case 'key':enterDigit(a);return;
 case 'recap':p.captured=false;guess='';hint=0;save();render('records');return;
 case 'choose':{
 const right=c.options[a]===c.truth;
 if(right){p.done=true;p.solved=true;p.wrong='';let next=nextOpen(c.id);data.active=next===100?c.id:next;tick('snap')}
 else{p.wrong=c.options[a];tick('warn')}
 save();render('result');return}
 case 'replay':p=data.files[c.id]={talk:0,order:[],note:p.note,solved:true};data.active=c.id;save();render('hub');return;
 default:if(screens[k])render(k)
 }
}
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-do]');if(el){ev.preventDefault();action(el.dataset.do)}});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'){ev.preventDefault();back()}
 if(page==='records'&&$('.digits')){
  if(/^\d$/.test(ev.key))enterDigit(ev.key);
  if(ev.key==='Backspace')enterDigit('del')
 }
});
render('home');
if(memoryOnly)toast('No device storage. This session will not be saved.')
