'use strict';
const KEY='lastseen.cold.v3',PREFS='lastseen.video.v2';
let data={sound:true,hd:false,static:false,big:false},saves={},noticeTimer=0,audioCtx;
try{Object.assign(data,JSON.parse(localStorage.getItem(PREFS)||'{}'));saves=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(_){}
let id=0,index=0,book,file,leadNow,screenName='shelf',run={},small=false,deadline,raf,fx;
const num=i=>String(i+1).padStart(2,'0');
const done=()=>file.found.length;
const found=i=>file.found.includes(i);
const ready=l=>l.requires.every(found);
const line=(a,b)=>`<div class="barline">${a}${b}</div>`;
const cap=(s,cl='')=>label(s,cl);
const hdr=title=>`<header>${roundBtn('back','back','Go back')}${cap(title)}${roundBtn('sound',data.sound?'volume':'mute','Sound on or off')}</header>`;
const more=(action,title,ic='right')=>btn(action,`<b>${title}</b>${icon(ic,19)}`,'next');
const photo=(i)=>'film/'+i+'.webp';
const panel=(i,tag,title,video=true)=>`<div class="cinema" style="background-image:url('${photo(i)}')">${video?'<video muted playsinline loop preload="auto" data-film="'+i+'" poster="'+photo(i)+'"></video>':''}<div>${cap(tag,'mint')}<h2>${title}</h2></div></div>`;
function persist(){
 try{localStorage.setItem(KEY,JSON.stringify(saves))}
 catch(_){toast('Storage unavailable. This session is temporary.')}
}
function setPref(k,value){
 data[k]=value;
 try{const old=JSON.parse(localStorage.getItem(PREFS)||'{}');old[k]=value;localStorage.setItem(PREFS,JSON.stringify(old))}catch(_){}
}
function getFile(i){
 id=i;book=coldFiles[i];
 file=saves[i]||(saves[i]={found:[],outcomes:[],choice:-1,met:false,note:'',hints:0});
}
function shelf(){
 return hdr('Special investigations')+`<div class="content">
 ${cap('Last Seen &nbsp; / &nbsp; Vol. 01','orange')}<h2>Cold cases</h2>
 <p class="muted small">Three fictional investigations. Follow any open lead. Your decisions change how each story ends.</p>
 ${coldFiles.map((x,n)=>{
 const p=saves[n],status=p&&p.closed?'SOLVED':p&&p.met?p.found.length+' / 4 LEADS':'OPEN FILE';
 return btn('open:'+n,`<span class="shelfimg" style="background-image:url('${photo(x.film)}')"></span>
 <div>${line(cap('FILE '+num(n)+' · '+x.city),cap(status,'mint'))}<strong>${x.title}</strong>
 <span class="synopsis">${x.tagline}</span></div>`,'shelfCard')
 }).join('')}
 <p class="muted small">The first story draws on the mystery of D. B. Cooper. All three stories, statements, charts and conclusions are invented. Live-action stock footage illustrates each scene. Dialogue appears as text.</p>
 ${more('home','Back to Last Seen','home')}</div>`
}
function intro(){
 return hdr('Cold case '+num(id))+`<div class="content">
 ${panel(book.film,book.city+' · '+book.period,book.title)}
 <blockquote>${book.hook}<small>${book.sender}</small></blockquote>
 <p>${book.story}</p><p>${book.reopen}</p>
 ${cta('board',file.met?'Back to evidence':'Start investigation','folder')}
 ${cap('Fictional case · Illustrative footage','quiet disclaimer')}</div>`
}
function board(){
 return hdr('Evidence board')+`<div class="content">
 ${line(cap('File '+num(id)+' · '+book.city,'orange'),cap(done()+' / 4 leads','mint'))}
 <h2>${book.title}</h2>
 <div class="segments">${book.leads.map((_,i)=>'<i class="'+(found(i)?'lit':'')+'"></i>').join('')}</div>
 <p class="message">${done()===4?book.question:done()>=2?book.mid:book.reopen}</p>
 ${book.leads.map((l,i)=>{
 let sub=found(i)?l.badge:ready(l)?l.label:'Needs '+l.requires.filter(i=>!found(i)).map(i=>'lead '+num(i)).join(' + ');
 return btn('lead:'+i,`<span class="clipPic" style="background-image:url('${photo(l.film)}')"><em>${num(i)}</em></span>
 <div><b>${l.title}</b><small>${sub}</small></div>${icon(found(i)?'check':ready(l)?'right':'lock',19)}`,'lead '+(found(i)?'solved':!ready(l)?'closed':''))
 }).join('')}
 ${done()>=2?cta('report',file.closed?'Review decision':id===1?'Plot a search':'File your findings',id===1?'pin':'paper'):'<p class="small muted">Follow two leads to unlock a decision. You can gather more evidence first.</p>'}
 ${file.choice>=0?more('result','Read last outcome','check'):''}
 ${more('brief','Revisit the opening','play')}
 <details><summary>Investigator’s notes</summary><textarea id="notes" maxlength="2200" placeholder="Save a theory on this device…">${esc(file.note)}</textarea></details>
 </div>`
}
function player(){
 const l=leadNow;
 return `<div class="monitor"><div id="frame" class="footage">
 <video muted loop playsinline preload="auto" data-film="${l.film}" poster="${photo(l.film)}"></video>
 ${l.id==='splice'?'<video id="other" preload="auto" muted loop playsinline hidden src="film/1s.mp4"></video>':''}
 <div id="guide" class="videoOverlay"></div><span class="rec">● &nbsp;RECONSTRUCTION</span></div>
 <div class="control">
 ${btn('play',icon('play',18),'compact','Play or pause')}<input type="range" min="0" max="1000" value="0" step="1" aria-label="Scrub video" id="scrub"><span id="clock">0.0s</span>
 ${btn('speed','1×','speed','Adjust playback speed')}${resolutionButton()}</div></div>`
}
function exhibit(){
 return hdr('Lead '+num(index)+' / '+num(id))+`<div class="content">
 ${line(cap(leadNow.label,'orange'),btn('hint',icon('bulb',17)+' Hint','minor'))}
 <h3 class="leadtitle">${leadNow.title}</h3>
 ${player()}
 <p class="task">${leadNow.task}</p>
 <p id="hint" hidden class="message"></p><div id="tools"></div>
 <p class="feedback" id="feedback" role="status"></p>
 ${file.found.length?previous():''}</div>`
}
function previous(){
 return `<details class="previous"><summary>Review evidence (${done()})</summary>${file.found.map(i=>`<article>${cap(book.leads[i].badge,'mint')}<p class="small">${book.leads[i].finding}</p></article>`).join('')}</details>`
}
function reveal(){
 const next=book.leads.findIndex((l,i)=>ready(l)&&!found(i));
 return hdr('Finding saved')+`<div class="content">
 ${panel(leadNow.film,'Evidence '+num(index)+' · '+book.city,leadNow.badge)}
 <p class="fact">${leadNow.finding}</p>
 ${done()===2?'<p class="message">'+book.mid+'</p>':''}
 ${cta(done()===4?'report':'board',done()===4?'Make a decision':'Evidence board',done()===4?'paper':'folder')}
 ${next>=0?more('lead:'+next,'Investigate '+book.leads[next].title):''}
 ${more('again','Inspect this clue again','loop')}</div>`
}
function report(){
 const items=file.found.map(i=>{
  const lead=book.leads[i],on=run.pins.includes(i);
  return id===0?btn('pin:'+i,`<i>${on?icon('check',15):num(i)}</i><div><b>${lead.badge}</b><small>${lead.finding}</small></div>`,'pinCard '+(on?'on':'')):
    `<div class="shortFact">${cap(lead.badge,'mint')}<div>${lead.finding}</div></div>`
 }).join('');
 const choose=(i,text)=>btn('vote:'+i,text,'option '+(i===run.vote?'on':''));
 return hdr('Decision desk')+`<div class="content">
 ${cap(book.title,'orange')}<h3>${book.question}</h3>
 ${id===0?'<p class="muted small">Pin two findings to support your decision. You can return for more evidence.</p>':''}
 ${items}
 ${done()<4?'<p class="message">You have '+(4-done())+' open leads. A decision now may leave questions unanswered.</p>':''}
 ${id===1?`<div class="chart">${cap('Search grid · 22:30 · North ↑')}<div class="ocean">${['A','B','C'].map(a=>'<b>'+a+'</b>').join('')}${['A1','B1','C1','A2','B2','C2','A3','B3','C3'].map(a=>{
 let n=book.choices.findIndex(c=>c.startsWith(a));return n<0?'<span>'+a+'</span>':choose(n,a)
 }).join('')}</div><small>${run.vote<0?'Select a highlighted search square.':book.choices[run.vote]}</small></div>`:
 '<div class="options">'+book.choices.map((value,i)=>choose(i,value)).join('')+'</div>'}
 ${cta('file',['Submit report','Send the launch','Open the box'][id])}
 ${more('board','Check the board','folder')}</div>`
}
function result(){
 const ok=file.lastOK;
 const [title,desc]=file.missing?['The review is still open','Your theory may fit. The evidence you filed does not establish it yet.']:book.endings[file.choice];
 return hdr('Case outcome')+`<div class="content">
 ${panel(ok?[33,26,30][id]:book.film,ok?'Finding upheld':'Review requested',title)}
 <p class="fact">${desc}</p>
 <p class="message">${ok?book.epilogue:book.advice}</p>
 ${ok&&id===0&&found(3)?'<p class="small">The editor also prints the date of the misprint. Ravi hands the first edition to Nila himself.</p>':''}
 ${cap('Your decision','orange')}<p class="small">${book.choices[file.choice]}</p>
 ${file.pins.length?'<p class="small muted">'+file.pins.map(i=>book.leads[i].badge).join(' · ')+'</p>':''}
 ${cta(ok?'shelf':'board',ok?'All cold cases':'Reopen the evidence',ok?'folder':'loop')}
 ${more('report','Try another decision','paper')}
 ${ok?more('board','Revisit the evidence','search'):''}
 </div>`
}
const paper=['712405','714607','718392'], ledger=['712405','714670','718392'];
const easy=(k,text)=>btn(k,text,'option');
const archive=[5,0,8,3];
const times=min=>'22:'+pad(min);
const dialog=[
 ['Who gave you the letter?','“A man at the sandbank. He refused payment and walked away. No one got his name.”'],
 ['Did you speak to Leela?','“I read the headline, like everyone else. I never heard the whole interview.”'],
 ['Why does the letter say 714607?','“Wait. I know those last two digits. We had to stop a print run over that mistake.”'],
 ['Show me that first edition.','“Here. January 2025. Look at the line under Roy’s name. I should have checked before calling Nila.”']
];
const capture=txt=>cta('collect',txt,'check');
function toolsForLead(){
 const r=run;
 switch(leadNow.id){
 case 'statement':return '<div id="quote" class="readout"></div>'+capture('Flag this sentence');
 case 'numbers':return `<div class="paper"><div class="barline">${cap('Bank register')}${cap('Roy’s letter')}</div>
 ${ledger.map((row,i)=>`<div class="serialrow"><b>QD ${row}</b><span>QD</span>${paper[i].split('').map((v,j)=>btn('digit:'+(i*6+j),v,r.picks.includes(i*6+j)?'marked':'','Row '+(i+1)+' digit '+(j+1))).join('')}</div>`).join('')}</div>${capture('Check marked digits')}`;
 case 'light':return `<div class="paper paperScan" id="sheet">
   <small>18 August 1998</small><p>I came down by the river.<br>I kept enough for a train south.<br>These numbers are my proof.</p>
   <strong>D. Roy</strong><span id="stamp">MK14 · 2014</span><i id="beam"></i></div>
   <div class="muted small" id="lensLabel">Drag or tap to move the inspection light.</div>${capture('Record watermark')}`;
 case 'press':return `<div class="chat">${r.asked.map(n=>'<b>'+dialog[n][0]+'</b><p>'+dialog[n][1]+'</p>').join('')}</div>
   ${r.asked.includes(3)?'<div class="paper news">HARBOUR POST<small>11 January 2025 · First edition</small><b>Ransom list released</b>QD 712405 · QD 714607 · QD 718392</div>'+capture('Keep the first edition'):
    dialog.map(([q],i)=>r.asked.includes(i)||i===3&&!r.asked.includes(2)?'':easy('ask:'+i,q)).join('')}`;
 case 'signal':return `<div class="wavebox"><div id="pulse"></div><span id="pulseTxt">Waiting for a pulse</span></div>
   <div class="keys">${[0,1,2].map(i=>'<b>'+(r.picks[i]||'·')+'</b>').join('')}</div>
   <div class="tw">${easy('pulse:Short','Short')+easy('pulse:Long','Long')+easy('undo','Undo')}</div>
   ${capture('Identify this light')}`;
 case 'offset':return `<div class="card clocks">
  ${line('Harbour bell','<b>22:00</b>')}${line('Same bell on camera','<b>22:06</b>')}${line('Raw video stamp','<b>22:16</b>')}
  <div class="tw">${easy('minute:-1','−1 min')}<b id="shift">0 min</b>${easy('minute:1','+1 min')}</div>
  ${line('Corrected time','<strong id="corrected">22:16</strong>')}</div>${capture('Save corrected time')}`;
 case 'radio':return `<div class="card radio">${line(cap('Receiver · channel'),'<b id="dialVal">35</b>')}
 <input id="dial" aria-label="Radio channel" type="range" min="1" max="100" value="35">
 <div class="signalbar"><i id="strength"></i></div><div id="quote" class="readout"></div></div>${capture('Log transmission')}`;
 case 'current':return '<div class="tw">'+easy('dir:up','↑ North')+easy('dir:down','↓ South')+'</div><p class="small muted">You can also tap the direction. The numbered positions come from the test buoy log.</p>';
 case 'order':return `<div class="cells">${archive.map((frame,i)=>btn('frame:'+i,`<i style="background-image:url('film/21-frames.webp');background-position:${frame%3*50}% ${Math.floor(frame/3)*50}%"></i><b>${r.picks.includes(frame)?r.picks.indexOf(frame)+1:'+'}</b>`,r.picks.includes(frame)?'selected':'','Film fragment '+(i+1))).join('')}</div>${capture('Reconstruct the reel')}`;
 case 'tape':return `<div class="readout" id="quote"></div><div class="tw">${['A','B'].map(ch=>btn('side:'+ch,'Side '+ch,'option '+(r.side===ch?'on':''))).join('')}</div>${capture('Save tape fragment')}`;
 case 'splice':return '<p class="small muted">Original camera • White locomotive • Mail line</p>'+capture('Flag inserted film');
 case 'ticket':return `<div class="paper">${cap('Receipt · 04 June 2004')}<b>Parcel office &nbsp; / &nbsp; P–71</b><div class="torn">TEAR &nbsp; ◣ ◢ ◣ ◣</div></div>
  ${['18:42 · Mail · Empty tin|◣ ◢ ◣ ◣','19:05 · Local · Film reel|◣ ◢ ◣ ◣','18:42 · Mail · Film reel|◣ ◢ ◣ ◣','18:42 · Mail · Film reel|◢ ◣ ◣ ◢'].map((z,i)=>{const [title,edge]=z.split('|');return btn('stub:'+i,'<b>'+title+'</b><span>'+edge+'</span>','stub option')}).join('')}`
 }
}
function rate(){
 const v=$('video[data-film]');return v&&v.duration?v.currentTime/v.duration:0
}
function update(){
 if(screenName!=='exhibit')return;
 const v=$('video[data-film]'),q=rate(),text=$('#quote'),over=$('#guide');
 $('#scrub').value=Math.floor(q*1000);
 $('#clock').textContent=v.currentTime.toFixed(1)+'s';
 switch(leadNow.id){
 case 'statement':
  text.textContent=q<.26?'Leela · “I saw him turn at the curtain.”':q<.50?'Inspector · “Did you see him jump?”':q<.84?'Leela · “No. I heard a bang. I saw an empty seat.”':'Inspector · “Let the record show that.”';break;
 case 'signal':{
  const on=(q>=.11&&q<.18)||(q>=.32&&q<.39)||(q>=.54&&q<.81);
  over.className='videoOverlay lamp'+(on?' beamOn':'');
  $('#pulse').className=on?'flash':'';
  $('#pulseTxt').textContent=on?'Light on':q>=.81?'End of group':q<.11?'New group':'Light off';
  break}
 case 'current':
  if(!over.firstChild)over.innerHTML='<i class="buoy north">1 · 22:00</i><i class="buoy south">2 · 22:10</i><b class="northup">N ↑</b>';
  over.classList.toggle('late',q>.5);break;
 case 'tape':
  text.textContent=run.side==='A'?(q<.6?'A · “We checked the booking hall. No platform zero.”':'A · [Tape runs out]'):
   q<.27?'B · “Maya, there was no buyer.”':q<.54?'B · [Silence]':'B · “Zero is the floor below the booking hall. Ask for the reel, not the tin.”';break;
 case 'splice':{
   const insert=$('#other'),inside=q>=.40&&q<=.62;
   insert.hidden=!inside;
   if(inside&&v.paused&&insert.readyState>=1){
    let pos=(q-.40)*v.duration;
    if(Math.abs(insert.currentTime-pos)>.05)insert.currentTime=pos
   }
   break}
 }
}
function radio(){
 const value=Number($('#dial').value);
 $('#dialVal').textContent=value;
 const off=Math.abs(73-value);
 $('#strength').style.width=Math.max(2,100-off*3)+'%';
 $('#quote').textContent=off<=2?'Recovered · “Engine dead. Anchor gone. Drifting away from the light.”':off<12?'“… engine … gone …”':'[Radio static]';
 run.tuned=off<=2
}
function toolsMount(){
 $('#tools').innerHTML=toolsForLead();
 if($('#dial')){$('#dial').oninput=radio;radio()}
 if($('#sheet')){
  const el=$('#sheet');
  const scan=e=>{
   const rect=el.getBoundingClientRect();
   const x=Math.max(0,Math.min(100,(e.clientX-rect.left)*100/rect.width));
   const y=Math.max(0,Math.min(100,(e.clientY-rect.top)*100/rect.height));
   $('#beam').style.left=x+'%';$('#beam').style.top=y+'%';
   if(x>=58&&x<=97&&y>66){
     run.seen=true;$('#stamp').classList.add('visible');$('#lensLabel').textContent='Paper batch MK14 · first produced in 2014'
   }
  };
  el.onpointerdown=e=>{if(e.isTrusted)el.setPointerCapture(e.pointerId);scan(e)};
  el.onpointermove=e=>{if(e.buttons)scan(e)}
 }
 if($('#shift')){
   $('#shift').textContent=(run.shift>0?'+':'')+run.shift+' min';$('#corrected').textContent=times(16+run.shift)
 }
 update()
}
function playMedia(){
 document.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{})})
}
function stopMedia(){document.querySelectorAll('video').forEach(v=>v.pause())}
function seek(n){
 const v=$('video[data-film]');if(!v.duration)return;
 stopMedia();v.currentTime=Math.min(v.duration-.04,v.duration*n);update()
}
function attach(keep=false){
 const v=$('video[data-film]');if(!v)return;
 let id=+v.dataset.film,sd=hdOnly||small||data.hd;
 const pos=keep?v.currentTime:0,active=keep?!v.paused:!data.static;
 const btnPlay=$('[data-do="play"]');
 function loop(){
  cancelAnimationFrame(raf);if(!v.isConnected||v.paused)return;
  update();raf=requestAnimationFrame(loop)
 }
 function load(){
  clearTimeout(deadline);
  v.muted=true;
  if($('.quality'))$('.quality').textContent=sd?'720p':'4K';
  v.onloadeddata=()=>{
    if(!v.isConnected)return;
    clearTimeout(deadline);if(pos)v.currentTime=pos;
    v.playbackRate=run.speed||1;update();if(active)playMedia()
  };
  function fail(){
   if(!v.isConnected)return;clearTimeout(deadline);
   if(!sd){sd=true;small=true;load();return}
   if(btnPlay)toast('Cannot play this clip. Use the quality button to retry.')
  }
  v.onerror=fail;
  v.src='film/'+id+(sd?'s':'u')+'.mp4';
  deadline=setTimeout(()=>{if(v.readyState<2)fail()},11500)
 }
 if(btnPlay){
  v.onplay=()=>{btnPlay.innerHTML=icon('pause',17);loop()};
  v.onpause=()=>{btnPlay.innerHTML=icon('play',17);update()};
  v.onseeked=update;
  $('#scrub').oninput=e=>seek(Number(e.target.value)/1000);
  const stage=$('#frame');
  if(leadNow.id==='current'){
   stage.style.touchAction='none';let start;
   stage.onpointerdown=e=>{start=e.clientY;if(e.isTrusted)stage.setPointerCapture(e.pointerId)};
   stage.onpointerup=e=>{if(Math.abs(e.clientY-start)>24)action('dir:'+(e.clientY>start?'down':'up'))};
  }else stage.onclick=()=>action('play')
 }
 load()
}
function ambience(){
 if(fx)fx.pause();
 if(screenName==='intro'&&data.sound){fx=new Audio('cold/'+id+'.ogg');fx.volume=.58;fx.play().catch(()=>{})}
}
function draw(next,keep=false){
 const old=main.scrollTop;
 clearTimeout(deadline);clearTimeout(noticeTimer);cancelAnimationFrame(raf);$('#notice').classList.remove('show');
 document.querySelectorAll('video').forEach(v=>{v.onloadeddata=v.onpause=v.onplay=v.onerror=v.onseeked=null;v.pause();v.removeAttribute('src');v.load()});
 screenName=next;document.body.className=(data.big?'big ':'')+(data.static?'still':'');
 main.className='cold-'+next;main.innerHTML=({shelf,intro,board,exhibit,reveal,report,result})[next]();
 main.scrollTop=keep?old:0;
 if(next==='exhibit')toolsMount();
 if($('#notes'))$('#notes').oninput=e=>{file.note=e.target.value;persist()};
 attach();ambience()
}
function showBoard(){file.met=true;persist();draw('board')}
function inspect(i,retry=false){
 index=i;leadNow=book.leads[i];if(!ready(leadNow))return toast('Collect the linked evidence first.');
 if(found(i)&&!retry)return draw('reveal');
 run={picks:[],asked:[],speed:1,side:'A',shift:0};draw('exhibit')
}
function memo(){
 if(!found(index))file.found.push(index);
 persist();tick('snap');draw('reveal')
}
function wrong(msg){
 tick('warn');
 if($('#feedback')){$('#feedback').textContent=msg;if($('#feedback').getBoundingClientRect().bottom>innerHeight)toast(msg)}
 else toast(msg)
}
function toggle(list,n){
 const pos=list.indexOf(n);if(pos<0)list.push(n);else list.splice(pos,1)
}
function collect(){
 const q=rate(),r=run;let ok=false,tip;
 switch(leadNow.id){
 case 'statement':ok=q>=.50&&q<.84;tip='Flag her reply, after the question and before the inspector speaks again.';break;
 case 'numbers':ok=r.picks.length===2&&r.picks.includes(10)&&r.picks.includes(11);tip='Only two digits differ. Check the second line.';break;
 case 'light':ok=r.seen;tip='Move the light across the lower half of the sheet first.';break;
 case 'press':ok=r.asked.includes(3);tip='Ask for the printed record.';break;
 case 'signal':ok=r.picks.join()==='Short,Short,Long';tip='Compare the length of the last pulse with the first two. Undo a pulse to retry.';break;
 case 'offset':ok=r.shift===-6;tip='Subtract the difference between the two clocks from the raw stamp.';break;
 case 'radio':ok=r.tuned;tip='Tune until the entire caption appears.';break;
 case 'order':ok=r.picks.join()==='0,3,5,8';tip='Watch the replay. The nose comes before the side lettering.';
   if(!ok){r.picks=[];toolsMount();seek(0);playMedia()}break;
 case 'tape':ok=r.side==='B'&&q>=.54;tip='Try side B after the silence.';break;
 case 'splice':ok=q>=.40&&q<=.62;tip=q<.4?'Too early. Look for a yellow cab.':'Too late. Scrub back to the middle of the clip.';break
 }
 if(ok)return memo();wrong(tip||'Check the film again.')
}
function submit(){
 if(run.vote<0)return toast('Choose a decision first.');
 if(id===0&&run.pins.length!==2)return toast('Pin two findings to support your report.');
 file.choice=run.vote;file.pins=run.pins.slice();
 const correct=run.vote===book.best;
 const complete=id===0?run.pins.includes(0)&&run.pins.includes(2):done()===4;
 file.missing=correct&&!complete;
 file.lastOK=correct&&complete;
 if(file.lastOK)file.closed=true;
 const tag=file.missing?'incomplete':file.choice;
 if(!file.outcomes.includes(tag))file.outcomes.push(tag);
 persist();tick(file.lastOK?'snap':'warn');draw('result')
}
function back(){
 switch(screenName){
  case 'shelf':location.replace('index.html');break;
  case 'intro':if(run.fromBoard)showBoard();else draw('shelf');break;
  case 'board':draw('shelf');break;
  case 'result':if(file.lastOK)draw('shelf');else showBoard();break;
  default:showBoard()
 }
 return true
}
function action(value){
 const [k,a]=value.split(':'),n=Number(a),r=run,v=$('video[data-film]');
 if(k!=='sound')tick();
 if($('#feedback'))$('#feedback').textContent='';
 switch(k){
 case 'home':return location.replace('index.html');
 case 'shelf':return draw('shelf');
 case 'back':return back();
 case 'open':getFile(n);run={};return draw(file.met?'board':'intro');
 case 'brief':run={fromBoard:true};return draw('intro');
 case 'board':return showBoard();
 case 'lead':return inspect(n);
 case 'again':return inspect(index,true);
 case 'report':
  run={vote:file.choice,pins:file.pins?file.pins.slice():[]};return draw('report');
 case 'pin':
  if(!r.pins.includes(n)&&r.pins.length>=2)return toast('Tap a pinned finding to remove it first.');
  toggle(r.pins,n);return draw('report',true);
 case 'vote':r.vote=n;return draw('report',true);
 case 'file':return submit();
 case 'result':return draw('result');
 case 'sound':
  setPref('sound',!data.sound);
  $('[data-do="sound"]').innerHTML=icon(data.sound?'volume':'mute');
  ambience();toast(data.sound?'Sound on':'Sound off');return;
 case 'play':return v.paused?playMedia():stopMedia();
 case 'speed':r.speed=r.speed===1?.5:1;document.querySelectorAll('video').forEach(x=>x.playbackRate=r.speed);$('.speed').textContent=r.speed===1?'1×':'½×';return;
 case 'quality':if(hdOnly)return attach(true);setPref('hd',$('.quality').textContent==='4K');small=false;return attach(true);
 case 'hint':$('#hint').hidden=false;$('#hint').textContent=leadNow.hint;file.hints++;persist();return;
 case 'collect':return collect();
 case 'digit':toggle(r.picks,n);break;
 case 'ask':r.asked.push(n);break;
 case 'pulse':if(r.picks.length<3)r.picks.push(a);else toast('Undo a pulse to change it.');break;
 case 'undo':r.picks.pop();break;
 case 'minute':r.shift=Math.max(-15,Math.min(15,r.shift+n));break;
 case 'dir':return a==='down'?memo():wrong('Follow the time labels from the earlier position to the later one.');
 case 'frame':toggle(r.picks,archive[n]);break;
 case 'side':r.side=a;seek(0);playMedia();break;
 case 'stub':return n===2?memo():wrong(['The message asks for a reel, not an empty tin.','The auction time comes from the wrong train.','','Check all four shapes along the torn edge.'][n]);
 default:return
 }
 toolsMount();
 if(k==='ask')$('#tools').lastElementChild.scrollIntoView({block:'nearest'})
}
window.deviceBack=back;
const hushAll=window.hush;
window.hush=()=>{hushAll();if(fx)fx.pause()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&fx)fx.pause()});
document.addEventListener('click',ev=>{
 const button=ev.target.closest('[data-do]');if(button&&button.isConnected){ev.preventDefault();action(button.dataset.do)}
});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.preventDefault();back()}});
draw('shelf');
