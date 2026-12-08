const CHARACTERS = (() => {
  const metal={style:'metal'}, front={rx:Math.PI/2,style:'metal'};
  const ink='#394043', ivory='#c2b294', robotScale=.85;
  const box=(b,c,x,y,z,w,h,d,o=metal)=>b.part('box',c,x,y,z,w,h,d,o);
  const ball=(b,c,x,y,z,w,h,d,o=metal)=>b.part('ball',c,x,y,z,w,h,d,o);
  const disc=(b,c,x,y,z,w,h,d)=>b.part('peg',c,x,y,z,w,h,d,front);
  const beam=(b,c,a,z,width)=>b.beam(c,a,z,width,'metal','peg');
  // The face is a stable aim point; the nine body profiles are readable without the lenses.
  const looks={
    crate:{name:'Courier',tell:'Rust-orange backpack and square shoulders',y:.78,z:.32,palette:['#997151','#b49a68'],body(b,c,a){
      box(b,c,0,.43,-.03,.65,.42,.54);box(b,'#78423b',0,.48,-.32,.51,.58,.26);
      b.part('bevel',c,0,.78,0,.74,.47,.50,metal);
      for(const s of [-1,1]){box(b,a,s*.40,.62,-.01,.17,.27,.38);box(b,ivory,s*.22,.44,.25,.10,.23,.044);}
    }},
    spigot:{name:'Sprinter',tell:'Blue-green armor and one sweeping antenna',y:.72,z:.26,palette:['#537f71','#a99b70'],body(b,c,a){
      b.part('pot',c,0,.47,-.01,.48,.49,.45,metal);ball(b,c,0,.72,0,.55,.45,.49);
      beam(b,a,[-.17,.91,-.02],[-.42,1.16,-.08],.057);ball(b,a,-.42,1.16,-.08,.13,.13,.13);
      beam(b,c,[.21,.55,-.02],[.43,.31,.14],.14);box(b,a,.40,.30,.18,.18,.14,.18);
    }},
    planter:{name:'Gardener',tell:'Terracotta skirt and two green fronds',y:.81,z:.25,palette:['#a27056','#7b985f'],body(b,c,a){
      b.part('pot',c,0,.40,0,.63,.42,.60,{rx:Math.PI,style:'metal'});
      ball(b,'#859c78',0,.81,0,.51,.43,.46);
      for(const s of [-1,1]){
        beam(b,'#54764e',[s*.06,.94,0],[s*.19,1.13,0],.054);
        b.part('blade',a,s*.18,1.13,0,.23,.34,.13,{rz:-s*.55});
      }
    }},
    cairn:{name:'Crawler',tell:'Low slate shell on four angled legs',y:.48,z:.30,palette:['#77737c','#aa906b'],body(b,c,a,moving){
      b.part('bevel',c,0,.38,-.03,.69,.42,.54,metal);
      for(const s of [-1,1])for(const z of [-.16,.15]){
        const leg=()=>{
          beam(b,c,[0,0,0],[s*.18,-.03,0],.11);beam(b,ink,[s*.18,-.03,0],[s*.25,-.27,.07],.095);
          ball(b,a,s*.21,-.12,0,.10,.10,.12);
        };
        if(moving)b.motion(s*.25,.32,z,0,(joint,t)=>{joint.rotation.y=s*Math.sign(z)*.42*Math.sin(t*12);},leg);
        else b.fixture(s*.25,.32,z,0,leg);
      }
      for(const s of [-1,1]) box(b,a,s*.20,.58,-.05,.076,.022,.24);
    }},
    lantern:{name:'Lamplighter',tell:'Amber ribs, three lenses, and a crown loop',y:.65,z:.25,palette:['#927353','#bf985f'],body(b,c,a){
      b.part('drum',c,0,.52,0,.47,.49,.47,metal);ball(b,a,0,.83,0,.43,.27,.42);
      for(const x of [-.19,.19])beam(b,ink,[x,.28,.16],[x,.91,.12],.064);
      b.part('ring',c,0,1.02,0,.24,.26,.31,metal);
      box(b,a,0,.39,.243,.27,.08,.036);
    }},
    coil:{name:'Unicycle',tell:'Oversized wheel with a brass viewfinder',y:.72,z:.31,palette:['#8c795c','#ad9469'],body(b,c,a,moving){
      const wheel=()=>{
        disc(b,ink,0,0,0,.55,.31,.55);disc(b,c,0,0,.171,.39,.09,.39);
        b.part('ring',a,0,0,.22,.35,.35,.25,metal);
        for(let i=0;i<3;i++)box(b,ivory,0,0,.228,.026,.30,.025,{rz:i*Math.PI/3,style:'metal'});
      };
      if(moving)b.motion(0,.29,0,0,(wheel,t)=>{wheel.rotation.z=-2.9*Math.sin(t*1.75);},wheel);
      else b.fixture(0,.29,0,0,wheel);
      b.part('bevel',c,0,.71,.02,.53,.42,.52,metal);
      for(const s of [-1,1])disc(b,ink,s*.25,.70,.03,.19,.16,.19);
    }},
    buoy:{name:'Diver',tell:'Round coral helmet and a single blue porthole',y:.73,z:.36,palette:['#a56a5d','#719897'],body(b,c,a){
      ball(b,c,0,.59,0,.67,.84,.65);disc(b,ivory,0,.63,.235,.50,.17,.50);
      box(b,ivory,0,.95,0,.072,.11,.31);ball(b,a,0,1.04,0,.13,.11,.13);
      for(const s of [-1,1]){box(b,c,s*.30,.47,-.06,.18,.45,.30);box(b,ivory,s*.38,.42,-.06,.04,.13,.30);}
    }},
    vessel:{name:'Surveyor',tell:'Cream capsule, eye stripe, and twin teal tanks',y:.77,z:.27,palette:['#9ca18a','#72958d'],body(b,c,a){
      b.part('drum',c,0,.56,0,.47,.58,.46,metal);ball(b,c,0,.80,0,.47,.45,.46);
      for(const s of [-1,1]){
        b.part('peg',a,s*.24,.56,-.09,.19,.52,.22,metal);
        ball(b,ink,s*.24,.80,-.09,.20,.13,.22);
      }
      box(b,ivory,0,.51,.235,.25,.09,.029);
    }},
    gauge:{name:'Lookout',tell:'Wide lilac head, tall tripod, and one large lens',y:.84,z:.23,palette:['#8b8194','#af966c'],body(b,c,a){
      for(const [x,z] of [[-.22,.16],[.22,.16],[0,-.20]])beam(b,ink,[0,.66,0],[x,.04,z],.076);
      b.part('bevel',c,0,.82,0,.65,.42,.41,metal);
      disc(b,a,-.25,.84,.159,.20,.11,.20);disc(b,a,.25,.84,.159,.20,.11,.20);
      beam(b,c,[.18,1,-.05],[.25,1.11,-.05],.063);
    }},
    nautilus:{name:'Nautilus',tell:'Spiral shell and two bright fins',y:.57,z:.46,palette:['#c68465','#edd5a7'],body(b,c,a){
      ball(b,c,0,.53,-.07,.86,.79,.73);
      for(let i=0;i<25;i++){
        const angle=i*.32,r=.034+i*.012;
        ball(b,a,Math.cos(angle)*r,.55+Math.sin(angle)*r,.295-i*.003,.052,.052,.037);
      }
      for(const s of [-1,1])b.motion(s*.32,.40,.04,0,(fin,t)=>{fin.rotation.z=s*(.38+Math.sin(t*5)*.5);},()=>{
        b.part('blade',a,s*.14,-.075,-.04,.22,.43,.10,{rz:s*1.23});
      });
      ball(b,c,0,.54,.325,.49,.39,.32);
    }},
    raptor:{name:'Raptor',tell:'Long striped tail and spring-jointed legs',y:1.03,z:.48,palette:['#8b9251','#d5ba66'],body(b,c,a){
      ball(b,c,0,.63,-.08,.55,.57,.80);
      beam(b,c,[0,.67,.13],[0,.97,.32],.24);
      b.part('bevel',c,0,1.04,.36,.44,.28,.41,metal);
      b.motion(0,.66,-.39,0,(tail,t)=>{tail.rotation.y=Math.sin(t*5)*.43;},()=>{
        beam(b,c,[0,0,0],[0,.13,-.60],.24);
        beam(b,a,[0,.13,-.55],[0,.27,-.93],.13);
        for(let i=0;i<3;i++)box(b,a,0,.04+i*.048,-.19-i*.16,.21-i*.027,.13,.064);
      });
      for(const s of [-1,1])b.motion(s*.18,.61,0,0,(leg,t)=>{leg.rotation.x=s*Math.sin(t*7.6)*.38;},()=>{
        beam(b,c,[0,0,0],[0,-.30,-.12],.17);
        beam(b,ink,[0,-.30,-.12],[0,-.52,.047],.095);
        box(b,a,0,-.555,.11,.18,.10,.27);
      });
    }},
    ballerina:{name:'Ballerina',tell:'Petal skirt and a brass crown',y:1.07,z:.21,palette:['#a96f9e','#e5b96c'],body(b,c,a){
      b.part('cone',c,0,.46,0,.81,.60,.81,metal);
      b.part('ring',a,0,.24,0,.74,.74,.11,{rx:Math.PI/2,style:'metal'});
      for(let i=0;i<8;i++){
        const q=i*Math.PI/4;
        b.part('blade',i%2?c:a,Math.sin(q)*.31,.36,Math.cos(q)*.31,.22,.42,.09,{ry:q,rx:.63});
      }
      ball(b,c,0,1.04,0,.45,.42,.41);
      for(const s of [-1,1])beam(b,a,[s*.13,.73,0],[s*.41,.91,.06],.071);
      for(const x of [-.13,0,.13]) b.part('cone',a,x,1.29,0,.11,.20,.11,metal);
      box(b,ink,0,.10,0,.15,.20,.16);
    }},
    porter:{name:'Clockwork porter',tell:'Peaked cap, lens visor and a brass winding key on one shoulder',y:1.70,z:.20,palette:['#577f82','#d7ad6d'],body(b,coat,brass){
      for(const s of [-1,1]){
        b.motion(s*.13,.98,0,0,(leg,t)=>{leg.rotation.x=s*porterStride(t)*.58;},()=>{
          beam(b,'#515663',[0,0,0],[s*.03,-.85,.028],.175);
          box(b,'#544a42',s*.03,-.885,.074,.21,.18,.34);
        });
        b.motion(s*.31,1.47,0,0,(arm,t)=>{arm.rotation.x=-s*porterStride(t)*.41;},()=>{
          b.part('jacket',coat,0,-.21,0,.22,.44,.27,{rz:s*.12,style:'cloth'});
          beam(b,brass,[s*.02,-.38,0],[s*.04,-.53,.055],.097);
          ball(b,'#705846',s*.04,-.54,.065,.13,.16,.13);
        });
      }
      b.part('jacket',coat,0,1.20,0,.67,.62,.45,{style:'cloth'});
      box(b,'#be7756',0,1.44,.13,.40,.10,.22,{style:'cloth'});
      box(b,'#745643',-.04,1.20,.22,.085,.57,.036,{rz:-.53,style:'timber'});
      b.part('bevel','#a47854',.195,1.00,.18,.26,.23,.16);
      b.part('jaw','#c79974',0,1.69,.01,.42,.45,.36);
      b.part('pot',coat,0,1.905,-.006,.51,.20,.46,{style:'cloth'});
      box(b,'#464951',0,1.84,.146,.51,.051,.33);
      beam(b,brass,[.20,1.47,-.06],[.44,1.65,-.06],.059);
      for(const x of [.40,.53]) b.part('ring',brass,x,1.70,-.06,.15,.16,.21,metal);
    }},
  };
  // Three seconds of walking, then one second to turn at each end of the delivery.
  function porterStride(t){const phase=Math.max(0,t-.7)%4;return phase<3?Math.sin(phase*2*Math.PI):0;}
  function walkingPorter(b,r,distance,side){
    const heading=side*Math.PI/3; // Cross the player's view on the clear side of the parcels.
    b.motion(0,0,0,0,(actor,t)=>{
      const time=Math.max(0,t-.7),phase=time%4,back=time%8>=4,u=Math.min(phase/3,1),turn=Math.max(phase-3,0);
      const travel=distance*(back?1-u:u);
      actor.position.set(Math.sin(heading)*travel,Math.abs(porterStride(t))*.045,Math.cos(heading)*travel);
      actor.rotation.y=heading*Math.min(1,t/.7)+Math.PI*((back?1:0)+turn*turn*(3-2*turn));
    },()=>robot(b,r));
  }
  // Local movement stays near the hiding-place clue and off the edges of raised props.
  const gaits={
    crate:[.39,2.3,.05,'march'],spigot:[.61,2.9,.10,'hop'],planter:[.29,1.5,.05,'shuffle'],
    cairn:[.56,2.2,.035,'scuttle'],lantern:[.38,1.6,.19,'float'],coil:[.70,1.75,.02,'roll'],
    buoy:[.53,1.32,.30,'float'],vessel:[.49,1.53,.08,'glide'],gauge:[.42,2.35,.055,'march'],
    nautilus:[1.35,1.05,.37,'float'],raptor:[1.07,1.75,.12,'hop'],ballerina:[.84,1.65,.06,'twirl'],
  };
  function robot(b,r,moving=false){
    if(!moving){model(b,r);return;}
    const [distance,speed,lift,kind]=gaits[r.type], phase=(r.x+r.z)*.91;
    b.motion(0,0,0,0,(actor,t)=>{
      const a=t*speed,k=Math.sin(a),step=Math.abs(Math.sin(a*(kind==='scuttle'?5:2)));
      const stride=kind==='scuttle'?k*.82+Math.sin(a*4)*.18:k;
      actor.position.set(distance*stride,lift*(kind==='float'?(1-Math.cos(a*1.6))*.5:step),distance*.32*(Math.cos(a+phase)-Math.cos(phase)));
      actor.rotation.z=-k*(kind==='roll'?.24:kind==='shuffle'?.17:.08);
      actor.rotation.y=kind==='twirl'?Math.PI*(1-Math.cos(a)):.43*k;
    },()=>model(b,r,true));
  }
  function model(b,r,moving=false){
    const {body,y,z,palette}=looks[r.type], [paint,accent]=palette;
    body(b,r.color??paint,accent,moving);
    if(!['porter','cairn','buoy','coil','gauge','nautilus','raptor','ballerina'].includes(r.type)){
      for(const s of [-1,1]){
        const leg=()=>{
          beam(b,ink,[s*.14,.39,0],[s*.22,.11,.007],.089);
          box(b,paint,s*.22,.075,.078,.18,.15,.29);
        };
        if(moving){
          const pace=r.type==='spigot'?11:r.type==='planter'?4.8:r.type==='crate'?7.2:5.7;
          b.motion(s*.14,.39,0,0,(joint,t)=>{joint.rotation.x=s*Math.sin(t*pace)*.42;},
            ()=>b.fixture(-s*.14,-.39,0,0,leg));
        }else leg();
      }
    }
    for(const side of [-1,1]) {
      disc(b,ink,side*.145,y-.072,z+.017,.034,.028,.034);
      b.part('bevel',ink,side*.18,y-.11,z-.01,.061,.085,.045,metal);
      box(b,accent,side*.105,y-.147,z-.078,.112,.025,.042);
    }
    const count=r.type==='lantern'?3:['gauge','buoy','coil'].includes(r.type)?1:2;
    const eye=count===1?.18:.10;
    b.part('bevel',r.type==='porter'?ink:paint,0,y,z-.036,count===1?.36:.43,.205,.095,metal);
    for(let i=0;i<count;i++){
      const x=(i-(count-1)/2)*.133;
      disc(b,accent,x,y,z+.014,eye,.055,eye);
      disc(b,ink,x,y,z+.045,eye*.76,.022,eye*.76);
      ball(b,'#759e9b',x,y,z+.058,eye*.60,eye*.59,.037);
      ball(b,ivory,x-.012,y+.018,z+.077,eye*.22,eye*.19,.012);
    }
  }

  const people={
    'Pipkin Orchard': [[-7.8,-2,-3.0,1.7],[5.3,1.9,10.2,2.8],[-1.8,-9.3,3.6,-8.2],[13.5,-3.9,17,-3.4]],
    'Lantern Quay': [[-20,-8.7,-13,-8.7],[10.3,-8.1,15.8,-8.1],[-5.5,-12.25,-1.2,-12.25],[2.8,-.15,3,3.8,.16]],
    'Moonsoil Gardens': [[-5.7,2.1,-.8,1.1],[4.3,.7,10.0,1.7],[-3.1,-8.2,1.1,-8.2],[14,-1.9,17,-3.2]],
    'Bramble Station': [[-12,-9.5,-5,-9.5,.20],[8,-9.15,14.5,-9.15,.20],[-6,-1.1,-.8,.35],[4.8,1.3,9.1,.35]],
    'Copperglass Bazaar': [[-7.5,1.6,-3,.1],[2.1,0,5.3,2.6],[-13,-3.5,-8.7,-3.5],[8.3,-3.8,14.2,-3.4],[.6,-9.1,3.9,-9.1]],
    'Tidemill Lock': [[-15,1,-10.8,2.1],[10.5,1.9,15.7,.8],[-7.2,-15.15,7.2,-15.15,.76],[14,-10.8,17,-10.4]],
    'Saltwind Observatory': [[-7.8,1.5,-2.9,.2],[2.2,2.1,8.2,1.2],[-.7,-10.1,2.8,-10.5,.66],[-12,-5,-9.6,-2.4]],
    'Quiet Kiln': [[-8.5,.7,-4,.8],[3.6,1.2,7.4,.2],[-1.5,-9.9,2.2,-10.5],[9.1,-3.3,14.6,-3.3]],
    'Rainwick Rooftops': [[-9.5,-2.3,-4,-1.7,1.46],[3.3,-2.2,10.5,-2.5,1.46],[-4.8,-8.5,-1.2,-8.5,1.46],[12,-10.5,18.4,-10.2,1.46]],
    'Wrenwood Crossing': [[-8.9,-1.6,-3.8,.8],[3.3,1,7.8,-1.6],[-2.08,-11.65,-2.08,-14],[13.8,1.1,16,-1.2]],
    'Frostlight Depot': [[-5.1,2.2,-4.45,-1.1],[5.5,2.0,6.85,-1.9],[-13.8,-7.9,-8.2,-7.9,.23],[3.9,-8.2,9.9,-8.2,.23]],
    'Firefly Conservatory': [[-7,1.3,-3.6,.9],[.4,1.6,1.0,-4.6],[7.4,.9,13.9,1.8],[-3.25,-13,3,-13]],
    'Pearlglass Reef': [[-7.3,2.5,-4.2,2.2],[4.5,-.9,7,-.6],[11.1,-10.2,14.3,-9.8]],
    'Fernback Valley': [[-5.7,2.1,-1.8,1.6],[5.2,.8,9.4,1.5],[-14.5,-10.8,-10.6,-10.1]],
    'Rosecrown Court': [[-7.3,1.6,-4,2.6],[4.8,2.3,8.7,1.2],[-4,-10.5,-1.2,-10.1],[12.2,-7.2,14,-9.1]],
  };
  const wardrobes=[['#8d4d51','#d6b376','#ac775a','#392e2d'],['#517c79','#edc598','#e1ac89','#584337'],['#b27850','#496f76','#7e4e39','#302b31'],['#6c617f','#c0b9ac','#b87c59','#583e34'],['#67764c','#d89168','#d89d72','#4f362e']];
  const districts=Object.keys(people);
  const coatStyle={style:'cloth'}, plain={};
  // Each surveyed strip stays on one walkable surface. Pick a new point and dwell time at every stop.
  function wander(dx,dz,pace,phase,width){
    const length=Math.hypot(dx,dz),nx=dz/length,nz=-dx/length;
    const start=Math.min(.94,phase*pace/length);
    const goal=Math.random()<.74?1:0;
    let x=dx*start,z=dz*start,fromX=x,fromZ=z,toX=dx*goal,toZ=dz*goal,at=0,arrive=Math.abs(goal-start)*length/pace;
    let yaw=Math.atan2(dx,dz),heading=yaw+(goal?0:Math.PI),last=0,depart=arrive+.6+Math.random()*1.3,distance=phase*pace;
    return (actor,t,flinch,dodge)=>{
      if(t>=depart){
        fromX=x=toX;fromZ=z=toZ;
        const u=Math.random(),offset=(Math.random()-.5)*width;
        toX=dx*u+nx*offset;toZ=dz*u+nz*offset;
        const step=Math.hypot(toX-x,toZ-z);
        heading=Math.atan2(toX-x,toZ-z);
        at=t;arrive=t+step/pace;depart=arrive+.35+Math.random()*2.1;
      }
      const walk=+(t<arrive),u=walk?(t-at)/(arrive-at):1;
      const X=fromX+(toX-fromX)*u,Z=fromZ+(toZ-fromZ)*u;
      distance+=Math.hypot(X-x,Z-z);x=X;z=Z;
      const turn=heading-yaw;
      yaw+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,(t-last)*5);
      last=t;
      const gait=distance*8.5;
      actor.rotation.set(flinch*.45,yaw,0);
      actor.position.set(x+Math.cos(yaw)*dodge,Math.abs(Math.sin(gait))*.031*walk-flinch*.32,z-Math.sin(yaw)*dodge);
      return gait;
    };
  }
  function visitors(b,name){
    const district=districts.indexOf(name);
    people[name].forEach(([x,z,X,Z,y=0],i)=>{
      const [coat,cloth,skin,hair]=wardrobes[(i+district)%wardrobes.length];
      const apron=[0,2,4,7,11].includes(district)&&i%2===0, wet=district===8, cold=district===10, diver=name==='Pearlglass Reef';
      const roam=wander(X-x,Z-z,.72+(i%3)*.12,i*1.87+.54, name==='Wrenwood Crossing'&&i===2?.26:y||wet?.54:.85);
      let gait=0, walk=0, flinch=0;
      b.motion(x,y,z,0,(actor,t,age)=>{
        flinch=Math.max(0,1-age/1.6);
        const dodge=flinch*Math.min(1,.58+age*5)*(i%2?-.64:.64);
        const next=roam(actor,t,flinch,dodge);
        walk=+(Math.abs(next-gait)>1e-7);
        gait=next;
      },()=>{
        b.part('jacket',coat,0,1.14,0,.66,.56,.42,coatStyle);
        b.part('peg',skin,0,1.405,0,.19,.18,.19,plain);
        box(b,cloth,0,1.39,.171,.26,.088,.10,coatStyle);
        b.part('jaw',skin,0,1.58,.03,.37,.43,.36,plain);
        for(const side of [-1,1]){
          box(b,cloth,side*.096,1.353,.192,.15,.11,.06,{rz:side*.42,style:'cloth'});
          ball(b,skin,side*.173,1.58,.016,.072,.11,.083,plain);
          ball(b,hair,side*.075,1.61,.182,.038,.035,.027,plain);
          box(b,hair,side*.077,1.64,.177,.061,.014,.019,{rz:side*.08});
        }
        if(apron){
          b.part('jacket',cloth,0,1.05,.154,.42,.45,.13,coatStyle);
          box(b,coat,0,1.04,.221,.19,.085,.019,coatStyle);
        }else{
          box(b,'#765344',.008,1.16,.179,.064,.58,.045,{rz:-.59,style:'timber'});
          b.part('bevel',cloth,.20,.92,.135,.24,.21,.145,coatStyle);
          box(b,'#866953',.20,.942,.211,.22,.039,.025,coatStyle);
        }
        for(let j=0;j<3;j++)disc(b,'#baa47d',.018,1.29-j*.105,.223,.031,.015,.031);
        ball(b,'#966d60',0,1.51,.190,.10,.025,.024,plain);
        ball(b,hair,0,1.73,-.008,.41,.26,.39,plain);
        ball(b,skin,0,1.57,.187,.116,.103,.101,plain);
        if(diver){
          ball(b,'#a3805a',0,1.64,.004,.62,.67,.57);
          disc(b,'#cfb475',0,1.62,.244,.37,.13,.37);
          disc(b,'#466f7c',0,1.62,.323,.29,.029,.29);
          for(const s of [-1,1])b.part('drum','#c3a477',s*.15,1.20,-.25,.23,.69,.24,metal);
        }else if(i%2===0 || cold || wet){
          b.part('peg',cloth,0,1.75,.021,wet?.62:.49,.055,wet?.61:.49,coatStyle);
          b.part('jacket',coat,0,1.82,-.01,.36,.22,.36,coatStyle);
          if(cold) ball(b,cloth,0,1.947,-.012,.12,.12,.12,coatStyle);
        }else{
          ball(b,hair,0,1.57,-.115,.31,.36,.19,plain);
          ball(b,hair,.11,1.63,-.225,.15,.19,.16,plain);
        }
        for(const side of [-1,1]){
          b.motion(side*.157,.91,0,0,a=>{a.rotation.x=side*Math.sin(gait)*.44*walk;},()=>{
            ball(b,'#454b56',0,-.24,0,.225,.53,.23,coatStyle);
            ball(b,'#393c40',0,-.785,.081,.22,.18,.35,plain);
            b.part('bevel','#4c4640',0,-.852,.08,.22,.043,.35,plain);
            b.part('pot','#454b56',0,-.56,0,.18,.35,.19,coatStyle);
          });
          b.motion(side*.282,1.29,0,0,a=>{a.rotation.x=-side*Math.sin(gait)*.37*walk-flinch*.92-(!walk&&side===1?.55+.30*Math.sin(gait*.23):0);a.rotation.z=side*(.18+flinch*.37);},()=>{
            ball(b,coat,0,-.20,0,.18,.47,.18,coatStyle);
            b.part('peg',cloth,0,-.366,0,.158,.08,.159,coatStyle);
            ball(b,skin,0,-.445,.028,.138,.17,.139,plain);
          });
        }
      },'visitor');
    });
  }
  return {looks,robot,robotScale,visitors,walkingPorter};
})();
