'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../app/src/main/assets');
const source=['world.js', ...Array.from({length:10},(_,n)=>'cases/'+n+'.js')].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
const cases=vm.runInNewContext(source+'\nArray.from({length:100},(_,i)=>makeCase(i))');
const unique=f=>new Set(cases.map(f)).size;
for(const key of ['title','hook','ref','chat','log','ending','report','question']){
    assert.equal(unique(c=>c[key]),100,key+' must be unique');
}
assert.equal(unique(c=>c.area+'/'+c.reel),100);
assert.equal(unique(c=>c.options.indexOf(c.truth)),3);
assert.equal(unique(c=>c.kind),4);
for (let c of cases){
 for(const attr of ['name','hook','title','chat','log','report','question','truth','ending']){
    assert.ok(typeof c[attr]==='string'&&c[attr].length>1,attr+' in '+c.id);
 }
 assert.equal(c.options.length,3);
 assert.equal(new Set(c.options).size,3);
 assert(c.options.includes(c.truth));
 assert.equal(c.frames.filter(f=>f.code===c.ref).length,1);
 assert.equal(c.frames[c.segment].code,c.ref);
 assert.match(c.pin,/^[0-9]{4}$/);
 assert(c.stamp>=0&&c.stamp<1440);
 const num=String(c.ref),hr=String(Math.floor(c.stamp/60)).padStart(2,'0'),mn=String(c.stamp%60).padStart(2,'0');
 assert.equal(c.pin,[num,hr+mn,num.substring(2)+mn,num.substring(0,2)+hr][c.kind]);
 for (let n=1;n<5;n++)assert(c.spot[n]>0&&c.spot[n]<100);
}
console.log('PASS: 100 stories, 100 unique pairs of film clips, 4 record puzzles, 300 answer choices.');

// The default video edition has no code entry, interview gate or text verdict.
const sources=JSON.parse(fs.readFileSync(path.join(dir,'../../../../footage.json'),'utf8'));
const scripts=['world.js','reels.js','missions.js'].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
const {missions,methods,targetAt}=vm.runInNewContext(scripts+'\n;({missions,methods,targetAt})');
const tasks=missions.flatMap(m=>m.shots);
assert.equal(missions.length,100);
assert.equal(sources.length,37);
assert.equal(new Set(sources.map(s=>s.id)).size,sources.length);
for(const key of ['title','intro','outcome'])assert.equal(new Set(missions.map(m=>m[key])).size,100);
assert.equal(new Set(tasks.map(s=>s.prompt)).size,tasks.length,'Every task must have a distinct instruction');
assert.equal(new Set(missions.map(m=>m.shots.map(s=>s.kind).join('/'))).size,100,'Duplicate method sequence');
assert.equal(new Set(tasks.map(s=>s.film)).size,32);
assert.equal(new Set(tasks.map(s=>s.kind)).size,15);
for(const m of missions){
 assert.ok(m.shots.length>=1&&m.shots.length<=5);
 if(m.id)assert.notEqual(m.shots[0].kind,missions[m.id-1].shots[0].kind,'Opening of '+m.title);
 for(const [i,s] of m.shots.entries()){
  assert.ok(methods[s.kind]&&sources[s.film]&&s.prompt.length>12,m.title);
  if(i)assert.notEqual(s.kind,m.shots[i-1].kind,m.title);
  if(s.pool){
   assert.equal(s.pool.length,new Set(s.pool).size,m.title);
   assert.equal(s.path.length,new Set(s.path).size);
   assert(s.path.every(f=>s.pool.includes(f))&&s.pool.every(f=>sources[f]));
  }
  for(const n of [...s.frames||[],s.frame,s.first,s.last].filter(n=>n!==undefined))assert(Number.isInteger(n)&&n>=0&&n<=8,m.title);
  if(s.kind==='order')assert(s.frames.every((n,j)=>!j||n>s.frames[j-1]),m.title);
  if(s.kind==='gap')assert.deepEqual([...s.frames].filter(f=>f>s.first&&f<s.last),[s.frame],m.title);
  if(s.kind==='trim')assert(s.last-s.first>1);
  if(s.kind==='cut')assert(sources[s.foreign]&&s.foreign!==s.film);
  if(s.start!==undefined)assert(s.start>=0&&s.end<=100&&s.end-s.start>=9,m.title);
  if(s.kind==='vector')assert(['left','right','up','down'].includes(s.dir));
  if(s.kind==='orient')assert([1,2,3].includes(s.flip));
  if(s.kind==='grid')assert([2,3].includes(s.cols));
  if(s.kind==='tally')assert(s.answer>=1&&s.answer<=99&&s.tip);
  for(const mark of s.marks||[s.mark].filter(n=>n!==undefined)){
   for(const at of [0,50,100])assert(targetAt(s,mark,at).every(n=>n>0&&n<100),m.title);
  }
 }
}
console.log('PASS: 100 unique investigation paths, '+tasks.length+' prompts, 15 methods, '+sources.length+' films in the combined library.');

// Each cold case must be playable even when the earlier cases are untouched.
const cold=vm.runInNewContext(fs.readFileSync(path.join(dir,'cold/cases.js'),'utf8')+'\ncoldFiles');
assert.equal(cold.length,3);
const leads=cold.flatMap(c=>c.leads);
assert.equal(new Set(leads.map(l=>l.id)).size,12);
assert.equal(new Set(leads.map(l=>l.task)).size,12);
for(const [i,story] of cold.entries()){
 assert(sources[story.film]&&story.leads.length===4);
 assert.equal(story.choices.length,story.endings.length);
 assert(story.choices[story.best]&&new Set(story.choices).size===story.choices.length);
 assert(story.endings.every(([name,desc])=>name&&desc));
 const available=new Set();
 for(let pass=0;pass<story.leads.length;pass++)story.leads.forEach((l,n)=>{
  assert(sources[l.film]&&l.finding&&l.hint&&l.task&&l.badge);
  if(l.requires.every(dep=>available.has(dep)))available.add(n);
 });
 assert.equal(available.size,story.leads.length,story.title+' has inaccessible leads');
 assert.equal(fs.readFileSync(path.join(dir,'cold/'+i+'.ogg')).subarray(0,4).toString(),'OggS');
}
console.log('PASS: 3 cold cases, 12 reachable leads, 11 final choices and 3 ambient tracks.');
