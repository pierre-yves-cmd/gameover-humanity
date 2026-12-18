from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for w,h in [(1366,850),(390,844),(820,1180),(844,390)]:
        p=browser.new_page(viewport=dict(width=w,height=h))
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
        p.set_default_timeout(4000)
        p.clock.install()
        p.goto('http://127.0.0.1:8000/')
        for lang in ('fr','en'):
            if lang=='en': p.click('#lang')
            p.click('#arcStart')
            p.click('#tiles button:nth-child(2)')
            p.click('#shield')
            p.click('#pause')
            p.clock.fast_forward(6000)
            assert p.is_visible('#report')
            p.click('#again')
            p.clock.fast_forward(21000)
            p.wait_for_timeout(160)
            print(w,lang,p.inner_text('#remaining'),errors,flush=True)
            assert p.is_enabled('#aid')
            p.click('#aid')
            assert p.is_disabled('#aid')
            if os.getenv('CAPTURE'): p.screenshot(path=f'../work/{w}{lang}.png')
            assert p.evaluate("""()=>[...document.querySelectorAll('#arc button:not(dialog button),#alert,#resource')].every(b=>{
                const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1
            })""")
            p.clock.fast_forward(25000)
            p.wait_for_selector('#totalPoints')
            seed=p.inner_text('#case')
            if os.getenv('CAPTURE'): p.screenshot(path=f'../work/{w}end.png')
            p.click('#again')
            p.clock.fast_forward(46000)
            p.wait_for_selector('#totalPoints')
            assert seed==p.inner_text('#case')
            assert int(p.inner_text('#totalPoints'))==p.evaluate("""()=>{let s=resilience(parseInt($('case').innerText.split('/')[1],16));while(s.tick<450)s.step();return s.parts().reduce((a,b)=>a+b)}""")
            p.click('#fresh')
            p.click('#pause')
            p.click('#exitArc')
            assert p.is_visible('#arcStart') and not errors,errors
        p.close()
    # Freeze wall time between user inputs for an exactly reproducible win.
    import datetime
    p=browser.new_page(viewport=dict(width=1366,height=850))
    p.clock.install(time=datetime.datetime(2026,1,1,tzinfo=datetime.timezone.utc))
    p.clock.pause_at(datetime.datetime(2026,1,1,0,1,tzinfo=datetime.timezone.utc))
    p.add_init_script('crypto.getRandomValues = a => a.fill(1)')
    p.goto('http://127.0.0.1:8000/')
    if os.getenv('CAPTURE'): p.screenshot(path='../work/home.png')
    p.evaluate("$('arcStart').click()")
    p.clock.fast_forward(9000)
    for i in range(7):
        p.clock.fast_forward(5000)
        p.evaluate("document.querySelector('.incoming').click(); $('shield').click()")
    p.clock.fast_forward(1100)
    assert p.inner_text('#verdict')=='Mission réussie'
    assert p.inner_text('#totalPoints')=='5801'
    if os.getenv('CAPTURE'): p.screenshot(path='../work/win.png')
    p.reload()
    assert p.is_visible('#daily') and '5801' in p.inner_text('#best')
    p.evaluate("$('daily').click()")
    p.clock.fast_forward(46000)
    assert 'Défi du jour' in p.inner_text('#case')
    browser.close()
