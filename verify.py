"""Play Hide & Zap via an isolated Chrome, using real pointer/keyboard input."""
import argparse
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from math import atan2, hypot, pi, tan
from pathlib import Path
import struct
import subprocess
import threading
import uuid

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parent
SUBPATH = '/hide-and-zap/'


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if not self.path.startswith(SUBPATH):
            self.send_error(404)
            return
        self.path = '/' + self.path[len(SUBPATH):]
        super().do_GET()

    def log_message(self, *_):
        pass


def click(page, name):
    page.get_by_role('button', name=name, exact=True).click()


def menu(page, name):
    click(page, 'Menu')
    click(page, name)


def fingerprint(page):
    page.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    return sha256(page.locator('#space').screenshot(style='#stage > :not(canvas), .controls, .hud { visibility:hidden !important }')).digest()


def touch_event(cdp, kind, x=None, y=None):
    cdp.send('Input.dispatchTouchEvent', {'type':kind,'touchPoints':[] if x is None else [{'x':x,'y':y}]})


def gesture(page, dx, dy, touch=None, *, release=True):
    box = page.locator('#stage').bounding_box()
    x = box['x'] + (box['width'] - dx) / 2
    y = box['y'] + (box['height'] - dy) / 2
    if touch:
        touch_event(touch,'touchStart',x,y)
        if dx or dy:
            touch_event(touch,'touchMove',x+dx,y+dy)
        if release:
            touch_event(touch,'touchEnd')
    else:
        page.mouse.move(x,y)
        page.mouse.down()
        if dx or dy:
            page.mouse.move(x+dx,y+dy,steps=4)
        if release:
            page.mouse.up()


class Lookout:
    def __init__(self, page, index, touch=None):
        self.page = page
        self.touch = touch
        rules=page.evaluate('i=>{const s=JSON.parse(localStorage.getItem("hide-and-zap-v1"));const {eye,yaw,pitch,robots}=SCENES.levels[i].resolve(s.layouts[i]);return {eye,yaw,pitch,robots};}',index)
        box=page.locator('#stage').bounding_box()
        self.w,self.h=box['width'],box['height']
        self.pitch=rules['pitch']
        self.yaw=rules.get('yaw') or 0
        self.eye=rules['eye']
        self.robots=rules['robots']
        self.radians=2*tan((79 if self.w/self.h<.8 else 62)*pi/360)/self.h

    def aim(self, point):
        x,y,z=(p-o for p,o in zip(point,self.eye,strict=True))
        yaw,pitch=atan2(-x,-z),atan2(y,hypot(x,z))
        dx,dy=(yaw-self.yaw)/self.radians,(pitch-self.pitch)/self.radians
        n=max(1, int(max(abs(dx)/(self.w*.64),abs(dy)/(self.h*.64)))+1)
        for _ in range(n):
            gesture(self.page,dx/n,dy/n,self.touch)
        self.yaw,self.pitch=yaw,pitch


def complete(page,index,capture):
    rig=Lookout(page,index)
    count=page.locator('#count')
    total=len(rig.robots)
    if index==9:
        for point in ((-.67,.57,-3.7),(-1,7.4,-15)):
            rig.aim(point)
            click(page,'Zoom in')
            before=fingerprint(page)
            gesture(page,0,0)
            # Reduced motion freezes idle wildlife: only a hit should change the world image.
            assert fingerprint(page)!=before, f'Bird did not react at {point}'
            expect(count).to_have_text(f'0 / {total}')
            expect(page.locator('#warning')).to_be_hidden()
            click(page,'Zoom out')
    if index==0 and rig.robots[-1]['type']=='porter':
        rig.robots[-2:]=reversed(rig.robots[-2:])
    for i,robot in enumerate(rig.robots):
        rig.aim(robot['aim'])
        click(page,'Zoom in')
        if i==0 and index in (0,3,6,8,11):
            capture(page,f'scope-{index+1}')
        if index==0 and robot['type']=='porter':
            capture(page,'clockwork-porter')
        cinematic=index==0 and i+1==total and robot['type']!='porter'
        if cinematic:
            page.emulate_media(reduced_motion='no-preference')
        gesture(page,0,0,release=False)
        expect(count).to_have_text(f'{i} / {total}')
        if cinematic:
            released=page.evaluate('performance.now()')
        page.mouse.up()
        if cinematic:
            expect(page.locator('#stage')).to_have_class('tracking')
            capture(page,'final-shot')
            expect(page.get_by_role('dialog')).to_be_visible()
            assert page.evaluate('performance.now()')-released>=3000, 'Round report cut short the slow-motion finish'
            page.emulate_media(reduced_motion='reduce')
        if index==2 and i==0:
            expect(page.locator('#warning')).to_be_hidden()
            expect(page.locator('#toast')).to_be_hidden()
            expect(count).to_have_text(f'{i} / {total}')
            capture(page,'glass-shattered')
            gesture(page,0,0)
        assert count.inner_text()==f'{i+1} / {total}', f"Missed {robot['name']} ({robot['aim']}) in level {index+1}: {page.locator('#toast').text_content()}"
        if i+1<total:
            click(page,'Zoom out')


