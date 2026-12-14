// The home hero: a stylised descent onto Princess Juliana's runway, driven by scroll.
// Above the clouds -> through them -> final approach over Maho Beach -> touchdown, dimming to night.
// The starting light follows the real clock in St. Martin (UTC-4, no daylight saving).
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, InstancedMesh, Object3D, Color, Vector3,
  PlaneGeometry, SphereGeometry, BoxGeometry,
  ShaderMaterial, MeshBasicMaterial, CanvasTexture, BackSide, SRGBColorSpace, Fog,
} from 'three';
import { island, airliner } from './world.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Palettes per look (?look=a|b|c). a: the default golden hour; b: warmer, higher contrast; c: calm, no clouds.
export const LOOKS = {
  a: { zenith: '#355883', horizon: '#ff9b58', sea: '#1aa6a0', deep: '#0b3c5d', land: '#24342b', sand: '#f6e3bf', cloud: '#fff1e0', clouds: 1 },
  b: { zenith: '#13284f', horizon: '#ff8a3d', sea: '#13b5ad', deep: '#0a2f4a', land: '#1b2a22', sand: '#ffd9a0', cloud: '#ffe4c7', clouds: 1 },
  c: { zenith: '#2b4f80', horizon: '#f6d3a2', sea: '#3cb8b2', deep: '#16506e', land: '#2f4236', sand: '#f6ecd8', cloud: '#ffffff', clouds: 0 },
};
const NIGHT = { zenith: '#050913', horizon: '#0a1222' };

// Hours since midnight in St. Martin, and how much daylight that hour gets: 0 night .. 1 noon, 0.5 at golden hour.
export function sxmLight(now = new Date()) {
  const h = ((now.getUTCHours() - 4 + 24) % 24) + now.getUTCMinutes() / 60;
  return Math.max(0, Math.sin(Math.PI * (h - 6) / 12.5));
}

