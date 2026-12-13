from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(1366,850),(390,844),(820,1180),(844,390)]:
  p=b.new_page(viewport=dict(width=w,height=h))
  errors=[]
  p.on("pageerror",lambda e: errors.append(str(e)))
  p.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
  p.set_default_timeout(10000)
  p.clock.install()
  p.goto('http://127.0.0.1:8000/index.html')
  p.click('#play')
  assert p.is_disabled('#launch')
  for i in range(6):
   p.select_option('#target',str(i))
   assert p.evaluate('''() => {
    const choices=Array.from($("targetCountry").options).slice(1);
    return choices.length>0&&choices.every(o=>observationCountries.some(c=>c.code===o.value&&c.region===tr.en.regions[$("target").selectedIndex]&&c.code!=="CHN"))
   }''')
  p.select_option('#target','0')
  p.select_option('#targetCountry','DEU')
  assert p.input_value('#observeCountry')=='DEU'
  p.select_option('#region','Europe')
  p.fill('#observeSearch','monaco')
  assert p.input_value('#observeCountry')=='MCO'
  p.select_option('#focus','7')
  p.click('#lang')
  p.click('#launch')
  p.clock.fast_forward(1100)
  p.wait_for_timeout(150)
  assert 'China → Germany' in p.inner_text('#incidentFeed')
  assert p.evaluate('''() => {
   let seen=[];
   const original=ParticleSystem.trail;
   ParticleSystem.trail=(_,a,b)=>seen.push([a,b]);
   for(const e of scenarioLinks)AnimationManager.render((e.begin+e.end)/2,false);
   ParticleSystem.trail=original;
   return scenarioLinks.every(({from,to})=>seen.some(([a,b])=>countryPaths.some(c=>c.code===from&&c.anchor===a&&ctx.isPointInPath(c.outline,...a,'evenodd'))&&countryPaths.some(c=>c.code===to&&c.anchor===b&&ctx.isPointInPath(c.outline,...b,'evenodd'))))
  }''')
  p.clock.fast_forward(13400)
  p.wait_for_timeout(160)
  print(w,p.inner_text('#clock'),p.locator('#map').bounding_box(),p.evaluate("document.body.scrollWidth"))
  p.clock.fast_forward(31500)
  p.wait_for_selector('#reset')
  assert 'China → Germany' in p.inner_text('#routeSummary') and 'Monaco' in p.inner_text('#routeSummary')
  assert p.locator('.metric').count()==6
  p.click('#reset')
  p.click('#lang')
  p.click('#launch')
  p.clock.fast_forward(46000)
  p.wait_for_selector('#reset')
  assert 'Chine → Allemagne' in p.inner_text('#history')
  p.goto('http://127.0.0.1:8000/fiction.html')
  p.click('#play')
  p.clock.fast_forward(5500)
  print(p.inner_text('#status'))
  p.click('#reset')
  assert not errors,errors
  p.close()