def wagon_physics(browser,url,capture):
    """Observe real instance transforms in the playfield; all shots use the desktop controls."""
    context=browser.new_context(viewport={'width':1050,'height':740})
    try:
        page=context.new_page()
        page.goto(url)
        expect(page.locator('#count')).to_have_text('0 / 4')
        rig=Lookout(page,0)
        cdp=context.new_cdp_session(page)
        proto=cdp.send('Runtime.evaluate',{'expression':'THREE.InstancedMesh.prototype'})['result']['objectId']
        meshes=cdp.send('Runtime.queryObjects',{'prototypeObjectId':proto})['objects']['objectId']
        def apples():
            fn='''function(){
              const result=[],pose=new THREE.Matrix4();
              for(const m of this)if(m.userData?.effect==='fruit')m.userData.groups?.forEach((g,i)=>{
                if(!g.carrier)return;
                m.getMatrixAt(i,pose); const a=pose.elements;
                result.push({id:m.id+':'+i,loc:a.slice(12,15),orientation:a.slice(0,3),
                  popped:m.userData.removed?.has(i)??false,
                  frameGone:g.carrier.parts.every(([m,i])=>m.userData.removed?.has(i))});
              });
              return result;
            }'''
            return cdp.send('Runtime.callFunctionOn',{'objectId':meshes,'functionDeclaration':fn,'returnByValue':True})['result']['value']
        before=apples()
        near={p['id']:p for p in before if abs(p['loc'][0]-6)<1 and abs(p['loc'][2]+3)<1}
        far={p['id']:p for p in before if abs(p['loc'][0]+20)<1 and abs(p['loc'][2]+10.9)<1}
        assert len(near)==len(far)==11
        def fire(point):
            rig.aim(point)
            click(page,'Zoom in')
            gesture(page,0,0)
            click(page,'Zoom out')
        # The raised, far-side apples are visible above the front board.
        for p in sorted(near.values(),key=lambda p:-p['loc'][1]):
            x,y,z=p['loc']
            fire([x,y+.09,z])
            shot=apples()
            assert not any(p['frameGone'] for p in shot if p['id'] in near),'Expected a fruit-only shot'
            if any(p['popped'] for p in shot if p['id'] in near):break
        popped={p['id'] for p in shot if p['id'] in near and p['popped']}
        assert len(popped)==1
        fire([6,.81,-2.40])
        capture(page,'wagon-spill')
        for _ in range(30):
            shot=apples()
            load=[p for p in shot if p['id'] in near and p['id'] not in popped]
            if all(p['frameGone'] and p['loc'][1]<.22 for p in load):break
            page.wait_for_timeout(100)
        assert all(p['frameGone'] and not p['popped'] and .07<p['loc'][1]<.22 for p in load),load
        for p in load:
            old=near[p['id']]
            assert hypot(p['loc'][0]-old['loc'][0],p['loc'][2]-old['loc'][2])>.06
            assert p['orientation']!=old['orientation']
        page.wait_for_timeout(1500)
        settled=apples()
        page.wait_for_timeout(350)
        assert settled==apples(),'Fruit did not settle'
        assert all(p==far[p['id']] for p in settled if p['id'] in far)
        assert {p['id'] for p in settled if p['popped'] and p['id'] in near}==popped
        for p in settled:
            if p['id'] in near and not p['popped']:
                fire(p['loc'])
                if any(a['popped'] and a['id']==p['id'] for a in apples()):break
        else:raise AssertionError('Could not hit a settled apple at its new position')
        expect(page.locator('#warning')).to_be_hidden()
        expect(page.locator('#count')).to_have_text('0 / 4')
        print('Orchard: one apple popped, ten fell and rolled after the frame broke, second wagon unaffected; settled fruit remained hittable')
    finally:
        context.close()


