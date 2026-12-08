// All audio is synthesized locally; the install does not need a stream or sample download.
const makeZapAudio=ctx=>{
  const noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.5),ctx.sampleRate),data=noise.getChannelData(0);
  let seed=391;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}
  const bus=ctx.createDynamicsCompressor();bus.threshold.value=-17;bus.ratio.value=4;bus.connect(ctx.destination);
  function voice(source,output,t,d,g,attack=.004){
    const env=ctx.createGain(),v=env.gain;v.setValueAtTime(.00001,t);v.exponentialRampToValueAtTime(g,t+attack);v.exponentialRampToValueAtTime(.00001,t+d);
    output.connect(env).connect(bus);source.start(t);source.stop(t+d+.01);
  }
  function note(t,d,a,b,g,type='sine',attack){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);voice(o,o,t,d,g,attack);}
  function grain(t,d,a,b,g,q=.9){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter();s.buffer=noise;s.loop=true;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+d);s.connect(f);voice(s,f,t,d,g);}
  let shots=0;
  return (kind,automatic)=>{
    const t=ctx.currentTime+.008;
    if(kind==='scope-in'||kind==='scope-out'){const up=kind==='scope-in';grain(t,.065,up?520:1380,up?1380:480,.12);note(t+.04,.07,up?480:340,up?615:260,.044);return;}
    if(kind==='menu'||kind==='hint'||kind==='clear'){
      const keys=kind==='menu'?[523]:kind==='hint'?[440,659]:[392,494,587,784];keys.forEach((f,i)=>note(t+i*.095,.26,f,f*.998,.072,'sine',.012));return;
    }
    if(kind==='robot-burst'){grain(t,.40,1800,160,.40);note(t,.54,158,38,.34,'triangle');for(let i=0;i<7;i++){const f=1470-i*123;note(t+.05+i*.046,.17,f,f*.62,.062);}return;}
    // A short mechanical click, spring and air puff; slight variation avoids a machine-like loop.
    const k=[1,.962,1.034,.984,1.016][shots++%5];note(t,.052,automatic?175:222,83,.23,'triangle');grain(t,.047,2400*k,760,.25);note(t+.009,automatic?.074:.14,680*k,automatic?255:154,.105);grain(t+.03,.11,860,440,.11);
    const h=t+.055;
    switch(kind){
      case 'robot': [554,740,932].forEach((f,i)=>note(h+.057*i,.20,f,f*.995,.095));break;
      case 'glass': grain(h,.12,5100,2700,.32);[2190,3360,1830,2620,1450].forEach((f,i)=>note(h+.023*i,.13+i*.018,f*k,f*.97,.081-i*.01));break;
      case 'metal':case 'chime':{const f=kind==='metal'?412:831;[1,2.48,3.73].forEach((r,i)=>note(h,.53/(1+i*.62),f*r*k,f*r*k*.997,.18/(1+i*1.6)));break;}
      case 'wood':case 'prop':case 'slide':note(h,.105,208*k,104,.22,'triangle');grain(h,.086,1180,510,.29);note(h+.033,.064,431,160,.08);if(kind==='slide')grain(h+.074,.21,640,1520,.19,1.8);break;
      case 'fruit':case 'bounce':note(h,.105,288,64,.25);grain(h,.085,1250,370,.18);if(kind==='fruit')for(let i=0;i<3;i++)note(h+.040+i*.031,.043,620-i*41,160,.083);break;
      case 'rustle':case 'flutter':for(let i=0;i<3;i++)grain(h+i*.069,.11,(kind==='rustle'?3100:1450)/(1+i*.21),630,.25/(1+i*.37));break;
      case 'water':case 'swim':grain(h,.19,1900,620,.20);[280,420,360].forEach((f,i)=>note(h+i*.048,.09,f,f*2,.115));break;
      case 'earth':case 'stone':case 'protected':{const hard=kind!=='earth';grain(h,.11,hard?2050:530,hard?1160:190,.22);note(h,.077,hard?300:116,hard?185:48,.13,'triangle');break;}
      case 'bird':note(h,.105,1240,1740,.084);note(h+.125,.14,1660,1090,.068);break;
      case 'visitor':grain(h,.13,980,540,.13);note(h,.12,380,510,.082,'triangle');note(h+.12,.16,485,273,.062);break;
      case 'visitor-down':grain(h,.16,1480,325,.23);note(h,.21,149,48,.26,'triangle');grain(h+.19,.17,460,125,.14);break;
      case 'reaction':note(h,.14,320,194,.13,'triangle');grain(h,.11,1120,670,.13);break;
    }
  };
};

// An original 16-bar night-drive loop: overlapping suspended chords, a syncopated pulse,
// and a sparse high answer. The audio clock, not the animation loop, keeps the notes in time.
function startLookoutMusic(ctx){
  const mix=ctx.createGain(),filter=ctx.createBiquadFilter(),delay=ctx.createDelay(1),echo=ctx.createGain();
  const step=60/76/4,hz=n=>440*2**((n-69)/12);
  const chords=[[50,57,60,64],[46,53,57,60],[48,55,62,65],[45,52,57,62],[50,57,62,65],[53,60,64,67],[48,55,59,62],[45,52,59,64]];
  const pattern=[0,1,-1,2,1,-1,3,1],answer=[4,-1,2,1,3,-1,1,2];
  filter.type='lowpass';filter.frequency.value=1570;filter.Q.value=.58;filter.connect(mix);
  delay.delayTime.value=step*3;echo.gain.value=.23;filter.connect(delay).connect(echo).connect(mix);mix.gain.value=.62;mix.connect(ctx.destination);
  function key(t,n,d,g,type,attack,pan,cents=0){
    const o=ctx.createOscillator(),env=ctx.createGain();o.type=type;o.frequency.value=hz(n);o.detune.value=cents;
    const v=env.gain;v.setValueAtTime(.00001,t);v.exponentialRampToValueAtTime(g,t+attack);v.exponentialRampToValueAtTime(.00001,t+d);
    o.connect(env);if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=pan;env.connect(p).connect(filter);}else env.connect(filter);
    o.start(t);o.stop(t+d+.015);
  }
  let next=ctx.currentTime+.045,index=0;
  function schedule(){
    if(ctx.state!=='running')return;
    next=Math.max(next,ctx.currentTime+.008);
    while(next<ctx.currentTime+.24){
      const bar=index>>4,s=index%16,c=chords[(bar>>1)%8];
      if(!(bar%2)&&!s)c.forEach((n,i)=>key(next,n+12,step*32+.5,.023,'triangle',.73,i*.4-.6,i%2?4:-4));
      if(s===0||s===10)key(next,c[0]-12,step*(s?4:7),.058,'sine',.041,0);
      const a=pattern[(s+(bar%2?3:0))%8];if(a>=0)key(next,c[a]+(s>=8?12:0),step*1.82,.032,'triangle',.013,s%2?.35:-.35);
      if(bar%2&&s===6){const n=answer[(bar>>1)%8];if(n!==-1)key(next,c[n%4]+(n===4?24:12),step*6,.043,'sine',.09,.46);}
      next+=step;index=(index+1)%256;
    }
  }
  schedule();const timer=setInterval(schedule,95);
  return ()=>{clearInterval(timer);mix.gain.setTargetAtTime(.00001,ctx.currentTime,.025);setTimeout(()=>{mix.disconnect();delay.disconnect();},150);};
}
