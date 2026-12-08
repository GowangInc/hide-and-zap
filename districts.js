(() => {
  const {make,p,disk,rock,plate,tube,decoy,tree,hills,window,vent,roof,bunting,awning,shop,pier,greenhouse,museumBench,mushroom,flat,shades,spread,each}=SCENES.kit;
  const PI=Math.PI, m=style=>({style}), wood='#765143', steel='#505959';
  const themes={
    dawn:{sky:['#6fa8be','#f5cc9e'],sun:['#ffdfa7',[-.53,.32,-1],.061],light:['#d8ebec','#746357','#ffcd95',2.85],haze:'#a4a698',density:.016},
    sunset:{sky:['#757fba','#db9e8b'],sun:['#ffd0a5',[.36,.35,-1],.077],light:['#d0cce5','#795666','#ffdcbf',2.30],haze:'#a98b94',density:.016},
    salt:{sky:['#629bb5','#f4d6ad'],sun:['#fff0b7',[-.28,.49,-1],.070],light:['#e7eeed','#997e68','#ffd3a3',2.85],haze:'#bea997',density:.014},
    rain:{sky:['#3a586e','#859ca2'],sun:['#d0dbcb',[.59,.18,-1],.074],light:['#c6dce7','#716479','#ebd8c0',1.9],haze:'#779199',density:.020},
    forest:{sky:['#739d8b','#d0d8ad'],sun:['#ffedaa',[-.50,.43,-1],.055],light:['#c8ddba','#516954','#fde6a9',2.0],haze:'#8f9f82',density:.018},
    frost:{sky:['#5d83aa','#bed1da'],sun:['#ffe6cc',[.43,.27,-1],.052],light:['#dceafa','#8c94ac','#fcebc9',2.7],haze:'#a8b8c8',density:.017},
    night:{sky:['#253758','#546d7c'],sun:['#c5ead9',[-.15,.45,-1],.060],light:['#afccd6','#53685e','#cee9b8',1.88],haze:'#526e70',density:.016},
    reef:{sky:['#167da2','#6bcdc1'],sun:['#aff4dc',[-.35,.6,-1],.21],light:['#a4f2e5','#548297','#baefd9',2.55],haze:'#408e9d',density:.032},
    amber:{sky:['#679ba3','#f7d095'],sun:['#fff2ad',[.53,.42,-1],.11],light:['#eff0c2','#57613d','#ffd49c',2.95],haze:'#a3a789',density:.016},
    rose:{sky:['#7aafdc','#f7c3c7'],sun:['#fff1c8',[-.49,.35,-1],.075],light:['#f6e8ec','#9a88ab','#ffe6bf',2.7],haze:'#bca8bd',density:.015},
  };
  const ground=(b,c,style='grass',y=-.02)=>b.part('terrain',c,0,y,-10,168,129,1,{...flat,style});
  const ribbon=(b,c,xy,width,style='paver',height=.015)=>b.ribbon(c,xy.map(([x,z])=>[x,height,z]),width,style);
  const rocks=(b,n,c,seed,z=-20)=>spread(n,seed,(r,i)=>{const x=(r()-.5)*60,Z=z+(r()-.5)*16;rock(b,x,.01,Z,.28+r()*.81,.16+r()*.64,.35+r()*.91,c[i%c.length],r()*6.2);});
  function sign(b,text,x,y,z,w=2,c='#50675c') {
    p(b,'#342e2d',x,y,z,w+.22,.47,.12,shades.wood);
    p(b,c,x,y,z+.068,w,.34,.053,shades.wood);
    b.part('sheet','#ffffff',x,y,z+.097,w,.34,1,{style:`sign:${text}`});
  }
  function post(b,x,z,h,c='#a47c56',y=0) {
    p(b,c,x,y+h*.5,z,.16,h,.17,shades.wood);
    p(b,'#c4a27c',x,y+h,z,.26,.13,.24,shades.wood);
  }
  function lamp(b,x,z,h=2.45,c='#eabc75',y=0) {
    tube(b,'#444748',[x,y,z],[x,y+h,z],.105,'metal');
    disk(b,'#5c5149',x,y+.08,z,.31,.16,.32,shades.metal);
    b.part('pot','#665744',x,y+h-.13,z,.39,.28,.37,shades.metal);
    b.part('ball',c,x,y+h+.115,z,.34,.35,.34,shades.lamp);
    for(const s of [-1,1])tube(b,'#685749',[x+s*.13,y+h-.03,z+.10],[x+s*.12,y+h+.29,z+.09],.029,'metal');
    b.part('ring','#a28665',x,y+h+.48,z,.14,.16,.11,{style:'metal',effect:'chime'});
    b.part('cone','#564a41',x,y+h+.39,z,.46,.256,.45,shades.metal);
    b.part('sheet','#fff3d5',x,y+.026,z,3.6,3.6,1,{...flat,style:'glare'});
  }
  function flowerbank(b,x,z,r,tone) {
    spread(9,19+Math.floor(x*33+z*7),(s,i)=>{
      const a=i*2.39,X=x+Math.cos(a)*s()*r,Z=z+Math.sin(a)*s()*r,Y=.32+s()*.53;
      tube(b,'#597951',[X,0,Z],[X+.13,Y,Z],.04);
      b.part('canopy',i%2?tone:'#e9c974',X+.13,Y,Z,.18,.18,.17,{effect:'rustle'});
      for(const s of [-1,1])b.part('blade','#7b8b59',X+.10+s*.076,Y*.63,Z+.04,.12,.23,.09,{rz:s*.74,effect:'rustle'});
    });
  }
  function brickWall(b,x,z,w,h,c,turn=0,y=0) {
    b.fixture(x,y,z,turn,()=>{
      p(b,c,0,h*.49,0,w,h,.36,m('brick'));
      p(b,'#a18a76',0,h,0,w+.18,.19,.52,m('stone'));
      for(let i=0;i<w/.88;i++) p(b,i%2?'#97836f':'#aa927e',-w*.49+i*.883,.17,.118,.86,.32,.27,m('stone'));
    });
  }
  function arch(b,x,y,z,w,h,c,d=.48) {
    const r=w*.5, point=a=>[x+Math.cos(a)*r,y+h+Math.sin(a)*r,z];
    for(const X of [-r,r]) {
      p(b,c,x+X,y+h*.5,z,d,h,d,m('stone'));
      p(b,c,x+X,y+h-.04,z,d*1.31,.16,d*1.22,m('stone'));
    }
    each(16,i=>b.beam(i%3?c:'#b5a199',point(i*PI/16),point((i+1)*PI/16),d,'stone'));
  }
  function birds(b,x,y,z,color,speed=.70) {
    b.motion(x,y,z,0,(actor,t,age)=>{
      const startled=Math.max(0,1-age/2.2);
      const a=t*speed*.13;
      actor.position.x=Math.sin(a)*11+startled*1.3;
      actor.position.z=Math.cos(a)*4;
      actor.position.y=Math.sin(t*1.27)*.31+startled*(.65+1.4*Math.abs(Math.sin(t*4)));
      actor.scale.x=1+startled*.45;
      actor.rotation.y=Math.sin(a)*.44;
      actor.rotation.z=Math.sin(t*5.2)*.093+startled*.26;
    },()=>each(5,i=>{
      const X=(i-2)*.85,Y=Math.abs(i-2)*.23,Z=(i%2)*.36;
      b.part('blade',color,X,Y,Z,.17,.19,.39,{rx:1});
      for(const s of [-1,1]){
        b.part('blade',color,X+s*.19,Y+.075,Z,.16,.55,.14,{rz:-s*1.23,rx:.44});
        b.part('blade',color,X+s*.35,Y+.115,Z-.07,.095,.32,.11,{rz:-s*1.78});
      }
      b.part('ball',color,X,Y+.065,Z+.15,.14,.15,.16);
      b.part('cone','#b89560',X,Y+.05,Z+.25,.067,.14,.065,{rx:PI/2});
    }),'bird');
  }
  function rotor(b,x,y,z,r,c,rate,turn=0) {
    b.motion(x,y,z,turn,(actor,t,age)=>{actor.rotation.z=t*rate-1.8*Math.exp(-age*1.5);},()=>{
      b.part('ring',c,0,0,0,r*2.25,r*2.25,.22,shades.metal);
      each(7,i=>{const a=i*2*PI/7;p(b,i%2?c:'#ab896b',Math.sin(a)*r*.51,Math.cos(a)*r*.51,0,.18,r*.94,.15,{rz:-a,style:'metal'});});
      b.part('ball','#534c47',0,0,.2,.41,.41,.41,shades.metal);
    },'metal');
  }
  function wheel(b,x,y,z,s) {
    disk(b,'#292d30',x,y,z,s,.14,s,{rx:PI/2,style:'metal'});
    disk(b,'#886056',x,y,z+.09,s*.65,.068,s*.65,{rx:PI/2,style:'metal'});
    disk(b,'#b0a292',x,y,z+.135,s*.27,.06,s*.27,{rx:PI/2,style:'metal'});
  }
  function rail(b,y,z,span=69) {
    p(b,'#645950',0,y-.03,z,span,.21,2.58,m('paver'));
    for(const Z of [-.74,.74]) {
      p(b,'#575052',0,y+.14,z+Z,span,.11,.09,shades.metal);
      p(b,'#afa39a',0,y+.204,z+Z,span,.037,.078,shades.metal);
    }
    each(Math.floor(span/.69),i=>p(b,i%3?'#655144':'#8a6959',-span/2+i*.69,y+.061,z,.26,.103,2.25,shades.wood));
  }
  function train(b,y,z,body,roofColor,speed) {
    b.motion(-19,y,z,0,(actor,t)=>{actor.position.x=((t*speed+2)%94)-14;},()=>{
      p(b,'#303a3c',0,.54,0,7.5,.76,1.78,shades.metal);
      p(b,body,-2.12,1.75,0,2.4,2.0,1.9,shades.metal);
      b.part('drum',body,.76,1.62,0,1.66,4.7,1.60,{rz:PI/2,style:'metal'});
      for(const X of [1.55,2.9]) disk(b,'#65787a',X,1.62,0,1.73,.095,1.70,{rz:PI/2,style:'metal'});
      disk(b,steel,2.22,2.76,0,.54,1.10,.51,shades.metal);
      p(b,roofColor,-2.12,2.75,0,2.68,.26,2.16,shades.metal);
      window(b,-2.13,2.01,1.015,.73,.65,'#dab588',true);
      for(const X of [-3,-1.5,0,1.53,2.95]) wheel(b,X,.58,1.0,1.04);
      b.motion(0,.58,1.17,0,(a,t)=>{const angle=t*speed/.52;a.position.set(.19*Math.sin(angle),.19*Math.cos(angle),0);},()=>{
        p(b,'#c3af8b',0,0,0,6.25,.094,.068,shades.metal);
        for(const X of [-3,-1.5,0,1.53,2.95]) disk(b,'#786654',X,0,.045,.16,.09,.16,{rx:PI/2,style:'metal'});
      });
      for(let i=0;i<4;i++)b.motion(2.22,3.22,0,0,(a,t)=>{
        const q=(t*.48+i/4)%1;
        a.position.set(-q*q*2.2,q*2.32,0);a.scale.setScalar(Math.sin(q*PI)*(.36+q));
      },()=>b.part('canopy','#e1d2bb',0,0,0,1.1,.84,.9,{solid:false}));
      for(const X of [-8.2,-15.7]) {
        p(b,body,X,1.61,0,7.0,2.32,1.9,shades.wood);
        p(b,roofColor,X,2.87,0,7.3,.29,2.18,shades.metal);
        p(b,'#cc9d74',X,1.07,.973,7.08,.115,.038);
        for(const dx of [-3.2,3.2]){
          p(b,'#986c4c',X+dx,1.72,.974,.32,1.39,.09,shades.wood);
          for(const dy of [.91,.77])p(b,'#85857b',X+dx,dy,1.06,.51,.07,.27,shades.metal);
        }
        for(const dx of [-2.8,-1.7,-.6,.6,1.7,2.8])disk(b,'#767870',X+dx,2.98,0,.31,.14,.31,shades.metal);
        each(5,i=>window(b,X-2.53+i*1.27,1.98,.99,.76,.81,'#ffc883',true));
        for(const dx of [-2.73,2.70]) wheel(b,X+dx,.55,1.025,1.0);
      }
    });
  }
  function station(b,x,z,w,body='#9e7466') {
    p(b,body,x,2.2,z,w,4.41,4.4,m('brick'));
    b.part('gable',body,x,5.10,z,w,1.45,4.40,m('brick'));
    roofAt(b,x,z,w,1.48,4.4,4.41,'#494d58');
    sign(b,'WAITING',x,2.91,z+2.22,2.32,'#637b70');
    disk(b,'#526267',x,4.22,z+2.25,1.07,.13,1.07,{rx:PI/2,style:'metal'});
    disk(b,'#efdeaa',x,4.22,z+2.34,.89,.06,.89,{rx:PI/2});
    each(12,i=>{const a=i*PI/6;p(b,'#5d5249',x+.36*Math.sin(a),4.22+.36*Math.cos(a),z+2.38,.023,.074,.019,{rz:-a});});
    b.motion(x,4.22,z+2.41,0,(a,t)=>{a.rotation.z=-.6-t*.027;},()=>p(b,steel,0,.144,0,.043,.32,.032,shades.metal));
    p(b,steel,x-.108,4.275,z+2.41,.24,.053,.032,{rz:-.46});
    for(const X of [x-w*.31,x+w*.30]) window(b,X,1.79,z+2.227,1.25,1.57,'#ecb778',true,true);
    p(b,'#4d584f',x,1.19,z+2.233,1.11,2.4,.18,shades.wood);
    p(b,'#9e9f7d',x,1.28,z+2.337,.89,2.12,.06,shades.wood);
  }
  function roofAt(b,x,z,w,h,d,y,c) {b.fixture(x,0,z,0,()=>roof(b,w,h,d,y,c,'#836c6d'));}
  function drums(b,x,z,n,c){each(n,i=>decoy(b,'vessel',x+i*.83,0,z+(i%2)*.16,.28,c));}
  function braces(b,[x,y,z],w,c) {
    for(const X of [x-w*.44,x+w*.44]) {
      p(b,c,X,y*.5,z,.15,y,.16,shades.wood);b.beam(c,[X,y-.65,z],[X+(X>x?-.64:.64),y,z],.13,'timber');
    }
  }
  function bramble(b) {
    ground(b,'#789071');hills(b,['#788e81','#6b8082','#a1a994'],515,-45);
    for(const x of [-27,-20,-10,8,16,23,31]) tree(b,x,-26,1.1,'cypress',x+89);
    rail(b,0,-14);train(b,0,-14,'#58736d','#424a4e',2.04);
    rail(b,-.07,-24);station(b,-11,-22,10.7);
    const c='#a58672';p(b,c,0,.10,-9,54,.20,4.3,m('paver'));
    for(const x of [-20,-10,0,10,20]){
      post(b,x,-10.2,3.54,'#64736b');p(b,'#578289',x,3.58,-10.1,9.8,.10,1.62,{rx:-.09,style:'glass'});
      p(b,'#616963',x,3.61,-9.19,9.8,.085,.14,shades.metal);
      lamp(b,x,-6.63,2.51);
    }
    for(const x of [-10.25,5.6]){museumBench(b,x,.42,-8.0,3.5);p(b,'#ae8c76',x,.75,-8.37,3.25,.40,.092,shades.wood);}
    b.ribbon('#b6a38e',[[-1,.026,10],[.2,.028,2],[2.1,.03,-3.0],[2.2,.032,-7.1]],3.14,'paver');
    for(const [x,z] of [[-14,-4.1],[-11,-4.8],[9.4,-3.9],[13.1,-4.6]]) flowerbank(b,x,z,.99,'#d2a25c');
    decoy(b,'crate',-4.7,0,-6.4,.38,'#aa7856');decoy(b,'crate',-11.2,.21,-6.99,.23);drums(b,13.5,-8.2,3,'#8a897a');
    b.particles('pollen','#e8e9b0',0,2.5,-6,45,5.2,16,29,97);
  }
  function bazaar(b) {
    ground(b,'#b39d8b','cobbles');
    const lime=['#ae8471','#b19b79','#9e797c','#7c8984','#ba9476'];
    for(const [i,x] of [-22,-15,-7,4,13,20].entries()) shop(b,x,-17-(i%2)*1.9,5.9,5.25,5.5+(i%3)*.61,lime[i%5],'#76576b',{market:i%2===0,posts:true,glow:true,turn:i<3?.16:-.18});
    for(const x of [-22,22]) arch(b,x,0,-12,5.1,4.35,'#a68c80',.66);
    for(const [i,x] of [-14,-7,5,12,19].entries()) b.fixture(x,0,-9+(i%2)*.61,i%2?-.07:.14,()=>{
      const c=i%2?'#b87867':'#c29c6c';
      for(const X of [-1.5,1.5])post(b,X,0,2.74);
      p(b,'#8f6453',0,.79,0,3.2,.16,.93,shades.wood);
      p(b,'#9a725c',0,.36,-.03,3.18,.73,.81,shades.wood);
      awning(b,0,2.70,-.4,3.75,1.47,i%2?['#b87867','#f1cb90']:['#6a9390','#ebcd91'],10);
      lamp(b,-1.52,.42,2.44,'#ffd19a');
      each(3,j=>{
        const X=-1.02+j*1.0;
        p(b,'#ba9162',X,.93,0,.90,.11,.71,shades.wood);
        for(const Z of [-.34,.34])p(b,wood,X,1.04,Z,.92,.18,.057,shades.wood);
        each(9,k=>b.part(j===2?'blade':'ball',['#c6624e','#d9b857','#809553'][j],X+((k%3)-1)*.24,1.075+.046*(k%2),-.17+Math.floor(k/3)*.17,.22,.21,.20,{rz:.3*k,effect:'fruit'}));
      });
    });
    bunting(b,[-20,4.50,-9],[19,4.88,-13],1.19,['#d78e79','#7da9aa','#edd1a5','#be9980'],25);
    bunting(b,[-19,3.42,-5],[19,3.62,-9],.74,['#9ca688','#d99c6b','#ad727e'],23);
    for(const [x,z] of [[-9,-2.1],[7,-3],[18,-3.4],[-17,-5.1]]) decoy(b,'planter',x,0,z,.25,'#bd8a61');
    disk(b,'#8d8a7c',-.6,.26,-2.7,2.8,.49,2.8,m('stone'));
    disk(b,'#536f72',-.6,.512,-2.7,2.29,.025,2.29,m('water'));
    b.part('ring','#cab19b',-.6,.527,-2.7,2.8,2.8,.45,{rx:-PI/2,style:'stone'});
    disk(b,'#af9883',-.6,.732,-2.7,.54,.61,.54,m('stone'));
    for(const [x,z,angle,color] of [[-5.3,1.0,.12,'#9d645c'],[6.4,.1,-.15,'#748183'],[-9.8,-2.2,.28,'#a78661']]) {
      b.fixture(x,0,z,angle,()=>{
        p(b,color,0,.022,0,2.27,.052,3.12,{style:'cloth'});
        for(const Z of [-1.41,-1.17,1.17,1.41])p(b,'#d4b48b',0,.057,Z,2.24,.024,.067,{style:'cloth'});
        decoy(b,'planter',.65,.058,-.82,.22,color);
        basket(b,-.53,.48,color);
      });
    }
    birds(b,2,8.3,-19,'#595066',.68);
    b.part('dish','#c28c62',-.6,1.01,-2.7,1.24,.45,1.24,m('stone'));
    for(let j=0;j<3;j++)b.motion(-.6,1.21,-2.7,0,(a,t)=>{a.scale.y=.93+.09*Math.sin(t*2.7+j);},()=>{
      each(6,k=>{const a=k*PI/3,u=(j+1)/3;b.part('ball','#96c3bf',u*.75*Math.sin(a),u*.63-u*u*1.12,u*.75*Math.cos(a),.056,.16,.056,{solid:false});});
    });
    b.particles('pollen','#f1daab',2,1.7,-8,28,5.2,11,25,488);
  }
  function basket(b,x,z,c){
    b.fixture(x,0,z,0,()=>{
      b.part('pot',c,0,.24,0,.63,.44,.60,shades.wood);
      b.part('ring','#be9d71',0,.46,0,.61,.60,.18,{rx:-PI/2,style:'timber'});
      each(6,i=>b.part('ball',i%2?'#cc9b5f':'#ae674e',Math.sin(i*2.4)*.17,.49+(i%2)*.07,Math.cos(i*2.4)*.27,.18,.16,.17,{effect:'fruit'}));
    },null);
  }
  function lock(b) {
    ground(b,'#9e9b82','earth',-.63);
    b.part('sheet','#667e82',0,-.47,-5,15.95,77,1,{...flat,style:'water'});
    for(const [x,c] of [[-15,'#9b9a83'],[15,'#a39c80']]) {
      p(b,c,x,-.30,-6,15,.60,63,m('earth'));
      brickWall(b,x*.52,-8,46,.32,'#9a8c7d',PI/2,-.17);
      for (const z of [-23,-16,-8,2,9]) lamp(b,x*.63,z,2.36,'#f6d48c');
    }
    p(b,'#827165',0,.62,-15.25,16.4,.28,2.26,shades.wood);
    for(const Z of [-16.33,-14.17]){
      for(const X of [-7.8,-5.4,-2.7,0,2.7,5.4,7.8]) post(b,X,Z,1.05,'#8e745f',.73);
      p(b,'#b6a083',0,1.71,Z,16.4,.106,.11,shades.wood);
    }
    for(const X of [-7.9,7.9]) {
      const c=X<0?'#9b7881':'#849183';shop(b,X*1.39,-18.4,4.9,5.0,4.6,c,'#5c575b',{turn:X<0?.15:-.15});
      p(b,'#9e8d7d',X,2.30,-16.77,1.42,4.62,1.48,m('stone'));
      b.part('cone','#656675',X,5.10,-16.77,1.96,1.21,1.94,shades.metal);
    }
    rotaryGate(b,4.7,-.03,-16.23);rotaryGate(b,-4.7,-.03,-16.23);
    pier(b,-9,.15,-5.2,3.8,4.3,.09);pier(b,9,.16,-5.55,4.11,4.2,-.08);
    for(const x of [-16,-12,12,16])tree(b,x,-22,1.04,'cypress',123+x);
    for(const [x,z] of [[-10,-4],[-15,-6],[14,-4],[13,-11]]) flowerbank(b,x,z,.95,'#c68c79');
    birds(b,0,7.5,-16,'#d3ced0',.74);
    b.motion(-6.9,1.31,-17.4,.45,(a,t)=>{a.rotation.z=-t*.41;},()=>{
      for(const Z of [-.34,.34])b.part('ring','#805943',0,0,Z,3.0,3.0,.47,shades.wood);
      each(12,i=>{const a=i*PI/6,X=Math.sin(a)*1.32,Y=Math.cos(a)*1.32;
        b.beam('#a47751',[0,0,.32],[X,Y,.32],.084,'timber');p(b,'#a78059',X,Y,0,.46,.13,.99,{rz:-a,style:'timber'});});
    });
    b.particles('steam','#769b9b',0,-.4,-15,11,1.15,1.7,16,57);
  }
  function rotaryGate(b,x,y,z){
    p(b,'#91766c',x,.27,z,7.8,1.25,.28,shades.wood);
    for(const X of [-3.85,3.85])tube(b,'#697f7c',[x+X,y,z],[x+X,2.72,z],.32,'metal');
    rotor(b,x,2.48,z+.24,.77,'#a78c76',.39);
    for(const X of [-2.15,2.15])b.beam('#9c7f64',[x-1.57,y,z+.15],[x+X,1.09,z+.15],.14,'timber');
  }
  function telescope(b,x,y,z,dish=false) {
    const c=dish?'#dac0a2':'#bd9c86';
    disk(b,'#a18c7d',x,y+.156,z,2.42,.31,2.40,m('stone'));
    disk(b,'#667b80',x,y+.69,z,.71,1.10,.70,shades.metal);
    b.motion(x,y+1.38,z,0,(actor,t)=>{actor.rotation.y=Math.sin(t*.17+x)*.44;actor.rotation.x=(dish?.66:-.30)+Math.sin(t*.26)*.08;},()=>{
      if(dish){
        b.part('dish',c,0,.23,0,2.67,.86,2.67,shades.metal);
        each(12,i=>{const a=i*PI/6;tube(b,'#82918c',[.24*Math.sin(a),-.08,.24*Math.cos(a)],[1.31*Math.sin(a),.60,1.31*Math.cos(a)],.037,'metal');});
        for(const u of [-1,1])tube(b,'#80756b',[u*.83,.53,0],[0,1.48,.02],.066,'metal');
        b.part('ball','#d4a96e',0,1.44,0,.22,.21,.21,shades.metal);
      } else {
        b.part('drum',c,0,.34,0,.93,2.42,.94,{rx:PI/2,style:'metal'});
        disk(b,'#76878b',0,.34,1.28,1.09,.23,1.1,{rx:PI/2,style:'metal'});
        disk(b,'#536f71',0,.34,1.42,.79,.096,.79,{rx:PI/2,style:'glass'});
        disk(b,'#7d8276',0,.34,-.49,.98,.087,.98,{rx:PI/2,style:'metal'});
      }
    });
  }
  function observatory(b) {
    ground(b,'#bf9271','earth');hills(b,['#ad7f6d','#b89b77','#b6927b','#8d7780'],57,-47);
    rocks(b,63,['#b58a73','#aa7c67','#99877f'],37,-21.7);
    disk(b,'#bda192',0,.33,-13.4,12.76,.66,12.76,m('paver'));
    disk(b,'#9e7f75',0,1.16,-17,9.9,2.28,9.9,m('stone'));
    b.part('ball','#b2b9b0',0,2.37,-17,9.72,6.7,9.72,shades.metal);
    disk(b,'#706d75',0,2.64,-17,10.0,.13,10.0,shades.metal);
    p(b,'#604d53',-.1,1.2,-12.03,1.28,2.07,.14,shades.wood);
    sign(b,'MERIDIAN',-.1,2.15,-11.96,2.84,'#617983');
    for(let k=0;k<10;k++){const a=k*PI/5;
      for(let j=1;j<=7;j++){
        const point=q=>[4.9*Math.sin(q)*Math.cos(a),2.38+3.39*Math.cos(q),-17+4.9*Math.sin(q)*Math.sin(a)];
        tube(b,'#737f80',point((j-1)*PI/14),point(j*PI/14),.075,'metal');
      }
    }
    for(const [x,z,d] of [[-10.8,-10.3,1],[9.7,-12.3,0],[15.9,-15.9,1]])telescope(b,x,0,z,d);
    for(const x of [-15,-7,7,15]) arch(b,x,0,-22,4.3,2.22,'#a08276',.38);
    ribbon(b,'#c2a88c',[[-2,13],[.1,4],[.5,-2],[.4,-8.4]],3.4,'earth');
    for(const [x,z] of [[-11,-5.7],[7.2,-5.9],[16,-5.2],[-16,-8.4]])decoy(b,'gauge',x,0,z,.26);
    b.particles('pollen','#e1ba8d',0,.17,-4,34,3.0,16,48,443);
  }
  function kiln(b,x,z,c) {
    b.fixture(x,0,z,0,()=>{
      b.part('drum',c,0,1.42,0,3.9,2.86,3.92,m('brick'));
      b.part('ball',c,0,2.57,0,3.98,2.27,3.98,m('brick'));
      for(const y of [.30,1.91,2.75])disk(b,'#7b4b45',0,y,0,3.98,.10,3.97,m('brick'));
      arch(b,0,.06,1.91,1.50,1.11,'#8b5c55',.24);
      p(b,'#4b3b36',0,.73,1.92,1.30,1.43,.095,shades.wood);
      p(b,'#e0a473',0,.39,1.981,.80,.54,.035,shades.lamp);
      p(b,'#8d6151',.64,3.78,-.04,1.01,2.03,.94,m('brick'));
      p(b,'#604b45',.64,4.84,-.04,1.22,.17,1.12,m('brick'));
    });
    b.particles('steam','#ad9d96',x+.65,4.90,z-.05,1.1,3.7,1.1,14,Math.round(x*92+711));
  }
  function pottery(b) {
    ground(b,'#a88b73','earth');hills(b,['#937f87','#b88b77','#988980'],336,-40);
    brickWall(b,0,-18.0,46,3.72,'#a77e6b');brickWall(b,-22,-13.2,13,3.42,'#93766b',PI/2);brickWall(b,22,-14.8,11.9,3.76,'#b38570',-PI/2);
    kiln(b,-8.7,-13.2,'#ad7061');kiln(b,8.1,-14.0,'#b48367');
    for(const [x,z,w,c] of [[-12.9,-8,6.1,'#976f60'],[-3.9,-6,4.7,'#8b6e63'],[6.8,-8.6,5.9,'#ac7e63'],[14.1,-6.1,6.9,'#916e64']]) {
      museumBench(b,x,.77,z,w,c);
      for(const dx of [-w*.40,0,w*.40])decoy(b,'planter',x+dx,.849,z,.3,c);
      awning(b,x,2.58,z-.56,w+.25,1.1,['#d5aa78','#b6786b'],9);braces(b,[x,2.52,z-.58],w,wood);
    }
    for(const x of [-15,-6,4,14]) {
      b.part('pot',x>0?'#b67b68':'#9c7165',x,.62,-17.6,1.46,1.22,1.46,m('stone'));
      p(b,'#9a8273',x,1.33,-17.6,1.05,.10,1.05,m('plaster'));
    }
    bunting(b,[-20,3.52,-4],[19,3.83,-9],.49,['#d79a7e','#b69a7a','#d0b999','#8c8f7e'],25);
    b.fixture(.45,0,-6.7,.13,()=>{
      disk(b,'#865d50',0,.42,0,.85,.82,.85,m('stone'));
      b.motion(0,.87,0,0,(a,t)=>{a.rotation.y=t*.91;},()=>{
        disk(b,'#b9a58f',0,0,0,1.31,.14,1.31,m('stone'));
        b.part('pitcher','#b5795c',0,.44,0,.73,.80,.73,m('stone'));
        b.part('ring','#b47e61',.33,.47,0,.35,.44,.32,m('stone'));
      });
    });
    for(const [x,z] of [[-12.9,-8],[6.8,-8.6]])for(const s of [-1,1])
      b.fixture(x+s*1.43,.85,z+.12,.42*s,()=>b.part('pitcher','#88a69b',0,.23,0,.36,.46,.36,shades.metal),null);
    b.particles('pollen','#f8c88d',0,.2,-9,22,3.7,10,28,176);
  }
  function rooftop(b) {
    ground(b,'#726873','paver',-1.1);hills(b,['#65717b','#77818b','#847d8c'],78,-46);
    const deckY=1.35;
    p(b,'#958077',0,0,-3.35,42,deckY*2,17.9,m('brick'));
    p(b,'#9b8c85',0,deckY,-3.35,42,.22,17.96,m('paver'));
    for(const x of [-21.2,21.2]) brickWall(b,x,-5.3,13.5,.68,'#9f8d88',PI/2,deckY+.10);
    brickWall(b,0,-12.21,42,1.1,'#918284',0,deckY+.10);
    const facades=['#779098','#977f8b','#ac9385','#829294','#9e7981'];
    for(const [i,x] of [-28,-21,-15,-8,1,10,18,25].entries()) {
      const z=-16.5-(i%3)*2.1,h=3.3+(i%3)*1.32;
      shop(b,x,z,5.8,4.8,h,facades[i%5],'#636077',{glow:true,market:false,posts:true,turn:i%2?-.105:.085});
      for(const X of [x-1,x+1.99])p(b,'#695f64',X,h+2.43,z-.42,.46,1.33,.49,m('brick'));
    }
    for(const [x,z] of [[-12.2,-9.55],[2.4,-9.75],[14.5,-8.33]]) {
      p(b,'#7b686e',x,deckY+.68,z,1.45,1.15,1.23,m('brick'));vent(b,x,deckY+.76,z+.63,.79,.62);
      p(b,'#a38b87',x,deckY+1.27,z,1.62,.16,1.43,m('stone'));
    }
    for(const [x,z] of [[-9,-5],[-2,-8.9],[10,-5.4],[18,-6.9]])lamp(b,x,z,2.12,'#e8b684',1.49);
    for(const offset of [-13,8]) {
      for(const x of [offset-2.1,offset+2.1])tube(b,steel,[x,1.44,-7.3],[x,4.05,-7.3],.083,'metal');
      b.motion(offset,4.0,-7.31,.025,(actor,t,age)=>{actor.rotation.x=.18+Math.sin(t*2.5+offset)*.22+Math.cos(t*12)*Math.exp(-age*2)*.85;},()=>{
        tube(b,'#5e585a',[-2.1,0,0],[2.1,0,0],.043,'metal');
        for(let i=0;i<5;i++) p(b,i%2?'#b99097':'#b4ada5',-1.51+i*.73,-.48,0,.58,.96,.043,{rz:(i%2?-.11:.07),style:'cloth'});
      },'flutter');
    }
    spread(73,909,r=>{
      const x=(r()-.5)*38,z=-11+r()*11;
      b.part('canopy',r()>.35?'#8f9295':'#aaa2a3',x,1.474,z,.44+r()*1.56,.015,.30+r()*.78,{style:'water'});
    });
    b.fixture(-.4,0,-16.1,-.1,()=>{
      for(const x of [-1.25,1.25])for(const z of [-1.1,1.1]){
        p(b,steel,x,3.1,z,.15,6.2,.15,shades.metal);
        b.beam(steel,[x,3.5,z],[-x,5.76,z],.092,'metal');
      }
      disk(b,'#977050',0,7.35,0,3.56,3.06,3.56,shades.wood);
      for(const Y of [6.0,6.47,7.6,8.65])disk(b,'#60676a',0,Y,0,3.61,.09,3.61,shades.metal);
      b.part('cone','#77777e',0,9.30,0,3.91,1.03,3.91,shades.metal);
      b.motion(0,10.03,0,0,(a,t,age)=>{a.rotation.y=.6+Math.sin(t*.68)*.81+2.1*Math.exp(-age*2);},()=>{
        p(b,'#d5b078',0,0,0,1.36,.055,.05,shades.metal);
        b.part('flag','#bd8769',.51,.08,0,.46,.37,.044,shades.metal);
      },'metal');
    });
    b.particles('rain','#c3d4df',0,2.05,-2,39,14,26,91,154);
  }
  function woodland(b) {
    ground(b,'#788967','grass',-.43);
    p(b,'#819273',-14,-.215,-5,25,.43,56,m('grass'));p(b,'#819273',14,-.215,-5,25,.43,56,m('grass'));
    b.part('sheet','#708e85',0,-.31,-7,3.3,54,1,{...flat,style:'water'});
    hills(b,['#627b74','#718d78','#829079'],99,-42);
    for(const [i,x] of [-27,-23,-19,-15,-10,-6,7,11,14,18,23,29].entries())tree(b,x,-19-(i%3)*4,1.37+(i%4)*.17,'cypress',i+226);
    for(const x of [-24,-18,-13,12,16,23])tree(b,x,-12+(x%3),1.27,'apple',Math.round(x+32));
    pier(b,0,.48,-9.0,3.65,4.45,PI/2);
    for(const Z of [-10.72,-7.25]){for(const X of [-2.12,0,2.09])post(b,X,Z,1.07,'#8e7457',.48);p(b,'#a58966',0,1.55,Z,4.7,.105,.14,shades.wood);}
    b.fixture(-6.6,0,-16.6,.32,()=>roof(b,5.4,.94,2.8,2.80,'#83605e','#8f7b67'));
    post(b,-8.80,-16.63,2.72);post(b,-4.45,-16.55,2.71);
    sign(b,'WREN',-6.50,2.43,-15.42,1.72,'#907c62');
    ribbon(b,'#ac9d7c',[[-19,-7.2],[-10,-7.8],[-4,-8.6],[-2.3,-8.83]],1.88,'earth');
    ribbon(b,'#ac9d7c',[[2.7,-8.9],[8,-9.1],[17,-13],[24,-15]],1.68,'earth');
    for(const [x,z] of [[-6.3,-4],[-9.0,-4.2],[-15.6,-8.7],[9,-4.7],[12,-9.1],[15,-6.3]]) {flowerbank(b,x,z,1.23,'#d4a386');mushroom(b,x+.35,z-.49,.46,'#a97967');}
    for(const x of [-13,-6,5.7,13.8])lamp(b,x,-11.3,1.92,'#f4d28e');
    birds(b,-1,7.4,-19,'#d6bc94',.52);
    for(const [X,Z] of [[-.67,-3.7],[.85,-14.7]]) {
      let wings=0;
      b.motion(X,-.24,Z,-.61,(a,t,age)=>{
        const alarm=Math.max(0,1-age/2.3);
        wings=alarm*(.75+.35*Math.sin(t*17));
        a.position.set(alarm*.48,alarm*(.32+Math.abs(Math.sin(t*4.7))*.78),alarm*.30);
        a.rotation.x=-alarm*.20;
      },()=>{
        for(const x of [-.10,.10])tube(b,'#877850',[x,0,0],[x,.69,.08],.043);
        b.part('blade','#94a5a2',0,.81,0,.46,.86,.63,{rx:-.94});
        for(const s of [-1,1])b.motion(s*.13,.88,0,0,a=>{a.rotation.z=s*(.27+wings*1.45);},()=>{
          for(let j=0;j<3;j++)b.part('blade',j%2?'#a6afaa':'#7f9295',s*.027,-.22-j*.10,-.12+j*.065,.14,.33,.095,{rx:.47});
          b.part('blade','#778f91',0,-.20,-.08,.18,.62,.28,{rx:.29});
        });
        b.motion(0,.85,.15,0,(a,t)=>{a.rotation.x=.21+.33*Math.sin(t*.73+Z);},()=>{
          tube(b,'#c1c4ad',[0,0,0],[0,.47,-.14],.107);
          tube(b,'#c1c4ad',[0,.47,-.14],[0,.72,.16],.095);
          b.part('ball','#dbd9c3',0,.74,.20,.17,.20,.31);
          b.part('cone','#bc8f53',0,.72,.43,.095,.35,.083,{rx:PI/2});
        });
      },'bird');
    }
    b.particles('firefly','#e3edac',0,.27,-7.0,31,4.5,13,42,246);
  }
  function snowdrifts(b) {
    ground(b,'#e0e1de','snow');hills(b,['#afc0ce','#9aaebe','#d7d7d5'],279,-47);
    ribbon(b,'#c4c9cd',[[-4.5,14],[-4.8,6],[-4.4,1],[-4.64,-4.5]],2.74,'snow');
    ribbon(b,'#c4c9cd',[[6.7,14],[6.5,5],[6.34,0],[6.6,-4.51]],2.28,'snow');
    spread(60,766,(r,i)=>{
      const x=(r()-.5)*46,z=-3.0+r()*13;
      if(Math.abs(x+4.5)<1.58||Math.abs(x-6.4)<1.5)return;
      b.part('canopy',i%3?'#dce0dd':'#c5cdd1',x,.045,z,.35+r()*1.3,.10+r()*.11,.39+r()*.78,m('snow'));
    });
    for(const [i,x] of [-27,-23,-19,-14,-9,11,16,20,25].entries()){
      const z=-20+(i%3)*-3,s=1.2+(i%4)*.16;
      b.part('peg','#6c6b68',x,.7,z,.37,1.38,.37,shades.wood);
      each(3,j=>{b.part('cone','#6a8b8b',x,(1.45+j*.77)*s,z,(2.05-j*.46)*s,(1.95-j*.20)*s,(1.99-j*.43)*s);b.part('cone','#d1d9da',x,(1.81+j*.79)*s,z,(1.64-j*.38)*s,(1.61-j*.19)*s,(1.59-j*.35)*s,m('snow'));});
    }
    station(b,6.8,-17,11.26,'#a36f6d');station(b,-15,-20.6,5.93,'#667c89');
    rail(b,-.10,-11,76);train(b,-.10,-11,'#905f59','#596377',1.57);
    p(b,'#a5a8a8',0,.11,-6.73,42,.22,4.65,m('paver'));
    each(46,i=>p(b,i%2?'#dce0d9':'#c3c8c6',-20.5+i*.91,.231,-4.47,.875,.073,.22,m('snow')));
    for(const [x,z] of [[-12,-5.61],[-1,-4.72],[6,-6.0],[14,-5.26]])lamp(b,x,z,2.77,'#f8ca84',.23);
    for(const x of [-8.2,11.5]){
      museumBench(b,x,.58,-5.39,3.64,'#8e7e7a');
      p(b,'#b2c3c8',x,.674,-5.44,3.56,.075,.63,m('snow'));
    }
    for(const [x,z] of [[-12.2,-2.9],[-6.1,-1.7],[8.1,-2.1],[14.4,-2.78]])b.part('canopy','#dae0e0',x,.19,z,2.7,.42,1.56,{style:'snow'});
    b.particles('snow','#eee7df',0,.4,-6,43,14.0,32,112,227);
  }
  function conservatory(b) {
    ground(b,'#799185','stone');hills(b,['#50726d','#596976','#7d8e7b'],615,-44);
    greenhouse(b,0,-19.6,13.85,9.3);
    for(const X of [-12.6,12.6]){greenhouse(b,X,-21.2,5.4,7.8);arch(b,X,0,-12.3,4.12,2.67,'#809287',.23);}
    for(const x of [-18,-12,-6,6,12,18]) {
      for(const z of [-17,-9.4]) lamp(b,x,z,2.06,'#c5edb2');
    }
    for(const X of [-6.8,6.8]) {
      p(b,'#777b70',X,.12,-5.65,7.0,.29,5.46,m('paver'));
      p(b,'#506d6d',X,.277,-5.65,6.31,.033,4.73,m('water'));
      for(const z of [-8.33,-3.0])p(b,'#a4a38c',X,.31,z,7.04,.13,.28,m('stone'));
      for(const s of [-1,1])p(b,'#a4a38c',X+s*3.45,.31,-5.65,.23,.13,5.42,m('stone'));
    }
    ribbon(b,'#b1bda5',[[0,13],[0,5],[.2,-1],[.2,-7],[0,-15]],2.67,'paver');
    for(const x of [-14,-10.2,-3.25,3.25,10.2,14])for(const z of [-4.1,-8.89,-12.78]) {
      flowerbank(b,x,z,.98,x<0?'#b8a0ad':'#cfc993');
      if(Math.abs(x)>10)mushroom(b,x+.33,z-.51,.58,'#aa8d9b');
    }
    for(const [x,z] of [[-8,-10.9],[8.0,-10.9],[-15.7,-6.6],[15.7,-6.55]])museumBench(b,x,.72,z,3.26,'#7c8273');
    b.motion(0,4.31,-15.0,0,(actor,t)=>{actor.rotation.z=t*.72;},()=>{
      for(let i=0;i<5;i++){const a=i*(2*PI/5);p(b,'#a7b6a1',Math.sin(a)*.49,Math.cos(a)*.49,0,.30,.75,.061,{rz:-a,style:'metal'});}
      b.part('ball','#576e6c',0,0,.09,.32,.32,.32,shades.metal);
    });
    for(const X of [-6.8,6.8]) {
      each(10,i=>{const a=i*2.40,r=.67+(i%4)*.48,x=X+Math.sin(a)*r,z=-5.65+Math.cos(a)*r*.78;
        disk(b,i%2?'#789663':'#92a775',x,.31,z,.60+(i%3)*.12,.027,.54);
        if(i%3===0)each(7,j=>{const q=j*2*PI/7;b.part('blade','#e5b4bc',x+.095*Math.sin(q),.42,z+.095*Math.cos(q),.14,.30,.08,{rx:Math.cos(q)*.66,rz:-Math.sin(q)*.66});});
      });
    }
    b.particles('firefly','#d9ecaa',0,.35,-8,35,6.5,19,69,583);
  }

  function pearlglass(b){
    ground(b,'#aebb9e','earth');
    hills(b,['#457d84','#568b88','#487181','#729e90'],692,-41);
    ribbon(b,'#e2cb99',[[.4,13],[.9,4],[-.8,-4],[.9,-12],[5,-21]],4.2,'earth');
    // The sand channel runs between two reef shelves, with the salvage camp on the near edge.
    for(const [x,y,z,w,h,d] of [[-24,.7,-9,10,3.8,9],[-22,1.9,-23,13,6.2,11],[-17,2.7,-31,12,8.1,11],
      [20,1.3,-18,11,5.3,12],[24,.65,-5,12,4.3,11],[14,2.1,-30,15,7.2,12],[1,2.5,-36,16,8.2,10]]){
      b.part('pebble','#487f7c',x,y,z,w,h,d,{ry:x*.19});
      b.part('canopy','#6c9c8e',x-.54,y+h*.35,z+.73,w*.78,h*.43,d*.81);
    }
    arch(b,10.8,.75,-29.5,6.2,3.85,'#77a79a',1.02);
    for(const x of [4.7,9.6,13.8])b.part('drum','#6c927f',x,.58,-24.6,.71,1.12,.71,{rz:x*.15,style:'stone'});
    spread(116,21624,(r,i)=>{
      const side=i%2?1:-1,z=-31+r()*35,x=side*(3.1+r()*21),s=.20+r()*.70;
      const y=s*.27,angle=r()*2*PI;
      if(i%4===0){
        const color=['#c07794','#b69cb6','#d2945d','#d36e68'][Math.floor(i/4)%4];
        b.part('sponge',color,x,y,z,s,.33*s,s,{rx:.28,rz:angle*.12,effect:'swim'});
        b.part('sponge','#e3b8a6',x+s*.32,y+s*.25,z+s*.17,.66*s,.24*s,.67*s,{rx:-.16,effect:'swim'});
      }else if(i%4===1){
        for(let j=0;j<3;j++)b.part('blade',j===1?'#7bab7f':'#429580',x+(j-1)*s*.18,y,z+(j%2)*s*.12,s*.29,s*.94,.085,{ry:angle+j,rz:(j-1)*.56,effect:'swim'});
      }else if(i%4===2){
        b.part('pebble','#aeab8d',x,y*.53,z,s,.31*s,s*.78,{ry:angle});
        b.part('ring','#e0b58e',x,y*.85,z,s*.48,s*.48,s*.26,{rx:PI/2,ry:angle,effect:'chime'});
      }else{
        b.part('canopy','#779f93',x,y*.7,z,s,.36*s,s*.93);
        for(let j=0;j<3;j++)b.part('sponge',j===1?'#ce9564':'#b4748e',x+s*(j-1)*.26,y,z+s*.13*j,.25*s,s*(.34+j*.15),.30*s,{rz:(j-1)*.27,effect:'swim'});
      }
    });
    const coral=(x,z,s,color)=>b.fixture(x,0,z,0,()=>{
      each(6,i=>{
        const a=i*2.4, X=Math.cos(a)*s*.54,Z=Math.sin(a)*s*.52,Y=s*(.64+(i%3)*.39);
        tube(b,color,[0,.12,0],[X,Y,Z],s*.16);
        for(const d of [-1,1]){
          const tip=[X+d*s*.31,Y+s*.37,Z+s*.12];
          tube(b,color,[X*.72,Y*.70,Z*.72],tip,s*.105);
          b.part('bud',i%2?'#edb185':color,...tip,s*.17,s*.20,s*.16);
        }
      });
      b.part('canopy','#788f8b',0,.16,0,s*1.36,.43,s*1.18);
    },null);
    for(const [x,z,s,c] of [[-13,-8,1.6,'#cf826f'],[-5,-12,1.2,'#ad709c'],[9,-3,1.1,'#f2a971'],[15,-11,1.6,'#d57985'],[1,-17,1.8,'#e2a272'],[-19,-17,2.1,'#bf7ea4'],[15,-22,1.9,'#e58e6d'],[-13,0,1.5,'#bf79a3'],
      [-20,2,2.65,'#c67f9c'],[17,3.8,2.1,'#db8a72'],[-16,-5,2.4,'#dba55d'],[13,-3.7,1.16,'#b486b8'],[-3,-20,2.22,'#d5906e'],[-11,-27,2.45,'#cc807e'],[13,-18,1.6,'#b77da5'],[20,-20,2.7,'#c76d85'],[5,-27,2.1,'#d3a262'],[9,-24,1.62,'#b67d9a'],
      [-5.8,5.4,1.55,'#d68a77'],[6.0,4.7,1.48,'#c077a5'],[-8.9,5.8,1.96,'#d69d66']]){
      coral(x,z,s,c);
    }
    for(const [x,z,h] of [[-17,-13,5.1],[-16,-19,5.9],[-7,-23,6.6],[3,-21,4.5],[18,-14,6.3],[20,-5,5.5],[12,-26,7.4],
      [-19,-4,4.2],[-16,1.6,3.8],[-11,-29,7.6],[17,-19,7.2],[16,.4,4.6],[8,-32,7.0]]){
      b.motion(x,0,z,0,(actor,t)=>{actor.rotation.z=.16*Math.sin(t*1.0+x);actor.rotation.x=.07*Math.sin(t*.68+z);},()=>{
        for(const s of [-1,1])for(let i=0;i<5;i++){
          const y=h*(.19+i*.14);
          b.part('blade',i%2?'#45987e':'#6aa282',s*(.21+i*.075),y,s*.11,h*.18,h*.40,.11,{ry:s*.41,rz:s*(.36+i*.10),solid:false});
        }
      });
    }
    // A broken wooden stern, cargo ribs, and an old stone arch give three different depth cues.
    b.fixture(-7.6,.17,-21,-.78,()=>{
      b.part('hull','#8c6952',0,1.52,0,7.2,2.5,9.6,{rz:-.15,style:'timber'});
      for(let i=0;i<7;i++){
        const z=(i-3)*.99;
        for(const s of [-1,1])tube(b,'#a98058',[s*.9,1,z],[s*2.95,2.89,z],.17,'timber');
      }
      tube(b,'#937255',[0,1.7,-.95],[-.7,6.7,-1.9],.33,'timber');
      b.part('sail','#c49f87',-.12,4.8,-1.61,3.35,2.80,.55,{rz:-.26,ry:-.21,style:'cloth'});
      for(let i=0;i<4;i++)disk(b,'#bec2a6',-2.1+i*1.04,2.45,3.17,.39,.11,.39,{rx:PI/2,style:'metal'});
    });
    b.fixture(-14.8,0,-16.7,.66,()=>{
      // Splintered bow half, scattered cargo and salvaged air bottles.
      b.part('hull','#795c4b',0,1.01,0,3.2,1.9,5.3,{rz:.30,style:'timber'});
      for(let i=0;i<5;i++)for(const s of [-1,1])
        tube(b,i%2?'#9b7958':'#ab8660',[s*.46,.6,i*.65-1.3],[s*1.28,1.91,i*.65-1.15],.12,'timber');
    });
    for(const [x,z,turn] of [[-16.6,-11.2,.4],[-12.8,-11.4,-.3],[-6.3,-18.9,.6],[11,-16.9,.83],[13.2,-9.3,1.05],[5.8,-18,-.5]]){
      b.fixture(x,0,z,turn,()=>{
        for(const s of [-1,1]){
          b.part('drum','#729584',s*.24,.23,0,.36,1.11,.37,{rx:PI/2,style:'metal',breakable:true});
          b.part('ball','#d2a765',s*.24,.24,.55,.18,.15,.18,{style:'metal',breakable:true});
        }
      },null);
    }
    for(const [x,z,yaw] of [[-17,-3,-.32],[15.7,-2,.32],[-6.2,-15.6,-.68],[11.3,-19,.4]]){
      decoy(b,'vessel',x,0,z,yaw);
      decoy(b,'coil',x+.86,0,z-.67,-yaw);
    }
    arch(b,7.1,.05,-22.1,5.1,3.1,'#92a68e',.79);
    for(const [x,z,type] of [[-14,-13,'nautilus'],[-4,-8,'nautilus'],[14,-6,'buoy'],[7,-18,'buoy'],[4,-16,'vessel'],[-13,-15,'vessel'],[-9,-5.4,'cairn'],[16,-8,'cairn']])decoy(b,type,x,0,z);
    for(const [x,y,z,count,color] of [[-6,5.4,-15,13,'#f5c675'],[7.5,7.9,-21,19,'#bde8de'],[-10,2.6,-23,13,'#ea9d88'],
      [-17,3.8,-6,12,'#d2d1a2'],[16,4.8,-13,17,'#8fd5c7'],[5,9.7,-31,18,'#b2ced6']]){
      b.motion(x,y,z,0,(actor,t,age)=>{
        const q=t*.25+x*.09,dart=age<1.6?2.2*Math.sin(Math.min(age,1.6)*PI/1.6):0;
        actor.position.set(Math.sin(q)*5.6+dart,Math.sin(q*1.4)*.85,Math.cos(q)*2.6);
        actor.rotation.y=Math.atan2(5.6*Math.cos(q),-2.6*Math.sin(q));
      },()=>spread(count,440+count,(r,i)=>{
        const X=(r()-.5)*4.7,Y=(r()-.5)*1.58,Z=(r()-.5)*4.30,s=.38+r()*.63;
        b.part('bud',i%3?color:'#81bcc2',X,Y,Z,s*.36,s*.43,s*.93);
        b.part('flag',color,X,Y+.035,Z-s*.52,s*.13,s*.51,s*.39,{ry:PI/2,rz:PI});
        b.part('bud','#345363',X+s*.17,Y+s*.054,Z+s*.25,s*.082,s*.078,s*.082);
      }), 'swim');
    }
    for(const [x,y,z,s,phase] of [[-9.3,6.8,-21,1.63,.6],[9.5,6.3,-17,1.28,2.5]]){
      const fin='#567c8f';
      b.fixture(x,y,z,0,()=>b.motion(0,0,0,0,(a,t)=>{
        const q=t*.26+phase;
        a.position.set(Math.sin(q)*4,Math.sin(q*2)*.48,Math.cos(q)*2.6);
        a.rotation.y=Math.atan2(4*Math.cos(q),-2.6*Math.sin(q));
        a.rotation.z=.27+.20*Math.sin(q);
      },()=>{
        b.part('ball',fin,0,0,0,1.07,.34,1.4,{solid:false});
        b.part('ball','#c3c2a7',0,-.10,.12,.82,.19,1.18,{solid:false});
        b.part('blade',fin,0,.01,-1.05,.16,1.64,.11,{rx:-PI/2,solid:false});
        for(const side of [-1,1]){
          b.motion(side*.35,0,0,0,(a,t)=>{a.rotation.z=side*.32*Math.sin(t*3.1+phase);},()=>{
            b.part('blade',fin,side*.78,0,-.10,1.45,1.91,.26,{rx:1.36,rz:-side*1.08,solid:false});
          });
          b.part('ball','#294a57',side*.30,.13,.48,.09,.08,.10,{solid:false});
        }
      }),undefined,s);
    }
    b.particles('bubble','#b6e4df',0,.4,-13,39,13,26,52,380);
  }

  function fernback(b){
    ground(b,'#b3a464');
    hills(b,['#65865c','#8ca761','#b4965f','#748e58'],187,-43);
    ribbon(b,'#d2b178',[[0,13],[1.9,6],[-.42,-4],[2,-12],[4,-23]],4.8,'earth');
    // The basin has a high, vegetated rim, a river in the middle distance and a dry dig in front.
    for(const [x,y,z,w,h,d] of [[-24,1.3,-15,10,6,12],[-23,3.4,-30,13,8.4,11],[-14,4.2,-35,12,10,10],
      [-4,5.3,-41,14,14,13],[6,4.1,-35,13,10.5,11],[17,3.8,-34,13,10.1,12],[24,2,-26,8.8,6.7,13]]){
      b.part('pebble','#947e55',x,y,z,w,h,d,{ry:x*.16});
      b.part('pebble','#ae9864',x-.72,y+h*.19,z+1.35,w*.93,h*.72,d*.91,{ry:x*.19});
      b.part('canopy','#64824b',x,y+h*.39,z-.71,w*.87,h*.36,d*.77);
    }
    ribbon(b,'#638d88',[[-24,-26],[-17,-25],[-9,-22.6],[0,-22],[7,-24.2],[14,-23],[23,-22]],3.34,'water',.024);
    for(const [x,z,s,y,yaw] of [[5.55,-31.2,1.65,4.15,.42],[-17.5,-25.1,.94,2.58,.52]]){
      b.part('sheet','#92c7bc',x,y,z,s,2*y,1,{ry:yaw,rx:-.24,style:'water',solid:false});
      b.particles('steam','#e9dec1',x,.04,z+.45,2.1*s,1.08*s,.75*s,17,555+Math.floor(z));
    }
    spread(99,5811,(r,i)=>{
      const z=-35+r()*35,x=(i%2?1:-1)*(3.6+r()*21),s=.30+r()*1.23,phase=r()*2*PI;
      const color=['#688346','#527643','#8b9955','#7b9251'][i%4];
      for(let j=0;j<5;j++){
        const a=phase+j*2.40;
        b.part('blade',j===0?'#9ca95d':color,x+s*.35*Math.sin(a),s*(.17+.16*r()),z+s*.35*Math.cos(a),s*.23,s*.96,.11,{ry:a,rx:1.03,effect:'rustle'});
      }
      if(i%4===0)b.part('pebble','#aa935d',x-.29,s*.15,z+.33,s*.63,s*.37,s*.66,{ry:phase});
    });
    for(const [x,z,s] of [[-23,-8,2.5],[-16,-2,1.88],[-22,-24,2.15],[-10,-32,2.61],[4,-29,1.8],[15,-28,2.7],[19,-9,2.33],[23,-5,2.25],[13,2.4,1.7],[-8,4.8,1.85],[8.2,4.5,1.58]]){
      const color='#657946';
      tube(b,'#8c7350',[x,0,z],[x+s*.15,s*1.12,z],s*.21,'timber');
      b.part('canopy','#7d9050',x+s*.13,s*1.07,z,s*.72,s*.39,s*.71);
      each(10,i=>{
        const a=i*PI/5;
        b.part('blade',i%2?color:'#8b9c55',x+s*(.15+.57*Math.sin(a)),s*(1.05+(i%3)*.09),z+s*.55*Math.cos(a),s*.42,s*1.47,s*.12,{ry:a,rx:.96,effect:'rustle'});
      });
    }
    for(const [x,z,s] of [[-19,-12,2.9],[-12,-17,2.4],[-6,-25,3.1],[13,-23,2.4],[18,-14,2.8],[20,-2,1.7],[-18,.7,1.7]]){
      tube(b,'#927351',[x,0,z],[x+s*.16,s*1.72,z-.2],s*.21,'timber');
      for(let i=0;i<8;i++){
        const q=i*PI/4;
        b.part('blade',i%2?'#648b4b':'#85a756',x+s*(.16+Math.sin(q)*.51),s*(1.65+(i%3)*.04),z+s*Math.cos(q)*.52,s*.43,s*1.48,s*.13,{ry:q,rx:1.35});
      }
      flowerbank(b,x,z,s*.84,'#de9857');
    }
    rocks(b,65,['#a18563','#c3a076','#857a5d'],688,-29);
    // Fossil arch above a shallow dig; loose amber stones break independently.
    tube(b,'#d9bd87',[-13.6,2.42,-19.2],[-7.0,2.97,-19],.26);
    for(let i=0;i<6;i++){
      const x=-13.6+i*1.1,y=2.42+i*.091;
      for(const s of [-1,1]){
        const pt=a=>[x+.19*Math.sin(a),y-.32+1.92*Math.cos(a),-19.2+s*1.58*Math.sin(a)];
        each(7,j=>tube(b,'#dbc59e',pt(.9+j*.17),pt(.9+(j+1)*.17),.17-(j*.01)));
      }
      b.part('ball','#c6ad86',x,y,-19.2,.55,.38,.42);
    }
    for(const [x,z] of [[-14,-7.9],[-9.6,-4.4],[-3.5,-12],[6.2,-8.2],[14.9,-12.2],[15.8,-3.2]]){
      rock(b,x,0,z,1.22,.81,.89,'#9c8867');
      b.fixture(x+.81,0,z+.34,.4,()=>{
        b.part('pebble','#d49b4a',0,.23,0,.58,.58,.46,shades.lamp);
        tube(b,'#926444',[-.17,.21,.16],[.18,.35,.15],.051);
      },null);
    }
    b.fixture(-16.9,0,-12.3,.28,()=>{
      for(const x of [-1.9,1.9])for(const z of [-.9,.9]){
        tube(b,'#86694e',[x,0,z],[x,2.32,z],.125,'timber');
      }
      awning(b,0,2.25,-1.01,4.30,2.25,['#c9a274','#a97550','#d4b87d'],7);
      p(b,'#997958',0,.9,.24,3.7,.13,.81,shades.wood);
      for(const x of [-1.46,0,1.46])p(b,'#856249',x,.45,.11,.13,.90,.68,shades.wood);
      for(let i=0;i<6;i++)b.part('pebble',i%2?'#ddba76':'#b89967',i*.53-1.45,1,.35,.4,.20,.34,{breakable:true});
    });
    for(const [x,z,t] of [[-16,-8.8,'crate'],[-14.3,-10.2,'vessel'],[-12.9,-9.4,'coil'],[-5.4,-17.2,'crate'],[12.5,-14.8,'coil'],[14.3,-8.6,'raptor'],[-12.8,-13.5,'raptor'],[-6.7,-4.1,'planter'],[6.5,-2.7,'planter']]){
      decoy(b,t,x,0,z);
    }
    // One four-legged rig; each species gets its own head, tail and back silhouette.
    function grazer(x,z,s,heading,kind,body,belly){
      const long=kind==='sauropod', tri=kind==='triceratops', plates=kind==='stegosaurus', phase=x*.69;
      const gait=t=>Math.sin(t*(1.56+(s<1?.54:0))+phase);
      b.fixture(x,0,z,heading,()=>b.motion(0,0,0,0,(a,t)=>{
        a.position.z=Math.sin(t*.29+phase)*(long?1.42:.72);
        a.position.y=.052*Math.abs(gait(t));
        a.rotation.y=.17*Math.sin(t*.41+phase);
      },()=>{
        const pale='#ecd5a2',eye='#262e29';
        b.part('ball',body,0,1.37,-.12,tri?1.87:1.58,1.65,2.65);
        b.part('ball',belly,0,1.14,.46,tri?1.59:1.33,1.11,1.54);
        if(plates)for(let i=0;i<8;i++){
          const size=(1-Math.abs(i-3.2)*.134);
          b.part('flag',i%2?'#a85b47':'#c17855',i%2?.19:-.19,1.89+size*.52,.89-i*.31,.79*size,size*1.32,.15,{ry:PI/2,rz:PI*.14});
        }
        for(const side of [-1,1])for(const end of [-1,1])b.motion(side*(tri?.61:.48),1.22,end*.73,0,(a,t)=>{
          const swing=side*end*gait(t);
          a.rotation.x=swing*(long?.18:.26);
          a.position.y=Math.max(0,swing)*.12;
        },()=>{
          b.part('ball',body,0,-.34,0,tri?.59:.51,.92,.63);
          b.part('ball',body,0,-.81,.06,.38,.65,.45);
          b.part('ball',belly,0,-1.035,.15,.48,.29,.64);
          each(3,i=>b.part('ball',pale,(i-1)*.11,-1.06,.39,.09,.105,.15));
        });
        b.motion(0,1.43,-1.10,0,(a,t)=>{a.rotation.y=(long?.28:.43)*Math.sin(t*.87+phase);},()=>{
          const end=long?-2.78:plates?-2.44:-1.85;
          b.part('ball',body,0,-.13,-.44,.62,.62,1.23,{rx:-.23});
          b.beam(body,[0,-.23,-.79],[.12,-.39,end],.40,'solid','cone');
          if(plates)for(const side of [-1,1])for(const step of [0,.43])
            b.beam(pale,[0,-.31,-1.47-step],[side*.54,.11,-1.62-step],.19,'solid','cone');
        });
        b.motion(0,1.51,.84,0,(a,t)=>{a.rotation.x=.18*Math.sin(t*.88+phase);a.rotation.z=.09*Math.sin(t*.62+phase);},()=>{
          if(tri){
            // Broad scalloped frill, two brow horns, one nose horn and a hooked beak.
            b.part('ball',body,0,.46,.40,1.77,1.55,.37,{rx:-.33});
            b.part('ball',belly,0,.48,.56,1.42,1.19,.26,{rx:-.33});
            for(let i=0;i<11;i++){
              const a=-.35+i*.384,X=Math.cos(a)*.79,Y=.45+Math.sin(a)*.69;
              b.part('ball',i%2?body:belly,X,Y,.44-Y*.20,.24,.24,.22);
            }
            b.part('ball',body,0,.10,.79,1.05,.81,1.15,{rx:-.22});
            b.part('ball',belly,0,-.076,1.13,.74,.48,.83);
            b.part('bevel','#766450',0,-.15,1.53,.51,.37,.41,{rx:.37});
            for(const side of [-1,1]){
              b.part('ball',eye,side*.431,.22,1.06,.12,.13,.15);
              b.part('ball','#f2d5a0',side*.47,.252,1.103,.047,.042,.045);
              b.beam(pale,[side*.39,.38,1.02],[side*.58,.92,1.76],.29,'solid','cone');
            }
            b.beam(pale,[0,.136,1.46],[0,.57,1.83],.22,'solid','cone');
          }else{
            const y=long?2.54:.24,z=long?.96:.89;
            b.part('ball',body,0,y*.21,z*.22,long?.68:.71,long?1.66:.61,.90,{rx:long?.30:-.30});
            b.beam(body,[0,y*.20,z*.35],[0,y+.09,z],long?.58:.55,'solid','peg');
            b.part('ball',body,0,y,z,long?.73:.62,.60,1.05);
            b.part('ball',belly,0,y-.13,z+.39,.58,.34,.60);
            for(const side of [-1,1])b.part('ball',eye,side*.284,y+.071,z+.22,.108,.13,.13);
          }
        });
      },'rustle'),undefined,s);
    }
    grazer(-8.4,-27.7,2.05,.94,'sauropod','#708d4e','#b5ae70');
    grazer(9.6,-20.9,1.66,-.89,'triceratops','#97694b','#c8935d');
    grazer(15.1,-18.1,1.20,-1.14,'triceratops','#767950','#aea46c');
    grazer(11.45,-14.7,.70,-.52,'triceratops','#a67954','#d8ad77');
    grazer(-14.7,-20.2,1.26,.78,'stegosaurus','#617c57','#9ca068');
    for(const [x,z,s,heading] of [[-11.1,-16.8,.62,.74],[7.8,-26.1,.77,-.53],[-16.8,-6.75,.65,1.12]]){
      const body='#a8804d', stripe='#735744', phase=x*.44;
      b.fixture(x,0,z,heading,()=>b.motion(0,0,0,0,(a,t)=>{
        const q=t*.80+phase;
        a.position.set(Math.sin(q)*.44,.08*Math.abs(Math.sin(q*5)),Math.cos(q)*.65);
        a.rotation.y=Math.sin(q)*.55;
      },()=>{
        b.part('ball',body,0,.91,-.12,.57,.66,1.29,{rx:-.25});
        b.beam(body,[0,.86,-.52],[.08,1.01,-1.92],.40,'solid','cone');
        b.part('ball',stripe,0,1.03,-.43,.37,.32,.64);
        b.beam(body,[0,.95,.24],[0,1.48,.53],.28,'solid','peg');
        b.part('ball',body,0,1.49,.71,.45,.41,.69);
        b.part('ball','#d4ac75',0,1.40,.94,.37,.22,.51);
        for(const side of [-1,1]){
          b.part('ball','#343429',side*.194,1.53,.86,.091,.083,.097);
          b.beam(stripe,[side*.19,.97,.34],[side*.26,.77,.66],.098,'solid','peg');
          b.motion(side*.19,.79,-.11,0,(a,t)=>{a.rotation.x=side*.39*Math.sin(t*3.7+phase);},()=>{
            b.part('ball',body,0,-.24,0,.27,.62,.29,{rx:.20});
            b.beam(stripe,[0,-.40,-.09],[0,-.71,.11],.121,'solid','peg');
            b.part('ball','#be9b6e',0,-.74,.21,.21,.15,.39);
          });
        }
      },'rustle'),undefined,s);
    }
    birds(b,4,8.6,-29,'#a07d61',1);
    birds(b,-14,6.5,-20,'#957558',1.32);
    b.particles('pollen','#f2d999',0,.24,-13,42,5,25,46,441);
  }

  function rosecrown(b){
    ground(b,'#90a56d');
    hills(b,['#79977a','#919c82','#8795a1','#b0aa9b'],141,-50);
    ribbon(b,'#ddd0bc',[[0,13],[0,5],[-.2,-1],[-3.3,-6],[-2.8,-11],[0,-15],[0,-23]],4.1,'paver');
    ribbon(b,'#d5bfc2',[[-19,-7],[0,-7],[19,-7]],2.3,'paver',.023);
    for(const route of [[[-21,-15],[-13,-14],[-8,-12],[-5,-9]],[[5.6,-9],[9,-11],[16,-14],[22,-13]]])
      ribbon(b,'#ccbaa0',route,1.25,'paver',.019);
    for(const route of [[[-15,1],[-11,-.15],[-7,-1],[-2.1,-1.6]],[[15.6,1.9],[12,.55],[8,-.9],[2.3,-1.5]]])
      ribbon(b,'#c8adba',route,1.10,'paver',.019);
    const stone='#dec1c5', shell='#d0a9b5', cream='#f5daa7', blue='#656d9a';
    // Walls return into the garden; the west arcade and east orangery break up the courtyard.
    for(const side of [-1,1]){
      for(const [x,z,w,h,yaw] of [[side*18,-20.3,9,3.1,0],[side*22,-13.9,11,2.65,PI/2]]){
        brickWall(b,x,z,w,h,side<0?'#c493a5':'#bd94a3',yaw);
        b.fixture(x,0,z,yaw,()=>{
          for(let i=0;i<Math.floor(w/.83);i++)p(b,stone,-w*.44+i*.83,h+.29,0,.54,.51,.52,m('plaster'));
        });
      }
      for(let i=0;i<5;i++)tree(b,side*(14.8+i*2.17),-23.2-(i%3)*1.91,.85+.1*(i%3),'cypress',219+i);
    }
    b.fixture(-15.9,0,-16.3,.23,()=>{
      p(b,cream,0,.15,0,8,.3,3.66,m('stone'));
      for(let i=0;i<3;i++){
        const x=(i-1)*2.54;
        arch(b,x,.29,1.46,2.34,2.13,stone,.27);
        arch(b,x,.29,-1.46,2.34,2.13,stone,.27);
      }
      p(b,shell,0,3.91,0,8.05,.37,3.74,m('plaster'));
      roof(b,8.46,1.05,3.93,4.01,blue,'#515983');
      for(const x of [-2.15,0,2.15])decoy(b,'vessel',x,.3,.25);
    });
    b.fixture(15.9,0,-15.4,-.31,()=>{
      shop(b,0,0,5.8,3.8,1.95,'#d4aabb','#7684a6',{glow:true});
      for(const x of [-1.51,1.51])decoy(b,'planter',x,0,1.71);
    });
    for(const [x,z,yaw] of [[-16.4,-4.8,.36],[16.2,-5.3,-.4]]){
      b.fixture(x,0,z,yaw,()=>{
        museumBench(b,0,0,.16,2.5);
        arch(b,0,0,-.51,2.68,2.05,'#d1b18c',.18);
        for(const side of [-1,1])each(8,i=>{
          const a=i*.19;
          const X=side*(1.29-.58*Math.sin(a)),Y=.58+i*.34;
          b.part('canopy','#668459',X,Y,-.42,.53,.48,.55);
          b.part('ball',i%2?'#ca748d':'#df9d9a',X+side*.12,Y+.04,-.16,.23,.22,.21,{effect:'rustle'});
        });
      });
    }
    p(b,stone,0,3.64,-20.8,12.8,7.3,3.9,m('plaster'));
    p(b,'#ecd1cc',0,7.58,-22.7,8.2,3.04,3.8,m('plaster'));
    b.fixture(0,0,-22.7,0,()=>roof(b,8.7,2.45,4.2,9.02,'#7780b0','#585d8c'));
    for(const s of [-1,1]){
      p(b,shell,s*10,2.11,-21.2,7.2,4.2,1.9,m('brick'));
      p(b,cream,s*10,4.28,-20.18,7.5,.26,.54,m('stone'));
      for(let i=0;i<8;i++)p(b,stone,s*(6.92+i*.87),4.63,-20.32,.48,.64,.63,m('plaster'));
      for(const x of [s*3.25,s*5.6])window(b,x,4.15,-18.81,.78,1.39,'#a6838c',true,true);
    }
    for(const [x,z,r,h] of [[-12.1,-20.2,1.47,6.15],[12.1,-20.2,1.47,6.15],[-6.1,-19.2,1.34,8.55],[6.1,-19.2,1.34,8.55],[0,-23.8,1.15,11.15]]){
      disk(b,stone,x,h/2,z,2*r,h,2*r,m('plaster'));
      disk(b,shell,x,h-.22,z,2.2*r,.49,2.2*r,m('brick'));
      disk(b,cream,x,h+.14,z,2.37*r,.20,2.37*r,m('stone'));
      b.part('cone',blue,x,h+1.26,z,r*2.31,2.37,r*2.31,m('tile'));
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        p(b,'#a3a6cd',x+Math.sin(a)*r*.86,h+.60,z+Math.cos(a)*r*.86,.115,.77,.10,{ry:a,rx:-.36});
      }
      tube(b,cream,[x,h+2.43,z],[x,h+3.39,z],.085,'metal');
      b.motion(x,h+3.12,z,0,(a,t,age)=>{a.rotation.y=(.24+Math.max(0,1-age))*Math.sin(2.8*t+x);},()=>{
        b.part('flag','#bf557a',.40,.03,0,.85,.49,.036,{style:'cloth'});
      },'flutter');
      if(x)window(b,x,h*.56,z+r-.02,.51,.85,'#a88cab',true);
    }
    const gateZ=-18.72;
    p(b,'#745a76',0,1.54,gateZ,3.70,3.04,.22,m('timber'));
    b.part('ball','#826484',0,2.88,gateZ,3.71,3.06,.23,m('timber'));
    arch(b,0,0,gateZ+.12,3.72,2.36,cream,.47);
    for(let i=-4;i<=4;i++)p(b,i%2?'#a38394':'#98748c',i*.36,1.25,gateZ+.14,.035,2.48,.055,m('timber'));
    for(const s of [-1,1]){
      b.part('ring',cream,s*.28,1.17,gateZ+.22,.20,.22,.10,shades.metal);
      for(const z of [-15.9,-10.1,-4.0])flowerbank(b,s*(7+((z+16)%3)*.94),z,1.0,'#d47991');
    }
    for(const [x,z,w,d] of [[-10.9,-9.6,3.45,1.5],[10.3,-8.03,3.15,1.58],[-8.3,-3.05,3.36,1.63],[9.2,-3.1,2.8,1.48],
      [-14.6,-12.4,3.28,1.48],[14.0,-11.3,2.51,1.35],[-6.8,-13.6,2.71,1.1],[7.6,-13.4,2.7,1.2]]){
      p(b,'#c9a6a0',x,.13,z,w,.26,d,m('stone'));
      p(b,'#526b41',x,.257,z,w-.17,.045,d-.15);
      for(const row of [-1,1])each(7,i=>{
        const X=x+(i/6-.5)*(w-.55),Z=z+row*(d*.24),h=.34+(i%3)*.13;
        b.part('canopy',i%2?'#6b894f':'#577a4e',X,h+.08,Z,.58,.48,.53);
        b.part('ball',['#c85177','#e69390','#efc4a0'][i%3],X+.12,h+.31,Z,.23,.17,.21,{effect:'rustle'});
        b.part('ball','#f4baae',X-.15,h+.22,Z-.17,.15,.13,.14,{effect:'rustle'});
      });
    }
    for(const [x,z,yaw] of [[-9.3,-4.3,.15],[10.7,-4.4,-.2],[-7.4,-11.9,.31],[8.8,-10.6,-.26]]){
      b.fixture(x,0,z,yaw,()=>{
        for(const side of [-1,1]){
          p(b,cream,side*.56,.22,0,.20,.44,.32,m('stone'));
          p(b,cream,side*.56,.54,-.18,.23,.13,.56,m('stone'));
        }
        p(b,'#a48370',0,.466,0,1.45,.11,.47,shades.wood);
        p(b,'#aa8577',0,.71,-.179,1.39,.24,.081,shades.wood);
      });
    }
    for(const [x,z,s] of [[-16,-.6,1.35],[18.25,.2,1.55],[-13.35,-4.23,1.08],[13.6,-2.23,1.05],[-14.1,-16.8,1.45],[11.4,-14.2,1.30]]){
      disk(b,'#bd9e91',x,.21,z,.72*s,.42,.72*s,m('stone'));
      b.part('pot','#caad97',x,.47,z,.61*s,.44,.63*s,m('stone'));
      b.part('canopy','#5c7f52',x,.69+s*.45,z,.79*s,1.03*s,.76*s);
      b.part('canopy','#749555',x-.17,.65+s*.90,z-.058,.55*s,.64*s,.53*s);
    }
    window(b,0,6.01,gateZ,1.56,1.64,'#c7a0bd',true,true);
    p(b,cream,0,4.98,gateZ+.47,3.39,.18,1.13,m('stone'));
    for(let i=-5;i<=5;i++)tube(b,'#c69e76',[i*.29,5.05,gateZ+.96],[i*.29,5.59,gateZ+.96],.052,'metal');
    p(b,'#d1b68d',0,5.60,gateZ+.96,3.28,.085,.092,shades.metal);
    for(const side of [-1,1]){
      const x=side*4.52,z=-18.62;
      tube(b,cream,[x-.55,5.96,z],[x+.55,5.96,z],.075,'metal');
      b.motion(x,5.91,z+.08,0,(a,t,age)=>{a.rotation.x=.065*Math.sin(t*2.5+x)+.28*Math.max(0,1-age);},()=>{
        p(b,'#97547d',0,-.61,0,1.02,1.22,.057,m('cloth'));
        b.part('gable','#97547d',0,-1.39,0,1.02,.38,.057,{rz:PI,style:'cloth'});
        b.part('ring','#efc792',0,-.59,.048,.46,.46,.084,shades.metal);
        b.part('ball','#efc792',0,-.59,.05,.16,.16,.10);
      },'flutter');
    }
    disk(b,'#aa91a7',2.4,.21,-10.7,3.8,.42,3.8,m('stone'));
    disk(b,'#7eb5c1',2.4,.435,-10.7,3.43,.026,3.43,m('water'));
    disk(b,'#b6a1b5',2.4,.78,-10.7,.55,.81,.55,m('stone'));
    b.part('dish',cream,2.4,1.25,-10.7,1.22,.52,1.22,m('stone'));
    b.particles('bubble','#dcf1e9',2.4,1.39,-10.7,1.12,1.23,1.12,31,841);
    for(const [x,z] of [[-9.0,-15.4],[11.5,-15.13]]){
      disk(b,shell,x,.32,z,.94,.64,.94,m('stone'));
      b.part('dish',cream,x,.81,z,1.15,.62,1.15,m('stone'));
      b.part('ball','#6e8f89',x,.99,z,.74,.22,.75);
      b.particles('bubble','#d0e8dd',x,.99,z,.69,.51,.74,13,51+Math.floor(x));
    }
    for(const [x,z,t] of [[-12.7,-6.3,'lantern'],[-9.6,-5.8,'ballerina'],[-5.5,-2.03,'planter'],[6.83,-6.9,'planter'],[8.9,-14.7,'gauge'],[12.8,-9.15,'lantern'],[11.9,-5.7,'ballerina']]){
      decoy(b,t,x,0,z);
    }
    for(const [x,z] of [[-12,-7.9],[-5.8,-10.8],[8.2,-8.2],[13.8,-9.7]]){
      lamp(b,x,z,2.52,'#f2bd76');
      decoy(b,'ballerina',x+.81,0,z+.40);
    }
  }

  function expansion(name,district,brief,theme,build,cast,eye,pitch){
    const slots=cast.map(([, , clue, ...points])=>points.map(point=>[...point,clue]));
    const subjects=cast.map(([label,type],i)=>[`r${i}`,label,type,...slots[i][0]]);
    SCENES.levels.push(make({name,district,brief,eye,pitch,reward:12+SCENES.levels.length*2,...themes[theme]},
      subjects,build,slots.map(p=>p[1]),slots.map(p=>p.slice(2))));
  }

  // Existing districts pair their two hand-placed sockets with two delivery-yard sockets.
  function add(name,district,brief,theme,build,cast,pitch=-.17) {
    const subjects=cast.map(([name,type,a,_,color],i)=>[`r${i}`,name,type,...a,color]);
    const reward=12+SCENES.levels.length*2;
    SCENES.levels.push(make({name,district,brief,eye:[0,5.10,14],pitch,reward,...themes[theme]},subjects,build,cast.map(row=>row[3])));
  }
  add('Bramble Station','THE BRANCH LINE','Luggage is waiting on the platforms. A few pieces won’t be going anywhere by train.','dawn',bramble,[
    ['Caddy','crate',[-7.95,0,-5.82,'Search the luggage beside the left platform bench.'],[3.82,0,-6.10,'Look on the ground near the right end of the central path.']],
    ['Signal','gauge',[11.2,.20,-8.13,'Inspect the dials on the right platform.'],[-14.1,.20,-8.21,'Look for a wide lilac head at the far left of the platform.']],
    ['Porter','vessel',[5.56,.50,-8.06,'Check the cylinder sitting on the right bench.'],[-9.85,.50,-7.98,'Look for the canister on the left bench.'],'#80918a'],
    ['Glim','lantern',[-17.5,.20,-7.23,'One of the lanterns stands low at the left edge of the platform.'],[16.0,.20,-7.08,'Look down near the right-hand platform edge.']],
  ]);
  add('Copperglass Bazaar','THE AWNING LANES','Look between the fruit sellers and the shaded stalls. The props on the ground are worth a closer look.','sunset',bazaar,[
    ['Copper','planter',[-11.79,0,-6.25,'Look left of the middle row of fruit stalls.'],[10.26,0,-5.3,'Check the pots in front of the right stalls.'],'#b58265'],
    ['Bolt','crate',[1.12,0,-7.38,'Search the opening between the center stalls.'],[-19.03,0,-6.49,'Look beside the entrance at the far left.']],
    ['Woven','coil',[15.72,0,-6.0,'A spool is waiting between the right-hand awnings.'],[-4.44,0,-4.47,'Look in the open lane left of the center.']],
    ['Saffron','lantern',[-8.3,0,-6.85,'Check the low lantern in front of a striped awning.'],[18.72,0,-6.11,'Look at the lantern sitting in the far-right lane.']],
    ['Olive','spigot',[6.89,0,-6.43,'Look for a watering can in the right-hand lane.'],[-14.17,0,-5.72,'A can is waiting outside the left fruit stall.']],
  ]);
  add('Tidemill Lock','THE WORKING CANAL','Check both banks and the small loading piers. Look for movement among the ropes and floats.','dawn',lock,[
    ['Moor','coil',[-9.23,.22,-5.15,'Search the coils on the left loading pier.'],[9.32,.23,-5.78,'Search the coils on the right loading pier.']],
    ['Lead','buoy',[3.79,-.51,-7.3,'Find the float on the right half of the channel.'],[-4.03,-.51,-8.65,'Find the float on the left half of the channel.']],
    ['Latch','gauge',[-11.26,0,-9.81,'Look at the dial on the left bank before the bridge.'],[11.64,0,-10.5,'Check the instrument on the right bank before the bridge.']],
    ['Winch','crate',[10.48,.23,-6.72,'Check the cargo on the right loading pier.'],[-10.43,.22,-6.17,'Check the cargo on the left loading pier.']],
    ['Silt','cairn',[-15.25,0,-4.97,'Look among the rocks on the nearer left bank.'],[16.22,0,-4.75,'Look among the rocks on the nearer right bank.']],
  ]);
  add('Saltwind Observatory','THE MERIDIAN DISHES','The dishes have a view of the sky. The survey instruments have a view of you.','salt',observatory,[
    ['Meridian','gauge',[5.7,.02,-8.84,'Inspect the dial to the right of the chapel-shaped dome.'],[-6.27,.02,-8.95,'Look for the instrument just left of the dome path.']],
    ['Dustcap','vessel',[-2.17,0,-5.28,'Check the cylinder on the left edge of the foreground path.'],[11.61,0,-9.87,'Look beside the little telescope on the right.'],'#a39789'],
    ['Flake','cairn',[14.71,0,-6.34,'Search the stone piles below the right-hand dishes.'],[-13.42,0,-6.76,'Search the stone piles near the left dish.'],'#a98f80'],
    ['Crank','coil',[-8.2,0,-6.31,'Find the reel in front of the left dish.'],[8.68,0,-6.74,'Find the reel beside the path on the right.']],
  ]);
  add('Quiet Kiln','THE FIRING YARD','The kilns are warm. Look on the pottery benches and among the things waiting to be fired.','sunset',pottery,[
    ['Ochre','planter',[-13.67,.848,-7.92,'Check the pots on the leftmost pottery bench.'],[13.31,.849,-6.05,'Look along the large bench on the right.'],'#ba836e'],
    ['Bisque','vessel',[7.68,.849,-8.6,'Look for the cylinder among the right-center pottery.'],[-4.67,.849,-6,'Check the decorated cylinder on the left-center bench.'],'#a38b7e'],
    ['Brick','cairn',[-7.75,0,-7.97,'Look between the left kiln and the benches.'],[4.05,0,-8.55,'Check the stones in the gap between the right benches.'],'#9e776c'],
    ['Tongs','spigot',[12.88,0,-4.63,'Look for a can in front of the far-right pottery bench.'],[-12.2,0,-5.7,'A can is sitting in front of the far-left bench.']],
    ['Cinder','lantern',[2.47,0,-9.9,'The low light is between the two kilns.'],[-16.1,0,-7.36,'Find the lantern just beyond the left bench.']],
  ]);
  add('Rainwick Rooftops','THE WASHING LINES','The rain blurs the rooftops. Look beside the vents and below the washing lines.','rain',rooftop,[
    ['Gutter','spigot',[-4.14,1.46,-5.35,'Check the watering can left of the central vent.'],[7.05,1.46,-4.73,'Check below the washing line on the right.']],
    ['Damp','coil',[11.8,1.46,-6.22,'Find the reel between the right vents.'],[-15.0,1.46,-6.44,'Find the reel near the left wall.']],
    ['Wren','crate',[-8.11,1.46,-8.2,'Look near the corner of the first washing line.'],[17.6,1.46,-6.31,'A crate is tucked under the last washing line.']],
    ['Plink','lantern',[.77,1.46,-7.3,'Find the small lantern in front of the center vent.'],[-16.76,1.46,-8.1,'Scan beside the left parapet for a small lantern.']],
    ['Rim','vessel',[15.28,1.46,-6.57,'Look for a cylinder near the edge of the right roof.'],[-10.08,1.46,-6.17,'A cylinder is waiting on the left of the terrace.'],'#827b84'],
  ]);
  add('Wrenwood Crossing','THE FOOTBRIDGE','A little river separates the two banks. Look at the objects someone left for the walk home.','forest',woodland,[
    ['Loam','cairn',[-12.18,0,-5.26,'Search the scattered stones on the nearer left bank.'],[10.91,0,-5.47,'Search the low stones on the right bank.'],'#877e69'],
    ['Lintel','crate',[-5.45,0,-10.29,'Find the crate on the left approach to the bridge.'],[6.17,0,-10.19,'Find the crate on the right approach to the bridge.']],
    ['Twig','planter',[11.53,0,-8.11,'Check the planters to the right of the bridge.'],[-9.14,0,-7.3,'Check the planter beside the closest left mushrooms.'],'#9f856d'],
    ['Midge','lantern',[-2.90,0,-7.17,'A low lamp is just in front of the left approach.'],[3.10,0,-7.28,'A low lamp is just in front of the right approach.']],
  ]);
  add('Frostlight Depot','THE LAST TRAIN','The snow is coming in sideways. Look in front of the tracks and along the benches.','frost',snowdrifts,[
    ['Mitten','crate',[-12.85,.25,-5.18,'Look on the left side of the salted platform.'],[14.91,.25,-5.62,'Search the right end of the platform.'],'#ae826b'],
    ['Hoarfrost','vessel',[11.7,.715,-5.37,'Check the cylinder on the right bench.'],[-8.1,.715,-5.28,'Check the cylinder on the left bench.'],'#828b93'],
    ['Flue','lantern',[3.67,.25,-5.10,'Check the low lights to the right of the nearest sign.'],[-3.65,.25,-6.23,'Look on the ground in front of the left seat.']],
    ['Track','coil',[8.46,.25,-7.12,'A reel is sitting on the right, back from the platform edge.'],[-10.5,.25,-7.71,'Look left along the rear platform edge for the reel.']],
    ['Rime','gauge',[-15.65,.25,-6.55,'Find the little dial at the far left of the open platform.'],[16.7,.25,-6.79,'Find the dial beyond the last lamp on the right.']],
  ]);
  add('Firefly Conservatory','THE EVENING CIRCUIT','Search from the pools in front to the high shelves near the glass.','night',conservatory,[
    ['Lumen','lantern',[-12.35,0,-4.44,'Check just outside the left reflecting pool.'],[11.11,0,-4.34,'Check just outside the right reflecting pool.']],
    ['Viridian','planter',[-8.0,.795,-10.8,'Look on the bench behind the left reflecting pool.'],[7.92,.795,-10.81,'Look on the bench behind the right reflecting pool.'],'#899b78'],
    ['Specimen','vessel',[15.53,.795,-6.51,'Check the far-right specimen bench.'],[-15.65,.795,-6.56,'Check the far-left specimen bench.'],'#879691'],
    ['Reed','spigot',[2.26,0,-9.63,'Find the can by the inside edge of the right pool.'],[-2.39,0,-9.65,'Find the can by the inside edge of the left pool.']],
    ['Jade','cairn',[13.72,0,-8.67,'Search among the flowers to the right of the garden path.'],[-13.72,0,-8.83,'Search among the flowers to the left of the garden path.'],'#7d8e7e'],
    ['Chime','gauge',[-5.24,0,-13.63,'Find the dial between the left wing and the main glasshouse.'],[5.27,0,-13.58,'Find the dial between the right wing and the main glasshouse.']],
  ]);
  expansion('Pearlglass Reef','BENEATH THE TIDE','Look between coral heads, diving gear and the ribs of an old wreck. The smallest swimmers aren’t all fish.','reef',pearlglass,[
    ['Pearl','nautilus','Search the shells on the left half of the reef.',[-10.0,0,-9.5],[-7.5,0,-8.0],[-11.0,0,-13.4],[-6.9,0,-4.4]],
    ['Tidepool','buoy','Scan the diving floats on the right.',[9.5,0,-7.4],[13.0,0,-5.3],[10.7,0,-13.5],[6.8,0,-15.4]],
    ['Gaugefin','vessel','Look for salvage equipment near the wreck and the center channel.',[-4.6,0,-16.7],[-2.8,0,-10.2],[2.3,0,-13.8],[-3.3,0,-6.6]],
    ['Barnacle','cairn','Search the little rock piles on the near sand flats.',[-11.2,0,-2.3],[9.0,0,-2.1],[-3.9,0,-.8],[11.7,0,.15]],
  ],[0,5.2,14],-.15);
  expansion('Fernback Valley','THE AMBER DIG','Scan the dig and the fern banks while gentle giants browse behind the fossils. Watch for a little metal tail.','amber',fernback,[
    ['Ticktail','raptor','Look for a striped tail on the ledges near the dig.',[-9.2,0,-10.6],[-10.3,0,-14.2],[-6.3,0,-8.3],[-5.3,0,-15.2]],
    ['Amber','cairn','Check the amber stones on the right side of the valley.',[9.7,0,-9.8],[11.7,0,-6.2],[13.6,0,-11.6],[15.8,0,-8.0]],
    ['Fiddlehead','planter','Search the young ferns beside the lower trail.',[-8.6,0,-1.8],[9.6,0,-.6],[-2.5,0,-3.4],[5.1,0,-4.2]],
    ['Excavator','coil','Look for dig equipment along the far edge of the trail.',[-2.6,0,-11.8],[3.9,0,-14.3],[7.0,0,-15.8],[-.2,0,-17.5]],
  ],[0,5.5,14.6],-.14);
  expansion('Rosecrown Court','THE ROYAL GARDENS','Pick out the wind-up guests among the roses, fountain and castle gates. One dances in a petal skirt.','rose',rosecrown,[
    ['Pirouette','ballerina','Look for a dancing figure beside the rose beds.',[-8.1,0,-7.6],[-10.3,0,-12.1],[10.2,0,-11.4],[8.8,0,-5.2]],
    ['Posy','planter','Scan the planters around the path in front of the castle.',[-5.5,0,-3.1],[5.8,0,-3.4],[-5.1,0,-6.4],[6.1,0,-8.9]],
    ['Regalia','gauge','Check the decorations near the gate and fountain.',[-2.7,0,-14.7],[3.6,0,-15.0],[-1.0,0,-11.5],[5.4,0,-13.5]],
    ['Gilt','lantern','Check the low lights along the edges of the courtyard.',[-14,0,-6.2],[15.0,0,-6.1],[-11.8,0,-3.4],[12.4,0,-2.8]],
  ],[0,5.65,14.8],-.105);
})();
