(() => {
  const {levels} = SCENES;
  const $ = id => document.getElementById(id);
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const modes=[
    ['semi','Semi-auto','Tap the scene to fire at the crosshair.'],
    ['automatic','Automatic','Tap for one shot. Hold Fire with one finger and drag with another to aim.'],
  ];
  const magnification=3.5, firstAutoDelay=230, autoInterval=185;
  const mouseHint=()=>matchMedia('(pointer: fine) and (hover: hover)').matches;
  const store = 'hide-and-zap-v1';
  const previous = (() => { try { return JSON.parse(localStorage.getItem(store)); } catch { return null; } })();
  const state = {
    level:previous?.level??0,tour:previous?.tour??1,tokens:previous?.tokens??0,
    mode:previous?.mode==='automatic'?'automatic':'semi',muted:previous?.muted??true,
    music:previous?.music===true,
    lang:previous?.lang==='zh-Hans'||(previous?.lang!=='en'&&/^zh\b/i.test(navigator.language))?'zh-Hans':'en',
    runs:levels.map((_,i)=>previous?.runs?.[i]??[]),
    cleared:levels.map((_,i)=>previous?.cleared?.[i]??false),
    tourCleared:levels.map((_,i)=>previous?.tourCleared?.[i]??previous?.cleared?.[i]??false),
    // Old saves only knew layout 0. Keep those placements and any partial finds.
    layouts:levels.map((_,i)=>previous?.layouts?.[i]??(!previous?.layouts&&i<(previous?.runs?.length??0)?0:null)),
  };
  function save() { try { localStorage.setItem(store, JSON.stringify(state)); } catch { /* Play continues without storage. */ } }
  const stage = $('stage'), scope = $('scope'), dialog = $('panel'), panel = $('panel-content');
  const warning=$('warning'), fire=$('fire');
  const chinese=()=>state.lang==='zh-Hans';
  const tr=text=>chinese()?ZH[text]??text:text;
  const homeKicker=()=>chinese()?'主屏幕':'HOME SCREEN';
  function languageLabels() {
    document.documentElement.lang=state.lang;
    document.title=chinese()?'寻找机器人 · Hide & Zap':'Hide & Zap — The Lost Robot Club';
    for(const [id,en] of [['menu','Menu'],['notes','Field notes'],['close','Close']]){
      $(id).setAttribute('aria-label',tr(en));$(id).title=tr(en);
    }
    stage.setAttribute('aria-label',tr('Search view'));
    fire.textContent=tr('Fire');
    warning.querySelector('strong').textContent=tr('Not a target');
    warning.querySelector('span').textContent=tr('A townsperson ducked out of the way. Aim at robots only.');
  }
  languageLabels();
  let zoomed=false, drag=null, trigger=null, fireTimer, hintIndex=-1, sound, soundEffects;
  let stopMusic,interacted=false;
  let graphicMode=false;
  let feedbackTimer, warningTimer, resultTimer, clearBonus=0;
  const renderError = (failed,copy='The 3D view was interrupted. Reload the page to try again.') => {
    $('render-error').textContent=tr(copy);
    $('render-error').hidden=!failed;
    scope.disabled=failed;
    if(failed) interrupt();
  };
  let lookout;
  try { lookout = makeLookout($('space'), renderError); }
  catch { renderError(true,'A WebGL 2 browser is needed for the 3D view. Try an up-to-date Chrome or Safari.'); return; }
  let installPrompt, activeLevel;
  const level = () => activeLevel;
  const found = () => state.runs[state.level];
  const isDone = () => found().length === level().robots.length;
  const useFullscreen = document.fullscreenEnabled && document.documentElement.requestFullscreen;
  const number = i => String(i+1).padStart(2,'0');

  function measure() {
    const w=stage.clientWidth,h=stage.clientHeight;
    stage.style.setProperty('--lens', `${Math.min(w*.89,h*.79,670)}px`);
    lookout.resize(w,h);
  }
  function cancelTrigger() {
    clearTimeout(fireTimer);
    trigger=null;
  }
  function fireAutomatically() {
    trigger.repeated=true;
    zap();
    if(trigger) fireTimer=setTimeout(fireAutomatically,autoInterval);
  }
  function pressTrigger(source,allowRepeat=true) {
    if(!zoomed || trigger || dialog.open || scope.disabled || isDone()) return;
    trigger={source,repeated:false};
    if(allowRepeat && state.mode==='automatic'){
      const ctx=audioContext();
      if(ctx?.state==='suspended') ctx.resume().catch(()=>{});
      fireTimer=setTimeout(fireAutomatically,firstAutoDelay);
    }
  }
  function releaseTrigger(source) {
    if(trigger?.source!==source) return;
    const single=!trigger.repeated;
    cancelTrigger();
    if(single) zap();
  }
  function endDrag(release=false) {
    if (!drag) return;
    const {id}=drag;
    drag=null;
    stage.classList.remove('dragging');
    if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
    if(release) releaseTrigger(id);
    else if(trigger?.source===id) cancelTrigger();
  }
  function interrupt() {
    endDrag();
    cancelTrigger();
  }
  function view(scoped) {
    if(!scoped) interrupt();
    zoomed = scoped;
    stage.classList.toggle('scoped',zoomed);
    scope.setAttribute('aria-pressed', String(zoomed));
    fire.hidden=!zoomed || state.mode!=='automatic';
    scope.querySelector('span').textContent=tr(zoomed?'Zoom out':isDone()?'Field report':'Zoom in');
    $('view-mode').textContent=zoomed?`${magnification}×`:'';
    const scopedHint=mouseHint()
      ? state.mode==='automatic'?'Drag to aim · Click or hold Space to fire':'Drag to aim · Click to fire'
      : state.mode==='automatic'?'Drag to aim · Tap to shoot · Hold Fire to repeat':'Drag to aim · Tap to shoot';
    $('instructions').textContent=tr(zoomed?scopedHint:'Drag to look · Zoom to tag');
    lookout.magnify(zoomed?magnification:1);
  }
  function toggleScope() {
    interrupt();
    if (isDone()) { report(); return; }
    view(!zoomed);
    playSound(zoomed?'scope-in':'scope-out');
    if(zoomed) stage.focus({preventScroll:true});
  }
  function nudge(e) {
    if(!drag.panning){
      // Measure from touchdown until the gesture is a drag; never turn it back into a tap.
      if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<(drag.touch?8:4)) return;
      drag.panning=true;
      if(trigger?.source===drag.id) cancelTrigger();
    }
    lookout.pan(e.clientX-drag.x,e.clientY-drag.y);
    drag.x = e.clientX; drag.y = e.clientY;
  }
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch' && drag?.touch && drag.id!==e.pointerId) drag.tapUntil=-Infinity;
  },true);
  stage.addEventListener('pointerdown', e => {
    const touch=e.pointerType==='touch';
    if ((!touch && !e.isPrimary) || e.button!==0 || drag || dialog.open || scope.disabled) return;
    stage.focus({preventScroll:true});
    // A second finger can aim while the first holds Fire, but it can't tap to shoot.
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,touch,tapUntil:e.isPrimary&&!trigger?e.timeStamp+350:-Infinity,panning:false};
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('dragging');
    if(!drag.touch) pressTrigger(e.pointerId,false);
  });
  stage.addEventListener('pointermove', e => { if (drag?.id === e.pointerId) nudge(e); });
  stage.addEventListener('pointerup', e => {
    if (drag?.id !== e.pointerId) return;
    nudge(e);
    if(drag.touch && !drag.panning && e.timeStamp<=drag.tapUntil) pressTrigger(e.pointerId,false);
    endDrag(true);
  });
  for (const event of ['pointercancel','lostpointercapture']) stage.addEventListener(event,e=>{ if (drag?.id === e.pointerId) endDrag(); });
  fire.addEventListener('pointerdown',e=>{
    if(e.button!==0 || trigger) return;
    fire.setPointerCapture(e.pointerId);
    pressTrigger(e.pointerId);
  });
  fire.addEventListener('pointerup',e=>releaseTrigger(e.pointerId));
  for(const event of ['pointercancel','lostpointercapture']) fire.addEventListener(event,e=>{
    if(trigger?.source===e.pointerId) cancelTrigger();
  });
  fire.addEventListener('contextmenu',e=>e.preventDefault());
  fire.addEventListener('click',e=>{if(e.detail===0) zap();}); // Keyboard or assistive activation.
  window.addEventListener('blur',interrupt);
  document.addEventListener('visibilitychange',()=>{if(document.hidden) interrupt();});
  scope.addEventListener('click', toggleScope);
  window.addEventListener('keydown',e=>{
    if (stage.classList.contains('tracking') || dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape' && zoomed) { view(false); return; }
    if (e.key.toLowerCase() === 'z' && !e.repeat) { e.preventDefault(); toggleScope(); return; }
    const active = document.activeElement;
    if (active !== stage && active !== document.body && active !== scope) return;
    const step = e.shiftKey ? 60 : 18;
    const shift = {ArrowLeft:[step,0], ArrowRight:[-step,0], ArrowUp:[0,step], ArrowDown:[0,-step]}[e.key];
    if (shift) { e.preventDefault(); lookout.pan(...shift); }
    if (e.code==='Space' && zoomed && active!==scope) {
      e.preventDefault();
      if(!e.repeat) pressTrigger('space');
    }
  });
  window.addEventListener('keyup',e=>{
    if(e.code==='Space' && trigger?.source==='space'){
      e.preventDefault();
      releaseTrigger('space');
    }
  });

  function audioContext(enabled=!state.muted) {
    if(!enabled || !window.AudioContext || document.hidden) return;
    return sound??=new AudioContext();
  }
  function playSound(kind) {
    const ctx=audioContext();
    if(!ctx) return;
    const automatic=state.mode==='automatic';
    const play=()=>{
      if(state.muted) return;
      (soundEffects??=makeZapAudio(ctx))(kind,automatic);
    };
    if(ctx.state==='running') play();
    else ctx.resume().then(play,()=>{});
  }
  function syncMusic(){
    if(!state.music||document.hidden||!interacted){stopMusic?.();stopMusic=null;return;}
    const ctx=audioContext(true);
    if(!ctx||stopMusic)return;
    const start=()=>{if(state.music&&!document.hidden&&!stopMusic&&ctx.state==='running')stopMusic=startLookoutMusic(ctx);};
    if(ctx.state==='running')start();else ctx.resume().then(start,()=>{});
  }
  function unlockMusic(){interacted=true;syncMusic();}
  document.addEventListener('click',unlockMusic,{capture:true,once:true});
  document.addEventListener('keydown',unlockMusic,{capture:true,once:true});
  document.addEventListener('visibilitychange',syncMusic);
  window.addEventListener('pagehide',()=>{stopMusic?.();stopMusic=null;});
  window.addEventListener('pageshow',syncMusic);
  function menu() {
    open('Hide & Zap',chinese()?'菜单':'MENU',`<div class="menu-list">
      <button type="button" data-menu="route">${icon('map')} ${tr('Route')}</button>
      <button type="button" data-menu="blasters">${icon('kit')} ${tr('Blasters')}</button>
      <button type="button" data-menu="sound" aria-pressed="${!state.muted}">${icon(state.muted?'muted':'sound')} ${tr(state.muted?'Effects off':'Effects on')}</button>
      <button type="button" data-menu="music" aria-pressed="${state.music}">${icon(state.music?'sound':'muted')} ${tr(state.music?'Music on':'Music off')}</button>
      <button type="button" data-menu="language" lang="${chinese()?'en':'zh-Hans'}">${chinese()?'English':'简体中文'}</button>
      <button type="button" data-menu="install">${icon('install')} ${tr('Install game')}</button>
      ${useFullscreen?`<button type="button" data-menu="screen">${tr(document.fullscreenElement?'Exit full screen':'Full screen')}</button>`:''}
      </div><div class="menu-footer"><button type="button" data-menu="more" aria-label="${tr('More options')}" title="${tr('More options')}">…</button></div>`);
  }
  function moreOptions() {
    open(tr('More options'),tr('Settings'),graphicMode
      ? `<p class="panel-intro">${tr('Graphic effects are on for this visit.')}</p><div class="panel-actions"><button type="button" class="plain" data-menu="standard">${tr('Turn off graphic effects')}</button></div>`
      : `<form id="option-code"><label for="option-entry">${tr('Enter a code')}</label><input id="option-entry" name="code" type="text" required maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="option-status"><p id="option-status" role="status" hidden></p><div class="panel-actions"><button class="action" type="submit">${tr('Apply')}</button></div></form>`);
    panel.querySelector('input,button').focus();
  }
  function message(kind,text='') {
    const burst=$('burst'), toast=$('toast');
    burst.className='';
    void burst.offsetWidth; // Restart the burst on consecutive shots.
    burst.className=kind==='robot'?'hit':kind==='visitor-down'?'visitor-down':'miss';
    if(kind==='visitor'){
      warning.hidden=false;
      clearTimeout(warningTimer);
      warningTimer=setTimeout(()=>{warning.hidden=true;},2500);
    }
    if(text){
      clearTimeout(feedbackTimer);
      toast.hidden=false;
      toast.textContent=text;
      feedbackTimer=setTimeout(()=>{toast.hidden=true;},1800);
    }
  }
  function zap() {
    if (!zoomed || dialog.open || isDone() || scope.disabled) return;
    const lastTarget=found().length+1===level().robots.length;
    const {kind,id,sound,tracking}=lookout.shoot(lastTarget?finishTracking:null,finalImpactSound,graphicMode);
    playSound(tracking?'miss':sound??kind);
    if (kind!=='robot') { message(kind); return; }
    const hit=level().robots.find(robot=>robot.id===id);
    found().push(id);
    state.tokens+=5;
    if (isDone()) {
      state.tourCleared[state.level]=true;
      if(!state.cleared[state.level]){
        state.cleared[state.level]=true;
        clearBonus=level().reward;
        state.tokens+=clearBonus;
      }
    }
    save();
    renderProgress();
    message(kind,chinese()?`找到${tr(hit.name)}了！代币 +5`:`${hit.name} found! +5 tokens`);
    if (isDone()) {
      view(false);
      if(tracking){stage.classList.add('tracking');stage.closest('main').inert=true;}
      else resultTimer=setTimeout(()=>{ if (!dialog.open && isDone()) report(); },550);
    }
  }
  function finalImpactSound(){playSound('robot-burst');}
  function finishTracking(){
    stage.classList.remove('tracking');stage.closest('main').inert=false;
    report();
  }

  function renderProgress() {
    $('count').textContent=`${found().length} / ${level().robots.length}`;
    $('marks').innerHTML=level().robots.map(robot=>`<i${found().includes(robot.id)?' class="done"':''}></i>`).join('');
  }
  function notes() {
    hintIndex=-1;
    open(tr('Field notes'),tr(level().district),`<p class="panel-intro">${tr(level().brief)}</p><ul id="roster" aria-label="${tr('Robots to find')}">${level().robots.map(robot=>{
      const tagged=found().includes(robot.id);
      return `<li class="robot-card">${icon(tagged?'check':'scope')}<strong>${tr(robot.name)} · ${tr(robot.model)}</strong><small>${tr(tagged?'Found':robot.feature)}</small></li>`;
    }).join('')}</ul><button type="button" class="hint" data-hint ${isDone()?'disabled':''}>${icon('compass')} ${tr('Give me a clue')}</button><p id="clue" role="status" hidden></p>`);
  }
  function hint() {
    playSound('hint');
    const remaining=level().robots.filter(robot=>!found().includes(robot.id));
    hintIndex=(hintIndex+1)%remaining.length;
    const {name,clue}=remaining[hintIndex];
    $('clue').textContent=`${tr(name)}${chinese()?'：':': '}${tr(clue)}`;
    $('clue').hidden=false;
  }
  function newLayout(index) {
    const previous=state.layouts[index], combinations=1<<levels[index].robots.length;
    const mask=previous===null?Math.floor(Math.random()*combinations):
      (previous+1+Math.floor(Math.random()*(combinations-1)))%combinations;
    // Keep the original socket bits; the upper bits dress the scene independently.
    return 2**30+mask+combinations*Math.floor(Math.random()*0x1000000);
  }
  function nextTour() {
    state.tour++;
    state.runs=levels.map(()=>[]);
    state.tourCleared.fill(false);
    state.layouts=levels.map((_,i)=>newLayout(i));
    enter(0);
  }
  function enter(index,replay=false) {
    if (replay) state.runs[index]=[];
    if (replay || state.layouts[index]===null) state.layouts[index]=newLayout(index);
    state.level=index;
    activeLevel=levels[index].resolve(state.layouts[index]);
    clearBonus=0;
    clearTimeout(resultTimer);
    clearTimeout(feedbackTimer);
    clearTimeout(warningTimer);
    $('toast').hidden=warning.hidden=true;
    interrupt();
    if (dialog.open) dialog.close();
    $('place').textContent=tr(level().name);
    lookout.place(level(),found());
    renderProgress();
    view(false);
    save();
  }
  function open(title,kicker,content,cue='menu') {
    interrupt();
    $('panel-title').textContent=title;
    $('panel-kicker').textContent=kicker;
    panel.innerHTML=content;
    if (!dialog.open){dialog.showModal();playSound(cue);}
  }
  const unlocked = i => i === 0 || state.tourCleared[i-1];
  function route() {
    open(tr('Lookout route'),chinese()?`第 ${state.tour} 轮 · 共 ${levels.length} 关`:`TOUR ${state.tour} · ${levels.length} LOOKOUTS`,`<p class="panel-intro">${chinese()?'找齐本关的机器人即可进入下一关。完成一轮后，机器人会换地方躲藏。':'Clear each lookout to open the next. Finish the tour to start again with new hiding spots.'}</p><div class="panel-list">${levels.map((spot,i)=>{
      const finished=state.runs[i].length===spot.robots.length;
      return `<div class="entry"><span class="entry-badge">${number(i)}</span><div><b>${tr(spot.name)}</b><small>${chinese()?'已找到 ':''}${state.runs[i].length} / ${spot.robots.length}${chinese()?'':' found'}${state.tourCleared[i]?(chinese()?' · 本轮已完成':' · Cleared this tour'):''}</small></div><button type="button" data-level="${i}" ${unlocked(i)?'':'disabled'}>${unlocked(i)?tr(finished?'Replay':state.runs[i].length?'Resume':'Search'):`${icon('lock')} ${tr('Locked')}`}</button></div>`;
    }).join('')}</div>`);
  }
  function blasters() {
    open(tr('Blasters'),`${state.tokens} ${chinese()?'枚代币':'TOKENS'}`, `<p class="panel-intro">${chinese()?'两种发射器都配有 3.5 倍瞄准镜，可随时切换。':'Both use a 3.5× scope. Switch any time.'}</p><div class="panel-list">${modes.map(([id,name,note],i)=>
      `<div class="entry"><span class="entry-badge" aria-hidden="true">${i?'•••':'•'}</span><div><b>${tr(name)}</b><small>${tr(mouseHint()?(i?'Click once or hold Space for continuous fire.':'Click once to fire.'):note)}</small></div><button type="button" data-mode="${id}" aria-label="${tr(name)}" aria-pressed="${state.mode===id}">${tr(state.mode===id?'In use':'Select')}</button></div>`
    ).join('')}</div>`);
  }
  function report() {
    const next=state.level+1;
    const last=next===levels.length;
    const zh=chinese();
    const title=last?(zh?'全员到齐！':'Club reunited!'):(zh?'本关完成！':'Lookout cleared!');
    const detail=last?(zh?`你已完成全部 ${levels.length} 关！下一轮从皮普金果园重新出发，机器人会换到新的藏身处。你的代币会保留。`:`You’ve cleared all ${levels.length} lookouts. The next tour starts back at Pipkin Orchard, with new hiding spots in every world. You keep your tokens.`):(zh?`机器人都找到了！下一站：${tr(levels[next].name)}。`:`Every robot is accounted for. Next stop: ${levels[next].name}.`);
    const tally=zh?`找到 ${level().robots.length} 个机器人`:`${level().robots.length} robots found`;
    const bonus=clearBonus?(zh?` · 首次通关奖励 ${clearBonus} 枚代币`:` · +${clearBonus} first-clear tokens`):'';
    open(title,tr(level().name),`<p class="panel-intro">${detail}</p><div class="report">${tally}${bonus}</div><div class="panel-actions">${last?`<button type="button" class="action" data-tour>${zh?'开始下一轮':'Start next tour'}</button>`:`<button type="button" class="action" data-level="${next}">${zh?'下一关':'Next lookout'} ${icon('arrow')}</button>`}<button type="button" class="plain" data-replay>${zh?'重玩本关':'Replay this lookout'}</button></div>`,'clear');
  }
  function installHelp() {
    const already=matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const zh=chinese();
    const intro=already?(zh?'游戏已作为独立应用打开。':'Hide &amp; Zap is already running as an installed app.')
      : !isSecureContext||!('serviceWorker' in navigator)||location.protocol==='file:'?(zh?'请在手机上打开游戏的 HTTPS 网址进行安装。':'Open the game’s HTTPS website on your phone to install it.'):null;
    const help=zh?'<p><b>安卓：</b>在 Chrome 中打开 ⋮ 菜单，选择「安装应用」或「添加到主屏幕」。</p><p><b>iPhone 或 iPad：</b>在 Safari 中轻点「分享」→「添加到主屏幕」。如果看到「作为网页 App 打开」，请将其开启，再轻点「添加」。</p>':'<p><b>Android:</b> In Chrome, open the ⋮ menu and choose <b>Install app</b> or <b>Add to Home screen</b>.</p><p><b>iPhone or iPad:</b> In Safari, tap <b>Share → Add to Home Screen</b>. Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.</p>';
    open(zh?'安装游戏':'Install Hide & Zap',homeKicker(),`<p class="panel-intro">${intro??(zh?'安装后可从主屏幕启动。首次联网打开后，无网络时也能玩。':'Install Hide &amp; Zap to play from your Home Screen. After the first online visit, it also works offline.')}</p>${intro?'':`${installPrompt?`<div class="panel-actions"><button type="button" class="action" data-install>${zh?'立即安装':'Install now'}</button></div>`:''}${help}`}`);
  }
  $('menu').addEventListener('click',menu);
  $('notes').addEventListener('click',notes);
  $('close').addEventListener('click',()=>dialog.close());
  panel.addEventListener('submit',e=>{
    if(e.target.id!=='option-code') return;
    e.preventDefault();
    const input=e.target.elements.code;
    if(input.value.trim().toLowerCase()!=='gore'){
      const status=$('option-status');
      status.textContent=tr('Code not recognized.');
      status.hidden=false;
      input.setAttribute('aria-invalid','true');
      input.select();
      return;
    }
    graphicMode=true;
    warning.hidden=true;
    moreOptions();
  });
  panel.addEventListener('click',async e=>{
    const button=e.target.closest('button');
    if (!button || button.disabled) return;
    const {level:i,mode,replay,tour,install,menu:section,hint:showHint}=button.dataset;
    if (section==='route') route();
    else if (section==='blasters') blasters();
    else if (section==='install') installHelp();
    else if(section==='more') moreOptions();
    else if(section==='standard'){
      graphicMode=false;
      lookout.clearGraphicEffects();
      const burst=$('burst');
      if(burst.className==='visitor-down') burst.className='';
      menu();
      panel.querySelector('[data-menu="more"]').focus();
    }
    else if(section==='language'){
      state.lang=chinese()?'en':'zh-Hans';
      languageLabels();$('place').textContent=tr(level().name);$('toast').hidden=true;
      lookout.translateSigns(tr);view(zoomed);save();menu();
      panel.querySelector('[data-menu="language"]').focus();
    }
    else if (section==='sound'||section==='music') {
      if(section==='sound'){state.muted=!state.muted;if(!state.muted)playSound('menu');}
      else{state.music=!state.music;interacted=true;syncMusic();}
      save();menu();panel.querySelector(`[data-menu="${section}"]`).focus();
    } else if (section==='screen') {
      dialog.close();
      try {
        if(document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch { /* The browser may reserve full screen. The view still fills the page. */ }
    } else if (showHint!==undefined) hint();
    else if (i !== undefined && unlocked(+i)) {
      enter(+i,state.runs[i].length===levels[i].robots.length);
      stage.focus({preventScroll:true});
    } else if (replay !== undefined) {
      enter(state.level,true);
      stage.focus({preventScroll:true});
    } else if (tour !== undefined) {
      nextTour();
      stage.focus({preventScroll:true});
    } else if (mode !== undefined) {
      state.mode=mode;
      save();view(zoomed);
      dialog.close();
      stage.focus({preventScroll:true});
    } else if (install !== undefined && installPrompt) {
      const prompt=installPrompt;
      installPrompt=undefined;
      await prompt.prompt();
      if (dialog.open && $('panel-kicker').textContent===homeKicker()) installHelp();
    }
  });
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault(); installPrompt=e;});
  window.addEventListener('appinstalled',()=>{installPrompt=undefined; if (dialog.open && $('panel-kicker').textContent===homeKicker()) dialog.close();});
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('Offline setup was unavailable:',error.message));
  }
  new ResizeObserver(measure).observe(stage);
  lookout.translateSigns(tr);
  enter(state.level);
  measure();
})();
