// Near equipment and distant landmarks share a world-space footprint with their search sockets.
const DISTRICT_SETS=(()=>{
  // Near: x, floor, z. Far: x, balcony height, z. Depth is measured along the viewing direction.
  const plots={
    'Pipkin Orchard':[[-2.8,0,4.1],[11.4,5.6,-22]],
    'Lantern Quay':[[2.7,.15,2],[10.5,7.6,-25]],
    'Moonsoil Gardens':[[-3,0,3.5],[-8.4,6.5,-25]],
    'Bramble Station':[[3.2,0,3.3],[5.2,5.0,-20]],
    'Copperglass Bazaar':[[-2.5,0,3.3],[.1,5.3,-16]],
    'Tidemill Lock':[[-9.5,0,3.4],[.6,4.4,-21]],
    'Saltwind Observatory':[[-2.6,0,3.3],[-8,4.3,-24]],
    'Quiet Kiln':[[3.2,0,3.1],[-1.8,4.7,-21]],
    'Rainwick Rooftops':[[-3.4,1.46,2.9],[5.5,8.1,-20]],
    'Wrenwood Crossing':[[3.7,0,3.7],[4.2,6,-20]],
    'Frostlight Depot':[[-2.4,0,3.1],[-4,5.1,-24]],
    'Firefly Conservatory':[[2.8,0,3.2],[-8.9,5.8,-20]],
  };
  // One loose delivery peculiar to each trade, instead of another randomized crate.
  function delivery(b,name){
    const {p,tube,shades}=SCENES.kit, brass='#bc9357',iron='#54676c',wood='#987149',ivory='#e6cf9b';
    const part=(...args)=>b.part(...args),box=(...args)=>p(b,...args),bar=(a,c,w=.07)=>tube(b,wood,a,c,w,'timber');
    switch(name){
      case 'Pipkin Orchard':
        part('pitcher','#80ab87',0,.49,0,.65,.98,.65);part('pot',wood,0,.23,0,.73,.44,.71,shades.wood);part('peg',brass,0,.98,0,.23,.11,.23);break;
      case 'Lantern Quay':
        bar([-.36,.10,.18],[.37,.71,-.05],.12);for(const s of [-1,1])part('flag',iron,-.32+s*.21,.21,.19,.46,.35,.10,{rz:s*.75,style:'metal'});part('ring',brass,.38,.76,-.05,.27,.27,.18);break;
      case 'Moonsoil Gardens':
        bar([0,.08,0],[0,1.02,0]);for(let i=0;i<14;i++){const a=i*.57,c=a+.57;tube(b,iron,[.17*Math.cos(a),.08+.041*i,.17*Math.sin(a)],[.17*Math.cos(c),.121+.041*i,.17*Math.sin(c)],.067,'metal');}box(brass,0,1.02,0,.67,.08,.11);break;
      case 'Bramble Station':
        part('bevel','#ad6547',0,.31,0,.92,.61,.39,shades.wood);for(const x of [-.27,.27])box(brass,x,.31,.20,.072,.58,.025);part('ring',wood,0,.64,0,.35,.24,.22);break;
      case 'Copperglass Bazaar':
        part('pitcher','#66a598',0,.44,0,.69,.88,.60,shades.metal);part('ring',brass,-.34,.55,0,.36,.41,.18);tube(b,brass,[.22,.51,0],[.51,.77,0],.11,'metal');break;
      case 'Tidemill Lock':
        bar([-.21,.04,.23],[.26,1.18,-.19]);box(iron,-.17,.29,.15,.72,.085,.10);for(let j=0;j<6;j++)box(iron,-.49+j*.12,.15,.2,.042,.31,.053,{rx:-.24});break;
      case 'Saltwind Observatory':
        part('peg',brass,0,.10,0,.81,.19,.81);box(iron,0,.23,0,.86,.07,.14,{ry:.28});for(const s of [-1,1])part('ring',brass,s*.32,.34,-s*.09,.16,.21,.12,{ry:1.3});break;
      case 'Quiet Kiln':
        for(const s of [-1,1]){part('bevel',ivory,s*.24,.24,0,.40,.46,.61);part('dish','#b19782',s*.23,.47,.01,.32,.075,.42);}break;
      case 'Rainwick Rooftops':
        box(wood,0,.55,0,.68,1.08,.15,{rx:-.18,style:'timber'});for(let j=0;j<8;j++)box('#adb7b1',0,.27+j*.073,.14-j*.013,.49,.044,.063);break;
      case 'Wrenwood Crossing':
        part('pot',wood,0,.32,0,.89,.62,.58,shades.wood);part('bevel',ivory,0,.64,0,.78,.075,.54);part('ring','#6b5948',0,.80,0,.76,.76,.11);break;
      case 'Frostlight Depot':
        for(const s of [-1,1]){part('ring',wood,s*.22,.12,0,.39,.91,.31,{rx:Math.PI/2,style:'timber'});for(let j=0;j<5;j++)bar([s*.22-.12,.14,-.21+j*.095],[s*.22+.12,.14,-.17+j*.095],.03);}break;
      case 'Firefly Conservatory':
        box(ivory,0,.20,0,.81,.27,.57);for(const y of [.05,.37])box(wood,0,y,0,.88,.075,.64,shades.wood);for(const X of [-.34,.34])for(const Z of [-.23,.23])part('peg',brass,X,.40,Z,.078,.12,.078);break;
    }
  }
  function build(b,name){
    const {p,tube,each,shades}=SCENES.kit, [near,far]=plots[name];
    const oak='#925e3c',pine='#d3a96e',iron='#495b60',brass='#d29b50',teal='#468d88',red='#b95345',cream='#f1d395';
    const wood=shades.wood,metal=shades.metal,brick={style:'brick'},clang={style:'metal',effect:'resonate'},cloth={style:'cloth',effect:'flutter'};
    const box=(...a)=>p(b,...a),part=(...a)=>b.part(...a),rod=(a,c,w=.09,color=iron)=>tube(b,color,a,c,w,'metal');
    const hoop=(c,x,y,z,w,h,opts=clang)=>part('ring',c,x,y,z,w,h,.38,opts);
    const axle=(x,y,z,w,length,c)=>part('peg',c,x,y,z,w,length,w,{rz:Math.PI/2,style:'metal',effect:'resonate'});
    const leg=(x,y,z,h,c=oak)=>box(c,x,y+h/2,z,.16,h,.18,wood);
    const radial=(n,fn)=>each(n,i=>{const a=i*2*Math.PI/n;fn(Math.cos(a),Math.sin(a),a,i);});
    b.fixture(...near,0,()=>{
      // These machines occupy the middle of the footprint; the two floor sockets flank them.
      switch(name){
        case 'Pipkin Orchard': // Inclined apple grader: fruit drops between progressively wider rollers.
          for(const x of [-.59,.59]){leg(x,0,-.78,1.35);leg(x,0,.83,.60);rod([x,1.32,-.8],[x,.58,.88],.11,oak);}
          each(8,i=>{const t=i/7;axle(0,1.3-.73*t,-.79+1.66*t,.115,1.18,pine);if(i%2===0)part('fruit',i%4?red:'#c8a03f',i%4?.23:-.18,1.48-.73*t,-.79+1.66*t,.29,.29,.29,{effect:'fruit'});});break;
        case 'Lantern Quay': // Brass diving bell, viewing ports, lifting bail and air hose.
          part('pot',brass,0,.62,0,1.30,1.18,1.30,{rx:Math.PI,style:'metal'});part('ball',brass,0,1.18,0,1.08,.52,1.08,metal);
          hoop(iron,0,1.58,0,.49,.54);hoop(brass,0,.81,.59,.49,.49);part('ball','#588c95',0,.81,.61,.35,.35,.075,clang);
          for(let i=0;i<3;i++)part('ring','#506c68',.67,.08+i*.05,-.21,.72,.72,.18,{rx:Math.PI/2,effect:'slide'});break;
        case 'Moonsoil Gardens': // Articulated grow light over a lunar sample in a split geode.
          part('dish','#886c83',0,.28,.1,1.6,.48,1.12,metal);part('pebble','#9b7eba',0,.50,.1,.75,.59,.52,{effect:'bounce'});
          rod([-.71,.1,-.2],[-.69,1.72,-.2],.11);rod([-.69,1.72,-.2],[.15,1.96,-.07],.08);part('dish',teal,.15,1.76,-.07,.94,.48,.94,{rx:Math.PI,style:'metal'});part('ball','#ffe2aa',.15,1.59,-.07,.66,.11,.66,{style:'lamp',effect:'chime'});break;
        case 'Bramble Station': // Cast-iron ticket turnstile with a brass three-arm rotor.
          part('bevel',teal,0,.63,0,.62,1.23,.67,metal);box(cream,0,1.29,0,.68,.12,.72,metal);
          b.motion(0,1.04,.36,0,(a,t,age)=>{a.rotation.y=t*.12+2*Math.min(age,1);},()=>radial(3,(x,z)=>rod([0,0,0],[x*.91,-.25,z*.91],.085,brass)),'reaction');break;
        case 'Copperglass Bazaar': // Equal-arm spice scale with suspended pans.
          part('pot',brass,0,.22,0,.69,.42,.69,metal);rod([0,.26,0],[0,1.62,0],.095,brass);
          b.joint(0,1.53,0,'chime',.12,()=>{
            rod([-.78,1.47,0],[.78,1.59,0],.07,brass);
            for(const s of [-1,1]){const y=.72+s*.06;for(const dx of [-.24,.24])rod([s*.76,1.52+s*.06,0],[s*.76+dx,y,.03],.022);part('dish',brass,s*.76,y,0,.64,.19,.58,metal);part('cone',s>0?'#d78743':'#ba573b',s*.76,y+.11,0,.47,.25,.44);}
          });break;
        case 'Tidemill Lock': // Pipe elbow, pressure vessel, gauge and valve wheel.
          part('drum',teal,-.18,.69,0,.9,1.32,.84,metal);rod([-.18,.28,.12],[.91,.28,.12],.32,teal);rod([.91,.28,.12],[.91,.95,.12],.21,teal);
          b.joint(.88,1,.16,'chime',.43,()=>{hoop(red,.88,1,.16,.60,.60,metal);radial(5,(x,y)=>rod([.88,1,.17],[.88+x*.24,1+y*.24,.17],.035,red));});part('peg',cream,-.18,1.24,.43,.52,.08,.52,{rx:Math.PI/2,style:'metal'});rod([-.18,1.24,.49],[-.04,1.33,.49],.035);break;
        case 'Saltwind Observatory': // Equatorial sundial with tilted gnomon and hour studs.
          part('bevel','#a17d66',0,.36,0,.59,.72,.63,brick);part('peg',brass,0,.76,0,1.77,.12,1.65,metal);part('flag',teal,0,1.02,0,.74,.66,.08,{ry:.31,style:'metal'});
          radial(12,(x,z)=>part('ball',cream,x*.73,.84,z*.66,.086,.06,.086,clang));break;
        case 'Quiet Kiln': // Foot-powered bellows with pleated leather and a long nozzle.
          for(const s of [-1,1])leg(s*.57,0,0,.48);
          b.joint(0,.46,0,'bounce',.23,()=>{
            for(let i=0;i<6;i++)part('bevel',i%2?'#884f42':'#b3815b',-.14,.50+i*.084,0,1.31-i*.048,.106,.84,{rz:i*.026,style:i%2?'cloth':'timber'});
            rod([.36,.60,0],[1.04,.56,0],.15,brass);rod([-.56,1,0],[-1.06,1.28,0],.091,oak);
          });break;
        case 'Rainwick Rooftops': // Hand-cranked laundry wringer and a sheet spilling out of the nip.
          for(const x of [-.71,.71])leg(x,0,0,1.33,teal);for(const y of [.97,1.24])axle(0,y,0,.25,1.46,cream);
          box('#a1c9cf',0,.81,.36,1.08,.056,.89,{rx:.47,...cloth});rod([.73,1.24,0],[.96,1.24,0]);rod([.96,1.24,0],[.96,1.02,.20]);axle(1.07,1.02,.2,.091,.25,oak);break;
        case 'Wrenwood Crossing': // Field recordist's horn on a splayed tripod and a reel recorder.
          radial(3,(x,z)=>rod([0,.95,0],[x*.56,.03,z*.56],.078,oak));part('dish','#9f9070',0,1.28,0,1.07,.86,1.07,{rx:1.05,rz:-.32,style:'metal',effect:'chime'});
          box(teal,.69,.26,.02,.65,.48,.51,metal);for(const x of [.53,.84])hoop(cream,x,.30,.29,.22,.22);break;
        case 'Frostlight Depot': // Push snowplough: two angled mouldboards and a tall wishbone handle.
          b.joint(0,0,0,'slide',.14,()=>{
            for(const s of [-1,1]){box('#b96b4f',s*.43,.46,.12,.99,.79,.10,{ry:s*.44,rx:-.19,style:'metal'});rod([s*.34,.28,-.24],[s*.52,1.44,-.93],.09);}
            axle(0,1.44,-.93,.11,1.14,oak);axle(0,.24,-.24,.45,.99,iron);
          });break;
        case 'Firefly Conservatory': // Luminous specimen terrarium: hexagonal cage and pierced cap.
          part('peg',teal,0,.18,0,1.34,.32,1.34,metal);radial(6,(x,z)=>rod([x*.56,.24,z*.56],[x*.56,1.36,z*.56],.041,brass));part('cone',teal,0,1.51,0,1.4,.36,1.4,metal);
          radial(5,(x,z,a,i)=>part('ball','#eafb9b',x*.32,.48+i*.15,z*.29,.14,.14,.14,{style:'lamp',effect:'bounce'}));break;
      }
    });
    const [x,h,z]=far;
    b.fixture(x,0,z,0,()=>{
      // Structural supports and a usable landing. Props sit on its front edge; machinery stays behind them.
      const round=['Lantern Quay','Saltwind Observatory','Quiet Kiln','Rainwick Rooftops','Wrenwood Crossing','Firefly Conservatory'].includes(name);
      if(name==='Wrenwood Crossing'){
        part('peg',oak,0,h*.5,0,.81,h,.83,wood);
        for(const X of [-1.7,1.7])rod([0,h-2,0],[X,h-.13,0],.25,oak);
      }else if(round){
        part('pot',name==='Quiet Kiln'?'#ad7663':'#889691',0,h/2,0,2.9,h,2.9,name==='Quiet Kiln'?brick:metal);
        if(name==='Lantern Quay')for(const u of [.24,.48,.72])part('peg',red,0,h*u,0,1.96+u*.96,h*.10,1.96+u*.96,metal);
      }
      else for(const X of [-1.87,1.87])for(const Z of [-.89,.87]){leg(X,-.72,Z,h+.65);rod([X,.12,Z],[-X,h-.25,Z],.12,oak);}
      box(round?'#738a85':oak,0,h-.105,0,4.86,.21,2.66,round?metal:wood);
      for(const s of [-1,1])rod([s*2.3,h,-1.1],[s*2.3,h+.76,-1.1],.078);
      rod([-2.3,h+.76,-1.1],[2.3,h+.76,-1.1],.074);
      b.fixture(0,h,-.46,0,()=>{
        switch(name){
          case 'Pipkin Orchard': // Picker's cableway: suspended slatted apple basket.
            leg(-1.75,0,0,3.3);rod([-1.75,3.25,0],[1.84,3.25,0],.17,oak);hoop(iron,.36,3.23,0,.51,.51);
            for(const s of [-1,1])rod([.36,3.03,0],[.36+s*.66,1.79,0],.045);part('pot',pine,.36,1.43,0,1.63,.82,1.15,wood);
            // Run the hoist down to the collection mast beside the shed, not across the horizon.
            leg(1.15,-h,12.4,h-1.65);
            rod([.36,3.24,0],[1.15,-1.65,12.4],.062);
            b.motion(.36,3.24,0,0,(a,t)=>{const u=.5-.46*Math.cos(t*.21);a.position.set(.79*u,-4.89*u,12.4*u);},()=>{
              rod([0,0,0],[0,-.48,0],.047);part('pot',oak,0,-.72,0,.74,.54,.64,wood);
            });
            each(7,i=>part('fruit',i%2?red:'#dda34d',-.18+(i%4)*.33,1.85+i%2*.09,(i<4?.15:-.14),.34,.34,.34,{effect:'fruit'}));break;
          case 'Lantern Quay': // Harbour beacon, Fresnel lens and pagoda cap.
            part('peg',teal,0,.24,0,2.04,.47,2.04,metal);radial(6,(x,z)=>rod([x*.89,.31,z*.89],[x*.89,2.65,z*.89],.08,brass));
            each(7,i=>part('peg',i%2?'#fbd77c':'#eab77c',0,.64+i*.257,0,1.35+.12*Math.sin(i*.51),.21,1.35,{style:'lamp',effect:'chime'}));part('cone',red,0,2.98,0,2.75,1.05,2.75,metal);break;
          case 'Moonsoil Gardens': // Seed orrery: bent orbits, arm and satellite pods.
            rod([0,0,0],[0,1.83,0],.18,brass);part('ball','#c99fc6',0,1.95,0,.91,.91,.91,{style:'lamp',effect:'chime'});
            for(let i=0;i<3;i++){const q=.45+i*.83;hoop(i%2?teal:brass,0,1.95,0,3.55-i*.42,3.55-i*.42,{rx:q,ry:i*.59,style:'metal'});part('ball',i%2?cream:teal,Math.cos(q)*1.51,1.95+Math.sin(q)*1.43,0,.41,.41,.41,clang);}break;
          case 'Bramble Station': // Two semaphore blades with colored spectacles.
            leg(0,0,0,4.2,cream);for(const [s,y] of [[-1,3.6],[1,2.36]]){rod([0,y,0],[s*1.53,y+s*.44,0],.24,red);box(cream,s*1.20,y+s*.35,.09,.21,.27,.10,{rz:.29});part('ball',s<0?red:teal,0,y,.18,.40,.40,.14,{style:'lamp',effect:'chime'});}break;
          case 'Copperglass Bazaar': // Carpet-drying frame. Woven runners hang at different lengths.
            for(const X of [-2,2])leg(X,0,0,3.54);rod([-2.2,3.42,0],[2.2,3.42,0],.12,oak);
            each(3,i=>{
              const X=(i-1)*1.16,L=1.83+i*.35;
              b.joint(X,3.39,0,'flutter',.40,()=>{
                box([teal,red,'#b78453'][i],X,3.39-L/2,0,.99,L,.09,{style:'cloth'});
                for(const y of [.22,.37,L-.24])box(cream,X,3.39-y,.059,.93,.075,.018,{style:'cloth'});
                each(6,j=>rod([X-.40+j*.16,3.4-L,0],[X-.39+j*.16,3.19-L,.02],.024,pine));
              });
            });break;
          case 'Tidemill Lock': // Canal lift: pulley blocks and a suspended counterweight.
            for(const X of [-1.45,1.45])leg(X,0,0,3.3,teal);box(iron,0,3.22,0,3.51,.32,.57,metal);
            for(const X of [-.82,.82]){hoop(brass,X,2.86,0,.78,.78);rod([X,2.55,0],[X,1.01,0],.055);}box('#8e8b83',0,.75,0,2.05,.61,.83,metal);break;
          case 'Saltwind Observatory': // A quadrant, graduated on the arc, with a pivoting sight rule.
            leg(-.86,0,0,3.0,teal);for(let i=0;i<12;i++){const q=i*Math.PI/24,s=q+Math.PI/24;rod([-.86+2.6*Math.sin(q),2.94-2.6*Math.cos(q),0],[-.86+2.6*Math.sin(s),2.94-2.6*Math.cos(s),0],.15,brass);}
            rod([-.86,2.94,0],[1.82,2.94,0],.12,teal);rod([-.86,2.94,.1],[1.44,1.55,.1],.14,iron);hoop(brass,-.86,2.94,.18,.45,.45);break;
          case 'Quiet Kiln': // Bottle kiln with flared lips, cooling bands and stoke holes.
            part('pitcher','#b7785d',0,1.57,0,2.8,3.14,2.62,brick);part('drum','#885a4f',0,3.27,0,.98,.66,.97,brick);
            for(const y of [3.07,3.60])part('peg',pine,0,y,0,1.11,.11,1.11,brick);for(const X of [-.55,0,.55])box('#573b35',X,.91,1.03,.27,.37,.08,brick);break;
          case 'Rainwick Rooftops': // Wind-powered roof ventilator with swept metal vanes.
            part('drum',teal,0,.61,0,1.93,1.22,1.93,metal);b.motion(0,1.73,0,0,(a,t)=>{a.rotation.y=t*.57;},()=>radial(12,(x,z,a)=>part('blade','#a9b9b2',x*.76,0,z*.76,.60,1.01,.24,{ry:-a,rz:.32,style:'metal'})));
            part('dish',iron,0,2.31,0,1.84,.32,1.84,{rx:Math.PI,style:'metal'});break;
          case 'Wrenwood Crossing': // Multi-storey dovecote, perches and shingled crown.
            part('bevel',cream,0,1.24,0,2.56,2.5,1.53,wood);part('gable',red,0,2.8,0,3.14,1.14,2,wood);
            for(const X of [-.72,.01,.73])for(const y of [.62,1.6]){part('peg','#443e35',X,y,.785,.37,.08,.37,{rx:Math.PI/2});rod([X,y-.22,.77],[X,y-.22,1.14],.082,oak);}break;
          case 'Frostlight Depot': // Gravity coal bunker and its angled delivery chute.
            part('pot','#58656c',0,1.34,0,2.99,2.04,2.10,metal);each(10,i=>part('pebble','#454751',(i%4-1.5)*.53,2.34+.12*(i%3),(Math.floor(i/4)-1)*.46,.78,.61,.67,metal));
            box('#8c9695',1.22,.52,0,2.36,.19,.74,{rz:-.38,style:'metal'});break;
          case 'Firefly Conservatory': // Moth lamp: four translucent leaf wings around a glowing thorax.
            rod([0,0,0],[0,1.88,0],.16,teal);
            b.joint(0,1.88,0,'chime',.22,()=>{
              part('ball','#e2db8a',0,1.8,0,.47,1.49,.51,{style:'lamp'});
              for(const s of [-1,1])for(const k of [0,1])part('blade',k?'#81abb1':'#a6d2b8',s*(k?.63:.87),k?1.25:2.13,0,k?1.01:1.34,k?1.47:2.06,.35,{rz:s*(k?-1.12:-.61)});
            });break;
        }
      });
    });
  }
  return {plots,build,delivery};
})();
