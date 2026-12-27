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