def desktop(browser,url,capture):
    context=browser.new_context(viewport={'width':1340,'height':930},reduced_motion='reduce')
    page=context.new_page()
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto(url)
    expect(page.locator('#render-error')).to_be_hidden()
    capture(page,'orchard')
    assert page.locator('#stage').bounding_box()=={'x':0,'y':0,'width':1340,'height':930}
    menu(page,'Route')
    expect(page.get_by_role('button',name='Locked')).to_have_count(14)
    click(page,'Close')
    menu(page,'Blasters')
    expect(page.get_by_role('button',name='Semi-auto')).to_have_attribute('aria-pressed','true')
    expect(page.get_by_role('button',name='Automatic')).to_be_enabled()
    click(page,'Close')
    click(page,'Field notes')
    expect(page.locator('#roster li')).to_have_count(4)
    expect(page.locator('#roster')).to_contain_text('Rust-orange backpack and square shoulders')
    click(page,'Give me a clue')
    expect(page.locator('#clue')).to_contain_text('Knot:')
    click(page,'Give me a clue')
    expect(page.locator('#clue')).to_contain_text('Drip:')
    click(page,'Close')
    before=fingerprint(page)
    gesture(page,-150,12)
    assert fingerprint(page)!=before
    expect(page.locator('#count')).to_have_text('0 / 4')
    gesture(page,0,310)
    page.keyboard.press('z')
    expect(page.locator('#view-mode')).to_have_text('3.5×')
    page.keyboard.press('ArrowRight')
    page.keyboard.press('Space')
    expect(page.locator('#burst')).to_have_class('miss')
    expect(page.locator('#warning')).to_be_hidden()
    expect(page.locator('#toast')).to_be_hidden()
    page.keyboard.press('Escape')
    expect(page.locator('#stage')).not_to_have_class('scoped')
    origin=page.evaluate('JSON.parse(localStorage.getItem("hide-and-zap-v1")).layouts[0]')
    page.reload()
    assert page.evaluate('JSON.parse(localStorage.getItem("hide-and-zap-v1")).layouts[0]')==origin
    rig=Lookout(page,0)
    decoy=page.evaluate('''() => {
      const mask=JSON.parse(localStorage.getItem('hide-and-zap-v1')).layouts[0];
      const {x,y,z}=SCENES.levels[0].pairs[0][1-(mask&1)];
      return [x,y+.42,z];
    }''')
    rig.aim(decoy)
    click(page,'Zoom in')
    before=fingerprint(page)
    gesture(page,0,0)
    expect(page.locator('#warning')).to_be_hidden()
    expect(page.locator('#toast')).to_be_hidden()
    expect(page.locator('#count')).to_have_text('0 / 4')
    assert fingerprint(page)!=before
    capture(page,'prop-broken')
    click(page,'Zoom out')
    rig.aim([-1.233,3.825,-10.793])  # Center of the upper-left window, where both muntins cross.
    click(page,'Zoom in')
    pane=fingerprint(page)
    gesture(page,0,0)
    opened=fingerprint(page)
    assert opened!=pane,'House pane did not reveal its interior'
    # The revealed contents may now react; a second tap must never award a robot or warn.
    gesture(page,0,0)
    expect(page.locator('#count')).to_have_text('0 / 4')
    expect(page.locator('#warning')).to_be_hidden()
    capture(page,'window-interior')
    click(page,'Zoom out')
    rig.aim([1.2,4.6,-10.5])  # Upper wall of the orchard barn, clear of loose props.
    click(page,'Zoom in')
    page.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    # Compare world pixels, not the zoom button's hover state or shot feedback.
    center={'x':568,'y':410,'width':204,'height':110}
    without_burst='#burst { visibility: hidden !important }'
    wall=page.screenshot(clip=center,style=without_burst)
    for _ in range(2):
        gesture(page,0,0)
        expect(page.locator('#warning')).to_be_hidden()
        expect(page.locator('#toast')).to_be_hidden()
        assert page.screenshot(clip=center,style=without_burst)==wall
    expect(page.locator('#count')).to_have_text('0 / 4')
    click(page,'Zoom out')
    rig.aim([7.29,1.24,2.27])  # The unobstructed walker on the right near the camera.
    click(page,'Zoom in')
    gesture(page,0,0)
    expect(page.locator('#warning')).to_contain_text('ducked out of the way')
    expect(page.locator('#warning')).to_be_visible()
    capture(page,'townsperson-warning')
    expect(page.locator('#count')).to_have_text('0 / 4')
    page.reload()
    complete(page,0,capture)
    expect(page.get_by_role('dialog')).to_contain_text('+12 first-clear tokens')
    page.get_by_role('button',name='Next lookout').click()
    expect(page.locator('#place')).to_have_text('Lantern Quay')
    capture(page,'quay')
    menu(page,'Blasters')
    click(page,'Automatic')
    page.reload()
    menu(page,'Blasters')
    expect(page.get_by_role('button',name='Automatic')).to_have_attribute('aria-pressed','true')
    click(page,'Close')
    click(page,'Zoom in')
    # Observe individual shot feedback without introducing a game-only test API.
    page.evaluate('''() => {
      window.shots=0;
      new MutationObserver(changes=>{shots+=changes.filter(r=>r.oldValue==='').length;})
        .observe(document.querySelector('#burst'),{attributes:true,attributeFilter:['class'],attributeOldValue:true});
    }''')
    before=fingerprint(page)
    gesture(page,84,12,release=False)
    assert fingerprint(page)!=before,'Dragging the scope must pan the view'
    page.wait_for_timeout(360)
    page.mouse.move((1340-84)/2,(930-12)/2)
    page.mouse.up()
    assert page.evaluate('shots')==0,'Dragging out and back must not shoot, even in automatic mode'
    page.keyboard.down('Space')
    page.wait_for_function('shots>=3')
    page.keyboard.up('Space')
    fired=page.evaluate('shots')
    page.wait_for_timeout(360)
    assert page.evaluate('shots')==fired
    gesture(page,0,0)
    assert page.evaluate('shots')==fired+1
    click(page,'Zoom out')
    page.reload()
    complete(page,1,capture)
    page.get_by_role('button',name='Next lookout').click()
    capture(page,'moonsoil')
    menu(page,'Blasters')
    click(page,'Semi-auto')
    page.reload()
    expect(page.locator('#place')).to_have_text('Moonsoil Gardens')
    click(page,'Zoom in')
    expect(page.locator('#view-mode')).to_have_text('3.5×')
    click(page,'Zoom out')
    names=page.evaluate('SCENES.levels.map(level=>level.name)')
    for index in range(2,len(names)):
        expect(page.locator('#place')).to_have_text(names[index])
        capture(page,f'world-{index+1:02d}')
        complete(page,index,capture)
        if index+1<len(names):
            page.get_by_role('button',name='Next lookout').click()
    expect(page.get_by_role('dialog')).to_contain_text('Club reunited!')
    expect(page.get_by_role('dialog')).to_contain_text('all 15 lookouts')
    saved='JSON.parse(localStorage.getItem("hide-and-zap-v1"))'
    tour_one=page.evaluate(saved)
    click(page,'Start next tour')
    expect(page.locator('#place')).to_have_text(names[0])
    expect(page.locator('#count')).to_have_text('0 / 4')
    tour_two=page.evaluate(saved)
    assert tour_two['tour']==2 and all(a!=b for a,b in zip(tour_one['layouts'],tour_two['layouts'],strict=True))
    assert tour_two['tokens']==tour_one['tokens'] and tour_two['mode']==tour_one['mode']
    page.reload()
    menu(page,'Route')
    expect(page.locator('#panel-kicker')).to_contain_text('TOUR 2')
    expect(page.get_by_role('button',name='Locked')).to_have_count(14)
    click(page,'Close')
    complete(page,0,lambda *_:None)
    expect(page.get_by_role('dialog')).to_contain_text('Lookout cleared!')
    expect(page.get_by_role('dialog')).not_to_contain_text('first-clear tokens')
    page.get_by_role('button',name='Next lookout').click()
    expect(page.locator('#place')).to_have_text(names[1])
    assert page.evaluate(saved)['layouts']==tour_two['layouts']
    assert not errors, errors
    context.set_offline(True)
    # Exercise a back-of-scene hide offline: the orchard cableway must be visible past the shop.
    page.add_init_script("""if(location.protocol==='file:') localStorage.setItem('hide-and-zap-v1',JSON.stringify({layouts:[2**30+17]}));""")
    page.goto((ROOT/'index.html').as_uri())
    expect(page.locator('#render-error')).to_be_hidden()
    local=Lookout(page,0)
    assert local.eye[2]-local.robots[0]['z']>30, 'Expected the distant cableway, not a foreground substitute'
    local.aim(local.robots[0]['aim'])
    click(page,'Zoom in')
    gesture(page,0,0)
    expect(page.locator('#count')).to_have_text('1 / 4')
    context.close()
    legacy=browser.new_context(viewport={'width':680,'height':540},reduced_motion='reduce')
    with_legacy_save=legacy.new_page()
    with_legacy_save.add_init_script('''if(location.protocol==='http:') localStorage.setItem('hide-and-zap-v1',JSON.stringify({
      level:2,runs:[['pip','till','mote','peb'],['wick','loop','pip','mote','till'],['mote']],
      cleared:[true,true,false],tokens:19,ranks:[1,2,0],equipped:1,muted:true
    }));''')
    with_legacy_save.goto(url)
    expect(with_legacy_save.locator('#count')).to_have_text('1 / 6')
    menu(with_legacy_save,'Blasters')
    expect(with_legacy_save.get_by_role('button',name='Semi-auto')).to_have_attribute('aria-pressed','true')
    expect(with_legacy_save.locator('#panel-kicker')).to_have_text('19 TOKENS')
    assert with_legacy_save.evaluate('JSON.parse(localStorage.getItem("hide-and-zap-v1")).layouts[2]')==0
    legacy.close()
    print('Desktop: fifteen lookouts, glass and prop damage, person-only warning, held fire, 3.5× scope and saved tour rollover')


