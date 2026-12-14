// Three original brush silhouettes share one atlas. Red carries the light value,
// alpha the cut edge. Highlight, middle and shadow colours come from the sky.
import {CanvasTexture, Mesh, PlaneGeometry, ShaderMaterial} from 'three';

export function paintClouds() {
  const c=document.createElement('canvas');
  c.width=768; c.height=3*384;
  const ctx=c.getContext('2d');
  const clouds=[
    ['M8 183Q22 147 78 153Q87 124 127 125C118 88 172 51 215 75C231 25 323 25 337 96C370 69 419 92 417 126Q460 119 471 159Q499 162 505 183C442 199 392 181 344 202C310 217 290 192 257 213C192 232 158 194 118 203Q37 214 8 183Z',
     'M23 178Q78 144 100 174Q134 132 185 144Q182 102 240 92Q219 123 258 138Q315 95 346 138Q379 137 395 157Q428 142 480 180L276 241 12 209Z',
     'M62 202Q108 171 155 181Q179 153 218 170Q255 143 294 178Q365 157 414 180L464 219 73 245Z'],
    ['M8 172Q14 146 56 136C100 72 157 94 175 110C194 88 214 94 229 103C237 36 311 18 354 72Q398 58 410 117Q458 118 464 151Q494 147 506 179Q464 202 389 197Q353 225 315 205Q277 227 219 212Q176 226 141 203Q106 211 88 190Q34 193 8 172Z',
     'M2 151Q32 137 77 156Q91 124 147 146Q201 123 227 145C254 103 278 130 311 97Q298 148 377 137Q410 157 433 147L528 191 222 258 0 212Z',
     'M4 182Q148 193 168 176Q216 153 259 181Q287 144 341 167Q374 150 416 178L482 226 130 250Z'],
    ['M6 180Q41 154 94 161Q127 120 175 138Q204 68 260 104Q327 51 383 133Q444 125 455 154Q484 150 505 175Q440 181 402 199C364 206 331 182 287 203Q256 215 209 196Q180 208 115 194Q37 202 6 180Z',
     'M14 178Q96 185 151 156Q174 133 221 156Q240 129 281 136Q334 102 364 155Q411 140 452 181L286 221 18 214Z',
     'M24 195Q123 160 210 185Q248 157 309 181Q340 149 395 171L485 223 20 216Z']
  ];
  for(const [i,paths] of clouds.entries()){
    ctx.setTransform(1.5,0,0,1.5,0,i*384);
    ctx.save();
    const shape=new Path2D(paths[0]);
    ctx.clip(shape);
    const wash=ctx.createLinearGradient(0,40,0,200);
    wash.addColorStop(0,'#fff'); wash.addColorStop(.55,'#eee'); wash.addColorStop(1,'#aaa');
    ctx.fillStyle=wash; ctx.fill(shape);
    for(const k of [1,2]){
      ctx.fillStyle=k===1?'#bbb':'#757575';
      ctx.fill(new Path2D(paths[k]));
    }
    ctx.lineWidth=8;ctx.strokeStyle='#fff';ctx.translate(0,3);ctx.stroke(shape);
    ctx.restore();
  }
  return new CanvasTexture(c);
}

// Fly into an opaque cloud, then break through its centre. This uses the same
// painted atlas as the deck, with no second scene render or offscreen buffer.
export function cloudBreak(keep,map,grain) {
  const material=keep(new ShaderMaterial({
    transparent:true, depthTest:false, depthWrite:false,
    uniforms:{map:{value:map},progress:{value:0},aspect:{value:1}},
    vertexShader:`varying vec2 vUv;
      void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:`uniform sampler2D map; uniform float progress,aspect; varying vec2 vUv;
      void main(){
        vec2 q=vUv-.5;
        q.x*=clamp(aspect,.65,1.6);
        float entry=smoothstep(.205,.249,progress);
        float exitP=smoothstep(.251,.305,progress);
        // The torn edge follows the painted atlas; blurred lookups (mip bias) keep it free of stair steps.
        vec2 st=q*(1.-.38*entry)+vec2(.51,.46);
        vec4 card=texture2D(map,vec2(clamp(st.x,.01,.99),(.015+.97*clamp(st.y,0.,1.))/3.),2.);
        vec4 cloud=texture2D(map,vec2(.5+.53*q.x,(1.5-.60*q.y)/3.),3.);
        float d=length(q*vec2(.94,1.))+.12*(card.r-.6)+.08*(cloud.r-.6);
        float edge=min(entry*1.45-.39-d,d+.19-1.38*exitP);
        float opacity=smoothstep(-.03,.03,edge);
        // Inside the cloud: soft paper light from above, rose in the folds, no recognisable shape.
        vec3 rose=vec3(.86,.52,.4), paper=vec3(1.,.965,.85);
        vec3 c=mix(rose,paper,clamp(.45+.5*cloud.r+.35*vUv.y-.25*card.a*(1.-card.r),0.,1.));
        c=mix(c,vec3(1.,.99,.94),.95*(1.-smoothstep(.0,.06,edge)));
        gl_FragColor=vec4(c,opacity);
        ${grain}
      }`
  }));
  const mesh=new Mesh(keep(new PlaneGeometry(2,2)),material);
  mesh.frustumCulled=false;mesh.renderOrder=10;
  return mesh;
}
