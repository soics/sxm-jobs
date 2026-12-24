import{n as e}from"./main-BvtOqn2i.js";import{B as t,K as n,Kn as r,Tt as i,Un as a,a as o,b as s,g as c,hr as l,jt as u,kt as d,m as f,n as p,p as m,t as h}from"./engine-sound-C7vlEKGP.js";var g=Object.fromEntries([`plain`,`water`,`paving`,`plaster`,`rubble`,`seam`,`roof`,`glass`,`cloth`,`wood`,`brick`,`rail`,`rib`,`leaf`,`mosaic`,`coping`,`lamp`].map((e,t)=>[e,t])),_=e=>`(surf == ${g[e]})`;function v(){let e=[`cast`,`plain`,`far`],t={pos:3,nor:4,paint:4,nook:4},n=()=>({n:0,room:0,m:0,pos:new Float32Array,nor:new Int8Array,paint:new Uint8ClampedArray,nook:new Uint8ClampedArray,index:new Uint32Array(3072)}),r=e.map(n),i=new Map,a=(e,t)=>{let n=new e.constructor(t);return n.set(e),n},o=e=>{let t=i.get(e);if(!t){let[n,r=`plain`]=e.split(` `);i.set(e,t=[...new s(n).toArray().map(e=>Math.sqrt(e)*255),g[r]])}return t};function c(e,t,n,r,i,a,o){let s=e.n++,c=s*4,l=s*3,d=u.nook,f=o===1?1:Math.sqrt(o),{pos:p,nor:m,paint:h}=e;if(p[l]=t[0],p[l+1]=t[1],p[l+2]=t[2],m[c]=r,m[c+1]=i,m[c+2]=a,h[c]=n[0]*f,h[c+1]=n[1]*f,h[c+2]=n[2]*f,h[c+3]=n[3],d===null)return;let g=t[0]-d.x,_=t[2]-d.z,v=e.nook;v[c]=(_*d.c-g*d.s)*63.75,v[c+1]=(d.top-t[1])*31.875,v[c+2]=d.turn,v[c+3]=(g*d.c+_*d.s)/d.wide*255+d.warm}function l(n,i,s,l,d,f,p,m,h){let g=r[e.indexOf(u.part)],_=o(n),v=g.n,y=d||l;if(v+4>g.room){let e=g.room=Math.max(4096,g.room*2);for(let n in t)g[n]=a(g[n],e*t[n])}g.m+6>g.index.length&&(g.index=a(g.index,g.index.length*2));let b=l[0]-i[0],x=l[1]-i[1],S=l[2]-i[2],C=y[0]-s[0],w=y[1]-s[1],T=y[2]-s[2],E=x*T-S*w,D=S*C-b*T,O=b*w-x*C,k=127/(Math.sqrt(E*E+D*D+O*O)||1),A=E*k,j=D*k,M=O*k;c(g,i,_,A,j,M,f),c(g,s,_,A,j,M,p),c(g,l,_,A,j,M,m);let N=g.index,P=g.m;N[P++]=v,N[P++]=v+1,N[P++]=v+2,d&&(c(g,d,_,A,j,M,h),N[P++]=v,N[P++]=v+2,N[P++]=v+3),g.m=P}let u={part:`plain`,nook:null,tri:(e,t,n,r,i=1,a=1,o=1)=>l(e,t,n,r,null,i,a,o,1),quad:(e,t,n,r,i,a=1,o=1,s=1,c=1)=>l(e,t,n,r,i,a,o,s,c),enter([e,t],n,r,i,a){u.nook={x:e,z:t,c:n,s:r,top:i,wide:a,warm:0,turn:Math.round((Math.atan2(r,n)/(2*Math.PI)+1)%1*255)}},warm(e){u.nook={x:0,z:0,c:0,s:0,top:-1e9,wide:1,warm:e*255,turn:0}},bend(...t){let n=r[e.indexOf(u.part)],i=(n.n-4)*4;for(let[e,r,a]of t){let t=(e*n.nor[i]+r*n.nor[i+1]+a*n.nor[i+2]<0?-127:127)/Math.hypot(e,r,a);n.nor[i]=e*t,n.nor[i+1]=r*t,n.nor[i+2]=a*t,i+=4}},fade(e,t){let n=r[1];t.forEach((t,r)=>{n.nook[(e+r)*4+1]=t*255})},count:()=>r.reduce((e,t)=>e+t.n,0),take(){let i=u.count(),a=new f,o=new Uint32Array(r.reduce((e,t)=>e+t.m,0));for(let[e,n,o,s]of[[`position`,`pos`,Float32Array,!1],[`normal`,`nor`,Int8Array,!0],[`paint`,`paint`,Uint8Array,!1],[`nook`,`nook`,Uint8Array,!0]]){let c=t[n],l=new o(i*c),u=0;for(let e of r)l.set(e[n].subarray(0,e.n*c),u),u+=e.n*c;a.setAttribute(e,new m(l,c,s))}let s=0,c=0;for(let e of r){for(let t=0,n=e.index;t<e.m;t++)o[s+t]=n[t]+c;s+=e.m,c+=e.n}return a.setIndex(new m(o,1)),a.userData.casting=r[0].m,a.userData.story=s-r[2].m,r=e.map(n),a.computeBoundingSphere(),a}};return u}var y=e=>{e.vertexShader=`attribute vec4 paint; varying vec3 vPaint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPaint = paint.rgb / 255.;`),e.fragmentShader=`varying vec3 vPaint;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb *= vPaint * vPaint;`)},b=`
  flat varying int vSurf; varying vec3 vWorld, vFace; varying vec4 vNook;
  uniform sampler2D waterMap, noiseMap, detailMap; uniform vec3 keyDir, zenith, horizon, cloudLight, cloudMid, unveil; uniform vec4 frame; uniform float clock, lamps;
  float hash1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  // How much of a pixel a line covers. d: metres from its middle, w: half its width, px: the size of the pixel in metres.
  float stroke(float d, float w, float px){ return clamp((w - d) / px + .5, 0., 1.) * min(1., 2. * w / px); }
  float seams(vec2 q, vec2 size, float w, float px){ vec2 d = (.5 - abs(fract(q / size) - .5)) * size; return max(stroke(d.x, w, px), stroke(d.y, w, px)); }
  // What a smooth surface mirrors: the sky of this minute, soft clouds, and the dark land under the horizon.
  vec3 mirrored(vec3 r){
    float h = max(0., r.y);
    vec3 c = mix(horizon, zenith, smoothstep(0., .8, sqrt(h)));
    c = mix(c, mix(cloudMid, cloudLight, .5), .6 * smoothstep(.45, .72, textureLod(noiseMap, r.xz / (h + .3) * .12, 0.).r) * smoothstep(.02, .3, h));
    return min(mix(c, horizon * vec3(.3, .33, .28), smoothstep(.0, -.08, r.y)) * unveil, 1.3);
  }
  // Sun in a balcony: does the way to it leave through the opening? x depth, y metres under its ceiling, z heading, w place across it.
  float reaches(vec4 n, float deep, float drop){
    float a = n.z * 6.2832; vec2 along = vec2(cos(a), sin(a)), out_ = vec2(along.y, -along.x);
    float toward = dot(keyDir.xz, out_), t = deep / max(toward, .03), exit_ = n.w * 4.1 + t * dot(keyDir.xz, along), rise = drop - t * keyDir.y, soft = .03 + .025 * t;
    return smoothstep(0., .1, toward) * smoothstep(-soft, soft, rise) * smoothstep(-soft, soft, exit_) * smoothstep(-soft, soft, 4.1 - exit_) * (3.04 - rise < .98 ? .74 : 1.);
  }`,x=`
  int surf = vSurf; vec3 fn = normalize(vFace) * faceDirection, wp = vWorld, toEye = cameraPosition - wp, nw = fn; float far = length(toEye); toEye /= far;
  vec3 gleam = vec3(0.); float thin = 0., sunny = 1., airy = 1.;
  vec2 deep = vec2(vNook.x * 4., vNook.y * 8.); float px = max(length(fwidth(wp)), 1e-4);
  if (deep.x > .02) { sunny = reaches(vNook, deep.x, deep.y); airy = .24 + .76 * deep.y / (deep.y + deep.x * 1.15); }
  #ifdef APRON
  {
    // Old concrete in slabs of six metres, x away from the wall: tarred joints, patches of another pour, cracks, oil, rubber and worn paint.
    vec2 q = mat2(frame.x, -frame.y, frame.y, frame.x) * (wp.xz - frame.zw), slab = floor(q / 6.);
    vec3 grit = texture2D(detailMap, q / 2.3).rgb; float big = texture2D(noiseMap, q / 61.).r, mid = texture2D(noiseMap, q / 17. + .3).r, fine = texture2D(noiseMap, q / 5.1).r;
    float near = 1. - smoothstep(50., 140., far), k = hash1(slab);
    if (surf == 0) diffuseColor.a = vNook.y * vNook.y;   // the shade under something that stands here
    else {
      vec3 base = diffuseColor.rgb * (.9 + .16 * k) * (.84 + .32 * big) * (.88 + .24 * mid) * (1. + near * .5 * (grit.b - .5));
      base = mix(base, base * vec3(1.05, 1., .92), step(.8, k));
      vec2 d = (.5 - abs(fract(q / 6.) - .5)) * 6.; float edge = min(d.x, d.y);
      base *= 1. - .1 * smoothstep(.5, .0, edge + .3 * (fine - .5));
      base = mix(base, vec3(.045), .85 * stroke(edge, .02 + .016 * fine, px));
      float crack = abs(texture2D(noiseMap, q / 13. + k).r - .5);
      base *= 1. - .4 * step(.7, hash1(slab + 5.)) * (1. - smoothstep(.0, .01 + px * .1, crack)) * smoothstep(.45, .6, texture2D(noiseMap, q.yx / 9.).r) * near;
      // Rubber where the carts turn in, oil where they stand.
      float lane = min(abs(q.x - 12.2 - .5 * sin(q.y * .05)), abs(q.x - 13.9 - .5 * sin(q.y * .05)));
      base *= 1. - .3 * smoothstep(.34, .05, lane) * (.3 + .7 * mid);
      base *= 1. - .3 * smoothstep(.62, .95, texture2D(noiseMap, q / 13.7 + .6).r + .3 * (fine - .5)) * smoothstep(3., 8., q.x) * smoothstep(.4, .7, big);
      // Rain that stood in the hollows and dried: a grey patch with a darker rim. Oil dripped where a cart waits.
      float dried = texture2D(noiseMap, q / 29. + .17).r + .16 * (fine - .5);
      base *= 1. - .13 * smoothstep(.56, .62, dried) - .2 * smoothstep(.035, .0, abs(dried - .57)) * (.4 + .6 * mid);
      vec2 park = vec2(abs(q.x - 13.), mod(q.y + 3., 9.) - 4.5) + 1.3 * (vec2(hash1(floor((q.yy + 3.) / 9.)), k) - .5);
      base *= 1. - .5 * smoothstep(.75, .1, length(park) + .9 * (fine - .5)) * step(.35, hash1(floor((q.yy + 3.) / 9.) + 3.));
      float worn = smoothstep(.3, .52, fine * .6 + grit.g * .5), line = stroke(abs(q.x - 17.), .09, px);
      base = mix(base, vec3(.02), .7 * worn * (stroke(abs(q.x - 17.), .17, px) - line)); base = mix(base, vec3(.72, .47, .05), .9 * worn * line);
      base = mix(base, vec3(.68, .67, .63), .85 * worn * stroke(abs(q.x - 10.4), .07, px) * step(.5, fract(q.y / 3.)));
      diffuseColor.rgb = base;
      float f = .22 * pow(1. - max(dot(fn, toEye), 0.), 5.); gleam = horizon * unveil * f;
      nw = normalize(fn + near * .3 * (vec3(grit.r, .5, grit.g) - .5)); normal = normalize((viewMatrix * vec4(nw, 0.)).xyz);
      diffuseColor.a = smoothstep(.0, .3, vNook.y - .7 * (1. - vNook.y) * (.6 * mid + .4 * fine));   // it crumbles into the ground around
    }
  }
  #else
  if (surf > 0) {
    float flatness = length(fn.xz);
    vec2 side = flatness > .05 ? vec2(-fn.z, fn.x) / flatness : vec2(1., 0.);
    float along = dot(wp.xz, side), near = 1. - smoothstep(60., 190., far);
    vec2 floorAt = mat2(frame.x, -frame.y, frame.y, frame.x) * (wp.xz - frame.zw);   // the hotels stand 17 degrees off the compass, and their slabs with them
    vec3 base = diffuseColor.rgb;
    if (${_(`water`)}) {
      vec2 a = texture2D(waterMap, wp.xz / 3.1 + clock * vec2(.024, .013)).xy * 2. - 1., b = texture2D(waterMap, wp.zx / 1.37 - clock * vec2(.019, .031)).xy * 2. - 1.;
      vec2 slope = (a * .6 + b * .4) * .13 * (1. - .7 * smoothstep(40., 220., far));
      nw = normalize(vec3(-slope.x, 1., -slope.y));
      if (near > 0.) {
        // The floor of the pool, seen through the moving surface: small tiles, a dark lane line now and then, and the web of light the waves throw on it.
        vec3 down = refract(-toEye, normalize(vec3(-slope.x * 1.6, 1., -slope.y * 1.6)), .75);
        vec2 bed = wp.xz + down.xz / max(-down.y, .35) * 1.3, q = mat2(frame.x, -frame.y, frame.y, frame.x) * bed;
        float tiles = seams(q, vec2(.3), .008, px * 1.6);
        float n1 = texture2D(noiseMap, bed * .058 + clock * .013).r, n2 = texture2D(noiseMap, bed.yx * .071 - clock * .011).r;
        float web = pow(max(0., 1. - 6.5 * abs(n1 - n2)), 2.) + .6 * pow(max(0., 1. - 9. * abs(n1 + n2 - 1.02)), 2.);
        base *= 1. - near * (.16 * tiles + .05 * hash1(floor(q / .3)));
        base *= 1. + near * (.62 * web - .1);
      }
      float f = .02 + .98 * pow(1. - max(dot(nw, toEye), 0.), 5.);
      vec3 r = reflect(-toEye, nw);
      gleam = mirrored(r) * f; base *= 1. - f;
      thin = pow(max(dot(r, keyDir), 0.), 350.) * 5.;
    } else if (${_(`paving`)} || ${_(`coping`)} || ${_(`brick`)}) {
      vec2 size = ${_(`brick`)} ? vec2(.21, .105) : vec2(.6), q = floorAt;
      if (${_(`brick`)}) q.x += .105 * floor(q.y / .105);
      vec3 grit = texture2D(detailMap, wp.xz / 2.3).rgb; float worn = texture2D(noiseMap, wp.xz / 90.).r, big = texture2D(noiseMap, wp.xz / 23. + .4).r;
      base *= 1. + (hash1(floor(q / size)) - .5) * (${_(`brick`)} ? .34 : .13) * (1. - smoothstep(.2, 1.4, px / size.y));
      base *= (.86 + .28 * worn) * (.93 + .14 * big) * (1. + near * .34 * (grit.b - .5));
      base *= 1. - (${_(`coping`)} ? .22 : .42) * seams(q, size, .006, px);
      // Smooth stone at a flat angle carries a little of the sky.
      float f = .3 * pow(1. - max(dot(fn, toEye), 0.), 5.);
      gleam = mirrored(reflect(-toEye, fn)) * f * airy; base *= 1. - f;
    } else if (${_(`plaster`)}) {
      // Rain runs down the walls: thin grey streaks that start under every ledge, and a weathered cloudiness.
      float cloudy = texture2D(noiseMap, vec2(along, wp.y) / 55.).r, run = texture2D(noiseMap, vec2(along / 9., wp.y / 130.)).r;
      base *= 1. - .11 * (1. - cloudy) - .2 * smoothstep(.52, .86, run) * smoothstep(.3, .75, cloudy) * flatness;
      if (near > 0.) base *= 1. + near * .1 * (texture2D(detailMap, vec2(along, wp.y) / 1.9).b - .5);
    } else if (${_(`rubble`)}) {
      // Coursed field stone: rows of uneven stones, bulging, with pale mortar set back between them.
      vec2 p = vec2(along, wp.y), warp = texture2D(noiseMap, p / 11.).rr; warp.y = texture2D(noiseMap, p.yx / 9. + .3).r;
      vec2 q = p / vec2(.62, .34) + (warp - .5) * vec2(1.5, 1.7); float row = floor(q.y); q.x += hash1(vec2(row, 3.)) * 5.; q.x *= .75 + .5 * hash1(vec2(row, 7.));
      vec2 cell = floor(q), f = fract(q) - .5; float k = hash1(cell), seen = 1. - smoothstep(.12, .5, px);
      float rim = max(abs(f.x) * 1.04, abs(f.y) * 1.12), mortar = smoothstep(.4 - px, .5, rim + .1 * (warp.x - .5));
      vec3 grain = texture2D(detailMap, p / 1.7 + k).rgb;
      vec3 rock = base * mix(vec3(.66, .64, .62), vec3(1.2, 1.16, 1.06), k) * (.72 + .56 * grain.b);
      base = mix(base * .9, mix(rock, base * 1.12, mortar * .8), seen) * mix(1., .8, smoothstep(1.4, .2, wp.y));   // wet and dark at the waterline
      nw = normalize(fn + seen * (vec3(side.x, 0., side.y) * f.x * .9 + vec3(0., f.y * 1.1, 0.)) * smoothstep(.2, .5, rim) + seen * .5 * (grain.r - .5));
    } else if (${_(`seam`)} || ${_(`rib`)}) {
      // Sheets of metal: raised seams run straight up the slope, whatever the outline of the roof. Doors have finer ribs.
      float wide = ${_(`rib`)} ? .25 : .46, d = (.5 - abs(fract(along / wide) - .5)) * wide, line = stroke(d, .018, px), seen = 1. - smoothstep(.1, .5, px / wide);
      float sheet = hash1(vec2(floor(along / wide / 2.), 4.)), stain = texture2D(noiseMap, vec2(along / 14., (wp.y + wp.x * .3) / 40.)).r;
      base *= (.93 + .1 * sheet * (1. - smoothstep(.3, 2., px))) * (.86 + .24 * stain) * (1. - .38 * line);
      if (${_(`rib`)}) base *= 1. - .3 * seen * smoothstep(.16, .4, abs(fract(along / wide) - .5)) ;
      nw = normalize(fn + vec3(side.x, 0., side.y) * .5 * seen * sin(fract(along / wide) * 6.2832) * (${_(`rib`)} ? .8 : exp(-d * 24.)));
      float f = .06 + .4 * pow(1. - max(dot(nw, toEye), 0.), 5.);
      gleam = mirrored(reflect(-toEye, nw)) * f; base *= 1. - f;
    } else if (${_(`roof`)}) {
      float puddle = texture2D(noiseMap, wp.xz / 47.).r, fine = texture2D(noiseMap, wp.xz / 7.).r;
      base *= (.8 + .34 * puddle) * (.92 + .16 * fine) * (1. - .2 * seams(floorAt, vec2(1.05, 9.), .02, px)) * (1. + near * .3 * (texture2D(detailMap, wp.xz / 1.3).b - .5));
    } else if (${_(`glass`)}) {
      // Panes hang a hair out of line, so each mirrors its own piece of sky.
      vec2 pane = floor(vec2(along / 1.9, wp.y / 3.3)); vec3 tilt = vec3(hash1(pane) - .5, hash1(pane + 9.) - .5, hash1(pane + 4.) - .5) * .05, r = reflect(-toEye, normalize(fn + tilt));
      float f = .1 + .9 * pow(1. - abs(dot(fn, toEye)), 4.);
      gleam = mirrored(r) * f * mix(.2, 1., airy); base *= 1. - f; thin = pow(max(dot(r, keyDir), 0.), 220.) * 3. * sunny;
    } else if (${_(`rail`)}) {
      // A sheet of glass with the balcony behind it: follow the look through it to the floor or to the doors.
      float a = vNook.z * 6.2832; vec2 run = vec2(cos(a), sin(a)), in_ = vec2(-run.y, run.x);
      float into = max(-dot(toEye.xz, in_), .02), t = 1.7 / into, up = 3.04 - deep.y, y = up - t * toEye.y, u = vNook.w - t * dot(toEye.xz, run) / 4.1;
      vec3 back; float d = 1.7, drop;
      if (y < 0.) { d = 1.7 * up / max(up - y, .01); back = vec3(.62, .55, .44); drop = 3.04; }
      else { float leaf = abs(fract(u) - .5); back = leaf < .39 ? mix(vec3(.02, .05, .07), vec3(.6, .56, .48), step(.62, hash1(floor(wp.xz / 4.) + floor(wp.y / 3.3)))) : vec3(.72); drop = 3.04 - y; }
      vec4 n = vNook; n.w = fract(u);
      back *= mix(.34, 1., reaches(n, d, min(drop, 3.)));
      float f = .1 + .9 * pow(1. - abs(dot(fn, toEye)), 4.);
      base = mix(back, base, .28) * (1. - f) * (1. - .5 * stroke((.5 - abs(fract(vNook.w * 3.) - .5)) * 1.37, .02, px));
      gleam = mirrored(reflect(-toEye, fn)) * f;
    } else if (${_(`cloth`)}) {
      base *= .95 + .1 * texture2D(noiseMap, vec2(along, wp.y + wp.x) / 2.6).r; thin = .5;
      vec3 slack = texture2D(noiseMap, vec2(along, wp.y * 1.6 + wp.x) / 5.3).rrr; slack.y = texture2D(noiseMap, vec2(wp.z, along) / 4.1).r;
      nw = normalize(fn + near * .55 * (slack.xyx - .5) * vec3(1., .3, -1.));
    } else if (${_(`wood`)}) {
      vec2 q = vec2(flatness > .5 ? wp.y : floorAt.y, flatness > .5 ? along : floorAt.x); float plank = floor(q.x / .145);
      base *= (.78 + .44 * hash1(vec2(plank, floor(q.y / 2.7 + hash1(vec2(plank, 1.)))))) * (1. - .6 * stroke((.5 - abs(fract(q.x / .145) - .5)) * .145, .005, px)) * (.88 + .24 * texture2D(noiseMap, vec2(q.x * .9, q.y / 14.)).r);
    } else if (${_(`leaf`)}) { base *= .75 + .5 * hash1(floor(wp.xz * 5.) + floor(wp.y * 5.)); thin = .6; }
    else if (${_(`lamp`)}) gleam = base * (.25 + 2.6 * lamps);
    else if (${_(`mosaic`)}) { vec2 q = vec2(along, wp.y) / .05; base *= (.7 + .6 * hash1(floor(q)) * (1. - smoothstep(.02, .08, px))) * (1. - .25 * seams(q * .05, vec2(.05), .003, px)); }
    diffuseColor.rgb = base;
    normal = normalize((viewMatrix * vec4(nw, 0.)).xyz);
  }
  #endif`;function S(e,{light:t,water:n,noise:r,detail:i},{clock:a,keyDir:o},{frame:s=new l(.955,.296,0,0),lamps:c={value:0}}={}){let u={frame:{value:s},lamps:c,waterMap:{value:n},noiseMap:{value:r},detailMap:{value:i},zenith:{value:t.zenith},horizon:{value:t.horizon},cloudLight:{value:t.light},cloudMid:{value:t.mid},unveil:{value:t.unveil},clock:a,keyDir:o};return e.onBeforeCompile=e=>{y(e),Object.assign(e.uniforms,u),e.vertexShader=`attribute vec4 nook; flat varying int vSurf; varying vec3 vWorld, vFace; varying vec4 vNook;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSurf = int(paint.a + .5); vWorld = position; vFace = normal; vNook = nook;`),e.fragmentShader=b+e.fragmentShader.replace(`#include <normal_fragment_maps>`,x).replace(`#include <aomap_fragment>`,`
        reflectedLight.directDiffuse *= sunny; reflectedLight.indirectDiffuse *= airy;
        #if NUM_DIR_LIGHTS > 0
        if (${_(`cloth`)} || ${_(`leaf`)}) reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * RECIPROCAL_PI * thin * max(0., -dot(fn, keyDir)) * vec3(1., .93, .8);
        else if (thin > 0.) gleam += directionalLights[0].color * .3183 * min(thin, 4.);
        #endif
        totalEmissiveRadiance += gleam;`).replace(`#include <dithering_fragment>`,`
        #ifndef APRON
        float glowing = lamps * vNook.w; gl_FragColor.rgb *= mix(vec3(1.), vec3(1.1, .93, .72), glowing); gl_FragColor.a = 1. - .82 * glowing;
        #endif`)},e}var C=.5,w=-4.7,T=46,E={x:7,step:12,high:4.3},D=[[4.2,13.9,1.16,.4,.31],[5.6,20.6,.86,2.1,.72],[3.6,28.5,1.24,4,.11],[4.2,-14.4,1.02,3.3,.55],[3.4,-21.2,1.27,1.2,.87],[5.4,-29.5,.92,5.2,.42]],O=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},k=(...e)=>{let t=Math.sin(e.reduce((e,t,n)=>e+t*(12.9898+65.233*n),1.7))*43758.5453;return t-Math.floor(t)},A=({n:[e,t],x:n,z:r,y:i},a,...o)=>(s,c)=>{let l=Math.max(...o.map(i=>i(n+s*e-c*t,r+s*t+c*e)))-i+.06,u=O(12,34,s)+O(a/2,a/2+14,Math.abs(c))*O(-2,6,s);return Math.max(l,C+(l-C)*Math.min(1,u))};function j(e,t,r,a,o,s,c){let[u,p]=t.n,m=r/2,h=m+18,g=new l(u,p,t.x,t.z),_=(e,n)=>[t.x+e*u-n*p,t.z+e*p+n*u],y=(e,n,r)=>{let[i,a]=_(e,r);return[i,t.y+n,a]},b=[];for(let e=E.step;e<m+2;e+=E.step)b.push([E.x,e],[E.x,-e]);let x=(e,t)=>Math.min(1,.75*Math.exp(-Math.max(0,e-w)/9)+b.reduce((n,[r,i])=>n+.55*(1+((e-r)**2+(t-i)**2)/14)**-1.5,0));function*C(){let e=v(),t=v(),n=`#0c0d10`,r=Math.ceil(2*h/4),i=e=>w+50.7*e/16,o=e=>-h+2*h*e/r,s=(e,t)=>Math.min(1,(T-e)/12,(h-Math.abs(t))/12),l=(n,r,i)=>{let a=i.every(e=>e===1)?t:e,o=a.count();a.quad(n,...r),a.fade(o,i)};for(let e=0;e<16;yield e++)for(let t=0;t<r;t++){let n=[[i(e),o(t)],[i(e),o(t+1)],[i(e+1),o(t+1)],[i(e+1),o(t)]];l(`#cfc4b6 paving`,n.map(([e,t])=>y(e,c(e,t),t)),n.map(([e,t])=>s(e,t)))}function u(e,t,r,i,a=0,o=.62){let s=Math.cos(a),u=Math.sin(a),d=c(e,t)+.02,f=(n,a)=>{let o=e+n*r/2*s-a*i/2*u,l=t+n*r/2*u+a*i/2*s;return y(o,Math.max(d,c(o,l)+.02),l)},p=[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]],m=p.map(e=>[e[0]*1.9,e[1]*1.9]),h=Math.sqrt(o);l(n,p.map(e=>f(...e)),[h,h,h,h]);for(let e=0;e<4;e++){let t=(e+1)%4;l(n,[f(...p[e]),f(...p[t]),f(...m[t]),f(...m[e])],[h,h,0,0])}}let d=v();d.part=`cast`;let f=(e,t,n=0,r=c(e,t))=>{let i=Math.cos(n),a=Math.sin(n);return d.warm(x(e,t)),(n,o,s)=>y(e+o*i-n*a,r+s,t+o*a+n*i)},p=e=>{d.part=`plain`,e(),d.part=`cast`};function g(e,t,n,r,i,a,o,s,{taper:c=0,roof:l=t,foot:u=1}={}){let f=i/2,p=a/2,m=f-c,h=p-c,g=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){let[a,c]=[g[i],g[(i+1)%4]];d.quad(t,e(n+a[0]*f,r+a[1]*p,o),e(n+c[0]*f,r+c[1]*p,o),e(n+c[0]*m,r+c[1]*h,s),e(n+a[0]*m,r+a[1]*h,s),u,u,1,1)}d.quad(l,...g.map(t=>e(n+t[0]*m,r+t[1]*h,s))),o>.1&&d.quad(t,...g.map(t=>e(n+t[0]*f,r+t[1]*p,o)),.55,.55,.55,.55)}function _(e,t,n,r,i,a,o=14,s=!1){let c=(t,a,o)=>s?e(n+o,r+a*Math.cos(t),i+a*Math.sin(t)):e(n+a*Math.cos(t),r+a*Math.sin(t),i+o),l=e(0,0,0),u=(t,n)=>{let r=s?e(n,Math.cos(t),Math.sin(t)):e(Math.cos(t),Math.sin(t),n);return[r[0]-l[0],r[1]-l[1],r[2]-l[2]]};for(let e=1;e<a.length;e++){let[n,r]=a[e-1],[i,s]=a[e],l=Math.abs(s-r)<.001,f=l?0:(n-i)/(s-r);for(let e=0;e<o;e++){let a=e/o*2*Math.PI,p=(e+1)/o*2*Math.PI;d.quad(t,c(a,n,r),c(p,n,r),c(p,i,s),c(a,i,s)),l||d.bend(u(a,f),u(p,f),u(p,f),u(a,f))}}}let S=(e,t,n,r,i)=>{let a=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],o=Math.abs(a[2])>Math.abs(a[0])+Math.abs(a[1]),s=o?[i,0,0]:[0,0,i],c=o||Math.abs(a[0])>Math.abs(a[1])?[0,i,0]:[i,0,0],l=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[0,1,2].map(n=>e*s[n]+t*c[n]));for(let i=0;i<4;i++){let a=l[i],o=l[(i+1)%4];d.quad(t,e(n[0]+a[0],n[1]+a[1],n[2]+a[2]),e(n[0]+o[0],n[1]+o[1],n[2]+o[2]),e(r[0]+o[0],r[1]+o[1],r[2]+o[2]),e(r[0]+a[0],r[1]+a[1],r[2]+a[2]))}},C=(e,t,n,r,i)=>{_(e,`#1b1c1e`,t,n,r,[[r*.55,-i/2],[r*.92,-i/2],[r,-i*.3],[r,i*.3],[r*.92,i/2],[r*.55,i/2]],16,!0),_(e,`#a9adae`,t,n,r,[[0,-i*.42],[r*.55,-i*.5]],12,!0),_(e,`#a9adae`,t,n,r,[[r*.55,i*.5],[0,i*.42]],12,!0)},O=[`#3b5c2a leaf`,`#4b7233 leaf`,`#5d853f leaf`,`#6c9247 leaf`];function A(e,t,n,r,i,a,o,s){let c=k(s,3)>.55?[`#c04a86 leaf`,`#d26a9c leaf`]:null;for(let l=0;l<o;l++){let u=(l+.5)/o,f=l*2.39996+s,p=i*Math.sqrt(1-(u*1.6-.6)**2)*(.7+.45*k(l,s)),m=i*(.42+.3*k(s,l)),h=f+1.3*(k(l,s,2)-.5),g=.25+.9*k(l,5,s),_=t+Math.cos(f)*p,v=n+Math.sin(f)*p,y=r+a*u,b=Math.cos(h),x=Math.sin(h),S=m*.3;d.quad(c&&u>.5&&l%3?c[l%2]:O[(l+(u>.5))%4],e(_-b*m*.5,v-x*m*.5,y-m*.2),e(_+x*S,v-b*S,y+m*.16),e(_+b*m,v+x*m,y+g*m),e(_-x*S,v+b*S,y+m*.2),u<.4?.55:.85,1,1,1)}}for(let[e,[t,n,r]]of D.entries()){if(yield,Math.abs(n)>m-1)continue;let i=f(t,n),o=a?1.7*r**.5:4.4,s=a?o:1.6,c=a?.92:.68,l=a?.09:.16;if(u(t,n,s+.7,o+.7,0,.7),a){g(i,`#eeeae0 wood`,0,0,o,s,.12,c,{foot:.7});for(let e of[-1,1])for(let t of[-1,1])g(i,`#f6f2e8`,e*o/2,t*s/2,.15,.15,0,c+.1),_(i,`#f6f2e8`,e*o/2,t*s/2,c+.1,[[.03,0],[.085,.05],[.1,.11],[.07,.18],[0,.21]],10);g(i,`#f6f2e8`,0,0,o+.08,s+.08,c-.1,c-.02,{roof:`#f6f2e8`})}else{for(let[e,t,n,r]of[[0,s/2-l/2,o,l],[0,l/2-s/2,o,l],[o/2-l/2,0,l,s-2*l],[l/2-o/2,0,l,s-2*l]])g(i,`#d9d5cb plaster`,e,t,n,r,0,c,{roof:`#e4e0d6`,foot:.72});g(i,`#6f6b63`,0,0,o-.2,s-.2,0,.07)}let h=o-2*l,v=s-2*l;d.quad(`#3d2c20`,i(-h/2,-v/2,c-.07),i(h/2,-v/2,c-.07),i(h/2,v/2,c-.07),i(-h/2,v/2,c-.07),.7,.7,.7,.7),p(()=>{for(let t=0,n=a?4:9;t<n;t++){let r=a?t*1.57+.8:0,o=a?Math.cos(r)*h*.36:(t/(n-1)-.5)*h*.9,s=a?Math.sin(r)*v*.36:(t%2-.5)*v*.5;Math.hypot(o,s)>.34&&A(i,o,s,c-.1,.36+.12*k(t,e),.42+.34*k(e,t),46,t+e*7)}})}for(let[e,t]of b){yield;let n=f(e,t),r=E.high,i=a?`#20282c`:`#8d979d`,o=`#ffdba6 lamp`;if(u(e,t,.8,.8,0,.5),_(n,i,0,0,0,a?[[.2,0],[.2,.1],[.13,.2],[.12,.7],[.07,.8],[.05,r-.7],[.09,r-.62],[.05,r-.5],[.17,r-.42]]:[[.17,0],[.17,.04],[.075,.05],[.055,r-.12],[.055,r+.1]],12),a){let e=r-.42,t=r+.1;for(let r=0;r<4;r++){let a=r*Math.PI/2+.785,s=a+Math.PI/2,c=(e,t,r)=>n(t*Math.cos(e),t*Math.sin(e),r);d.warm(1),d.quad(o,c(a,.17,e),c(s,.17,e),c(s,.27,t),c(a,.27,t)),d.warm(.5),S(n,i,[.17*Math.cos(a),.17*Math.sin(a),e],[.27*Math.cos(a),.27*Math.sin(a),t],.013),d.quad(i,c(a,.33,t),c(s,.33,t),c(s,.06,t+.24),c(a,.06,t+.24))}_(n,i,0,0,t+.22,[[.05,0],[.06,.05],[.02,.12],[0,.2]],8)}else _(n,i,0,0,r+.22,[[.24,0],[.3,.03],[.3,.06],[.08,.11],[0,.12]],20),d.warm(1),_(n,o,0,0,r,[[0,0],[.2,0],[.235,.04],[.235,.22]],20)}let M=[`#28374c`,`#7c2f2b`,`#3a3d40`,`#b98b3e`,`#2c5b57`,`#8b8f92`,`#5c4031`];function I(e,t,n,r,i,a,o,s){let c=M[s%7];g(e,c,t,n,i,a,r,r+o,{taper:.018}),p(()=>{for(let s of[-.28,0,.28])g(e,c,t+s*i,n,.03,a+.015,r+.03,r+o-.02);g(e,`#1c1e20`,t,n+a/2+.02,.2,.03,r+o*.45,r+o*.6)})}function L(e,t,n,r){let i=f(e,t,n),a=`#b4babd`;p(()=>{for(let e of[-.26,.26])S(i,a,[e,-.42,.17],[e*.8,.52,.14],.016),S(i,a,[e,-.42,.17],[e,-.5,1],.017),C(i,e,-.4,.085,.04);C(i,0,.46,.07,.04);for(let e=0;e<6;e++)S(i,a,[-.25,-.36+e*.16,.17-e*.005],[.25,-.36+e*.16,.17-e*.005],.009);S(i,`#c23b2e`,[-.28,-.5,1],[.28,-.5,1],.026);for(let e of[.34,.52,.7])S(i,a,[-.26,-.44-(e-.17)*.09,e],[.26,-.44-(e-.17)*.09,e],.009);for(let e of[-.27,.27])S(i,a,[e,-.47,.8],[e,-.1,.76],.013);S(i,a,[-.27,-.1,.76],[.27,-.1,.76],.013)}),r&&(I(i,0,.1,.19,.5,.72,.28,0),I(i,.02,.02,.48,.46,.62,.24,3),I(i,-.05,.05,.73,.36,.42,.2,1))}for(let e=0;e<8;yield e++)L(1.4,9.7+e*.27,Math.PI/2,!1);u(1.4,10.7,.9,3.1,0,.5),L(3.1,9.1,.5,!0),u(3.1,9.1,.9,1.2,.5,.5),L(.7,-10.2,-1.9,!1),u(.7,-10.2,.8,1.1,0,.4);let R=[8.9,-10.6],z=Math.PI/2-.1;{let e=f(...R,z),t=`#e8e4d8`,n=`#26292c`,r=`#e0a21f`;u(...R,3.4,1.9,z,.8);for(let[t,n,r]of[[-.62,-.85,.33],[.62,-.85,.33],[-.6,.88,.29],[.6,.88,.29]])C(e,t,n,r,.24);g(e,n,0,0,1.05,2.7,.22,.5),g(e,t,0,-.05,1.36,.82,.42,.78,{roof:n}),g(e,t,0,.98,1.3,1.05,.5,1.02,{taper:.06}),g(e,t,0,-.92,1.34,.92,.5,.96,{taper:.05}),g(e,r,0,1.53,1.36,.12,.34,.62),g(e,r,0,-1.42,1.36,.1,.34,.62),g(e,n,0,1.515,.74,.03,.66,.92),p(()=>{for(let t of[-.5,.5])_(e,`#f4efdc`,t,1.5,.8,[[.085,0],[.085,.03],[0,.035]],12),g(e,`#a02a20`,t,-1.375,.14,.03,.7,.84);for(let t=0;t<4;t++)g(e,`#3a3e41`,0,1.535,.68,.012,.69+t*.055,.71+t*.055)}),g(e,`#23272b`,-.02,-.42,1,.46,.78,.96,{taper:.03}),g(e,`#23272b`,-.02,-.68,1,.1,.9,1.42,{taper:.02});for(let t of[-.6,.6])S(e,n,[t,.44,.98],[t*.95,.3,1.98],.026),S(e,n,[t,-.95,.94],[t*.95,-.86,1.98],.026);g(e,t,0,-.28,1.32,1.36,1.97,2.05,{taper:.04}),d.quad(`#5c7684 glass`,e(-.57,.42,1.04),e(.57,.42,1.04),e(.55,.31,1.9),e(-.55,.31,1.9)),S(e,n,[-.28,.4,.96],[-.28,.14,1.16],.02),_(e,n,-.28,.12,1.16,[[.17,0],[.19,.018],[.17,.036],[.15,.018],[.17,0]],16),_(e,`#e8871e`,0,-.3,2.05,[[.07,0],[.07,.1],[.045,.14],[0,.15]],12)}for(let[e,t]of[[0,3.55],[1,7.1]]){yield;let n=R[0]-Math.cos(z)*t,r=R[1]-Math.sin(z)*t,i=f(n,r,z+.03*e),a=e?`#5b7f8c cloth`:`#7c8a5f cloth`;u(n,r,3.1,1.9,z,.75);for(let e of[-.6,.6])for(let t of[-.92,.92])C(i,e,t,.22,.14);g(i,`#4e5559`,0,0,1.45,2.6,.44,.56),S(i,`#3a3f42`,[0,1.3,.48],[0,2.15,.42],.035);for(let e of[-.69,.69])for(let t of[-1.26,1.26])S(i,`#8d9499`,[e,t,.56],[e,t,1.86],.025);g(i,`#d8dad5`,0,0,1.52,2.68,1.86,1.95,{taper:.05});for(let e of[-1.25,1.25])d.quad(`#c9ccc8 rib`,i(-.69,e,.56),i(.69,e,.56),i(.69,e,1.86),i(-.69,e,1.86));for(let t of[-.72,.72]){let n=-1.25,r=t>0==!e?-.35:1.25,o=Math.round((r-n)/.11);for(let e=0;e<o;e++){let s=n+(r-n)*e/o,c=n+(r-n)*(e+1)/o,l=e%2?.035:-.035;d.quad(a,i(t-l,s,.64),i(t+l,c,.64),i(t+l*.5,c,1.85),i(t-l*.5,s,1.85),.8,.9,1,.9)}}for(let t=0;t<9;t++)I(i,(t%2-.5)*.64,-.98+(t%6>>1)*.8,.56+(t>5?.42:0),.52,.7,.36+.06*k(t,e),t*3+e)}for(let[e,t]of[[10.9,-8.6],[7.3,-8.4],[11.2,-13.2],[9.4,9.8],[10,13.4]]){let n=f(e,t,k(e,t)*3),r=e=>.135-.155*e;u(e,t,.55,.55,0,.55),g(n,`#2a2a2a`,0,0,.38,.38,0,.035,{taper:.01});for(let[e,t,i]of[[.035,.24,`#e2501c`],[.24,.37,`#efece2`],[.37,.48,`#e2501c`],[.48,.57,`#efece2`],[.57,.7,`#e2501c`]])_(n,i,0,0,0,[[r(e),e],[r(t),t]],16)}yield,j(N,t.take()),j(P,e.take()),yield,j(F,d.take()),F.onBeforeShadow=()=>F.geometry.setDrawRange(0,F.geometry.userData.casting),F.onAfterShadow=()=>F.geometry.setDrawRange(0,1/0)}let O=new n,A=(t,n,r)=>{let a=new d({side:2,...t});a.defines=n.defines;let c=new i(new f,e(S(a,o,s,n)));return c.name=r,c.matrixAutoUpdate=c.frustumCulled=!1,O.add(c),c},j=(t,n)=>{t.geometry=e(n),t.frustumCulled=!0},M={frame:g,defines:{APRON:1}},N=A({blending:0},M,`apron`),P=A({transparent:!0,forceSinglePass:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6},M,`apron rim`),F=A({},{frame:g,lamps:s.lampsOn},`forecourt`);N.renderOrder=.9,P.renderOrder=1,F.castShadow=!0;let I=C(),L=!1;return O.userData.grow=e=>{for(let t=performance.now()+2;!L&&(e||performance.now()<t);)L=I.next().done},O.userData.palms=D.filter(([,e])=>Math.abs(e)<m-1).map(([e,t,n,r,i])=>{let[a,o,s]=y(e,c(e,t)+.5,t);return[a,o,s,n,r,i]}),O}var M=0,N=1,P=2,F=3,I=.5,L=e=>Math.min(1,Math.max(0,e)),R=(e,t,n)=>{let r=L((n-e)/(t-e));return r*r*(3-2*r)};function z(e){let n=[],r=[],i=[],a=[],o=[],c=[],l=new Map,u=new s,d=e=>(l.has(e)||l.set(e,u.set(e).toArray()),l.get(e));function p(t,s,{kind:l=M,rough:u=.8,metal:f=0,glow:p=0}={}){let[m,h,,g]=t,_=[h[0]-m[0],h[1]-m[1],h[2]-m[2]],v=[g[0]-m[0],g[1]-m[1],g[2]-m[2]],y=[_[1]*v[2]-_[2]*v[1],_[2]*v[0]-_[0]*v[2],_[0]*v[1]-_[1]*v[0]],b=Math.hypot(...y)||1;y=y.map(e=>e/b);let x=n.length/3,S=d(s);for(let s of t){let t=e(s,y);n.push(...s),r.push(...y),i.push(S[0]*t,S[1]*t,S[2]*t),a.push(u,f,p),o.push(l)}c.push(x,x+1,x+2,x,x+2,x+3)}function m(e,t,n,r,i,a,o,s={}){let c=s.skip??``;c.includes(`f`)||p([[r,t,a],[r,t,n],[r,i,n],[r,i,a]],o,s),c.includes(`b`)||p([[e,t,n],[e,t,a],[e,i,a],[e,i,n]],o,s),c.includes(`l`)||p([[e,t,a],[r,t,a],[r,i,a],[e,i,a]],o,s),c.includes(`r`)||p([[r,t,n],[e,t,n],[e,i,n],[r,i,n]],o,s),c.includes(`t`)||p([[e,i,a],[r,i,a],[r,i,n],[e,i,n]],o,s),c.includes(`d`)||p([[e,t,n],[r,t,n],[r,t,a],[e,t,a]],o,s)}return{quad:p,box:m,sheet:(e,t,n)=>{p(e,t,n),p([...e].reverse(),t,n)},geometry(){let e=new f;for(let[s,c,l]of[[`position`,n,3],[`normal`,r,3],[`color`,i,3],[`surf`,a,3],[`cut`,o,1]])e.setAttribute(s,new t(c,l));return e.setIndex(c)}}}function B(e,t,n){let r=e/2,i=Math.round(e/5.2),a=e/i,o=7.7,s=7.3,c=n-.15,{quad:l,box:u,sheet:d,geometry:f}=z(([e,i,o],[,l])=>{if(e>-.5||i>n-.1)return 1;let u=R(-1,t,e),d=i<7.35?s:c,f=R(3.4,0,d-i),p=Math.exp(-((Math.abs(((o+r)/a+.5)%1-.5)*a/1.5)**2)-((i-(d>8?12.6:5.1))/2.2)**2);return(1-.55*u*f-(l<-.5?.25:0))*(1-.22*u)+.3*u*p}),p=`#2f9aa0`,m=`#fbf6ea`,h=`#c4402f`,g=`#b23a2c`,_=`#8a5a38`,v=`#c9c1b2`,y=`#22292d`,b={rough:.55},x={kind:N,rough:.72};function S(e,n,r,i,a,o,s,c,d){let f=[r,s,(s+c)/2,c,(c+i)/2,i];for(let r=1;r<f.length;r++){let[i,u]=[f[r-1],f[r]],d=i>=s-.001&&u<=c+.001;for(let[r,s]of d?[[e,a],[o,n]]:[[e,a],[a,o],[o,n]])u-i>.001&&l([[t,i,s],[t,i,r],[t,u,r],[t,u,s]],p,x)}let g=t-.46;l([[g,s,a],[t,s,a],[t,c,a],[g,c,a]].reverse(),m,b),l([[g,s,o],[t,s,o],[t,c,o],[g,c,o]],m,b),l([[g,c,a],[t,c,a],[t,c,o],[g,c,o]],`#a39a88`,b),l([[g,s,o],[t,s,o],[t,s,a],[g,s,a]],v),u(t,s,a-.2,t+.11,c,a,m,{...b,skip:`bd`}),u(t,s,o,t+.11,c,o+.2,m,{...b,skip:`bd`}),u(t,c,a-.28,t+.16,c+.26,o+.28,m,{...b,skip:`b`}),u(t,c+.26,a-.4,t+.3,c+.36,o+.4,m,{...b,skip:`b`});let _=Math.max(1,Math.round((o-a)/1.15)),y=c-s>4?4:3,S=t-.3;for(let e=0;e<=_;e++){let t=a+(o-a)*e/_,n=e%_?.045:.09;u(S-.05,s,t-n,S+.05,c,t+n,m,{...b,skip:`btd`})}for(let e=0;e<=y;e++){let t=s+(c-s)*e/y,n=e%y?.04:.09;u(S-.04,t-n,a,S+.04,t+n,o,m,{...b,skip:`blr`})}if(d)return;let C=(o-a)/2+.02,w=Math.sin(.34)*C,T=Math.cos(.34)*C,E=t+.13;for(let e of[-1,1]){let t=e<0?a-.06:o+.06,n=t+e*T,r=[[E+.07,s+.05,t],[E+.07+w,s+.05,n],[E+.07+w,c-.05,n],[E+.07,c-.05,t]],i=r.map(([e,t,n])=>[e-.07,t,n]),u=t=>e<0?t:[...t].reverse();l(u(r),h,{kind:F,rough:.6}),l(u([...i].reverse()),h,{rough:.7}),l(u([r[1],i[1],i[2],r[2]]),h),l(u([r[3],r[2],i[2],i[3]]),h)}}for(let e=0;e<i;e++){let n=-r+e*a,i=n+a,l=(n+i)/2,d=Math.abs(l)<a*1.6,f=d?a/2-.55:.95;S(n,i,I,s,l-f,l+f,d?.6799999999999999:.8,d?5:5.1,d),S(n,i,o,c,l-.95,l+.95,7.82,12.9,!1),u(t,5.619999999999999,n-.05,t+.42,5.68,n+.05,y,{metal:.6}),u(t+.26,5.1,n-.13,t+.52,5.56,n+.13,`#ffd796`,{glow:3.2}),u(t+.22,5.56,n-.18,t+.56,5.64,n+.18,y,{metal:.6}),u(-3.2,c-.2,l-.2,-2.8,c-.02,l+.2,`#ffdca4`,{glow:2.6,skip:`t`})}u(t,s,-r,-1.02,o,r,_,{rough:.85,skip:`bf`});for(let e=-r+.6;e<r;e+=1.3)u(t,7.1,e-.07,-1.2,s,e+.07,m,{...b,skip:`bt`});u(-1.02,7.22,-r-.05,-.9,7.74,r+.05,m,{...b,skip:`b`}),u(-1.02,7.74,-r-.1,-.8,7.83,r+.1,m,{...b}),l([[t,c,-r],[-1,c,-r],[-1,c,r],[t,c,r]],`#d9e6df`,{rough:.8}),u(-1.42,c-.42,-r,-1.1800000000000002,c,r,m,{...b,skip:`t`});for(let e=0;e<=i;e++){let t=Math.min(r-.13,Math.max(-r+.13,-r+e*a));for(let[e,n]of[[I,s],[o,c-.42]]){u(-1.4300000000000002,e,t-.13,-1.17,n,t+.13,m,{...b,skip:`td`}),u(-1.52,e,t-.22,-1.08,e+.62,t+.22,m,{...b,skip:`d`}),u(-1.5,n-.5,t-.2,-1.1,n-.38,t+.2,m,b);for(let e of[-1,1]){if(Math.abs(t+e)>r)continue;let i=null;for(let r=0;r<=5;r++){let a=r/5*Math.PI/2,o=[t+e*(.13+1.25*(1-Math.cos(a))),n-.02-1.25*(1-Math.sin(a)),t+e*(.13+1.25*(1-Math.cos(a))*.98),n-.02];if(i)for(let e of[-1.35,-1.25])d([[e,i[1],i[0]],[e,o[1],o[0]],[e,o[1]+.17,o[0]],[e,i[1]+.17,i[0]]],m,b);i=o}}}}u(-1.3900000000000001,8.780000000000001,-r,-1.21,8.9,r,m,b),u(-1.35,7.86,-r,-1.25,7.95,r,m,b);for(let e=-r+.3;e<r;e+=.36)Math.abs(((e+r)/a+.5)%1-.5)*a>.2&&u(-1.345,7.95,e-.045,-1.2550000000000001,8.780000000000001,e+.045,m,{...b,skip:`td`});let C=-7.6,w=-14.8,T=n+4,E=-.3;for(let e of[-1,1]){let i=e*r,a=t=>l(e<0?t:[...t].reverse(),p,x);a([[w,I,i],[w,n,i],[t,n,i],[t,I,i]]),a([[w,n,i],[C,T-.25,i],[C,T-.25,i],[t+3.4,n,i]])}l([[w,I,-r],[w,I,r],[w,n,r],[w,n,-r]],p,x);let D=r+.7,O={kind:P,rough:.5,metal:.25};l([[E,n,D],[E,n,-D],[C,T,-D],[C,T,D]],g,O),l([[C,T,D],[C,T,-D],[-15.4,n,-D],[-15.4,n,D]],g,O),l([[E,n-.12,-D],[E,n-.12,D],[-1.4000000000000001,n-.02,D],[-1.4000000000000001,n-.02,-D]],`#d9e6df`),u(-.35,n-.16,-D,-.16999999999999998,n+.05,D,m,b),u(-7.8,T-.06,-D,-7.3999999999999995,T+.1,D,`#8f2d22`,{rough:.5,metal:.25});for(let e of[-1,1]){let t=e*D;for(let[e,r,i,a]of[[E,n,C,T],[-15.4,n,C,T]])d([[e,r-.34,t],[i,a-.34,t],[i,a+.02,t],[e,r+.02,t]],m,b)}for(let e=-D;e<D-.3;e+=.5)for(let t=0,r=5;t<5;t++){let r=t/5,i=(t+1)/5,a=e=>.2+.3*Math.sin(Math.PI*e),o=-.24;d([[o,n-.16-a(i),e+i*.5],[o,n-.16-a(r),e+r*.5],[o,n-.16,e+r*.5],[o,n-.16,e+i*.5]],m,b)}let k=(T-n)/7.3;for(let t of e>45?[-r*.62,0,r*.62]:[-r*.5,r*.5]){let e=n+1.7*k,r=1.35,i=e+1.55,a=i+1,o=e=>E-(e-n)/k;l([[-2,e,t+r],[-2,e,t-r],[-2,i,t-r],[-2,i,t+r]],p,x),l([[-2,i,t+r],[-2,i,t-r],[-2,a,t],[-2,a,t]],m,b);for(let n of[-1,1]){let s=t+n*r,c=e=>n>0?e:[...e].reverse();l(c([[-2,e,s],[-2,i,s],[o(i),i,s],[-2,e,s]].reverse()),p,x),l(c([[-1.7,i-.16,s+n*.22],[o(i),i-.16,s+n*.22],[o(a),a+.04,t],[-1.7,a+.04,t]].map(e=>e)),g,O)}u(-2,e+.3,t-.62,-1.9,i-.02,t+.62,m,{...b,skip:`b`}),u(-1.96,e+.42,t-.5,-1.88,i-.14,t+.5,`#ffcf8a`,{glow:.9,rough:.12,skip:`b`}),u(-1.9,e+.42,t-.04,-1.85,i-.14,t+.04,m,b)}u(t,.3,-r,-.4,.67,r,v,{rough:.9,skip:`b`});for(let e of[-20,-11,11,20])if(Math.abs(e)<r-2){u(t+.5,1.08,e-1.1,t+1.05,1.17,e+1.1,_),u(t+.4,1.3,e-1.1,t+.47,1.75,e+1.1,_);for(let n of[-.9,.9])u(t+.5,.67,e+n-.05,t+1,1.08,e+n+.05,y,{metal:.6})}return{quad:l,box:u,geometry:f}}function V(e,t,n){let r=e/2,i=z(([e,t],[,r])=>e>.5?1:(1-.4*R(4,0,n-t))*(r<-.5?.7:1)),{box:a}=i,o={rough:.38,metal:.55},s=`#30363c`,c=`#e9ecec`,l=`#aeb8bf`,u=Math.round(e/13),d=Math.round(e/2.6);for(let i=0;i<=d;i++){let c=-r+e*i/d;a(t,I,c-.05,t+.26,n,c+.05,s,{...o,skip:`btd`})}for(let e of[4.1,12.2])a(t,e-.06,-r,t+.16,e+.06,r,s,{...o,skip:`b`});a(t,7.26,-r,t+.7,7.94,r,c,{rough:.5,skip:`b`}),a(t+.1,7.18,-r,t+.6,7.26,r,`#ffdca4`,{glow:1.6,skip:`bt`}),a(t,I,-r,t+.4,.95,r,`#8c9296`,{rough:.8,skip:`b`});for(let s=0;s<=u;s++){let d=-r+e*s/u,f=-1.2,p=.3;for(let e=0;e<12;e++){let t=e/12*6.2832,r=(e+1)/12*6.2832,a=(e,t,n)=>[f+t*Math.cos(e),n,d+t*Math.sin(e)];i.quad([a(r,p,1.3),a(t,p,1.3),a(t,p,n),a(r,p,n)],c,o),i.quad([a(r,p*1.7,I),a(t,p*1.7,I),a(t,p,1.3),a(r,p,1.3)],l,o)}a(t,n-1.1,d-.1,f,n-.8,d+.1,l,{...o,skip:`bf`}),a(t,7.45,d-.1,f,7.75,d+.1,l,{...o,skip:`bf`})}return a(t-1,n+.1,-r-.6,1.5,n+.75,r+.6,c,{rough:.45,skip:`d`}),a(1.45,n-.02,-r-.7,1.75,n+.9,r+.7,l,o),i}function ee(e,t,n,r,a,o,s,c,l,d){let f=t===`sfg`?B(n,r,a):V(n,r,a),{box:p}=f,m=d.n[1]<0,h=Math.max(1,Math.round(d.wall/(t===`sfg`?5:10))),g=-5+.74*(m?3.8:1.35),_=t===`sfg`?`#fbf6ea`:`#e9ecec`;for(let e=0;e<h;e++){let t=((e+.5)/h-.5)*d.wall;Math.abs(t)<n/2&&p(g-.25,I,t-.25,g+.25,a-.1,t+.25,_,{rough:.55,skip:`td`})}t!==`sfg`&&p(r,6.05,-n/2,r+1.24,7.26,n/2,_,{rough:.5,skip:`b`});let v=o.w/2+.3,y=o.y-o.h/2-.3,b=o.y+o.h/2+.3,x={rough:.45,metal:.5};p(-.62,y,-v,-.06,b,v,`#1a2126`,x);for(let[e,t,n,r]of[[y,y+.28,-v,v],[b-.28,b,-v,v],[y,b,-v,-v+.28],[y,b,v-.28,v]])p(-.06,e,n,.1,t,r,`#2b353b`,{...x,skip:`b`});for(let e of[-1,1])p(-.95,I,e*(v-1)-.16,-.62,b-.5,e*(v-1)+.16,`#2b353b`,x);p(-1.25,3.1,-8.15,-.93,4.8,8.15,`#1a2126`,x);let S=e(new u({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.85}));S.onBeforeCompile=e=>{s(e),Object.assign(e.uniforms,{lit:c,lampsOn:l}),e.vertexShader=`attribute float cut; varying float vCut; varying vec3 vO, vAlong;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vCut = cut; vO = position; vAlong = normalMatrix * vec3(0., 0., 1.);`),e.fragmentShader=`uniform float lit, lampsOn; varying float vCut; varying vec3 vO, vAlong;
`+e.fragmentShader.replace(`diffuseColor.rgb * vSurf.z`,`diffuseColor.rgb * vSurf.z * lit * (.3 + .7 * lampsOn)`).replace(/}\s*$/,`  float porch = smoothstep(1.6, -1.2, vO.x) * smoothstep(${(a+.3).toFixed(1)}, ${(a-.3).toFixed(1)}, vO.y) * step(vO.x, 1.45), own = lampsOn * lit * max(min(1., vSurf.z), .72 * porch);
        gl_FragColor.rgb *= mix(vec3(1.), vec3(1.2, .95, .66), own); gl_FragColor.a = 1. - .85 * own;
      }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (abs(vSurf.z - .9) < .05) diffuseColor.rgb = mix(vec3(.02, .035, .045), diffuseColor.rgb, lampsOn);   // attic windows: dark glass until the lamps come on
        if (vCut > .5 && vCut < 1.5 || vCut > 2.5) {   // clapboards, louvres
          float q = vO.y / (vCut < 2. ? .27 : .15), w = fwidth(q), f = fract(q), seen = 1. - smoothstep(.22, .6, w);
          float under = smoothstep(.74 - w, .97, f) * (1. - smoothstep(1. - w, 1., f) * .5);
          diffuseColor.rgb *= mix(vCut < 2. ? .93 : .84, 1. + (vCut < 2. ? .05 : .1) - (vCut < 2. ? .42 : .6) * under + .07 * (fract(sin(floor(q) * 91.7) * 437.5) - .5), seen);
        }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        if (vCut > 1.5 && vCut < 2.5) { float q = vO.z * 15.7, seen = 1. - smoothstep(.8, 2.4, fwidth(q)); normal = normalize(normal + normalize(vAlong) * .75 * cos(q) * seen); diffuseColor.rgb *= 1. - .14 * seen * (.5 - .5 * sin(q)); }`)};let C=new i(e(f.geometry()),S);return C.name=`front`,C.castShadow=!0,C}var H=o?{w:16,h:10.4,y:10.2}:{w:16,h:9.5,y:10.5},U={en:{title:`ARRIVALS`,open:`OPEN NOW`,cols:[`TYPE OF WORK`,`JOBS`]},nl:{title:`AANKOMST`,open:`NU OPEN`,cols:[`SOORT WERK`,`BANEN`]},es:{title:`LLEGADAS`,open:`ABIERTOS`,cols:[`TIPO`,`EMPLEOS`]},ht:{title:`ARIVE`,open:`OUVÈ`,cols:[`KALITE`,`TRAVAY`]},fr:{title:`ARRIVÉES`,open:`EN COURS`,cols:[`DOMAINE`,`OFFRES`]}},te={sxm:`SXM TNCM`,sfg:`SFG TFFG`},W=o?{w:1024,h:666,top:146,row:102}:{w:1024,h:608,top:140,row:57},G=o?5:8,K=o?52:42,q=`ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono","DejaVu Sans Mono",monospace`;function J(){return[...document.querySelectorAll(`.house`)].slice(0,G).map(e=>({name:(e.querySelector(`span:not(.pane)`)?.firstChild?.textContent||``).trim().toUpperCase(),n:(e.querySelector(`.flap`)?.textContent||``).trim(),href:e.href}))}function Y(e,t,n,r,i){let a=U[i]||U.en,{w:o,h:s,top:c,row:l}=W;e.fillStyle=`#0b0f12`,e.fillRect(0,0,o,s),e.fillStyle=`#171d21`,e.fillRect(8,8,o-16,s-16),e.textBaseline=`alphabetic`,e.fillStyle=`#ffffff`,e.font=`800 62px Unbounded, `+q,e.fillText(a.title,34,84,650),e.textAlign=`right`,e.fillStyle=`#ffc72c`,e.font=`700 34px ${q}`,e.fillText(te[r],o-34,47),e.fillStyle=`#d2dde4`,e.font=`600 30px ${q}`,n&&e.fillText(n+` `+a.open,o-34,84),e.textAlign=`left`,e.fillStyle=`#ffc72c`,e.fillRect(34,102,o-68,4),e.fillStyle=`#d2dde4`,e.font=`700 28px Geist, sans-serif`,e.fillText(a.cols[0],36,134),e.textAlign=`right`,e.fillText(a.cols[1],o-36,134),t.forEach((t,n)=>{let r=c+n*l;e.fillStyle=n%2?`#202a31`:`#2b353b`,e.fillRect(22,r,o-44,l-3),e.textAlign=`left`,e.fillStyle=`#ffffff`,e.font=`700 ${K}px Geist, sans-serif`,e.fillText(t.name,36,r+l/2+K*.33,820),e.textAlign=`right`,e.fillStyle=`#ffc72c`,e.font=`700 ${K+2}px ${q}`,e.fillText(t.n,o-36,r+l/2+K*.35)}),e.textAlign=`left`}function ne(e,n,o,l,u,d,p,m,{noiseMap:h,lampsOn:g,floor:_,wall:v}){let y=document.createElement(`canvas`);y.width=W.w,y.height=W.h;let b=y.getContext(`2d`),x=J(),S=document.querySelector(`.cine`)?.dataset.open||``;Y(b,x,S,u,d);let C=e(new c(y));C.colorSpace=a,C.anisotropy=4,Promise.all([document.fonts?.load(`800 62px Unbounded`),document.fonts?.load(`700 42px Geist`)]).then(()=>{Y(b,x,S,u,d),C.needsUpdate=!0},()=>{});let w=document.createElement(`canvas`);w.width=1024,w.height=96;let T=w.getContext(`2d`),D=u===`sfg`,O=()=>{T.clearRect(0,0,1024,96),T.fillStyle=D?`#ffffff`:`#0a1422`,T.fillRect(0,0,1024,96),T.fillStyle=D?`#a32f22`:`#ffffff`,T.textAlign=`center`,T.textBaseline=`middle`,T.font=`800 42px Unbounded, `+q,T.fillText(D?`GRAND CASE L'ESPÉRANCE`:`PRINCESS JULIANA AIRPORT`,512,50,980)};O();let k=e(new c(w));k.colorSpace=a,k.anisotropy=4,document.fonts?.load(`800 42px Unbounded`).then(()=>{O(),k.needsUpdate=!0},()=>{});let A=H,j=[],M=[],N=[],P=l/2,F=(e,t)=>{for(let[n,r]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])j.push(...e(n,r)),M.push(n,r),N.push(t)},I=-4.7,L=D?15.6:16.3;for(let e=I;e<31;e+=3.6)for(let t=0,n=Math.ceil(l/4)+6;t<n;t++)F((r,i)=>{let a=e+3.6*i,o=(l+24)*((t+r)/n-.5);return[a,_(a,o)+.04,o]},2);F((e,t)=>[D?-5.1000000000000005:I,.5+(L-.5)*t,P-l*e],1),D||F((e,t)=>[I+6.2*t,L,P-l*e],6),F((e,t)=>[-.9,3.2+1.5*t,8-16*e],5),F((e,t)=>[0,A.y-A.h/2-3+(A.h+6)*t,A.w/2+3-(A.w+6)*e],0);let R=e(new f);R.setAttribute(`position`,new t(j,3)),R.setAttribute(`uv`,new t(M,2)),R.setAttribute(`kind`,new t(N,1));let z=[1-W.top/W.h,W.row/W.h],B=e(new r({transparent:!0,depthWrite:!1,fog:!0,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{map:{value:C},signMap:{value:k},creole:{value:+!!D},lit:{value:0},flip:{value:0},zenith:{value:m.zenith},horizon:{value:m.horizon},cloud:{value:m.light},noiseMap:{value:h},lampsOn:g,fogColor:{value:new s},fogNear:{value:1},fogFar:{value:2e3},sunPx:o.sunPx,sunHaze:o.sunHaze},vertexShader:`attribute float kind; varying vec2 vUv; varying float vKind, vFogDepth; varying vec3 vP, vEye;
      void main(){ vUv = uv; vKind = kind; vP = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
        vec4 mv = modelViewMatrix * vec4(position, 1.); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map, signMap, noiseMap; uniform float creole, lit, flip; uniform vec3 fogColor, zenith, horizon, cloud; uniform float fogNear, fogFar, lampsOn;
      ${o.glsl}
      varying vec2 vUv; varying float vKind, vFogDepth; varying vec3 vP, vEye;
      float hash(float n){ return fract(sin(n * 91.7 + 3.1) * 43758.5453); }
      // Anti-aliased "inside [-w, w]".
      float band(float d, float w){ float a = fwidth(d) + 1e-4; return 1. - smoothstep(w - a, w + a, abs(d)); }
      // The hall behind a window: ceiling strips, a polished floor, shop fronts, desks, columns, and people waiting or walking by.
      // Standing, on the way with a stride, seated on a bench, with a suitcase, in a dress, a child. rgb: colour, a: is somebody there.
      vec4 person(vec2 p, float k, float n){   // p: metres from the feet
        float kind = floor(n * 6.), small = step(4.5, kind), sits = kind == 2. ? 1. : 0., way = k > .76 ? 1. : -1., x = p.x * way;
        vec2 at = vec2(x, (p.y + sits * .42) / (mix(.92, .66, small) + .16 * k));
        float stride = kind == 1. || kind == 3. ? .3 * max(0., .8 - at.y) : 0., long_ = kind == 4. ? .13 * smoothstep(1.05, .45, at.y) : 0.;
        float legs = max(band(at.x - .085 - stride, .075), band(at.x + .085 + stride, .07)) * step(at.y, .85) * step(.42 * sits, at.y) * (1. - sits);
        if (sits > 0.) legs = max(band(at.y - .88, .085) * band(at.x - .24, .27), band(at.x - .45, .065) * band(at.y - .66, .24));
        float body = band(at.x, .17 + .05 * smoothstep(1.5, 1.25, at.y) + long_) * band(at.y - mix(1.15, .98, step(3.5, kind) * step(kind, 4.5)), mix(.34, .52, step(3.5, kind) * step(kind, 4.5)));
        float head = 1. - smoothstep(.1, .125, length((at - vec2(.02, 1.66)) * vec2(1.15, 1.))), hair = head * step(1.68 - .5 * (at.x - .02), at.y);
        float bag = kind == 3. ? max(band(x + .48, .16) * band(p.y - .36, .3), band(x + .36, .015) * band(p.y - .82, .16)) : 0.;
        float bench = sits * band(p.y - .4, .035) * band(x, .62);
        vec3 top = mix(mix(vec3(.72, .68, .6), vec3(.16, .3, .42), step(.3, fract(n * 37.))), vec3(.66, .27, .2), step(.72, fract(n * 37.))), low = mix(vec3(.11, .13, .18), vec3(.44, .38, .29), step(.6, fract(n * 91.)));
        vec3 c = mix(low, top, body); c = mix(c, mix(vec3(.62, .43, .31), vec3(.27, .17, .12), step(.4, fract(n * 53.))), head); c = mix(c, vec3(.06, .05, .045), hair); c = mix(c, vec3(.2, .22, .25), max(bag, bench * (1. - max(body, legs))));
        return vec4(c, max(max(max(body, legs), head), max(bag, bench)));
      }
      vec3 room(vec3 p, vec3 d, float y0, float y1){
        float depth = 11.;
        float tb = depth / max(-d.x, .05), ty = d.y > 0. ? (y1 - p.y) / max(d.y, 1e-4) : (y0 - p.y) / min(d.y, -1e-4);
        float t = min(tb, ty);
        vec3 q = p + d * t;
        float back = clamp((p.x - q.x) / depth, 0., 1.);
        vec3 c;
        if (ty < tb && d.y > 0.) c = mix(vec3(.5, .47, .42), vec3(1., .95, .84), band(fract(q.z / 3.2) - .5, .07) * band(fract(q.x / 2.4) - .5, .34));
        else if (ty < tb) c = mix(vec3(.36, .33, .29), vec3(.8, .74, .62), back * .4 + .5 * band(fract(q.z / 3.2) - .5, .1));
        else {
          float bay = floor(q.z / 4.3), k = hash(bay + y0), u = fract(q.z / 4.3), v = q.y - y0;
          c = mix(vec3(.46, .4, .33), vec3(.78, .7, .58), k);
          // A shop here, a desk with screens there, panelled wall between them.
          vec3 shop = mix(vec3(.62, .5, .36), k > .8 ? vec3(.34, .46, .47) : vec3(.55, .36, .28), .7);
          float shelf = band(fract(v * 1.9) - .5, .06), goods = hash(floor(u * 26.) + 31. * floor(v * 1.9) + bay);
          if (k > .55) c = mix(c, mix(shop * (.45 + .8 * goods), vec3(.95, .85, .68), shelf), band(u - .5, .42) * step(v, 2.7));
          else if (k < .25) { c = mix(c, vec3(.24, .19, .15), band(u - .5, .4) * step(v, 1.1)); c = mix(c, vec3(.55, .7, .78), band(fract(u * 4.) - .5, .3) * band(v - 1.45, .2)); }
          c = mix(c, vec3(1., .93, .78), band(v - 3.1, .16) * band(u - .5, .4));
          c *= .7 + .3 * smoothstep(y0, y0 + 1.6, q.y);
        }
        for (float i = 0.; i < 2.; i++) {
          float tp = (2.6 + 4.2 * i) / max(-d.x, .05); if (tp > t) break;
          vec3 at = p + d * tp; float cell = floor(at.z / 1.7 + i * .4), k = hash(cell * 1.3 + i * 7. + y0);
          if (k > .52) { vec4 one = person(vec2(at.z - (cell + .5 - i * .4 + .4 * (k - .75)) * 1.7, at.y - y0), k, hash(cell + 3. + y0)); c = mix(c, one.rgb * (.6 + .4 * smoothstep(0., 1.6, at.y - y0)), one.a); }
        }
        float tc = 5.5 / max(-d.x, .05);
        vec3 col = p + d * tc;
        if (tc < t) c = mix(c, vec3(.42, .4, .37), band(mod(col.z, 7.8) - 3.9, .28));
        return c;
      }
      // The sky and the airfield over the viewer's shoulder, as a pane mirrors them. Every pane hangs a hair out of line.
      vec3 mirrored(vec3 d, float z, float y){
        vec2 pane = floor(vec2(z / 2.6, y < 7.6 ? y / 3.6 : 4. + y / 4.3)); vec3 r = normalize(vec3(-d.x, d.y, d.z) + vec3(0., hash(pane.x + 5. * pane.y) - .5, hash(pane.x * 3. + pane.y) - .5) * vec3(0., .035, .05));
        float up = r.y + .03 * (texture2D(noiseMap, vec2(atan(r.z, r.x) * .9, .3)).r - .5);
        vec3 sky = mix(horizon, zenith, smoothstep(0., .75, sqrt(max(up, 0.))));
        sky = mix(sky, cloud, .75 * smoothstep(.48, .72, texture2D(noiseMap, r.zx / (max(up, 0.) + .22) * .11).r) * smoothstep(.0, .1, up));
        return mix(mix(horizon * vec3(.5, .52, .5), horizon * vec3(.24, .3, .2), smoothstep(-.05, -.004, up)), sky, smoothstep(-.004, .004, up));
      }
      void main(){
        vec4 c;
        vec3 d = normalize(vP - vEye);
        float z = vP.z, y = vP.y;
        if (vKind < .5) {
          // Board metres from its centre, then the canvas UV of the inner board.
          vec2 m = (vUv - .5) * vec2(${(A.w+6).toFixed(1)}, ${(A.h+6).toFixed(1)});
          vec2 st = m / vec2(${A.w.toFixed(1)}, ${A.h.toFixed(1)}) + .5;
          vec2 e = abs(m) - vec2(${(A.w/2).toFixed(2)}, ${(A.h/2).toFixed(2)});
          float outD = length(max(e, 0.));
          if (outD <= 0.) {
            // Rows flip open top to bottom: each row's text unfolds about its hinge line.
            float r = (${z[0].toFixed(4)} - st.y) / ${z[1].toFixed(4)};
            if (r > 0. && r < ${G.toFixed(1)}) {
              float k = clamp(flip * ${(G+2).toFixed(1)} - floor(r), 0., 1.);
              float f = fract(r) - .5;
              if (abs(f) > .5 * k) st.y = ${z[0].toFixed(4)} - (floor(r) + .02) * ${z[1].toFixed(4)};
              else st.y = ${z[0].toFixed(4)} - (floor(r) + .5 + f / max(k, .001)) * ${z[1].toFixed(4)};
            }
            c = texture2D(map, st, -.4);
            c.rgb *= .35 + .75 * lit;
          } else {
            // The board stands off the wall: a tight shadow and a little warm spill.
            c = vec4(.05, .025, .02, .55 * exp(-2.4 * outD));
          }
        } else if (vKind < 1.5) {
          float storey = y < 7.6 ? 0. : 1.;
          float y0 = storey > .5 ? 7.9 : .5, y1 = storey > .5 ? ${L.toFixed(1)} : 7.3;
          // By day the hall is dim against the sky in its panes; when that goes dark the lamps inside win.
          vec3 inside = pow(room(vP, d, y0, y1), vec3(1. + .35 * lampsOn)) * mix(.3, .98, lampsOn) * (.45 + .6 * lit);
          float f = mix(creole > .5 ? .26 : .44, .14, lampsOn); f += (1. - f) * pow(1. - min(1., -d.x), 5.);
          c.rgb = mix(inside, mirrored(d, z, y), f);
          // Paired sliding glass doors below the airport name, with a lit header and safety stripes.
          if (creole < .5 && abs(z) < 5.4 && y < 3.2) {
            float jamb = band(mod(z + .9, 1.8) - .9, .055);
            vec3 glass = mix(c.rgb, vec3(.05,.11,.13), .3);
            glass = mix(glass, vec3(.95,.61,.08), band(y - 1.57, .06));
            c.rgb = mix(glass, vec3(.85,.91,.93), max(jamb,band(y - 3.07,.12)));
          }
          c.a = lit;
        } else if (vKind < 2.5) {
          // Light from the hall and from the posts, on slabs that are never quite even, and the windows smeared in the polish of the concrete.
          float out_ = vP.x - ${I.toFixed(1)}, k = max(1., floor(abs(z) / ${E.step.toFixed(1)} + .5));
          c = vec4(0.);
          if (lampsOn > .01 && lit > .01) {
            vec2 off = vec2(vP.x - ${E.x.toFixed(1)}, abs(z) - k * ${E.step.toFixed(1)}); float grain = texture2D(noiseMap, vP.xz / 5.1).r * .6 + texture2D(noiseMap, vP.xz / 23.).r * .6, joint = max(band(mod(vP.x + 3., 6.) - 3., .03), band(mod(z + 3., 6.) - 3., .03));
            float post = k * ${E.step.toFixed(1)} < ${(l/2+2).toFixed(1)} ? pow(1. + dot(off, off) / ${(E.high**2).toFixed(1)}, -1.5) : 0.;
            vec3 base = vec3(1., .68, .34) * (.8 * post + .34 * exp(-out_ / 7.));
            vec3 up = normalize(vec3(d.x + .05 * (grain - .6), abs(d.y) + .012, d.z + .16 * (grain - .6)));
            float far = up.x < 0. ? out_ / -up.x : 1e4, rise = far * up.y;
            if (rise < ${L.toFixed(1)}) base += room(vec3(${I.toFixed(1)}, rise + .5, z + up.z * far), up, rise > 7.6 ? 7.9 : .5, rise > 7.6 ? ${L.toFixed(1)} : 7.3) * (.03 + .5 * pow(1. - abs(d.y), 4.)) * exp(-rise * .09);
            c.rgb = base * (.24 + .3 * grain) * (1. - .6 * joint) * lit * lampsOn * (1. - smoothstep(20., 35., out_)) * (1. - smoothstep(${(l/2-2).toFixed(1)}, ${(l/2+11).toFixed(1)}, abs(z)));
          }
        } else if (vKind < 5.5) {
          c = texture2D(signMap, vUv);
          c.rgb *= .45 + .55 * lit; c.a = lit;
        } else {
          // Canopy soffit: timber slats and downlights.
          vec3 wood = vec3(.34, .19, .11) * (.8 + .2 * step(.25, fract(vP.x * 3.)));
          float lamp = 1. - smoothstep(.1, .2, length(vec2(mod(z, 3.2) - 1.6, mod(vP.x, 2.6) - 1.3)));
          float pool = exp(-1.3 * length(vec2(mod(z, 3.2) - 1.6, mod(vP.x, 2.6) - 1.3)));
          c = vec4(wood + vec3(1., .78, .46) * (lamp + .35 * pool) * lit * (.35 + .65 * lampsOn), 1.);
        }
        bool light = vKind > 1.5 && vKind < 2.5;
        if (!light) c.rgb = mix(c.rgb, mix(fogColor, sunHaze, hazeK()), smoothstep(fogNear, fogFar, vFogDepth) * .8);
        gl_FragColor = c;
        #include <colorspace_fragment>
        if (!light) gl_FragColor.rgb *= c.a;
        ${n}
      }`})),V=new i(R,B);return V.frustumCulled=!1,V.userData.front=ee(e,u,l,I,L,H,p,B.uniforms.lit,g,v),V}var re=.42,X=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Z=(e,t)=>e+Math.random()*(t-e);function ie(e,t){let n=X(.185,.2,e)*(1-X(.29,.305,e)),r=1-n,i=X(.34,.62,e),a=X(t+.03,t+.16,e);return{all:1-X(.93,.985,e),sea:r*(.16+.84*i)*(1-.55*a),gulls:r*X(.42,.58,e)*(1-.4*a),wind:r*(.75-.5*i)*(1-.4*a),cabin:n,power:.2+.3*X(.45,t,e)*(1-a)+.5*X(t+.015,t+.04,e)*(1-X(t+.08,t+.14,e))-.1*a,near:.42*(.45+.55*X(.45,t-.03,e))*(1-.6*a)}}var Q=null;function $(){if(Q)return Q;let t=e.ctx,n=t.sampleRate,r=t.createBuffer(1,264e3,24e3),i=r.getChannelData(0);for(let e=0,t=0,n=0,r=0;e<i.length;e++){let a=Math.random()*2-1;t=.997*t+a*.099,n=.963*n+a*.2965,r=.57*r+a*1.0527,i[e]=(t+n+r+a*.1848)*.2}let a=t.createBuffer(1,12e4,24e3),o=a.getChannelData(0);for(let e=0;e<350;e++){let e=Math.floor(Math.random()*o.length),t=Z(900,3800),n=.05+.75*Math.random()**4,r=Z(60,260);for(let i=0;i<r*5;i++)o[(e+i)%o.length]+=n*Math.exp(-i/r)*(Math.sin(i/24e3*6.2832*t)*.6+(Math.random()-.5)*.8)}let s=t.createConvolver(),c=t.createBuffer(2,n,n);for(let e=0;e<2;e++){let t=c.getChannelData(e);for(let e=0,r=0;e<t.length;e++)r+=.25*(Math.random()*2-1-r),t[e]=r*Math.exp(-e/n*3.6)}return s.buffer=c,Q={noise:r,echo:s,rain:a}}function ae(t,n,r){let i=e.ctx,a=i.createGain(),o=i.createDynamicsCompressor();a.gain.value=0,o.connect(i.destination);let s=(e,t)=>{let n=i.createGain();return n.gain.value=e,n.connect(t),n},c=(e,t,n,r)=>{let a=i.createBiquadFilter();return a.type=e,a.frequency.value=t,a.Q.value=n,a.connect(r),a};a.connect(c(`highpass`,75,.5,o));let l=(e,t)=>{let n=i.createStereoPanner();return n.pan.value=e,n.connect(t),n},{noise:u,echo:d,rain:f}=$(),m=[],g=(e,t=u)=>{let n=i.createBufferSource();return n.buffer=t,n.loop=!0,n.connect(e),n.start(0,Z(0,t.duration-1)),m.push(n),n},_=s(0,a);g(c(`lowpass`,420,.3,s(.26,_)));let v=[-.55,.5].map(e=>{let t=l(e,_),n=s(0,t),r=s(0,t),a=c(`highpass`,900,.3,r);return g(c(`lowpass`,520,.5,n)),g(a),{thud:n,foam:r,wash:a,next:i.currentTime+Z(0,3)}});function y(e){let t=Math.max(e.next,i.currentTime)+.05,n=Z(.55,1),r=Z(1.2,2.1),a=Z(2.6,4.2);e.thud.gain.setTargetAtTime(.9*n,t,r/2.5),e.thud.gain.setTargetAtTime(.06,t+r,.8),e.foam.gain.setTargetAtTime(.1*n,t+r*.4,.4),e.foam.gain.setTargetAtTime(.62*n,t+r,.34),e.foam.gain.setTargetAtTime(.012,t+r+1,a/2.4),e.wash.frequency.setTargetAtTime(700,t+r,.1),e.wash.frequency.setTargetAtTime(2600,t+r+.7,a/2),e.next=t+r+a+Z(.4,3.6)}let b=s(0,a),x=[[330,-.3],[760,.35]].map(([e,t])=>{let n=s(.3,l(t,b)),r=c(`bandpass`,e,.9,n);return g(r),{g:n,f:r,hz:e}}),S=s(0,a);g(c(`lowpass`,260,.4,s(1.1,S))),g(c(`bandpass`,1100,.4,s(.1,S))),g(s(1.5,l(-.35,S)),f),g(s(1,l(.45,S)),f),g(c(`highpass`,2600,.3,s(.5,S)));let C=s(0,a);d.connect(C);function w(e,t,n,r,a){let o=i.createOscillator(),l=i.createOscillator(),u=s(0,a),d=c(`bandpass`,t*2.1,1.1,u),f=i.createOscillator(),p=s(t*.035,o.frequency);o.type=`sawtooth`,l.type=`triangle`,f.type=`triangle`,f.frequency.value=Z(34,52),f.connect(p),p.connect(l.frequency);for(let[r,i]of[[o,1],[l,2.01]])r.frequency.setValueAtTime(t*.72*i,e),r.frequency.exponentialRampToValueAtTime(t*i,e+n*.22),r.frequency.setValueAtTime(t*i,e+n*.45),r.frequency.exponentialRampToValueAtTime(t*.7*i,e+n),r.connect(d);u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(r,e+Math.min(.05,n*.25)),u.gain.setValueAtTime(r,e+n*.5),u.gain.exponentialRampToValueAtTime(1e-4,e+n);for(let t of[o,l,f])t.start(e),t.stop(e+n+.02);o.onended=()=>u.disconnect()}let T=i.currentTime+1;function E(){let e=i.currentTime+.1,t=Z(0,1),n=Z(-.9,.9),r=l(n,C),a=c(`lowpass`,5200-3300*t,.3,r),o=s(.35+.5*t,d);r.pan.linearRampToValueAtTime(Math.max(-1,Math.min(1,n+Z(-.5,.5))),e+3),a.connect(o);let u=.34*(1-.75*t),f=Z(880,1180),p=e;for(let e=Math.random()<.6?1+Math.round(Z(0,1)):0;e>0;e--){let e=Z(.42,.7);w(p,f*Z(.97,1.08),e,u,a),p+=e+Z(.08,.2)}for(let e=0,t=Math.round(Z(3,8));e<t;e++)w(p,f*(1.04-e*.012)*Z(.98,1.02),Z(.12,.16),u*(1-e*.07),a),p+=Z(.2,.25)+e*.006;setTimeout(()=>{r.disconnect(),o.disconnect()},(p-e+3)*1e3),T=p+Z(.8,4.5)}let D=c(`lowpass`,16e3,.3,s(1,a)),O=h(t,i,D),k=0,A=0,j=!0,M=setInterval(()=>{if(i.state!==`running`)return;let t=i.currentTime,r=ie(k,n),o=(e,n,r=.35)=>p(e,n,t,r),s=e.on&&j&&!e.flying?r.all:0;if(o(a.gain,re*s,s?.5:.15),O.set(r.power,.35*(1-r.cabin),s>0,r.near),o(D.frequency,r.cabin>.5?480:16e3,.12),s){o(_.gain,r.sea*.95),o(b.gain,r.wind*.5),o(S.gain,r.cabin*.17,.12),o(C.gain,r.gulls);for(let e of v)t>e.next-.3&&y(e);for(let{g:e,f:t,hz:n}of x)Math.random()<.12&&(o(e.gain,Z(.12,.6),1.1),o(t.frequency,n*Z(.7,1.5),1.4));t>T&&(r.gulls>.1?E():T=t+.5)}},100);return e.wake(),r.addEventListener(`abort`,()=>{clearInterval(M),a.disconnect(),o.disconnect(),O.close();for(let e of m)e.stop()},{once:!0}),{at(t){A<n&&t>=n&&t-A<.2&&e.playing&&!e.flying&&O.hit(`tires`),k=A=t},seen(e){j=e}}}export{J as a,j as c,v as d,U as i,y as l,$ as n,ne as o,H as r,A as s,ae as t,S as u};