def mobile(browser,url,capture):
    context=browser.contexts[0]
    phone=context.pages[0]
    cdp=context.new_cdp_session(phone)
    def resize(width,height=844):
        cdp.send('Emulation.setDeviceMetricsOverride', {'width':width,'height':height,'deviceScaleFactor':1,'mobile':True})
    resize(390)
    cdp.send('Emulation.setTouchEmulationEnabled', {'enabled':True,'maxTouchPoints':5})
    errors=[]
    phone.on('pageerror',lambda error:errors.append(str(error)))
    phone.goto(url)
    phone.wait_for_function('navigator.serviceWorker.controller !== null')
    manifest=cdp.send('Page.getAppManifest')
    errors_install=cdp.send('Page.getInstallabilityErrors')['installabilityErrors']
    assert not manifest['errors'] and not errors_install,(manifest['errors'],errors_install)
    data=json.loads(manifest['data'])
    assert data['start_url']==data['scope']=='./' and data['display']=='standalone'
    assert phone.locator('link[rel="apple-touch-icon"]').get_attribute('href')=='icon-180.png'
    for size in (180,192,512):
        icon=context.request.get(f'{url}icon-{size}.png')
        assert icon.ok and struct.unpack('!II',icon.body()[16:24])==(size,size)
    expect(phone.locator('#render-error')).to_be_hidden()
    for width,height in [(320,700),(844,390),(390,844)]:
        resize(width,height)
        box=phone.locator('#stage').bounding_box()
        assert box=={'x':0,'y':0,'width':width,'height':height},box
        for name in ('Menu','Field notes','Zoom in'):
            button=phone.get_by_role('button',name=name,exact=True).bounding_box()
            assert 0<=button['x']<=width-button['width'] and 0<=button['y']<=height-button['height'],(name,button)
    capture(phone,'phone')
    frames=phone.evaluate('''async () => {
      const gl=document.getElementById('space').getContext('webgl2'), clear=gl.clear;
      let frames=0;
      gl.clear=function(mask) { if(mask&gl.COLOR_BUFFER_BIT) frames++; return clear.call(this,mask); };
      try { await new Promise(r=>setTimeout(r,950)); return frames; }
      finally { gl.clear=clear; }
    }''')
    assert 3<=frames<=26, f'Unexpected idle render count in 950ms: {frames}'
    still=fingerprint(phone)
    for _ in range(5):
        phone.evaluate('new Promise(r=>setTimeout(r,220))')
        if fingerprint(phone)!=still:
            break
    else:
        raise AssertionError('The open world did not animate while the phone was idle.')
    phone.emulate_media(reduced_motion='reduce')
    phone.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    still=fingerprint(phone)
    phone.evaluate('new Promise(r=>setTimeout(r,240))')
    assert fingerprint(phone)==still,'Reduced motion must freeze the environmental animation'
    menu(phone,'Install game')
    expect(phone.get_by_role('dialog')).to_contain_text('Add to Home Screen')
    click(phone,'Close')
    rig=Lookout(phone,0,cdp)
    before=fingerprint(phone)
    rig.aim(rig.robots[0]['aim'])
    assert before!=fingerprint(phone)
    expect(phone.locator('#count')).to_have_text('0 / 4')

    def tap_button(selector):
        box=phone.locator(selector).bounding_box()
        touch_event(cdp,'touchStart',box['x']+box['width']/2,box['y']+box['height']/2)
        touch_event(cdp,'touchEnd')
    tap_button('#scope')
    expect(phone.locator('#view-mode')).to_have_text('3.5×')
    capture(phone,'phone-scope')
    gesture(phone,-2,1,cdp,release=False)
    touch_event(cdp,'touchCancel')
    expect(phone.locator('#stage')).to_have_class('scoped')
    expect(phone.locator('#count')).to_have_text('0 / 4')
    saved='JSON.parse(localStorage.getItem("hide-and-zap-v1"))'
    prior=phone.evaluate(saved)
    menu(phone,'简体中文')
    expect(phone.locator('html')).to_have_attribute('lang','zh-Hans')
    click(phone,'发射器')
    expect(phone.get_by_role('button',name='半自动')).to_have_attribute('aria-pressed','true')
    click(phone,'关闭')
    click(phone,'搜寻笔记')
    click(phone,'给我一个提示')
    expect(phone.locator('#clue')).to_contain_text('木结：')
    capture(phone,'phone-chinese-notes')
    click(phone,'关闭')
    assert phone.evaluate(saved)=={**prior,'lang':'zh-Hans'}
    expect(phone.get_by_role('button',name='缩小')).to_be_visible()
    expect(phone.locator('#fire')).to_be_hidden()
    # A pan that returns to its starting point and a stationary hold are not taps.
    touch_event(cdp,'touchStart',90,320)
    touch_event(cdp,'touchMove',135,320)
    touch_event(cdp,'touchMove',90,320)
    touch_event(cdp,'touchEnd')
    touch_event(cdp,'touchStart',90,320)
    phone.wait_for_timeout(460)
    touch_event(cdp,'touchEnd')
    expect(phone.locator('#burst')).not_to_have_class('hit')
    expect(phone.locator('#burst')).not_to_have_class('miss')
    # Normal finger jitter is still one tap; aim stays on the centered robot.
    touch_event(cdp,'touchStart',90,320)
    touch_event(cdp,'touchMove',92,321)
    touch_event(cdp,'touchEnd')
    expect(phone.locator('#count')).to_have_text('1 / 4')
    expect(phone.locator('#toast')).to_contain_text('找到木结')
    context.set_offline(True)
    phone.goto(url+'?offline-relaunch')
    expect(phone.locator('#render-error')).to_be_hidden()
    expect(phone.locator('#count')).to_have_text('1 / 4')
    expect(phone.locator('#place')).to_have_text('皮普金果园')
    click(phone,'菜单')
    click(phone,'关卡路线')
    expect(phone.get_by_role('button',name='未解锁')).to_have_count(14)
    click(phone,'关闭')
    click(phone,'菜单')
    click(phone,'English')
    click(phone,'Close')
    expect(phone.locator('#place')).to_have_text('Pipkin Orchard')
    expect(phone.locator('#count')).to_have_text('1 / 4')
    tap_button('#scope')
    expect(phone.locator('#stage')).to_have_class('scoped')
    click(phone,'Zoom out')
    two_finger_fire(phone,cdp)
    assert not errors,errors
    print(f'Mobile: {frames} animated frames / 950 ms; safe taps, simultaneous aim and fire in both orders, install and offline')


