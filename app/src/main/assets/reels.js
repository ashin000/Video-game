'use strict';
// Each instruction describes a piece of film evidence. Positions and timing are
// relative to the uncropped source, so UHD, HD and enlarged playback agree.
const methods={
 freeze:['Intercept','Pause on the event. Drag the timeline to move a single frame at a time.'],
 mark:['Scene search','Tap the objects directly in the film, in the order given. You can pause first.'],
 order:['Reconstruction','Watch the film. Tap the recovered frames in time order, earliest first. Tap a number to undo it.'],
 grid:['Signal repair','Swap two pieces by tapping them. Keep swapping until the moving picture fits together.'],
 follow:['Live tracking','Hold a finger on the target as it moves. Lift to pause tracking. You can slow the video down.'],
 match:['Synchronise','Match the playing video to the reference image. Pause or drag the timeline, then lock the frame.'],
 crop:['Trace detail','Find this enlarged detail in the full recording. Tap its centre in the video.'],
 source:['Camera search','Switch camera feeds below. Watch the selected feed and keep the one that fits the clue.'],
 route:['Trace the route','Use the camera tabs. Save each feed in the order described.'],
 orient:['Fix reflection','Use the two flip controls to restore the real view. Check which side the landmarks belong on.'],
 cut:['Foreign footage','There is a brief cut to another camera. Catch it while it is visible or pause and scrub back.'],
 vector:['Direction of travel','Swipe across the video in the direction of the movement. You can pause before you swipe.'],
 trim:['Extract a clip','Use the timeline to find the two reference frames. Mark the start and then the end.'],
 gap:['Missing frame','Watch for the gap between the two reference frames. Choose the missing moment from the strip below.'],
 tally:['Visual count','Watch the recording, then use the counter below to log how many you saw.']
};
const missions=[];
function C(title,city,intro,outcome,...shots){
 missions.push({id:missions.length,title,city,intro,outcome,shots});
}
function shot(kind,film,prompt,opts={}){return {kind,film,prompt,...opts}}
const F=(f,q,start,end)=>shot('freeze',f,q,{start,end});
const P=(f,q,...marks)=>shot('mark',f,q,{marks});
const G=(f,q,...frames)=>shot('order',f,q,{frames});
const J=(f,q,cols=2)=>shot('grid',f,q,{cols});
const H=(f,q,mark,hold=1.25)=>shot('follow',f,q,{mark,hold});
const A=(f,q,frame)=>shot('match',f,q,{frame});
const K=(f,q,x,y,frame=4)=>shot('crop',f,q,{x,y,frame});
const S=(f,q,...others)=>shot('source',f,q,{pool:[f,...others],path:[f]});
const R=(q,path,...others)=>shot('route',path[0],q,{pool:[...path,...others],path});
const O=(f,q,flip=1)=>shot('orient',f,q,{flip});
const X=(f,q,foreign,at,width=14)=>shot('cut',f,q,{foreign,start:at,end:at+width});
const D=(f,q,dir)=>shot('vector',f,q,{dir});
const B=(f,q,first,last)=>shot('trim',f,q,{first,last});
const L=(f,q,first,frame,last,...outsiders)=>shot('gap',f,q,{first,last,frame,frames:[frame,...outsiders]});
const N=(f,q,answer,tip)=>shot('tally',f,q,{answer,tip});
const coordinate=(x,y,rx=12,ry=16,x1=x,y1=y)=>['',x,y,x1,y1,rx,ry];
function targetAt(t,mark,percent){
 const pt=typeof mark==='number'?places[t.film][3][mark]:mark;
 const [,x,y,x1,y1,rx,ry]=pt;
 return [x+(x1-x)*percent/100,y+(y1-y)*percent/100,rx,ry]
}
function shuffle(items,salt){
 const result=mix(items,salt);
 if(result.every((v,i)=>v===items[i]))result.push(result.shift());
 return result
}
const framePercent=i=>100*(i+.5)/9;
const isFeed=t=>t.kind==='source'||t.kind==='route';
const stamp=(s)=>Math.floor(s/60)+':'+pad(Math.floor(s%60))+'.'+Math.floor(s*10+1e-5)%10;