export function start(cine, canvas, context, signal, stop) {
  const params = new URLSearchParams(location.search);
  const still = params.has('still'), debug = location.hash === '#debug';
  const look = { ...(LOOKS[params.get('look')] || LOOKS.a) };
  const stage = cine.querySelector('.cine-stage');
  const mobile = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const maxRatio = mobile ? 1.25 : 1.5;
  let tier = (navigator.hardwareConcurrency || 4) >= 8 && (navigator.deviceMemory || 8) >= 8 ? 2 : 1;
  const renderer = new WebGLRenderer({ canvas, context });
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 1, 0.5, 14000);
  const disposables = [];
  const keep = x => (disposables.push(x), x);

  // Sky: a gradient dome with a sun glow near the horizon.
  const sky = new Mesh(keep(new SphereGeometry(10000, 32, 16)), keep(new ShaderMaterial({
    side: BackSide, depthWrite: false,
    uniforms: { zenith: { value: new Color() }, horizon: { value: new Color() }, sun: { value: new Vector3(.24, .07, -1).normalize() }, glow: { value: 1 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 zenith, horizon, sun; uniform float glow; varying vec3 vDir;
      void main(){
        vec3 ray = normalize(vDir);
        float h = max(ray.y, 0.);
        vec3 c = mix(horizon, zenith, smoothstep(0.,.36,h));
        float d = length(ray - sun);
        c += glow * (vec3(1.,.55,.15)*exp(-7.*d) + vec3(1.,.78,.4)*exp(-22.*d));
        c = mix(c, vec3(1.,.95,.68), (1.-smoothstep(.051,.053,d))*glow);
        c += vec3(.004)*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  })));
  sky.renderOrder=-1;
  scene.add(sky);
  scene.fog = new Fog(look.horizon, 900, 4200);

  // Sea: fresnel-tinted water with slow moving ripples.
  const sea = new Mesh(keep(new PlaneGeometry(24000, 24000, 1, 1)), keep(new ShaderMaterial({
    transparent:true,
    uniforms: { sun:sky.material.uniforms.sun, shallow: { value: new Color(look.sea) }, deep: { value: new Color(look.deep) }, sky: { value: new Color() }, time: { value: 0 }, dim: { value: 1 } },
    vertexShader: 'varying vec3 vPos; void main(){ vPos = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vPos,1.); }',
    fragmentShader: `uniform vec3 shallow, deep, sky; uniform float time, dim; varying vec3 vPos;
      uniform vec3 sun;
      void main(){
        vec3 v = normalize(cameraPosition - vPos);
        vec2 uv = vPos.xz;
        float a = sin(uv.x*.49+uv.y*1.6+time*2.);
        float b = sin(uv.y*2.1-uv.x*.22+sin(uv.x*.25)+time);
        float wave = .5*a+.32*b+.18*sin(uv.y*.8+uv.x*.09-time);
        float fade = 1.-smoothstep(120.,900.,length(cameraPosition.xz-uv));
        vec3 normal = normalize(vec3(.08*(a-b),1.,.18*wave)*vec3(fade,1.,fade));
        float f = pow(1.-max(dot(v,normal),0.),4.);
        float shore = smoothstep(0.,180.,-uv.y+120.+24.*sin(uv.x*.03+uv.y*.05));
        vec3 c = mix(deep,shallow,clamp(shore*.7+.22+wave*.22*fade,0.,1.));
        c = mix(c,sky,f*.48);
        float spark = pow(max(dot(reflect(-v,normal),sun),0.),190.);
        c += vec3(1.,.72,.34)*spark*1.7;
        c = mix(c, sky, smoothstep(600., 2300., length(cameraPosition.xz-uv)));
        gl_FragColor = vec4(c * dim,1.-smoothstep(1800.,3800.,length(cameraPosition.xz-uv)));
        #include <colorspace_fragment>
      }`,
  })));
  sea.rotation.x = -Math.PI / 2;
  sea.renderOrder=-1;
  scene.add(sea);

  let seed=7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const land = island(keep,rnd);
  const jet = airliner(keep,true), outbound = airliner(keep,false);
  scene.add(land,jet,outbound);

  // Runway edge lights: one instanced mesh, amber.
  const lights = new InstancedMesh(keep(new BoxGeometry(1.6, 1, 1.6)), keep(new MeshBasicMaterial({ color: '#ffb000', fog: false })), 72);
  const o = new Object3D();
  let lastStreak=0;
  scene.add(lights);

  // Clouds: soft sprites drawn once into a canvas texture, three layers, instanced and turned to the camera.
  const tex = (() => {
    const c = document.createElement('canvas');
    c.width=512; c.height=256;
    const g=c.getContext('2d');
    // A bank of billows, lit from the top. Each layer uses a different part of the same silhouette.
    for(let k=0;k<3;k++) for(let i=0;i<58;i++){
      const u=rnd()*2-1, r=(16+rnd()*42)*(1-.62*u*u);
      const x=256+216*u, y=144+k*18-(1-u*u)*rnd()*67;
      const grad=g.createRadialGradient(x,y,0,x,y,r);
      grad.addColorStop(0,'rgba(255,255,244,.97)');
      grad.addColorStop(.72,'rgba(255,236,217,.92)');
      grad.addColorStop(1,'rgba(255,224,206,0)');
      g.fillStyle=grad;
      g.fillRect(x-r,y-r,2*r,2*r);
    }
    g.globalCompositeOperation='source-atop';
    const shade=g.createLinearGradient(0,42,0,226);
    shade.addColorStop(0,'#fff4d5'); shade.addColorStop(.33,'#ffd0a1');
    shade.addColorStop(.68,'#ad8292'); shade.addColorStop(1,'#465574');
    g.fillStyle=shade; g.fillRect(0,0,512,256);
    const map=keep(new CanvasTexture(c)); map.colorSpace=SRGBColorSpace;
    return map;
  })();
  const cloudMat=keep(new MeshBasicMaterial({map:tex,color:look.cloud,transparent:true,depthWrite:false,fog:false}));
  const CLOUDS=36;
  const clouds=keep(new InstancedMesh(keep(new PlaneGeometry(1,1)),cloudMat,CLOUDS));
  const puffs=[];
  for(let i=0;i<CLOUDS;i++) {
    const layer=i%3;
    puffs.push({ x:(i%2?1:-1)*(155+rnd()*450), y:140+layer*39+rnd()*40,
      z:-720+Math.floor(i/3)*93+rnd()*35, s:110+rnd()*150, layer });
  }
  scene.add(clouds);
  const landMat=land.material;
  const state = { p:0, dawn:still ? .5 : sxmLight(), glow:1 };
  const zen = new Color(), hor = new Color(), tmp = new Color();
  let pointerX=0, pointerY=0;
  const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};

  function frame(time = 0) {
    const p=state.p, night=smooth(.77,1,p), day=smooth(.55,1,state.dawn);
    const sunlight=smooth(0,.45,state.dawn)*(1-night);
    zen.set(NIGHT.zenith).lerp(tmp.set(look.zenith),sunlight).lerp(tmp.set('#258cca'),day*(1-night));
    hor.set(NIGHT.horizon).lerp(tmp.set(look.horizon),sunlight).lerp(tmp.set('#ffdfb2'),day*(1-night));
    const sun=sky.material.uniforms.sun.value;
    const aspect=Math.min(1,camera.aspect);
    sun.set(.27*aspect,.07+day*.16,-1).normalize();
    sky.material.uniforms.zenith.value.copy(zen);
    sky.material.uniforms.horizon.value.copy(hor);
    sky.material.uniforms.glow.value=state.glow*sunlight;
    scene.fog.color.copy(hor);
    sea.material.uniforms.sky.value.copy(hor);
    sea.material.uniforms.time.value=time/1600;
    sea.material.uniforms.dim.value=.08+.92*sunlight;
    landMat.color.setScalar(.12+.88*sunlight);

    // The camera sinks through the gap, then levels out just above runway 10.
    const alt=346-294*smooth(0,.51,p)-48*smooth(.5,.98,p);
    const z=520-805*p;
    camera.position.set(1.3*Math.sin(time/4300),alt,z);
    camera.rotation.set(-.145-.14*Math.sin(p*Math.PI*2)+pointerY*.052,pointerX*.052,0,'YXZ');
    sky.position.copy(camera.position);
    clouds.visible=look.clouds>0 && p<.6;
    if (clouds.visible) {
      cloudMat.color.set(look.cloud).multiplyScalar(.15+.85*sunlight);
      cloudMat.opacity=1-smooth(.35,.6,p);
      for (let i=0;i<CLOUDS;i++){
        const c=puffs[i];
        o.position.set(c.x*(1+1.5*smooth(.08,.36,p)),c.y,c.z+Math.sin(time/16000+i)*6);
        o.scale.set(c.s*(1.35+.38*c.layer),c.s*(.35+.1*c.layer),1);
        o.quaternion.copy(camera.quaternion);
        o.updateMatrix(); clouds.setMatrixAt(i,o.matrix);
      }
      clouds.instanceMatrix.needsUpdate=true;
    }
    // An outbound silhouette above the clouds, followed by an arrival below the cloud base.
    outbound.visible=p<.25;
    outbound.position.set((-15+326*p)*aspect,346+90*p,414+194*p);
    outbound.rotation.set(.13,-1.03,-.22);
    outbound.scale.setScalar(.55+.55*aspect);
    outbound.material.color.setScalar(.1+.37*sunlight);
    const j=smooth(.515,.98,p);
    jet.visible=p>.51;
    jet.position.set(-3*(1-j),66-60*j,156-630*j);
    jet.rotation.x=.035;
    jet.material.color.setScalar(.17+.76*sunlight);
    const streak=1+8*smooth(.84,.95,p)*(1-smooth(.95,1,p));
    if (streak!==lastStreak) {
      lastStreak=streak;
      o.rotation.set(0,0,0);
      o.scale.set(1,1,streak);
      for(let i=0;i<36;i++) for(const side of [-1,1]){
        o.position.set(side*25,1.2,-215-i*19);
        o.updateMatrix();
        lights.setMatrixAt(i*2+(side>0),o.matrix);
      }
      lights.instanceMatrix.needsUpdate=true;
    }
    renderer.render(scene,camera);
  }

  function resize() {
    const w=stage.clientWidth,h=stage.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, [ .72,1,maxRatio ][tier]));
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
  }
  resize();
  const options={signal,passive:true};
  addEventListener('resize',resize,options);
  signal.addEventListener('abort',()=>{
    for(const d of disposables) d.dispose();
    lights.dispose();
    renderer.dispose();
  },{once:true});

  if(still) {
    frame();
    cine.classList.add('live');
    document.title='still-ready';
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({syncTouch:false,anchors:true});
  lenis.on('scroll',ScrollTrigger.update);
  const trigger=ScrollTrigger.create({trigger:cine,start:'top top',end:'bottom bottom',
    onUpdate:s=>{state.p=s.progress;}});
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    pointerX=1-2*e.clientX/innerWidth;
    pointerY=1-2*e.clientY/innerHeight;
  },options);

  // One ticker. Suspend drawing offscreen and fall back after sustained low frame rates.
  let visible=true, prev=0, avg=16, cooldown=0, slow=0;
  const seen=new IntersectionObserver(([e])=>{visible=e.isIntersecting; prev=0;});
  seen.observe(cine);
  function tick(seconds) {
    const t=seconds*1000;
    if(document.hidden){prev=0;return;}
    lenis.raf(t);
    if(!visible)return;
    const dt=prev?t-prev:16;
    prev=t;
    avg+=(dt-avg)*.05;
    if(t>cooldown){
      if(avg>22 && tier>0){tier--; resize(); cooldown=t+2000;}
      else if(avg<12 && tier<2){tier++; resize(); cooldown=t+4000;}
    }
    slow=tier===0 && avg>33.33?slow+dt:0;
    if(slow>3000 && !debug)return stop();
    if(debug)Object.assign(state,{tier,ms:avg});
    frame(t);
    cine.classList.add('live');
  }
  gsap.ticker.add(tick);
  signal.addEventListener('abort',()=>{
    seen.disconnect(); trigger.kill(); gsap.ticker.remove(tick); lenis.destroy();
    if(debug)delete self.heroState;
  },{once:true});
  if(debug){
    self.heroState=state;
    import('./debug.js').then(m=>{
      if(!signal.aborted)m.panel({state,look,sea,signal});
    });
  }
}