def two_finger_fire(phone,cdp):
    gesture(phone,0,280,cdp)  # Aim above the props to observe shots without changing the scene.
    menu(phone,'Blasters')
    click(phone,'Automatic')
    click(phone,'Zoom in')
    expect(phone.locator('#fire')).to_be_visible()
    phone.evaluate('''() => {
      window.shots=0;
      new MutationObserver(changes=>{shots+=changes.filter(r=>r.oldValue==='').length;})
        .observe(document.querySelector('#burst'),{attributes:true,attributeFilter:['class'],attributeOldValue:true});
    }''')
    box=phone.locator('#fire').bounding_box()
    proto=cdp.send('Runtime.evaluate',{'expression':'THREE.PerspectiveCamera.prototype'})['result']['objectId']
    cameras=cdp.send('Runtime.queryObjects',{'prototypeObjectId':proto})['objects']['objectId']
    def yaw():
        return cdp.send('Runtime.callFunctionOn',{'objectId':cameras,'returnByValue':True,
            'functionDeclaration':'function(){return this.find(c=>c.zoom===3.5).rotation.y}'})['result']['value']
    def touches(kind,*points):
        cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':list(points)})
    for fire_first in (True,False):
        trigger={'id':1 if fire_first else 2,'x':box['x']+box['width']/2,'y':box['y']+box['height']/2}
        aim={'id':2 if fire_first else 1,'x':100,'y':350}
        moved={**aim,'x':174}
        fired=phone.evaluate('shots')
        touches('touchStart',trigger if fire_first else aim)
        if fire_first:
            phone.wait_for_function(f'shots>{fired}')
        else:
            touches('touchMove',moved)
        touches('touchStart',*((trigger,aim) if fire_first else (moved,trigger)))
        before=yaw()
        fired=phone.evaluate('shots')
        # Chromium's synthetic touch list must preserve the contact order.
        touches('touchMove',*((trigger,moved) if fire_first else ({**aim,'x':220},trigger)))
        phone.wait_for_function(f'shots>{fired}')
        assert abs(yaw()-before)>.013, f'Aiming blocked with Fire first={fire_first}'
        touches('touchEnd' if fire_first else 'touchCancel')
        stopped=phone.evaluate('shots')
        phone.wait_for_timeout(390)
        assert phone.evaluate('shots')==stopped, 'Automatic fire continued after touch ended'


