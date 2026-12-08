const makeLookout = (canvas, onFailure) => {
  const T = THREE;
  const renderer = new T.WebGLRenderer({canvas, antialias:true, powerPreference:'low-power'});
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.52;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(62,1,.09,153);
  const fill = new T.HemisphereLight(0xffffff,0x62594d,1.83);
  const key = new T.DirectionalLight(0xffdec1,2.4);
  const rim = new T.DirectionalLight(0xe1efff,1.02);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.autoUpdate=false;
  key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-28,right:28,top:23,bottom:-23,near:1,far:90});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias=.045;
  key.target.position.set(0,0,-8);
  scene.add(key.target);
  key.position.set(-30,27,7);
  rim.position.set(20,12,-24);
  scene.add(fill,key,rim);
  const skyMat = new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,
    uniforms: {upper:{value:new T.Color()}, lower:{value:new T.Color()}, sun:{value:new T.Color()}, sunDir:{value:new T.Vector3()}, sunSize:{value:.057}},
    vertexShader:`varying vec3 vDir;
      void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 vDir;uniform vec3 upper,lower,sun,sunDir;uniform float sunSize;
      void main(){vec3 d=normalize(vDir);float a=max(0.,d.y);float angle=acos(clamp(dot(d,sunDir),-1.,1.));
        float halo=exp(-angle*8.)*.24;float disc=1.-smoothstep(sunSize*.92,sunSize,angle);
        gl_FragColor=vec4(mix(mix(lower,upper,smoothstep(0.,.70,a)),sun,min(1.,halo+disc)),1.);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new T.Mesh(new T.SphereGeometry(121,24,18),skyMat);
  sky.renderOrder=-10;
  scene.add(sky);

  function extrusion(points) {
    const shape = new T.Shape();
    points.forEach(([x,y],i)=>i ? shape.lineTo(x,y) : shape.moveTo(x,y));
    shape.closePath();
    return new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false}).translate(0,0,-.5);
  }
  // Profile rings control the silhouette; offsets bend the axis (chins, shoulders, leaves).
  function profile(rows,segments=18) {
    const mesh=new T.PlaneGeometry(1,1,segments,rows.length-1);
    const pos=mesh.attributes.position;
    for(let i=0;i<pos.count;i++){
      const a=(pos.getX(i)+.5)*2*Math.PI,[y,r,z=0]=rows[rows.length-1-Math.floor(i/(segments+1))];
      pos.setXYZ(i,Math.sin(a)*r,y,z+Math.cos(a)*r);
    }
    mesh.computeVertexNormals();
    return mesh;
  }
  const sail=new T.PlaneGeometry(1,1,8,7);
  const sailPos=sail.attributes.position;
  for(let i=0;i<sailPos.count;i++){
    const u=sailPos.getX(i)+.5,v=sailPos.getY(i)+.5;
    sailPos.setXYZ(i,u*(1-v*.97),v-.5,.21*Math.sin(Math.PI*u)*(1-v));
  }
  sail.computeVertexNormals();
  const section=[[-1,.50],[-.82,-.02],[-.46,-.39],[0,-.5],[.46,-.39],[.82,-.02],[1,.5],[.91,.5],[.73,0],[.38,-.30],[0,-.38],[-.38,-.30],[-.73,0],[-.91,.5],[-1,.5]];
  const hull=new T.PlaneGeometry(1,1,12,section.length-1),hp=hull.attributes.position;
  for(let i=0;i<hp.count;i++){
    const t=(i%13)/12,beam=Math.sin(Math.PI*t)**.68,[x,y]=section[Math.floor(i/13)];
    hp.setXYZ(i,x*beam*.5,y+.18*(1-beam),t-.5);
  }
  hull.computeVertexNormals();
  // A short bevel catches rim light on beams, furniture and masonry without a texture per object.
  const edged=extrusion([[-.478,-.5],[.478,-.5],[.5,-.478],[.5,.478],[.478,.5],[-.478,.5],[-.5,.478],[-.5,-.478]]);
  const crag=new T.IcosahedronGeometry(.5,1),cragPos=crag.attributes.position;
  for(let i=0;i<cragPos.count;i++){
    const x=cragPos.getX(i),y=cragPos.getY(i),z=cragPos.getZ(i),r=.94+.09*Math.sin(7*x+3*z)*Math.cos(8*y);
    cragPos.setXYZ(i,x*r+.07*y,y*r,z*r);
  }
  crag.computeVertexNormals();
  const crown=new T.IcosahedronGeometry(.5,2),lobes=crown.attributes.position;
  for(let i=0;i<lobes.count;i++){
    const x=lobes.getX(i),y=lobes.getY(i),z=lobes.getZ(i);
    const r=.96+.095*Math.sin(x*13+z*6)*Math.cos(y*11-z*7)+.055*Math.sin(z*18+y*5);
    lobes.setXYZ(i,x*r,y*r+.03*x,z*r);
  }
  crown.computeVertexNormals();
  const geo = {
    sail, dish:profile([[-.5,.06],[-.43,.16],[-.27,.30],[.04,.41],[.38,.5],[.47,.50],[.45,.47],[.11,.38],[-.18,.28],[-.34,.14],[-.39,0]],28),
    jaw:profile([[-.50,.06,.12],[-.43,.27,.12],[-.26,.41,.08],[.04,.48,.02],[.24,.49],[.40,.41],[.49,.18],[.50,0]]),
    jacket:profile([[-.50,.46],[-.45,.49],[-.13,.40],[.18,.44],[.33,.50],[.41,.46],[.48,.28],[.50,.18]]),
    pitcher:profile([[-.50,.05],[-.49,.31],[-.43,.34],[-.39,.29],[-.17,.46],[.04,.50],[.21,.42],[.34,.23],[.43,.24],[.46,.31],[.50,.32],[.50,.24],[.41,.19],[.19,.32],[.12,0]]),
    blade:profile([[-.5,0],[-.38,.27,.07],[-.12,.48,.18],[.12,.44,.27],[.34,.25,.35],[.5,0,.46]],8),
    box:edged, ball:new T.SphereGeometry(.5,20,14), pebble:crag,
    bud:new T.SphereGeometry(.5,10,7),
    sponge:profile([[-.50,0],[-.50,.25],[.24,.39],[.50,.50],[.49,.38],[-.17,.23],[-.17,0]],10),
    canopy:crown, peg:new T.CylinderGeometry(.5,.5,1,16),
    fruit:profile([[-.44,0],[-.5,.14],[-.43,.31],[-.22,.44],[.04,.50],[.27,.47],[.40,.36],[.43,.19],[.34,.07],[.34,.027],[.57,.021,.025],[.58,0,.025]],16),
    drum:profile([[-.5,.46],[-.475,.5],[-.435,.5],[-.41,.465],[-.30,.473],[.28,.473],[.41,.465],[.435,.5],[.475,.5],[.5,.46],[.5,0]],24),
    pot:profile([[-.5,0],[-.5,.32],[-.45,.35],[-.39,.34],[.32,.46],[.36,.50],[.47,.50],[.5,.47],[.5,.4],[.43,.40],[.33,.415],[-.36,.28],[-.36,0]],20),
    cone:new T.ConeGeometry(.5,1,16), ring:new T.TorusGeometry(.38,.12,10,24),
    sheet:new T.PlaneGeometry(), terrain:new T.PlaneGeometry(), gable:extrusion([[-.5,-.5],[.5,-.5],[0,.5]]),
    bevel:extrusion([[-.5,-.27],[-.38,-.5],[.38,-.5],[.5,-.27],[.5,.30],[.35,.5],[-.35,.5],[-.5,.30]]),
    hull,
    flag:extrusion([[-.48,-.47],[.48,-.47],[-.34,.5]]),
  };
  let signLabel=label=>label;
  function paintedSign(label,tex) {
    const board=tex?.image??document.createElement('canvas');board.width=512;board.height=96;
    const ctx=board.getContext('2d');
    ctx.fillStyle='#274c51';ctx.fillRect(0,0,512,96);
    ctx.strokeStyle='#dcbd85';ctx.lineWidth=3;ctx.strokeRect(7,7,498,82);
    ctx.fillStyle='#fff2c8';ctx.font='bold 52px Georgia, serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(signLabel(label),256,50,465);
    tex??=new T.CanvasTexture(board);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
    return tex;
  }
  const terrainUV=geo.terrain.getAttribute('uv');
  for(let i=0;i<terrainUV.count;i++) terrainUV.setXY(i,terrainUV.getX(i)*42,terrainUV.getY(i)*37);
  const atlas=style=>SURFACES[style==='cobbles'?'turf':style];
  const materials=new Map();
  function translateSigns(translate) {
    signLabel=translate;
    for(const [style,mat] of materials) if(style.startsWith('sign:')) paintedSign(style.slice(5),mat.map);
    render();
  }
  const hsl={};
  function vivid(out,hex,lift=0) {
    out.set(hex).getHSL(hsl,T.SRGBColorSpace);
    return out.setHSL(hsl.h,Math.min(1,hsl.s*1.39),hsl.l+lift*(1-hsl.l),T.SRGBColorSpace);
  }
  function texture(style) {
    const tex=document.createElement('canvas'), tile=atlas(style);
    const size=tile?256:128;
    tex.width=tex.height=size;
    const ctx=tex.getContext('2d');
    if (style==='glare') {
      const gr=ctx.createRadialGradient(64,64,0,64,64,63);
      gr.addColorStop(0,'rgba(255,203,107,.31)');
      gr.addColorStop(.46,'rgba(255,176,95,.12)');
      gr.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=gr;ctx.fillRect(0,0,size,size);
    } else if (tile) {
      ctx.fillStyle='#dddddd';ctx.fillRect(0,0,size,size);
    } else {
      const img=ctx.createImageData(128,128);
      let seed=977;
      const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      for (let y=0;y<128;y++) for (let x=0;x<128;x++) {
        const i=(y*128+x)*4;
        const grain=style==='timber' ? 218+15*Math.sin(y*.71+Math.sin(x*.053)*1.8)+10*Math.sin(y*2.68+x*.052) :
          style==='grass' ? 211+9*Math.sin(x*.25)*Math.cos(y*.29)+7*Math.sin(x*.74+y*.51) :
          222+12*Math.sin(y*.393+1.55*Math.sin(x*.0982))+8*Math.sin(y*.0982+x*.0982);
        img.data[i]=img.data[i+1]=img.data[i+2]=grain+(rand()-.5)*17;
        img.data[i+3]=255;
      }
      ctx.putImageData(img,0,0);
      if(style==='grass') for(let i=0;i<910;i++){
        ctx.fillStyle=i%3?'#d4d5c05c':'#747a594f';
        ctx.fillRect(rand()*128,rand()*128,.6+rand()*1.0,1.0+rand()*2.3);
      }
    }
    const map=new T.CanvasTexture(tex);
    map.colorSpace=T.SRGBColorSpace;
    map.wrapS=map.wrapT=T.RepeatWrapping;
    if (style==='water') map.repeat.set(13,9);
    if (tile) {
      const image=new Image();
      image.onload=()=>{ctx.globalAlpha=.78;ctx.drawImage(image,0,0,size,size);map.needsUpdate=true;render();};
      image.src=tile;
    }
    map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    return map;
  }
  function material(style) {
    if (!materials.has(style)) {
      const sign=style.startsWith('sign:');
      const glazing=style==='glass'||style==='frosted';
      const map=sign?paintedSign(style.slice(5)):atlas(style)||['grass','timber','water','glare'].includes(style)?texture(style):null;
      const mat=style==='lamp'||style==='glare' ?
        new T.MeshBasicMaterial({map,transparent:style!=='lamp',depthWrite:style==='lamp',toneMapped:style==='lamp'}) :
        new T.MeshStandardMaterial({map,roughness:style==='metal'?.43:style==='water'?.27:style==='cloth'?.98:.82,
          bumpMap:sign?null:map,bumpScale:style==='water'?.24:style==='paver'||style==='cobbles'?.095:style==='grass'?.045:.053,
          metalness:style==='metal'?.22:style==='water'?.17:0,
          transparent:glazing,opacity:style==='frosted'?.88:style==='glass'?.17:1,depthWrite:!glazing,...(glazing||style==='cloth'?{side:T.DoubleSide}:{})});
      materials.set(style,mat);
    }
    return materials.get(style);
  }

  function stageBuilder() {
    const root=new T.Group(), solid=[], robots=new Map(), custom=[], motions=[];
    let batches=new Map();
    const transform=new T.Matrix4(), obj=new T.Object3D(), current=new T.Matrix4();
    const up=new T.Vector3(0,1,0), dir=new T.Vector3();
    let parent=root, fragmentGroup=null, reaction=null, robotId=null;
    function part(shape,color,x,y,z,w,h,d,opts={}) {
      const geom=opts.effect==='fruit'&&shape==='ball'?geo.fruit:typeof shape==='string'?geo[shape]:shape;
      const style=opts.style??'solid';
      obj.position.set(x,y,z);obj.scale.set(w,h,d);
      if (opts.to) obj.quaternion.setFromUnitVectors(up,opts.to);
      else obj.rotation.set(opts.rx??0,opts.ry??0,opts.rz??0);
      obj.updateMatrix();
      current.multiplyMatrices(transform,obj.matrix);
      const collides=opts.solid!==false && style!=='glare';
      const effect=opts.effect,breakable=opts.breakable===true||effect==='fruit';
      const batchKey=`${geom.id}/${style}/${collides}/${breakable}/${!!fragmentGroup}/${effect??''}`;
      if (!batches.has(batchKey)) batches.set(batchKey,{geom,style,collides,breakable,effect,parts:[]});
      batches.get(batchKey).parts.push({matrix:current.clone(),color,group:fragmentGroup});
    }
    function fixture(x,y,z,yaw,build,id,scale=1) {
      const previous=transform.clone(), outer=fragmentGroup, fixed=batches;
      const local=new T.Matrix4().makeRotationY(yaw);
      if(scale!==1)local.scale(obj.scale.setScalar(scale));
      transform.multiply(local.setPosition(x,y,z));
      if(id===null) fragmentGroup={parts:[]};
      if(id){
        const outerParent=parent, robot=new T.Group();
        parent.add(robot);robots.set(id,robot);
        parent=robot;robotId=id;batches=new Map();
        build();
        batchInto(robot,batches,{robot:id});
        parent=outerParent;robotId=null;batches=fixed;
      }else build();
      fragmentGroup=outer;transform.copy(previous);
    }
    function motion(x,y,z,yaw,step,build,kind) {
      const prev=transform.clone(), fixed=batches, pivot=new T.Group(), actor=new T.Group();
      const outer=parent, outerReaction=reaction, outerGroup=fragmentGroup;
      pivot.matrixAutoUpdate=false;
      pivot.matrix.multiplyMatrices(prev,new T.Matrix4().makeRotationY(yaw).setPosition(x,y,z));
      pivot.add(actor);parent.add(pivot);
      parent=actor;
      const tag=kind?{kind,actor,at:-Infinity,down:null}:null;
      const robot=robots.get(robotId);
      if(robot===outer) robot.userData.locomotion=actor;
      const tick=t=>{
        if(robot?.userData.wreck) return;
        if(tag?.down) fallVisitor(tag,t);
        else step(actor,t,t-(tag?.at??-Infinity));
      };
      if(tag){tag.tick=tick;reaction=tag;}
      fragmentGroup=null;
      motions.push(tick);
      batches=new Map();transform.identity();build();
      batchInto(actor,batches,robotId?{robot:robotId}:reaction?{reaction}:undefined);
      parent=outer;reaction=outerReaction;fragmentGroup=outerGroup;
      batches=fixed;transform.copy(prev);
    }
    function particles(kind,color,x,y,z,width,height,depth,count,seed) {
      const velocity={snow:.12,rain:1.44,pollen:.055,firefly:.075,steam:.21,bubble:.19}[kind];
      const falling=kind==='rain'||kind==='snow', isRain=kind==='rain', puff=kind==='steam';
      const mesh=new T.InstancedMesh(geo.ball,material(puff?'solid':'lamp'),count);
      mesh.frustumCulled=false;
      const phase=Array.from({length:count},()=>{
        const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
        return [rand(),rand(),rand(),.55+rand()*.7,rand()*6.28];
      });
      const col=new T.Color(color), dummy=new T.Object3D();
      for(let i=0;i<count;i++) mesh.setColorAt(i,col);
      root.add(mesh);
      motions.push(t=>{
        for(let i=0;i<count;i++){
          const [u,v,w,s,a]=phase[i], raw=(v+t*velocity*s)%1, f=falling?1-raw:raw;
          const size=(puff?(Math.sin(f*Math.PI)*.48+.08):isRain?.025:kind==='snow'?.065:.075)*s;
          dummy.position.set(x+(u-.5)*width+Math.sin(t*.75+a)*(isRain?.12:.37),y+f*height,z+(w-.5)*depth);
          dummy.scale.set(size,isRain?size*9:size,size);
          dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate=true;
      });
    }
    function beam(color,a,b,t,style,shape='box') {
      dir.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
      const len=dir.length();
      part(shape,color,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,t,len,t,{to:dir.divideScalar(len),style});
    }
    function ribbon(color,points,width,style) {
      const positions=[];
      let prev;
      for(let i=0;i<points.length;i++) {
        const [x,y,z]=points[i], a=points[Math.max(0,i-1)], b=points[Math.min(points.length-1,i+1)];
        const dx=b[0]-a[0],dz=b[2]-a[2],half=width*.5/Math.hypot(dx,dz);
        const left=[x-dz*half,y,z+dx*half], right=[x+dz*half,y,z-dx*half];
        if (prev) positions.push(...prev[0],...left,...prev[1],...prev[1],...left,...right);
        prev=[left,right];
      }
      const geom=new T.BufferGeometry();
      geom.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geom.computeVertexNormals();
      if (style) {
        const uv=new Float32Array(positions.length/3*2);
        for (let i=0,j=0;i<positions.length;i+=3) {
          uv[j++]=positions[i]*.61;
          uv[j++]=positions[i+2]*.61;
        }
        geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      }
      custom.push(geom);
      part(geom,color,0,0,0,1,1,1,{style});
    }
    function batchInto(parent,data,kind={}) {
      const shade=new T.Color();
      for (const {geom,style,collides,breakable,effect,parts} of data.values()) {
        const mesh=new T.InstancedMesh(geom,material(style),parts.length);
        mesh.userData={...kind,style,breakable,effect,foliage:geom===geo.blade||geom===geo.canopy};
        for (let i=0;i<parts.length;i++) {
          const {matrix,color,group}=parts[i];
          mesh.setMatrixAt(i,matrix);
          mesh.setColorAt(i,vivid(shade,color));
          // A breakable load has its own lifetime, even when modeled inside the carrier fixture.
          const owner=parent===root&&breakable&&(!group||effect==='fruit')?{parts:[],carrier:group}:group;
          if(owner){
            (mesh.userData.groups??=[])[i]=owner;
            owner.parts.push([mesh,i]);
          }
        }
        mesh.receiveShadow=!['glass','glare','frosted'].includes(style);
        mesh.castShadow=mesh.receiveShadow&&collides&&geom!==geo.terrain&&geom!==geo.sheet;
        mesh.computeBoundingSphere();
        if (style==='glare') mesh.renderOrder=2;
        parent.add(mesh);
        if (collides) solid.push(mesh);
      }
    }
    function finish() {
      batchInto(root,batches);
      for(const tick of motions) tick(0);
      return {root,solid,robots,motions,water:batches.size>0&&[...batches.values()].some(entry=>entry.style==='water'),dispose(){
        root.traverse(node=>{
          if (node.isInstancedMesh) node.dispose();
        });
        for (const geom of custom) geom.dispose();
      }};
    }
    function joint(x,y,z,kind,amount,build){
      motion(x,y,z,0,(actor,t,age)=>{
        const kick=age<1.2&&!reduced.matches?Math.cos(age*13)*(1-age/1.2)**2:0;
        if(kind==='slide')actor.position.x=amount*kick;
        else if(kind==='bounce')actor.scale.y=1-amount*Math.abs(kick);
        else if(kind==='flutter')actor.rotation.x=amount*kick;
        else actor.rotation.z=amount*kick;
      },()=>fixture(-x,-y,-z,0,build),kind);
    }
    return {part,fixture,beam,ribbon,motion,joint,particles,finish};
  }

  // One reusable debris batch for loose props and breakaway panes.
  const debrisSize=12, debris=new T.InstancedMesh(geo.flag,material('metal'),debrisSize);
  debris.frustumCulled=false;debris.visible=false;
  scene.add(debris);
  const impact=new T.Vector3(), piece=new T.Object3D(), debrisColor=new T.Color();
  const collapsed=new T.Matrix4().makeScale(0,0,0);
  let flight=null;
  function fragments(age) {
    if(age>.64){flight=null;debris.visible=false;return;}
    for(let i=0;i<debrisSize;i++){
      const theta=i*2.39996, drift=.32+((i*13)%11)*.077;
      const y=age*(.85+(i%5)*.42)-age*age*3.5;
      piece.position.set(impact.x+Math.cos(theta)*age*drift,impact.y+y,impact.z+Math.sin(theta)*age*drift);
      piece.rotation.set(theta+age*5,i+age*3,2*theta+age*4);
      const s=(.046+(i%4)*.022)*(1-age/.76);
      piece.scale.set(s*(i%2?1.4:1),s*(i%3?1:1.3),s*.24);
      piece.updateMatrix();debris.setMatrixAt(i,piece.matrix);
    }
    debris.instanceMatrix.needsUpdate=true;
  }
  function impactAt(hit,color) {
    impact.copy(hit.point);
    for(let i=0;i<debrisSize;i++) debris.setColorAt(i,debrisColor.copy(color).multiplyScalar(.71+i*.034));
    debris.instanceColor.needsUpdate=true;
    debris.visible=true;
    flight=reduced.matches?null:clock;
    fragments(reduced.matches?.21:.025);
  }
  let bloodFX=null, bloodAt=null;
  const downed=[];
  function fallVisitor(tag,t){
    const {actor,at,down:{x,y,z,yaw,stain}}=tag;
    const age=reduced.matches?1.2:Math.max(0,t-at);
    const drop=Math.min(age/.52,1)**1.8;
    actor.position.set(x-.35*Math.sin(yaw)*drop,y+(.22-y)*drop,z-.35*Math.cos(yaw)*drop);
    actor.rotation.set(-1.57*drop,yaw,.10*drop,'YXZ');
    const wet=.16+.84*Math.min(age/1.2,1);
    stain.scale.set(.94*wet,.024,.72*wet);
  }
  function bloodSpray(age){
    const {drops,origin,out}=bloodFX;
    if(age>=.76){bloodAt=null;drops.visible=false;return;}
    for(let i=0;i<drops.count;i++){
      const a=i*2.39996,spread=.65+(i%9)*.22,s=(.039+(i%5)*.021)*(1-age/.81);
      const rise=age*(.94+(i%7)*.19)-age*age*4.8;
      piece.position.set(origin.x+age*(out.x*1.35+Math.cos(a)*spread),origin.y+rise,origin.z+age*(out.z*1.35+Math.sin(a)*spread));
      piece.rotation.set(0,a,a+age*3);
      piece.scale.set(s*.71,s*1.70,s*.71);
      piece.updateMatrix();drops.setMatrixAt(i,piece.matrix);
    }
    drops.instanceMatrix.needsUpdate=true;
  }
  function hitVisitor(hit,tag){
    if(!bloodFX){
      const wet=new T.MeshStandardMaterial({color:0x961e2a,roughness:.52});
      const dark=new T.MeshStandardMaterial({color:0x621721,roughness:.70});
      const drops=new T.InstancedMesh(geo.ball,wet,21);
      drops.frustumCulled=false;drops.visible=false;scene.add(drops);
      bloodFX={wet,dark,drops,origin:new T.Vector3(),out:new T.Vector3()};
    }
    const {actor}=tag, {wet,dark,drops,origin,out}=bloodFX;
    const {x,y,z}=actor.position, yaw=actor.rotation.y;
    const mark=new T.Mesh(geo.pebble,wet);
    mark.position.copy(hit.point).addScaledVector(ray.ray.direction,-.024);
    hit.object.worldToLocal(mark.position);
    mark.scale.set(.205,.17,.073);
    hit.object.add(mark);mark.lookAt(camera.position);
    const stain=new T.Mesh(geo.pebble,dark);
    stain.position.set(x-.78*Math.sin(yaw),.043,z-.78*Math.cos(yaw));
    stain.rotation.y=yaw+.61;
    actor.parent.add(stain);
    tag.down={x,y,z,yaw,mark,stain};
    downed.push(tag);
    if(!reduced.matches){
      origin.copy(hit.point);out.copy(ray.ray.direction).negate();
      bloodAt=clock;drops.visible=true;bloodSpray(.025);
    }
    renderer.shadowMap.needsUpdate=true;
  }
  function clearBlood(){
    bloodAt=null;
    if(bloodFX) bloodFX.drops.visible=false;
  }
  function clearGraphicEffects(){
    clearBlood();
    for(const tag of downed){
      tag.down.mark.removeFromParent();
      tag.down.stain.removeFromParent();
      tag.down=null;tag.at=-Infinity;tag.tick(clock);
    }
    downed.length=0;
    renderer.shadowMap.needsUpdate=true;
    render();
  }
  function erase(mesh,index) {
    (mesh.userData.removed??=new Set()).add(index);
    mesh.setMatrixAt(index,collapsed);mesh.instanceMatrix.needsUpdate=true;
    if(mesh.castShadow)renderer.shadowMap.needsUpdate=true;
  }
  const wreckPaint=new T.Color('#687078'), wreckTint=new T.Color(), robotSparks=new T.Color('#ffc68a');
  function wreckRobot(robot){
    if(robot.userData.wreck) return;
    robot.userData.wreck=true;
    const mover=robot.userData.locomotion;
    if(mover) mover.position.y=0; // Lose the hop or hover height without moving the wreck sideways.
    robot.traverse(mesh=>{
      if(!mesh.isInstancedMesh) return;
      for(let i=0;i<mesh.count;i++){
        mesh.getColorAt(i,wreckTint);
        mesh.setColorAt(i,wreckTint.lerp(wreckPaint,.62).multiplyScalar(.60));
      }
      mesh.instanceColor.needsUpdate=true;
    });
    renderer.shadowMap.needsUpdate=true;
  }
  // The origin is the nose: the visible tip meets the point selected by the shot.
  const bullet=profile([[-.39,0],[-.39,.056],[-.383,.063],[-.35,.063],[-.345,.058],[-.332,.058],[-.327,.063],[-.158,.063],[-.116,.058],[-.074,.046],[-.038,.031],[-.012,.014],[0,0]],24);
  bullet.rotateX(-Math.PI/2);
  const tracer=new T.Mesh(bullet,new T.MeshStandardMaterial({color:0xce864d,metalness:.32,roughness:.34}));
  const chaseFocus=new T.Vector3(),burst=new T.Group();
  const flare=new T.Mesh(geo.ring,new T.MeshBasicMaterial({color:0xffe48c,transparent:true,depthWrite:false}));
  const puffs=new T.InstancedMesh(geo.canopy,new T.MeshBasicMaterial(),9);
  const sparks=new T.InstancedMesh(geo.peg,new T.MeshBasicMaterial(),28);
  puffs.frustumCulled=sparks.frustumCulled=false;
  burst.add(flare,puffs,sparks);
  tracer.visible=burst.visible=false;scene.add(tracer,burst);
  const flightSeconds=3.4,burstSeconds=1.15;
  function robotBurst(t){
    const fade=1-t,spread=1-fade**3;
    flare.scale.setScalar(.18+1.8*spread);
    flare.material.opacity=fade**2;
    for(let i=0;i<puffs.count;i++){
      const a=i*2.39996,r=i===0?0:spread*(.25+i%3*.10);
      piece.position.set(r*Math.cos(a),r*Math.sin(a)+.31*t*t,.04+.09*Math.cos(i));
      piece.rotation.set(i,.6*t+i,a);
      piece.scale.setScalar((i===0?.72:.46)*(1+.8*spread)*fade);
      piece.updateMatrix();puffs.setMatrixAt(i,piece.matrix);
      puffs.setColorAt(i,debrisColor.setHSL(.12-.095*spread,.9,.82-.57*spread+(i%3)*.035));
    }
    for(let i=0;i<sparks.count;i++){
      const a=i*2.39996,r=spread*(.52+(i%7)*.095);
      piece.position.set(r*Math.cos(a),r*Math.sin(a)-.48*t*t,.08+.19*spread*Math.sin(i));
      piece.rotation.set(0,0,a-Math.PI/2-.4*t*Math.cos(a));
      piece.scale.set(.034*fade,(.11+.17*spread)*fade,.034*fade);
      piece.updateMatrix();sparks.setMatrixAt(i,piece.matrix);
    }
    puffs.instanceColor.needsUpdate=puffs.instanceMatrix.needsUpdate=sparks.instanceMatrix.needsUpdate=true;
  }
  for(let i=0;i<sparks.count;i++)sparks.setColorAt(i,debrisColor.setHex(i%3?0xffda68:0xff8d43));
  let chase=null;
  function endChase(){
    if(!chase)return;
    const {target,finish}=chase;chase=null;
    wreckRobot(target);
    tracer.visible=burst.visible=false;
    camera.position.fromArray(level.eye);orient();finish();
  }
  function trackShot(now){
    const {start,end,right,target,began,length}=chase;
    const age=Math.max(0,(now-began)/1000),travel=Math.min(1,age/flightSeconds);
    const u=1-(1-travel)**1.6;
    tracer.position.lerpVectors(start,end,u);
    const follow=(w<h?1.5:1.15)+.95*u**4,reveal=Math.min(1,u*length/follow);
    tracer.scale.setScalar(reveal);
    const trail=Math.max(0,u-follow/length);
    camera.position.lerpVectors(start,end,trail).addScaledVector(right,.76*reveal);
    camera.position.y+=.13*reveal;
    // Frame the flank and the target together, even on a narrow portrait screen.
    chaseFocus.lerpVectors(start,end,Math.min(1,u+.72/length));
    camera.lookAt(chaseFocus);
    if(age>=flightSeconds){
      if(!burst.visible){
        wreckRobot(target);
        tracer.visible=false;burst.visible=true;
        burst.position.copy(end);burst.quaternion.copy(camera.quaternion);chase.onBurst();
      }
      robotBurst(Math.min(1,(age-flightSeconds)/burstSeconds));
      if(age>=flightSeconds+burstSeconds)endChase();
    }
  }
  let chunk,level,w=1,h=1,yaw=0,pitch=0,frame=0,contextLost=false,dirty=false,last=0,clock=0;
  let lastShadow=-Infinity;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const alive=()=>!document.hidden&&!reduced.matches&&(chunk?.motions.length||chunk?.water||chunk?.gravity?.moving);
  function schedule() {
    if (!frame && !contextLost) frame=requestAnimationFrame(draw);
  }
  function render() {dirty=true;schedule();}
  function draw(now) {
    frame=0;
    const active=alive(), elapsed=last?now-last:0;
    if (dirty || (active && elapsed>=1000/(w<720?24:30)-2)) {
      if(chase)trackShot(now);
      else if(active) {
        clock+=Math.min(elapsed,.075*1000)/1000;
        for(const move of chunk.motions) move(clock);
        animateParts();
        chunk.gravity?.step(Math.min(elapsed,75)/1000);
        if(flight!==null) fragments(clock-flight);
        if(bloodAt!==null) bloodSpray(clock-bloodAt);
        if(chunk.water) materials.get('water').bumpMap.offset.set(clock*.031%1,clock*.054%1);
      }
      dirty=false;last=now;
      if(active&&!chase&&now-lastShadow>=110)renderer.shadowMap.needsUpdate=true;
      if(renderer.shadowMap.needsUpdate)lastShadow=now;
      renderer.render(scene,camera);
    }
    if(active) schedule();
  }
  function wake() {
    if(chase&&(document.hidden||reduced.matches))endChase();
    if(reduced.matches){
      chunk?.gravity?.step(5);clearBlood();
      for(const tag of downed) tag.tick(clock);
    }
    renderer.shadowMap.needsUpdate=true;last=0;render();
  }
  document.addEventListener('visibilitychange',wake);
  reduced.addEventListener('change',wake);
  function orient() {
    camera.rotation.set(pitch,yaw,0,'YXZ');camera.updateMatrixWorld();render();
  }
  function place(next,found) {
    if (chunk) {scene.remove(chunk.root);chunk.dispose();}
    flight=null;debris.visible=false;
    clearBlood();downed.length=0;
    level=next;
    camera.position.fromArray(level.eye);sky.position.copy(camera.position);
    yaw=level.yaw??0;pitch=level.pitch;
    activeParts.length=0;
    vivid(skyMat.uniforms.upper.value,level.sky[0],.22);
    vivid(skyMat.uniforms.lower.value,level.sky[1],.21);
    skyMat.uniforms.sun.value.set(level.sun[0]);skyMat.uniforms.sunDir.value.fromArray(level.sun[1]).normalize();
    skyMat.uniforms.sunSize.value=level.sun[2];
    scene.fog=new T.FogExp2(level.haze,level.density*.73);
    vivid(scene.fog.color,level.haze,.19);
    vivid(fill.color,level.light[0],.36);vivid(fill.groundColor,level.light[1],.53);
    key.color.set(level.light[2]);key.intensity=level.light[3]*1.18;
    const builder=stageBuilder();
    renderer.shadowMap.needsUpdate=true;
    level.build(builder,level.robots);
    chunk=builder.finish();
    clock=0;last=0;
    if(chunk.water) materials.get('water').bumpMap.offset.set(0,0);
    for (const id of found) wreckRobot(chunk.robots.get(id));
    scene.add(chunk.root);chunk.root.updateMatrixWorld(true);
    orient();
  }
  function resize(width,height) {
    w=width;h=height;
    camera.aspect=w/h;
    camera.fov=camera.aspect<.8?79:62;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.55,Math.sqrt(1240000/(w*h))));
    renderer.setSize(w,h,false);render();
  }
  const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
  function pan(dx,dy) {
    const radiansPerPixel=2*Math.tan(camera.fov*Math.PI/360)/(h*camera.zoom);
    yaw=clamp(yaw+dx*radiansPerPixel,-1.35,1.35);
    pitch=clamp(pitch+dy*radiansPerPixel,-.81,.64);
    orient();
  }
  function magnify(amount) {camera.zoom=amount;camera.updateProjectionMatrix();render();}
  const ray=new T.Raycaster(), ndc=new T.Vector2(), hits=[];
  const hitColor=new T.Color();
  function nearestImpact() {
    ray.setFromCamera(ndc,camera);
    hits.length=0;
    ray.intersectObjects(chunk.solid,false,hits);
    for (const hit of hits) {
      const {object,instanceId}=hit, data=object.userData;
      if (data.robot&&chunk.robots.get(data.robot).userData.wreck || data.reaction?.down || data.removed?.has(instanceId)) continue;
      return hit;
    }
  }
  // Only struck instances move. Keep pennants, fruit and window details in their normal batches.
  const activeParts=[],pose=new T.Object3D();
  function animateParts(){
    for(let i=activeParts.length-1;i>=0;i--){
      const a=activeParts[i],age=clock-a.start;
      if(a.mesh.userData.removed?.has(a.index)){activeParts.splice(i,1);continue;}
      if(age>=1.2){a.mesh.setMatrixAt(a.index,a.rest);activeParts.splice(i,1);}
      else{
        const pulse=Math.cos(age*15)*Math.pow(1-age/1.2,2);
        a.rest.decompose(pose.position,pose.quaternion,pose.scale);
        if(a.effect==='bounce')pose.position.y+=pose.scale.y*.8*Math.abs(pulse);
        else if(a.effect==='slide'||a.effect==='swim')pose.position.x+=pose.scale.x*.53*pulse;
        else{
          pose.rotateZ((a.effect==='flutter'?.96:.54)*pulse);
          if(a.effect==='chime')pose.position.x+=pose.scale.x*.23*pulse;
        }
        pose.updateMatrix();a.mesh.setMatrixAt(a.index,pose.matrix);
      }
      a.mesh.instanceMatrix.needsUpdate=true;
    }
  }
  const materialSound={timber:'wood',metal:'metal',cloth:'rustle',water:'water',grass:'earth',snow:'earth',brick:'stone',plaster:'stone',paver:'stone',cobbles:'stone'};
  function loseSupport(owner){
    const gravity=chunk.gravity??=makePropGravity(T,chunk.root,chunk.solid,chunk.robots,(mesh,i,dy)=>{
      const a=activeParts.find(a=>a.mesh===mesh&&a.index===i);if(a)a.rest.elements[13]+=dy;
    });
    gravity.remove(owner.body);
    if(reduced.matches)gravity.step(5);
  }
  function shoot(onFinalImpact,onBurst,graphicMode=false){
    const hit=nearestImpact();
    if(!hit)return {kind:'miss'};
    const {object,instanceId}=hit, {robot,reaction,style,breakable,groups,effect}=object.userData;
    if(robot){
      const target=chunk.robots.get(robot);
      if(onFinalImpact&&!reduced.matches){
        const start=camera.position.clone(),end=hit.point.clone();
        const right=new T.Vector3(1,0,0).applyQuaternion(camera.quaternion);
        tracer.visible=true;tracer.quaternion.copy(camera.quaternion);
        chase={start,end,right,target,length:start.distanceTo(end),began:performance.now(),finish:onFinalImpact,onBurst};
      }else{
        wreckRobot(target);
        if(!reduced.matches) impactAt(hit,robotSparks);
      }
      render();return {kind:'robot',id:robot,tracking:!!chase};
    }
    if(reaction){
      reaction.at=clock;
      const knockOut=graphicMode&&reaction.kind==='visitor';
      if(knockOut) hitVisitor(hit,reaction);
      reaction.tick(clock);chunk.root.updateMatrixWorld(true);render();
      return {kind:knockOut?'visitor-down':reaction.kind};
    }
    const group=groups?.[instanceId];
    if(effect==='resonate')return {kind:'chime'}; // Bolted hardware rings without leaving its mounting.
    if(effect&&effect!=='fruit'){
      let a=activeParts.find(a=>a.mesh===object&&a.index===instanceId);
      if(!a){const rest=new T.Matrix4();object.getMatrixAt(instanceId,rest);activeParts.push(a={mesh:object,index:instanceId,rest,effect});}
      a.start=clock;animateParts();render();return {kind:effect};
    }
    if(!group&&!breakable)return {kind:'protected',sound:materialSound[style]??'protected'};
    if(group){loseSupport(group);for(const [mesh,index] of group.parts)erase(mesh,index);}
    else erase(object,instanceId);
    const glass=style==='glass'||style==='frosted';
    object.getColorAt(instanceId,hitColor);
    impactAt(hit,glass?hitColor.set('#b4e3e0'):hitColor);
    render();
    return {kind:glass?'glass':effect??'prop',sound:glass?'glass':effect??materialSound[style]??'prop'};
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true;endChase();onFailure(true);});
  canvas.addEventListener('webglcontextrestored',()=>{contextLost=false;onFailure(false);render();});
  return {place,resize,pan,magnify,shoot,translateSigns,clearGraphicEffects};
};