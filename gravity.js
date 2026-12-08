// Sleeping scenery stays in its original instance batches. Only a lost support wakes a pile.
function makePropGravity(T,root,solid,robots,shiftReaction){
  const loose=[],fixed=[],awake=[],matrix=new T.Matrix4();
  const pos=new T.Vector3(),size=new T.Vector3(),spin=root.quaternion.clone(),turn=spin.clone(),axis=new T.Vector3();
  let bounds;
  function body(group,node,round){
    const o={group,node,round,box:bounds.clone().makeEmpty(),vx:0,vy:0,vz:0,active:false,dead:false};
    loose.push(o);if(group)group.body=o;else node.userData.body=o;return o;
  }
  for(const mesh of solid){
    if(mesh.parent!==root)continue; // Vehicles, people and animated rigging keep their own transforms.
    const {groups,effect}=mesh.userData,g=mesh.geometry;
    if(!g.boundingBox)g.computeBoundingBox();
    bounds??=g.boundingBox.clone();
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,matrix);bounds.copy(g.boundingBox).applyMatrix4(matrix);
      const group=groups?.[i];
      if(group)(group.body??body(group,null,effect==='fruit')).box.union(bounds);
      else if(!mesh.userData.foliage)fixed.push(bounds.clone());
    }
  }
  for(const node of robots.values())if(node.visible&&node.children.every(m=>m.isInstancedMesh))body(null,node,false).box.setFromObject(node);
  const overlaps=(a,b,margin=0)=>a.max.x+margin>b.min.x+.008&&a.min.x-margin<b.max.x-.008&&a.max.z+margin>b.min.z+.008&&a.min.z-margin<b.max.z-.008;
  function wake(o){
    if(o.active)return;
    o.active=true;awake.push(o);
    const pad=o.round?2.5:0;
    o.surfaces=fixed.filter(b=>b.min.y<=o.box.max.y&&overlaps(o.box,b,pad));
    o.neighbors=loose.filter(p=>p!==o&&!p.dead&&overlaps(o.box,p.box,pad+(p.round?2.5:0)));
  }
  function remove(o){
    if(!o||o.dead)return;
    o.dead=true;
    const pile=[o],seen=new Set(pile);
    for(let i=0;i<pile.length;i++)for(const p of loose){
      if(p.dead||seen.has(p))continue;
      const base=pile[i],cargo=base.group&&p.group?.carrier===base.group;
      if(!cargo&&(Math.abs(p.box.min.y-base.box.max.y)>.105||!overlaps(base.box,p.box)))continue;
      seen.add(p);pile.push(p);wake(p);
      if(p.round&&!p.vx&&!p.vz){
        // Spill outwards from the carrier, with a different roll direction for each piece.
        const angle=Math.atan2(p.box.min.z+p.box.max.z-base.box.min.z-base.box.max.z,p.box.min.x+p.box.max.x-base.box.min.x-base.box.max.x)+.18*Math.sin(i*2.4);
        const speed=.85+(i%5)*.13;p.vx=Math.cos(angle)*speed;p.vz=Math.sin(angle)*speed;
      }
    }
    awake.sort((a,b)=>a.box.min.y-b.box.min.y);
  }
  function move(o,x,y,z){
    const b=o.box;b.min.x+=x;b.max.x+=x;b.min.y+=y;b.max.y+=y;b.min.z+=z;b.max.z+=z;
    if(o.node){o.node.position.y+=y;o.node.updateMatrixWorld(true);return;}
    const distance=Math.hypot(x,z);
    if(distance)turn.setFromAxisAngle(axis.set(z/distance,0,-x/distance),distance/Math.max(.04,(b.max.y-b.min.y)/2));
    for(const [m,i] of o.group.parts){
      m.getMatrixAt(i,matrix);
      if(distance){matrix.decompose(pos,spin,size);spin.premultiply(turn);matrix.compose(pos,spin,size);}
      matrix.elements[12]+=x;matrix.elements[13]+=y;matrix.elements[14]+=z;
      m.setMatrixAt(i,matrix);m.instanceMatrix.needsUpdate=true;m.boundingSphere=null;
      if(m.userData.effect&&m.userData.effect!=='fruit')shiftReaction(m,i,y);
    }
  }
  function tick(dt){
    for(let i=0;i<awake.length;){
      const o=awake[i],b=o.box;
      if(!o.dead){
        let dx=o.vx*dt,dz=o.vz*dt,dy=(o.vy-=9.8*dt)*dt,floor=-Infinity,support=null;
        const contact=(s,p=null)=>{
          if(b.max.x+dx<=s.min.x+.008||b.min.x+dx>=s.max.x-.008||b.max.z+dz<=s.min.z+.008||b.min.z+dz>=s.max.z-.008)return;
          if(s.max.y<=b.min.y+.025){
            // A round body needs support under its centre, not under a corner of its bounding box.
            const x=(b.min.x+b.max.x)*.5+dx,z=(b.min.z+b.max.z)*.5+dz;
            if(o.round&&(x<s.min.x||x>s.max.x||z<s.min.z||z>s.max.z||Math.min(s.max.x-s.min.x,s.max.z-s.min.z)<.08))return;
            if(s.max.y>floor){floor=s.max.y;support=p;}
          }
          else if((dx||dz)&&s.min.y<b.max.y-.025&&!overlaps(b,s)){dx=dz=0;o.vx=o.vz=0;}
        };
        for(const s of o.surfaces)contact(s);
        for(const p of o.neighbors)if(!p.dead){
          if(o.round&&p.round){
            // Rounded fruit deflect sideways instead of perching on each other's bounding boxes.
            if(b.min.y+dy>p.box.max.y||b.max.y+dy<p.box.min.y)continue;
            const x=(b.min.x+b.max.x-p.box.min.x-p.box.max.x)/2+dx,z=(b.min.z+b.max.z-p.box.min.z-p.box.max.z)/2+dz;
            const d=Math.hypot(x,z),r=(b.max.x-b.min.x+p.box.max.x-p.box.min.x)*.24;
            if(d>0&&d<r){const push=Math.min(.9*dt,r-d)/d;dx+=push*x;dz+=push*z;}
          }else contact(p.box,p);
        }
        if(b.min.y+dy<=floor){
          dy=floor-b.min.y;o.vy=support?.vy??0;
          const speed=Math.hypot(o.vx,o.vz),friction=speed?Math.max(0,1-2.2*dt/speed):0;
          o.vx*=friction;o.vz*=friction;
        }
        if(dx||dy||dz)move(o,dx,dy,dz);
        if(o.vy||o.vx||o.vz||support?.active){i++;continue;}
      }
      o.active=false;o.surfaces=o.neighbors=null;awake.splice(i,1);
    }
  }
  function step(dt){while(awake.length&&dt>0){const t=Math.min(dt,1/60);tick(t);dt-=t;}}
  return {remove,step,get moving(){return awake.length>0;}};
}