def expansion(browser,url,capture):
    with browser.new_context(viewport={'width':1200,'height':800},reduced_motion='reduce') as context:
        page=context.new_page()
        page.add_init_script('''(() => {
          const key='hide-and-zap-v1';
          if(!localStorage.getItem(key)){
            const runs=Array.from({length:12},()=>[]);
            runs[11]=['r0','r1','r2','r3','r4','r5'];
            // Exercise alternate sockets near the new salvage gear and castle planters.
            const layouts=Array(12).fill(null).concat([2**30+9,2**30+151,2**30+34]);
            localStorage.setItem(key,JSON.stringify({level:11,runs,layouts,tourCleared:Array(12).fill(true)}));
          }
        })();''')
        page.goto(url)
        click(page,'Field report')
        names=['Pearlglass Reef','Fernback Valley','Rosecrown Court']
        for index,name in enumerate(names,12):
            click(page,'Next lookout')
            expect(page.locator('#place')).to_have_text(name)
            expect(page.locator('#render-error')).to_be_hidden()
            capture(page,name.lower().replace(' ','-'))
            complete(page,index,capture)
        expect(page.get_by_role('dialog')).to_contain_text('all 15 lookouts')
        click(page,'Start next tour')
        expect(page.locator('#place')).to_have_text('Pipkin Orchard')
    print('Expansion: existing save continued through the reef, dinosaur valley and castle; full tour restarted.')


