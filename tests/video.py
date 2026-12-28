"""Play the 100 video cases through the user controls with local H.264 playback."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

assets = Path(__file__).resolve().parent.parent / "app/src/main/assets"
errors = []
# No calls to the game's success function or modifications to its save data.
# The script derives expected touches from the authored evidence.
solve = r"""async () => {
 const delay=ms=>new Promise(r=>setTimeout(r,ms));
 async function wait(fn,msg){
  for(let i=0;i<600;i++){if(fn())return;await delay(15)}
  throw Error(msg+' '+page+' '+c.id+' '+p.step+' '+t.kind)
 }
 const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+c.title+' '+t.kind)};
 const go=q=>{
  let el=document.querySelector('[data-do="'+q+'"]');check(el,'Missing '+q);
  el.click()
 };
 const media=async()=>{
  await wait(()=>$('#clip').readyState>=2&&(!$('#insert')||$('#insert').readyState>=2),'Media load failed');
  check($('#clip').videoWidth===1280,'No HD fallback');
 };
 const scrub=async pct=>{
  const bar=$('#scrub');bar.value=pct*10;
  bar.dispatchEvent(new Event('input'));
  await wait(()=>!$('#clip').seeking&&$('#clip').readyState>=2,'Seek');
 };
 const touch=(x,y,phase)=>{
  const el=$('#frame'),r=el.getBoundingClientRect();
  el.dispatchEvent(new PointerEvent('pointer'+phase,{clientX:r.left+r.width*x/100,clientY:r.top+r.height*y/100,pointerId:1,isPrimary:true,bubbles:true}));
 };
 const tap=(x,y)=>{touch(x,y,'down');touch(x,y,'up')};
 const old=p.step,task=t;
 await media();
 check(document.documentElement.scrollWidth<=innerWidth,'Horizontal overflow');
 if(old===0){go('hint');check(!$('#help').hidden,'Hint');}
 switch(t.kind){
  case 'freeze':case 'cut':case 'match':{
   let pct=t.kind==='match'?framePercent(t.frame):(t.start+t.end)/2;
   if(t.kind==='cut'){
    await scrub(0);go('confirm');check(p.step===old&&$('#insert').hidden,'Cut false positive')
   }
   await scrub(pct);
   if(t.kind==='cut')check(!$('#insert').hidden,'Missing insert');
   go('confirm');break
  }
  case 'mark':case 'crop':{
   const marks=t.kind==='mark'?t.marks.length:1;
   for(let i=0;i<marks;i++){
    const [x,y]=getTarget();tap(x,y)
   }
   break
  }
  case 'grid':{
   const step=state,cols=t.cols;
   const tile=i=>tap((i%cols+.5)*100/cols,(Math.floor(i/cols)+.5)*50);
   check($('#puzzle').width===960,'Grid');
   for(let n=0;n<cols*2;n++){
    const i=step.grid.findIndex((k,n)=>n!==k);if(i<0)break;
    tile(i);tile(step.grid.indexOf(i))
   }
   break
  }
  case 'follow':{
   const v=$('#clip');if(v.paused)go('play');
   if(state.speed!==1)go('speed');
   let target=getTarget();
   touch(...target.slice(0,2),'down');
   await wait(()=>{if(p.step!==old)return true;
    touch(...getTarget().slice(0,2),'move');return false},'Motion tracking');
   break
  }
  case 'vector':{
   const [x,y]=({right:[90,50],left:[10,50],up:[50,10],down:[50,90]})[t.dir];
   touch(50,50,'down');touch(x,y,'up');break
  }
  case 'source':case 'route':{
   const choices=state.choices;
   const wrong=choices.findIndex(f=>f!==t.path[0]);
   go('feed:'+wrong);await media();go('confirm');
   check(p.step===old&&state.selected.length===0,'Wrong source accepted');
   for(let f of task.path){go('feed:'+choices.indexOf(f));await media();go('confirm')}
   break
  }
  case 'gap':go('still:'+state.frames.indexOf(t.frame));break;
  case 'order':
   for(let f of t.frames)go('still:'+state.frames.indexOf(f));
   go('confirm');break;
  case 'tally':
   for(let i=0;i<t.answer;i++)go('add:1');
   go('confirm');break;
  case 'orient':
   if(t.flip&1)go('flip:1');if(t.flip&2)go('flip:2');go('confirm');break;
  case 'trim':
   go('end');check(!state.part,'Unmarked in point');
   await scrub(framePercent(t.first));go('start');check(state.part===1,'In point');
   await scrub(framePercent(t.last));go('end');break;
  default:throw Error(t.kind)
 }
 check(p.step===old+1&&['scene','outcome'].includes(page),'Did not advance '+task.kind);
 return task.kind
}"""

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("BROWSER_PATH"), headless=True,
        args=["--disable-dev-shm-usage", "--autoplay-policy=no-user-gesture-required", "--allow-file-access-from-files"])
    page = b.new_page(viewport={"width":360,"height":740}, is_mobile=True, has_touch=True)
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto((assets/"index.html").as_uri())
    def click(q):
        page.locator('[data-do="'+q+'"]').first.evaluate("e=>e.click()")
    click("settings")
    compact = page.evaluate("window.hdOnly===true")
    assert page.locator('[data-do="set:hd"]').count() == (0 if compact else 1)
    for name in (["static","sound"] if compact else ["hd","static","sound"]):
        click("set:"+name)
    click("back")
    played=[]
    for i in range(100):
        click("case:"+str(i))
        steps=page.evaluate("c.shots.length")
        for j in range(steps):
            played.append(page.evaluate(solve))
            if i==0 and j==0:
                page.reload()
                click("case:0")
                assert page.evaluate("p.step===1")
        assert page.evaluate("page==='outcome'&&p.done&&p.solved")
        if i%10==9:print("Cases",i+1,"scenes",len(played),flush=True)
    page.reload()
    assert page.evaluate("count()===100")
    click("files")
    click("filter:Solved")
    assert page.locator(".fileitem").count()==100
    page.fill("#query","The Last Connection")
    assert page.locator(".fileitem").count()==1
    click("case:99")
    click("replay")
    assert page.evaluate("p.step===0 && page==='scene' && count()===100")
    click("back")
    click("home") if page.locator('[data-do="home"]').count() else click("back")
    click("settings")
    with page.expect_navigation():
        click("classic")
    assert page.url.endswith("classic.html")
    with page.expect_navigation():
        click("director")
    assert page.evaluate("count()===100")
    b.close()
    assert len(set(played))==15 and len(played)==239
    assert not errors,errors[:5]
    print("PASS: 100 video cases, 239 scenes, all 15 methods, persistence and classic navigation.")
