'use strict';
const dossiers=[];
// Each tracked landmark uses relative x/y coordinates at the beginning and end of a clip.
// Bounds are wide enough for a thumb on a small display. No server or location permission.
const places = [
 ['Kovalam','Kerala','Lighthouse Beach',[
 ['the striped lighthouse',31,54,29,56,10,17],
 ['the line of white surf',61,75,61,75,27,13],
 ['the palms to the left of the tower',15,58,13,59,13,11]]],
 ['Mumbai','Maharashtra','Suburban line',[
 ['the roof over the near platform',84,18,84,18,16,19],
 ['the train as it passes',77,60,23,67,23,28],
 ['the tower block beyond the tracks',33,12,33,12,14,13]]],
 ['Munnar','Kerala','Upper tea estate',[
 ['the white building above the bend',46,20,61,27,14,13],
 ['the curved rows of tea bushes',30,77,34,80,26,19],
 ['the blue bus on the bend',63,54,42,61,16,13]]],
 ['Kochi','Kerala','Freight quay',[
 ['the ship tied to the quay',41,60,13,60,25,16],
 ['the bright warehouse roofs',38,24,24,23,23,14],
 ['the open water below the ship',64,84,60,84,27,14]]],
 ['Bengaluru','Karnataka','East interchange',[
 ['the crossing of the two roads',47,46,53,46,15,16],
 ['the small blue lights on the left',12,33,10,33,12,14],
 ['the road running down to the bottom edge',71,90,65,90,16,16]]],
 ['Alappuzha','Kerala','Lake embankment',[
 ['the small red roof between the waters',53,55,54,62,13,12],
 ['the trees on the narrow bank',32,50,28,52,14,13],
 ['the open water on the lower left',17,82,18,82,18,15]]],
 ['Nilgiris','Tamil Nadu','Forest pass',[
 ['the mountain road in the foreground',86,85,49,85,16,17],
 ['the dense trees on the left',21,48,18,49,20,33],
 ['the patch of mist high above the bend',69,14,48,15,21,19]]],
 ['Salem','Tamil Nadu','Southern bypass',[
 ['the divided highway',47,79,48,79,15,24],
 ['the small blue roofs on the right',80,61,87,64,15,15],
 ['the side road joining from the left',21,79,19,88,18,16]]],
 ['Pune','Maharashtra','Industrial estate',[
 ['the floodlit yard',32,54,33,62,19,16],
 ['the thin diagonal strip of light above the yard',65,18,65,21,22,10],
 ['the brightest corner on the right of the yard',52,50,51,59,11,12]]],
 ['Gurugram','Haryana','Office district',[
 ['the violet lighting between the towers',66,24,56,82,20,21],
 ['the amber lights behind the towers',24,57,14,29,20,21],
 ['the tall tower with a red roof light',90,25,31,68,20,24]]]
];
const sources=['Timing desk','Call room','Site inspection','Traffic desk','Gallery review','Records desk','Paper archive','Radio room','Night shift','Field notes'];
const pad=(n,count=2)=>String(n).padStart(count,'0');
const time=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const serial=i=>pad(i+1,3);
function mix(list,seed){
 let a=list.slice(),x=seed+1709;
 for(let n=a.length-1;n>0;n--){x=(Math.imul(x,1664525)+1013904223)>>>0;const j=(x>>>8)%(n+1);[a[n],a[j]]=[a[j],a[n]]}
 return a;
}
function makeCase(id){
 const area=id%10, round=Math.floor(id/10);
 const [city,state,station,points]=places[area];
 const [title,name,hook,chat,log,report,question,truth,a,b,ending]=dossiers[area][round];
 // A unique pair of location and records-room films for every assignment.
 const reel=(round+area*3)%10,spot=points[(round+area*2)%points.length];
 const ref=1000+(id*6271+3162)%8999;
 const stamp=([370,670,554,840,1140,1060,510,804,1205,1210][area])+((id*23)%135);
 const delta=1+((id*17+round)%9), offset=(id%3===0?1:-1)*delta;
 const options=mix([truth,a,b],id*967);
 const segment=(id*7+round*2+1)%3;
 const frames=[0,1,2].map((_,n)=>({code:1000+(ref-1000+(n-segment)*1511+9000)%9000,t:stamp+(n-segment)*delta,at:n*1.55+0.18}));
 const kind=(area+round)%4;
 // Four archive exercises. The evidence itself, including uncertainty, is authored per story.
 const real=frames[segment];
 const pin=[String(ref),time(real.t).replace(':',''),String(ref).slice(-2)+time(real.t).slice(-2),String(ref).slice(0,2)+time(real.t).slice(0,2)][kind];
 const challenge=['Enter the four digits of the field reference.', 'The camera clock runs '+delta+' min '+(offset>0?'fast':'slow')+'. Enter the corrected time as HHMM.','Enter the last two digits of the reference, then the minutes of the field time.', 'Enter the first two digits of the reference, then the hour of the field time.'][kind];
 const lookup=kind===1?time(stamp+offset):time(stamp);
 const clue=['Copy the four digits after LS. Keep the same order.', 'If a clock is fast, subtract the difference. If it is slow, add it. Use four digits.', 'Take two digits from the end of LS and two from after the time separator.', 'Take the first two digits of each value, reference first.'][kind];
 return {id,area,round,city,state,station,title,name,hook,chat,log,report,question,truth,ending,spot,options,reel:10+reel,source:sources[reel],ref,stamp,segment,frames,kind,pin,challenge,lookup,clue};
}
function position(c,progress){
 const [,x,y,x1,y1,w,h]=c.spot;
 return [x+(x1-x)*progress,y+(y1-y)*progress,w,h];
}
