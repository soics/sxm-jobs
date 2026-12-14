// The island and aircraft are flat-shaded batches. Bake the sun direction once per face.
import { BufferGeometry, Float32BufferAttribute, MeshBasicMaterial, Mesh, Color, Vector3, DoubleSide } from 'three';

function batch() {
  const vertices = [], colours = [];
  const sun = new Vector3(.55,.74,-.4).normalize(), ab = new Vector3(), ac = new Vector3(), col = new Color();
  function tri(a,b,c,tint) {
    vertices.push(...a,...b,...c);
    ab.set(...b).sub(new Vector3(...a));
    ac.set(...c).sub(new Vector3(...a));
    const light = .52 + .5 * ab.cross(ac).normalize().dot(sun);
    col.set(tint).multiplyScalar(.48 + .58 * light);
    for (let i=0; i<3; i++) colours.push(col.r,col.g,col.b);
  }
  function quad(a,b,c,d,tint) {
    tri(a,b,c,tint); tri(a,c,d,tint);
  }
  function box(x,y,z,w,h,d,tint) {
    const a=x-w/2, b=x+w/2, c=z-d/2, f=z+d/2, t=y+h;
    quad([a,y,f],[b,y,f],[b,t,f],[a,t,f],tint);
    quad([a,y,c],[a,y,f],[a,t,f],[a,t,c],tint);
    quad([b,y,f],[b,y,c],[b,t,c],[b,t,f],tint);
    quad([a,t,f],[b,t,f],[b,t,c],[a,t,c],tint);
  }
  function mesh(keep) {
    const geo=keep(new BufferGeometry());
    geo.setAttribute('position',new Float32BufferAttribute(vertices,3));
    geo.setAttribute('color',new Float32BufferAttribute(colours,3));
    return new Mesh(geo,keep(new MeshBasicMaterial({vertexColors:true,side:DoubleSide})));
  }
  return {tri,quad,box,mesh};
}

export function island(keep, random) {
  const {tri,quad,box,mesh}=batch();
  // Three ridgelines beyond Simpson Bay. Keep the centre saddle low and the threshold clear.
  for (let k=0;k<3;k++) {
    const z=-1000-k*390;
    let last;
    for (let x=-2400;x<=2440;x+=40) {
      const y=45+k*39 + 60*Math.sin(x*.004+k)**2 + 25*Math.sin(x*.012-k) + 18*random();
      const point=[x,y,z-30*random()];
      if (last) quad([x-40,0,z+60],[x,0,z+60],point,last,['#284956','#435a72','#6c7485'][k]);
      last=point;
    }
  }
  for (let x=-1200;x<1200;x+=20) {
    const shore = u => -176-11*Math.sin(u*.015)**2 - .00032*u*u;
    const z=shore(x), next=shore(x+20);
    for(const [a,b,tint] of [[0,4,'#a7f2df'],[-3,0,'#ffefc4'],[-24,-3,'#e2b17b']]) {
      quad([x,.4,z+b],[x+20,.4,next+b],[x+20,.4,next+a],[x,.4,z+a],tint);
    }
    quad([x,.25,z-24],[x+20,.25,next-24],[x+20,.25,-1020],[x,.25,-1020],'#385856');
    if (Math.abs(x)<50) continue;
    if (random()>.25) {
      const h=7+random()*15;
      box(x,.5,z-65,19,h,22,random()>.5?'#fde0b4':'#ddac8d');
      for (let j=3;j<h;j+=3) box(x,j,z-53.8,17,1,.5,'#334158');
      box(x,h+.5,z-65,20,.85,23,'#aa5946');
    }
    const h=5+random()*6, base=z-14, lean=3*random()-1.5;
    quad([x,.4,base],[x+.45,.4,base],[x+lean+.25,h,base],[x+lean,h,base],'#452e31');
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4, u=x+lean, dx=Math.cos(a)*4,dz=Math.sin(a)*4;
      tri([u,h,base],[u+dx*.5,h+1.8,base+dz*.55],[u+dx,h-1+random()*2,base+dz],'#214a42');
    }
  }
  box(0,.55,-556,48,.25,700,'#27303f');
  for(const side of [-1,1]) {
    box(side*22,.8,-556,.5,.02,700,'#d8d6bf');
    for(let i=0;i<6;i++)box(side*(3+i*3),.8,-229,1.6,.02,26,'#fff1ce');
    for(let z=-280;z>-820;z-=90)box(side*12,.8,z,4,.02,22,'#eee4cc');
  }
  for(let z=-264;z>-900;z-=34)box(0,.8,z,.85,.02,17,'#fff4da');
  return mesh(keep);
}

export function airliner(keep,gear) {
  const {tri,quad,box,mesh}=batch();
  const hull='#fff2dd', shadow='#838daa', dark='#1a2135';
  function tube(x,y,rings,colour) {
    let last;
    for(const [z,r] of rings) {
      const ring=[];
      for(let i=0;i<=20;i++){
        const a=i*Math.PI/10;
        const point=[x+Math.cos(a)*r,y+Math.sin(a)*r,z];
        if (last && i) quad(last[i-1],last[i],point,ring[i-1],colour);
        ring.push(point);
      }
      last=ring;
    }
  }
  tube(0,0,[[-19,0],[-18,1.3],[-16,2],[-13,2.25],[10,2.25],[14,1.75],[19,.45],[20,0]],hull);
  for(const s of [-1,1]) {
    const tip=20*s;
    quad([s,-.7,-5],[tip,1,5],[tip,1,6.6],[s,-.7,4],hull);
    quad([s,-.7,4],[tip,1,6.6],[tip,1.15,6.6],[s,-.25,4],shadow);
    tri([tip,1,5],[tip,1,6.6],[21*s,3,7],dark);
    quad([0,1,13],[7*s,2,18],[7*s,2,19.5],[0,1,17],shadow);
    tube(6*s,-2,[[-6,1.18],[-5.4,1.4],[-3,1.4],[-.4,.92]],hull);
    tube(6*s,-2,[[-6,.01],[-6,1.18],[-.3,.92],[-.3,0]],dark);
    box(6*s,-1.4,-2,.45,1.25,3.5,shadow);
    for(let z=-12;z<11;z+=1.05) box(2.225*s,.32,z,.1,.39,.4,dark);
    quad([.2*s,1,-18],[1.4*s,1,-17],[1.6*s,1.4,-16.6],[.2*s,1.45,-17.5],dark);
    if(gear) {
      box(s*3,-4,2,.3,3,.35,shadow);
      for(const x of [2.55,3.45])box(x*s,-4.6,2,.62,1.2,1.8,dark);
    }
  }
  if(gear){ box(0,-4,-13,.3,2.8,.3,shadow); box(0,-4.6,-13,1,1,1,dark); }
  quad([0,1,10],[0,8,16],[0,8,18],[0,0,18],hull);
  tri([0,1,10],[0,6,14],[0,5,16],shadow);
  return mesh(keep);
}
