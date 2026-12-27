"""Optional end-to-end checks with Python Playwright and an H.264-capable Chromium.
Run after preparing the film assets. Set BROWSER_PATH to use a particular Chromium.
No credentials or network access are used by these checks.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parent
assets=root.parent/'app/src/main/assets'
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BROWSER_PATH'),headless=True,args=['--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required','--allow-file-access-from-files'])
 p=b.new_page(viewport=dict(width=360,height=740),is_mobile=True,has_touch=True)
 p.on('pageerror',lambda x: errors.append(str(x)))
 p.goto((assets/'classic.html').as_uri())
 p.evaluate("document.fonts.ready")
 p.evaluate("data.static=true; data.hd=true; data.sound=false;save()")
 for index in range(100):
    p.evaluate("""id=>{
       const run=q=>{const el=document.querySelector('[data-do="'+q+'"]');if(!el)throw Error(q+' missing '+page);el.click()};
       if(id===0)run("case:0");else run("case:"+id);
       if(page!=='hub'||id!==c.id)throw Error('navigate');
       run('locked');if(page!=='hub')throw Error('lock');
       run('talk');run('ask:'+(id%2));run('ask:'+(1-id%2));run('scene');
       if(p.talk!==3||page!=='scene')throw Error('chat');
    }""",index)
    p.evaluate("""async()=>{const v=document.querySelector("video");if(v.readyState<2)await new Promise((resolve,reject)=>{v.addEventListener("loadeddata",resolve,{once:true});setTimeout(()=>reject("timeout "+v.src+" "+v.readyState),6000)})}""")
    p.evaluate("""()=>{
        const run=q=>document.querySelector('[data-do="'+q+'"]').click();
        const rect=$('#frame').getBoundingClientRect(),sp=position(c,0);
        $('#frame').dispatchEvent(new MouseEvent('click',{clientX:rect.left+sp[0]*rect.width/100,clientY:rect.top+sp[1]*rect.height/100,bubbles:true}));
        if(!p.site)throw Error(c.id+' scene');
        run('records');
    }""")
    p.evaluate("""async()=>{const v=document.querySelector("video");if(v.readyState<2)await new Promise((resolve,reject)=>{v.addEventListener("loadeddata",resolve,{once:true});setTimeout(()=>reject("timeout "+v.src+" "+v.readyState),6000)})}""")
    p.evaluate("""()=>{
       const test=(condition,s)=>{if(!condition)throw Error(s+' '+c.id)};
       const run=q=>{const el=document.querySelector('[data-do="'+q+'"]');if(!el)throw Error(q+' missing '+page);el.click()};
       run('seek:'+((c.segment+1)%3));run('freeze');test(!p.captured,'bad frame');
       run('seek:'+c.segment);run('freeze');test(p.captured,'missed frame');
       for(let digit of '0000')run('key:'+digit);
       test(!p.report,'bad code');
       for(let digit of c.pin)run('key:'+digit);
       test(p.report,'no report');test($('#refstamp').textContent==='LS-'+c.ref,'stamp');
       run('verdict');
       const answer=c.options.indexOf(c.truth);
       run('choose:'+((answer+1)%3));test(!p.done&&p.wrong,'wrong answer');run('verdict');run('choose:'+answer);
       test(p.done&&count()===c.id+1,'progress');
       test(main.innerText.includes(c.ending),'ending');
       test(main.scrollWidth<=main.clientWidth+1,'overflow');
    }""")
    if (index+1)%10==0: print('Passed',index+1,flush=True)
 p.reload()
 assert p.evaluate('count()')==100
 p.locator('[data-do="files"]').first.click()
 p.locator('[data-do="filter:Solved"]').click()
 assert p.locator('.fileitem').count()==100
 p.locator('#query').fill("Kovalam")
 assert p.locator('.fileitem').count()==10
 p.locator('[data-do="case:0"]').click()
 p.locator('[data-do="notes"]').click()
 p.locator('#memo').fill('test note <text>')
 p.locator('[data-do="hub"]').click()
 p.locator('[data-do="result"]').click()
 p.locator('[data-do="replay"]').click()
 assert p.evaluate('p.note')=='test note <text>' and p.evaluate('count()')==100
 assert not errors,errors
 for width,height in ((384,752),(752,384),(320,640),(412,840)):
    p.set_viewport_size(dict(width=width,height=height))
    p.evaluate("p.site=false; p.talk=3; render('scene')")
    p.wait_for_timeout(400)
    p.locator('[data-do="zoom"]').first.tap()
    p.wait_for_timeout(100)
    box=p.locator('#frame').bounding_box()
    nx,ny=(.46,.31) if height>=width else (.31,.54)
    p.touchscreen.tap(box['x']+nx*box['width'],box['y']+ny*box['height'])
    assert p.evaluate('p.site'),(width,height,box)
    print('PASS enlarged landmark',width,height)
 assert not errors,errors
 print("PASS persistent progress, search, notes, replay and 100 complete playthroughs with incorrect choices and retries.")
 b.close()
