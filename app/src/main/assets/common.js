'use strict';
const $=s=>document.querySelector(s);
const main=$('#screen');
const hdOnly = window.hdOnly === true;
const allowSetting = ([name]) => name !== 'hd' || !hdOnly;
const resolutionButton = () => btn('quality',hdOnly?'720p':'4K','quality',hdOnly?'Reload 720p video':'Change resolution');
const paths={
 back:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',right:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',
 folder:'M2 19V6q0-2 2-2h5l3 3h8q2 0 2 2v10q0 1-2 1H4q-2 0-2-1zm0-9h20',
 volume:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
 options:'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11 M13 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0m6 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-9 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 pin:'M19 10q0 5-7 12-7-7-7-12a7 7 0 0 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 check:'m4 12 5 5L20 6',help:'M9 9a3 3 0 1 1 4 3l-1 1v1m0 3v.2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 camera:'M3 6h5l2-3h4l2 3h5v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 msg:'M3 5q0-2 2-2h14q2 0 2 2v11q0 2-2 2H9l-6 4zM7 9h10M7 13h6',
 paper:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4',
 scan:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M6 12h12m-6-6v12',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
 play:'M7 4l12 8-12 8z',pause:'M8 5v14m8-14v14',clear:'m6 6 12 12m0-12L6 18',
 bulb:'M9 17v-2a7 7 0 1 1 6 0v2zm1 4h4',loop:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
 lens:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 del:'M2 12l6-8h14v16H8zm9-3 6 6m0-6-6 6', home:'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
 time:'M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 sound:'M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4', zoom:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6'
};
const icon=(n,s=21)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const btn=(go,inside,cl='',label='')=>`<button type="button" data-do="${go}" class="${cl}" ${label?'aria-label="'+label+'"':''}>${inside}</button>`;
const roundBtn=(action,symbol,label)=>btn(action,icon(symbol),'round',label);
const cta=(go,title,sym='next')=>btn(go,`<span>${title}</span>${icon(sym,22)}`,'cta');
const label=(txt,cl='')=>`<div class="over ${cl}">${txt}</div>`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function toast(msg){
 const el=$('#notice');el.textContent=msg;el.classList.add('show');clearTimeout(noticeTimer);
 noticeTimer=setTimeout(()=>el.classList.remove('show'),3000)
}
// Short tactile sound effects. No recorded speech, microphone access or music.
function tick(kind='soft'){
 if(!data.sound)return;
 try{
 const a=audioCtx||(audioCtx=new (window.AudioContext||window.webkitAudioContext)());
 if(a.state==='suspended')a.resume();
 const fx=(start,f,end,d,gain,type)=>{
  const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+start;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.005)
 };
 if(kind==='snap'){fx(0,1000,150,.07,.08,'triangle');fx(.07,650,90,.18,.1,'triangle')}
 else if(kind==='warn'){fx(0,145,78,.3,.105,'triangle')}
 else if(kind==='msg'){fx(0,880,690,.21,.051,'sine');fx(.10,880,690,.18,.04,'sine')}
 else fx(0,440,160,.055,.043,'sine')
 }catch(_){}
}
function hush(){document.querySelectorAll('video').forEach(v=>v.pause());if(audioCtx)audioCtx.suspend().catch(()=>{})}
window.hush=hush;
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
function topBar(name,extra=roundBtn('home','home','Title screen')){
 return `<header>${roundBtn('back','back','Go back')}${label(name)}${extra}</header>`
}