def graphic_option(browser,url,capture):
    with browser.new_context(viewport={'width':1200,'height':800},reduced_motion='reduce') as context:
        page=context.new_page()
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(url)
        expect(page.locator('#place')).to_have_text('Pipkin Orchard')
        rig=Lookout(page,0)
        saved=page.evaluate('localStorage.getItem("hide-and-zap-v1")')
        point=[7.29,1.24,2.27]
        def shoot():
            click(page,'Zoom in')
            gesture(page,0,0)
        def enable():
            menu(page,'More options')
            page.get_by_label('Enter a code').fill('gore')
            page.get_by_label('Enter a code').press('Enter')
            expect(page.get_by_role('dialog')).to_contain_text('Graphic effects are on for this visit.')
            click(page,'Close')
        menu(page,'More options')
        page.get_by_label('Enter a code').fill('wrong')
        click(page,'Apply')
        expect(page.get_by_role('status').filter(has_text='Code not recognized.')).to_be_visible()
        click(page,'Close')
        rig.aim(point)
        shoot()
        expect(page.locator('#warning')).to_be_visible()
        click(page,'Zoom out')
        page.reload()
        rig=Lookout(page,0)
        enable()
        rig.aim([7.84,.01,2.27])
        shoot()
        expect(page.locator('#burst')).not_to_have_class('visitor-down')
        expect(page.locator('#warning')).to_be_hidden()
        click(page,'Zoom out')
        rig.aim(point)
        shoot()
        expect(page.locator('#burst')).to_have_class('visitor-down')
        expect(page.locator('#warning')).to_be_hidden()
        expect(page.locator('#count')).to_have_text('0 / 4')
        assert page.evaluate('localStorage.getItem("hide-and-zap-v1")')==saved
        click(page,'Zoom out')
        rig.aim([7.3,.36,2.27])
        click(page,'Zoom in')
        capture(page,'graphic-mode-impact')
        gesture(page,0,0)
        expect(page.locator('#burst')).not_to_have_class('visitor-down')
        click(page,'Zoom out')
        menu(page,'More options')
        click(page,'Turn off graphic effects')
        click(page,'Close')
        rig.aim(point)
        shoot()
        expect(page.locator('#warning')).to_be_visible()
        click(page,'Zoom out')
        enable()
        page.reload()
        rig=Lookout(page,0)
        rig.aim(point)
        shoot()
        expect(page.locator('#warning')).to_be_visible()
        assert not errors,errors
    print('Extra setting: bad code rejected; only opted-in direct hits knock villagers down; turning off or reloading restores standard play.')


