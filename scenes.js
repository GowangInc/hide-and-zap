const SCENES = (() => {
  const PI=Math.PI, flat={rx:-PI/2}, mat=style=>({style});
  const shades={wood:mat('timber'), stone:mat('plaster'), metal:mat('metal'), lamp:mat('lamp')};
  const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const spread=(n,seed,visit)=>{const r=random(seed);for(let i=0;i<n;i++) visit(r,i);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const each=(n,fn)=>{for(let i=0;i<n;i++) fn(i);};
  const wood='#76513a', strap='#523f36', iron='#4f5752', clay='#bb694c', stone='#918879', bronze='#a48b61';
  const p=(b,color,x,y,z,w,h,d,o)=>b.part('box',color,x,y,z,w,h,d,o);
  const disk=(b,color,x,y,z,w,h,d,o)=>b.part('peg',color,x,y,z,w,h,d,o);
  const rock=(b,x,y,z,w,h,d,c,ry=0)=>b.part('pebble',c,x,y+h*.28,z,w,h,d,{ry});
  const ground=(b,y,color)=>b.part('terrain',color,0,y,-9,196,142,1,{...flat,style:'grass'});
  const plate=(b,color,x,y,z,w,h)=>p(b,color,x,y,z,w,h,.027,shades.metal);
  const tube=(b,color,a,c,w,style='solid')=>b.beam(color,a,c,w,style,'peg');
  const plane=(b,color,x,y,z,w,h)=>p(b,color,x,y,z,w,h,.036);

  // Ordinary scenery doubles as the decoy at an unused hiding spot.
  function crate(b,c='#ad7748') {
    p(b,c,0,.39,0,.96,.78,.78,shades.wood);
    for(const y of [.08,.29,.51,.71]) p(b,wood,0,y,.397,.85,.022,.018);
    for(const x of [-.44,.44]) p(b,c,x,.36,.414,.092,.79,.074,shades.wood);
    for(const y of [.055,.73]) p(b,c,0,y,.422,.95,.11,.074,shades.wood);
    b.beam('#b8875a',[-.39,.09,.43],[.38,.68,.43],.077,'timber');
    p(b,strap,0,.56,.406,.27,.09,.039);
    for(const X of [-.39,.39])for(const Y of [.085,.71])disk(b,'#554d43',X,Y,.467,.037,.016,.037,{rx:PI/2,style:'metal'});
    p(b,'#dbbd8e',-.21,.48,.414,.21,.13,.014,{rz:.09,style:'cloth',effect:'flutter'});
  }
  function spigot(b,c='#75917e') {
    b.part('pot','#527365',0,.37,0,.62,.69,.62,shades.metal);
    p(b,c,0,.56,.015,.53,.38,.42,shades.metal);
    disk(b,c,0,.77,0,.48,.055,.49,shades.metal);
    tube(b,c,[.22,.55,0],[.59,.48,.08],.15,'metal');
    b.part('ring',c,-.29,.49,-.02,.38,.44,.40,shades.metal);
    tube(b,iron,[-.15,.76,0],[.13,.76,0],.055,'metal');
    plate(b,'#3e5652',0,.59,.234,.27,.105);
    disk(b,'#b39771',.59,.48,.08,.20,.11,.20,{rz:1.21,style:'metal'});
  }
  function planter(b,c='#bd775e') {
    b.part('pot',c,0,.34,0,.66,.63,.66,shades.stone);
    disk(b,'#cd8c68',0,.66,0,.72,.10,.72,shades.stone);
    disk(b,'#514337',0,.72,0,.60,.035,.60);
    spread(7,9,(r,i)=>{
      const a=i*2.4, x=Math.sin(a)*.26,z=Math.cos(a)*.26,y=.92+r()*.27;
      tube(b,'#687d4f',[0,.7,0],[x,y,z],.045);
      b.part('blade',i%2?'#8ca367':'#5e834e',x,y,z,.24,.41,.15,{ry:a,rx:Math.cos(a)*.74,rz:-Math.sin(a)*.74});
    });
    p(b,'#795247',0,.47,.317,.24,.07,.029);
  }
  function cairn(b,c='#918879') {
    rock(b,0,0,0,.94,.65,.76,c,.22);
    rock(b,-.18,.42,-.01,.51,.30,.43,'#ada394',.82);
    rock(b,.23,.12,.15,.42,.28,.51,'#716e64',.51);
  }
  function lantern(b,c='#a2774d') {
    disk(b,'#373f3d',0,.08,0,.53,.12,.54,shades.metal);
    p(b,c,0,.39,0,.44,.51,.43,shades.metal);
    for(const x of [-.13,.13]) p(b,'#efbd72',x,.42,.223,.15,.31,.021,shades.lamp);
    p(b,'#c4985a',0,.42,-.225,.32,.31,.021,shades.lamp);
    for(const x of [-.21,.21]) p(b,'#504137',x,.40,.239,.038,.50,.035);
    b.part('gable',c,0,.72,0,.59,.21,.56,shades.metal);
    b.part('ring','#55483d',0,.88,0,.21,.21,.25,shades.metal);
  }
  function coil(b,c='#95836b') {
    p(b,'#554e47',0,.095,0,.83,.19,.51,shades.wood);
    for(const z of [-.23,.24]) b.part('ring','#635747',0,.41,z,.72,.72,.14,shades.wood);
    disk(b,'#66594b',0,.41,0,.63,.50,.62,{rx:PI/2,style:'timber'});
    each(6,i=>b.part('ring',i%2?c:'#ad997b',0,.41,-.22+i*.071,.67,.67,.19));
  }
  function buoy(b,c='#bd6650') {
    b.part('ball',c,0,.43,0,.66,.73,.62);
    disk(b,'#dfc29e',0,.39,0,.65,.137,.60);
    disk(b,'#454748',0,.79,0,.19,.11,.19,shades.metal);
    b.part('ring',iron,0,.90,0,.18,.21,.21,shades.metal);
  }
  function vessel(b,c='#798884') {
    b.part('drum',c,0,.42,0,.66,.75,.66,shades.metal);
    for(const y of [.10,.24,.63,.76]) disk(b,'#626960',0,y,0,.70,.044,.70,shades.metal);
    disk(b,'#939689',0,.82,0,.53,.10,.53,shades.metal);
    p(b,'#545f60',0,.50,.332,.27,.16,.038,shades.metal);
  }
  function gauge(b,c='#a78b66') {
    p(b,'#5a6370',0,.10,0,.55,.20,.40,shades.metal);
    disk(b,c,0,.45,0,.62,.28,.62,{rx:PI/2,style:'metal'});
    disk(b,'#484e57',0,.45,.15,.50,.043,.50,{rx:PI/2,style:'metal'});
    disk(b,'#b9ad87',0,.45,.183,.39,.033,.39,{rx:PI/2});
    b.beam('#505761',[0,.43,.209],[.11,.57,.21],.033);
  }
  const props={crate,spigot,planter,cairn,lantern,coil,buoy,vessel,gauge,
    nautilus(b,c='#cfaa8d'){
      b.part('ball',c,0,.38,0,.85,.66,.72);
      for(let i=0;i<20;i++){
        const q=i*.40,r=.038+i*.013;
        b.part('ball','#e6c6a2',r*Math.cos(q),.40+r*Math.sin(q),.345-i*.006,.057,.057,.045);
      }
    },
    raptor(b,c='#a7986b'){
      rock(b,0,0,0,.78,.45,.58,c);
      b.part('pebble','#d0bd91',.12,.38,.07,.50,.33,.34);
      tube(b,'#d0bd91',[-.24,.29,-.17],[.24,.37,.23],.12);
    },
    ballerina(b,c='#be899d'){
      disk(b,'#9e7259',0,.16,0,.66,.32,.60,shades.wood);
      disk(b,'#dab376',0,.32,0,.71,.051,.65,shades.metal);
      b.part('pot',c,0,.60,0,.57,.55,.57,shades.metal);
      b.part('ball','#e7b97f',0,.85,0,.21,.18,.21,shades.metal);
    },
  };
  // Four delivery stops per district, on walkable surfaces (including raised piers/decks).
  // One holds the clockwork porter; the others take loose parcels and shop goods.
  const stops={
    'Pipkin Orchard':[[-7,0,-3.1],[-2.4,0,1.4],[3.7,0,-1.8],[14,0,-.3]],
    'Lantern Quay':[[-14.7,.20,-1.8],[-14,.20,-7.3],[15.2,.24,-1.4],[14.5,.24,-6.6]],
    'Moonsoil Gardens':[[-9,0,-2.7],[-3.8,0,-2.7],[5.5,0,-1.4],[13.5,0,-1.8]],
    'Bramble Station':[[-10.5,0,-1.5],[-4,0,-3.1],[5,0,-2.3],[10.5,0,-2.8]],
    'Copperglass Bazaar':[[-12,0,.7],[.2,0,2.9],[3.7,0,-2.3],[15.9,0,-.4]],
    'Tidemill Lock':[[-14,0,2],[-10.7,0,-2.3],[11.3,0,-1.9],[15.3,0,2.4]],
    'Saltwind Observatory':[[-12.5,0,-2.4],[-3.4,0,-1.1],[2.5,0,-3.6],[13.6,0,-1.8]],
    'Quiet Kiln':[[-14.5,0,-2.1],[-3.7,0,-2],[5.6,0,-2.3],[15,0,-.9]],
    'Rainwick Rooftops':[[-14.5,1.46,-1.7],[-2.2,1.46,-3.9],[4.1,1.46,-2.15],[15.8,1.46,-1.6]],
    'Wrenwood Crossing':[[-12,0,-1.6],[-3.8,0,-1.9],[6.1,0,-3],[12,0,-1.5]],
    'Frostlight Depot':[[-10.1,0,.7],[-5,0,-2.8],[4.8,0,-2.4],[11.6,0,.4]],
    'Firefly Conservatory':[[-12.5,0,-1.1],[-3.7,0,-.8],[4.8,0,-1.7],[13,0,-1.1]],
  };
  const goods=['crate','lantern','spigot','vessel','planter','coil'];
  function make(config,cast,build,alternates,authoredSockets) {
    const scale=CHARACTERS.robotScale;
    const quay=config.name==='Lantern Quay', deck=config.name==='Rainwick Rooftops'?1.46:quay?.05:0;
    const [near,far]=DISTRICT_SETS.plots[config.name]??[];
    function extraSocket(i,back){
      if(i<2){
        const [x,y,z]=back?far:near;
        return [x+(i?1:-1)*(back?1.67:1.63),y,z+(back?.74:.47),back?'Look on the raised landing at the back of the scene.':'Look beside the equipment nearest the lookout.'];
      }
      const s=back?1:-1;
      return [s*(2.7+2.59*i),deck,1.6+(i%3)*1.32+(back?.65:0),back?'Search the loose objects on your right.':'Search the loose objects on your left.'];
    }
    const pairs=cast.map(([id,name,type,x,y,z,clue,color],i)=>[[x,y,z,clue],alternates[i],...(authoredSockets?.[i]??[extraSocket(i,false),extraSocket(i,true)])].map(([x,y,z,clue],side)=>{
      const heading=Math.atan2(config.eye[0]-x,config.eye[2]-z),yaw=heading+((i+side)%2?.29:-.29);
      const {y:dy,z:dz,name:model,tell:feature}=CHARACTERS.looks[type];
      return {id,name,type,x,y,z,heading,yaw,feature,model,clue,color,aim:[x+Math.sin(yaw)*dz*scale,y+dy*scale,z+Math.cos(yaw)*dz*scale]};
    }));
    const blueprint={...config,robots:pairs.map(pair=>pair[0]),pairs,resolve(layout){
      const robots=pairs.map((pair,i)=>pair[(layout>>i&1)+(layout>=2**30?(layout>>(pairs.length+i)&1)*2:0)]);
      let cargo=[],stop,porter;
      if(!authoredSockets){
        const roll=random((layout^0x3a29d5)+Math.round(config.eye[1]*1000));
        const stopsHere=stops[config.name];
        stop=Math.floor(roll()*stopsHere.length);
        // Leave the introductory target untouched (including the greenhouse glass tutorial).
        porter=1+Math.floor(roll()*(robots.length-1));
        cargo=stopsHere.map(([X,y,Z])=>{
          const x=X+(roll()-.5)*.65,z=Z+(roll()-.5)*.55,side=roll()<.5?-1:1;
          return {x,y,z,side,angle:(roll()-.5)*.65,first:goods[Math.floor(roll()*goods.length)],second:goods[Math.floor(roll()*goods.length)]};
        });
        const {x,y,z}=cargo[stop],yaw=Math.atan2(config.eye[0]-x,config.eye[2]-z);
        const {name:model,tell:feature,y:dy,z:dz}=CHARACTERS.looks.porter;
        robots[porter]={...robots[porter],x,y,z,yaw,type:'porter',model,feature,color:roll()<.5?'#758965':'#617e94',
          clue:x<0?'Check the loose deliveries on the left for a cap and a brass winding key.':'Check the loose deliveries on the right for a cap and a brass winding key.',
          aim:[x+Math.sin(yaw)*dz*scale,y+dy*scale,z+Math.cos(yaw)*dz*scale]};
      }
      return {...config,robots,build(b){
        let room=layout>>>8;
        b.nextRoom=()=>room++%8;
        build(b);
        if(!authoredSockets) DISTRICT_SETS.build(b,config.name);
        if(quay)p(b,'#957d67',near[0],near[1]-.11,near[2],4.36,.22,2.69,shades.wood);
        CHARACTERS.visitors(b,config.name);
        for(const [i,pair] of pairs.entries()) for(const [slot,r] of pair.entries()) {
          if(slot>=2){
            if(i>=2&&(quay||config.name==='Tidemill Lock'&&Math.abs(r.x)<7.5)){
              p(b,'#8e7768',r.x,r.y-.12,r.z,1.55,.24,1.37,shades.wood);
              for(const s of [-1,1])b.part('drum',iron,r.x+s*.53,r.y-.37,r.z,.40,1.39,.40,{rx:PI/2,style:'metal'});
            }
            // The specimen case preserves the greenhouse's two-shot introduction here, too.
            if(config.name==='Moonsoil Gardens'&&i===0)b.fixture(r.x,r.y,r.z,r.heading,()=>p(b,'#add1c7',0,.65,.54,1.18,1.35,.04,{style:'glass',breakable:true}));
          }
          if(robots[i]===r){
            const moving=!!authoredSockets || config.name==='Rainwick Rooftops' || r.y>=-.55&&r.y<=.14;
            b.fixture(r.x,r.y,r.z,r.yaw,()=>CHARACTERS.robot(b,r,moving),r.id,scale);
          }
          else if(slot<2||i<2||((layout>>>i)+slot+i)%3===0)decoy(b,r.type,r.x,r.y,r.z,r.heading,r.color);
        }
        cargo.forEach(({x,y,z,side,angle,first,second},i)=>{
          if(i===stop){
            const r=robots[porter];
            b.fixture(x,y,z,r.yaw,()=>CHARACTERS.walkingPorter(b,r,config.name==='Lantern Quay'?1.25:2.35,-side),r.id,scale);
          }
          else if(i===(stop+1)%cargo.length){
            // Keep the loaded stack out of the sightline to a more distant robot.
            const [ex,ey,ez]=config.eye,clear=robots.every(({aim:[ax,ay,az]})=>{
              if(az>z+1)return true;
              const t=(z-ez)/(az-ez);
              return Math.abs(ex+(ax-ex)*t-x)>1.1||ey+(ay-ey)*t>y+3.3;
            });
            const drum=layout%2===0;
            if(clear){
              decoy(b,'crate',x,y,z,angle);
              decoy(b,drum?'vessel':'crate',x,y+.79,z,angle-.06);
            }
            b.fixture(x,y+(clear?.79+(drum?.87:.79):0),z,angle,()=>DISTRICT_SETS.delivery(b,config.name),null);
          }
          else decoy(b,first,x,y,z,angle);
          decoy(b,second,x+.73*side,y,z-.25,-angle);
        });
      }};
    }};
    return blueprint;
  }
  const decoy=(b,type,x,y,z,yaw=.07,c)=>b.fixture(x,y,z,yaw,()=>props[type](b,c),null);
  function leaf(b,x,y,z,c,s=1) {
    b.part('blade',c,x,y,z,.43*s,.68*s,.24*s,{ry:.65,rz:.58,effect:'rustle'});
  }
  function tree(b,x,z,s,kind='apple',seed=1) {
    const r=random(seed), colors=kind==='apple'?['#5c794d','#668854','#8da762','#567147']:
      kind==='cypress'?['#486859','#5f8769','#698b66','#44645c']:['#423d5d','#696078','#8b7a96','#59536b'];
    tube(b,'#74523b',[x,0,z],[x-.10*s,2.9*s,z+.11*s],.29*s,'timber');
    if(kind==='cypress') {
      each(4,i=>b.part('canopy',colors[i],x+(r()-.5)*.38*s,(1.12+i*.52)*s,z,(1.55-.25*i)*s,(1.83-.21*i)*s,(1.36-.16*i)*s,{ry:r()*6.3}));
      return;
    }
    for(let i=0;i<8;i++) {
      const a=i*2.399, radius=i?mix(.3,1.12,r())*s:0, X=x+Math.sin(a)*radius,Z=z+Math.cos(a)*radius,Y=(2.75+r()*.79)*s;
      if(i<5) tube(b,wood,[x,1.85*s,z],[X,Y-.43*s,Z],.12*s,'timber');
      b.part('canopy',colors[i%colors.length],X,Y,Z,(2.0-r()*.42)*s,(1.61-r()*.46)*s,(1.90-r()*.3)*s,{ry:a});
      for(let j=0;j<6;j++){
        const q=j*2.40+a,k=.72+.11*(j%3),dx=Math.sin(q),dz=Math.cos(q);
        b.part('blade',colors[(j+i)%4],X+dx*k*s,Y+((j%3)-1)*.31*s,Z+dz*k*s,.39*s,.64*s,.24*s,{ry:q,rx:dz*1.05,rz:-dx*1.05,effect:'rustle'});
      }
      if(kind==='apple' && i>1) {
        b.part('ball',i%3?'#cb543a':'#ecc05e',X+(r()-.5)*.64*s,Y-.40*s,Z+.78*s,.27*s,.25*s,.26*s,{effect:'fruit'});
        b.part('ball','#bc6940',X-.69*s,Y+.21*s,Z-.49*s,.22*s,.23*s,.22*s,{effect:'fruit'});
      }
    }
  }
  function plants(b,x,z,c,s=1,y=0) {
    const r=random(Math.round(1000+3*x+227*z));
    for(let i=0;i<5;i++) {
      const a=i*2.4, X=x+Math.cos(a)*.42*s,Z=z+Math.sin(a)*.42*s,Y=y+(.19+r()*.43)*s;
      tube(b,c,[x,y,z],[X,Y,Z],.032*s);
      leaf(b,X,Y,Z,c,s*.75);
      b.part('blade',c,X-.08*s,Y-.07*s,Z+.07*s,.16*s,.30*s,.105*s,{rz:-.68,ry:a,effect:'rustle'});
      if(i===2)b.part('ball','#d9ba78',X,Y+.14*s,Z,.14*s,.15*s,.14*s,{effect:'bounce'});
    }
  }
  function hills(b,colors,seed,base=-38) {
    spread(25,seed,(r,i)=>{
      const x=(i-12)*7+(r()-.5)*9,z=base-r()*24,h=5+r()*14,w=13+r()*19;
      b.part('canopy',colors[i%colors.length],x,-2,z,w,h,12+r()*21,{ry:r()*6.27,solid:false});
    });
  }
  function cloud(b,x,y,z,s,c) {
    [[0,0,0,4.6,1.5,1.8],[-1.1,.46,.08,2.8,1.6,1.8],[.46,.76,0,3.0,2.3,1.8],[1.8,.11,.16,2.9,1.28,1.6]].forEach(([X,Y,Z,w,h,d])=>b.part('ball',c,x+X*s,y+Y*s,z+Z*s,w*s,h*s,d*s,{solid:false,style:'lamp'}));
  }
  function pathStones(b,y,z,start,end,seed,c) {
    spread(58,seed,r=>{
      const x=mix(start,end,r()), Z=z+(r()-.5)*2.8;
      rock(b,x,y,Z,.18+r()*.23,.06+r()*.09,.13+r()*.25,c,r()*6.28);
    });
  }
  function fence(b,x,z,n,color,yaw=0) {
    b.fixture(x,0,z,yaw,()=>{
      each(n,i=>{
        const X=i*.90;
        p(b,color,X,.46,0,.15,.92,.15,shades.wood);
        b.part('cone',color,X,.98,0,.18,.17,.18);
      });
      for(const y of [.31,.63]) p(b,wood,(n-1)*.45,y,0,n*.9,.105,.10,shades.wood);
    });
  }
  function window(b,x,y,z,w,h,c,glow=false,shutters=false) {
    plane(b,'#483f40',x,y,z,w*1.14,h*1.13);
    // Shallow window-box dioramas sit in front of the structural wall. Only the outer pane breaks.
    const room=b.nextRoom(),wall=['#efbe96','#a6c6b3','#75aeba','#e9ae8a','#a4b6ce','#8fadc1','#e9bf98','#a1bda4'][room];
    p(b,wall,x,y,z+.028,w,h,.035,shades.lamp);
    for(const s of [-1,1]){
      each(4,j=>b.part('blade',j%2?'#d7b896':'#ecd4b6',x+s*w*(.46-.028*j),y+h*(.20+.026*j),z+.105,.075*w,(.59-.08*j)*h,.07,{effect:'flutter',rz:s*.09*j}));
    }
    p(b,'#795742',x,y-h*.35,z+.096,w,.076,.15,shades.wood);
    // Each vignette has a moving detail, but the box itself belongs to the house.
    const prop=(shape,color,u,v,W,H,effect,rz=0)=>b.part(shape,color,x+w*u,y+h*v,z+(effect?.143:.122),w*W,h*H,.12,{effect,rz});
    const shelf=(u,v,W,H,color)=>prop('box',color,u,v,W,H);
    if(room<2){
      const fur=room?'#fff0cd':'#cf8052';
      prop('ball',fur,-.2,-.17,.38,.30);
      prop('ball',fur,-.13,-.02,.29,.27);
      for(const s of [-1,1]){
        prop(room?'ball':'cone',fur,-.13+s*.078,room?.15:.10,.086,room?.27:.16,'rustle',-s*.15);
        b.part('ball','#392f39',x+w*(-.13+s*.052),y-h*.016,z+.183,.027,.03,.018);
      }
      each(3,i=>shelf(.24,-.27+i*.074,.28-.019*i,.068,['#498c87','#c66859','#d2ae55'][i]));
    }else if(room===2){ // Aquarium: darting goldfish and a bed of reeds.
      each(6,i=>prop('blade',i%2?'#4e866f':'#699951',-.39+i*.147,-.18,.07,.26+i%3*.06,'rustle',.22*(i%3-1)));
      prop('blade','#ef9a45',-.12,.12,.19,.36,'swim',1.57);
      prop('blade','#f6d05e',.24,-.03,.15,.30,'swim',1.57);
    }else if(room===3){ // Bakery: glazed buns under a scalloped valance.
      each(7,i=>prop('ball',i%2?'#ebc88c':'#b86c63',-.42+i*.14,.41,.16,.17));
      each(3,i=>prop('ball',['#a96637','#e2a35e','#bd7a41'][i],-.29+i*.28,-.21,.24,.21,'bounce'));
      shelf(0,-.30,.86,.045,'#6a7984');
    }else if(room===4){ // Tiny railway with a red engine, carriage and station clock.
      shelf(0,-.27,.92,.044,'#514f60');
      b.joint(x,y,z,'slide',w*.11,()=>{
        prop('bevel','#bd5750',-.19,-.13,.36,.22);prop('bevel','#deac49',.21,-.14,.29,.17);
        each(4,i=>prop('ball','#3f4850',-.31+i*.19,-.225,.085,.085));
      });
      prop('ball','#f5dbab',.29,.22,.20,.20,'chime');
    }else if(room===5){ // A brass orrery, with planets hung at different heights.
      shelf(-.15,-.25,.49,.08,'#88654b');
      shelf(-.15,-.08,.044,.29,'#b79356');
      shelf(.01,.07,.63,.036,'#c8a259');
      prop('ball','#e4ae55',-.19,.12,.25,.25,'chime');
      b.joint(x+w*.24,y+h*.14,z+.143,'chime',.24,()=>{
        prop('ball','#759ca2',.24,.14,.15,.15);prop('ring','#e0ba82',.24,.14,.29,.10,null,.33);
      });
    }else if(room===6){ // Musical shelf: a row of differently pitched hanging bells.
      shelf(0,.32,.86,.05,'#775346');
      each(4,i=>{
        const u=-.32+i*.21;
        shelf(u,.22-i*.027,.018,.18+i*.055,'#886947');
        prop('cone',['#d9a14b','#c88948','#e3bc6b','#b48253'][i],u,.06-i*.055,.19,.21,'chime');
      });
    }else{ // Potting bench with three individual blossoms.
      each(3,i=>{
        const u=-.30+i*.30;
        prop('pot','#b77656',u,-.23,.20,.17);
        shelf(u,-.015,.026,.28,'#507751');
        prop('canopy',['#da8162','#e5b845','#ba7d9e'][i],u,.12+.07*(i%2),.21,.21,'rustle');
      });
    }
    // The glass faces the player; the permanent muntins sit immediately behind it.
    p(b,c,x,y,z+.286,w,h,.025,{style:'frosted',breakable:true});
    p(b,'#e0bf91',x,y,z+.25,.046,h*1.09,.032);
    p(b,'#dfbf96',x,y,z+.25,w,.043,.035);
    p(b,'#c0a083',x,y-h*.55,z+.12,w*1.18,.085,.31,shades.stone);
    if(shutters) for(const s of [-1,1]) {
      p(b,'#657a71',x+s*w*.72,y,z+.03,w*.28,h*1.02,.069,shades.wood);
      each(5,i=>p(b,'#53655a',x+s*w*.72,y-.29*h+i*h*.145,z+.071,w*.25,.035,.027));
    }
  }
  function vent(b,x,y,z,w,h) {
    p(b,'#414750',x,y,z,w,h,.14,shades.metal);
    each(5,i=>p(b,'#7a8782',x,y+(i-2)*h*.17,z+.086,w*.91,h*.068,.05,shades.metal));
  }
  function roof(b,w,h,d,base,a,bColor) {
    const rise=h, delta=w*.54, angle=Math.atan2(rise,delta), slope=Math.hypot(delta,rise);
    for(const s of [-1,1]) {
      const x=s*w*.28;
      p(b,a,x,base+rise*.52,0,slope,.15,d+1.01,{rz:-s*angle,style:'brick'});
      const n=Math.round(d/.48);
      each(n,i=>p(b,i%5===0?bColor:a,x,base+rise*.53+.051,-d*.5+i*(d/n),slope,.08,.16,{rz:-s*angle,style:'brick'}));
      p(b,'#4f4547',s*w*.56,base-.025,0,.21,.16,d+1.09,shades.wood);
    }
    p(b,bColor,0,base+rise+.10,0,.19,.19,d+1.07,shades.stone);
  }
  function bunting(b,a,c,drop,colors,n=13) {
    const pt=t=>[mix(a[0],c[0],t), mix(a[1],c[1],t)-Math.sin(t*PI)*drop, mix(a[2],c[2],t)];
    each(n,i=>{
      const A=pt(i/n), B=pt((i+1)/n), [x,y,z]=pt((i+.5)/n);
      tube(b,'#665749',A,B,.029);
      b.part('flag',colors[i%colors.length],x,y-.17,z,.54,.38,.027,{rz:PI,ry:.2,style:'cloth',effect:'flutter'});
    });
  }
  function awning(b,x,y,z,w,d,colors,n=8) {
    const sw=w/n;
    each(n,i=>{
      p(b,colors[i%colors.length],x-w*.5+(i+.5)*sw,y,z+d*.46,sw,.10,d,{rx:.24,style:'cloth'});
      b.part('blade',colors[i%colors.length],x-w*.5+(i+.5)*sw,y-.31,z+d*.94,sw,.33,.072,{style:'cloth',effect:'flutter'});
      p(b,colors[i%colors.length],x-w*.5+(i+.5)*sw,y-.22,z+d*.94,sw,.23,.08,mat('cloth'));
    });
    tube(b,wood,[x-w*.5,y-.15,z+d*.9],[x+w*.5,y-.15,z+d*.9],.065,'timber');
  }
  function shop(b,x,z,w,d,h,body,top,option={}) {
    const {turn=0,market=false,timber=false,glow=false,posts=false}=option;
    b.fixture(x,0,z,turn,()=>{
      const face=d*.5;
      p(b,'#918478',0,.22,0,w+.18,.44,d+.22,shades.stone);
      p(b,body,0,h*.5+.25,0,w,h,d,timber?shades.wood:shades.stone);
      b.part('gable',body,0,h+.92,0,w,1.76,d+.01,shades.stone);
      roof(b,w,1.73,d,h+.16,top,'#8a655c');
      for(const s of [-1,1]){
        tube(b,'#867968',[s*w*.51,.14,face-.07],[s*w*.51,h-.05,face-.07],.085,'metal');
        for(const Y of [.7,h*.48,h-.3])p(b,'#b79067',s*w*.51,Y,face-.055,.14,.043,.15,shades.metal);
      }
      tube(b,'#766653',[-w*.56,h,face+.31],[w*.56,h,face+.31],.105,'metal');
      if(timber){
        b.part('sheet','#ffffff',0,h+.43,face+.042,w*.49,.69,1,{style:'sign:PIPKIN ORCHARD'});
        for(const s of [-1,1])b.beam('#d7a980',[s*w*.46,h+.20,face+.067],[0,h+1.68,face+.067],.11,'timber');
      }else{
        vent(b,0,h+.50,face+.061,w*.20,.43);
        if(market || posts){
          const X=w*.25,Y=h*.73-.53;
          p(b,'#ad795a',X,Y,face+.20,w*.26,.19,.40,shades.wood);
          for(let i=0;i<7;i++){const dx=(i-3)*w*.034;
            b.part('blade','#728453',X+dx,Y+.20,face+.26,.15,.32,.13,{rz:.47*Math.sin(i)});
            b.part('ball',i%3?'#c88683':'#f1bf80',X+dx,Y+.32,face+.27,.13,.13,.12,{effect:'rustle'});
          }
        }
      }
      p(b,'#6f5149',w*.28,h+1.83,-d*.12,.57,1.37,.63,shades.stone);
      p(b,'#746258',w*.28,h+2.51,-d*.12,.73,.17,.76,shades.stone);
      for(const X of [-w*.47,w*.47]) p(b,posts?'#614b3d':'#e0b998',X,h*.49,face+.054,.17,h,.14,shades.wood);
      if(timber) each(Math.round(h/.28),i=>plane(b,'#9e6453',0,.54+i*.28,face+.019,w-.29,.029));
      if(h>3.7) {
        p(b,'#ba9278',0,h*.54,face+.075,w+.11,.13,.21,shades.wood);
        for(const X of [-w*.28,w*.25]) window(b,X,h*.73,face+.033,w*.19,.93,glow?'#d3a774':'#78999d',glow,posts);
      }
      p(b,'#634b3e',-w*.25,1.05,face+.061,w*.3,2.12,.18,shades.wood);
      p(b,'#92715b',-w*.25,1.08,face+.159,w*.22,1.96,.07,shades.wood);
      if(timber){b.beam('#ba8e6c',[-w*.36,.28,face+.212],[-w*.14,1.95,face+.212],.075,'timber');b.beam('#ba8e6c',[-w*.14,.28,face+.212],[-w*.36,1.95,face+.212],.075,'timber');}
      if(market){
        window(b,w*.22,1.38,face+.09,w*.3,.82,glow?'#f1c682':'#735844',glow,false);
        awning(b,w*.21,2.25,face+.08,w*.62,1.15,glow?['#d9b782','#526d81']:['#f4c88d','#9b6054']);
        p(b,'#593f38',w*.21,2.78,face+.081,w*.55,.27,.11,shades.wood);
        b.part('sheet','#ffffff',w*.21,2.78,face+.143,w*.52,.25,1,{style:`sign:${timber?'FARM SHOP':x<0?'PROVISIONS':'TEA ROOM'}`});
      } else window(b,w*.23,1.37,face+.04,w*.23,.99,glow?'#deb07b':'#6c9092',glow,true);
      for(const side of [-1,1]) {
        for(const Z of [-d*.24,d*.24]) {
          b.fixture(side*(w*.5+.03),h*.60,Z,side*PI/2,()=>window(b,0,0,0,.85,.80,glow?'#cea474':'#718d90',glow));
        }
      }
    });
  }
  function windmill(b,x,z,yaw) {
    b.fixture(x,0,z,yaw,()=>{
      b.part('pot','#a59b87',0,2.55,0,2.65,5.1,2.6,{rx:PI,style:'plaster'});
      b.part('cone','#735353',0,5.70,0,3.04,1.45,2.92,shades.stone);
      for(const y of [.21,1.82,4.7]) disk(b,'#948572',0,y,0,2.63,.13,2.62,shades.stone);
      p(b,'#51463c',0,.76,1.24,.69,1.54,.17,shades.wood);
      p(b,'#9c795e',0,.77,1.36,.49,1.35,.08,shades.wood);
      window(b,0,2.83,1.27,.44,.58,'#6b8681');
      disk(b,'#614f44',0,4.52,1.6,.53,.56,.53,{rx:PI/2,style:'timber'});
      b.motion(0,4.52,1.89,0,(actor,t,age)=>{actor.rotation.z=-t*.37+1.55*Math.exp(-age*1.5);},()=>{
        each(4,i=>{
          const a=i*PI/2+.42, e=[Math.sin(a),Math.cos(a)], d=[Math.cos(a),-Math.sin(a)];
          const point=(u,v)=>[e[0]*u+d[0]*v,e[1]*u+d[1]*v,0];
          const [X,Y]=point(1.95,.23);
          p(b,i%2?'#d4b58b':'#e0c697',X,Y,-.045,.44,2.06,.044,{rz:-a,style:'cloth'});
          b.beam('#a98762',point(0,0),point(3.05,0),.12,'timber');
          b.beam('#bfa178',point(.76,.49),point(3.05,.49),.083,'timber');
          each(9,j=>b.beam(j%3?'#dbc39a':'#baa481',point(.82+j*.256,0),point(.82+j*.256,.49),.073,'timber'));
        });
      },'reaction');
    });
  }
  function wagon(b,x,z,yaw) {
    b.fixture(x,0,z,yaw,()=>{
      p(b,'#906047',0,.60,0,2.02,.12,1.32,shades.wood);
      for(const X of [-.91,.91]) {
        p(b,'#a8744f',X,.82,0,.14,.43,1.4,shades.wood);
        b.part('ring','#443e39',X*1.17,.49,-.08,.84,.84,.78,{ry:PI/2,style:'metal'});
        disk(b,'#aa7b57',X*1.17,.49,-.08,.54,.15,.54,{rz:PI/2,style:'timber'});
        b.beam(wood,[X*.91,.59,.56],[X*.90,.28,2.21],.11,'timber');
      }
      for(const Z of [-.61,.61]) p(b,'#ad8057',0,.78,Z,2.02,.36,.09,shades.wood);
      for(let i=0;i<11;i++) b.part('ball',i%2?'#d89155':'#c5764b',-.62+(i%4)*.35,.76+(i%3)*.064,-.35+Math.floor(i/4)*.31,.31,.29,.29,{effect:'fruit'});
    },null);
  }
  function orchard(b){
    ground(b,-.02,'#75935a');hills(b,['#83967c','#6a887d','#adb693','#7c9a78'],581,-43);
    cloud(b,-19,11,-42,1.10,'#f3d1ab');cloud(b,10,14,-49,1.18,'#f4d8b3');cloud(b,36,12,-40,1.22,'#f1cea2');
    const trail=[[-2,.015,26],[-2,.017,13],[0,.020,5],[.9,.023,0],[2,.025,-5],[5,.024,-9],[10,.020,-12],[17,.020,-16],[26,.020,-20],[37,.019,-22]];
    b.ribbon('#c3ae83',trail,2.85,'plaster');
    for(const offset of [-.57,.57]) b.ribbon('#bca47c',trail.slice(0,6).map(([x,y,z])=>[x+offset,y+.009,z]),.21,'plaster');
    b.ribbon('#b6a578',[[1,.013,-6],[-4,.014,-8],[-10,.014,-8.65],[-15,.014,-8],[-23,.014,-11],[-30,.014,-19]],1.52);
    spread(110,817,r=>{const x=(r()-.5)*72,z=-27+r()*48;if(z>7&&Math.abs(x)<3 || z<3&&z>-13&&Math.abs(x-2)<5) return;
      const y=r()*.11; b.part('canopy',r()>.44?'#77905f':'#a1a56e',x,y,z,.28+r()*1.2,.12+y,.28+r()*.63);
      if(r()>.60) plants(b,x,z,'#839958',.41);
    });
    for(const [x,z,s] of [[-27,-6,1.02],[-18,-12,.94],[-20,-21,.87],[-11,-17,.8],[-5,-22,.86],[1,-25,.76],[8,-23,.9],[15,-23,.86],[22,-20,1.03],[29,-16,1],[27,-5,1.06],[-12,3,1.05],[-8,10,1.04],[7,11,1.02],[14.8,5.5,.85],[20,11,.98],[-5.9,1.38,1.06],[10.6,1.75,1.17]]) tree(b,x,z,s,'apple',99+x*7);
    shop(b,1.4,-13.6,7.8,5.7,5.24,'#bb7059','#7f5550',{market:true,timber:true,posts:true,turn:-.15});
    shop(b,15.5,-11.5,4.3,3.7,3.05,'#9b929e','#6b5d73',{turn:-.27,posts:true});
    windmill(b,-13.3,-12.7,.21);
    b.fixture(-4.4,0,-11.3,.1,()=>{
      b.part('drum','#af9976',0,2.03,0,2.3,4.02,2.3,shades.metal);
      b.part('cone','#6e7770',0,4.42,0,2.48,1.0,2.48,shades.metal);
      for(const y of [.46,1.35,2.34,3.27,3.81]) disk(b,'#8a7865',0,y,0,2.38,.087,2.38,shades.metal);
      for(const x of [-.31,.29]) p(b,iron,x,1.9,1.146,.054,3.76,.055);
      each(11,i=>p(b,iron,-.01,.28+i*.31,1.174,.65,.047,.067));
    });
    fence(b,-24,-6,6,'#c2a481',.15);fence(b,5,-9,7,'#c5ae83',-.22);fence(b,-8,-1.6,5,'#b99673',.35);fence(b,20,-7,7,'#b89a76',-.12);
    bunting(b,[-9,3.5,-6.7],[2.7,3.6,-7.55],.64,['#bc7764','#dfaa66','#849780','#e0ca9f'],18);
    p(b,'#85644b',-9,1.74,-6.7,.10,3.50,.11,shades.wood);p(b,'#85644b',2.7,1.79,-7.55,.10,3.62,.11,shades.wood);
    wagon(b,6.0,-3.0,-.22);wagon(b,-20,-10.9,.2);
    const a=[[-2.12,0,-6.4],[-.9,0,-6.13],[.22,0,-6.39],[.87,0,-7.25],[-10.9,0,-8.93],[-16,0,-7.8],[14.5,.13,-8.18],[21.5,0,-1.9]];
    a.forEach(([x,y,z],i)=>decoy(b,'crate',x,y,z,i%2?.13:-.14,i%2?'#ad7748':'#99704c'));
    for(const [x,z] of [[-11.5,-5.35],[-13.57,-4.75],[-5.8,-7.8],[15.9,-8.50],[13.5,-6.9],[17.3,-8.2],[19,-2.45]]) decoy(b,x<0?'spigot':'planter',x,0,z);
    for(let i=0;i<11;i++) {
      const x=16.7+i*.72,z=-.3+(i%3)*.19;
      if(i!==4) decoy(b,'cairn',x,0,z,.07*i,'#969080');
    }
    pathStones(b,0,-6,-19,31,333,'#a59376');
    spread(90,488,(r,i)=>{
      const z=mix(-4,8,r()),ledge=z<=0?.9-z*.19:.9-z*.18;
      const x=ledge+(i%2?-1:1)*mix(1.45,4.5,r()),s=.24+r()*.38;
      if(i%4===0) plants(b,x,z,i%3?'#748b48':'#879c62',s);
      else b.part('canopy',i%2?'#90a56b':'#a2a56d',x,s*.10,z,s,.12,s*.66);
      if(i%5===0) rock(b,x,.01,z,s*.64,s*.32,s*.57,'#b2a288',r()*6.28);
    });
    for(const [x,z] of [[-2.46,4.14],[-3.1,3.55],[5.12,4.08],[4.82,3.31]]) {
      decoy(b,'planter',x,0,z,.27,'#b7775f');
    }
    // An open cider press: the eccentric pulls the platen down into the slatted basket.
    b.fixture(4.0,0,-8.7,-.17,()=>{
      const timber='#915d40',brass='#c3a16c';
      for(const X of [-1.1,1.1]){
        p(b,timber,X,1.61,0,.24,3.22,.38,shades.wood);
        b.beam('#b77c4e',[X,.32,-.56],[X,1.12,0],.15,'timber');
      }
      p(b,timber,0,3.08,0,2.58,.29,.4,shades.wood);
      p(b,'#735743',0,.47,0,2.43,.25,1.75,shades.wood);
      each(17,i=>{const a=i*2*PI/17;p(b,i%2?'#ac7c53':'#bf9360',Math.sin(a)*.73,.98,Math.cos(a)*.73,.23,.86,.09,{ry:a,style:'timber'});});
      for(const Y of [.72,1.24]) b.part('ring','#665950',0,Y,0,1.69,1.69,.32,{rx:PI/2,style:'metal'});
      b.motion(0,1.56,0,0,(a,t)=>{a.position.y=.22*Math.cos(t*1.15);},()=>{
        disk(b,'#7e624b',0,0,0,1.39,.19,1.39,shades.wood);
        disk(b,brass,0,.79,0,.14,1.66,.14,shades.metal);
      });
      b.motion(0,2.66,.25,0,(a,t)=>{a.rotation.z=t*1.15;},()=>{
        b.part('ring','#764d40',0,0,0,1.65,1.65,.60,shades.metal);
        each(6,i=>{const a=i*PI/3;b.beam(brass,[0,0,0],[.69*Math.sin(a),.69*Math.cos(a),0],.068,'metal');});
        disk(b,'#704d38',0,.62,.14,.12,.34,.12,{rx:PI/2,style:'timber'});
      });
      b.part('sheet','#ffffff',0,3.10,.215,2.0,.34,1,{style:'sign:CIDER PRESS'});
    });
    b.particles('pollen','#fff1ae',0,1.1,-2,27,6,19,38,56);
  }
  function boat(b,x,y,z,yaw,a,sail) {
    b.motion(x,y,z,yaw,(actor,t)=>{
      actor.position.y=Math.sin(t*1.3+x)*.084;
      actor.rotation.x=Math.sin(t*.86+z)*.022;
      actor.rotation.z=Math.sin(t*1.12+x)*.035;
    },()=>{
      b.part('hull',a,0,.28,0,2.18,.80,4.1,shades.wood);
      for(const side of [-1,1])for(let i=0;i<12;i++){
        const point=j=>{const u=j/12,k=Math.sin(PI*u)**.68;return [side*1.09*k,.68+.144*(1-k),4.1*(u-.5)];};
        b.beam('#d1b490',point(i),point(i+1),.076,'timber');
      }
      for(const Z of [-.88,-.19,.66])p(b,'#c7a684',0,.50,Z,1.94*Math.sin(PI*(Z/4.1+.5))**.68,.09,.24,shades.wood);
      if(sail) {
        tube(b,'#826c55',[.01,.42,.15],[.01,3.15,.15],.082,'timber');
        b.part('sail','#f4dcaa',.02,1.93,.13,1.68,2.3,1,{ry:.35,style:'cloth'});
        b.part('sail','#b86e66',-.02,1.73,.15,1.21,1.89,1,{ry:2.65,style:'cloth'});
        for(const X of [-.94,.94])tube(b,'#aa997d',[0,3.05,.15],[X,.66,.73],.022,'timber');
      }
    });
  }
  function pier(b,x,y,z,w,l,turn=0) {
    b.fixture(x,y,z,turn,()=>{
      each(Math.floor(l/.37),i=>p(b,i%4===0?'#a88d77':'#8e7768',0,0,-l/2+.2+i*.37,w,.13,.34,shades.wood));
      for(const X of [-w*.46,w*.46]) for(const Z of [-l*.46,-l*.15,l*.16,l*.46]) {
        p(b,'#5a534d',X,-.19,Z,.24,1.05,.23,shades.wood);
        p(b,'#c2ad93',X,.352,Z,.28,.04,.27,shades.wood);
      }
    });
  }
  function quay(b) {
    ground(b,-.74,'#4f889c');
    b.part('sheet','#638ea0',0,-.64,0,185,73,1,{...flat,style:'water'});
    hills(b,['#6f7085','#7a788f','#666d84','#858199'],718,-43);
    cloud(b,-25,12,-50,1.10,'#ab9bad');cloud(b,19,13,-48,1.02,'#c3a1a3');
    for(const [x,y,z,w,d,c] of [[0,-.23,-18,67,11,'#ad9580'],[-16,-.22,-10,16,6.4,'#af9680'],[16,-.21,-8.4,17,5.4,'#9f8c80'],[0,-.32,-10,13.5,5.5,'#a79588']]){
      p(b,'#776c68',x,y,z,w,.84,d,shades.stone);p(b,c,x,y+.47,z,w,.15,d+.12,shades.stone);
      for(let i=0;i<w/.85;i++) p(b,i%3?'#baa791':'#a49887',x-w*.5+i*.85,y+.56,z+d*.5,.78,.078,.28,shades.stone);
    }
    each(6,i=>p(b,i%2?'#a99586':'#ac9b88',-.2,-.55+i*.134,-6.7-i*.36,5.3,.14,.42,shades.stone));
    const town=[[-20,-17,4.7,4.1,5,'#ca9d72','#765d71'],[-13.9,-18.4,4.8,4.5,5.95,'#9d899d','#676078'],[-7.4,-18.4,5.8,4.6,4.9,'#c68b70','#655666'],[.25,-20.8,5.4,4.9,8.1,'#a18ba2','#645b76'],[7.4,-19.3,5.1,4.5,5.2,'#b89b7c','#7d6076'],[14,-18.3,5.5,5,4.9,'#7094a2','#626a80'],[20.8,-18.0,5.2,4.6,5.8,'#ac7980','#786176']];
    for(const [i,t] of town.entries()) shop(b,...t,{market:i%2===0,glow:true,posts:i%2===1,turn:i%2?.11:-.07});
    for(let i=0;i<14;i++) {
      const x=-43+6.2*i,z=-24-(i%3)*4;
      p(b,i%2?'#7c728a':'#969092',x,2.8,z,4.8,6.6+(i%3)*1.3,4.7,shades.stone);
      b.part('gable','#74657a',x,6.5+(i%3)*.6,z,5.2,2,5.5,shades.stone);
    }
    for(const [x,z] of [[-18,-11],[-7,-13],[1,-14],[9,-13],[16,-13],[23,-9]]) {
      tube(b,'#514851',[x,.33,z],[x,3.73,z],.10,'metal');
      tube(b,'#514851',[x,3.67,z],[x+.52,3.65,z],.06,'metal');
      decoy(b,'lantern',x+.51,2.76,z,0,'#a99778');
    }
    bunting(b,[-18,4.0,-11],[-7,4.0,-13],.67,['#c9a789','#808ea0','#ac8186'],14);
    b.beam('#61564c',[-7.97,3.72,-16.23],[-7.97,3.57,-15.45],.078,'metal');
    bunting(b,[-7,4.0,-13],[9,4.0,-13],.90,['#899c9c','#d4b594','#a7858c'],17);
    bunting(b,[9,4.0,-13],[23,4.0,-9],.74,['#c5a58b','#8f91aa','#b17c87'],15);
    pier(b,13.6,.17,-3.95,6.15,8.1,.11);pier(b,-14.8,.13,-3.38,3.7,8.9,-.13);pier(b,3.0,.08,1.7,3.4,5,.18);
    pier(b,2.87,.04,-5.20,3.15,2.3,-.05);
    for(const [x,z,yaw,c,s] of [[-10.9,-4.7,-.89,'#a7747f',true],[-6.8,-1.1,.86,'#72989b',true],[.4,-3.2,-.88,'#a77c59',false],[10.1,-5.2,.44,'#8e817d',true],[17.7,-1,-.67,'#8d7186',false],[22,-3,1.03,'#af777b',true],[-19.0,1.9,.46,'#819294',true],[4.8,7.8,.84,'#ac846f',false]]) boat(b,x,-.64,z,yaw,c,s);
    for(const [x,y,z,type] of [[-19,.32,-9.5,'crate'],[-16.2,.32,-10.4,'crate'],[-17.5,.32,-11,'crate'],[11.9,.25,-3.6,'coil'],[14.5,.25,-5.2,'coil'],[12.2,.25,-6.1,'coil'],[17.4,.34,-13.8,'planter'],[18.4,.34,-12.8,'planter'],[1.4,.10,-4.1,'buoy'],[3.5,.1,-5.9,'buoy'],[4.2,.09,-4.01,'buoy']]) decoy(b,type,x,y,z,.09);
    decoy(b,'crate',-18.33,.32,-10.21,.25,'#956b52');
    tube(b,'#554d49',[8.48,.25,-15.02],[8.48,3.51,-15.02],.075,'metal');
    tube(b,'#554d49',[8.48,3.51,-15.02],[8.48,3.48,-14.56],.066,'metal');
    for(const [x,z] of [[5.6,-11.9],[8.9,-12.1],[15.7,-12.5],[17.0,-12.1]]) {
      p(b,'#78665d',x,.88,z,1.7,.16,.73,shades.wood);
      for(const s of [-1,1]) p(b,'#655751',x+.74*s,.59,z,.12,.64,.55,shades.wood);
      decoy(b,'planter',x-.55,.98,z,.13,'#9b796a');
    }
    spread(177,803,r=>{
      const x=mix(-33,36,r()),z=mix(-16,20,r());
      if(z< -7&&Math.abs(x)<25)return;
      p(b,r()>.56?'#a8b8ba':'#829fac',x,-.62,z,.18+r()*1.35,.009,.018+r()*.055,{ry:(r()-.5)*.38,solid:false});
    });
    b.fixture(-4.6,.30,-13.4,.12,()=>{
      const base='#586969',iron='#ba9268';
      disk(b,base,0,.28,0,1.72,.56,1.72,shades.metal);
      for(const x of [-.52,.52]){
        tube(b,base,[x,.45,-.47],[x,3.65,0],.16,'metal');
        tube(b,base,[x,.45,.57],[x,3.65,0],.16,'metal');
      }
      b.beam(iron,[-.38,2.65,0],[2.57,4.12,0],.21,'metal');
      b.beam(base,[0,3.70,0],[2.57,4.12,0],.10,'metal');
      b.part('ring',base,2.52,4.08,0,.45,.45,.39,shades.metal);
      b.motion(2.52,4.05,0,0,(a,t)=>{a.scale.y=1+.32*Math.sin(t*.66);},()=>{
        p(b,'#655449',0,-.77,0,.036,1.54,.036);
      });
      b.motion(2.52,2.51,0,0,(a,t)=>{a.position.y=-1.54*.32*Math.sin(t*.66);a.rotation.y=Math.sin(t*.37)*.20;},()=>{
        for(const x of [-.49,.49])tube(b,'#79644d',[0,0,0],[x,-.52,0],.045);
        p(b,'#bb8660',0,-.87,0,1.20,.72,1.0,shades.wood);
        for(const x of [-.43,.43])p(b,'#6d6159',x,-.87,.01,.08,.75,1.03,shades.metal);
      });
    });
    b.particles('firefly','#ffe0a4',-2,2.5,-12.6,41,4,2.2,22,93);
  }
  function greenhouse(b,x,z,w,d){
    b.fixture(x,0,z,0,()=>{
      const frame='#909e9f', brace='#c0c0a5', edge=w*.5,h=3.44,rise=2.85;
      const bays=[-.5,-.23,0,.24,.5].map(v=>v*d);
      const pane={style:'glass',breakable:true};
      p(b,'#6e6981',0,.15,0,w+.49,.31,d+.38,shades.stone);
      p(b,'#878498',0,.32,0,w+.39,.12,d+.23,shades.stone);
      for(const s of [-1,1]){
        for(let i=1;i<bays.length;i++){
          const Z=(bays[i-1]+bays[i])*.5, depth=bays[i]-bays[i-1]-.035;
          for(const [lo,hi] of [[.38,1.82],[1.82,h]]) p(b,'#93bbb1',s*edge,(lo+hi)*.5,Z,.049,hi-lo-.032,depth,pane);
          p(b,'#8eaeb2',s*w*.25,h+rise*.5,Z,Math.hypot(edge,rise)-.04,.049,depth,{...pane,rz:-s*Math.atan2(rise,edge)});
        }
        for(const y of [.47,1.82,h]) tube(b,frame,[s*edge,y,-d*.55],[s*edge,y,d*.55],.091,'metal');
      }
      for(const Z of bays){
        tube(b,frame,[-edge,.25,Z],[-edge,h,Z],.13,'metal');tube(b,frame,[edge,.25,Z],[edge,h,Z],.13,'metal');
        tube(b,brace,[-edge,h,Z],[0,h+rise,Z],.115,'metal');tube(b,brace,[0,h+rise,Z],[edge,h,Z],.115,'metal');
        if(Math.abs(Z)>d*.47){
          b.part('gable','#a7c3bc',0,h+rise*.5,Z,w,rise,.056,pane);
          const mullions=[-edge,-w*.3,-1,0,1,w*.3,edge];
          for(let i=1;i<mullions.length;i++){
            const X=(mullions[i-1]+mullions[i])*.5, width=mullions[i]-mullions[i-1]-.043;
            for(const [lo,hi] of [[.38,2.62],[2.62,h]]) p(b,'#9dbcb3',X,(lo+hi)*.5,Z,width,hi-lo-.035,.052,pane);
          }
          for(const X of mullions) tube(b,frame,[X,.34,Z],[X,h,Z],.064,'metal');
          tube(b,frame,[-edge,2.62,Z],[edge,2.62,Z],.081,'metal');
        }
      }
      tube(b,brace,[0,h+rise,-d*.59],[0,h+rise,d*.59],.135,'metal');
      for(const [X,Z,y,c] of [[-3.25,-1.8,1.3,'#90a48d'],[-3.27,1.6,1.2,'#819e87'],[3.10,-2.02,1.24,'#8aa49b'],[3.07,1.03,1.68,'#b0b690'],[-1.21,-2.37,1.4,'#a88da5']]){
        p(b,'#8b8491',X,.54,Z,2.32,.80,1.14,shades.stone);p(b,'#a49aab',X,.95,Z,2.41,.10,1.21);
        for(const dx of [-.68,0,.69]) plants(b,X+dx,Z,c,y,.96);
      }
      tube(b,'#a3a88d',[1,1.03,-.87],[1.83,3.76,-.32],.14);
      for(const [X,Y,Z,w] of [[1.9,3.61,-.2,1.41],[1.5,3.30,-1.05,1.23],[2.32,4.02,-1.0,1.28],[.92,3.32,-.19,1.0]]) b.part('canopy','#809d8f',X,Y,Z,w,.48,.61,{ry:X});
    });
  }
  function museumBench(b,x,y,z,w,c='#998697'){
    p(b,c,x,y,z,w,.14,.74,shades.metal);
    for(const s of [-1,1])p(b,'#625e70',x+w*.43*s,y*.5,z,.13,y,.52,shades.metal);
  }
  function mushroom(b,x,z,s,c) {
    b.part('pot','#ae9dac',x,.46*s,z,.24*s,.94*s,.27*s,shades.stone);
    b.part('ball',c,x,.90*s,z,1.13*s,.45*s,1.0*s);
    each(5,i=>b.part('ball','#c5abb4',x+Math.sin(i*2.41)*.34*s,(.99+(i%2)*.068)*s,z+Math.cos(i*2.41)*.27*s,.13*s,.081*s,.14*s));
  }
  function moon(b){
    ground(b,0,'#91839b');hills(b,['#7c7496','#655d83','#8a7d98','#766a86'],722,-40);
    spread(142,357,r=>{
      const x=mix(-84,84,r()),y=mix(8,42,r()),z=mix(-87,-54,r()),s=.04+r()*.105;
      b.part('ball',r()>.35?'#efe3cc':'#cbbad6',x,y,z,s,s,s,{style:'lamp',solid:false});
    });
    for(const [x,z,s] of [[-23,-20,2.2],[-13,-22,1.6],[14,-21,1.6],[25,-16,1.5],[-23,-9,1.2],[23,-8,1.15]]) tree(b,x,z,s,'moon',55);
    b.ribbon('#bdadbd',[[.2,.016,17],[.8,.016,9],[.7,.018,5],[-.1,.022,1],[-1.2,.024,-4],[-1.0,.026,-9],[0,.026,-11]],2.7,'plaster');
    const rib=Array.from({length:31},(_,i)=>{
      const a=i*PI/30;
      return [Math.cos(a)*25.5,.15+Math.sin(a)*13];
    });
    for(const z of [-38,-25,-8,8]) for(let i=1;i<rib.length;i++) {
      tube(b,'#8f92aa',[...rib[i-1],z],[...rib[i],z],z===-8?.115:.095,'metal');
    }
    for(const i of [9,15,21]) tube(b,'#beb0c0',[...rib[i],-39],[...rib[i],10],.085,'metal');
    greenhouse(b,0,-15.1,10.7,7.5);
    museumBench(b,-8.3,.55,-8.7,4.73);museumBench(b,10.92,.64,-10.32,4.50);museumBench(b,18.4,2.12,-11.75,4.95);museumBench(b,16.9,.75,-6.8,4.55);
    for(const [x,y,z] of [[-9.95,.63,-8.7],[-7.95,.63,-8.7],[-6.55,.63,-8.7],[9.5,.72,-10.25],[10.46,.72,-10.25],[11.9,.72,-10.25],[13.33,.72,-10.25],[15.81,.83,-6.79],[18.2,.83,-6.79],[-2.1,3.61,-14.0],[2.2,3.61,-14.7]]) decoy(b,x<-5?'planter':'vessel',x,y,z,.16,x<=0?'#968b9c':'#839991');
    for(const X of [16.54,17.58,19.42,20.5]) decoy(b,'gauge',X,2.2,-11.74,.14,'#9e8b76');
    p(b,'#837b9d',2.65,3.24,-13.7,2.9,.13,.86,shades.metal);
    for(const X of [-1,1]) p(b,'#86778b',2.65+X,1.85,-14.01,.11,2.79,.13,shades.metal);
    for(const [x,y,z] of [[-2.1,3.54,-14.02],[2.2,3.54,-14.7]]) {
      p(b,'#7a768b',x,y,z,1.13,.139,.66,shades.metal);
      p(b,'#818092',x,1.79,z-.25,.092,3.58,.11,shades.metal);
    }
    b.fixture(12.4,0,-7.4,.1,()=>{
      b.part('drum','#72838f',0,1.08,0,1.45,2.17,1.45,shades.metal);
      b.part('ball','#9a9daa',0,2.14,0,1.42,.55,1.42);
      vent(b,0,1.61,.734,.59,.39);
      for(const y of [.19,.78,1.94]) disk(b,'#525b6d',0,y,0,1.49,.064,1.49,shades.metal);
      tube(b,'#697b80',[.58,1.43,.29],[1.23,1.43,.29],.16,'metal');
      tube(b,'#697b80',[1.23,1.43,.29],[1.23,.20,.29],.17,'metal');
    });
    const pts=[];each(29,i=>{const a=i*.26;pts.push([12.1+Math.cos(a)*1.62,.08,-6.0+Math.sin(a)*1.22]);});
    each(pts.length-1,i=>tube(b,'#657b84',pts[i],pts[i+1],.095));
    for(const [x,y,z,t] of [[10.5,.02,-6.74,'coil'],[13.9,.03,-7.65,'coil'],[10.4,.02,-9.63,'coil'],[-14.8,.02,-3.74,'cairn'],[-16.44,.02,-4.94,'cairn'],[-15.05,.03,-5.69,'cairn'],[2.82,.84,-3.2,'vessel'],[4.76,.84,-3.2,'vessel'],[4.97,.04,-4.31,'vessel']]) decoy(b,t,x,y,z,.13);
    museumBench(b,3.76,.76,-3.2,3.48,'#8a798e');
    museumBench(b,-5.6,.55,-7.72,1.37);
    museumBench(b,-3.45,2.8,-12.62,1.51);
    [[-16.6,-5.38,1.27],[-13.8,-4.78,.63],[-11.9,-5.93,1.4],[-8.3,1.1,.84],[14.9,4.3,1.1],[17.4,-4.3,.83],[-18.8,3.9,1.3],[23.1,-3.7,1.53]].forEach(([x,z,s],i)=>mushroom(b,x,z,s,i%2?'#ad859e':'#957fa3'));
    spread(86,332,r=>{
      const x=mix(-32,32,r()),z=mix(-26,19,r());
      if(z< -3&&z> -20&&x> -20&&x<20 || Math.abs(x)<2.4) return;
      rock(b,x,0,z,.20+r()*1.49,.18+r()*.89,.30+r()*1.00,r()>.6?'#a59aad':'#80788e',r()*6.3);
      if(r()>.57) plants(b,x,z,'#a797ab',.44);
    });
    for (const x of [-20,-12,-3,3.4,12,20]) for(const z of [-24,6]){
      p(b,'#666480',x,1.05,z,.11,2.10,.13,shades.metal);
      decoy(b,'lantern',x,2.03,z,.2,'#92848a');
    }
    // Arching specimen blooms and a pair of pollinators moving between the pots.
    for(const [side,X] of [[-1,-6.7],[1,6.7]]) {
      const Z=-12.7,c=side<0?'#b277a9':'#d39a77';
      for(let j=0;j<3;j++){
        const x=X+(j-1)*.58,h=1.6+j*.51;
        tube(b,'#507b69',[x,0,Z],[x+side*.33,h,Z],.075);
        for(let k=0;k<6;k++){const a=k*PI/3;b.part('blade',c,x+side*.33+Math.sin(a)*.33,h+.14,Z+Math.cos(a)*.33,.29,.82,.19,{rx:Math.cos(a)*1.03,rz:-Math.sin(a)*1.03});}
        b.part('ball','#f1cb88',x+side*.33,h+.31,Z,.30,.32,.30);
      }
      b.motion(X,2.65,Z+.7,0,(a,t)=>{const q=t*.74+side;a.position.set(1.12*Math.sin(q),.33*Math.sin(q*2),.54*Math.cos(q));a.rotation.y=-q;},()=>{
        b.part('blade','#614d60',0,0,0,.12,.33,.11,{rx:PI/2});
        for(const s of [-1,1]) b.motion(0,0,0,0,(a,t)=>{a.rotation.z=s*(.71+.48*Math.sin(t*9));},()=>{
          b.part('blade','#dfb7d5',0,.20,0,.30,.49,.067,{rx:.29});
        });
      });
    }
    b.particles('firefly','#d8f4bf',-.8,1.0,-10,37,6,15,45,266);
  }
  const kit={make,p,disk,rock,plate,tube,decoy,tree,hills,window,vent,roof,bunting,awning,shop,pier,greenhouse,museumBench,mushroom,flat,shades,spread,each};
  return {kit,levels:[
    make({name:'Pipkin Orchard',district:'THE CIDER TRAIL',brief:'Four robots are hiding around the cider yard. One has dressed up to deliver parcels. Look for its brass winding key before you tag it.',eye:[0,4.65,12],pitch:-.185,reward:12,sky:['#76a5b5','#f1caa4'],sun:['#ffdba5',[-.42,.38,-1],.077],light:['#e4ead9','#726751','#ffd6a2',2.4],haze:'#b5b198',density:.016},[
      ['pip','Knot','crate',-.95,.79,-6.14,'Look for one crate stacked higher than the others, between the path and the cider awning.'],
      ['till','Drip','spigot',-12.56,0,-5.52,'Check the watering cans on the path in front of the windmill.'],
      ['mote','Potter','planter',14.86,.11,-7.53,'Search the flowerpots outside the lilac shed.'],
      ['peb','Flint','cairn',19.58,.01,-.05,'Follow the short stone wall and look closely where a stone is balanced on another.','#969080'],
    ],orchard,[
      [-3.23,0,-5.62,'Check the crates beside the left edge of the cider yard.'],
      [-6.75,0,-7.8,'Look beside the silo for a blue-green shell and crooked antenna.'],
      [17.23,.08,-6.92,'Check the flowerpots on the far side of the lilac shed.'],
      [23.5,0,-1.35,'Search just behind the far end of the little stone wall.'],
    ]),
    make({name:'Lantern Quay',district:'THE EVENING FERRY',brief:'The evening cargo includes five stowaways. Check what’s hung up, stacked, or ready to float.',eye:[0,5.45,13.55],pitch:-.16,reward:16,sky:['#545b8b','#c59a9e'],sun:['#f2d4be',[.33,.39,-1],.062],light:['#b8bedb','#716779','#ffe2b8',1.9],haze:'#a28fa3',density:.020},[
      ['wick','Wick','lantern',-7.97,2.70,-15.45,'Scan the lights hanging in front of the tea shop.','#b18a54'],
      ['loop','Hitch','coil',13.82,.25,-4.78,'Look for a spool among the ropes on the right-hand pier.'],
      ['pip','Stow','crate',-18.33,1.10,-10.21,'There’s a crate perched on the left-hand landing, just above the other cargo.'],
      ['mote','Urn','planter',17.55,.97,-12.09,'Check the plants on the raised stand outside the shops to the right.','#a77d73'],
      ['till','Float','buoy',2.76,.08,-5.12,'Among the buoys in front of the ferry steps, look for a blue porthole.'],
    ],quay,[
      [8.48,2.60,-14.56,'Look for the crowned lamplighter near the right-hand awnings.'],
      [16.26,.25,-5.45,'Check the rope spools on the far edge of the right pier.'],
      [-17.8,.32,-8.1,'A crate is waiting near the front edge of the left-hand landing.'],
      [6.07,.97,-11.89,'Check the plants on the bench nearest the ferry steps.'],
      [3.17,.105,-4.35,'Check the group of buoys at the outer end of the short landing.'],
    ]),
    make({name:'Moonsoil Gardens',district:'THE NIGHT GREENHOUSE',brief:'Search the benches, the floor, and the shelves inside the glasshouse. A pane in the way breaks on the first zap; you can tag through the gap afterward.',eye:[0,5.07,13.0],pitch:-.16,reward:20,sky:['#343757','#8c7fa0'],sun:['#e8c6cb',[.36,.41,-1],.094],light:['#d1c6df','#6a627b','#ead6c5',2.1],haze:'#9688a6',density:.017},[
      ['mote','Spore','vessel',2.68,3.32,-13.64,'Look high inside the glasshouse, among the leaves.','#839991'],
      ['peb','Slate','cairn',-15.92,.01,-3.59,'Search between the pink mushrooms and the rocks on the left.','#91879a'],
      ['loop','Reel','coil',11.35,.02,-7.38,'Find the tank with a hose. Check the nearby reels for a big wheel and viewfinder.','#819396'],
      ['wick','Dials','gauge',18.60,2.2,-11.74,'Look for a wide head above the high specimen dials.'],
      ['till','Fern','planter',-8.65,.63,-8.48,'Look for two green fronds on the left workbench.','#9a8092'],
      ['pip','Capsule','vessel',3.72,.84,-3.02,'Check the front row of canisters for a pair of teal side tanks.','#839991'],
    ],moon,[
      [-3.45,2.88,-12.55,'Look at the high shelf to the left inside the glasshouse.'],
      [-13.2,.02,-5.92,'Search behind the pink mushroom cluster on the left.'],
      [13.55,.025,-5.18,'Check the reels forward of the tank, where the hose lies on the ground.'],
      [19.0,.826,-6.79,'Look at the nearer, low specimen bench on the right.'],
      [-5.6,.63,-7.72,'Check the small bench just outside the left side of the glasshouse.'],
      [11.12,.72,-10.05,'Check the middle of the right-hand row of canisters.'],
    ]),
  ]};
})();