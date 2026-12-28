"""Exercise every cold-case lead, alternate ending, saved note and retry on mobile."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

assets = Path(__file__).resolve().parent.parent / 'app/src/main/assets'
errors = []

with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.getenv('BROWSER_PATH'),
        args=['--no-sandbox', '--disable-dev-shm-usage',
              '--autoplay-policy=no-user-gesture-required', '--allow-file-access-from-files'])
    p = browser.new_page(viewport={'width': 390, 'height': 817}, is_mobile=True, has_touch=True)
    p.set_default_timeout(9000)
    p.on('pageerror', lambda exc: errors.append(str(exc)))

    def go(*actions):
        for action in actions:
            p.locator(f'[data-do="{action}"]').first.evaluate('e=>e.click()')

    def set_range(selector, value):
        p.locator(selector).evaluate(
            "(e,n)=>{e.value=n;e.dispatchEvent(new Event('input'))}", value)

    def at(name):
        assert p.evaluate('screenName') == name, p.evaluate('[screenName, id, index, run]')
        assert p.evaluate('main.scrollWidth <= main.clientWidth+1')

    def wait_for(expression):
        for _ in range(500):
            if p.evaluate(expression):
                return
            p.wait_for_timeout(25)
        raise AssertionError(expression)

    def seek(at):
        set_range('#scrub', at)
        wait_for("!document.querySelector('video').seeking")

    p.goto((assets/'index.html').as_uri())
    p.locator('[data-do="cold"]').first.tap()
    p.wait_for_url('**/cold.html')
    for case, best in enumerate([1, 2, 1]):
        at('shelf')
        go('open:'+str(case))
        at('intro')
        wait_for("document.querySelector('video').readyState >= 2")
        wait_for("fx && fx.readyState >= 2")
        p.evaluate('data.hd=true')
        go('board', 'lead:3')
        at('board')
        p.locator('summary').first.click()
        p.fill('#notes', 'Keep & check <this> '+str(case))
        for lead in ([1, 0, 3, 2] if case == 0 else [0, 1, 2, 3]):
            go('lead:'+str(lead))
            at('exhibit')
            wait_for("document.querySelector('video[data-film]').readyState >= 2")
            which = p.evaluate('leadNow.id')
            print(case, which, flush=True)
            go('hint')
            assert p.inner_text('#hint')
            if which == 'statement':
                seek(100)
                go('collect')
                at('exhibit')
                seek(650)
            elif which == 'numbers':
                go('digit:10', 'digit:11')
            elif which == 'light':
                sheet = p.locator('#sheet')
                box = sheet.bounding_box()
                sheet.tap(position=dict(x=box['width']*.78, y=box['height']*.80))
            elif which == 'press':
                go('ask:2', 'ask:3')
            elif which == 'signal':
                go('pulse:Long', 'undo', 'pulse:Short', 'pulse:Short', 'pulse:Long')
            elif which == 'offset':
                go(*(['minute:-1']*6))
            elif which == 'radio':
                set_range('#dial', 73)
            elif which == 'current':
                go('dir:up')
                at('exhibit')
                box = p.locator('#frame').bounding_box()
                p.mouse.move(box['x']+60, box['y']+40)
                p.mouse.down()
                p.mouse.move(box['x']+60, box['y']+120)
                p.mouse.up()
            elif which == 'order':
                go('frame:1', 'frame:3', 'frame:0', 'frame:2')
            elif which == 'tape':
                go('side:B')
                seek(750)
            elif which == 'splice':
                seek(500)
                wait_for("!document.querySelector('#other').hidden")
            elif which == 'ticket':
                go('stub:0', 'stub:2')
            if which not in ('ticket', 'current'):
                go('collect')
            at('reveal')
            go('back')
            at('board')
            if p.evaluate('file.found.length') == 2:
                p.reload()
                go('open:'+str(case))
                at('board')
                assert p.input_value('#notes') == 'Keep & check <this> '+str(case)
                assert p.evaluate('file.found.length') == 2
                p.evaluate('data.hd=true')
                go('report')
                if case == 0:
                    go('pin:0', 'pin:1')
                go('vote:'+str(best), 'file')
                at('result')
                assert p.evaluate('file.missing && !file.closed')
                go('board')
        go('report')
        if case == 0:
            go('pin:1', 'pin:2')
        for vote in range(p.evaluate('book.choices.length')):
            if vote == best:
                continue
            go('vote:'+str(vote), 'file')
            at('result')
            assert p.evaluate('!file.lastOK && !file.missing && !file.closed')
            go('report')
        go('vote:'+str(best), 'file')
        at('result')
        assert p.evaluate('file.lastOK && file.closed && file.outcomes.length===book.choices.length+1')
        go('shelf')
    p.reload()
    assert p.evaluate('Object.values(saves).filter(x=>x.closed).length') == 3
    go('back')
    p.wait_for_url('**/index.html')
    assert not errors, errors
    browser.close()
    print('PASS: all 12 leads, 11 endings, 3 incomplete reports, recovery, notes and saves')