def robot_wrecks(browser,url,capture):
    with browser.new_context(viewport={'width':1200,'height':800},reduced_motion='reduce') as context:
        page=context.new_page()
        page.add_init_script('''(() => {
          const key='hide-and-zap-v1';
          if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({layouts:[0]}));
        })();''')
        page.goto(url)
        cdp=context.new_cdp_session(page)
        count=page.locator('#count')
        rig=Lookout(page,0)
        first=rig.robots[1]
        def models():
            proto=cdp.send('Runtime.evaluate',{'expression':'THREE.InstancedMesh.prototype'})['result']['objectId']
            return cdp.send('Runtime.queryObjects',{'prototypeObjectId':proto})['objects']['objectId']
        def appearance(meshes,id):
            return cdp.send('Runtime.callFunctionOn',{'objectId':meshes,'returnByValue':True,
                'arguments':[{'value':id}],'functionDeclaration':'''function(id){
                  const color=new THREE.Color(),parts=[];
                  for(const m of this){
                    if(m.userData?.robot!==id) continue;
                    let parent=m;
                    while(parent?.visible&&!parent.isScene) parent=parent.parent;
                    if(!parent?.isScene) continue;
                    m.getColorAt(0,color);parts.push([m.id,color.r+color.g+color.b,m.matrixWorld.elements]);
                  }
                  parts.sort((a,b)=>a[0]-b[0]);
                  return {count:parts.length,light:parts.reduce((sum,p)=>sum+p[1],0),poses:parts.map(p=>p[2])};
                }'''})['result']['value']
        meshes=models()
        intact=appearance(meshes,first['id'])
        rig.aim(first['aim'])
        click(page,'Zoom in')
        gesture(page,0,0)
        expect(count).to_have_text('1 / 4')
        page.wait_for_function('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
        wreck=appearance(meshes,first['id'])
        assert wreck['count']==intact['count']>0 and wreck['light']<intact['light']
        capture(page,'robot-wreck')
        gesture(page,0,0)
        expect(count).to_have_text('1 / 4')
        page.emulate_media(reduced_motion='no-preference')
        page.wait_for_timeout(1050)
        assert appearance(meshes,first['id'])==wreck, 'Tagged robot resumed moving'
        page.emulate_media(reduced_motion='reduce')
        page.reload()
        rig=Lookout(page,0)
        meshes=models()
        expect(count).to_have_text('1 / 4')
        assert appearance(meshes,first['id'])['count']==wreck['count']
        assert abs(appearance(meshes,first['id'])['light']-wreck['light'])<.0001
        remaining=rig.robots[2:]+rig.robots[:1]
        for i,robot in enumerate(remaining,2):
            rig.aim(robot['aim'])
            click(page,'Zoom in')
            if i==4:
                final_intact=appearance(meshes,robot['id'])
                page.emulate_media(reduced_motion='no-preference')
            gesture(page,0,0)
            expect(count).to_have_text(f'{i} / 4')
            if i<4:
                click(page,'Zoom out')
        expect(page.locator('#stage')).to_have_class('tracking')
        expect(page.get_by_role('dialog')).to_contain_text('Lookout cleared!',timeout=10000)
        final_wreck=appearance(meshes,remaining[-1]['id'])
        assert final_wreck['count']==final_intact['count']>0 and final_wreck['light']<final_intact['light']
        click(page,'Next lookout')
        expect(page.locator('#place')).to_have_text('Lantern Quay')
    print('Robot wrecks: visible, dark and stationary after tagging; retained on reload and after the final shot; no duplicate credit.')


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--screenshots',type=Path)
    parser.add_argument('--mobile-only',action='store_true')
    parser.add_argument('--wagon-only',action='store_true')
    parser.add_argument('--expansion-only',action='store_true')
    parser.add_argument('--extra-options-only',action='store_true')
    parser.add_argument('--wrecks-only',action='store_true')
    args=parser.parse_args()
    def capture(page,name):
        if args.screenshots:
            page.screenshot(path=args.screenshots/(name+'.png'),animations='disabled')
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=ROOT)) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}{SUBPATH}'
        session=['agent-browser','--session','hide-zap-'+uuid.uuid4().hex[:9]]
        subprocess.run(['agent-browser','session','list'],check=True)
        try:
            subprocess.run([*session,'--args','--mute-audio','open','about:blank'],check=True)
            endpoint=subprocess.check_output([*session,'get','cdp-url'],text=True).strip()
            with sync_playwright() as playwright:
                browser=playwright.chromium.connect_over_cdp(endpoint)
                if args.wagon_only:
                    wagon_physics(browser,url,capture)
                    return
                if args.expansion_only:
                    expansion(browser,url,capture)
                    return
                if args.extra_options_only:
                    graphic_option(browser,url,capture)
                    return
                if args.wrecks_only:
                    robot_wrecks(browser,url,capture)
                    return
                if not args.mobile_only:
                    desktop(browser,url,capture)
                mobile(browser,url,capture)
        finally:
            subprocess.run([*session,'close'],check=True)
            server.shutdown()


if __name__=='__main__':
    main()
