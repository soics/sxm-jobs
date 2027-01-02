const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./rain-sound-Bu7hq-_-.js","./main-De5kgyPR.js"])))=>i.map(i=>d[i]);
import{A as e,Ar as t,At as n,B as r,Bn as i,C as a,Cr as o,D as s,Dr as c,Dt as l,E as u,Er as d,Et as f,F as p,Fn as m,Fr as h,Ft as g,Gt as _,Hn as v,In as y,Ir as b,It as x,Jn as S,Jt as C,K as w,Kt as T,L as E,Ln as D,Lt as O,M as k,Mr as A,Mt as j,N as M,Nr as N,Nt as P,O as F,Or as I,Ot as ee,P as te,Pr as ne,R as re,Rn as ie,Rt as ae,S as L,Sr as oe,St as R,T as se,Tr as ce,U as z,Ut as le,V as ue,Vn as de,Vt as B,W as fe,Wt as V,X as H,Xn as pe,Y as me,Zn as he,_ as U,_r as ge,_t as _e,a as W,an as ve,at as ye,br as be,bt as xe,c as Se,cr as Ce,en as we,f as Te,fr as Ee,g as De,gr as Oe,h as ke,hr as Ae,ht as je,in as G,ir as Me,it as K,j as Ne,jr as q,jt as Pe,k as J,kr as Y,kt as Fe,l as Ie,lr as Le,mr as Re,nt as ze,pt as Be,q as Ve,qn as He,sr as Ue,tr as We,tt as Ge,ur as Ke,vr as qe,vt as Je,w as Ye,wr as Xe,x as Ze,xt as Qe,y as $e,yr as et,yt as tt,zn as nt,zt as rt}from"./rain-sound-Bu7hq-_-.js";import{t as it}from"./main-De5kgyPR.js";function at(e,t){let{cols:n,rows:r,x0:i,x1:a,z0:o,z1:s,scale:c}=e,l=Float32Array.from(t,e=>Math.max(e*c,.35)),u=(a-i)/(n-1),d=(s-o)/(r-1);return{cols:n,rows:r,x0:i,x1:a,z0:o,z1:s,dx:u,dz:d,data:l,at:(e,t)=>{let c=Math.min(n-1.001,Math.max(0,(e-i)/u)),f=Math.min(r-1.001,Math.max(0,(t-o)/d)),p=c|0,m=f|0,h=c-p,g=f-m,_=m*n+p,v=l[_]+(l[_+1]-l[_])*h,y=l[_+n]+(l[_+n+1]-l[_+n])*h;return e<i||e>a||t<o||t>s?.35:v+(y-v)*g}}}function ot({a:e,b:t,elevation:n,width:r}){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),a=[(t[0]-e[0])/i,(t[1]-e[1])/i],o=[-a[1],a[0]];return{a:e,d:a,r:o,length:i,elevation:n,width:r,yaw:Math.atan2(-a[0],-a[1]),world:(t,r,i=0)=>[e[0]+a[0]*t+o[0]*r,n+i,e[1]+a[1]*t+o[1]*r],local:(t,r,i)=>[(t-e[0])*a[0]+(i-e[1])*a[1],(t-e[0])*o[0]+(i-e[1])*o[1],r-n]}}var st=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function ct(e,t,n){return(r,i)=>{let a=e.at(r,i);for(let e of t){let[t,n]=e.local(r,0,i),o=Math.hypot(Math.max(-60-t,0,t-e.length-60),n);a=e.elevation+(a-e.elevation)*st(e.width/2+45,e.width/2+170,o)}return n?Math.min(a,.5+n(r,i)):a}}function lt(e,t){let n=({x0:e,x1:t,z0:n,z1:r},i,a)=>Math.min(i-e,t-i,a-n,r-a),r=e=>.35-.23*Math.min(1,Math.max(0,e)/200),i=e.squares.find(e=>e.x0!==t.rect.x0);return(a,o)=>{let s=n(t.rect,a,o);return s>0?t.inland(a,o)*r(s):Math.max(0,e.inland(a,o)-21)*r(n(i,a,o)+200)}}function ut(e,t,n){let{x0:r,z0:i,dx:a,dz:o}=e,s=[a*8,o*8],c=e.cols*2+2,l=e.rows*2+2,u=new Float32Array(c*l).fill(NaN),d=Math.floor((n.x0-r)/s[0]),f=Math.ceil((n.x1-r)/s[0]),p=Math.floor((n.z0-i)/s[1]),m=Math.ceil((n.z1-i)/s[1]),h=(e,n)=>{let s=n*c+e,l=u[s];return l!==l&&(u[s]=l=t(r+e*a/2,i+n*o/2)),l};return(n,c)=>{if(!(n>r&&c>i&&n<e.x1&&c<e.z1))return t(n,c);let l=Math.floor((n-r)/s[0]),u=Math.floor((c-i)/s[1]),g=l>=d&&l<f&&u>=p&&u<m?1:2,_=(n-r)/a*2/g,v=(c-i)/o*2/g,y=Math.floor(_),b=Math.floor(v),x=_-y,S=v-b,C=(e,t)=>h((y+e)*g,(b+t)*g);return x+S<=1?C(0,0)*(1-x-S)+C(1,0)*x+C(0,1)*S:C(1,1)*(x+S-1)+C(0,1)*(1-x)+C(1,0)*(1-S)}}var dt=e=>e>240?e-180:e/4;function ft(e,t,n,r){let i=Math.min(Math.max(e,n-.45),e+3.2);return{floor:i,h:Math.max(2.7,e+r-i),down:i-Math.min(t,e)+.6}}function pt(e,t,n,r,i,a,o,s){let c=e(t-r*a+i*o,n-i*a-r*o),l=e(t+r*a+i*o,n+i*a-r*o),u=e(t+r*a-i*o,n+i*a+r*o),d=e(t-r*a-i*o,n-i*a+r*o),f=e(t,n),p=(l+u-c-d)/(4*a),m=(u+d-c-l)/(4*o);return{...ft(f,Math.min(c,l,u,d),Math.max(c,l,u,d),s),middle:f,gx:r*p-i*m,gz:i*p+r*m}}function mt(e,t,n){let r=e=>Math.abs(e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0))/2,{ring:i}=e.buildings.filter(e=>e[1]===`terminal`).map(e=>{let t=[];for(let n=0;n<e[2].length;n+=2)t.push([e[2][n],e[2][n+1]]);return{ring:t,height:e[0]}}).reduce((e,t)=>r(t.ring)>r(e.ring)?t:e),a=i.reduce((e,t)=>[e[0]+t[0]/i.length,e[1]+t[1]/i.length],[0,0]),[,o]=t.local(a[0],0,a[1]),s=[-t.r[0]*Math.sign(o),-t.r[1]*Math.sign(o)],c=null;i.forEach((e,t)=>{let n=i[(t+1)%i.length],r=Math.hypot(n[0]-e[0],n[1]-e[1]);if(r<1)return;let o=[(n[1]-e[1])/r,-(n[0]-e[0])/r],l=[(e[0]+n[0])/2,(e[1]+n[1])/2];o[0]*(l[0]-a[0])+o[1]*(l[1]-a[1])<0&&(o=[-o[0],-o[1]]);let u=(o[0]*s[0]+o[1]*s[1])*r;(!c||u>c.score)&&(c={score:u,len:r,n:o,mid:l})});let l=c.mid[0]+c.n[0]*5,u=c.mid[1]+c.n[1]*5;return{x:l,z:u,y:n(l,u),n:c.n,wall:c.len}}var ht={sxm:{side:1,scale:1,keys:[[0,-7200,1250,[58,-72,30],[0,10,-4]],[12,-5600,1e3,[50,-76,30],[0,6,-3]],[17,-4900,880,[19,-30,8],[0,34,0]],[21,-4350,770,[10,6,6],[2,200,-8]],[30,-3080,470,[-9,30,6],[-6,330,-26]],[32.5,-2780,400,[-11,8,6],[-5,210,-16]],[36,-2380,308,[-13,-50,7],[-1,14,-2]],[42,-1750,200,[13,-52,4],[0,0,0]],[49,-1100,110,[44,-16,9],[0,2,0]],[55,-650,60,[42,-36,3],[0,1,0]],[60,-390,34,[28,-60,4],[0,0,0]],[66,-110,15,[20,-40,6],[0,0,0]],[71,70,5,[32,-54,13],[0,0,0]],[74,140,2,[45,-76,13],[0,0,0]],[80,270,0,[29,-68,4],[0,0,0]],[82.25,307,0,[8,-78,4],[0,2,1]],[83.75,328.5,0,[0,-74,5],[-3,0,1]]]},sfg:{side:-1,scale:.5,keys:[[0,-5600,950,[58,-72,34],[0,10,-4]],[12,-4500,780,[50,-76,32],[0,6,-3]],[17,-3870,670,[19,-30,8],[0,34,0]],[21,-3420,585,[10,6,6],[2,200,-8]],[30,-2320,355,[-9,30,6],[-6,330,-26]],[32.5,-2100,312,[-11,8,6],[-5,210,-16]],[36,-1810,256,[-13,-50,8],[-1,14,-2]],[42,-1350,175,[14,-50,2],[0,0,0]],[49,-950,105,[34,-20,4],[0,2,0]],[55,-650,66,[42,-30,6],[0,1,0]],[60,-470,44,[44,-42,8],[0,0,0]],[66,-230,20,[30,-48,8],[0,0,0]],[71,-40,6,[32,-54,13],[0,0,0]],[74,30,2,[45,-76,13],[0,0,0]],[80,130,0,[29,-68,5],[0,0,0]],[82.25,164.8,0,[8,-78,5],[0,2,1]],[83.75,187.2,0,[0,-74,6],[-3,0,1]]]}};function gt(e,t){let n=t.map((n,r)=>n.map((n,i)=>{let a=Math.max(r-1,0),o=Math.min(r+1,t.length-1),s=(t[o][i]-t[a][i])/(e[o]-e[a]);if(a===r||o===r)return s;if((n-t[a][i])*(t[o][i]-n)<=0)return 0;let c=3*Math.min(Math.abs(n-t[a][i])/(e[r]-e[a]),Math.abs(t[o][i]-n)/(e[o]-e[r]));return Math.sign(s)*Math.min(Math.abs(s),c)}));return(r,i)=>{let a=0;for(;a<e.length-2&&r>e[a+1];)a++;let o=e[a+1]-e[a],s=Math.min(1,Math.max(0,(r-e[a])/o)),c=s*s,l=c*s;for(let e=0;e<i.length;e++)i[e]=(2*l-3*c+1)*t[a][e]+(l-2*c+s)*o*n[a][e]+(-2*l+3*c)*t[a+1][e]+(l-c)*o*n[a+1][e];return i}}function _t(e,t,n,r){let i=ht[e],{side:a,scale:o}=i,[s,c,l]=t.local(n.x,n.y+10.5,n.z),[u,d]=[n.n[0]*t.d[0]+n.n[1]*t.d[1],n.n[0]*t.r[0]+n.n[1]*t.r[1]],f=[],p=[],m=(e,t,n,r,i)=>{f.push(e),p.push([t,n,...r,...i])};for(let[e,t,n,s,c]of i.keys){let i=n+r;m(e,t,n,[t+s[1]*o,s[0]*a*o,i+s[2]*o],[t+c[1]*o,c[0]*a*o,i+c[2]*o])}let h=e===`sxm`?400:260,g=(e,t)=>[s+u*e,c+d*e,l+t],[_,v]=g(120,0),y=h+18,b=Math.hypot(y-s,c);m(89.5,h+5.4,0,[...(e=>[y+(y-s)/b*e,-c/b*e])(66),17],[y+(s-y)*.22,c*.22,-5]),m(93.25,h+31.2,0,[(h+_)/2,v/2,46],[s,c,l]),m(97.75,h+48.9,0,g(62,9),[s,c,l]),m(100,h+55,0,g(26,-1),[s,c,l]);let x=gt(f,p),S=Array(8);return(e,n)=>{x(e*100,S);let i=t.world(S[0],0,S[1]+r),a=t.world(S[2],S[3],S[4]),o=t.world(S[5],S[6],S[7]);for(let e=0;e<3;e++)n[e]=i[e],n[e+3]=a[e],n[e+6]=o[e];return n}}function vt(e,t,n){if(t<e[0][0])return!0;for(let r=1;r<e.length;r++){let[i,a]=e[r-1],[o,s]=e[r];if(t<=o&&o>i)return n<a+(s-a)*(t-i)/(o-i)}return n<e.at(-1)[1]}var yt=4.5,bt=.25,xt=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},St=e=>(1-.55*xt(.75,.79,e)*(1-xt(.87,.92,e)))/9;function Ct(e,t,n,r){for(let i=r;i>1e-6;i-=.02){let r=Math.min(.02,i),a=St(e),o=Math.max(-a,Math.min(a,(n-e)*yt/2));t+=(o-t)*(1-Math.exp(-2*yt*r)),e+=t*r}return Math.abs(n-e)<2e-5&&Math.abs(t)<5e-4?[n,0]:[Math.max(0,Math.min(1,e)),t]}function wt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new a(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l}},envmap:{envMap:{value:null},envMapRotation:{value:new l},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new a(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new a(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0},uvTransform:{value:new l}},sprite:{diffuse:{value:new a(0xffffff)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}}},Et={basic:{uniforms:N([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:N([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new a(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:N([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new a(0)},specular:{value:new a(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:N([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new a(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:N([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new a(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:N([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:N([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:N([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:N([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:N([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:N([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new l},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:N([Z.common,Z.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:N([Z.lights,Z.fog,{color:{value:new a(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Et.physical={uniforms:N([Et.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l},sheen:{value:0},sheenColor:{value:new a(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l},attenuationDistance:{value:0},attenuationColor:{value:new a(0)},specularColor:{value:new a(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Dt={r:0,b:0,g:0},Ot=new ee,kt=new l;kt.set(-1,0,0,0,1,0,0,0,1);function At(e,t,n,r,i,o){let s=new a(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new Fe(new ke(1,1,1),new pe({name:`BackgroundCubeMaterial`,uniforms:ce(Et.backgroundCube.uniforms),vertexShader:Et.backgroundCube.vertexShader,fragmentShader:Et.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ot.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(kt),u.material.toneMapped=Ye.getTransfer(i.colorSpace)!==S,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new Fe(new T(2,2),new pe({name:`BackgroundMaterial`,uniforms:ce(Et.background.uniforms),vertexShader:Et.background.vertexShader,fragmentShader:Et.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(i.colorSpace)!==S,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(Dt,q(e)),n.buffers.color.setClear(Dt.r,Dt.g,Dt.b,r,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function jt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Mt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Nt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(h(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&h(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&h(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function Pt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _,s=new l,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=d(e,t,0)},this.setState=function(t,o,s){let l=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||l===null||l.length===0||a&&!p)a?d(null):u();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=d(l,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ft=class extends o{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new F(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ke(5,5,5),i=new pe({name:`CubemapFromEquirect`,uniforms:ce(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Fe(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Je),new u(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},It=256,Lt=3,Rt=20,zt=256,Bt=16,Vt=3,Ht=new et,Ut=new a,Wt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new u(1,10,null),this._boxMesh=new Fe(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ht}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let d=s.autoClear,f=s.autoClearColor,p=s.autoClearDepth,m=s.autoClearStencil,h=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,h===null&&(e.background=s.getClearColor(Ut));let g=new u(n,r,l);return g.position.copy(o),g.update(s,e),s.autoClear=d,s.autoClearColor=f,s.autoClearDepth=p,s.autoClearStencil=m,e.background=h,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(It,Y(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?It:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gt(e,!1,!1),n=Math.log2(e)-Lt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qt(),this._integrationMaterial=Jt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Bt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Vt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(zt*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Gt(e,t,n){return new Ft(e,{minFilter:tt,generateMipmaps:t,type:H,colorSpace:Qe,depthBuffer:n})}function Kt(e,t,n){return new pe({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function qt(){return Kt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zt}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jt(){return Kt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bt}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yt(){return Kt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rt}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Xt(){return Kt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zt(){return Kt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ft(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Wt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Wt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function $t(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&b(`WebGLRenderer: `+e+` extension not supported.`),t}}}function en(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ce:Ue)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function tn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function rn(e,t,n){let r=new WeakMap,i=new be;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ne(h,p,m,u);g.type=fe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new qe(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function an(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var on={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sn(e,t,n,r,i,a){let s=new o(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new U;d.setAttribute(`position`,new z([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new z([0,2,0,0,2,0],2));let f=new D({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new Fe(d,f),h=new le(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=s.width,n=s.height;x.length>0&&c===null&&(c=new o(t,n,{type:H,depthBuffer:!1,stencilBuffer:!1}),l=new o(t,n,{type:H,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new p(t,n),a===!0&&(u.format=te,u.type=Ee)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=s,r=c;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,f.defines={},Ye.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=on[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var cn=new Me,ln=new p(1,1),un=new s(1),dn=new Ne,fn=new e,pn=new F,mn=[],hn=[],gn=new Float32Array(16),_n=new Float32Array(9),vn=new Float32Array(4);function yn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mn[i];if(a===void 0&&(a=new Float32Array(i),mn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sn(e,t){let n=hn[t];n===void 0&&(n=new Int32Array(t),hn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bn(n,t))return;e.uniform2fv(this.addr,t),xn(n,t)}}function Tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bn(n,t))return;e.uniform3fv(this.addr,t),xn(n,t)}}function En(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bn(n,t))return;e.uniform4fv(this.addr,t),xn(n,t)}}function Dn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xn(n,t)}else{if(bn(n,r))return;vn.set(r),e.uniformMatrix2fv(this.addr,!1,vn),xn(n,r)}}function On(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xn(n,t)}else{if(bn(n,r))return;_n.set(r),e.uniformMatrix3fv(this.addr,!1,_n),xn(n,r)}}function kn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xn(n,t)}else{if(bn(n,r))return;gn.set(r),e.uniformMatrix4fv(this.addr,!1,gn),xn(n,r)}}function An(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bn(n,t))return;e.uniform2iv(this.addr,t),xn(n,t)}}function Mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bn(n,t))return;e.uniform3iv(this.addr,t),xn(n,t)}}function Nn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bn(n,t))return;e.uniform4iv(this.addr,t),xn(n,t)}}function Pn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bn(n,t))return;e.uniform2uiv(this.addr,t),xn(n,t)}}function In(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bn(n,t))return;e.uniform3uiv(this.addr,t),xn(n,t)}}function Ln(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bn(n,t))return;e.uniform4uiv(this.addr,t),xn(n,t)}}function Rn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function zn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Rn(ln):cn,n.setTexture2D(t||a,i)}function Bn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fn,i)}function Vn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Rn(un):pn,n.setTextureCube(t||a,i)}function Hn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dn,i)}function Un(e){switch(e){case 5126:return Cn;case 35664:return wn;case 35665:return Tn;case 35666:return En;case 35674:return Dn;case 35675:return On;case 35676:return kn;case 5124:case 35670:return An;case 35667:case 35671:return jn;case 35668:case 35672:return Mn;case 35669:case 35673:return Nn;case 5125:return Pn;case 36294:return Fn;case 36295:return In;case 36296:return Ln;case 35678:case 36198:case 36298:case 36306:case 35682:return zn;case 35679:case 36299:case 36307:return Bn;case 35680:case 36300:case 36308:case 36293:return Vn;case 36289:case 36303:case 36311:case 36292:return Hn}}function Wn(e,t){e.uniform1fv(this.addr,t)}function Gn(e,t){let n=yn(t,this.size,2);e.uniform2fv(this.addr,n)}function Kn(e,t){let n=yn(t,this.size,3);e.uniform3fv(this.addr,n)}function qn(e,t){let n=yn(t,this.size,4);e.uniform4fv(this.addr,n)}function Jn(e,t){let n=yn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Yn(e,t){let n=yn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Xn(e,t){let n=yn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Zn(e,t){e.uniform1iv(this.addr,t)}function Qn(e,t){e.uniform2iv(this.addr,t)}function $n(e,t){e.uniform3iv(this.addr,t)}function er(e,t){e.uniform4iv(this.addr,t)}function tr(e,t){e.uniform1uiv(this.addr,t)}function nr(e,t){e.uniform2uiv(this.addr,t)}function rr(e,t){e.uniform3uiv(this.addr,t)}function ir(e,t){e.uniform4uiv(this.addr,t)}function ar(e,t,n){let r=this.cache,i=t.length,a=Sn(n,i);bn(r,a)||(e.uniform1iv(this.addr,a),xn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Rn(ln):cn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function or(e,t,n){let r=this.cache,i=t.length,a=Sn(n,i);bn(r,a)||(e.uniform1iv(this.addr,a),xn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fn,a[e])}function sr(e,t,n){let r=this.cache,i=t.length,a=Sn(n,i);bn(r,a)||(e.uniform1iv(this.addr,a),xn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Rn(un):pn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cr(e,t,n){let r=this.cache,i=t.length,a=Sn(n,i);bn(r,a)||(e.uniform1iv(this.addr,a),xn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dn,a[e])}function lr(e){switch(e){case 5126:return Wn;case 35664:return Gn;case 35665:return Kn;case 35666:return qn;case 35674:return Jn;case 35675:return Yn;case 35676:return Xn;case 5124:case 35670:return Zn;case 35667:case 35671:return Qn;case 35668:case 35672:return $n;case 35669:case 35673:return er;case 5125:return tr;case 36294:return nr;case 36295:return rr;case 36296:return ir;case 35678:case 36198:case 36298:case 36306:case 35682:return ar;case 35679:case 36299:case 36307:return or;case 35680:case 36300:case 36308:case 36293:return sr;case 36289:case 36303:case 36311:case 36292:return cr}}var ur=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Un(t.type)}},dr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lr(t.type)}},fr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pr=/(\w+)(\])?(\[|\.)?/g;function mr(e,t){e.seq.push(t),e.map[t.id]=t}function hr(e,t,n){let r=e.name,i=r.length;for(pr.lastIndex=0;;){let a=pr.exec(r),o=pr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mr(n,l===void 0?new ur(s,e,t):new dr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fr(s),mr(n,e)),n=e}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _r(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vr=37297,yr=0;function br(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xr=new l;function Sr(e){Ye._getMatrix(xr,Ye.workingColorSpace,e);let t=`mat3( ${xr.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case S:return[t,`sRGBTransferOETF`];default:return h(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Cr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+br(e.getShaderSource(t),r)}return i}function wr(e,t){let n=Sr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Tr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Er(e,t){let n=Tr[t];return n===void 0?(h(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Dr=new et;function Or(){return Ye.getLuminanceCoefficients(Dr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Dr.x.toFixed(4)}, ${Dr.y.toFixed(4)}, ${Dr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function kr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Mr).join(`
`)}function Ar(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function jr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Mr(e){return e!==``}function Nr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ir(e){return e.replace(Fr,Lr)}function Lr(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ir(n)}var Rr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zr(e){return e.replace(Rr,Br)}function Br(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Vr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Hr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ur(e){return Hr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Wr={302:`ENVMAP_MODE_REFRACTION`};function Gr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Wr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Kr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function qr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Kr[e.combine]||`ENVMAP_BLENDING_NONE`}function Jr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ur(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Gr(n),d=qr(n),f=kr(n),p=Ar(a),m=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Mr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Mr).join(`
`),_.length>0&&(_+=`
`)):(g=[Vr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Mr).join(`
`),_=[Vr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:Er(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,wr(`linearToOutputTexel`,n.outputColorSpace),Or(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Mr).join(`
`)),o=Ir(o),o=Nr(o,n),o=Pr(o,n),s=Ir(s),s=Nr(s,n),s=Pr(s,n),o=zr(o),s=zr(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=_r(i,i.VERTEX_SHADER,y),S=_r(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=Cr(i,x,`vertex`),n=Cr(i,S,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):h(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new gr(i,m),T=jr(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,vr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var Yr=0,Xr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zr(e),t.set(e,n)),n}},Zr=class{constructor(e){this.id=Yr++,this.code=e,this.usedTimes=0}};function Qr(e){return e===1030||e===37490||e===36285}function $r(e,t,n,r,i,a){let o=new Be,s=new Xr,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,g){let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&h(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=Et[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,R=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,z=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,B=i.iridescence>0,fe=i.sheen>0,V=i.transmission>0,H=ce&&!!i.anisotropyMap,pe=z&&!!i.clearcoatMap,me=z&&!!i.clearcoatNormalMap,he=z&&!!i.clearcoatRoughnessMap,U=le&&!!i.diffuseRoughnessMap,ge=B&&!!i.iridescenceMap,_e=B&&!!i.iridescenceThicknessMap,W=fe&&!!i.sheenColorMap,ve=fe&&!!i.sheenRoughnessMap,ye=!!i.specularMap,be=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=V&&!!i.transmissionMap,Ce=V&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,ke=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,je={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?Ae.length-1:null,envMapSize:te?Ae[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Qr(i.normalMap.format),metalnessMap:R,roughnessMap:se,anisotropy:ce,anisotropyMap:H,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:le,diffuseRoughnessMap:U,dispersion:ue,retroreflection:de,iridescence:B,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:fe,sheenColorMap:W,sheenRoughnessMap:ve,specularMap:ye,specularColorMap:be,specularIntensityMap:xe,transmission:V,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:H&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:W&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(i.sheenRoughnessMap.channel),specularMapUv:ye&&p(i.specularMap.channel),specularColorMapUv:be&&p(i.specularColorMap.channel),specularIntensityMapUv:xe&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&Ye.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=f[e.type],n;if(t){let e=Et[t];n=Le.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Jr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ei(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ti(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ni(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ri(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ti),r.length>1&&r.sort(t||ni),i.length>1&&i.sort(t||ni)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ii(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ri,e.set(t,[i])):n>=r.length?(i=new ri,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ai(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new et,color:new a};break;case`SpotLight`:n={position:new et,direction:new et,color:new a,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new et,color:new a,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new et,skyColor:new a,groundColor:new a};break;case`RectAreaLight`:n={color:new a,position:new et,halfWidth:new et,halfHeight:new et}}return e[t.id]=n,n}}}function oi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var si=0;function ci(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function li(e){let t=new ai,n=oi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new et);let i=new et,a=new ee,o=new ee;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ci);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=si++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ui(e){let t=new li(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function di(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ui(e),t.set(n,[a])):r>=i.length?(a=new ui(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var fi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pi=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mi=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],hi=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],gi=new ee,_i=new et,vi=new et;function yi(e,t,n){let r=new w,i=new qe,a=new qe,c=new be,l=new Pe,u=new j,d={},f=n.maxTextureSize,g={0:1,1:0,2:2},_=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:fi,fragmentShader:pi}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new U;y.setAttribute(`position`,new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fe(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(h(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],g=d.shadow;if(g===void 0){h(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let y=g.getFrameExtents();i.multiply(y),a.copy(g.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/y.x),i.x=a.x*y.x,g.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/y.y),i.y=a.y*y.y,g.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=b,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(d.isPointLight){h(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new o(i.x,i.y,{format:m,type:H,minFilter:Je,magFilter:Je,generateMipmaps:!1}),g.map.texture.name=d.name+`.shadowMap`,g.map.depthTexture=new p(i.x,i.y,fe),g.map.depthTexture.name=d.name+`.shadowMapDepth`,g.map.depthTexture.format=M,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=O,g.map.depthTexture.magFilter=O}else d.isPointLight?(g.map=new Ft(i.x),g.map.depthTexture=new s(i.x,Re)):(g.map=new o(i.x,i.y),g.map.depthTexture=new p(i.x,i.y,Re)),g.map.depthTexture.name=d.name+`.shadowMap`,g.map.depthTexture.format=M,this.type===1?(g.map.depthTexture.compareFunction=b?518:515,g.map.depthTexture.minFilter=Je,g.map.depthTexture.magFilter=Je):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=O,g.map.depthTexture.magFilter=O);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==i.x||g.map.height!==i.y)&&g.map.setSize(i.x,i.y);let x=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();d.isPointLight!==!0&&g.updateMatrices(d,l);let S=g.camera.layers.mask&0xfffffffe?g.camera.layers:l.layers;for(let t=0;t<x;t++){let i=g.getCamera(t);if(d.isPointLight){let e=g.camera,n=g.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_i.setFromMatrixPosition(d.matrixWorld),e.position.copy(_i),vi.copy(e.position),vi.add(mi[t]),e.up.copy(hi[t]),e.lookAt(vi),e.updateMatrixWorld(),n.makeTranslation(-_i.x,-_i.y,-_i.z),gi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(gi,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);c.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),_.viewport(c)}r=g.getFrustum(t),E(n,l,i,d,S,this.type)}g.isPointLightShadow!==!0&&this.type===3&&C(g,l),g.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,g)};function C(n,r){let a=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new o(i.x,i.y,{format:m,type:H}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bi(e,t){function n(){let t=!1,n=new be,r=null,i=new be(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=de[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new r,c=new i,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new a(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(ee)[1]),P=F>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new be().fromArray(re),L=new be().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),se(e.DEPTH_TEST),s.setFunc(3),pe(!1),me(1),se(e.CULL_FACE),V(0);function se(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function ce(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function z(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return g!==t&&(e.useProgram(t),g=t,!0)}let B={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};B[103]=e.MIN,B[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function V(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(ce(e.BLEND),_=!1);else if(_===!1&&(se(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(B[n],B[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function H(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?V(0):V(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),U(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function me(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function he(t){t!==A&&(P&&e.lineWidth(t),A=t)}function U(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ge(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+N-1),te!==t&&(e.activeTexture(t),te=t)}function W(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+N-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function ve(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ae(t){return f[t]===void 0?e.getParameter(t):f[t]}function je(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function G(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Me(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function K(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function q(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},te=null,ne={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new a(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ae.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:se,disable:ce,bindFramebuffer:z,drawBuffers:le,useProgram:ue,setBlending:V,setMaterial:H,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:U,setScissorTest:ge,activeTexture:_e,bindTexture:W,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:K,uniformBlockBinding:Ne,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:G,viewport:Me,reset:q}}function xi(e,n,r,a,o,s,l){let u=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new qe,p=new WeakMap,m=new Set,g,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return b?new OffscreenCanvas(e,t):c(`canvas`)}function C(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=S(n,a));let o=t?S(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),h(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&h(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(t,r,i,a,o,s=!1){if(t!==null){if(e[t]!==void 0)return e[t];h(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let c;a&&(c=n.get(`EXT_texture_norm16`),c||h(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?R:Ye.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&n.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,h(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);a.get(e).__ref=t,v.add(t),y.register(e,t,t)}function M(e){let t=a.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function N(e){F(e.target)}function P(e){ee(e.target)}function F(e){e.removeEventListener(`dispose`,N),M(e),ne(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ee(e){e.removeEventListener(`dispose`,P),M(e),ie(e)}function ne(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=_.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&_.delete(n)}a.remove(e)}function re(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=_.get(r);delete i[n.__cacheKey],l.memory.textures--}function ie(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&F(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),a.remove(i[t])}a.remove(t)}let oe=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let i=a.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)h(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)h(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(i,t,n);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+n)}function z(t,n){let i=a.get(t);t.version>0&&i.__version!==t.version?me(i,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+n)}let le={[i]:e.REPEAT,[L]:e.CLAMP_TO_EDGE,[x]:e.MIRRORED_REPEAT},ue={[O]:e.NEAREST,[rt]:e.NEAREST_MIPMAP_NEAREST,[ae]:e.NEAREST_MIPMAP_LINEAR,[Je]:e.LINEAR,[xe]:e.LINEAR_MIPMAP_NEAREST,[tt]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function B(t,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&h(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,le[r.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,le[r.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,le[r.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ue[r.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ue[r.minFilter]),r.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,de[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=n.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function V(e,t,n){return Math.floor(Math.floor(e/n)/t)}function H(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=V(r.start,n.width,4),c=V(t.start,n.width,4);r.start<=i+1&&a===c&&V(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(n,i,c){let l=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(l=e.TEXTURE_3D);let u=fe(n,i),d=i.source;r.bindTexture(l,n.__webglTexture,e.TEXTURE0+c);let f=a.get(d);if(d.version!==f.__version||u===!0){if(r.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Ye.getPrimaries(Ye.workingColorSpace),n=i.colorSpace===``?null:Ye.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===n?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let n=C(i.image,!1,o.maxTextureSize);n=Se(i,n);let a=s.convert(i.format,i.colorSpace),p=s.convert(i.type),g=D(i.internalFormat,a,p,i.normalized,i.colorSpace,i.isVideoTexture);B(l,i);let _,v=i.mipmaps,y=i.isVideoTexture!==!0,b=f.__version===void 0||u===!0,x=d.dataReady,S=A(i,n);if(i.isDepthTexture)g=k(i.format===te,i.type),b&&(y?r.texStorage2D(e.TEXTURE_2D,1,g,n.width,n.height):r.texImage2D(e.TEXTURE_2D,0,g,n.width,n.height,0,a,p,null));else if(i.isDataTexture){if(v.length>0){y&&b&&r.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,a,p,_.data):r.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,a,p,_.data);i.generateMipmaps=!1}else y?(b&&r.texStorage2D(e.TEXTURE_2D,S,g,n.width,n.height),x&&H(i,n,a,p)):r.texImage2D(e.TEXTURE_2D,0,g,n.width,n.height,0,a,p,n.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){y&&b&&r.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,n.depth);for(let o=0,s=v.length;o<s;o++)if(_=v[o],i.format!==1023){if(a!==null){if(y){if(x){if(i.layerUpdates.size>0){let n=t(_.width,_.height,i.format,i.type);for(let t of i.layerUpdates){let i=_.data.subarray(t*n/_.data.BYTES_PER_ELEMENT,(t+1)*n/_.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,t,_.width,_.height,1,a,i)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,0,_.width,_.height,n.depth,a,_.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,o,g,_.width,_.height,n.depth,0,_.data,0,0)}else h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,0,_.width,_.height,n.depth,a,p,_.data):r.texImage3D(e.TEXTURE_2D_ARRAY,o,g,_.width,_.height,n.depth,0,a,p,_.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{y&&b&&r.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],i.format===1023?y?x&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,a,p,_.data):r.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,a,p,_.data):a===null?h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,a,_.data):r.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(i.isDataArrayTexture){if(y){if(b&&r.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,n.width,n.height,n.depth),x){if(i.layerUpdates.size>0){let o=t(n.width,n.height,i.format,i.type);for(let t of i.layerUpdates){let i=n.data.subarray(t*o/n.data.BYTES_PER_ELEMENT,(t+1)*o/n.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,t,n.width,n.height,1,a,p,i)}i.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,a,p,n.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,g,n.width,n.height,n.depth,0,a,p,n.data)}else if(i.isData3DTexture)y?(b&&r.texStorage3D(e.TEXTURE_3D,S,g,n.width,n.height,n.depth),x&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,a,p,n.data)):r.texImage3D(e.TEXTURE_3D,0,g,n.width,n.height,n.depth,0,a,p,n.data);else if(i.isFramebufferTexture){if(b){if(y)r.texStorage2D(e.TEXTURE_2D,S,g,n.width,n.height);else{let t=n.width,i=n.height;for(let n=0;n<S;n++)r.texImage2D(e.TEXTURE_2D,n,g,t,i,0,a,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let t=e.canvas;if(t.hasAttribute(`layoutsubtree`)||t.setAttribute(`layoutsubtree`,`true`),n.parentNode!==t){t.appendChild(n),m.add(i),t.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},t.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,n);else{let t=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,t,r,i,n)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=Ce(v[0]);r.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,a,p,_):r.texImage2D(e.TEXTURE_2D,t,g,a,p,_);i.generateMipmaps=!1}else if(y){if(b){let t=Ce(n);r.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,a,p,n)}else r.texImage2D(e.TEXTURE_2D,0,g,a,p,n);w(i)&&i.mipmapsAutoUpdate===!0&&T(l),f.__version=d.version,i.onUpdate&&i.onUpdate(i)}n.__version=i.version}function me(t,n,i){if(n.image.length!==6)return;let c=fe(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let u=a.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(e.TEXTURE0+i);let t=Ye.getPrimaries(Ye.workingColorSpace),a=n.colorSpace===``?null:Ye.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(n.image[e],!0,o.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=Se(n,m[e]);let g=m[0],_=s.convert(n.format,n.colorSpace),v=s.convert(n.type),y=D(n.internalFormat,_,v,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,E=A(n,g);B(e.TEXTURE_CUBE_MAP,n);let O;if(n.isDepthTexture){if(y=k(n.format===te,n.type),x){if(b)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(f){b&&x&&r.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,g.width,g.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let i=0;i<O.length;i++){let a=O[i];n.format===1023?b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,v,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,_,v,a.data):_===null?h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,a.data)}}}else{if(O=n.mipmaps,b&&x){O.length>0&&E++;let t=Ce(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,_,v,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,_,v,m[t].data);for(let n=0;n<O.length;n++){let i=O[n].image[t].image;b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,_,v,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,m[t]);for(let n=0;n<O.length;n++){let i=O[n];b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,v,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,_,v,i.image[t])}}}w(n)&&n.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function he(t,n,i,o,c,l){let d=s.convert(i.format,i.colorSpace),f=s.convert(i.type),p=D(i.internalFormat,d,f,i.normalized,i.colorSpace),m=a.get(n),h=a.get(i);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),i=Math.max(1,n.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?r.texImage3D(c,l,p,t,i,n.depth,0,d,f,null):r.texImage2D(c,l,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),ye(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,ve(n)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,l),r.bindFramebuffer(e.FRAMEBUFFER,null)}function U(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),l=D(a.internalFormat,o,c,a.normalized,a.colorSpace);ye(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,n,i){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?z(n.depthTexture,0):ce(n.depthTexture,0);let l=s.__webglTexture,d=ve(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)ye(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)ye(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let n=a.get(t),i=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)ge(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(n.__webglFramebuffer[0],t,0):ge(n.__webglFramebuffer,t,0)}else if(i){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),U(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),U(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let W=[];function ve(e){return Math.min(o.maxSamples,e.samples)}function ye(e){let t=a.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function be(e){let t=l.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ye.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&h(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=oe;return e>=o.maxTextures&&h(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?pe(i,t,n):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?pe(i,t,n):r.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=z,this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&he(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&_e(t)},this.setupRenderTarget=function(t){let n=t.texture,i=a.get(t),o=a.get(n);t.addEventListener(`dispose`,P),j(t);let c=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=c.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,l.memory.textures++),u){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)i.__webglFramebuffer[t][r]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=c.length;t<n;t++){let n=a.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&ye(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),l=D(r.internalFormat,a,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),U(i.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),B(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)he(i.__webglFramebuffer[r][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,a);else he(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);w(n)?T(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=c.length;n<o;n++){let o=c[n],s=a.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(l,s.__webglTexture),B(l,o),he(i.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,l,0),w(o)&&T(l)}r.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(a,o.__webglTexture),B(a,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)he(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,a,r);else he(i.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);w(n)?T(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,i=t.length;n<i;n++){let i=t[n];if(w(i)&&i.mipmapsAutoUpdate===!0){let t=E(e),n=a.get(i).__webglTexture;r.bindTexture(t,n),T(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let n=t.textures,i=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let t=a.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,o,0,0,i,o,s,e.NEAREST),d===!0&&(W.length=0,W.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&W.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,W))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let i=a.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):F(t))}v.clear(),m.clear()}}function Si(e,t){function n(n,r=``){let i,a=Ye.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ci=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ti=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ue(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pe({vertexShader:Ci,fragmentShader:wi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new T(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ei=class extends r{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,m=null,g=null,_=typeof XRWebGLBinding<`u`,v=new Ti,y={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new qe,E=null,D=null,O=new V;O.viewport=new be;let k=new V;k.viewport=new be;let A=[O,k],j=new Te,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Xe,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Xe,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Xe,C[e]=t),t.getHandSpace()};function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,P=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),m=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&h(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&h(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?m:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?te:M,a=b.stencil?Ee:Re);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new o(f.textureWidth,f.textureHeight,{format:G,type:Ke,depthTexture:new p(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new o(m.framebufferWidth,m.framebufferHeight,{format:G,type:Ke,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(N!==j.near||P!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),N=j.near,P=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ne(j,i);for(let e=0;e<a.length;e++)ne(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),re(e,j,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=we*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||m!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(j)},this.getCameraTexture=function(e){return y[e]};let ie=null;function ae(t,i){if(u=i.getViewerPose(l||a),g=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new V,o.layers.enable(n),o.viewport=new be,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&_){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new ue,y[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}let L=new wt;L.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Di=new ee,Oi=new l;Oi.set(-1,0,0,0,1,0,0,0,1);function ki(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,q(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Di.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Oi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ai(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,_));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=g(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?h(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):h(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function v(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:v}}var ji=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function Ni(){return Mi===null&&(Mi=new k(ji,16,16,m,H),Mi.name=`DFG_LUT`,Mi.minFilter=Je,Mi.magFilter=Je,Mi.wrapS=L,Mi.wrapT=L,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Pi=class{constructor(e={}){let{canvas:t=d(),context:n=null,depth:r=!0,stencil:i=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:g=Ke}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=s;let v=g,b=new Set([ve,y,nt]),x=new Set([Ke,Re,ge,Ee,Ae,Oe]),S=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},E=null,D=null,O=[],k=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,N=!1,P=null,F=null,te=null,re=null;this._outputColorSpace=He;let ie=0,ae=0,L=null,R=-1,se=null,ce=new be,z=new be,le=null,ue=new a(0),de=0,B=t.width,fe=t.height,V=1,pe=null,me=null,he=new be(0,0,B,fe),U=new be(0,0,B,fe),_e=!1,W=new w,ye=new Ve,xe=!1,Se=!1,Ce=new ee,we=new et,Te=new be,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function je(){return L===null?V:1}let G=n;function Me(e,n){return t.getContext(e,n)}let K,Ne,q,Pe,J,Y,Fe,Ie,Le,ze,Be,Ue,We,Ge,qe,Je,Xe,Ze,Qe,$e,rt,it,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),G===null){let t=`webgl2`;if(G=Me(t,e),G===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),I(`WebGLRenderer: `+e.message),e}function ot(){K=new $t(G),K.init(),rt=new Si(G,K),Ne=new Nt(G,K,e,rt),q=new bi(G,K),Ne.reversedDepthBuffer&&m&&q.buffers.depth.setReversed(!0),F=G.createFramebuffer(),te=G.createFramebuffer(),re=G.createFramebuffer(),Pe=new nn(G),J=new ei,Y=new xi(G,K,q,J,Ne,rt,Pe),Fe=new Qt(M),Ie=new Tt(G),it=new jt(G,Ie),Le=new en(G,Ie,Pe,it),ze=new an(G,Le,Ie,it,Pe),Ze=new rn(G,Ne,Y),qe=new Pt(J),Be=new $r(M,Fe,K,Ne,it,qe),Ue=new ki(M,J),We=new ii,Ge=new di(K),Xe=new At(M,Fe,q,ze,_,l),Je=new yi(M,ze,Ne),at=new Ai(G,Pe,Ne,q),Qe=new Mt(G,K,Pe),$e=new tn(G,K,Pe),Pe.programs=Be.programs,M.capabilities=Ne,M.extensions=K,M.properties=J,M.renderLists=We,M.shadowMap=Je,M.state=q,M.info=Pe}v!==1009&&(j=new sn(v,t.width,t.height,c,r,i));let st=new Ei(M,G);this.xr=st,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=K.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=K.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(e){e!==void 0&&(V=e,this.setSize(B,fe,!1))},this.getSize=function(e){return e.set(B,fe)},this.setSize=function(e,n,r=!0){st.isPresenting?h(`WebGLRenderer: Can't change size while VR device is presenting.`):(B=e,fe=n,t.width=Math.floor(e*V),t.height=Math.floor(n*V),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(B*V,fe*V).floor()},this.setDrawingBufferSize=function(e,n,r){B=e,fe=n,V=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){h(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),q.viewport(ce.copy(he).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(U)},this.setScissor=function(e,t,n,r){e.isVector4?U.set(e.x,e.y,e.z,e.w):U.set(e,t,n,r),q.scissor(z.copy(U).multiplyScalar(je()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){q.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=b.has(t)}if(e){let e=L.texture.type,t=x.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,G.clearBufferuiv(G.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,G.clearBufferiv(G.COLOR,0,C))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Xe.dispose(),We.dispose(),Ge.dispose(),Y.dispose(),J.dispose(),Fe.dispose(),ze.dispose(),Le.dispose(),it.dispose(),at.dispose(),Be.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,_t),st.removeEventListener(`sessionend`,vt),yt.stop()};function ct(e){e.preventDefault(),A(`WebGLRenderer: Context Lost.`),N=!0}function lt(){A(`WebGLRenderer: Context Restored.`),N=!1;let e=Pe.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;ot(),Pe.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ut(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),J.remove(e)}function pt(e){let t=J.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);q.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Le.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Ie.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*je()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*je()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(K.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=J.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),xe===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),D=Ge.get(n),D.init(t),k.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),P!==null&&P.updateLights(D.state.lightsArray),Se=this.localClippingEnabled,xe=qe.init(this.clippingPlanes,Se),xe===!0&&qe.setGlobalState(this.clippingPlanes,t),P!==null&&Je.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),D=k.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=J.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}K.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new wt;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,st.setAnimationLoop(e),e===null?yt.stop():yt.start()},st.addEventListener(`sessionstart`,_t),st.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(N===!0)return;P!==null&&P.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=j!==null&&(L===null||n)&&j.begin(M,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,L),D=Ge.get(e,k.length),D.init(t),D.state.textureUnits=Y.getTextureUnits(),k.push(D),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):W.setFromProjectionMatrix(Ce,oe,t.reversedDepth),Se=this.localClippingEnabled,xe=qe.init(this.clippingPlanes,Se),E=We.get(e,O.length),E.init(),O.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,M.sortObjects)}bt(e,t,0,M.sortObjects),E.finish(),P!==null&&P.updateLights(D.state.lightsArray),M.sortObjects===!0&&E.sort(pe,me),ke=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ke&&Xe.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&qe.beginShadows();let i=D.state.shadowsArray;if(Je.render(i,e,t),xe===!0&&qe.endShadows(),(r&&j.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);ke&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(E,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),ke&&Xe.render(e),xt(E,e,t)}L!==null&&ae===0&&(Y.updateMultisampleRenderTarget(L),Y.updateRenderTargetMipmap(L)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),it.resetDefaultState(),R=-1,se=null,k.pop(),k.length>0?(D=k[k.length-1],Y.setTextureUnits(D.state.textureUnits),xe===!0&&qe.setGlobalState(M.clippingPlanes,D.state.camera)):D=null,O.pop(),E=O.length>0?O[O.length-1]:null,P!==null&&P.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:W;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=ze.update(e),a=e.material;a.visible&&E.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:W;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,Te.z,s,t)}}else a.visible&&E.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),xe===!0&&qe.setGlobalState(M.clippingPlanes,n),r&&q.viewport(ce.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=K.has(`EXT_color_buffer_half_float`)||K.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new o(1,1,{generateMipmaps:!0,type:e?H:Ke,minFilter:tt,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],s=r.viewport||ce;a.setSize(s.z*M.transmissionResolutionScale,s.w*M.transmissionResolutionScale);let c=M.getRenderTarget(),l=M.getActiveCubeFace(),u=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ue),de=M.getClearAlpha(),de<1&&M.setClearColor(0xffffff,.5),M.clear(),ke&&Xe.render(n);let d=M.toneMapping;M.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),xe===!0&&qe.setGlobalState(M.clippingPlanes,r),Ct(e,n,r),Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a),K.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,X(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a))}M.setRenderTarget(c,l,u),M.setClearColor(ue,de),f!==void 0&&(r.viewport=f),M.toneMapping=d}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&X(o,t,n,s,l,c)}}function X(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Z(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=De);let r=J.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Be.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,M),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),kt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Z(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=J.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=J.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=De),Y.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ye.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=J.get(r),y=D.state.lights;if(xe===!0&&(Se===!0||e!==se)){let t=e===se&&r.id===R;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Z(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Dt(r,t,i,s,h):Et(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(q.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==R&&(R=r.id,w=!0),C||se!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(G,`projectionMatrix`,e.projectionMatrix),O.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(G,we.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&O.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(G,`sunShadowMap`,y.state.sunShadowMap,Y),y.state.directionalShadowMap.length>0&&O.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,Y),y.state.spotShadowMap.length>0&&O.setValue(G,`spotShadowMap`,y.state.spotShadowMap,Y),y.state.pointShadowMap.length>0&&O.setValue(G,`pointShadowMap`,y.state.pointShadowMap,Y)),i.isSkinnedMesh){O.setOptional(G,i,`bindMatrix`),O.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(G,`boneTexture`,e.boneTexture,Y))}i.isBatchedMesh&&(O.setOptional(G,i,`batchingTexture`),O.setValue(G,`batchingTexture`,i._matricesTexture,Y),O.setOptional(G,i,`batchingIdTexture`),O.setValue(G,`batchingIdTexture`,i._indirectTexture,Y),O.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(G,`batchingColorTexture`,i._colorsTexture,Y));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Ni()),w){if(O.setValue(G,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&It(k,E),a&&r.fog===!0&&Ue.refreshFogUniforms(k,a),Ue.refreshMaterialUniforms(k,r,V,fe,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=T,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}gr.upload(G,Ot(v),k,Y)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gr.upload(G,Ot(v),k,Y),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(G,`center`,i.center),O.setValue(G,`modelViewMatrix`,i.modelViewMatrix),O.setValue(G,`normalMatrix`,i.normalMatrix),O.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=J.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),J.get(e.texture).__webglTexture=t,J.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=J.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=J.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),z.copy(e.scissor),le=e.scissorTest,q.viewport(ce),q.scissor(z),q.setScissorTest(le),R=-1;return}if(o.__webglFramebuffer===void 0)Y.setupRenderTarget(e);else if(o.__hasExternalTextures)Y.rebindTextures(e,J.get(e.texture).__webglTexture,J.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&J.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Y.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=J.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Y.useMultisampledRTT(e)===!1?J.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),z.copy(e.scissor),le=e.scissorTest}else ce.copy(he).multiplyScalar(V).floor(),z.copy(U).multiplyScalar(V).floor(),le=_e;if(n!==0&&(r=F),q.bindFramebuffer(G.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(ce),q.scissor(z),q.setScissorTest(le),i){let r=J.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=J.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=J.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}R=-1};function Rt(e){let t=J.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(G.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=L===null?null:J.get(L).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=L===null?null:J.get(L).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ne(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Y.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(Y.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Y.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(Y.setTexture2D(t,0),v=G.TEXTURE_2D),q.activeTexture(G.TEXTURE0),q.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(G.UNPACK_ROW_LENGTH),b=q.getParameter(G.UNPACK_IMAGE_HEIGHT),x=q.getParameter(G.UNPACK_SKIP_PIXELS),S=q.getParameter(G.UNPACK_SKIP_ROWS),C=q.getParameter(G.UNPACK_SKIP_IMAGES);q.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(G.UNPACK_SKIP_PIXELS,l),q.pixelStorei(G.UNPACK_SKIP_ROWS,u),q.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=J.get(e),r=J.get(t),h=J.get(n.__renderTarget),g=J.get(r.__renderTarget);q.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||J.has(e)){let n=J.get(e),r=J.get(t);q.bindFramebuffer(G.READ_FRAMEBUFFER,te),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(G.UNPACK_ROW_LENGTH,y),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(G.UNPACK_SKIP_PIXELS,x),q.pixelStorei(G.UNPACK_SKIP_ROWS,S),q.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){J.get(e).__webglFramebuffer===void 0&&Y.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Y.setTextureCube(e,0):e.isData3DTexture?Y.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Y.setTexture2DArray(e,0):Y.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){ie=0,ae=0,L=null,q.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};function Fi(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new U;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ii(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ii(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ii(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new De(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Li(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,zi(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>zi(e,c,l));return h.setIndex(u),h}function Ri(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function zi(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var Bi=[`#eceeec`,`#eceeec`,`#eceeec`,`#eceeec`,`#b9bfc4`,`#b9bfc4`,`#b9bfc4`,`#737b82`,`#4c5359`,`#24282d`,`#24282d`,`#a3211d`,`#7d2723`,`#2a4d74`,`#5b8fb9`,`#b8a88a`,`#2f5548`,`#d3a12c`];function Vi(e,t){let n=e.index?e.toNonIndexed():e,r=n.attributes.position.count,i=new a(t),o=new Float32Array(r*3);for(let e=0;e<r;e++)i.toArray(o,e*3);return n.setAttribute(`color`,new z(o,3)),n.deleteAttribute(`uv`),n}var Hi={car:{L:2.15,W:1.76,body:[[-2.15,.42,.8,.7],[-2.08,.3,.93,.82],[-1.5,.24,.99,.88],[.9,.24,.95,.88],[1.55,.24,.86,.86],[2.02,.3,.74,.8],[2.15,.4,.62,.66]],front:[1.02,.3],back:[-1.72,-1.12],roof:1.45,posts:[.43]},suv:{L:2.2,W:1.84,body:[[-2.2,.5,.95,.78],[-2.12,.38,1.06,.88],[-1.4,.32,1.1,.92],[.9,.32,1.08,.92],[1.7,.32,1.02,.9],[2.1,.38,.9,.84],[2.2,.48,.74,.7]],front:[1.05,.42],back:[-2.06,-1.85],roof:1.7,posts:[.3,.62]},van:{L:2.5,W:1.88,body:[[-2.5,.42,1.1,.86],[-2.44,.32,1.18,.93],[-1.6,.28,1.2,.94],[1.5,.28,1.18,.94],[2.1,.3,1.08,.92],[2.42,.34,.92,.86],[2.5,.44,.76,.74]],front:[2,1.2],back:[-2.46,-2.36],roof:2.14,posts:[.25,.5,.74]},pickup:{L:2.6,W:1.84,body:[[-2.6,.5,.98,.84],[-2.54,.4,1.06,.9],[-1.6,.36,1.07,.92],[1,.34,1.07,.92],[1.95,.34,1.02,.9],[2.48,.4,.9,.84],[2.6,.5,.74,.7]],front:[1,.42],back:[-.95,-.82],roof:1.74,posts:[.42]},hatch:{L:1.8,W:1.64,body:[[-1.8,.42,.86,.72],[-1.75,.32,1,.8],[-1.2,.24,1.03,.82],[.85,.24,.99,.82],[1.35,.24,.9,.8],[1.7,.3,.78,.75],[1.8,.4,.64,.62]],front:[1.18,.44],back:[-1.72,-1.5],roof:1.5,posts:[.42]},jeep:{L:1.9,W:1.7,body:[[-1.9,.5,1.04,.8],[-1.86,.4,1.1,.84],[-1.3,.38,1.12,.85],[.6,.38,1.12,.85],[1.55,.4,1.08,.8],[1.84,.44,1.04,.76],[1.9,.5,.96,.72]],front:[.66,.5],back:[-1.84,-1.8],roof:1.78,posts:[.36]}},Ui=[.25,.57,.67,.78,.94,1],Wi=`#1d2b33`;function Gi(e,t){let{L:n,W:r,body:i,front:a,back:o,roof:s,posts:c}=Hi[e],l=[],u=t>1,d=t?i:i.filter((e,t)=>t!==1&&t!==5),f=t?c:[],p=(e,t)=>{let n=new U,r=[];for(let[t,n,i,a]of e)r.push(...t,...n,...i,...t,...i,...a);n.setAttribute(`position`,new z(r,3)),n.computeVertexNormals(),l.push(Vi(n,t))},m=([e,t,n,r])=>[[-r*.9,t],[-r,t+.14],[-r,n-.13],[-r*.88,n],[r*.88,n],[r,n-.13],[r,t+.14],[r*.9,t]].map(([t,n])=>[e,n,t]),h=new U,g=d.flatMap(m),_=[];for(let e=0;e<d.length-1;e++)for(let t=0;t<8;t++){let n=e*8+t,r=e*8+(t+1)%8;_.push(n,r,n+8,r,r+8,n+8)}for(let[e,t]of[[0,!1],[(d.length-1)*8,!0]])for(let n=1;n<7;n++)_.push(e,...t?[e+n,e+n+1]:[e+n+1,e+n]);h.setAttribute(`position`,new z(g.flat(),3)),h.setIndex(_),h.computeVertexNormals(),l.push(Vi(h,`#ffffff`));let v=e=>{let t=1;for(;t<d.length-1&&d[t][0]<e;)t++;let n=d[t-1],r=d[t],i=(e-n[0])/(r[0]-n[0]);return n[2]+(r[2]-n[2])*i-.04},y=r*.43,b=r*.36,x=(e,t,n)=>e+(t-e)*n,S=(e,t,n)=>{let r=x(o[0],a[0],e),i=x(o[1],a[1],e);return[x(r,i,n),x(v(r),s-.07,n),t*x(y,b,n)]},C=[],w=[],T=[0,.05,...f.flatMap(e=>[e-.022,e+.022]),.955,1];for(let e of[-1,1])for(let t=0;t<T.length-1;t++){let[n,r]=e>0?[T[t],T[t+1]]:[T[t+1],T[t]];(t%2?w:C).push([S(n,e,0),S(r,e,0),S(r,e,1),S(n,e,1)])}for(let[e,t]of[[1,1],[0,-1]]){let n=(n,r)=>{let[i,a]=S(e,1,r);return[i,a,t*n*x(y,b,r)]};for(let[e,t,r]of[[1,.9,C],[.9,-.9,w],[-.9,-1,C]])r.push([n(e,0),n(t,0),n(t,1),n(e,1)])}let[E]=S(1,1,1),[D]=S(0,1,1),O=s-.07,k=b-.1,A=[[D,O,b],[E,O,b],[E,O,-b],[D,O,-b]],j=[[D+.12,s,k],[E-.14,s,k],[E-.14,s,-k],[D+.12,s,-k]];C.push(j);for(let e=0;e<4;e++)C.push([A[e],A[(e+1)%4],j[(e+1)%4],j[e]]);if(p(C,`#ffffff`),p(w,Wi),e===`pickup`&&p([[[-2.44,1.085,.74],[-1.05,1.085,.74],[-1.05,1.085,-.74],[-2.44,1.085,-.74]]],`#24282b`),e===`jeep`)for(let[e,r,i]of[[.35,.2,`#1a1c1e`],[.19,.22,`#858c92`]])l.push(Vi(new J(e,e,r,t?12:7).rotateZ(Math.PI/2).translate(-n-.1,.92,0),i));let M=(e,t,n,r,i,a,o=.34)=>l.push(Vi(new Ze(e,t).rotateY(a>0?0:Math.PI).translate(n,o,r),i));for(let e of[-n*.62,n*.64])for(let n of[-1,1]){let i=n*r/2;if(!t)M(.4,7,e,i+n*.02,`#1f2123`,n,.36);else{if(M(.41,14,e,i+n*.006,`#101214`,n,.37),M(.33,14,e,i+n*.022,`#1a1c1e`,n),M(.2,u?12:8,e,i+n*.034,`#858c92`,n),u)for(let t=0;t<5;t++){let r=t*1.2566;M(.05,5,e+Math.cos(r)*.125,i+n*.042,`#3a3f43`,n,.34+Math.sin(r)*.125)}l.push(Vi(new J(.33,.33,.22,10,1,!0).rotateX(Math.PI/2).translate(e,.34,n*(r/2-.12)),`#17191b`))}}if(l.push(Vi(new ke(n*2-.1,.02,r+.04).translate(0,.03,0),`#232526`)),!t){for(let e of[-1,1])p([[[n+.01,.5,e*.74],[n+.01,.5,e*.42],[n+.01,.64,e*.42],[n+.01,.64,e*.74]]],`#f3f4ee`);for(let e of[-1,1])p([[[-n-.01,.6,e*.74],[-n-.01,.6,e*.5],[-n-.01,.78,e*.5],[-n-.01,.78,e*.74]]],`#a5161b`);return Li(Fi(l))}let N=d.at(-2),P=d[1],F=x(N[1],N[2],.74),I=x(P[1],P[2],.72);for(let t of[-1,1])l.push(Vi(new ke(.16,.13,.36).rotateY(-t*.32).translate(n-.1,F-.02,t*N[3]*.72),`#f3f4ee`),Vi(new ke(.12,e===`car`?.14:.3,.2).rotateY(t*.3).translate(-n+.075,I,t*P[3]*.8),`#a5161b`));if(l.push(Vi(new ke(.06,.16,.74).translate(n-.012,F-.06,0),`#15191c`),Vi(new ke(.03,.12,.42).translate(-n+0,I-.14,0),`#dfe5e6`)),u){for(let e of[-1,1]){let t=e*r/2;for(let n of[...f,.92]){let r=x(o[0],a[0],n)-.32;l.push(Vi(new ke(.17,.035,.03).translate(r,v(r)-.16,t+e*.012),`#8d9398`))}l.push(Vi(new ke(+n,.07,.03).translate(0,d[2][1]+.06,t+e*.002),`#23272a`));for(let n of f){let r=x(o[0],a[0],n);l.push(Vi(new ke(.014,.5,.012).translate(r,v(r)-.34,t+e*.001),`#33383c`))}l.push(Vi(new ke(.13,.12,.2).translate(a[0]-.16,v(a[0])+.13,e*(y+.13)),`#ffffff`))}for(let[e,t]of[[n-.02,N[1]+.06],[-n+.02,P[1]+.06]])l.push(Vi(new ke(.1,.13,r*.82).translate(e,t,0),`#2a2e31`))}return Li(Fi(l))}function Ki(e){return e.onBeforeCompile=e=>{e.vertexShader=`varying float glaze, runs;
`+e.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
      #ifdef USE_INSTANCING_COLOR
      { float painted = step(.99, min(color.r, min(color.g, color.b))); runs = step(1.5, instanceColor.r);
        vColor.rgb = mix(color.rgb, instanceColor.rgb - vec3(2. * runs, 0., 0.), painted); glaze = painted > .5 ? .34 : distance(color.rgb, vec3(${new a(Wi).toArray().map(e=>e.toFixed(4)).join()})) < .002 ? 1. : 0.; }
      #else
      glaze = runs = 0.;
      #endif`),e.fragmentShader=`varying float glaze, runs;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      { vec3 look = normalize(vViewPosition), n = normalize(normal), up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
        float edge = pow(1. - max(dot(look, n), 0.), 3.), high = dot(reflect(-look, n), up);
        vec3 sky = mix(vec3(.16, .17, .15), mix(vec3(.78, .84, .88), vec3(.3, .46, .68), smoothstep(.1, .8, high)), smoothstep(-.06, .1, high));
        outgoingLight = mix(outgoingLight, sky, glaze * (.16 + .74 * edge)); }
      #include <opaque_fragment>
      gl_FragColor.a -= .08 * runs;`)},e}var qi=`uniform vec3 keyDir; varying float vDark;
  void main(){
    vec3 key = normalize(keyDir), up = normalize(instanceMatrix[1].xyz), at = (instanceMatrix * vec4(position, 1.)).xyz; float d = dot(key, up), h = (position.y - .04) * length(instanceMatrix[1].xyz);
    vec4 mv = viewMatrix * vec4(at - up * h - (key - up * d) * h / max(d, .37), 1.);
    vDark = 1. - smoothstep(200., 320., -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;function Ji({L:e,W:t,body:n,front:r,back:i,roof:a}){let o=[],s=[],c=n[3][2],l=(e,t,n,r,i,a,c,l)=>{let u=o.length/3,d=(e,t,n,r)=>s.push(u+e,u+t,u+n,u+e,u+n,u+r);for(let[s,u,d,f]of[[e,t,n,r],[i,a,c,l]])o.push(s,f,-d,u,f,-d,u,f,d,s,f,d);d(4,5,6,7);for(let e=0;e<4;e++)d(e,(e+1)%4,4+(e+1)%4,4+e)};return l(-e,e,t/2,.04,-e,e*.97,t/2,c),l(i[0],r[0],t*.43,c-.04,i[1],r[1],t*.36,a),new U().setAttribute(`position`,new z(o,3)).setIndex(s)}function Yi(e,t,n){let r=[],i=[],a=[];for(let e of[-1,1])for(let t of[-1,0,1])for(let[o,s]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])t?r.push(t*(n+.055),t>0?.68:.74,e*.6):r.push(n+11*s,.065,e*.6+o*(.26+1.65*s)),i.push(o,s),a.push(t);let o=e(new U);o.setAttribute(`position`,new z(r,3)),o.setAttribute(`uv`,new z(i,2)),o.setAttribute(`kind`,new z(a,1));let s=e(new pe({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute float kind; varying vec2 q; varying float lamp, strength;
      void main(){
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position,1.);
        q = uv; lamp = kind;
        strength = 1. - smoothstep(300.,850.,-mv.z);
        if(kind != 0.){
          q.y = 2.*q.y-1.;
          vec3 axis = (modelViewMatrix * instanceMatrix)[0].xyz;
          strength *= smoothstep(-.22,.18,kind*dot(axis,normalize(-mv.xyz)));
          mv.xy += q * max(.42*length(axis),-.0032*mv.z);
        }
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec2 q; varying float lamp, strength;
      void main(){
        float glow = lamp == 0. ? .32*(1.-smoothstep(.05,1.,abs(q.x)))*(1.-q.y)
          : exp(-dot(q,q)*6.) + .16*(1.-smoothstep(.12,1.,length(q)));
        gl_FragColor = vec4(lamp < 0. ? vec3(1.,.026,.008) : vec3(1.,.96,.84),glow*strength);
      }`}));s.forceSinglePass=!0;let c=e(new K(o,s,0));return c.instanceMatrix=t.instanceMatrix,c.count=t.count,c.renderOrder=903,c.frustumCulled=c.visible=!1,t.add(c),c}var Xi=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)};function Zi(e,t,n,r,i){let a=(t*e+n*r)%e;return[i?e-a:a,Math.min(1,Math.min(a,e-a)/7)]}function Qi(e,t){let n=0;for(let r=0;r<e.length;r+=5){let i=e[r+2]-e[r],a=e[r+3]-e[r+1],o=e[r+4],s=Math.hypot(i,a)||1;n+=s*(o>2.9?2:1),n<80||(n=0,t(e[r+2]-a/s*(o+.8),e[r+3]+i/s*(o+.8),r,i/s,a/s))}}function $i(e,t,n,r){let i=new Map,a=(e,t)=>e*1024+t,o=Vi(new J(.068,.126,7.4,5,1,!0).translate(0,-3.89,1.06),`#59646c`),s=Vi(new ke(.087,.095,1.14).rotateX(.22).translate(0,-.12,.55),`#707b80`),c=Vi(new ke(.32,.15,.68),`#acb3b7`),l=Vi(new ke(.27,.055,.56).translate(0,-.09,0),`#e5efee`),u=e.keep(Li(Fi([o,s,c,l])));for(let e of[o,s,c,l])e.dispose();let d=0;Qi(t.places.streets,(e,t,n,r,o)=>{let s=a(Math.floor(e/420),Math.floor(t/420));i.has(s)||i.set(s,[]),d=Math.max(d,i.get(s).push({x:e,z:t,yaw:-Math.atan2(o,r)}))});let f=e.keep(new K(u,n,9*d));f.name=`street lights`,f.frustumCulled=f.visible=!1,r.add(f);let p=new B;return t=>{let n=Math.floor(t.x/420),r=Math.floor(t.z/420);f.count=0;for(let o=n-1;o<=n+1;o++)for(let n=r-1;n<=r+1;n++){let r=i.get(a(o,n));if(r)for(let n of r){let{x:r,z:i,yaw:a}=n;(r-t.x)**2+(i-t.z)**2>176400||(n.y??=Math.max(e.height(r,i),0)+7,Math.abs(t.y-n.y)>420||(p.position.set(r,n.y,i),p.rotation.y=a,p.updateMatrix(),f.setMatrixAt(f.count++,p.matrix)))}}f.visible=f.count>0,f.visible&&(f.instanceMatrix.clearUpdateRanges(),f.instanceMatrix.addUpdateRange(0,f.count*16),f.instanceMatrix.needsUpdate=!0)}}function ea(e){let t=[];for(let[n,r,i,a]of e){let e=Math.cos(i/1e3),o=Math.sin(i/1e3);for(let s=0;s<a.length*4;s++){if(!(parseInt(a[s>>2],16)>>s%4&1))continue;let c=Xi(n+s*1.7),l=s*27+2.6*(c-.5),u=6*(Xi(r+s*2.3)-.5);t.push(n+e*l-o*u,r+o*l+e*u,i/10+157.08+9*(Xi(n-s)-.5)+(c<.66?0:314.16))}}return t}var ta=[520,900,1300],na=140;function ra(e,t,n,r=[]){let{keep:i}=e,o=new me,s=[];for(let{id:e,cls:t,pts:r,total:i,width:a,oneway:o}of n.ways){if(t>2||i<45)continue;let n=r.map(e=>e.x),c=r.map(e=>e.z);s.push({id:e,pts:r,total:i,kind:t,wide:a,oneway:o,box:[Math.min(...n),Math.min(...c),Math.max(...n),Math.max(...c)],track:null})}let c=e=>e.pts.map(e=>[e.s,e.x,(e.yl+e.yr)/2-.35,e.z]),l=Ki(i(new P({vertexColors:!0}))),u=(e,t,n)=>{let r=i(new K(i(e),l,t));return r.frustumCulled=!1,r.count=0,r.name=n,r.setColorAt(0,new a),o.add(r),r},d=Object.keys(Hi),f=[1,0].map(e=>d.map(t=>u(Gi(t,e),430,t+(e?``:` far`)))),p=f[0],m=f.flat(),h=n.cast(qi),g=m.map((e,t)=>{let n=i(new K(i(Ji(Hi[d[t%d.length]])),h,0));return n.instanceMatrix=e.instanceMatrix,n.frustumCulled=!1,n.renderOrder=1.4,e.add(n),n}),_=$i(e,n,l,o),v=new Map,y=[];function b(e,t){let i=[];for(let n=0;n<r.length;n+=3){let a=Math.hypot(r[n]/10-e.x,r[n+1]/10-e.z);a<t&&i.push([a,n])}i.length>260&&(i.sort((e,t)=>e[0]-t[0]).length=260),y=i.map(([,e])=>{if(!v.has(e)){let t=r[e]/10,i=r[e+1]/10;D.scale.setScalar(1),D.position.set(t,n.ground(t,i)+.4,i),D.rotation.set(0,-r[e+2]/100,0),D.updateMatrix(),v.set(e,{id:e,kind:Ui.findIndex(t=>Xi(e)<t),matrix:D.matrix.clone()})}return v.get(e)})}let x=p.map(e=>e.geometry),S={cars:0,parked:0},C,T,E=0,D=new B,O=Bi.map(e=>new a(e)),k=new et;D.rotation.order=`YXZ`;let A=[],j=0,M=0,N=new w,F=new ee,I=new We,te=(e,t)=>(I.center.copy(e),I.radius=6+t*.08,N.intersectsSphere(I));function ne(e,t,n,r,i,a,o){let s=e.track,c=Math.min(s.length-1,Math.max(1,Math.ceil(t/e.total*(s.length-1))));for(;c>1&&s[c-1][0]>t;)c--;for(;c<s.length-1&&s[c][0]<t;)c++;let[l,u,d,f]=s[c-1],[p,m,h,g]=s[c],_=(t-l)/(p-l||1),v=p-l||1,y=n?-1:1;if(Math.min(d,h)<.5)return 0;let b=(m-u)/v*y,x=(g-f)/v*y;D.position.set(u+(m-u)*_-x*r,d+(h-d)*_+.36,f+(g-f)*_+b*r);let S=D.position.distanceTo(a);return S>o||!te(D.position,S)?0:(D.rotation.set(0,Math.atan2(-x,b),Math.atan((h-d)/v*y)),D.scale.setScalar(i),D.updateMatrix(),S)}let re=(e,t,n,r=0)=>{e.count>=e.instanceMatrix.count||(e.setColorAt(e.count,O[Math.floor(Xi(t*3.7)*O.length)]),e.instanceColor.array[e.count*3]+=2*r,e.setMatrixAt(e.count++,n))};function ie(t,r,a){if(r!==E&&(E=r,r&&(C??=d.map(e=>i(Gi(e,2)))),p.forEach((e,t)=>{e.geometry=(r?C:x)[t]})),r&&e.dark.value&&!T&&(T=m.map((e,t)=>Yi(i,e,Hi[d[t%d.length]].L))),T)for(let t of T)t.visible=r>0&&e.dark.value;if(M++%2)return;let l=t.position,u=ta[r],h=l.y-Math.max(0,n.ground(l.x,l.z))>u;if(o.visible=!h,h)return;if(a>j||a<j-1){j=a+.5,A=[],b(l,u*.8),_(l);for(let e of s){let t=Math.hypot(Math.max(e.box[0]-l.x,0,l.x-e.box[2]),Math.max(e.box[1]-l.z,0,l.z-e.box[3]));t<u+40&&A.push([t,e])}A.sort((e,t)=>e[0]-t[0])}N.setFromProjectionMatrix(F.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(let e of m)e.count=0;let v=0,w=2;for(let[,e]of A){if(!e.track){if(!w)continue;w--,e.track=c(e)}let t=Math.max(+(e.kind<2),Math.floor(e.total/[75,95,170][e.kind]+Xi(e.id)*.8));for(let n=0;n<t;n++){let r=e.id*31+n,i=!e.oneway&&n%2==1,o=Ui.findIndex(e=>Xi(r+.7)<e),[s,c]=Zi(e.total,(n+Xi(r)*.7)/t,[13,11,8][e.kind],a,i),d=ne(e,s,i,e.oneway?0:e.wide*.24,c*1.06,l,u);d&&(re(f[+(d>na)][o],r,D.matrix,1),v++)}}if(T)for(let e of T)e.count=e.parent.count;let O=0;for(let{id:e,kind:t,matrix:n}of y){let r=k.setFromMatrixPosition(n).distanceTo(l);te(k,r)&&(re(f[+(r>na)][t],e,n),O++)}S.cars=v,S.parked=O,g.forEach((e,t)=>{e.count=m[t].count,e.visible=r>1&&e.count>0});for(let e of m)if(e.visible=e.count>0,e.visible)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0}return{group:o,update:ie,stats:()=>({...S,roads:s.length})}}var ia={hotels:[[[-1375.7,-82.7],[-1335.1,-97.6],[-1334.8,-100.4],[-1287.7,-114.3],[-1291.3,-130.6],[-1268.4,-136.4],[-1247.8,-56.3],[-1275.4,-51.9],[-1285.5,-92.2],[-1339,-79.6],[-1340.9,-86],[-1377,-74.4],[-1410.5,-47],[-1416.7,-54.6]],[[-1292.3,-30],[-1288.8,-28.6],[-1279.2,-32.4],[-1254.4,-33.5],[-1237.2,-19.4],[-1235.2,-13.3],[-1231.4,-14.6],[-1227,-1.2],[-1229.4,4.5],[-1225.3,20.7],[-1223.7,20.3],[-1220.4,32.4],[-1214.7,30.8],[-1208.2,54.8],[-1222.5,58.6],[-1222.4,61.6],[-1225.6,62.4],[-1221.8,76.7],[-1240.2,81.5],[-1240.8,79.1],[-1243.8,79.9],[-1248.8,61.1],[-1242.4,59.4],[-1248.1,41.1],[-1244.7,40.2],[-1247.5,30],[-1244,29.1],[-1244.9,26],[-1242.6,25.4],[-1248.6,1.6],[-1245.4,.8],[-1248.1,-10.1],[-1256.6,-17.1],[-1268.6,-16.7],[-1268.5,-13.5],[-1288.4,-12.8],[-1288.3,-9.6],[-1310.5,-8.7],[-1311.3,-29.3]],[[-1211.1,-17.9],[-1210.8,-30.6],[-1213.4,-30.5],[-1213.6,-34.8],[-1164.5,-23.7],[-1146.9,14.4],[-1129.9,5.3],[-1148.7,-30.2],[-1125.1,-28],[-1122.8,-17.6],[-1126.7,-15.6],[-1125.6,3.1],[-1121.9,14.4],[-1123.9,15.3],[-1123.3,16.7],[-1133,20.8],[-1131.5,24.5],[-1119.7,19.5],[-1114.3,28.7],[-1145.5,39.8],[-1145.5,42.2],[-1155.2,46.2],[-1165.4,46],[-1164.8,43.1],[-1182.7,33],[-1201.2,12.1],[-1206.8,1.2]],[[-1150.3,-48.8],[-1193.3,-81.3],[-1190.3,-91.3],[-1138.2,-99.4],[-1143.4,-78.6],[-1117.5,-91],[-1103.2,-61.7],[-1107,-53.9],[-1132.9,-41.5],[-1134.9,-45.5],[-1136.4,-44.8],[-1138,-48.1],[-1136.2,-49],[-1145.6,-68.3]],[[-1213.6,-34.8],[-1209.7,-52.8],[-1203.1,-50.8],[-1202,-59.3],[-1175,-52.8],[-1149.3,-31.2],[-1129.9,5.3],[-1146.9,14.4],[-1164.5,-23.7]],[[-1392.5,-34.4],[-1389.9,-36.1],[-1382.2,-24.7],[-1398.3,-14],[-1394,-7.6],[-1428,14.9],[-1441.5,-5.2],[-1522.2,48.3],[-1536.7,26.6],[-1482.7,-9.4],[-1496.4,-29.8],[-1465.3,-50.5],[-1452.5,-31.5],[-1419.8,-53.1],[-1406.7,-33.6],[-1409.6,-31.7],[-1405.5,-25.7]]],maho:[[[-1327.5,-6],[-1331.6,9.3],[-1341.5,6.7],[-1340.3,2.1],[-1342.8,1.4],[-1341.4,-3.9],[-1344.2,-4.7],[-1342.8,-10],[-1349.9,-11.8],[-1347.4,-21.2],[-1339,-19],[-1337.7,-24],[-1327.8,-21.4]]],pools:[[[-1344.3,-54],[-1348.5,-57.9],[-1350.7,-62.5],[-1350.8,-66.7],[-1347.1,-69.2],[-1342.6,-69.2],[-1337.7,-64.4],[-1331.5,-65.3],[-1323.5,-63.9],[-1318.7,-66.4],[-1314.1,-67.3],[-1311.3,-65.8],[-1310.7,-56.5],[-1318.4,-54.3],[-1327.8,-46.9],[-1333.5,-47.8]],[[-1267.8,36.5],[-1275,31.6],[-1277.5,26.2],[-1276.5,22.4],[-1271.7,19.5],[-1269.1,19.3],[-1267,20.6],[-1264.6,24],[-1265.6,28.7],[-1264.8,30.4],[-1263.3,31.3],[-1259.4,28.5],[-1257,30.7],[-1255.8,41.1],[-1258.3,48.7],[-1261.2,51.3],[-1266.6,50.6],[-1269.3,47.9],[-1269.8,44.5],[-1266.8,38.3]],[[-1153.9,21.9],[-1150.4,22.8],[-1148.7,25.5],[-1148.8,27.6],[-1152.1,31],[-1153.2,35.2],[-1155.1,37.7],[-1159.7,39.3],[-1165,36.7],[-1167.2,31.9],[-1166.3,27.2],[-1164.8,26],[-1160.6,25.9]]],piers:[[[6431.8,3529.3],[6760.8,3074.9],[6775.9,3085.7],[6447.5,3540.6]],[[6642.9,2988.6],[6662.3,3e3],[6322.1,3299.2],[6308.1,3283.7]]],causeway:[[1353.7,-347.4],[1763.4,-408.8],[1826,-418.6],[2147,-471.4]],bascule:[[1561.8,542.7],[1586.6,585.1]],fort:[2496.9,-3306.7]},aa=[{name:`Simpson Bay Causeway`,line:ia.causeway,half:6,walk:4.1,road:7.65,ramp:110,ext:0,range:9e3},{name:`Simpson Bay Bridge`,line:ia.bascule,half:6.5,walk:3.9,road:3.4,ramp:32,ext:20,range:6e3,leaf:[25,43.4]}],oa=e=>Array.from({length:Math.ceil((e.length-7)/35)},(e,t)=>7+35*t).filter(t=>!e.leaf||t<e.leaf[0]||t>e.leaf[1]),sa=6.2,ca=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},la=e=>e.slice(1).map(([t,n],r)=>{let[i,a]=e[r],o=Math.hypot(t-i,n-a);return{a:i,b:a,len:o,c:(t-i)/o,k:(n-a)/o}});for(let e of aa){let t=0;e.spans=la(e.line).map(e=>({...e,from:(t+=e.len)-e.len})),e.length=t}function ua(e,t,n=0){let r=e.spans.findLast(e=>t>=e.from)??e.spans[0],i=t-r.from;return[r.a+r.c*i-r.k*n,r.b+r.k*i+r.c*n]}function da(e,t){let n=n=>t(...ua(e,n))+.35,r=-e.ext,i=e.length+e.ext,a=n(r),o=n(i);return t=>t<e.length/2?a+(e.road-a)*ca(r,r+e.ramp,t):o+(e.road-o)*ca(i,i-e.ramp,t)}function fa(e){let t=aa.map(e=>{let t=e.line.map(e=>e[0]),n=e.line.map(e=>e[1]),r=e.ext+e.half+20;return{b:e,box:[Math.min(...t)-r,Math.min(...n)-r,Math.max(...t)+r,Math.max(...n)+r]}}),n;return(r,i,a=0)=>{for(let[o,{b:s,box:c}]of t.entries())if(!(r<c[0]-a||i<c[1]-a||r>c[2]+a||i>c[3]+a))for(let[t,c]of s.spans.entries()){let l=(r-c.a)*c.c+(i-c.b)*c.k,u=(i-c.b)*c.c-(r-c.a)*c.k;if(!(l<(t?0:-s.ext)||l>c.len+(t<s.spans.length-1?0:s.ext)||Math.abs(u)>s.half+a))return n??=aa.map(t=>da(t,e)),n[o](c.from+l)}return null}}var pa=e=>aa.flatMap(t=>{let n=da(t,e),r=[];for(let e of oa(t))for(let i of[-1,1]){let[a,o]=ua(t,e,i*(t.half-1.5));r.push([a,n(e)+sa,o])}return r}),ma=`#ece8dc plaster`,ha=`#c9c2b2 plaster`,ga=`#8d887c plaster`,_a=`#968a74 rubble`,va=`#2f6fb8`,ya=`#4a9fd8`,ba=`#17516f`,xa=`#dfe3e3`,Sa=`#4d535a`,Ca=`#bcb7aa paving`,wa=`#6d7c88`,Ta=`#232c35`,Ea=`#c8362c`,Da=`#55543f plaster`,Oa=`#77736a plaster`,ka=`#ffe4ac lamp`,Aa=(e,t)=>e.leaf?{side:-1,hs:t+1.3,t0:e.half+2.1,t1:e.half+5.1,long:1.7,tall:2.5}:{side:1,hs:t+3,t0:e.half+1.2,t1:e.half+4.4,long:2.5,tall:3,platform:[t-.6,t+24.4,e.half+5.3]};function ja(e,t,n=1){let r=(e,r,i)=>{let[a,o]=ua(t,e,r*n);return[a,i,o]},i=(t,...n)=>e.quad(t,...n.map(e=>r(...e))),a=(e,t,n,r,a,o,s=a,c=o)=>i(e,[t,r,a],[t,r,o],[n,r,c],[n,r,s]),o=(e,t,n,r,a,o)=>i(e,[t,n,a],[t,n,o],[t,r,o],[t,r,a]),s=(e,t,n,r,a,o,s=o)=>i(e,[t,r,o],[t,a,o],[n,a,s],[n,r,s]);return{quad:i,side:a,across:o,flat:s,box:(e,t,n,r,i,c,l,u=e)=>{a(e,t,n,r,c,l),a(e,t,n,i,c,l),o(e,t,r,i,c,l),o(e,n,r,i,c,l),u&&s(u,t,n,r,i,l)},fin:(e,t,n,r,i,s,c)=>{a(e,t,n,i,s,c),o(e,t,r,i,s,c),o(e,n,r,i,s,c)},round:(t,n,a,o,s,c,l=8,u=o,d=t)=>{let f=(e,t,r)=>[n+t*Math.cos(e/l*6.2832),a+t*Math.sin(e/l*6.2832),r],p=e=>{let t=r(n,a,0),i=r(...f(e,1,0));return[i[0]-t[0],0,i[2]-t[2]]};for(let n=0;n<l;n++)i(t,f(n,o,s),f(n,u,c),f(n+1,u,c),f(n+1,o,s)),e.bend(p(n),p(n),p(n+1),p(n+1));if(d)for(let e=0;e<l;e+=2)i(d,[n,a,c],f(e,u,c),f(e+1,u,c),f(e+2,u,c))},bar:(e,t,n,r)=>{let a=Math.abs(n[0]-t[0])+Math.abs(n[1]-t[1])>Math.abs(n[2]-t[2]),o=Math.abs(n[0]-t[0])>Math.abs(n[1]-t[1]),s=a&&!o?[r,0,0]:[0,r,0],c=a?[0,0,r]:[r,0,0],l=e=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,n])=>e.map((e,r)=>e+t*s[r]+n*c[r])),u=l(t),d=l(n);for(let t=0;t<4;t++)i(e,u[t],d[t],d[(t+1)%4],u[(t+1)%4])},beam:(e,t,n)=>{let r=([e,t,n,r,i])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,o])=>[e,t+a*i,n+o*r]),a=r(t),o=r(n);for(let t=0;t<4;t++)i(e,a[t],o[t],o[(t+1)%4],a[(t+1)%4]);i(e,...a),i(e,...o)}}}function Ma(e,t,n){let r=-e.ext,i=e.length+e.ext,a=new Set([r,i,...e.spans.map(e=>e.from),...t].filter(e=>e>=r&&e<=i));for(let t=r;t<i;t+=t<r+e.ramp||t>i-e.ramp?6:24)a.add(t);let o=new Set([r,i,...e.spans.map(e=>e.from),...t]),s=(e,t)=>Math.abs(n(e)-n(t))<1e-6;return[...a].sort((e,t)=>e-t).filter((e,t,n)=>!t||e-n[t-1]>.3).filter((e,t,n)=>!t||t===n.length-1||o.has(e)||!s(e,n[t-1])||!s(e,n[t+1]))}var Na=e=>{let t=e.spans[1];return e.leaf??[t.from,t.from+t.len]};function Pa(e,t){let n=da(e,t),r=-e.ext,i=e.length+e.ext,a=r,o=i;for(;a<e.length/2&&n(a)<2.5;)a+=1;for(;o>e.length/2&&n(o)<2.5;)--o;let[s,c]=Na(e),l=[];for(let[t,n]of[[a,s],[c,o]]){let r=Math.max(1,Math.round((n-t)/30));for(let i=0;i<=r;i++)(e.leaf||i!==(t===c?0:r))&&l.push(t+(n-t)*i/r)}return e.leaf||l.push(s+1.2,c-1.2),{y:n,from:a,to:o,piers:l.sort((e,t)=>e-t),m0:s,m1:c}}function Fa(e,t,n,r){let{quad:i,side:a,across:o,flat:s,box:c,round:l,bar:u,beam:d}=ja(e,t),{y:f,from:p,to:m,piers:h,m0:g,m1:_}=Pa(t,n),{side:v,hs:y,t0:b,t1:x,long:S,tall:C,platform:w=[]}=Aa(t,_),T=t.half,E=-t.ext,D=t.length+t.ext,{walk:O}=t,k=T-1.2,A=(g+_)/2,[j,M,N]=w,P=t.leaf?va:ma,F=t.leaf?`#6d8899`:xa,I=Ma(t,[p,m,g,_,...j?[j,M]:[]],f);for(let n=1;n<I.length;n++){let r=I[n-1],i=I[n],o=f(r),c=f(i),l=r>=g-.1&&i<=_+.1,u=i<=p+.1||r>=m-.1;e.part=`cast`,s(l?`#59646d rib`:Sa,r,i,-O,O,o,c);for(let n of[-1,1]){let d=n>0&&r>=j-.1&&i<=M+.1;s(l&&t.leaf?`#8d5648 paving`:Ca,r,i,n*O,n*(d?T:T-.35),o+.17,c+.17),d||s(ma,r,i,n*(T-.35),n*T,o+.3,c+.3),a(l?F:ma,r,i,n*T,o-.55,o+(d?.17:.3),c-.55,c+(d?.17:.3)),e.part=`plain`,a(ha,r,i,n*O,o,o+.17,c,c+.17),d||a(ha,r,i,n*(T-.35),o+.17,o+.3,c+.17,c+.3),u||s(ga,r,i,n*k,n*T,o-.55,c-.55),e.part=`cast`,u?a(_a,r,i,n*T,-1,o-.55,-1,c-.55):a(ga,r,i,n*k,o-1.35,o-.55,c-1.35,c-.55)}u||s(ga,r,i,-k,k,o-1.35,c-1.35),e.part=`plain`;for(let e of[-1,1])(e<0||!(r>=j-.1&&i<=M+.1))&&a(P,r,i,e*(T-.18),o+1.12,o+1.24,c+1.12,c+1.24);t.leaf||s(`#b9b6ab`,r,i,-.45,.45,o+.1,c+.1),u||s(`#0d3b45`,r,i,-T*.25,T+3,.08)}for(let e of[p,m])o(_a,e,-T,T,-1,f(e)-.55);for(let t of h){let n=f(t);e.part=`cast`,c(ha,t-.8,t+.8,-T+.4,T-.4,n-2.05,n-1.35);for(let e of[-T+2.4,T-2.4])l(ha,t,e,.65,-2,n-2.05,8,.55,null);e.part=`plain`,c(ga,t-1.25,t+1.25,-T+1.2,T-1.2,-1,.45)}t.leaf||(e.part=`cast`,l(ha,A,0,6.6,-2,f(A)-2.1,16,6.2),l(wa,A,0,3.6,f(A)-2.1,f(A)-1.35,16)),e.part=`plain`;for(let e of[-1,1]){let n=t.leaf?1:10,r=e=>t.leaf?1:.7+1.25*Math.sin(Math.PI*e)**.8,i=e*(T+.03);for(let e=0;e<n;e++){let t=g+(_-g)*e/n,o=g+(_-g)*(e+1)/n;a(F,t,o,i,f(t)-r(e/n),f(t)+.3,f(o)-r((e+1)/n),f(o)+.3)}for(let t of[g,_])c(Ta,t-.09,t+.09,e*O,e*(T-.35),f(t)+.18,f(t)+.19)}for(let e of[g,_])s(Ta,e-.12,e+.12,-O,O,f(e)+.02);if(t.leaf){let n=f(_),a=_+1.3,o=n+7;for(let s of[-1,1]){let l=s*(T+.8);e.part=`cast`,c(ha,a-1.7,a+1.7,s*T,s*(T+1.8),-2,n+.17,Ca),i(ba,[a-.8,l-.55,n+1.7],[a-.8,l-.55,n+.17],[a+.8,l-.55,n+.17],[a+.8,l-.55,n+1.7]);for(let[e,t,r,o,s]of[[va,.17,1.7,.85,.82],[ya,1.7,5.7,.82,.68]])for(let c=0;c<4;c++){let u=(e,t,r)=>[a+t*[-1,1,1,-1][e%4],l+t*.66*[-1,-1,1,1][e%4],n+r];i(e,u(c,o,t),u(c,s,r),u(c+1,s,r),u(c+1,o,t))}for(let e of[-1,1])d(ya,[a+.1,l+e*.36,n+5.3,.55,.09],[a+.75,l+e*.36,o+.1,.4,.09]);d(ya,[g+2.5,l,o-.25,.22,.16],[a+.7,l,o,.75,.25]),d(ya,[a+.7,l,o,.75,.25],[a+8.2,l,o+.25,.85,.3]),d(ya,[a+8.2,l,o+.1,1.15,.6],[a+11,l,o+.2,1.15,.6]),u(va,[g+2.5,l,o-.3],[g+2.2,s*(T+.2),f(g)+.1],.09),e.part=`plain`;for(let e=0;e<8;e++){let t=(e,t)=>[a+.7+.24*Math.cos(e/8*6.2832),l+t,o+.24*Math.sin(e/8*6.2832)];i(wa,t(e,-.55),t(e,.55),t(e+1,.55),t(e+1,-.55))}r(...ua(t,a+9,l),4,o+1.6),r(...ua(t,a,l),4,o+1.6)}for(let e=g;e<a+11;e+=6)for(let n of[-1,1])r(...ua(t,e,n*T),4,o+1.6);for(let e of[g+1.5,_-1.5])for(let t of[-1,1])for(let n=0;n<4;n++)l(`#5a4432 wood`,e,t*(T+.9+n*.75),.24,-1.5,1.5-n*.12,6)}if(j){let t=f(y);e.part=`cast`,c(ha,j,M,T,N,t-.55,t+.17,Ca);for(let e of[j+1.4,(j+M)/2,M-1.4])l(ha,e,N-.9,.5,-2,t-.55,8,.5,null);e.part=`plain`,s(ga,j,M,T,N,t-.56),i(Sa,[j+3.4,O,t+.18],[j+7.4,T+2.7,t+.18],[j+19,T+2.7,t+.18],[j+23,O,t+.18]),a(ma,j,M,N-.08,t+1.12,t+1.24);for(let e of[j+.08,M-.08])o(ma,e,T,N,t+1.12,t+1.24)}{let{across:n,flat:i,box:a,round:o}=ja(e,t,v),s=f(y)+(j?.17:0);if(r(...ua(t,y,v*(b+x)/2),4,s+C+1.3),e.part=`cast`,!j){a(ha,y-S-.5,y+S+.5,T,x+.6,s-.35,s);for(let e of[-1,1])o(ha,y+e*S*.7,x-.3,.4,-2,s-.35,6,.4,null)}a(`#f4efe2 plaster`,y-S,y+S,b,x,s,s+C,null),a(ba+` seam`,y-S-.45,y+S+.45,b-.45,x+.45,s+C,s+C+.28),j||i(ga,y-S-.5,y+S+.5,T,x+.6,s-.35),e.part=`plain`,a(`#2b5366 glass`,y-S-.04,y+S+.04,b-.04,x+.04,s+C*.45,s+C*.82,null),a(Ta,y-.45,y+.45,x+.01,x+.05,s,s+1.9,null)}for(let n of oa(t))for(let t of[-1,1]){let r=t*(T-.55),i=f(n),a=i+sa;l(wa,n,r,.12,i+.3,a+.12,4,.07,null),u(wa,[n,r,a+.08],[n,t*(T-1.35),a+.14],.08),c(`#dfe3e4`,n-.18,n+.18,t*(T-1.75),t*(T-1.25),a,a+.18),e.warm(1),s(ka,n-.15,n+.15,t*(T-1.72),t*(T-1.28),a-.01),e.nook=null}for(let e=E;e<=D;e+=8)r(...ua(t,e),10,f(e)+6.5);e.part=`plain`}function Ia(e,t,n){let{quad:r,side:i,across:a,flat:o,box:s,fin:c,round:l,bar:u}=ja(e,t),{y:d,from:f,to:p,piers:m,m0:h,m1:g}=Pa(t,n),{side:_,hs:v,t0:y,t1:b,long:x,tall:S,platform:C=[]}=Aa(t,g),w=t.half,T=-t.ext,E=t.length+t.ext,{walk:D}=t,O=(h+g)/2,[k,A,j]=C,M=t.leaf?va:ma,N=(e,t)=>t>0&&e>=k-.1&&e<=A+.1,P=Ma(t,[h,g,...k?[k,A]:[]],d);for(let e=1;e<P.length;e++){let t=P[e-1],n=P[e];for(let e of[-1,1])for(let r of[.46,.78])N((t+n)/2,e)||i(M,t,n,e*(w-.18),d(t)+r,d(t)+r+.05,d(n)+r,d(n)+r+.05);if(!(n<=f+.1||t>=p-.1||t>=h-.1&&n<=g+.1))for(let e of[-w+1.5,-w*.3,w*.3,w-1.5]){let r=d(t)-1.35,a=d(n)-1.35;o(Oa,t,n,e-.22,e+.22,r-.42,a-.42);for(let o of[-1,1])i(ga,t,n,e+o*.22,r-.42,r,a-.42,a)}}for(let e=f+5;e<p-2;e+=10)if(e<h||e>g){let t=d(e)-1.68;o(Oa,e-.14,e+.14,-w+1.5,w-1.5,t);for(let n of[-1,1])a(ga,e+n*.14,-w+1.5,w-1.5,t,t+.33)}for(let e of[-1,1]){for(let t=T+.5;t<E;t+=2.4){if(N(t,e))continue;let n=e*(w-.18),r=d(t);i(M,t-.06,t+.06,n,r+.3,r+1.18),a(M,t,n-.06,n+.06,r+.3,r+1.18)}for(let t=f+6;t<p-4;t+=12)N(t,e)||c(Ta,t-.09,t+.09,e*w,e*(w+.14),d(t)-.62,d(t)-.4);for(let t=h+2;t<g-1;t+=4.4)c(wa,t-.05,t+.05,e*(w+.03),e*(w+.12),d(t)-.6,d(t)+.2);if(!t.leaf)for(let t=h+1.6;t<g;t+=8.8)s(ma,t-.2,t+.2,e*w,e*(w+.95),d(t)-.05,d(t)+.2)}for(let e of m){o(Ta,e-.07,e+.07,-D,D,d(e)+.015);for(let t of[-1,1])s(Ta,e-.45,e+.45,t*(w-2.9),t*(w-1.9),d(e)-1.35,d(e)-1.2,null);for(let t of[-1,1])N(e,t)||i(Ta,e-.04,e+.04,t*(w+.012),d(e)-.55,d(e)+.3);for(let t of[-1,1])i(Da,e-1.27,e+1.27,t*(w-1.18),-1,.2),a(Da,e+t*1.27,-w+1.18,w-1.18,-1,.2);for(let t of[-w+2.4,w-2.4])l(ga,e,t,.67,.45,.8,8,.66,null)}for(let[e,t]of[[h-4,1],[g+4,-1]]){let n=d(e),i=t*(w-.95);s(Ta,e-.28,e+.28,i-.28,i+.28,n+.17,n+1.15);for(let r=0;r<8;r++)s(r%2?`#f4f2ec`:Ea,e-.06,e+.06,i-t*(.34+r*.04),i-t*(.46+r*.04),n+1+r*.55,n+1.55+r*.55,null);let a=t*(w-.5),c=e-t*.16;l(wa,e+t*1.4,a,.08,n+.3,n+3.4,6),s(Ta,e+t*1.4-.16,e+t*1.4+.16,a-.2,a+.2,n+2.6,n+3.4);for(let e of[0,1])r(Ea,...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>[c+t*1.4-t*.02,a+r*.11,n+2.8+e*.38+i*.11]));o(`#f2f0e8`,e-.2,e+.2,t>0?.15:-D+.15,t>0?D-.15:-.15,n+.075)}if(k){let e=d(v)+.17;for(let t of[.3,.62]){i(ma,k,A,j-.08,e+t,e+t+.05);for(let n of[k+.08,A-.08])a(ma,n,w,j,e+t,e+t+.05)}for(let t=k+.1;t<=A;t+=3.5)i(ma,t-.06,t+.06,j-.08,e,e+1),a(ma,t,j-.14,j-.02,e,e+1)}F(ja(e,t,_),d(v)+(k?.17:0));function F({side:e,across:t,flat:n,box:r,fin:i,round:a,bar:o},s){if(!k){for(let[t,n]of[[.95,.07],[.5,.05]])e(M,v-x-.5,v+x+.5,b+.58,s+t,s+t+n);for(let e=v-x-.45;e<=v+x+.5;e+=(2*x+.9)/5)r(M,e-.03,e+.03,b+.55,b+.61,s,s+1,null);for(let e of[-1,1])for(let n of[.5,.95])t(M,v+e*(x+.5),w+1.8,b+.58,s+n,s+n+.07);for(let e of[-1,1])for(let[t,n,r,i]of[[wa,.56,s-.5,s-.35],[Da,.43,-2,.3]])a(t,v+e*x*.7,b-.3,n,r,i,8)}for(let e=-x;e<=x+.01;e+=x/2)r(`#f4efe2`,v+e-.05,v+e+.05,b+.02,b+.07,s+S*.45,s+S*.82,null);let c=(r,i,a,o)=>{e(r,v-x-o,v+x+o,b+o,i,a);for(let e of[-1,1])t(r,v+e*(x+o),y-o,b+o,i,a);n(r,v-x-o,v+x+o,y-o,b+o,a)};c(ma,s+S*.45-.1,s+S*.45,.12),c(ma,s+S*.82,s+S*.82+.07,.07),c(ga,s+S-.3,s+S,.015),c(ga,s,s+.16,.02),c(wa,s+S+.2,s+S+.29,.5),o(wa,[v+x+.07,b-.14,s+.05],[v+x+.07,b-.14,s+S],.045);for(let e of[-1,1])i(ma,v+e*.5-.05,v+e*.5+.05,b,b+.08,s,s+1.95);r(`#c9ccc9`,v-.5,v+.5,y+.5,y+1.2,s+S+.28,s+S+.85),a(wa,v,b-1,.05,s+S+.28,s+S+1.1,4)}if(t.leaf)for(let e of[-1,1])u(wa,[h-.2,e*(w-.35),d(h)+.35],[h+.6,e*(w-.35),d(h)+1.05],.1);else{let e=e=>6.6-.4*(e+2)/(d(O)-.1),t=[[Da,-1,.75],[ga,1,1.5],[ga,1.9,1.96],[ga,3.5,3.56],[ma,d(O)-2.45,d(O)-2.1]];for(let[n,r,i]of t)l(n,O,0,e(r)+.05,r,i,16,e(i)+.05,null);for(let e of[-1,1]){for(let t of[-.24,.24])u(wa,[O+t,e*6.72,-.6],[O+t,e*6.42,d(O)-2],.035);for(let t=-.2;t<d(O)-2.2;t+=.42)i(wa,O-.24,O+.24,e*(6.72-.3*(t+.6)/(d(O)-1.4)),t,t+.05)}for(let e=0;e<40;e++){let t=e/40*6.2832,n=O+5.5*Math.cos(t),r=5.5*Math.sin(t);s(Ta,n-.22,n+.22,r-.22,r+.22,d(O)-2.1,d(O)-1.82)}for(let e of[h+7,g-7])for(let t of[-1,1])for(let n=0;n<3;n++)l(`#5a4432 wood`,e+n*.55,t*(w+2.4+(n===1?.5:0)),.27,-1.5,2.1,6),n===1&&l(wa,e+.55,t*(w+2.5),.8,1.5,1.75,8,.8,null)}}var La=18,Ra=.35,za={0:0,1:1,2:2,8:4,9:3};function Ba(e,t){let n=[];return e.forEach((r,i)=>{let a=e[i-1],o=e[i+1];if(!a||!o||t(i))return void n.push({x:r[0],z:r[1],i});let s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[(r[0]-a[0])/s,(r[1]-a[1])/s],u=[(o[0]-r[0])/c,(o[1]-r[1])/c],d=Math.acos(Math.min(1,Math.max(-1,l[0]*u[0]+l[1]*u[1])));if(d<.14)return void n.push({x:r[0],z:r[1],i});let f=Math.min(9,s*.45,c*.45),p=d>.7?4:2;for(let e=0;e<=p;e++){let t=e/p,i=(1-t)**2*-f,a=t*t*f;n.push({x:r[0]+l[0]*i+u[0]*a,z:r[1]+l[1]*i+u[1]*a,i:-1})}}),n}var Va=()=>{let e=performance.now();return()=>performance.now()-e<40?null:new Promise(t=>setTimeout(()=>{e=performance.now(),t()}))};async function Ha(e,t,n,r,i=Va()){let a=[],o=new Map,s=fa(r),c=t=>e.roadP[t]*65536+e.roadP[t+1];for(let t=0,n=0;t<e.roadN.length;n+=e.roadN[t]*2,t++){if(za[e.roadC[t]]===void 0)continue;let r=e.roadN[t],i=za[e.roadC[t]];for(let e=0;e<r;e++){let t=c(n+e*2),a=e===0||e===r-1,s=o.get(t);s||o.set(t,s={arms:0,rank:9,level:-1e9}),s.arms+=a?1:2,s.rank=Math.min(s.rank,i+(a?.5:0))}}for(let l=0,u=0;l<e.roadN.length;u+=e.roadN[l]*2,l++){let d=za[e.roadC[l]],f=i();if(f&&await f,d===void 0)continue;let p=e.roadN[l],m=[],h=e.roadW[l]/5,g=e.roadS[l];for(let r=0;r<p;r++)m.push([t(e.roadP[u+r*2]),n(e.roadP[u+r*2+1])]);let _=e=>o.get(c(u+e*2)).arms>2||e===0||e===p-1,v=[];for(let e of Ba(m,_)){let t=v.at(-1),n=t?Math.hypot(e.x-t.x,e.z-t.z):0;if(t&&n<.05)continue;let r=n&&Math.ceil(n/(s((t.x+e.x)/2,(t.z+e.z)/2)===null?La:6));for(let n=1;n<r;n++)v.push({x:t.x+(e.x-t.x)*n/r,z:t.z+(e.z-t.z)*n/r,i:-1});v.push(e)}if(v.length<2)continue;for(let e=v.length-1;e>0;e--){let t=v[e-1],n=v[e],i=(t.x+n.x)/2,a=(t.z+n.z)/2;if(Math.abs(n.x-t.x)+Math.abs(n.z-t.z)<11)continue;let o=r(i,a);Math.abs(o-((t.g??=r(t.x,t.z))+(n.g??=r(n.x,n.z)))/2)>.15&&v.splice(e,0,{x:i,z:a,i:-1,g:o})}let y=0;v.forEach((e,t)=>{let n=v[t-1]??e,i=v[t+1]??e,a=Math.hypot(e.x-n.x,e.z-n.z)||1,s=Math.hypot(i.x-e.x,i.z-e.z)||1,l=(e.x-n.x)/a+(i.x-e.x)/s,f=(e.z-n.z)/a+(i.z-e.z)/s,m=Math.hypot(l,f)||1,g=h/2*Math.min(1.5,(n===e||i===e?1:2)/m);l/=m,f/=m,e.s=y+=t?a:0,e.sx=-f*g,e.sz=l*g,e.gl=Math.max(r(e.x-e.sx,e.z-e.sz),.4),e.gr=Math.max(r(e.x+e.sx,e.z+e.sz),.4);let _=Math.max(e.gl,e.gr)-.06*h;e.yl=Math.max(e.gl,_),e.yr=Math.max(e.gr,_),e.node=e.i>=0&&o.get(c(u+e.i*2)),e.node&&e.node.rank===d+(e.i===0||e.i===p-1?.5:0)&&(e.node.level=Math.max(e.node.level,(e.yl+e.yr)/2))}),a.push({id:l,kind:Math.min(d,2),cls:d,width:h,surface:g&7,oneway:!!(g&8),paved:!!(g&16),shops:!!(g&32),total:y,pts:v})}for(let{pts:e}of a){for(let t of e)t.lift=0,t.near=1e3,t.node&&(t.step=t.node.level-(t.yl+t.yr)/2);for(let t of[e,[...e].reverse()]){let e=null,n=null;for(let r of t){if(r.node&&(r.node.arms>2||Math.abs(r.step)>.05)&&(e=r),r.node&&r.node.arms>2&&(n=r),e){let t=1-Math.abs(r.s-e.s)/30,n=e.step*t;t>0&&Math.abs(n)>Math.abs(r.lift)&&(r.lift=n)}n&&(r.near=Math.min(r.near,Math.abs(r.s-n.s)))}}for(let t of e){t.yl=Math.max(t.yl+t.lift,t.gl)+Ra,t.yr=Math.max(t.yr+t.lift,t.gr)+Ra;let e=s(t.x,t.z);e!==null&&(t.yl=t.yr=e+.06,t.deck=!0)}}return a.zebras=Ua(a),a}function Ua(e,t=80){let n=new Map,r=[],i=[];for(let t of e)t.paved&&(t.cls<2||t.shops)&&t.pts.forEach((e,r)=>{if(!(!e.node||e.node.arms<3)){n.has(e.node)||n.set(e.node,{x:e.x,z:e.z,arms:[]});for(let i of[-1,1])t.pts[r+i]&&n.get(e.node).arms.push({w:t,i:r,step:i})}});let a=({w:{pts:e},i:t,step:n},r)=>{let i=e[t].s;for(let a=t+n;e[a];a+=n){let t=e[a-n],o=e[a],s=(r-Math.abs(t.s-i))/Math.abs(o.s-t.s);if(s<=1)return Object.fromEntries([`x`,`z`,`sx`,`sz`,`yl`,`yr`,`s`].map(e=>[e,t[e]+(o[e]-t[e])*s]));if(o.node?.arms>2)return null}return null};for(let{x:e,z:o,arms:s}of[...n.values()].filter(e=>e.arms.length>2).sort((e,t)=>t.arms.length-e.arms.length)){if(i.some(n=>Math.hypot(n.x-e,n.z-o)<t))continue;let n=[];for(let t of s){let i=[a(t,5.7),a(t,8.3)],s=a(t,14);if(!i[0]||!i[1]||!s)continue;let c=(i[1].x-e)/8.3,l=(i[1].z-o)/8.3;n.some(([e,t])=>Math.abs(e*c+t*l)>.6)||(n.push([c,l]),r.push({w:t.w,pair:i,mid:a(t,7)}))}n.length&&i.push({x:e,z:o})}return r}var Wa=1.7,Ga=(e,t=!1)=>10+e.cls+8*e.surface+(e.oneway?64:0)+(t?128:0),Ka=160,qa=[0,380,520],Ja=1.3,Ya=110,Xa=200,Za=330,Qa=13,$a=3,eo=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)},to=e=>new a(e).toArray().map(e=>Math.round(e*255)),no=[`#d9d3c4`,`#cfc4ae`,`#e3dfd5`,`#b9b4a8`,`#d8c6a4`,`#c9cfc9`].map(to),ro=[`#4d5f2c`,`#5a6b34`,`#43552a`,`#66713c`].map(to),[io,ao,oo,so,co,lo,uo,fo,po]=[`#3b3f41`,`#6f6152`,`#7a7064`,`#e6e2d8`,`#2a2d2f`,`#a39d90`,`#26323a`,`#5c6331`,`#8d7f4d`].map(to),mo=to(`#c4c5bf`),ho=to(`#6d675c`),go=[`#a3332c`,`#2f6b62`,`#c98a2b`,`#2f4d78`,`#e4ddcb`,`#7a8f5a`].map(to),_o=[`#c8443c`,`#e3b23c`,`#3f8fa8`,`#e8e2d2`,`#5aa06a`,`#d77fa0`,`#3b4f8c`].map(to),vo=[`#2f4a35`,`#2b4a6b`,`#3a3d3f`].map(to),yo=[`#b3241f`,`#e8e6df`,`#24282d`,`#2f6ea8`,`#8b9197`].map(to),bo=(e,t)=>e.map(e=>Math.min(255,Math.max(0,Math.round(e*t))));function xo(){let e=[],t=[],n=[],r=[],i=[],a=(i,a,o,s,c)=>{let l=a[0]-i[0],u=a[1]-i[1],d=a[2]-i[2],f=s[0]-i[0],p=s[1]-i[1],m=s[2]-i[2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=127/(Math.hypot(h,g,_)||1),y=e.length/3;h*=v,g*=v,_*=v,e.push(...i,...a,...o,...s),r.push(y,y+1,y+2,y,y+2,y+3);for(let e=0;e<4;e++)t.push(h,g,_,0),n.push(c[0],c[1],c[2],255)};return{P:e,N:t,C:n,I:r,L:i,R:{P:[],lane:[],side:[],I:[]},quad:a,box:(e,t,n,r,i,o,s,c,l,u)=>{let d=(a,o,s)=>[e+r*a-i*o,t+s,n+i*a+r*o];a(d(-o,s,0),d(o,s,0),d(o,s,c),d(-o,s,c),l),a(d(o,-s,0),d(-o,-s,0),d(-o,-s,c),d(o,-s,c),l),a(d(o,s,0),d(o,-s,0),d(o,-s,c),d(o,s,c),l),a(d(-o,-s,0),d(-o,s,0),d(-o,s,c),d(-o,-s,c),l),a(d(-o,s,c),d(o,s,c),d(o,-s,c),d(-o,-s,c),l),u&&a(d(-o,-s,0),d(o,-s,0),d(o,s,0),d(-o,s,0),l)},drum:(e,t,n,r,i,o,s)=>{let c=(i,a)=>[e+Math.cos(i/o*6.2832)*r,t+a,n-Math.sin(i/o*6.2832)*r];for(let r=0;r<o;r++)a(c(r,0),c(r+1,0),c(r+1,i),c(r,i),bo(s,.85+r%2*.3)),r%2==0&&a([e,t+i,n],c(r,i),c(r+1,i),c(r+2,i),s)},rope:(e,t,n,r=4)=>{for(let a=0;a<r;a++)for(let o of[a/r,(a+1)/r])i.push(e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o-n*4*o*(1-o),e[2]+(t[2]-e[2])*o)}}}function So({quad:e,box:t},n,r,i){let a=[-.5,.707,.5],o=[.707,0,.707],s=[.5,.707,-.5],c=(e,t,c)=>[n-.06+o[0]*e+s[0]*t+a[0]*c,r+.78+s[1]*t+a[1]*c,i+.06+o[2]*e+s[2]*t+a[2]*c],l=(e,t)=>c(Math.cos(e*.4488)*t,Math.sin(e*.4488)*t*1.08,.55*t*t),u=bo(so,.86);t(n,r,i,1,0,.025,.025,.74,io);for(let t=0;t<14;t++)e(l(t,.27),l(t,.43),l(t+1,.43),l(t+1,.27),u),t%2==0&&e(c(0,0,0),l(t,.27),l(t+1,.27),l(t+2,.27),bo(u,.95));for(let[t,n]of[[.018,0],[0,.018]])e(c(-t,-.44-n,.09),c(t,-.44+n,.09),c(t,-.1+n,.42),c(-t,-.1-n,.42),io);t(...c(0,-.09,.4),.707,.707,.045,.045,.1,lo,!0)}var Co=200,wo=`attribute vec4 lift; uniform vec3 keyDir; varying float vDark;
  void main(){
    float h = lift.w * 15.875; vec3 p = position;
    p.xz -= normalize(keyDir.xz + 1e-5) * h * min(length(keyDir.xz) / max(keyDir.y, .05), 2.5);
    float away = distance(cameraPosition, p); p.y += mix(.07, .25, smoothstep(12., 60., away)) - h;
    vec4 mv = viewMatrix * vec4(p, 1.); vDark = (1. - smoothstep(120., 200., -mv.z)) * (1. - .05 * min(h, 6.));   // from high up as pale as the far edge of a house's shadow beside it
    mv.xyz *= 1. - .0012 - .5 / max(-mv.z, 60.) * smoothstep(20., 90., -mv.z);
    gl_Position = lift.w < 0. ? vec4(2., 2., 2., 1.) : projectionMatrix * mv;
  }`;function To(e,t,n,r){let i=e(new U);i.setAttribute(`position`,new De(new Float32Array(3),3)),i.setAttribute(`normal`,new De(new Int8Array(4),4,!0)),i.setAttribute(`color`,new De(new Uint8Array(4),4,!0)),i.setAttribute(`lift`,i.attributes.normal);for(let e of r){let r=e(i,n);r.visible=r.matrixAutoUpdate=!1,t.add(r)}}function Eo(e,t,n,r){let{keep:i}=e,{ways:a,ground:o,building:s,onRoad:c,places:{boxes:l,rings:u},floors:d,tags:f}=t,{part:p}=n,m=new me,h=i(new P({vertexColors:!0,side:2,transparent:!0,forceSinglePass:!0,blending:0})),g=i(new je({color:`#17191a`,transparent:!0,opacity:.5})),_=t.cast(wo);m.name=`roadside`,To(i,m,h,[(e,t)=>new Fe(e,t),e=>new _e(e,g),e=>new Fe(e,_)]);let v=new Map,y=(e,t)=>(Math.floor(e/Ka)+512)*4096+Math.floor(t/Ka)+512,b=(e,t)=>{let n=y(e,t),r=v.get(n);return r||v.set(n,r={plots:[],boxes:[],rings:[],piers:[],reeds:[],walks:[]}),r};function*x(){for(let[e,t]of a.entries())if(e%40==0&&(yield),!(t.cls>2)){if(t.paved)for(let n=1;n<t.pts.length;n++)b(t.pts[n].x,t.pts[n].z).walks.push(e,n);for(let n=0,r=1;(n+1)*Qa<=t.total;n++){let i=(n+.5)*Qa;for(;t.pts[r].s<i;)r++;b(t.pts[r].x,t.pts[r].z).plots.push(e,n)}}yield;for(let[e,{ring:[t],floor:n}]of u.entries())n<14&&b(t.x,t.y).rings.push(e);for(let e=0;e<l.length;e+=7)e%2100==0&&(yield),p.boxC[e/7]&136||b(l[e],l[e+1]).boxes.push(e);for(let[e,n,r,i,a]of t.piers)b(e[0],e[1]).piers.push([e,n,r,i,a]);yield;for(let e of t.shores)for(let t=1;t<e.length;t++)b(e[t][0],e[t][1]).reeds.push([e,t])}function S(e,t,n){let{pts:r}=e,i=1,a=r.length-1;for(;i<a;){let e=i+a>>1;r[e].s<t?i=e+1:a=e}let s=r[i-1],c=r[i],l=Math.min(1,Math.max(0,(t-s.s)/(c.s-s.s||1))),u=c.x-s.x,d=c.z-s.z,f=Math.hypot(u,d)||1,p=s.x+u*l-d/f*n,m=s.z+d*l+u/f*n;return{x:p,z:m,y:o(p,m),dx:u/f,dz:d/f,near:s.near+(c.near-s.near)*l}}let C=e=>e.width/2+(e.paved?1.95:1.1);function T(e,t,n){if(n<0||(n+.5)*Qa>e.total||e.shops)return null;let r=eo(t+.5)<.5?-1:1,i=S(e,(n+.5)*Qa,r*(C(e)-.35));return i.near<6||i.y<.6||s(i.x,i.z,.4)>0||c(i.x,i.z,.1)||!E(e,n)?null:{...i,side:r}}let E=(e,t)=>[-1,1].some(n=>{let r=S(e,(t+.5)*Qa,n*(e.width/2+9));return s(r.x,r.z,7)>0}),D=new Set;function*O(e){let n=xo(),{quad:i,box:m,drum:h,rope:g,R:_}=n,v=xo(),{quad:y,box:b}=v;n.fine=v;let x=(e,t,n,r,i,a,o,s,c=[1e3,1e3])=>{let l=_.P.length/3;_.P.push(...e[0],...e[1],...t[0],...t[1]),_.lane.push(-1,n,i,a,1,n,i,a,-1,r,i,a,1,r,i,a),_.side.push(...o,c[0],...o,c[0],...s,c[1],...s,c[1]),_.I.push(l,l+1,l+2,l+1,l+3,l+2)};for(let n=0;n<e.walks.length;n+=2){n%60==0&&(yield);let r=a[e.walks[n]],i=e.walks[n+1],s=r.pts[i],c=r.pts[i-1];if(t.onRunway(s.x,s.z)||s.deck)continue;let l=e=>{let t=Math.hypot(e.sx,e.sz)||1;return[[-1,e.yl,e.gl],[1,e.yr,e.gr]].map(([n,r,i])=>{let a=n*(1+(r-i>.85?0:Wa)/t),s=e.x+a*e.sx,c=e.z+a*e.sz;return[s,Math.max(r,o(s,c)+.12),c]})},u=e=>{let t=Math.hypot(e.sx,e.sz)||1;return[e.sx/t,e.sz/t]};x(l(c),l(s),c.s,s.s,r.width+2*Wa,Ga(r,!0),u(c),u(s),[c.near,s.near])}for(let[t,n]of e.reeds){let e=Math.hypot(t[0][0]-t.at(-1)[0],t[0][1]-t.at(-1)[1])<1,r=t.length-1,i=n=>t[e?(n+r)%r:Math.min(r,Math.max(0,n))],a=e=>{let t=i(e-1),n=i(e+1),r=Math.hypot(n[0]-t[0],n[1]-t[1])||1;return[-(n[1]-t[1])/r,(n[0]-t[0])/r]},s=(e,n)=>[-3,7].map(r=>{let i=t[e][0]+n[0]*r,a=t[e][1]+n[1]*r;return[i,Math.max(o(i,a),.1)+.12,a]}),c=a(n-1),l=a(n);x(s(n-1,c),s(n,l),0,9,10,8,c,l)}yield;for(let t=0;t<e.plots.length;t+=2){let n=e.plots[t],o=e.plots[t+1],u=a[n];if(!u.shops){yield;for(let e of[-1,1]){let t=eo(n*7.31+o*3.17+e),a=e*C(u),l=o*Qa,d=S(u,l+Qa/2,e*(C(u)+7.5));if(d.near<9||d.y<.8||s(d.x,d.z,6)<0)continue;let f=t<.4?0:t<.56?1:t<.68?2:3;if(f===3){let i=S(u,l+Qa/2,e*(C(u)+1.1)),a=n*4096+o*2+(e>0);t<.84&&!D.has(a)&&s(i.x,i.z,1.4)<0&&!c(i.x,i.z,1)&&(D.add(a),r.push(i.x*10,i.z*10,Math.round(Math.atan2(i.dz,i.dx)*100)+(t<.76?314:0)));continue}let p=f===1?ro[Math.floor(t*97)%4]:no[Math.floor(t*971)%6],h=f===0?.85+.75*eo(t*91):f===1?1+.6*eo(t*37):1.15,g=f===1?.32:.09;if(f===0&&t*211%1<.4){let n=S(u,l+3.9,e*(C(u)-.55));if(n.near>9&&s(n.x,n.z,.4)<0&&!c(n.x,n.z,.3)){let e=vo[Math.floor(t*777)%3];m(n.x,n.y,n.z,n.dx,n.dz,.27,.31,.92,e),m(n.x,n.y+.92,n.z,n.dx,n.dz,.31,.35,.09,bo(e,1.3),!0)}}let _=eo(t*57)<.75,v=_?[0,2.4,4.7,null,8.1,10.5,Qa]:[0,3.3,6.5,9.7,Qa],x=null;for(let e of v){if(e===null){x=null;continue}let n=S(u,l+e,a),r=n.near>7.5&&n.y>.6&&s(n.x,n.z,.35)<0&&!c(n.x,n.z,.25);if(x&&r){let r=-n.dz*g,a=n.dx*g,o=x,s=(e,t,n)=>[e.x+t*r,e.y+n,e.z+t*a],c=f===1?bo(p,.8+.4*eo(e+t*9)):p,l=f===1?bo(c,1.25):bo(p,1.08);if(f<2){let r=h*(f===1?.9+.2*eo(e+t):1);i(s(o,1,-.4),s(n,1,-.4),s(n,1,r),s(o,1,r),c),i(s(n,-1,-.4),s(o,-1,-.4),s(o,-1,r),s(n,-1,r),c),i(s(o,1,r),s(n,1,r),s(n,-1,r),s(o,-1,r),l)}else for(let e of[.25,.68,1.08])y(s(o,0,e),s(n,0,e),s(n,0,e+.07),s(o,0,e+.07),t*971%1<.5?so:ao)}if(r&&f===2?b(n.x,n.y-.3,n.z,n.dx,n.dz,.05,.05,1.5,t*971%1<.5?so:ao):r&&f===0&&_&&(e===4.7||e===8.1)&&(m(n.x,n.y-.4,n.z,n.dx,n.dz,.2,.2,h+.75,p),m(n.x,n.y+h+.35,n.z,n.dx,n.dz,.26,.26,.09,bo(p,1.1),!0)),r&&f===0&&e===8.1&&_&&t*313%1<.5){let e=S(u,l+4.9,a),t=S(u,l+7.9,a);for(let n of[.12,h-.05])y([e.x,e.y+n,e.z],[t.x,t.y+n,t.z],[t.x,t.y+n+.06,t.z],[e.x,e.y+n+.06,e.z],io);for(let n=0;n<=12;n++){let r=n/12,i=e.x+(t.x-e.x)*r,a=e.z+(t.z-e.z)*r,o=e.y+(t.y-e.y)*r;y([i,o+.12,a],[i+e.dx*.035,o+.12,a+e.dz*.035],[i+e.dx*.035,o+h,a+e.dz*.035],[i,o+h,a],io)}}x=r?n:null}}if(o%$a===1){let t=T(u,n,o);if(!t)continue;let r=eo(n*3.3+o)<.6?ao:oo,i=e=>[-.85,0,.85].map(t=>[e.x-e.dz*t,e.y+8.05+(t?0:.3),e.z+e.dx*t]);m(t.x,t.y-.5,t.z,t.dx,t.dz,.13,.13,8.9,r),m(t.x,t.y+7.8,t.z,-t.dz,t.dx,1,.06,.13,r,!0),eo(n+o*1.7)<.22&&h(t.x+t.dx*.42,t.y+6.3,t.z+t.dz*.42,.27,.85,8,lo);let a=T(u,n,o+$a)??T(u,n,o+6);if(a){let e=i(t),n=i(a),r=t.side!==a.side;e.forEach((e,t)=>g(e,n[r?2-t:t],.75)),g([t.x,t.y+6.1,t.z],[a.x,a.y+6.1,a.z],.95)}let s=676,c=-1;for(let n of e.boxes){let e=(l[n]-t.x)**2+(l[n+1]-t.z)**2;e<s&&l[n+6]-d[n/7]<11&&(s=e,c=n)}if(c>=0){let[e,n,r,i,a,o,s]=l.slice(c,c+7),u=Math.sign((t.x-e)*r+(t.z-n)*i)*a*.9,f=Math.sign((t.z-n)*r-(t.x-e)*i)*o*.9;g([t.x,t.y+6.1,t.z],[e+r*u-i*f,Math.max(d[c/7]+2.2,s-1.1),n+i*u+r*f],.5)}}}}let w=(e,t,n,r,a,o,s=lo)=>{let c=(i,s)=>{let c=s%6,l=c*1.0472+o*6,u=r*[1,.95,.6][i]*(.78+.4*eo(o*53+c*3.1+i*7));return[e+Math.cos(l)*u,t+a*[0,.55,.9][i]*(.85+.3*eo(o*29+c*1.7+i)),n-Math.sin(l)*u]},l=bo(s,.55+.4*eo(o*13));for(let r=0;r<6;r++)i(c(0,r),c(0,r+1),c(1,r+1),c(1,r),bo(l,.8)),i(c(1,r),c(1,r+1),c(2,r+1),c(2,r),l),r%2==0&&i([e,t+a,n],c(2,r),c(2,r+1),c(2,r+2),bo(l,1.1))},E=(e,t,n,r,i,a)=>{let o=(a,o,s)=>[e+r*a-i*s,t+o,n+i*a+r*s],s=bo(a,.72),c=(e,t)=>{for(let n=1;n<e.length;n++){let[[r,i,a],[s,c,l]]=[e[n-1],e[n]];y(o(r,i,-a),o(r,i,a),o(s,c,l),o(s,c,-l),t[n-1])}},l=(e,...t)=>{for(let n of[-1,1])y(...t.map(([e,t,r])=>o(e,t,r*n)),e)};c([[-.84,.5,.07],[-.86,.62,.1],[-.7,.7,.13],[-.08,.66,.12],[0,.3,.13],[.3,.27,.13],[.25,.6,.17],[.14,.9,.14],[.19,.93,.12],[.31,.62,.16],[.38,.3,.1]],[a,a,a,a,io,s,s,a,a,a]),l(a,[-.84,.5,.07],[-.86,.62,.1],[-.7,.7,.13],[-.45,.4,.14]),l(a,[-.45,.4,.14],[-.7,.7,.13],[-.08,.66,.12],[0,.3,.13]),l(s,[-.4,.3,.1],[-.45,.4,.14],[0,.3,.13],[-.02,.22,.1]),c([[-.74,.7,.11],[-.66,.79,.12],[-.36,.76,.12],[-.1,.75,.1],[-.05,.66,.1]],[co,co,co,co]),l(co,[-.74,.7,.11],[-.66,.79,.12],[-.1,.75,.1],[-.05,.66,.1]),c([[.1,.9,.09],[.1,1.02,.09],[.24,1.02,.08],[.28,.94,.07],[.22,.86,.08]],[a,a,so,a]),l(a,[.1,.9,.09],[.1,1.02,.09],[.24,1.02,.08],[.28,.94,.07]),l(co,[.1,.99,.08],[.06,1.01,.32],[.11,1.01,.32],[.15,.99,.08]),l(co,[.1,.95,.2],[.06,.97,.32],[.06,1.01,.32],[.1,1,.2]),l(io,[.14,1.16,.2],[.14,1.16,.29],[.14,1.23,.29],[.14,1.23,.2]);for(let[e,t]of[[-.6,0],[.62,1]]){let n=(t,n,r)=>o(e+Math.cos(t*.7854)*n,.23+Math.sin(t*.7854)*n,r);for(let e=0;e<8;e++)y(n(e,.23,-.05),n(e+1,.23,-.05),n(e+1,.23,.05),n(e,.23,.05),co);for(let e of[-.05,.05]){for(let t=0;t<8;t+=2)y(n(0,0,e),n(t,.23,e),n(t+1,.23,e),n(t+2,.23,e),co);for(let t of[0,4])y(n(t,.12,e*1.1),n(t+1.33,.12,e*1.1),n(t+2.67,.12,e*1.1),n(t+4,.12,e*1.1),oo)}if(t){for(let e=.6;e<3.6;e++)y(n(e,.28,-.07),n(e+1,.28,-.07),n(e+1,.28,.07),n(e,.28,.07),a);l(io,[.32,.5,.06],[.36,.5,.06],[e+.02,.23,.06],[e-.03,.23,.06])}}l(co,[-.84,.28,.1],[-.84,.36,.1],[-.4,.36,.12],[-.4,.28,.12])};for(let t=0;t<e.plots.length;t+=2){let n=e.plots[t],i=e.plots[t+1],o=a[n];if(o.shops&&o.paved){yield;for(let e of[-1,1])for(let t of[.25,.75]){let a=(i+t)*Qa,c=S(o,a,e*(o.width/2+.5)),l=eo(n*5.71+i*2.3+e*.7+t),u=[c.dz*e,-c.dx*e],d=c.y+.12;if(!(c.near<10||c.y<.8||s(c.x,c.z,.55)>=0)){if(o.surface!==3&&l<.42){let c=S(o,a,e*(o.width/2+.3)),l=-1-n*16384-i*4-(t>.5)*2-(e>0);!D.has(l)&&!(o.oneway&&e<0)&&s(c.x,c.z,1.15)<0&&(D.add(l),r.push(c.x*10,c.z*10,Math.round(Math.atan2(c.dz,c.dx)*100)+(e<0?314:0)))}else if(s(c.x-u[0]*3,c.z-u[1]*3,3)<0)continue;else if(l<.55)for(let t=0;t<2+l*97%3;t++){let n=S(o,a+t*.78-.9,e*(o.width/2+.95)),r=.2*(eo(l*31+t)-.5);s(n.x,n.z,.7)<0&&E(n.x,n.y+.12,n.z,u[0]-u[1]*r,u[1]+u[0]*r,yo[Math.floor(l*571+t*3)%5])}else if(l<.7){let e=bo(lo,.9+.3*eo(l*9));m(c.x,d-.15,c.z,c.dx,c.dz,.4,.4,.66,e),m(c.x,d+.46,c.z,c.dx,c.dz,.46,.46,.1,bo(e,1.1),!0);for(let e of[-.18,.2])w(c.x+c.dx*e,d+.5,c.z+c.dz*e,.34,.34+.4*eo(l*5+e),l+e,bo(ro[Math.floor(l*313)%4],1.9))}else if(l<.78){for(let e of[-.62,.62])m(c.x+c.dx*e,d,c.z+c.dz*e,c.dx,c.dz,.05,.2,.42,io);m(c.x,d+.42,c.z,c.dx,c.dz,.85,.23,.05,ao,!0);for(let e of[.58,.76]){let t=(e,t)=>[c.x+c.dx*e+u[0]*.25,d+t,c.z+c.dz*e+u[1]*.25];y(t(-.85,e),t(.85,e),t(.85,e+.13),t(-.85,e+.13),ao)}}else if(l<.87)h(c.x,d,c.z,.23,.78,8,vo[0]),h(c.x,d+.78,c.z,.26,.09,8,co);else for(let e of[-1.4,0,1.4])h(c.x+c.dx*e+u[0]*.2,d,c.z+c.dz*e+u[1]*.2,.07,.82,6,io)}}}}let O=(e,t,n,r,i,a)=>{for(let[l,u]of[.5,1.7].entries())for(let d=-i-.4+l*.6,f=0;d<i+.6;f++){let i=eo(e*1.7+t*3.1+f*5.3+l*91),p=.75+.6*i,m=e+n*u-r*d,h=t+r*u+n*d,g=o(m,h);d+=p*1.35,g<1.1&&a-g>.55&&s(m,h,0)<0&&!c(m,h,.6)&&w(m,g-.35,h,p,Math.min(a-g+.15,1.9)*(l?.5:.8)*(.75+.4*eo(i*77))+.35,i)}};for(let t of e.rings){yield;let{ring:e,floor:n}=u[t];e.forEach((t,r)=>{let i=e[(r+1)%e.length],a=Math.hypot(i.x-t.x,i.y-t.y)||1;O((t.x+i.x)/2,(t.y+i.y)/2,(i.y-t.y)/a,-(i.x-t.x)/a,a/2,n)})}let k=(e,t,n,r,i)=>{let a=(r,i,a,o,s,c)=>y(e(s,t+r,n+a),e(s,t+i,n+a),e(s,t+i,n+o),e(s,t+r,n+o),c),[o,,s]=e(.24,t,0),c=(r,i,a)=>e(a,t-.13+Math.cos(r*.628)*i,n+.28+Math.sin(r*.628)*i);b(o,n,s,r,i,.42,.15,.56,mo,!0);for(let r=0;r<10;r+=2)y(e(.396,t-.13,n+.28),c(r,.215,.396),c(r+1,.215,.396),c(r+2,.215,.396),co);for(let e=0;e<10;e++)y(c(e,.125,.402),c(e,.15,.402),c(e+1,.15,.402),c(e+1,.125,.402),oo);for(let e of[-.05,.05])a(-.13+e-.008,-.13+e+.008,.08,.48,.404,oo);for(let e=0;e<6;e++)a(.16,.36,.1+e*.065,.125+e*.065,.396,oo);for(let r of[-.3,.3])y(e(.02,t+r,n-.02),e(.42,t+r,n-.02),e(.02,t+r,n-.24),e(.02,t+r,n-.24),io);a(-.36,.46,-.13,0,.02,ho)};for(let[t,n]of e.boxes.entries()){t%2==0&&(yield);let e=n/7,r=l[n],a=l[n+1],u=l[n+2],g=l[n+3],_=l[n+4],b=l[n+5],x=d[e],S=l[n+6]-x,C=p.boxF[e],w=p.boxC[e]>>4&7,T=f[e]%1,E=eo(e*1.31);if(x<14)for(let[e,t,n,i]of[[u,g,_,b],[-u,-g,_,b],[-g,u,b,_],[g,-u,b,_]])O(r+e*n,a+t*n,e,t,i,x);if(!(_<1.6||b<1.6||w>1&&w<5)){for(let[t,n,l,d,f,v]of[[1,u,g,_,b,1],[2,-u,-g,_,b,-1],[4,-g,u,b,_,1],[8,g,-u,b,_,-1]]){let v=t<3?-g:u,D=t<3?u:g,O=(e,t,i)=>[r+n*(d+e)+v*t,i,a+l*(d+e)+D*t],A=(e,t)=>{let[n,,r]=O(e,t,0);return s(n,r,0)<0&&!c(n,r,.15)};if(!(C&t)){if(E<.5&&S>2.6){let n=Math.max(1,Math.floor(f*2/3.2)),r=n>1?(1+Math.floor(eo(e+t)*(n-1)))*f*2/n-f:f-.62,i=x+.95+2.85*Math.floor(eo(e*t)*Math.max(1,Math.floor(S/2.85)));f>1.75&&i<x+S*(p.boxS[e]===3||T<.86&&_*b<90?.74:1)-.75&&k(O,r,i,v,D)}if(w===0&&E>.82&&t===(C&3?4:1)&&A(1,0)&&A(1.8,0)){let[e,,t]=O(1,0,0),n=o(e,t);m(e,n-.3,t,v,D,.85,.85,.45,lo),h(e,n+.15,t,.68,1.5,10,uo)}continue}let j=Math.min(f-.15,4.2),M=bo(so,.86+.14*eo(e*5.1)),N=C&16,P=N?1.35:1.8,F=Math.max(1,Math.floor(f*2/3.2)),I=f*2/F,ee=w?0:(Math.floor(F*(T*131.3%1))+.5)*I-f-(F<2&&I>3.4?.24*I:0),te=0,ne=N?(Math.floor(F*(T*131.3%1*5.9%1))+.5)*I-f:w?0:ee;if(N&&A(P,0)&&A(P,f*.8)&&A(P,-f*.8)){let t=f-.08;if(S>6.2){let e=x+2.95,n=Math.max(1,Math.round(t*2/2.9)),r=Math.min(x+S-.15,e+2.75);i(O(0,-t,e),O(0,t,e),O(P,t,e),O(P,-t,e),bo(M,.8)),i(O(P,-t,e-.2),O(P,t,e-.2),O(P,t,e+.06),O(P,-t,e+.06),M);for(let e=0;e<=n;e++){let[i,,a]=O(P-.1,-t+.08+(t*2-.16)*e/n,0),s=o(i,a)-.3;m(i,s,a,v,D,.065,.065,r-s,M)}for(let n of[.12,.95])y(O(P-.05,-t,e+n),O(P-.05,t,e+n),O(P-.05,t,e+n+.07),O(P-.05,-t,e+n+.07),M);for(let n=-t;n<t;n+=.34)y(O(P-.05,n,e+.1),O(P-.05,n+.05,e+.1),O(P-.05,n+.05,e+.98),O(P-.05,n,e+.98),M);for(let i=0;i<=n;i++)for(let a of[-1,1])for(let o of[e-.2,r-.02]){let e=-t+.08+(t*2-.16)*i/n;Math.abs(e+a*.4)<t&&y(O(P-.1,e,o),O(P-.1,e+a*.42,o),O(P-.1,e+a*.14,o-.14),O(P-.1,e,o-.44),M)}if(E*23%1<.5)for(let e=-t;e<t-.2;e+=.27)y(O(P+.2,e,r),O(P+.2,e+.27,r),O(P+.2,e+.18,r-.17),O(P+.2,e+.09,r-.17),M);let a=bo(E<.4?go[Math.floor(E*40)%6]:lo,.9);i(O(0,-t,r+.28),O(0,t,r+.28),O(P+.25,t,r-.02),O(P+.25,-t,r-.02),a)}else{let e=go[Math.floor(E*60)%6],n=Math.max(2,Math.round(t*2/.8)),r=E*17%1;if(r<.25){if(i(O(0,-t,x+2.9),O(0,t,x+2.9),O(P,t,x+2.76),O(P,-t,x+2.76),bo(lo,.95)),i(O(P,-t,x+2.6),O(P,t,x+2.6),O(P,t,x+2.8),O(P,-t,x+2.8),bo(e,.9)),S>3.7)for(let e=0;e<=Math.ceil(t);e++){let n=-t+.1+(t*2-.2)*e/Math.ceil(t);y(O(.02,n,x+3.6),O(.02,n+.04,x+3.6),O(P-.1,n+.04,x+2.8),O(P-.1,n,x+2.8),io)}}else{for(let a=0;a<n;a++){let o=-t+t*2*a/n,s=-t+t*2*(a+1)/n,c=a%2&&r<.68?go[4]:e;i(O(0,o,x+3.05),O(0,s,x+3.05),O(P,s,x+2.5),O(P,o,x+2.5),c),i(O(P,o,x+2.28),O(P,s,x+2.28),O(P,s,x+2.5),O(P,o,x+2.5),r<.68?bo(c,.92):go[4])}for(let n of[-t,t])i(O(0,n,x+3.05),O(P,n,x+2.5),O(P,n,x+2.28),O(0,n,x+2.5),bo(e,.85))}}let n=ne+(ne>0?-2.6:1),[r,,a]=O(.72,n+.8,0),s=o(r,a)+.12;if(f>2.6&&E*41%1<.5&&Math.abs(x-s)<.5){for(let e of[0,1.66])y(O(.72,n+e,s),O(.72,n+e+.04,s),O(.72,n+e+.04,s+1.5),O(.72,n+e,s+1.5),io);y(O(.72,n,s+1.44),O(.72,n+1.7,s+1.44),O(.72,n+1.7,s+1.48),O(.72,n,s+1.48),io);for(let t=0;t<6;t++){let r=n+.06+t*.27,i=s+.62+.2*eo(e+t),a=.72+t%2*.05;y(O(a,r,i),O(a,r+.25,i),O(a,r+.25,s+1.43),O(a,r,s+1.43),_o[Math.floor(eo(e*3.1+t*1.7)*7)])}}}else if(!N&&w===0&&E>.38&&E<.78&&S>2.9&&S<8&&A(P+.3,0)&&A(P+.3,j)&&A(P+.3,-j)){let e=Math.max(j-f,Math.min(f-j,ee)),t=Math.max(2,Math.round(j/1.2)),n=x+2.62,r=x+2.3,a=Math.min(...[-j,0,j].map(t=>{let[n,,r]=O(P,e+t,0);return o(n,r)}))-.3,s=E<.55?bo([165,62,45],.5):bo(lo,.9),[c,,l]=O(P/2,e,0);if(x-a<3.5){m(c,a,l,v,D,j,P/2,Math.max(.05,x-a-.02),lo),i(O(0,e-j-.2,n+.12),O(0,e+j+.2,n+.12),O(P+.25,e+j+.2,r),O(P+.25,e-j-.2,r),s),i(O(P+.25,e-j-.2,r-.16),O(P+.25,e+j+.2,r-.16),O(P+.25,e+j+.2,r),O(P+.25,e-j-.2,r),M);for(let n=0;n<=t;n++){let[r,,i]=O(P-.1,e-j+.08+(j*2-.16)*n/t,0);m(r,x-.05,i,v,D,.06,.06,2.38,M)}for(let[t,n]of[[-j,ee-.8],[ee+.8,j+e]].map(([t,n],r)=>r?[t,n]:[t+e,n]))if(n-t>.4){y(O(P-.1,t,x+.82),O(P-.1,n,x+.82),O(P-.1,n,x+.9),O(P-.1,t,x+.9),M);for(let e=t;e<n;e+=.3)y(O(P-.1,e,x),O(P-.1,e+.045,x),O(P-.1,e+.045,x+.84),O(P-.1,e,x+.84),M)}te=P}}let[re,,ie]=O(te+.8,ne,0),ae=x-o(re,ie);if((w===0||N)&&ae>.24&&ae<3&&A(te+.4+.27*Math.ceil(ae/.19),ne)){let e=Math.ceil(ae/.19);for(let t=1;t<=e;t++){let n=x-(t-1)*ae/e-.02,r=te+.27*t;y(O(r-.27,ne-.7,n),O(r-.27,ne+.7,n),O(r,ne+.7,n),O(r,ne-.7,n),bo(lo,1.1)),y(O(r,ne-.7,n-ae/e-.03),O(r,ne+.7,n-ae/e-.03),O(r,ne+.7,n),O(r,ne-.7,n),bo(lo,.8))}for(let t of[-.7,.7])y(O(te,ne+t,x-ae-.4),O(te+.27*e,ne+t,x-ae-.4),O(te+.27*e,ne+t,x-ae+.1),O(te,ne+t,x),bo(lo,.9))}}w===0&&E<.32&&_*b<90&&T<.86&&So(v,r+u*_*.4,l[n+6]-.25,a+g*_*.4)}}for(let[t,n,r,a,o]of e.piers){yield;let e=Math.hypot(n[0]-t[0],n[1]-t[1])||1,s=(n[0]-t[0])/e,c=(n[1]-t[1])/e,l=o/2;if(o)for(let n of[-1,1]){let o=(e,r)=>[t[0]+s*e-c*l*n,r,t[1]+c*e+s*l*n];i(o(0,r-.34),o(e,a-.34),o(e,a+.02),o(0,r+.02),ao);for(let t=1;t<e;t+=4){let[n,,i]=o(t,0);h(n,-1.4,i,.14,r+(a-r)*t/e+1.4+(Math.round(t/4)%2?.75:-.05),6,bo(oo,.8))}}else for(let n=0;n<=e;n+=4.6)for(let e of[-1.1,1.1]){let r=eo(t[0]+n*1.7+e);r>.16&&h(t[0]+s*n-c*e,-1.4,t[1]+c*n+s*e,.15,2.5+.7*r,6,bo(oo,.55+.25*r))}}for(let[t,[n,r]]of e.reeds.entries()){t%4==0&&(yield);let e=n[r-1],i=n[r],a=Math.hypot(i[0]-e[0],i[1]-e[1]),l=(i[0]-e[0])/(a||1),u=(i[1]-e[1])/(a||1);for(let t=0;t<a;t+=.6){let n=e[0]+l*t,r=e[1]+u*t,i=Math.round(n*7+r*131);if(Math.sin(n*.071+r*.043)+Math.sin(r*.113-n*.029)+eo(i)<.3)continue;let a=(eo(i+.3)-.16)*3.4,d=n-u*a,f=r+l*a,p=Math.max(o(d,f),0);if(p>1.8||c(d,f,.8)||s(d,f,.8)>0)continue;let m=.8+1.1*eo(i+.9);for(let e=0;e<11;e++){let t=e*2.4+i,n=Math.cos(t),r=Math.sin(t),a=m*(.6+.4*eo(i+e)),o=d+n*.3*eo(e+i*.7),s=f+r*.3*eo(e+i*.7),c=.12+.25*eo(i+e*.13),l=bo(eo(i+e*1.9)<.7?fo:po,.75+.5*eo(e*3.1+i));y([o-r*.05,p-.1,s+n*.05],[o+r*.05,p-.1,s-n*.05],[o+n*c*a*.6+r*.02,p+a*.7,s+r*c*a*.6-n*.02],[o+n*c*a,p+a,s+r*c*a],l)}}}for(let e=0;e<n.P.length;e+=3){e%1500==0&&(yield);let t=o(n.P[e],n.P[e+2]);n.N[e/3*4+3]=t<.3?-127:Math.min(127,Math.max(0,Math.round((n.P[e+1]-t)*8)))}return n}let k=new Map,A=new w,j=new ee,M=[],N=``,F={run:x()},I=-1,te=!1,ne=e=>{for(let t of e.parts)m.remove(t),t.geometry.dispose()};function re(e,n){let r=Math.floor(e/4096)-512,i=e%4096-512,a=[],o=new We;for(let[e,t,r]of[[n,1e9,1e9],[n.fine,Ya,Ya/2]])if(e.I.length){let i=new U;i.setAttribute(`position`,new De(new Float32Array(e.P),3)),i.setAttribute(`normal`,new De(new Int8Array(e.N),4,!0)),i.setAttribute(`color`,new De(new Uint8Array(e.C),4,!0)),i.setAttribute(`lift`,i.attributes.normal),i.setIndex(new De(e.P.length/3>65535?new Uint32Array(e.I):new Uint16Array(e.I),1)),a.push(Object.assign(new Fe(i,h),{reach:t,low:r,renderOrder:.2})),e===n&&a.push(Object.assign(new Fe(i,_),{reach:Co,low:-1e9,renderOrder:1.1}))}if(n.L.length){let e=new U;e.setAttribute(`position`,new De(new Float32Array(n.L),3)),a.push(Object.assign(new _e(e,g),{reach:Xa}))}if(n.R.I.length){let e=new U,{P:r,lane:i,side:o,I:s}=n.R;for(let[t,n,a]of[[`position`,r,3],[`lane`,i,4],[`side`,o,3]])e.setAttribute(t,new De(new Float32Array(n),a));e.setIndex(new De(new Uint32Array(s),1));let c=Object.assign(new Fe(e,t.roadMat),{reach:Za});c.renderOrder=-.5,a.push(c)}for(let{geometry:e}of a)e.computeBoundingSphere(),o.union(e.boundingSphere);n.I.length&&(o.radius+=20);for(let e of a)e.frustumCulled=e.matrixAutoUpdate=e.visible=!1,m.add(e);k.set(e,{parts:a,ball:o,x:(r+.5)*Ka,z:(i+.5)*Ka,quads:(n.I.length+n.fine.I.length)/6})}function ie(e,t){let n=e.position,r=qa[t],i=n.y-Math.max(0,o(n.x,n.z))<r;if(m.visible=t>0&&i,!m.visible)return;let a=Math.floor(n.x/Ka*2)+`,`+Math.floor(n.z/Ka*2);if(te&&(a!==N||t!==I)){N=a,I=t,M=[];for(let[e,t]of k)Math.hypot(t.x-n.x,t.z-n.z)>r+Ka*1.8&&(ne(t),k.delete(e));let e=Math.ceil(r/Ka)+1,i=Math.floor(n.x/Ka),o=Math.floor(n.z/Ka);for(let t=i-e;t<=i+e;t++)for(let i=o-e;i<=o+e;i++){let e=(t+512)*4096+i+512,a=Math.hypot((t+.5)*Ka-n.x,(i+.5)*Ka-n.z);a<r+Ka*.6&&!k.has(e)&&v.has(e)&&F?.k!==e&&M.push([a,e])}M.sort((e,t)=>e[0]-t[0])}if(!F&&M.length){let e=M.shift()[1];F={k:e,run:O(v.get(e))}}if(F)for(let e=performance.now()+Ja;;){let t=F.run.next();if(t.done){te&&re(F.k,t.value),te=!0,F=null;break}if(performance.now()>e)break}A.setFromProjectionMatrix(j.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let{parts:e,ball:i}of k.values()){let a=n.distanceTo(i.center)-i.radius,o=a<r&&A.intersectsSphere(i);for(let n of e)n.visible=o&&a<(t>1?n.reach:n.low??n.reach)}}return{group:m,update:ie,stats:()=>({squares:k.size,waiting:m.visible?M.length+(F||!N?1:0):0,quads:[...k.values()].reduce((e,t)=>e+t.quads,0)})}}var Do=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)},Oo=[`#d9d4c4`,`#c4473a`,`#2f6fa3`,`#e0b03c`,`#3c8a78`],ko=[0,900,1300];function Ao(e,t,n,r){let i=[],a=n,o=0;for(let n=2;n<e.length;n+=2){let s=e[n-2],c=e[n-1],l=Math.hypot(e[n]-s,e[n+1]-c)||1,u=(e[n]-s)/l,d=(e[n+1]-c)/l;for(;a<=o+l;a+=t)i.push({x:s+u*(a-o)-d*r,z:c+d*(a-o)+u*r,dx:u,dz:d,s:a});o+=l}return i}var jo=e=>Ao(e,12,4,3.8),Mo=e=>Ao(e,24,10,3.5),No=(e,t)=>{let n=e.index?e.toNonIndexed():e,r=new a(t),i=n.attributes.position.count,o=new Float32Array(i*3);for(let e=0;e<i;e++)r.toArray(o,e*3);return n.setAttribute(`color`,new z(o,3)),n.deleteAttribute(`uv`),n};function Po(e,t,n){let{keep:r}=e,{ground:i,building:o}=t,s=Object.assign(new me,{name:`bay`}),c=new B,l=[],u={waiting:0,umbrellas:0,beds:0},d=r(new P({vertexColors:!0,side:2})),f=e=>{let t=e.clone();return t.setAttribute(`color`,new z([0,0,0],3)),r(t)};To(r,s,d,[(e,t)=>r(new K(f(e),t,1)),(e,t)=>{let n=r(new K(f(e),t,1));return n.setColorAt(0,new a),n}]);let p=Ao(n,60,0,12);function*m(){let e=xo(),{quad:t,box:f,drum:p}=e,[m,h,g,_,v]=[`#d6cfbf`,`#26312f`,`#f1ead6`,`#8a6a48`,`#ece6d8`].map(to),y=(e,t)=>i(e,t)>.72&&o(e,t,1)<0,b=Ao(n,3,0,2.95);for(let[e,t]of b.entries()){let n=b[e+1];if(e%12==0&&(yield),!n||e%8==7)continue;let r=Math.hypot(n.x-t.x,n.z-t.z),a=(n.x-t.x)/r,o=(n.z-t.z)/r,s=Math.min(i(t.x,t.z),i(n.x,n.z));f((t.x+n.x)/2,s-.5,(t.z+n.z)/2,a,o,r/2+.02,.16,1.32,m)}for(let e of Mo(n)){yield;let t=i(e.x,e.z);p(e.x,t-.2,e.z,.13,.8,8,h),p(e.x,t+.5,e.z,.055,3.5,6,h),f(e.x,t+3.95,e.z,-e.dz,e.dx,.5,.035,.05,h,!0);for(let n of[-.42,.42])p(e.x-e.dz*n,t+3.6,e.z+e.dx*n,.15,.34,8,g)}yield;let x=[],S=[];for(let e of Ao(n,4.6,2,0)){yield;let t=Math.floor(e.s/44),n=e.s-t*44,r=-e.dz,a=e.dx;if(n>34||Do(t*3.7)<.2)continue;let o=8;for(;o<60&&i(e.x+r*o,e.z+a*o)>.85;)o+=1;for(let n=8.5,s=0;n<o-3&&s<4;n+=4.8,s++){let o=e.s*13+s,c=(Do(o)-.5)*.9,l=e.x+r*(n+c)+e.dx*c,u=e.z+a*(n+c)+e.dz*c;if(Do(o+.4)<.24||!y(l,u))continue;let d=Math.atan2(r,a)+(Do(o+.8)-.5)*.42;x.push([l,i(l,u),u,d,Do(t*7.1)<.3&&Do(o+2)<.5?0:1+Math.floor(Do(t*5.3)*4)]);for(let e of[-1,1])if(Do(o+e)>.12){let t=l+Math.cos(d)*e*.95,n=u-Math.sin(d)*e*.95;y(t,n)&&S.push([t,i(t,n),n,d+(Do(o+e*.3)-.5)*.2])}}}for(let[e,r]of Ao(n,44,39,7.2).entries()){if(yield,!y(r.x,r.z)||Do(e+.6)<.22||o(r.x,r.z,3.4)>0)continue;let n=Math.max(...[[-3,-2],[3,-2],[3,2],[-3,2]].map(([e,t])=>i(r.x+r.dx*e-r.dz*t,r.z+r.dz*e+r.dx*t)))+.12,a=to([`#3f8f8a`,`#c9653f`,`#e0b85a`,`#5f86ad`][e%4]),s=Do(e*2.3)<.55?to(`#a08a5c`):bo(a,.9),c=(e,t,i)=>[r.x+r.dx*e-r.dz*t,n+i,r.z+r.dz*e+r.dx*t];f(r.x,n-.9,r.z,r.dx,r.dz,3.1,2.1,.92,_);for(let[e,t,i,o]of[[0,1.5,2.6,.28],[0,-1.5,2.6,.28],[2.35,0,.28,1.3],[-2.35,0,.28,1.3]]){let[s,,l]=c(e,t,0);f(s,n,l,r.dx,r.dz,i,o,1.02,a),f(s,n+1.02,l,r.dx,r.dz,i+.1,o+.12,.07,_,!0)}for(let e of[-2.7,2.7])for(let t of[-1.8,1.8]){let[i,,a]=c(e,t,0);f(i,n,a,r.dx,r.dz,.07,.07,2.5,v)}let l=[[-3.5,-2.6],[3.5,-2.6],[3.5,2.6],[-3.5,2.6]].map(([e,t])=>c(e,t,2.4)),u=[c(-1.3,0,3.9),c(1.3,0,3.9)];t(l[3],l[2],u[1],u[0],s),t(l[1],l[0],u[0],u[1],s),t(l[2],l[1],u[1],u[1],bo(s,.92)),t(l[0],l[3],u[0],u[0],bo(s,.92));for(let e=0;e<4;e++){let n=l[e],r=l[(e+1)%4];t([n[0],n[1]-.18,n[2]],[r[0],r[1]-.18,r[2]],r,n,bo(s,.8))}for(let e=-2;e<=2;e++)for(let t of[-2.25,2.25]){let[r,,i]=c(e*.95,t,0);y(r,i)&&(f(r,n-.3,i,1,0,.04,.04,1,h),f(r,n+.7,i,1,0,.19,.19,.06,bo(a,.8),!0))}}yield;let[C,w,T,E,D,O,k]=[6248.4,1808.7,Math.cos(1.66),Math.sin(1.66),15.21,7.94,3.0625],A=o(C,w);if(A>0){let[e,t,n,r]=[`#e6dfd6`,`#93a5a8`,`#e4e5e2`,`#aca0b6`].map(to),i=(e,t,n,r,i,a,o,s)=>f(C+T*e-E*t,A-24.5+i,w+E*e+T*t,T,E,n,r,a,o,s);for(let[a,o,s,c]of[[D,O,1,0],[-D,-O,1,0],[O,D,0,1]]){let c=Math.abs(a)-.5,l=Math.sign(o),u=(e,t,n,r,...a)=>s?i(e,l*(Math.abs(o)+t),n,r,...a):i(l*(Math.abs(o)+t),e,r,n,...a),d=Math.round(c/2.6);for(let r=1;r<8;r++){let i=r*k;u(0,.75,c,.75,i-.2,.22,e,!0),u(0,1.42,c,.02,i+.1,.86,t),u(0,1.42,c,.04,i+.98,.06,n,!0)}for(let e=0;e<=d;e++)u(-c+2*c*e/d,.7,.08,.7,k,k*7-.1,r);yield}}yield;let j=r(new U);j.setAttribute(`position`,new De(new Float32Array(e.P),3)),j.setAttribute(`normal`,new De(new Int8Array(e.N),4,!0)),j.setAttribute(`color`,new De(new Uint8Array(e.C),4,!0)),j.setIndex(e.I),j.computeBoundingSphere();let M=new Fe(j,d);M.matrixAutoUpdate=!1,M.name=`sea front`,yield;let N=Fi([new se(1.55,.55,12,1,!0).translate(0,2.42,0),new J(1.55,1.52,.16,12,1,!0).translate(0,2.07,0)].map(e=>No(e,`#ffffff`))),P=No(new J(.03,.03,2.6,5,1,!0).translate(0,1.3,0),`#d8d5cc`),F=Fi([No(new ke(.62,.07,1.3).translate(0,.34,.3),`#e9e6dc`),No(new ke(.62,.07,.75).rotateX(.62).translate(0,.54,-.62),`#e9e6dc`),No(new ke(.5,.3,.06).translate(0,.16,.8),`#b9b4a6`),No(new ke(.5,.3,.06).translate(0,.16,-.3),`#b9b4a6`)]),I=(e,t,n)=>{let i=r(new K(r(e),d,Math.max(1,t.length)));return t.forEach(([e,t,r,o,s],l)=>{c.position.set(e,t,r),c.rotation.set(0,o,0),c.updateMatrix(),i.setMatrixAt(l,c.matrix),n&&i.setColorAt(l,new a(Oo[s]))}),i.count=t.length,i.matrixAutoUpdate=!1,i.computeBoundingSphere(),i};s.add(M),yield,s.add(I(N,x,!0)),yield,l.push(I(P,x),I(F,S)),s.add(...l);for(let e of s.children)e.updateMatrixWorld(!0);Object.assign(u,{umbrellas:x.length,beds:S.length})}let h=null,g=!1;return{group:s,update(e,t){let n=1/0;for(let{x:t,z:r}of p)n=Math.min(n,Math.hypot(e.position.x-t,e.position.y,e.position.z-r));if(s.visible=n<ko[t],g)for(let e of l)e.visible=n<230;if(s.visible&&!g){h??=m(),u.waiting=1;for(let e=performance.now()+1.2;performance.now()<e&&!g;)g=h.next().done;g&&(u.waiting=0)}},stats:()=>u}}var Fo=2*Math.PI,Io=[0,1,0],Lo=[1,0,0],Ro=[-1,1],zo=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Bo=(e,t,n)=>e+(t-e)*n,Vo=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ho=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Uo=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},Wo=e=>{let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)},Go=(e,t)=>{for(let n=0;n<e;n++)t(n)},Ko=(e,t)=>t<2?e:e.flatMap((n,r)=>{let i=e[Math.max(0,r-1)],a=e[r+1],o=e[Math.min(e.length-1,r+2)];return a?Array.from({length:t},(e,r)=>{let s=r/t;return n.map((e,t)=>.5*(2*e+(a[t]-i[t])*s+(2*i[t]-5*e+4*a[t]-o[t])*s*s+(3*e-i[t]-3*a[t]+o[t])*s**3))}):[n]}),qo=(e,t)=>{let n=t&&Math.max(...e.map(t));return e.length<=4?e:e.filter((r,i)=>i%2==0||i===e.length-1||t?.(r)===n)},Jo=(e,t)=>{let n=1;for(;n<e.length-1&&e[n][2]<t;)n++;let r=e[n-1],i=e[n],a=Math.min(1,Math.max(0,(t-r[2])/(i[2]-r[2])));return r.map((e,t)=>Bo(e,i[t],a))},Yo=new Map,Xo=new a,Zo=e=>e.map?e:Yo.get(e)??Yo.set(e,Xo.set(e).toArray()).get(e),Qo=e=>{let t=e.map(Zo);return[0,1,2].map(e=>t.reduce((t,n)=>t+n[e],0)/t.length)};function $o(e){let t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=(e,o,s=0,c=.5,l=0)=>(t.push(e[0],e[1],e[2]),n.push(...Zo(o)),a.push(s),r.push(c),i.push(l),a.length-1),l=e=>[t[e*3],t[e*3+1],t[e*3+2]],u=e=>e.map(([e,t,n,r,i,a=i])=>[e,t,n,r,i,a]),d={at:t,ink:n,chord:r,spray:i,round:a,index:o,solid:s,near:e,corner:c,tube(t,n,r,i=2,a=0){let l=e?Ko(u(t),i):qo(u(t),e=>e[3]*(e[4]+e[5])),d=l.length,f=o.length;n=e?n:Math.max(4,2*Math.round(n/4));let p,m=l.map(([t,i,o,s,u,f],m)=>{let h=Uo(zo(l[Math.min(d-1,m+1)],l[Math.max(0,m-1)]));p||(p=Vo(Io,h),Math.hypot(...p)<.05&&(p=Lo));let g=Ho(p,h);p=Uo(p.map((e,t)=>e-h[t]*g));let _=Vo(h,p);return Array.from({length:n},(l,d)=>{let h=(d+.5)/n*Fo,g=Math.cos(h),v=Math.sin(h),y=e=>r(Math.sin(e)*_[1],Math.cos(e)*p[0],o,m),b=Math.max(v>0?u:f,.001)*v,x=Math.max(s,.001)*g;return c([t+p[0]*x+_[0]*b,i+p[1]*x+_[1]*b,o+p[2]*x+_[2]*b],e?y(h):Qo([-.4,-.2,0,.2,.4].map(e=>y(h+e*Fo/n))),1,.5,a)})});Go(d-1,e=>Go(n,t=>{let r=m[e][t],i=m[e][(t+1)%n],a=m[e+1][t],s=m[e+1][(t+1)%n];o.push(r,i,a,i,s,a)}));for(let e=1;e<n-1;e++)o.push(m[0][0],m[0][e+1],m[0][e],m[d-1][0],m[d-1][e],m[d-1][e+1]);s.push([f,o.length])},foil(t,n,{under:r,axis:i=Io,side:a=1,camber:s=0,k:u=2,stops:d=e?[0,.32,.64,1]:[0,.5,1],mark:f=0}={}){let p=e?Ko(t,u):qo(t),m=p.some(e=>e[6]>0);for(let e of m?[1,-1]:[1]){let t=e>0?n:r??n,u=t.call?t:e=>t[Math.round(e*(t.length-1))],h=p.map(t=>d.map(n=>{let r=Math.sin(Math.PI*n**.7)*(s+e*(t[6]??0));return c([a*Bo(t[0],t[3],n)+a*i[0]*r,Bo(t[1],t[4],n)+i[1]*r,Bo(t[2],t[5],n)+i[2]*r],u(n,t),+m,n,f)})),g=Ho(Vo(zo(l(h[0][1]),l(h[0][0])),zo(l(h[1][0]),l(h[0][0]))),[a*i[0],i[1],i[2]])*e>0;Go(p.length-1,e=>Go(d.length-1,t=>{let n=h[e][t],r=h[e][t+1],i=h[e+1][t],a=h[e+1][t+1];o.push(...g?[n,r,i,r,a,i]:[n,i,r,r,i,a])}))}},pair(e,t,n){for(let r of Ro)d.foil(e,t,{...n,side:r})},flat(e,t,n=t,r=0){let i=e.map((e,i)=>c(e,i?n:t,0,.5,r));for(let e=1;e<i.length-1;e++)o.push(i[0],i[e],i[e+1])},eyes(t,n,r,i,a){if(!e)return;let[,o,,s,c,l]=Jo(u(t),n),f=Math.sqrt(1-r*r),p=Jo(u(t),n+i)[3]-s;for(let e of Ro)for(let[t,u,m]of[[i,.12,a],[i*.58,.24,`#0b0a0c`]]){let a=(a,d)=>[e*(s*f+t*0+i*u+d*p/i),o+r*(r>0?c:l)+a,n+d];d.flat([a(0,0),...Array.from({length:7},(e,n)=>a(t*Math.sin(n*Fo/6),t*Math.cos(n*Fo/6)))],m)}}};return d}var es=(e,t,n,r=-.2)=>i=>i>r+.55?e:i>r?t:n,ts=[0,.14,.5,.56,1];function ns(e,t,n,r,i=r,a=0){let o=t.at(-1)[0],s=a&&e.near?t.slice(0,-1):t;if(e.pair(s.map(([e,t,n,r])=>[e,t,n,e,t,r]),(e,[t])=>e>.98?i(t):e>.52?r(t):n(t),{camber:.014,stops:e.near?ts:[0,.5,1]}),!a||!e.near)return;let[c,l,u,d]=s.at(-1);for(let t of Ro)Go(a,n=>{let i=n/(a-1),s=Bo(-.12,.95,i),f=(o-c)*Bo(1.06,.86,i*i),p=Bo(u-.012,Bo(u,d,.78),i),m=(u-d)/a*.72,h=[c-.03,l,p],g=[c+f*Math.cos(s),l+.035*(1-i),p-f*Math.sin(s)-.02],_=h.map((e,t)=>Bo(e,g[t],.55)),v=(e,t)=>[e[0]+t*Math.sin(s)*.5,e[1],e[2]+t,e[0]-t*Math.sin(s)*.5,e[1],e[2]-t];e.foil([v(h,m),v(_,m*.85),v(g,m*.25)],[r(o)],{side:t,k:1,stops:[0,1]})})}var rs=(e,t,n,r,i,a,o,s)=>e.foil([-1,-.6,0,.6,1].map(e=>[e*r,t,n,e*a,t+.006,i+o*e*e]),s,{k:1,mark:-1}),is=(e,t,n,r,i,a,o)=>{if(e.near)for(let s of Ro)e.tube([[s*t,n,r,.012,.012],[s*t,n-.008,i,.006,.006]],5,()=>a,1,-1),e.flat([[s*t,n-.008,i+.01],[s*t-o,n-.004,i-o*2.4],[s*t+o,n-.004,i-o*2.4]],a,a,-1)},as={0(e){let t=[[0,.035,.1,.075,.07],[0,.088,.18,.057,.056],[0,.128,.245,.047,.05],[0,.138,.3,.052,.05,.052],[0,.126,.352,.04,.036,.044],[0,.112,.392,.024,.02,.024]];e.tube([[0,.02,-.4,.03,.02],[0,.012,-.28,.08,.058],[0,0,-.1,.124,.1,.112],[0,0,.05,.132,.112,.124],[0,.02,.15,.1,.092],[0,.05,.22,.05,.05]],12,es(`#776c65`,`#5d524c`,`#3b322f`)),e.tube(t,10,(e,t,n)=>n>.26?e>.3?`#f4e2a6`:`#efe8d6`:e>.5?`#5a3320`:`#e6decb`),e.tube([[0,.118,.36,.026,.016,.012],[0,.1,.47,.02,.011,.008],[0,.082,.6,.014,.009,.006],[0,.074,.665,.014,.011,.007],[0,.056,.69,.004,.006,.004]],8,(e,t,n)=>n>.64?`#b0562a`:e>.5?`#a89e88`:`#d8bd82`,1),e.tube([[0,.095,.31,.03,.01,.026],[0,.082,.41,.028,.008,.038],[0,.078,.52,.018,.006,.024],[0,.07,.645,.006,.003,.005]],8,()=>`#66503f`,1),e.eyes(t,.322,.3,.011,`#e9ddb4`),is(e,.04,-.05,-.24,-.36,`#26211e`,.02),ns(e,[[.07,.045,.115,-.19],[.24,.085,.12,-.225],[.44,.108,.15,-.235],[.68,.088,.108,-.232],[.86,.066,.055,-.205],[.95,.056,.02,-.18],[1.14,.05,-.085,-.15]],e=>e>.8?`#4a4341`:e>.5?`#8d857d`:`#a79f95`,e=>e>.74?`#1b1b20`:`#3a3331`,void 0,6),rs(e,.018,-.3,.07,-.555,.125,.05,[`#776c65`,`#5d524c`])},1(e){let t=`#141a27`,n=[[0,.055,.15,.05,.05],[0,.09,.245,.048,.048,.042],[0,.09,.3,.036,.034,.03],[0,.083,.345,.016,.014]];e.tube([[0,.012,-.38,.016,.014],[0,.002,-.22,.064,.058],[0,0,-.03,.09,.08,.09],[0,.02,.12,.072,.07,.078],[0,.055,.2,.046,.05]],12,es(t,`#1c1b26`,`#241d26`)),e.tube(n,10,()=>t),e.tube([[0,.026,.08,.018,.01,.016],[0,.012,.165,.044,.02,.05],[0,.036,.245,.03,.014,.032],[0,.07,.3,.008,.006]],10,()=>`#b3241c`,1),e.tube([[0,.082,.33,.016,.014,.012],[0,.077,.43,.009,.009,.008],[0,.073,.475,.01,.011,.007],[0,.052,.493,.003,.003]],7,()=>`#9aa2a4`,1),e.eyes(n,.29,.25,.009,`#3a2a28`),ns(e,[[.05,.032,.1,-.13],[.24,.083,.135,-.102],[.42,.108,.208,-.045],[.62,.096,.142,-.07],[.85,.062,.022,-.146],[1.02,.022,-.11,-.21],[1.155,-.02,-.243,-.254]],e=>e>.15&&e<.5?`#41352f`:t,()=>`#0f131e`),e.pair([[0,.018,-.28,0,.016,-.37],[.062,.022,-.34,.03,.02,-.44],[.1,.027,-.51,.068,.026,-.58],[.145,.032,-.67,.12,.032,-.71],[.185,.037,-.815,.18,.037,-.822]],[t,`#1e2536`],{mark:-1,stops:[0,1]})},2(e){let t=`#6f7a85`,n=`#fbfaf2`,r=`#16181f`,i=[[0,.034,.095,.05,.05],[0,.058,.145,.039,.039,.035],[0,.06,.185,.031,.03,.025],[0,.056,.213,.014,.013]];e.tube([[0,.002,-.18,.016,.016],[0,0,-.108,.046,.042],[0,0,-.01,.065,.061,.065],[0,.012,.07,.054,.053,.056],[0,.036,.12,.036,.036]],12,(e,r,i)=>e>.3&&i>-.13?t:n),e.tube(i,12,(e,t,r)=>r<.125?n:`#211f27`),e.tube([[0,.056,.2,.013,.012,.01],[0,.054,.248,.008,.008,.007],[0,.05,.268,.006,.007,.005],[0,.043,.28,.002,.002]],7,()=>`#8f2a22`,1),e.eyes(i,.176,.32,.0068,`#f4f1e8`),is(e,.018,-.042,-.07,-.155,`#3d2022`,.008),ns(e,[[.036,.022,.062,-.094],[.17,.06,.071,-.088],[.31,.096,.108,-.042],[.44,.07,.066,-.06],[.53,.038,.004,-.092],[.6,.004,-.076,-.122],[.632,-.014,-.13,-.142]],e=>e>.5?r:t,e=>e>.46?r:t,e=>e>.42?r:n),rs(e,.012,-.14,.04,-.285,.076,.012,[n])},7(e){let t=`#f6f7f1`,n=`#dbe3e7`,r=[[0,.03,.13,.05,.048],[0,.055,.225,.036,.036],[0,.1,.265,.028,.028],[0,.145,.225,.025,.025],[0,.178,.185,.024,.024],[0,.207,.215,.027,.027],[0,.21,.27,.033,.031],[0,.2,.318,.026,.022],[0,.194,.35,.012,.011]];e.tube([[0,.03,-.32,.014,.014],[0,.02,-.19,.056,.05,.056],[0,0,-.03,.082,.075,.083],[0,.01,.1,.072,.064,.07],[0,.04,.18,.046,.044]],12,es(t,t,n,-.5)),e.tube(r,9,()=>t),e.tube([[0,.196,.335,.014,.013],[0,.189,.41,.008,.008],[0,.18,.487,.002,.002]],6,()=>`#eda823`,1),e.eyes(r.slice(5),.296,.1,.0075,`#e8d24a`);for(let t of Ro)if(e.tube([[t*.027,-.03,-.05,.018,.017],[t*.026,-.058,-.24,.01,.01],[t*.026,-.068,-.46,.007,.007],[t*.026,-.072,-.56,.006,.006]],5,()=>`#23251f`,1,-1),e.near)for(let n of Ro)e.flat([[t*.026,-.072,-.545],[t*.026+n*.022,-.076,-.645],[t*.026+n*.008,-.074,-.64]],`#23251f`,`#23251f`,-1);ns(e,[[.045,.038,.11,-.155],[.19,.082,.15,-.18],[.35,.122,.172,-.19],[.5,.088,.115,-.196],[.61,.05,.04,-.186],[.69,.022,-.045,-.165],[.735,.008,-.11,-.138]],()=>t,()=>t,()=>n),rs(e,.026,-.26,.045,-.42,.07,.03,[t])},3(e){let t=[[0,0,-.53,.03,.018],[0,.016,-.43,.19,.08,.05],[0,.03,-.25,.322,.132,.075],[0,.035,-.02,.365,.155,.09],[0,.032,.18,.34,.14,.085],[0,.026,.33,.245,.1,.07],[0,.022,.42,.11,.052,.044]],n=[[0,.012,.34,.078,.055,.05],[0,.02,.47,.064,.056,.046],[0,.034,.57,.084,.074,.058],[0,.03,.655,.074,.058,.046],[0,.018,.712,.034,.028,.022]];e.tube(t,18,e=>e>.3?`#39371d`:e>.02?`#84713a`:e>-.3?`#cfae6a`:`#e3cf9a`);let r=(e,n)=>{let[,r,,i,a]=Jo(t,n);return[e*i,r+a*Math.sqrt(1-e*e)+.008,n]};if(e.near){Go(5,t=>{let n=.285-t*.158,i=.074;e.flat([r(0,n),...[[0,i],[.2,i*.9],[.3,0],[.2,-.074*.9],[0,-.074],[-.2,-.074*.9],[-.3,0],[-.2,i*.9],[0,i]].map(([e,t])=>r(e,n+t))],`#8a7b3c`,`#57592b`)});for(let t of Ro)Go(4,n=>{let i=.2-n*.165,a=.076;e.flat([r(t*.58,i),...[[.36,0],[.27,a*.9],[.58,a],[.84,a*.7],[.86,-.0532],[.58,-.076],[.27,-.0684],[.36,0]].map(([e,n])=>r(t*e,i+n))],`#94803e`,`#4f5529`)})}let i=e=>e>.55?`#55602f`:e>-.05?`#7d8248`:`#d8c68c`;e.tube(n,12,i),e.eyes(n,.625,.28,.014,`#5a4b26`),e.pair([[.22,-.01,.37,.2,-.01,.17,.03],[.44,.004,.41,.38,.004,.2,.022],[.64,.006,.315,.57,.006,.115,.014],[.8,.002,.155,.735,.002,0,.008],[.905,-.004,-.07,.88,-.004,-.1,.002]],[`#46532b`,`#66733a`,`#7f8a4c`,`#c3b577`],{under:[`#b7ab70`,`#e0cf96`]}),e.pair([[.16,-.01,-.3,.11,-.01,-.45,.018],[.31,-.004,-.4,.24,-.004,-.555,.012],[.42,0,-.53,.37,0,-.615,.002]],[`#46532b`,`#6f7a42`,`#b3a96c`],{under:[`#d3c48a`]}),e.tube([[0,0,-.6,.006,.006],[0,.006,-.47,.035,.022]],5,i,1)},4(e){let t=`#1f313d`,n=`#dbe3da`,r=[[0,.012,.35,-.45,.085],[.11,.01,.372,-.46,.075],[.28,.002,.325,-.38,.047],[.49,.016,.225,-.29,.028],[.71,.05,.066,-.24,.015],[.87,.082,-.095,-.226,.007],[.945,.095,-.2,-.216,0]],i=[[0,.03,.26,.12,.07,.05],[0,.05,.39,.094,.062,.036],[0,.045,.48,.068,.046,.032],[0,.026,.58,.046,.016,.014]];e.pair(r.map(([e,t,n,r,i])=>[e,t,n,e,t,r,i]),[t,`#293e4b`,`#243845`,`#17262f`],{under:[n]}),e.tube(i,12,es(t,t,n,-.3)),e.eyes(i,.41,.15,.015,`#5f7078`),e.near&&Go(52,t=>{let n=t%2?1:-1,i=.05+.64*Wo(t*1.7),a=.14+.74*Wo(t*3.1+5),[,o,s,c,l]=((e=1)=>{for(;r[e][0]<i;)e++;let t=(i-r[e-1][0])/(r[e][0]-r[e-1][0]);return r[e].map((n,i)=>Bo(r[e-1][i],n,t))})(),u=o+l*Math.sin(Math.PI*a**.7)+.006,d=Bo(s,c,a),f=.009+.014*(1-i);e.flat([[n*(i-f),u,d],[n*i,u,d+f],[n*(i+f),u,d],[n*i,u,d-f]],`#e6efec`)}),e.tube([[0,.03,-1.86,.003,.003],[0,.02,-1.3,.007,.007],[0,.004,-.75,.014,.014],[0,.01,-.5,.03,.026],[0,.014,-.34,.052,.045]],6,()=>t,1),e.foil([[0,.035,-.46,0,.02,-.6],[0,.1,-.56,0,.088,-.6]],[t],{axis:Lo})},5(e){let t=`#ecc531`,n=[[0,.002,-.195,.006,.018,.018],[0,.002,-.13,.016,.028,.026],[0,.002,-.03,.034,.056,.05],[0,.002,.065,.038,.063,.056],[0,-.001,.14,.029,.048,.042],[0,-.006,.185,.016,.024,.02],[0,-.008,.207,.004,.006]];e.tube(n,10,(n,r,i)=>i<-.12?t:n>.7?`#245d77`:n>.25?`#6ba0b3`:!e.near&&n>-.1?t:`#e8f1ea`,1),e.near&&e.pair([.19,.14,.065,-.03,-.15].map((e,t)=>{let[,r,,i]=Jo(n,e),a=.004+.0025*t;return[i+.0015,r+a,e,i+.0015,r-a,e]}),[t],{axis:Lo,k:1,stops:[0,1]});for(let n of Ro)e.foil([[0,n*.016,-.17,0,0,-.2],[0,n*.055,-.23,0,n*.03,-.232],[0,n*.1,-.305,0,n*.085,-.298]],[t],{axis:Lo,k:1,stops:[0,1]});e.foil([[0,.055,.09,0,.05,.055],[0,.095,.04,0,.056,.01],[0,.088,-.04,0,.046,-.065],[0,.06,-.118,0,.026,-.135]],[`#e2c65a`,`#4f8296`],{axis:Lo,k:1,stops:[0,1]}),e.foil([[0,-.043,-.03,0,-.038,-.065],[0,-.078,-.075,0,-.026,-.12]],[`#dfe6d4`],{axis:Lo,k:1,stops:[0,1]}),e.pair([[.034,-.008,.095,.034,-.026,.088],[.066,-.022,.035,.058,-.034,.03]],[`#d8e0d0`],{k:1,stops:[0,1]}),e.eyes(n,.155,.3,.0115,`#dfe4dc`)},8(e){let t=[[0,0,-.19,.006,.012],[0,.004,-.08,.027,.05,.048],[0,.008,.03,.038,.084,.072],[0,.007,.1,.038,.083,.067],[0,-.002,.155,.03,.06,.046],[0,-.014,.188,.016,.03,.022],[0,-.02,.203,.004,.006]];e.tube(t,10,e=>e>.7?`#32505f`:e>.2?`#8ba3ad`:e>-.55?`#dbe3e2`:`#efe8be`,1);for(let t of Ro){e.foil([[0,t*.01,-.17,0,0,-.19],[0,t*.06,-.222,0,t*.035,-.215],[0,t*.112,-.305,0,t*.1,-.298]],[`#d3aa26`],{axis:Lo,k:1,stops:[0,1]});let n=t>0?.082:-.062;e.foil([[0,n,.045,0,n*.94,.005],[0,n+t*.052,-.01,0,n*.86,-.03],[0,n*.62,-.085,0,n*.5,-.095],[0,t*.024,-.135,0,t*.015,-.145]],[t>0?`#50697a`:`#d0b23e`],{axis:Lo,k:1,stops:[0,1]})}e.near&&e.pair([[.037,-.012,.09,.036,-.03,.084],[.06,-.03,.03,.052,-.042,.022],[.066,-.046,-.03,.064,-.049,-.034]],[`#c3cccb`],{k:1,stops:[0,1]}),e.eyes(t,.158,.28,.0115,`#e6dfc0`)},12(e){let t=`#7f938e`,n=[[0,0,-.17,.008,.019],[0,0,-.115,.018,.028],[0,0,-.03,.037,.052],[0,0,.07,.043,.058],[0,0,.15,.034,.042],[0,-.003,.2,.021,.023],[0,-.005,.22,.006,.007]];e.tube(n,8,e=>e>.5?`#42707a`:e>-.3?`#c4d2d3`:`#f2f3ee`,1);for(let t of Ro)e.foil([[0,t*.018,-.155,0,0,-.185],[0,t*.074,-.262,0,t*.055,-.25]],[`#8a9c94`,`#6f827c`],{axis:Lo,stops:[0,1]});e.flat([[0,.052,.055],[0,.106,.018],[0,.046,.005]],t),e.flat([[0,.044,-.05],[0,.094,-.088],[0,.032,-.1]],t),e.flat([[0,-.044,-.045],[0,-.085,-.088],[0,-.028,-.1]],`#c9cfc4`);for(let t of Ro)e.flat([[t*.04,.004,.115],[t*.09,.002,.055],[t*.04,-.012,.08]],`#c9cfc4`);e.eyes(n,.178,.22,.009,`#d8d4b4`)},6(e){let t=`#43525e`,n=[[0,0,-1.26,.024,.042],[0,.01,-1.04,.05,.095],[0,.022,-.79,.1,.146],[0,.032,-.44,.176,.21],[0,.042,-.05,.226,.255],[0,.042,.3,.232,.262],[0,.038,.6,.206,.232],[0,.034,.82,.168,.194],[0,.026,.96,.13,.158,.125],[0,.004,1.065,.082,.092,.08],[0,-.022,1.115,.05,.046],[0,-.032,1.24,.036,.03],[0,-.036,1.315,.012,.012]];e.tube(n,12,es(`#465661`,`#7c8f9b`,`#e3e8e6`,-.42),1),e.foil([[0,.27,.17,0,.26,-.24,.03],[0,.41,.02,0,.35,-.19,.018],[0,.52,-.13,0,.47,-.22,.008],[0,.55,-.225,0,.545,-.235,.001]],[t],{axis:Lo}),e.pair([[.17,-.07,.58,.17,-.11,.36,.03],[.31,-.18,.45,.28,-.18,.25,.018],[.42,-.255,.3,.39,-.25,.18,.01],[.47,-.29,.17,.465,-.29,.155,.001]],[t,`#566872`,t]),e.pair([[0,.002,-1.1,0,.002,-1.3,.028],[.15,.002,-1.19,.13,.002,-1.36,.018],[.28,.002,-1.3,.27,.002,-1.41,.01],[.37,.002,-1.42,.365,.002,-1.445,.001]],[t,`#3a4853`]),e.eyes(n,.93,-.12,.017,`#1d262c`)},9(e){let t=`#587c36`,n=`#7b9a45`,r=[[0,.09,-.32,.052,.056],[0,.099,-.2,.078,.072,.064],[0,.11,-.02,.106,.096,.086],[0,.114,.15,.096,.086,.08],[0,.13,.255,.064,.064],[0,.15,.315,.052,.052,.044],[0,.158,.37,.062,.06,.05],[0,.152,.43,.046,.046,.036],[0,.136,.475,.018,.018,.014]],i=Array.from({length:11},(e,t)=>{let n=t/10,r=.003+.051*n**1.25;return[0,.006+.084*n**.9,-1.01+.7*n,r,r*1.1]});e.tube(r,12,es(t,n,`#b9bf6c`,-.45),1),e.tube(i,8,(e,r,i,a)=>a%2?`#2f4327`:e>.3?t:n,1);let a=e=>{let[,t,,,n]=Jo(e<-.3?i:r,e);return t+n};Go(e.near?20:9,t=>{let n=t/(e.near?20:9),r=.34-.92*n,i=e.near?.036:.07,o=a(r)-.012;e.flat([[0,o,r+i/2],[0,o+.077*(1-n)+.02,r-i*.6],[0,a(r-i)-.012,r-i/2]],t%3?`#3d5230`:`#5f7a33`)}),e.foil([[0,.12,.45,0,.105,.42],[0,.112,.38,0,.022,.34],[0,.1,.3,0,.035,.26],[0,.075,.22,0,.07,.2]],[`#9aa050`,`#c98f3c`],{axis:Lo,k:1}),e.eyes(r,.41,.5,.012,`#d08a24`);for(let r of Ro){e.near&&e.flat([[r*.067,.13,.368],...Array.from({length:7},(e,t)=>[r*.06,.13+.019*Math.sin(t*Fo/6),.368+.019*Math.cos(t*Fo/6)])],`#d3dcc2`,`#8ea877`);for(let[i,a]of[[[[.062,.105,.16,.032,.032],[.14,.086,.195,.022,.022],[.168,.028,.235,.017,.017],[.178,-.018,.255,.019,.01]],.255],[[[.07,.098,-.17,.045,.045],[.16,.1,-.115,.032,.032],[.164,.025,-.19,.019,.019],[.19,-.018,-.17,.022,.011]],-.17]]){e.tube(i.map(([e,...t])=>[e*r,...t]),6,e=>e>0?t:n,1);let[o,s]=i.at(-1);for(let n of e.near?[-.35,.2,.75,1.3]:[-.3,1]){let i=.06+.014*(n===.75);e.flat([[r*o,s+.006,a-.012],[r*(o+Math.sin(n)*i),-.028,a+Math.cos(n)*i],[r*o,s+.006,a+.012]],t)}}}},10(e){let t=`#26333d`,n=`#dbe2e0`,r=[[0,.1,-6.1,.1,.14],[0,.12,-4.6,.34,.46],[0,.08,-2.8,.84,.95,.9],[0,0,-.8,1.35,1.33,1.38],[0,-.04,1.2,1.5,1.4,1.58],[0,-.05,3,1.4,1.04,1.5],[0,0,4.6,1.08,.6,1.18],[0,.05,5.7,.7,.33,.74],[0,.09,6.4,.17,.1,.18]];e.tube(r,20,(e,r,i,a)=>e>-.3||i<-.6?t:i<5.6&&Math.round(r*3.2+.5)%2?`#8d9da2`:n);let i=(e,t)=>{let[,n,,i,a]=Jo(r,t);return[e,n+a*Math.sqrt(1-(e/i)**2),t]};if(e.near)for(let t of[-.5,0,.5])Go(5,n=>{let r=3.5+n*.5,[,a]=i(t*(1-n*.1),r),o=.09;e.tube([[t*(1-n*.1),a-.04,r,o,o],[t*(1-n*.1),a+.07,r,o*.5,o*.5]],5,()=>`#43525c`,1)});e.eyes(r,3.3,-.28,.09,`#10171c`),e.foil([[0,.88,-1.8,0,.6,-3.5,.09],[0,1.38,-2.4,0,.85,-3.2,.06],[0,1.74,-2.85,0,1.55,-3.05,.02],[0,1.78,-2.98,0,1.74,-3.06,0]],[t],{axis:Lo});let a=(t,n)=>e.near?t%2?-n:n:0;e.pair([[1.22,-.52,2.3,.95],[1.75,-.68,2.08,.82],[2.25,-.76,1.78,.66],[2.8,-.84,1.55,.4],[3.4,-.91,1.16,.1],[4.05,-.98,.77,-.2],[5.2,-1.11,-.36,-.5]].map(([e,t,n,r],i)=>[e,t,n+a(i,.1),e,t,r,.13-i*.017]),[`#b9c6c8`,n,n,`#aebbbe`],{under:[`#eaeeec`],k:1}),e.pair([[0,.12,-5.45,-6.78],[.45,.12,-5.7,-6.98],[.95,.12,-6.05,-7.12],[1.45,.12,-6.38,-7.06],[1.95,.12,-6.78,-7.24],[2.55,.12,-7.3,-7.37]].map(([e,t,n,r],i)=>[e,t,n,e,t,r+a(i,.06),.14-i*.027]),[t,t,`#1f2a33`],{under:[`#27333d`,n,n,`#1b252e`]})},11(e){let t=`#4f5e65`,n=`#45525a`,r=`#333e45`,i=`#dfe4dd`,a=[[0,.03,-1.07,.014,.026],[0,.022,-.82,.042,.055,.048],[0,.004,-.48,.104,.115,.104],[0,0,-.02,.17,.17,.158],[0,.002,.38,.176,.166,.148],[0,.012,.68,.152,.12,.108],[0,.022,.93,.102,.072,.056],[0,.022,1.06,.05,.036,.026],[0,.02,1.11,.014,.012,.01]];e.tube(a,12,es(t,`#75858b`,i,-.35));let o=i=>e.foil(i,[t,n,r],{axis:Lo});if(o([[0,.14,.27,0,.15,-.15,.022],[0,.3,.13,0,.22,-.11,.014],[0,.43,-.01,0,.34,-.13,.007],[0,.5,-.12,0,.48,-.15,0]]),o([[0,.07,-.62,0,.055,-.8,.01],[0,.16,-.74,0,.12,-.82,0]]),o([[0,-.05,-.64,0,-.035,-.8,.01],[0,-.14,-.76,0,-.1,-.83,0]]),o([[0,.04,-.95,0,-.005,-1.1,.016],[0,.18,-1.1,0,.075,-1.155,.01],[0,.33,-1.27,0,.25,-1.29,.006],[0,.46,-1.43,0,.44,-1.425,0]]),o([[0,0,-.96,0,.025,-1.1,.014],[0,-.12,-1.12,0,-.06,-1.165,.008],[0,-.22,-1.29,0,-.205,-1.3,0]]),e.pair([[.11,-.08,.44,.11,-.09,.16,.022],[.3,-.125,.31,.25,-.125,.08,.013],[.46,-.155,.15,.43,-.155,.02,.007],[.62,-.18,-.05,.615,-.18,-.08,0]],[t,`#64737a`,r],{under:[`#cdd3ce`,i,`#56626a`]}),e.pair([[.05,-.08,-.38,.04,-.08,-.52,.008],[.17,-.135,-.55,.15,-.135,-.58,0]],[n]),e.near)for(let t of Ro)Go(5,n=>{let r=.57-n*.036,i=(e,n)=>{let[,i,,o,s,c]=Jo(a,r+n),l=(e-i)/(e>i?s:c);return[t*(o*Math.sqrt(1-l*l)+.007),e,r+n]};e.flat([i(.06,.006),i(0,-.002),i(-.05,-.012),i(-.05,-.02),i(0,-.011),i(.06,-.002)],`#2b353a`)});e.eyes(a,.9,.22,.015,`#8d9a92`)}};function os(e,t,n){let r=(e,t)=>{let n=Math.sin(e*t)*43758.5;return n-Math.floor(n)};t===10?Go(340,e=>{let t=e>=280,i=r(e,12.99),a=r(e,78.23),o=Fo*r(e,37.7),s=t?(.1+1.1*i)*a:1.2+4.2*i;n([s*Math.sin(o),t?5*i:.2+5.4*a*a*(1.2-i),t?3.4+s*Math.cos(o):1.6*s*Math.cos(o)],t?.12+.6*i:.14+.95*r(e,5.1)**3,t?2:1)}):Go(e.near?60:16,t=>{let i=r(t,12.99),a=Fo*r(t,37.7),o=.35+.75*i;n([o*Math.sin(a),(.25+.75*r(t,78.23))*(1.3-i),o*Math.cos(a)],(e.near?.012:.04)+.05*r(t,5.1)**3,1)})}function ss(e,t,n=!1){let r=$o(t);as[e](r);let{at:i,ink:a,chord:o,spray:s,round:c,index:l}=r,u=new Float32Array(i.length),d=l.length;for(let e=0;e<d;e+=3){let[t,n,r]=[l[e]*3,l[e+1]*3,l[e+2]*3],a=i[n]-i[t],o=i[n+1]-i[t+1],s=i[n+2]-i[t+2],c=i[r]-i[t],d=i[r+1]-i[t+1],f=i[r+2]-i[t+2],p=o*f-s*d,m=s*c-a*f,h=a*d-o*c;for(let e of[t,n,r])u[e]+=p,u[e+1]+=m,u[e+2]+=h}c.forEach((e,t)=>{let n=Math.hypot(u[t*3],u[t*3+1],u[t*3+2]);for(let r=0;r<3;r++)u[t*3+r]=n>1e-12?u[t*3+r]/n*(1+e):Io[r]*(1+e)});let f=[...u];n&&[10,0,6].includes(e)&&os(r,e,(e,t,n)=>{let[i,a,o,s]=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>(f.push(i,a,t),r.corner(e,`#ffffff`,0,.5,n)));l.push(i,a,o,i,o,s)});let p=new ze;return p.setAttribute(`position`,new z(i,3)),p.setAttribute(`color`,new z(a,3)),p.setAttribute(`normal`,new z(f,3)),p.setAttribute(`spray`,new z(s,1)),(e<=2||e===7)&&p.setAttribute(`chord`,new z(o,1)),p.setIndex(l),e===10&&(p.addGroup(0,d,0),p.addGroup(d,l.length-d,1)),p.userData.solid=r.solid,p}var cs=`
  uniform float clock;
  uniform vec3 sunDir;
  uniform int kind;
  attribute vec4 track;
  attribute vec2 rhythm;
  attribute float spray;
  varying vec3 paint, puff;  // puff: place on a flake of spray, and how solid it is
  #ifdef FEATHER
  attribute float chord; varying float vChord, vStay;
  uniform float most, stay, shade, wrist; uniform vec3 keyCol;  // most: how far a small bird may be enlarged; stay: how much of the flock is there; wrist: metres from the spine
  #endif
  void main(){
    #ifdef FEATHER
    vChord = chord;
    #endif
    puff = vec3(0., 0., 1.);
    float t = clock + dot(modelMatrix[3].xz, vec2(.009,-.023));
    bool landed = kind == 9;
    float a = track.z + (landed ? dot(modelMatrix[3].xz,vec2(.31,.41)) : t * track.w);
    float phase = rhythm.x;
    float lift = track.y, bank = .0, pitch = .0;
    vec3 p = position * rhythm.y, lean = normal;
    if (kind == 10 && spray > .5) {
      float cycle = mod(t - phase, 38.);
      bool breath = spray > 1.5;
      float age = cycle - (breath ? 19.6 : 4.8), f = clamp(age / (breath ? 3.4 : 2.9), 0., 1.), at = a - age * track.w, size = normal.z, dim = step(.001, f);
      vec3 radial = vec3(cos(at), 0., sin(at)), ahead = vec3(-radial.z, 0., radial.x) * sign(track.w), over = modelMatrix[3].xyz + track.x * radial;
      if (breath) { over += ahead * (3.4 + age * 1.4) - radial * age * .5; p = vec3(p.x * (.4 + f), p.y * min(1., f * 5.) - 1.4 * f, (p.z - 3.4) * (.4 + f)); size *= .5 + 1.3 * f; dim *= .2 * (1. - smoothstep(.2, 1., f)); }
      else { float s2 = sqrt(f); p.xz *= .35 + .95 * s2; p.y = p.y * 5.2 * f * (1. - f) * (1.1 - .3 * f) + .1; size *= .45 + 1.2 * s2; dim *= .55 * (1. - smoothstep(.4, 1., f)); }
      p = p.x * radial + vec3(0., p.y, 0.) + p.z * ahead;
      vec4 eye = viewMatrix * vec4(over + p, 1.);
      eye.xy += normal.xy * size;
      puff = vec3(normal.xy, dim * (1. - smoothstep(900., 2300., -eye.z)));
      paint = mix(vec3(.72, .8, .86), vec3(1.), .5 + .5 * normal.y);
      gl_Position = projectionMatrix * eye;
      return;
    }
    if (spray > .5) {
      // A crown of round drops over the place where it went in.
      float age = kind == 0 ? mod(t + phase * 2.4 - 7.96,18.) : mod(t - phase - 2.47,6.), f = min(1., age / .85), at = a - age * track.w;
      vec3 over = modelMatrix[3].xyz + track.x * vec3(cos(at),0.,sin(at)) + vec3(p.x * (.3 + 1.5 * f), p.y * 5. * f * (1. - f) - .05, p.z * (.3 + 1.5 * f));
      vec4 eye = viewMatrix * vec4(over, 1.);
      eye.xy += normal.xy * max(normal.z, -.0009 * eye.z) * (1. - f * f);
      puff = vec3(normal.xy, 1.);
      paint = vec3(.86, .93, .96) + .12 * normal.y;
      #ifdef FEATHER
      vStay = stay;
      paint *= mix(vec3(.4,.45,.56), keyCol, shade);
      #endif
      gl_Position = f < 1. ? projectionMatrix * eye : vec4(2., 2., 2., 1.);
      return;
    }
    float span = abs(p.x);
    // A bird far off is thinner than a pixel and would show as a row of dots: in Fly it is drawn as large as a pixel needs it, up to two and a half times its size.
    // In the story, where the camera stands low before a dark hill, that made scraps of paper of them: there it fades out instead, between six pixels and two from tip to tip.
    #ifdef FEATHER
    float away = distance(modelMatrix[3].xyz + vec3(0., lift, 0.), cameraPosition), grown = clamp(away * (kind == 2 ? .012 : .008), 1., most);
    vStay = stay * (most > 2. ? 1. : smoothstep(2., 6., (kind == 2 ? 1.24 : 2.3) * grown * rhythm.y / (.0024 * away)));
    if (vStay < .01) { gl_Position = vec4(2., 2., 2., 1.); return; }
    p *= grown;
    #endif
    if (kind == 10) {
      // Every 38 s it breaches, falls on its side, and comes up once more to breathe.
      float j = mod(t - phase, 38.) - 4., rest = smoothstep(12.,15.5,j) * (1.-smoothstep(19.,23.,j));
      lift = max(2.7 - 3.3*j*j, -10. + 9.1*rest);
      float falling = smoothstep(-1.,1.25,j);
      pitch = rest > 0. ? .16*sin((j-12.)*.55) : mix(1.12, .12, falling);
      bank = rest > 0. ? 0. : 1.5 * falling;
      p.x += sign(p.x) * max(0., span - 1.3) * -.12 * (1. - rest);
      p.y += max(0., -position.z - 2.) * .12 * sin(1.3*t + phase);
      p *= smoothstep(-10., -7., lift);
    } else if (kind == 11) {
      p.x += (.05 + max(0., .3 - p.z) * .16) * sin(3.1*t + phase + 2.4*p.z);
      lift += .06*sin(.7*t + phase);
    } else if (kind == 9) {
      p.x += .19*max(0.,-p.z-.26)*sin(2.*t + phase + 4.*p.z);
      p.y += .019*smoothstep(.16,.37,p.z)*sin(3.8*t+phase);
    } else if (kind <= 2 || kind == 7) {
      bank = sign(track.w) * (atan(track.w * track.w * track.x / 9.81) + .07*sin(t+phase));
      float flap = smoothstep(.38,.86,sin(1.31*t + phase));
      float stroke = (kind == 2 ? 23. : 14.) * t + phase;
      if (kind == 0) {
        float dive = mod(t + phase * 2.4, 18.);
        float drop = smoothstep(7.,8.1,dive), recover = smoothstep(8.25,9.22,dive);
        lift += 7.*smoothstep(2.,7.,dive) - (7.3+track.y)*drop + (.3+track.y)*recover;
        pitch = .19*smoothstep(2.,4.,dive)*(1.-smoothstep(6.,7.,dive)) -
          1.16*smoothstep(6.85,7.4,dive)*(1.-smoothstep(8.,8.34,dive)) + .27*(recover - smoothstep(9.22,10.,dive));
        float tuck = smoothstep(6.95,7.34,dive)*(1.-smoothstep(8.25,8.7,dive));
        p.x *= 1.-.77*tuck;
        p.z -= tuck*.67*span;
        flap *= 1.-tuck;
      } else if (kind == 1) {
        flap *= .26;
        lift += 2.4*sin(a*1.7);
      }
      #ifdef FEATHER
      if (spray > -.5) {
        float size = grown * rhythm.y, reach = max(0., abs(p.x) - .07 * size), arm = min(reach, wrist * size), hand = reach - arm, side = sign(p.x);
        float fold = flap * max(0., cos(stroke)), high = .05 + flap * .55 * sin(stroke), bent = high + flap * (.5 * sin(stroke - 1.1) - .3 * fold), turned = hand > 0. ? bent : high;
        p = vec3(p.x + side * (arm * cos(high) + hand * cos(bent) * (1. - .25 * fold) - reach), p.y + arm * sin(high) + hand * sin(bent), p.z - hand * .7 * fold);
        if (reach > 0.) lean.xy = vec2(lean.x * cos(turned) - side * lean.y * sin(turned), lean.y * cos(turned) + side * lean.x * sin(turned));
      }
      #endif
      lift -= .035 * flap * sin(stroke) * rhythm.y;   // the body goes the other way
      lift += .23*sin(2.*a+phase);
    } else if (kind == 3) {
      float stroke = sin(3.1*t+phase);
      p.y += max(0.,span-.32) * stroke * .72;
      p.z += max(0.,span-.32) * .25*cos(3.1*t+phase);
      pitch = .06*stroke;
    } else if (kind == 4) {
      p.y += max(0.,span-.1) * .29*sin(3.8*t + phase + 3.*p.z - span);
      p.x += max(0.,-p.z-.45)*.08*sin(2.7*t + 4.*p.z);
    } else if (kind == 5) {
      p.x += max(0.,-p.z)*.4*sin(17.*t+phase+9.*p.z);
      lift += .11*sin(1.6*t+phase);
      // Now and then one leaps clear of the water.
      float leap = mod(t + phase*7.3, 23.) - .5;
      if (abs(leap) < .5) { lift = mix(lift, .62, 1. - 4.*leap*leap); pitch = -1.7*leap; }
    } else {
      float jump = mod(t - phase,6.) - 2.;
      lift = max(-3.,1.18 - 4.9*jump*jump);
      p *= smoothstep(-3.,-1.,lift);
      pitch = clamp(-jump*1.5,-.85,.85);
      p.y += max(0.,-p.z-.11)*.19*sin(t*10.+p.z*3.);
    }
    vec3 radial = vec3(cos(a),0.,sin(a));
    vec3 forward = vec3(-radial.z,0.,radial.x) * sign(track.w);
    vec3 right = radial * sign(track.w);
    vec3 up = vec3(0.,1.,0.);
    vec3 axis = up*cos(pitch) - forward*sin(pitch);
    mat3 turn = mat3(right*cos(bank) + axis*sin(bank), axis*cos(bank) - right*sin(bank), forward*cos(pitch)+up*sin(pitch));
    vec3 world = modelMatrix[3].xyz + track.x*radial + up*lift + turn*p;
    bool body = dot(normal, normal) > 2.;
    vec3 n = normalize(turn*lean);
    vec3 pigment = color;
    if (kind == 5) pigment *= mix(vec3(.8,.95,1.08),vec3(1.28,1.1,.82),fract(phase));  // each fish a little warmer or colder
    #ifdef FEATHER
    if (kind == 2 && !body && dot(n, cameraPosition - world) < 0.) pigment = mix(pigment, vec3(.93,.93,.9), smoothstep(.05, .14, pigment.g));  // a gull's wing is white underneath, but for its tip
    #endif
    float lit = body ? max(dot(n,sunDir)*.85 + .15, 0.) : dot(n,sunDir) * sign(dot(n,cameraPosition-world));  // below zero the sun is on the other side of what is seen: a wing lets a little of it through
    paint = pigment * (vec3(.47,.54,.65) * (body ? .86 + .24*n.y : 1.) + vec3(.82,.72,.58)*max(lit,-.3*lit));
    float depth = max(0.,-world.y);
    if (depth > .0) {
      // The water is drawn first without a depth buffer. Match its absorption on submerged surfaces.
      vec3 view = normalize(cameraPosition-world);
      float scatter = 1.-exp(-depth*(kind == 5 || kind == 11 ? .4 : .69)/max(.18,view.y));
      vec3 water = kind == 6 || kind == 10 ? vec3(.006,.065,.153) : vec3(.009,.307,.335);
      paint = mix(paint*vec3(.41,.91,.82),water,scatter);
      if (kind == 10) puff.z = 1. - smoothstep(.1, 2.6, depth);
    }
    vec4 eye = viewMatrix * vec4(world,1.);
    #ifdef FEATHER
    // Seen from its edge a wing would be a line that comes and goes: what its breadth lacks to a pixel and a half of the drawn picture is added, less at the tip.
    eye.y += (.5 - chord) * max(0., mix(.0036, .002, smoothstep(.1, 1., span)) * -eye.z - .22 * grown * abs(dot(n, normalize(cameraPosition - world))));
    #endif
    paint = mix(paint,vec3(.42,.59,.75),smoothstep(170.,kind == 10 ? 2600. : 640.,-eye.z)*.72);
    #ifdef FEATHER
    paint *= mix(vec3(.4,.45,.56), keyCol, shade);  // the light of the hour
    #endif
    gl_Position = projectionMatrix * eye;
  }`,ls=`
  varying vec3 paint, puff;
  #ifdef FEATHER
  varying float vChord, vStay;
  #endif
  void main(){
    if (dot(puff.xy, puff.xy) > 1.) discard;
    #ifdef FEATHER
    // The edges of a wing fade out over the last pixel. It moves by itself, so no older picture can smooth it (film.js).
    gl_FragColor = vec4(paint, clamp(min(vChord, 1. - vChord) / max(fwidth(vChord), 1e-4) + .35, 0., 1.) * vStay);
    #include <colorspace_fragment>
    return;
    #endif
    #ifdef SOFT
    gl_FragColor = vec4(paint, puff.z * (1. - smoothstep(.25, 1., length(puff.xy))));
    #else
    gl_FragColor = vec4(paint, .92);
    #endif
    #include <colorspace_fragment>
  }`,us={blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:213,blendDstAlpha:205,blendAlpha:.92};function ds(e,t,n,r,i=n,a=t.stay){let o=(e,t)=>new Ge(Float32Array.from(r.flatMap(n=>n.slice(e,t))),t-e),s=o(0,4),c=o(4,6),l=e=>Math.max(...r.map(t=>t[e])),u=[],d=n<=2||n===7,f=t=>u[+t]??=(()=>{let a=e(ss(i,t,i===n));return a.setAttribute(`track`,s),a.setAttribute(`rhythm`,c),a.instanceCount=r.length,a.boundingSphere=new We(new et,Math.hypot(l(0),l(1))+13),a})();f(!1).computeBoundingBox();let p=l(0)+40*l(5)*Math.max(...f(!1).boundingBox.getSize(new et).toArray()),m=r=>e(new pe({depthWrite:!r,defines:{...d&&{FEATHER:1},...n===10&&{SOFT:1}},side:2,vertexColors:!0,transparent:n===10||d,forceSinglePass:!0,...d&&us,uniforms:{clock:t.clock,sunDir:t.sunDir,kind:{value:n},...d&&{most:t.most,stay:a,shade:t.shade,keyCol:t.keyCol,wrist:{value:fs[i]}}},vertexShader:cs,fragmentShader:ls})),h=n===10?[m(),m(!0)]:m();return(e,r,i)=>{let a=new Fe(f(!1),h);return a.position.set(e,r,i),a.name=[`pelicans`,`frigatebirds`,`gulls`,`turtles`,`rays`,`fish`,`dolphins`,`egrets`,,`iguanas`,`whales`,`sharks`][n],a.userData={high:d,form:f,near:p,ready:()=>!!u[1]},t.meshes.push(a),a}}var fs={0:.38,1:.36,2:.25,7:.29},ps=[[-1320,146],[5450,-6800],[-2e3,-550],[-2150,-1400],[-2850,-900],[-500,750],[1e3,280],[2550,1900],[4450,2550],[6210,1980],[6820,2180],[9830,-4400],[9260,-5550],[10100,-7500],[7350,-9070],[3150,-5700],[2020,-3370],[5750,-7200]],ms=[[-1800,250],[-3150,-500],[800,380],[4750,-7850],[5250,-7050],[1550,-3140]],hs=[[-2300,1150],[2600,3300],[5e3,-8300],[11600,-5200]];function gs(e,t,n,r,i){let a=new me;a.name=`Wildlife`,n={...n,most:{value:2.5},stay:{value:1},meshes:[]};let o=ds(e,n,0,[[32,1.4,.1,.283,0,1.04],[29,2,.45,.283,1.4,.92],[35,1.8,.86,.283,4.5,1],[31,2.6,1.22,.283,3,1.05],[33,2.1,1.62,.283,5.2,.96]]),s=ds(e,n,1,[[41,4,0,-.249,2,1],[34,0,1.2,-.31,0,.94],[51,9,2.7,-.221,4,.98],[32,6,3.4,-.262,2.7,1.06]]),c=Array.from({length:8},(e,t)=>[15+3*t,5+t*1.8,t*1.15,8.5/(15+3*t),t,1-t%3*.04]),l={value:1},u=ds(e,n,2,c),d=ds(e,n,2,c.slice(0,3),2,l),p=ds(e,n,7,[[24,3.5,.1,.31,.3,1],[26,4,.28,.31,2.1,.94],[27,3.6,.47,.31,3.6,1]]),m=ds(e,n,3,[[9,-.52,.8,.064,2,.94],[13,-.82,2.25,.052,5,.71]]),h=ds(e,n,4,[[14,-.81,1,-.12,1,1],[17,-1.05,1.14,-.12,1.5,.82]]),g=ds(e,n,5,Array.from({length:32},(e,t)=>[8+Math.sin(t*2.4)*1.5,-.49-.21*Math.sin(t*1.7),.068*t,.205,2.7*t,.86+.2*Math.cos(t)])),_=ds(e,n,5,Array.from({length:18},(e,t)=>[15+Math.sin(t*2.1)*2.5,-.62-.25*Math.sin(t*1.3),.1*t,-.13,1.9*t,2.3+.5*Math.cos(t*1.7)]),8),v=ds(e,n,11,[[27,-.62,.3,.045,0,1],[33,-.7,2.6,-.04,2.2,.82]]),y=ds(e,n,7,Array.from({length:6},(e,t)=>[62-.5*t,2.4+.1*t,-.052*t,.17,-.42*t,1.05-.02*t]),0),b=ds(e,n,10,[[150,0,0,.017,0,1]]),x=ds(e,n,6,[[88,0,0,.076,0,1],[83,0,-.05,.076,1.3,.86],[87,0,-.098,.076,2.9,.97]]);for(let[e,[n,r]]of ps.entries()){if(t.far.offshore(n,r)<39)continue;let i=new me;i.position.set(n,0,r),(e<2||e%3)&&i.add(o(0,0,0)),(e<2||e%2)&&i.add(u(0,0,0)),(e<2||e%4==0)&&i.add(s(0,46,0)),(e===1||e%3==0)&&i.add(p(0,0,0)),i.add(g(12,0,-9)),e%3!=1&&i.add(_(-14,0,6)),e%3==2&&i.add(v(6,0,4)),(e<2||e%4==1)&&i.add(y(0,0,0)),(e<2||e%2)&&i.add(m(15,0,9)),(e<2||e%2==0)&&i.add(h(-8,0,0)),a.add(i)}i===`sxm`&&a.add(y(-1990,84,235),s(-1900,60,120));for(let[e,n]of ms)t.far.offshore(e,n)>115&&a.add(x(e,0,n));for(let[e,n]of hs)t.far.offshore(e,n)>350&&a.add(b(e,0,n));for(let[e,t]of i===`sxm`?[[-3330,505],[-1080,113],[-411,46]]:[[-2600,384],[-925,106],[-528,53]]){let[n,,o]=r.world(e,i===`sxm`?-74:74);a.add(s(n,t,o))}for(let[e,t,n]of[[-330,-58,16],[-150,62,9],[190,i===`sxm`?-95:70,7]]){let[i,,o]=r.world(e,t);a.add((e>0?d:u)(i,n,o))}let S=!1,C=new et;function w(r){let i=ds(e,n,9,[[0,0,.18,1,.56,1]]);for(let[e,n]of[[4740,-5010],[6850,-5830],[8190,-2680],[1630,-2220],[3500,540],[8600,-6500],[2740,-3850],[5470,-6220]]){let o=0;for(let s=1;s<=80&&o<2;s++){let c=e+Math.cos(s*2.4)*s,l=n+Math.sin(s*2.4)*s,u=r.ground(c,l);if(u<3||t.far.offshore(c,l)>0||r.onRoad(c,l,3)||r.building(c,l,3)>0||Math.abs(r.ground(c+1,l)-u)+Math.abs(r.ground(c,l+1)-u)>.115)continue;let d=i(c,u,l);o++,d.visible=!1,a.add(d)}}a.updateMatrixWorld(!0),S=!0}return a.updateMatrixWorld(!0),a.traverse(e=>{e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1}),a.userData.update=(e,t,r,i,o)=>{if(r&&o&&!S&&w(o),a.visible=r||i>.22&&i<.81,!a.visible)return;n.most.value=r?2.5:1.2,n.stay.value=r?1:1-f.smoothstep(i,.62,.7),l.value=r?1:1-f.smoothstep(i,.77,.81);let s=t?520:430,c=!1;for(let t of n.meshes){let{form:n,near:r,ready:i}=t.userData,a=e.position.distanceTo(C.setFromMatrixPosition(t.matrixWorld))<r&&(i()||!c);c||=a&&!i(),t.geometry=n(a)}for(let n of a.children){let i=e.position.distanceToSquared(n.position);if(n.name===`iguanas`)n.visible=!!r&&i<15625;else if(n.name===`whales`)n.visible=i<576e4;else if(n.matrixWorldAutoUpdate=n.visible=i<s*s,n.visible)for(let e of n.children){let n=e.userData.high?s:t?200:148;e.visible=i<n*n}}},a}var _s=[-124,-122.5,-119,-114,-108,-101,-93],vs=e=>99.5-1.7*e,ys=11,bs=15.5,xs=17.9,Ss=4,Cs=84,ws=e=>e<-92?21.2+3*_s.filter(t=>t<=e).length:e<-54?58:e<25?46:e<58?51.2:e<66?58:e<87?48:e<110?42:23,Ts=e=>{for(let t=0;t<7;t++)for(let n=Math.ceil((_s[t]+10)/Ss)*Ss+2;n<Cs;n+=Ss)e(n,20+t*3+1.7,16.6,t)},Es=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))),n*n*(3-2*n)),Ds=e=>e>66?18.8*Math.max(0,1-((e-66)/94)**2.6)**.85:e<-112?18.8*(1-.24*((-112-e)/22)**2):18.8,Os=e=>e>34?18.2*(1-((e-34)/126)**1.8):e<-96?18.2*(1-.4*((-96-e)/38)**2):18.2;function ks(e,t){let n=Math.max(0,(t-1)/15)**1.45,r=e>60?60+(e-60)*.865:e<-118?-118+(e+118)*.5:e;return[r+(e-r)*Math.min(n,1.15),Math.max(0,Os(e)+(Ds(e)-Os(e))*n)]}var As=[-134,-131,-126,-119,-110,-96,-60,-10,34,52,66,78,89,99,108,116,124,131,138,144,149,153.5,157,159,160],js=As.filter(e=>e>=-119&&e<=99),Ms=e=>16+3.1*Es(98,158,e);function Ns(e,t,n,r=0,i=10){let a=n-r,o=ys-r*.8,s=[[e+r,-a]];for(let e=0;e<=i;e++){let n=(e/i-.5)*Math.PI;s.push([t+o*Math.cos(n)**.9,a*Math.sin(n)])}return[...s,[e+r,a]]}function Ps({quad:e,bend:t},{hull:n,boats:r,accent:i}){let a=`#f4f4f0`,o=`#dfe3e3`,s=`#1d2c36`,c=`#8fb0bb`,l=`#c39d74`,u=`#262d33`,d=`#8c3329`,f=`#8d979c`,p=e=>{for(let t of[-1,1])e(t)},m=(t,n,r,i,a,o,s,c=t)=>{let l=[n-i/2,r-a/2],u=[n+i/2,r-a/2],d=[n+i/2,r+a/2],f=[n-i/2,r+a/2],p=[l,u,d,f];p.forEach((n,r)=>{let i=p[(r+1)%4];e(t,[n[0],o,n[1]],[n[0],s,n[1]],[i[0],s,i[1]],[i[0],o,i[1]])}),e(c,[l[0],s,l[1]],[f[0],s,f[1]],[d[0],s,d[1]],[u[0],s,u[1]])},h=(n,r,i,a,o=1,s=o,c=0)=>{let l=r.map((e,t)=>{let[n,i]=[r[Math.max(0,t-1)],r[Math.min(r.length-1,t+1)]];return[i[1]-n[1],0,n[0]-i[0]]});for(let u=1;u<r.length;u++){let[d,f]=[r[u-1],r[u]];e(n,[d[0],i,d[1]],[d[0]+c,a,d[1]],[f[0]+c,a,f[1]],[f[0],i,f[1]],o,s,s,o),u>1&&u<r.length-1&&t(l[u-1],l[u-1],l[u],l[u])}},g=(t,n,r,i=1)=>{for(let a=0,o=n.length-1;a<o-1;a++,o--)e(t,[n[a][0],r,n[a][1]],[n[o][0],r,n[o][1]],[n[o-1][0],r,n[o-1][1]],[n[a+1][0],r,n[a+1][1]],i,i,i,i)},_=(n,r,i,a=14,o=n)=>{let s=([e,t,n,i],o)=>[i+t*Math.cos(o/a*6.2832),e,r+n*Math.sin(o/a*6.2832)],c=([,e,t],n)=>[Math.cos(n/a*6.2832)*t,.12,Math.sin(n/a*6.2832)*e];for(let r=1;r<i.length;r++)for(let o=0;o<a;o++){let[a,l]=[i[r-1],i[r]];e(a[4]||n,s(a,o),s(l,o),s(l,o+1),s(a,o+1)),t(c(a,o),c(l,o),c(l,o+1),c(a,o+1))}let l=i.at(-1);for(let t=0;t<a;t+=2)e(o,[l[3],l[0],r],s(l,t+2),s(l,t+1),s(l,t))},v=(n,r,i,a,o,s=10)=>{let c=(e,t)=>{let n=e/6*Math.PI-Math.PI/2,r=t/s*6.2832;return[Math.cos(n)*Math.cos(r),Math.sin(n),Math.cos(n)*Math.sin(r)]},l=e=>[r+e[0]*o,i+e[1]*o,a+e[2]*o];for(let r=1;r<6;r++)for(let i=0;i<s;i++){let a=[c(r,i),c(r+1,i),c(r+1,i+1),c(r,i+1)];e(n,...a.map(l)),r<5&&t(...a)}},y=[[-2,d],[1,d],[1.6,a],[2,n],[5,n],[8.5,n],[12.4,i],[13,a],[16,a]];p(n=>{let r=(e,t)=>{let[r,i]=ks(e,t);return[r,t,n*i]},i=(e,t)=>{let r=ks(Math.max(-134,e-1),t),i=ks(Math.min(160,e+1),t),a=ks(e,Math.max(1,t-1)),o=ks(e,t+1),s=[i[0]-r[0],i[1]-r[1]],c=(o[1]-a[1])/2;return[-s[1],-c*s[0],n*s[0]]};for(let o=1;o<As.length;o++){let s=As[o-1],c=As[o];for(let n=1;n<y.length;n++){let a=y[n-1][0],o=y[n][0];e(y[n-1][1],r(s,a),r(s,o),r(c,o),r(c,a)),t(i(s,a),i(s,o),i(c,o),i(c,a))}if(c>98){let o=e=>{let[t,r]=ks(e,16);return[t+(Ms(e)-16)*.2,Ms(e),n*r*1.01]};e(a,r(s,16),o(s),o(c),r(c,16)),t(i(s,15),i(s,15),i(c,15),i(c,15))}}});for(let t=1;t<y.length;t++){let[n,r]=ks(-134,y[t-1][0]),[i,a]=ks(-134,y[t][0]);e(y[t-1][1],[n,y[t-1][0],-r],[n,y[t-1][0],r],[i,y[t][0],a],[i,y[t][0],-a])}for(let t=1;t<As.length;t++){let[n,r]=ks(As[t-1],16),[i,a]=ks(As[t],16);e(l,[n,16,-r],[n,16,r],[i,16,a],[i,16,-a])}let b=Ns(-126,100,14.4);h(a,b,16,16.9,.8),h(s,b,16.9,18.9,.9),h(a,b,18.9,19.65,.6),e(a,[-126,16,-14.4],[-126,16,14.4],[-126,19.65,14.4],[-126,19.65,-14.4],.9,.9,.6,.6),p(n=>{for(let i=0;i<9;i++){let o=-92+i*19,s=n*17,c=[[-6.7,0],[-6.1,.4],[-4.6,.86],[0,1],[4.6,.86],[6.1,.4],[6.7,0]],l=[[0,-1.35],[1.2,-.75],[1.5,.1],[1.25,.95],[.5,1.4],[-.5,1.4],[-1.25,.95],[-1.5,.1],[-1.2,-.75],[0,-1.35]],u=([e,t],[n,r])=>[o+e,17.75+r*(.4+.6*t),s+n*t];for(let n=1;n<c.length;n++)for(let i=1;i<l.length;i++){e(i>2&&i<8?r:a,u(c[n-1],l[i-1]),u(c[n-1],l[i]),u(c[n],l[i]),u(c[n],l[i-1]));let o=e=>[0,e[1],e[0]];t(o(l[i-1]),o(l[i]),o(l[i]),o(l[i-1]))}}});for(let t=0;t<7;t++){let n=20+t*3,r=n+3-.35,i=_s[t],l=vs(t),u=t===6,d=Ns(i,l,xs);h(a,d,n-.4,n),e(a,[i,n-.4,-17.9],[i,n-.4,xs],[i,n,xs],[i,n,-17.9]),g(t?o:a,d,n);let f=Ns(Cs,l,xs,.5).slice(1,-1);f.unshift([Cs,-17.4]),f.push([Cs,17.4]);let[m,_]=u?[.95,2.35]:[.85,2.05];h(a,f,n,n+m),h(u?s:`#4d7287`,f,n+m,n+_,1,.8,u?.5:0),h(a,f,n+_,r,.9,.7);let v=(_s[t+1]??i+9)+1.5,y=Math.ceil((v+1)/Ss)*Ss;p(t=>{e(s,[v,n,t*bs],[v,r,t*bs],[Cs,r,t*bs],[Cs,n,t*bs],.95,.5,.5,.95);for(let i=y;i<=Cs;i+=Ss)e(a,[i,n,t*bs],[i,r,t*bs],[i,r,t*17.75],[i,n,t*17.75],.72,.55,.86,.98);e(c,[i+.1,n,t*17.84],[i+.1,n+1.05,t*17.84],[Cs,n+1.05,t*17.84],[Cs,n,t*17.84])}),e(s,[v,n,-15.5],[v,n,bs],[v,r,bs],[v,r,-15.5],1,1,.7,.7),e(c,[i+.1,n,-17.9],[i+.1,n,xs],[i+.1,n+1.05,xs],[i+.1,n+1.05,-17.9]);for(let t=-12;t<=12;t+=Ss)e(a,[v,n,t],[v,r,t],[v-1.6,r,t],[v-1.6,n,t],.8,.7,.9,1)}p(e=>{m(a,90,e*19.3,6,4.4,37.6,38.9),m(s,90.1,e*19.3,6.1,4.5,38.9,40.2),m(a,90,e*19.3,6.6,5,40.2,40.7)});let x=Ns(_s[6]+9,vs(7),16.6);h(a,x,40.55,41.1),g(l,x,41.1),e(a,[x[0][0],40.55,-16.6],[x[0][0],40.55,16.6],[x[0][0],41.1,16.6],[x[0][0],41.1,-16.6]);let S=(t,n,r,i,o,c=1)=>{let l=Ns(t,n,r),u=Ns(t-c,n+c,r+c*.8),d=(t,n,r,i,a)=>e(t,[n,i,-r],[n,i,r],[n,a,r],[n,a,-r]);h(a,l,i,i+.8),h(s,l,i+.8,o-.5,1,.75),h(a,l,o-.5,o,.7),d(a,t,r,i,o),d(s,t-.04,r-1,i+.8,o-.5),h(a,u,o,o+.35),g(a,u,o+.35),d(a,t-c,r+c*.8,o,o+.35)};S(46,74,13.2,41.1,44.4),S(56,68,9.5,44.75,47.4,.8),S(-82,-64,12.4,41.1,44.4),p(t=>{e(c,[-56,41,t*16.2],[-56,43.2,t*16.2],[44,43.2,t*16.2],[44,41,t*16.2])}),m(o,-8,0,34,12,41.1,41.9,`#2fb4cd`),m(o,18,0,9,9,41.1,41.7,`#2fb4cd`),p(e=>{for(let t=-32;t<34;t+=3.3)m(t%2<1?`#efe6d4`:`#4c93a6`,t,e*11.4,2,5.2,41.1,41.5)}),m(`#3f7d58`,-46,0,14,18,41.1,41.3);for(let t=0;t<40;t++){let n=(e,t)=>{let n=e*.42,r=3.4+t;return[30+Math.cos(n)*r,50.6-e*.215+(t===.7?.35:0),Math.sin(n)*r]};for(let[r,i]of[[-.7,0],[0,.7]])e(t%4<2?`#f0b43c`:`#e4663a`,n(t,r),n(t+1,r),n(t+1,i),n(t,i))}_(a,0,[[41,.9,.9,30],[51,.7,.7,30]],8),_(a,0,[[44.7,9,5,-73],[47.300000000000004,8.4,4.6,-73.8,i],[51.7,7.4,3.9,-75.4,a],[52.6,7.2,3.8,-75.8,i],[54.7,6.8,3.6,-76.6,u],[56.1,6.2,3.2,-77.2]],18,u),p(t=>{_(f,t*1.5,[[55.7,.8,.8,-78.5],[57.7,.75,.75,-79.2]],8,u),_(f,t*1.5,[[55.7,.8,.8,-75.5],[57.7,.75,.75,-76.2]],8,u),e(i,[-70,51.300000000000004,t*3.6],[-79,51.300000000000004,t*3.8],[-83.5,53.1,t*7.4],[-78.5,53.1,t*7.4])}),_(a,0,[[47.7,1.9,1.3,63],[52.7,1.1,.8,61.6],[57.1,.35,.35,60.6]],10),m(a,62.2,0,1.6,8,51.300000000000004,51.7),m(a,61.4,0,1,5,54.300000000000004,54.6),m(f,62.6,0,.5,5.4,52.300000000000004,52.800000000000004),p(e=>{v(a,52,47,e*8.6,2.3),v(a,-62,46.3,e*8,1.7,8)})}function Fs(){let e=xo(),{quad:t,box:n,drum:r}=e,[i,a,o,s,c,l,u,d,f,p]=[`#f1f2ef`,`#e4e8e7`,`#17242c`,`#8f999c`,`#3a4347`,`#e9e2d2`,`#35b6cf`,`#2f7f9c`,`#f2ead8`,`#a8835c`].map(to),m=(e,t,r,i,a,o,s,c=!0)=>n(e,t,r,1,0,i,a,o,s,c),h=(e,t,r=()=>0)=>{for(let i=1;i<e.length;i++){let[o,s]=e[i-1],[c,l]=e[i],u=Math.hypot(c-o,l-s),d=(c-o)/u,f=(l-s)/u,p=Math.max(1,Math.round(u/2.2)),m=t+r((o+c)/2);for(let[e,t]of[[.38,.025],[.72,.025],[1.08,.045]])n((o+c)/2,m+e,(s+l)/2,d,f,u/2,t,t*2,a,!0);for(let e=0;e<p;e++)n(o+(c-o)*e/p,m,s+(l-s)*e/p,d,f,.035,.035,1.1,a)}},g=(e,n,r,i,a,o)=>t([e,r,a],[n,r,a],[n,i,a],[e,i,a],o),_=(e,n,r,i)=>{t([e-.3,n+.46,r+.3],[e+.3,n+.46,r+.3],[e+.3,n+.46,r-.3],[e-.3,n+.46,r-.3],i),t([e-.3,n+.1,r+.3],[e-.5,n+1,r+.3],[e-.5,n+1,r-.3],[e-.3,n+.1,r-.3],i)},v=(e,n,r,i)=>{t([e-.95,n+.37,r+.34],[e+.95,n+.37,r+.34],[e+.95,n+.37,r-.34],[e-.95,n+.37,r-.34],i),t([e-.95,n+.37,r+.34],[e-.35,n+.92,r+.34],[e-.35,n+.92,r-.34],[e-.95,n+.37,r-.34],i)};for(let e=0;e<7;e++){let n=20+e*3,r=_s[e],o=(_s[e+1]??r+9)+1.5,s=Math.ceil((o+1)/Ss)*Ss;for(let o of[-1,1]){m((r+Cs)/2,n+1.05,o*17.84,(Cs-r)/2,.05,.07,a);for(let r=s,c=e*7;r<Cs;r+=Ss,c++){let e=o*15.54;for(let t of[.35,1.85,3.4])g(r+t-.05,r+t+.05,n,n+2.3,e,a);g(r+.3,r+3.45,n+2.3,n+2.4,e,a),c*5%7<3&&t([r+.5,n+.05,e],[r+1.3,n+.05,e],[r+1.3,n+2.25,e],[r+.5,n+2.25,e],bo(f,.75)),c*7%5<3&&(_(r+1.1,n,o*16.9,c%3?d:f),c%2&&_(r+2.7,n,o*16.9,c%3?d:f),m(r+1.9,n,o*16.9,.2,.2,.55,i,!1))}}m(r+.1,n+1.05,0,.05,xs,.07,a);for(let t=-13.4;t<14;t+=4)_s[e+1]-r>3&&v(r+2,n,t,e%2?d:f);let c=Ns(Cs,vs(e),xs,.44,40).slice(1,-1),[l,u]=e===6?[.95,1.4]:[.85,1.2];for(let e=1;e<c.length-1;e++){let[r,a]=c[e],o=(c[e+1][0]-c[e-1][0])*.03,s=(c[e+1][1]-c[e-1][1])*.03;t([r-o,n+l,a-s],[r+o,n+l,a+s],[r+o,n+l+u,a+s],[r-o,n+l+u,a-s],i)}}for(let e of[-1,1])for(let t=0;t<9;t++){let n=-92+t*19;for(let t of[-3.7,3.7])m(n+t,16,e*14.9,.26,.3,3.5,i,!1),m(n+t,19.2,e*16.2,.22,1.6,.36,i),m(n+t,18.9,e*17,.05,.05,.4,c,!1);for(let t=-3;t<=3;t+=1.5)m(n+t,18.05,e*18.42,.42,.04,.36,o);m(n,17.35,e*17,6,1.53,.1,c),r(n+9.5,16,e*15.4,.34,1.05,10,i)}for(let e of[-1,1])for(let n of[5.4,8.9])for(let r=-112;r<116;r+=r>60?5:3.6){let i=(t,n)=>{let[r,i]=ks(t,n);return[r,n,e*(i+.07)]};t(i(r,n),i(r+1.1,n),i(r+1.1,n+1.1),i(r,n+1.1),o)}for(let e of[-1,1]){let n=(t,n,r=.06)=>{let[i,a]=ks(t,n);return[i,n,e*(a+r)]};for(let e of[-70,6,52])t(n(e,2.4),n(e+3,2.4),n(e+3,4.7),n(e,4.7),bo(s,.8)),t(n(e+.15,2.55,.09),n(e+2.85,2.55,.09),n(e+2.85,4.55,.09),n(e+.15,4.55,.09),s);t(n(135,8.4),n(138.6,8.4),n(138.6,11.6),n(135,11.6),c);let[r,i]=ks(136.8,9.6);m(r,8.8,e*(i+.3),.2,.16,2.2,s),m(r,8.6,e*(i+.4),1.2,.18,.35,s)}h((e=>[...e,...e.map(([e,t])=>[e,-t]).reverse()])([-120,-126,-131,-134].map(e=>ks(e,16)).map(([e,t])=>[e+.2,t-.2])),16);for(let e of[-1,1])h([[-83.6,e*16.3],[-57,e*16.3]],41.1),h(js.map(t=>[t,e*(ks(t,16)[1]-.3)]),16);h([[-83.6,-16.3],[-83.6,16.3]],41.1),h(Ns(48,73,12.8).slice(1,-1),44.75);for(let e of[-1,1]){for(let t of[130,139]){m(t,16,e*4.4,1.5,1,.5,s,!1);for(let n of[-.9,.9])r(t+n,16.5,e*4.4,.5,.75,10,c);m(t,16.5,e*4.4,.3,.8,1.1,d,!1)}for(let t of[124,133,142])for(let n of[-.5,.5])r(t+n,16,e*(ks(t,16)[1]-1.6),.22,.75,8,c)}m(147,16,0,1.4,1.1,.9,i,!1),r(153,16,0,.16,6.5,6,i);for(let e=0;e<28;e++){let n=e/28*6.2832,r=(e+1)/28*6.2832,i=(e,t)=>[119+Math.cos(e)*t,16.09,Math.sin(e)*t];t(i(r,5),i(n,5),i(n,5.5),i(r,5.5),f)}let y=41.1;for(let e of[-1,1])m(-8,y,e*6.5,17.8,.7,.95,l,!1),m(-8+e*17.4,y,0,.5,6,.95,l,!1),r(18,y,e*7.6,2.1,.95,16,l),r(18,42.04,e*7.6,1.7,.03,16,u);for(let e=-32,n=0;e<34;e+=3.3,n++)for(let i of[-1,1])for(let o of[9.7,11.4,13.1])if(v(e,41.15,i*o,n%2?f:d),n%3==1&&o>13){let n=i*14.7;r(e,y,n,.05,2.5,5,a);for(let r=0;r<8;r++){let i=r/8*6.2832,a=(r+1)/8*6.2832;t([e+Math.cos(a)*1.5,43.2,n+Math.sin(a)*1.5],[e+Math.cos(i)*1.5,43.2,n+Math.sin(i)*1.5],[e,43.9,n],[e,43.9,n],r%2?f:d)}}m(-32,y,0,1.6,4.4,1.1,p,!1),m(-32,42.2,0,1.9,4.7,.08,f);for(let e of[-4.4,4.4])for(let t of[-1.5,1.5])m(-32+t,42.2,e,.07,.07,1.7,a,!1);m(-32,43.9,0,2.6,5.4,.2,i);for(let e of[-9,9]){for(let t=-53;t<=-39;t+=3.5)m(t,y,e,.05,.05,4,a,!1);for(let t of[2,4])m(-46,y+t,e,7,.03,.05,a)}for(let e of[-52,-40])m(e,y,0,.08,.08,3,c,!1),m(e,43.7,0,.05,.9,1,i);for(let e of[-1,1])for(let t=-54;t<44;t+=14)r(t,y,e*15.6,.06,3.4,5,a),m(t,44.45,e*15.3,.18,.4,.1,f);for(let e of[-1,1])for(let t=0;t<5;t++)m(-75.2-t*.2,48+t*.6,e*(4.3-t*.1),3.4,.12,.26,c);let b=new U;return b.setAttribute(`position`,new De(new Float32Array(e.P),3)),b.setAttribute(`normal`,new De(new Int8Array(e.N),4,!0)),b.setAttribute(`color`,new De(new Uint8Array(e.C),4,!0)),b.setIndex(e.I),[b,Is(),Ls()]}function Is(){let e=[],t=[],n=[],r=(r,i)=>r.forEach(([r,a],o)=>{let s=e.length/3;e.push(r,i,-a,r,i,a),t.push(r/19.2,-a/5.76,r/19.2,a/5.76),o&&n.push(s-2,s-1,s,s-1,s+1,s)});r(As.map(e=>{let[t,n]=ks(e,16);return[t,Math.max(0,n-.15)]}),16.05),r([[-83.8,16.4],[45.5,16.4]],41.15);for(let e=0;e<7;e++)r([[_s[e]+.2,17.7],[(_s[e+1]??_s[e]+9)+1.4,17.7]],20+e*3+.05);let i=new U;return i.setAttribute(`position`,new z(e,3)),i.setAttribute(`normal`,new z(e.map((e,t)=>+(t%3==1)),3)),i.setAttribute(`uv`,new z(t,2)),i.setIndex(n),i}function Ls(){let e=[],t=[],n=[],r=[.02,.025,.035],i=[.2,.1,.045],a=[.05,.06,.03],o=[.5,.56,.6],s=e=>{let t=Math.sin(e*127.1+11.7)*43758.5;return t-Math.floor(t)},c=(i,a,o,s,c,l,u=r)=>{let d=e.length/3;e.push(...i,...a,...o,...s);for(let e of[c,c,l,l])t.push(...u,e);n.push(d,d+1,d+2,d,d+2,d+3)};for(let e of[-1,1]){let t=(t,n)=>{let[r,i]=ks(t,n);return[r+(t>120?.05:0),n,e*(i+.06)]},n=(e,n,r,i,a,o,s)=>c(t(e,r),t(n,r),t(n,i),t(e,i),a,o,s);for(let e=1;e<As.length-1;e++){let t=As[e-1],r=As[e];n(t,r,1,2.6,.5,0,a),n(t,r,13,16,.12,.3),n(t,r,2,7,.12,0,o);for(let e of[4.2,7.6,11])n(t,r,e,e+.13,.3,.3),n(t,r,e+.13,e+.5,.12,0,o)}for(let e=-126;e<150;e+=11.5)for(let[t,r]of[[1.2,5],[5,8.5],[8.5,12.4],[13,16]])n(e,e+.13,t,r,.24,.24),n(e+.13,e+.5,t,r,.07,.07,o);for(let t=-122,r=0;t<140;t+=7.3,r++){let a=s(r*3.7+e);a<.42&&n(t,t+.25+.5*a,12.2-8*a,12.2,0,.5*a+.2,i)}let r=t=>[t,16.09,e*(ks(t,16)[1]-.4)];for(let t=1;t<js.length;t++){let[n,i]=[js[t-1],js[t]];c(r(n),r(i),[i,16.09,e*14.5],[n,16.09,e*14.5],.1,.6)}for(let t=0;t<7;t++){let n=20+t*3+.06;c([_s[t]+4,n,e*17.599999999999998],[Cs,n,e*17.599999999999998],[Cs,n,e*bs],[_s[t]+4,n,e*bs],.05,.5)}}for(let e=0;e<7;e++){let t=20+e*3,n=Ns(Cs,vs(e),xs,.4).slice(1,-1);for(let e=1;e<n.length;e++){let[r,i]=[n[e-1],n[e]];c([r[0],t+2,r[1]],[i[0],t+2,i[1]],[i[0],t+2.62,i[1]],[r[0],t+2.62,r[1]],0,.45),c([r[0],t,r[1]],[i[0],t,i[1]],[i[0],t+.4,i[1]],[r[0],t+.4,r[1]],.25,0)}}let l=new U;return l.setAttribute(`position`,new z(e,3)),l.setAttribute(`color`,new z(t,4)),l.setIndex(n),l}var Rs=[[-.087,.036,.49],[-.1092,.0172,.24],[-.152,.139,.29],[-.33,-.182,.14]].map(([e,t,n])=>[e,t,n,Math.sqrt(9.81*Math.hypot(e,t))]),zs=e=>{let t=Math.min(1,Math.max(0,(e-3e3)/7e3));return .6+.5*t*t*(3-2*t)},Bs={value:0};function Vs(e,t,n){let r=0;for(let[i,a,o,s]of Rs){let c=Math.sin(e*i+t*a-n*s);r+=o*(c+.16*(c*c-.5))}return r*zs(e)*(1+Bs.value)}var Hs=e=>`vec4(`+Rs.map(t=>t[e].toFixed(6)).join(`,`)+`)`,Us=`
  uniform float gale;
  const vec4 kx = ${Hs(0)}, kz = ${Hs(1)}, amplitude = ${Hs(2)};
  vec4 phases(vec2 p, float seconds) { return p.x*kx + p.y*kz - seconds*${Hs(3)}; }
  float exposure(vec2 p) { return .6 + .5 * smoothstep(3000., 10000., p.x); }
  float waveHeight(vec2 p, float seconds) {
    vec4 s = sin(phases(p, seconds));
    return dot(amplitude, s + .16*(s*s - .5)) * exposure(p) * (1. + gale);
  }
`,Ws=`
  // From the shore map (shore.js storm): which way the sea lies from here (xy), and how hard the storm breaks, 0 to 1 (z).
  vec3 exposed(vec4 shore) { vec2 arrow = (shore.ba * 255. - 128.) / 127.; float hard = length(arrow); return vec3(arrow / max(hard, .001), hard); }
  // The breakers, counted from the sand: a whole number is the front of one, the part after it how far this place lies behind that front. They close up and slow down as the water gets shallow.
  float surge(vec2 p, float off, float seconds) { return sqrt(off + 6.) * .55 + seconds * .2 + .9 * texture2D(noiseMap, p / 2000.).r + .3 * texture2D(noiseMap, p / 480.).r; }
`;function Gs(e){let t=[80,128,176][e],n=new T(2,2,t,t),r=n.attributes.position.array;for(let e=0;e<r.length;e+=3)for(let t=e;t<e+2;t++){let e=r[t];r[t]=Math.abs(e)===1?e*4e4:e*(55+246*e*e)}return n}function Ks(e){let t=e.width,n=()=>Object.assign(document.createElement(`canvas`),{width:t,height:t}).getContext(`2d`),r=n(),a=n();[`#f00`,`#0f0`,`#00f`].forEach((n,i)=>{a.globalCompositeOperation=`copy`,a.drawImage(e,0,i*t,t,t,0,0,t,t),a.globalCompositeOperation=`multiply`,a.fillStyle=n,a.fillRect(0,0,t,t),r.globalCompositeOperation=`lighter`,r.drawImage(a.canvas,0,0)});let o=new Me(r.canvas);return o.wrapS=o.wrapT=i,o.anisotropy=4,o.flipY=!1,o.needsUpdate=!0,o}var qs={sxm:JSON.parse(`{"lanes":[[[-410.6,17.7],[-410.9,26.5],[-411.4,30.8],[-412.1,35.0],[-413.3,39.0],[-416.4,46.8]],[[-278.7,26.4],[-275.7,18.4],[-274.5,14.4],[-274.2,12.5],[-273.4,4.7],[-273.1,-3.1]],[[-273.5,-2.8],[-270.6,5.3],[-267.9,11.4],[-264.5,16.9],[-259.6,23.4]],[[-105.5,0.1],[-102.5,-7.0],[-101.5,-10.8],[-100.6,-16.7],[-99.7,-26.5]],[[-100.0,-26.5],[-93.3,-11.7],[-91.2,-8.4],[-86.2,-2.5]],[[-1111.8,117.5],[-1058.4,133.2],[-1048.9,136.3],[-1037.4,139.3]],[[-482.1,-154.8],[-471.5,-153.7],[-465.8,-152.4],[-460.5,-150.6],[-457.1,-149.2],[-450.3,-144.8],[-447.0,-142.2],[-445.4,-140.7],[-441.2,-136.2],[-438.7,-133.0],[-436.7,-129.7],[-431.7,-119.5]],[[-422.8,-59.9],[-419.8,-54.0],[-417.5,-50.3],[-414.8,-47.2],[-411.6,-44.6],[-409.9,-43.4],[-406.1,-41.4],[-402.2,-40.1],[-396.4,-39.0],[-392.4,-38.9],[-323.1,-49.5],[-293.3,-53.8],[-204.1,-67.5],[-192.3,-69.5],[-182.3,-70.5],[-170.4,-72.2],[-154.6,-74.8],[-88.2,-84.9],[-72.8,-87.0],[-63.1,-88.7]],[[-232.6,-62.8],[-228.1,-64.5],[-224.1,-66.7],[-220.4,-69.5],[-217.5,-72.8],[-215.3,-76.5],[-213.7,-80.6],[-212.9,-84.7],[-212.7,-88.8],[-213.0,-92.9],[-218.1,-126.5],[-218.8,-130.4],[-219.7,-134.5],[-221.4,-138.5],[-222.6,-140.3],[-223.8,-141.7],[-225.3,-143.0],[-228.5,-145.2],[-232.1,-146.8],[-236.0,-147.8],[-238.0,-148.1],[-242.1,-148.0],[-246.2,-147.5],[-408.5,-122.6],[-414.3,-121.9],[-418.2,-121.7],[-422.0,-121.8],[-423.9,-122.1],[-427.3,-123.3],[-430.5,-125.0],[-432.1,-126.1],[-434.9,-128.6],[-439.0,-132.5]],[[-419.0,-175.1],[-423.5,-170.4],[-426.0,-167.4],[-428.9,-162.8],[-430.6,-159.5],[-431.9,-155.9],[-433.5,-149.9],[-434.4,-143.9],[-434.5,-139.9],[-434.2,-136.0],[-432.1,-122.1],[-431.4,-118.1],[-430.0,-112.2],[-428.7,-100.3],[-417.7,-26.9],[-414.8,-9.0]],[[-410.3,-122.4],[-414.2,-120.6],[-417.6,-118.6],[-419.1,-117.4],[-422.0,-114.5],[-424.3,-111.2],[-425.2,-109.3],[-428.5,-99.5]],[[-213.3,-90.8],[-210.5,-83.9],[-208.5,-80.6],[-206.0,-77.6],[-204.5,-76.2],[-201.4,-73.9],[-199.7,-72.9],[-195.9,-71.2],[-191.7,-70.0],[-189.4,-69.8],[-187.1,-69.8],[-182.1,-70.4]],[[-392.5,-39.2],[-397.9,-37.3],[-401.2,-35.5],[-405.5,-32.0],[-408.2,-29.3],[-410.4,-25.9],[-412.2,-22.3],[-412.9,-20.5],[-413.8,-16.7],[-415.0,-9.1]],[[164.1,-97.8],[172.4,-41.7]],[[-800.4,66.1],[-803.6,58.9],[-805.7,55.5],[-810.8,49.5],[-813.9,46.7],[-817.6,44.4],[-821.6,42.6],[-823.7,41.8],[-825.7,41.3],[-829.8,40.5],[-836.0,40.1],[-842.2,40.6],[-862.1,43.5],[-866.0,44.3],[-873.8,46.4],[-877.8,47.2],[-889.8,48.0],[-909.7,50.7],[-981.2,61.4],[-985.1,62.2],[-991.0,64.1],[-996.9,65.1],[-1004.9,66.1],[-1016.9,66.9],[-1024.9,67.8],[-1030.8,68.8],[-1036.5,70.1],[-1045.9,72.8],[-1049.7,74.3],[-1067.3,83.5],[-1070.7,85.8],[-1106.1,112.2],[-1119.1,121.2],[-1123.6,125.7],[-1126.2,129.0],[-1128.2,132.4],[-1130.5,137.9],[-1131.7,142.1],[-1132.1,144.4],[-1132.1,148.8],[-1131.7,153.2]],[[-279.3,-41.5],[-282.5,-46.2],[-285.2,-49.1],[-286.8,-50.3],[-288.7,-51.3],[-290.6,-52.1],[-296.9,-53.7]],[[-105.8,-65.9],[-107.6,-69.9],[-108.6,-71.7],[-109.9,-73.3],[-111.3,-74.8],[-112.8,-76.0],[-116.2,-77.7],[-123.1,-79.8]],[[-105.9,-65.6],[-105.2,-69.3],[-104.1,-72.8],[-103.2,-74.6],[-101.1,-77.9],[-98.4,-80.7],[-96.9,-81.8],[-95.3,-82.8],[-90.2,-85.0]],[[-279.5,-41.5],[-276.1,-48.9],[-274.0,-52.3],[-272.8,-53.7],[-271.4,-54.8],[-266.8,-57.8]],[[-99.8,-26.6],[-102.5,-44.2],[-103.8,-54.0],[-105.7,-65.8]],[[-273.1,-3.0],[-279.2,-41.5]],[[-414.8,-9.0],[-410.6,17.7]],[[-410.8,17.9],[-407.3,28.5],[-405.7,31.9],[-401.6,38.3],[-399.4,41.2],[-396.9,44.1]],[[1029.7,-170.3],[1035.9,-175.5],[1048.9,-185.2],[1087.2,-215.2],[1089.0,-216.3],[1091.1,-217.2],[1093.4,-217.6],[1095.6,-217.6],[1100.0,-217.0],[1104.3,-216.0],[1106.3,-215.3],[1110.2,-213.6],[1113.9,-211.7],[1118.5,-208.2],[1121.4,-205.6],[1122.7,-204.2],[1126.3,-199.4],[1128.4,-196.0],[1130.1,-192.3],[1132.5,-184.6]],[[1069.5,-125.1],[1082.0,-109.2],[1118.8,-63.6]],[[993.3,-113.2],[1003.0,-48.1]],[[-435.0,-167.4],[-356.7,-210.2],[-351.6,-213.3],[-347.0,-217.0],[-343.5,-219.2]],[[-804.4,104.5],[-802.7,100.7],[-801.0,94.8],[-799.6,88.6],[-799.1,84.7],[-798.8,80.8],[-799.0,76.7],[-800.6,66.2]],[[-798.7,78.8],[-795.1,87.5],[-793.5,90.9],[-789.3,97.2],[-785.8,101.9]],[[-800.8,66.3],[-802.8,51.0],[-803.2,47.0],[-803.0,40.9],[-802.1,34.9],[-800.5,29.1],[-799.0,25.5],[-797.2,21.9],[-794.2,16.8],[-792.0,13.6],[-788.1,9.2]],[[-840.4,40.5],[-833.1,38.1],[-827.7,35.9],[-820.4,32.3],[-815.1,29.4],[-809.9,25.9],[-804.8,22.3],[-798.5,17.3],[-788.2,8.9]],[[-788.2,8.9],[-780.6,2.6],[-747.8,-23.4],[-724.7,-42.3],[-699.5,-61.8],[-684.2,-74.5],[-662.3,-91.7],[-628.2,-119.1],[-616.9,-127.7],[-613.5,-129.9],[-610.0,-131.8],[-604.5,-134.3],[-599.0,-136.6],[-597.1,-137.2],[-593.3,-138.0],[-565.6,-142.0],[-498.3,-152.3],[-482.5,-154.5],[-452.4,-159.4],[-450.5,-159.9],[-446.8,-161.3],[-435.0,-167.4]],[[1134.1,-134.7],[1148.1,-120.7],[1157.6,-110.6],[1165.9,-100.1],[1172.7,-89.4],[1174.0,-87.7],[1175.6,-86.2],[1177.4,-85.1],[1179.2,-84.4],[1181.0,-84.0],[1184.7,-84.1],[1215.9,-88.9],[1229.6,-90.8],[1249.2,-94.0],[1253.4,-94.3],[1255.5,-94.3],[1257.4,-94.1],[1259.2,-93.5],[1260.8,-92.6],[1262.2,-91.3],[1263.3,-89.9],[1264.1,-88.1],[1265.1,-84.4],[1267.8,-66.7]],[[1237.7,-62.2],[1237.4,-66.2],[1237.9,-72.0],[1237.8,-73.9],[1237.1,-79.7],[1236.8,-81.7],[1236.2,-83.7],[1235.2,-85.6],[1233.7,-87.3],[1232.0,-88.6],[1228.0,-90.8]],[[1210.9,-58.3],[1209.0,-74.0],[1208.3,-77.9],[1207.7,-79.7],[1207.0,-81.3],[1205.9,-82.8],[1204.6,-84.0],[1203.1,-84.9],[1199.5,-86.5]]],"stands":{"A1":[[-549.3,-145.3],[-566.1,-274.4]],"A2":[[-476.6,-155.9],[-493.7,-285.7]],"A3":[[-435.0,-139.9],[-437.5,-158.7],[-435.5,-171.9],[-413.6,-200.2],[-407.9,-213.3],[-405.4,-225.3],[-408.8,-240.7],[-415.1,-250.1],[-422.1,-297.0]],"A4":[[-343.4,-219.0],[-333.3,-227.0],[-329.8,-237.4],[-329.8,-247.0],[-334.4,-257.2],[-340.4,-264.3],[-343.8,-266.8],[-350.0,-309.1]],"B2":[[-637.4,-113.7],[-706.7,-203.0]],"B3":[[-672.7,-85.5],[-739.6,-167.2]],"B1":[[-615.7,-129.7],[-634.6,-235.0]],"B5":[[-509.3,-151.2],[-500.0,-114.1],[-490.6,-52.2]],"B4":[[-537.4,-44.7],[-553.2,-144.8]],"C7":[[-357.7,-77.7],[-365.4,-129.9]],"C8":[[-325.2,-82.6],[-333.0,-134.9]],"C9":[[-292.1,-87.8],[-300.6,-140.0]],"C10":[[-260.6,-92.3],[-268.2,-144.9]],"C3":[[-270.2,-165.4],[-272.3,-178.4],[-270.8,-183.0],[-272.2,-185.6],[-276.0,-187.1],[-278.4,-186.4],[-280.7,-182.3],[-274.8,-144.0]],"C5":[[-343.6,-180.6],[-336.8,-134.2]],"C6":[[-370.1,-164.6],[-364.9,-130.0]],"C4":[[-303.1,-160.6],[-305.4,-173.5],[-305.2,-179.2],[-307.8,-181.4],[-310.2,-181.5],[-312.2,-180.7],[-314.3,-177.5],[-306.7,-139.0]],"C2":[[-238.1,-169.8],[-240.7,-189.2],[-243.2,-191.1],[-245.6,-191.2],[-247.8,-190.5],[-249.1,-188.8],[-242.9,-148.1]],"C1":[[-222.1,-152.8],[-209.6,-170.3],[-210.1,-173.1],[-215.3,-175.2],[-235.9,-148.0]],"C11":[[-168.7,-114.5],[-171.0,-123.0],[-173.4,-124.3],[-178.2,-122.1],[-178.6,-118.4],[-171.8,-72.6]],"C12":[[-138.2,-118.7],[-138.5,-120.8],[-136.9,-124.9],[-137.3,-127.2],[-139.1,-128.3],[-140.8,-129.2],[-144.6,-128.4],[-146.9,-126.2],[-147.1,-124.1],[-139.7,-77.7]]},"bridges":[[[-369.9,-318.3],[-367.2,-301.0],[-346.1,-283.0]],[[-444.4,-307.1],[-441.8,-287.7],[-418.0,-269.5]],[[-519.8,-295.7],[-516.8,-275.9],[-490.1,-258.5]],[[-586.2,-285.6],[-582.8,-263.9],[-562.8,-249.0]]],"aprons":[[[981.8,-42.1],[986.7,-10.3],[1149.4,-35.0],[1144.6,-66.2]],[[-193.1,-99.0],[-197.8,-133.5],[-41.9,-157.0],[-7.0,-152.7],[-5.4,-126.4]],[[-381.5,-106.2],[-375.9,-72.0],[-231.9,-93.6],[-237.6,-129.0]],[[-61.8,-78.9],[-64.6,-98.5],[9.6,-108.8],[12.4,-89.2]],[[-615.3,-63.0],[-603.9,-84.6],[-578.1,-94.2],[-504.2,-105.9],[-486.0,-104.0],[-473.8,-85.7],[-462.7,-13.1],[-553.9,1.7],[-558.8,-6.4],[-571.8,-64.0],[-615.5,-57.6]],[[-327.3,-194.8],[-385.5,-160.8],[-383.5,-147.7],[-238.4,-169.8],[-219.7,-165.0],[-212.0,-159.1],[-203.2,-147.7],[-200.9,-141.0],[-196.9,-144.3],[-194.9,-150.0],[-199.8,-176.0],[-203.5,-180.1],[-237.0,-204.2],[-243.2,-205.0],[-316.5,-193.4],[-321.9,-193.1]],[[-1051.6,19.7],[-990.8,-27.6],[-964.9,6.1],[-902.7,-32.1],[-897.0,-23.2],[-839.6,-68.9],[-835.4,-66.9],[-828.3,-17.0],[-860.6,10.1],[-868.3,8.1],[-1048.9,34.7]],[[66.0,-119.4],[94.6,-124.2],[92.2,-138.4],[109.9,-140.5],[110.8,-134.1],[149.8,-131.9],[149.9,-141.5],[240.4,-131.6],[242.5,-109.6],[71.5,-83.9]],[[1196.2,-73.7],[1201.7,-40.2],[1207.1,-38.3],[1213.7,-37.7],[1237.7,-40.7],[1284.5,-48.4],[1284.8,-55.0],[1278.9,-86.5]],[[-747.0,-177.6],[-736.1,-102.8],[-713.8,-105.4],[-636.6,-166.0],[-623.2,-173.9],[-603.6,-179.8],[-592.1,-181.6],[-604.0,-270.9],[-629.7,-267.1]],[[-604.0,-270.9],[-354.7,-308.3],[-345.6,-239.0],[-373.9,-234.7],[-424.7,-206.8],[-592.1,-181.6]]],"paint":{"edge":[[[-1046.4,-0.1],[-1047.5,3.7],[-1049.6,9.1],[-1050.1,10.9],[-1050.4,12.9],[-1050.4,14.9],[-1050.0,18.9],[-1046.4,41.5],[-1046.2,45.2],[-1046.7,49.1],[-1047.7,52.9],[-1049.1,56.6],[-1050.1,58.3],[-1051.4,59.8],[-1054.3,62.6],[-1058.9,66.6],[-1063.7,70.4],[-1075.2,78.7],[-1099.8,97.0],[-1136.7,124.6],[-1138.1,125.9],[-1139.2,127.4],[-1139.7,129.2],[-1139.7,131.1],[-1136.7,153.3]],[[-1031.7,50.0],[-1031.8,46.4],[-1031.5,44.8],[-1030.9,43.2],[-1029.0,40.1],[-1023.1,31.9]],[[-1032.4,50.4],[-1030.5,54.4],[-1029.3,56.0],[-1027.8,57.3],[-1026.1,58.2],[-1024.3,58.7],[-1022.3,59.0],[-1020.4,58.9],[-1012.3,57.6],[-1000.1,56.1],[-979.9,52.7],[-977.9,52.2],[-976.0,51.4],[-974.3,50.2],[-972.8,48.8],[-971.6,47.2],[-970.6,45.4],[-969.9,43.5],[-969.6,41.5],[-969.6,39.5],[-969.9,37.6],[-970.7,35.7],[-971.8,34.1],[-979.6,25.9]],[[-1046.9,34.9],[-1005.8,28.3],[-989.9,26.0],[-979.9,24.8],[-947.9,19.7],[-934.0,17.9],[-902.6,13.0],[-883.4,10.4],[-872.0,8.4],[-866.1,7.9],[-860.0,8.1]],[[-920.7,15.8],[-923.4,29.7],[-923.5,31.8],[-923.3,33.9],[-922.8,36.0],[-922.0,38.0],[-920.8,39.8],[-919.4,41.2],[-917.6,42.2],[-915.7,42.7],[-913.8,42.8],[-911.8,42.6],[-903.9,41.2],[-862.1,35.4],[-854.3,34.1],[-852.4,33.5],[-850.5,32.6],[-848.9,31.0],[-847.7,29.1],[-847.0,27.0],[-846.9,24.9],[-847.1,23.0],[-848.2,19.2],[-849.8,15.7],[-852.2,12.5],[-853.8,11.2],[-855.5,10.3],[-859.9,8.9]],[[-841.8,-40.0],[-840.4,-28.1],[-840.0,-26.1],[-838.4,-20.3],[-838.1,-18.3],[-837.4,-8.3],[-836.2,-0.5],[-835.3,3.3],[-834.0,6.9],[-831.4,12.0],[-830.2,13.7],[-828.7,15.2],[-827.1,16.6],[-825.2,17.7],[-823.2,18.3],[-821.0,18.4],[-818.9,17.9],[-817.0,17.1],[-813.6,14.8],[-803.9,7.2],[-783.8,-9.3],[-760.3,-27.8],[-743.3,-41.6],[-729.2,-52.4],[-726.2,-55.0],[-723.6,-58.1],[-722.8,-59.8],[-722.3,-61.6],[-722.2,-63.4],[-722.3,-65.1],[-726.4,-91.4],[-727.1,-93.2],[-728.1,-94.9],[-730.6,-98.1],[-734.7,-102.8]],[[-743.5,97.3],[-751.0,95.5],[-756.6,94.0],[-760.3,92.5],[-762.0,91.6],[-765.2,89.4],[-768.2,87.1],[-772.5,83.2],[-774.8,80.2],[-777.8,75.4],[-779.6,71.9],[-780.9,68.3],[-784.5,55.2],[-785.5,49.5],[-785.9,41.9],[-785.6,38.1],[-784.6,32.4],[-783.0,26.9],[-781.3,23.3],[-776.5,14.6],[-774.2,12.0],[-770.0,8.1],[-765.6,4.5],[-755.8,-2.4],[-744.8,-11.5],[-719.3,-31.7],[-708.4,-40.7],[-693.4,-53.9],[-690.2,-56.1],[-681.5,-61.3],[-677.9,-62.8],[-674.2,-63.7],[-670.5,-64.5],[-601.0,-75.1],[-599.1,-75.6],[-593.4,-77.5],[-587.6,-78.8],[-583.7,-79.3],[-579.7,-79.3],[-571.5,-78.9],[-569.4,-78.5],[-567.4,-77.9],[-565.5,-77.1],[-563.9,-75.9],[-562.5,-74.6],[-560.1,-71.6],[-559.1,-69.9],[-558.4,-68.2],[-557.5,-64.4],[-556.8,-60.6],[-551.5,-23.7],[-551.1,-21.8],[-548.4,-14.6],[-546.7,-7.0]],[[-981.8,133.2],[-994.0,131.4],[-1000.0,130.3],[-1036.8,121.3],[-1056.2,116.9],[-1059.9,115.6],[-1061.5,114.7],[-1063.1,113.5],[-1065.8,110.6],[-1066.9,108.9],[-1067.7,107.0],[-1068.3,105.0],[-1068.7,102.9],[-1068.8,100.8],[-1068.5,98.7],[-1067.9,96.6],[-1067.0,94.7],[-1065.9,93.1],[-1064.5,91.7],[-1062.9,90.5],[-1056.0,86.2],[-1044.7,81.4],[-1040.8,80.1],[-1036.8,79.1],[-1026.6,77.0],[-1014.6,74.8],[-923.8,60.9],[-891.8,56.2],[-882.1,55.0],[-870.6,53.3],[-866.7,53.0],[-862.8,53.1],[-843.3,55.1],[-835.0,56.2],[-831.0,57.1],[-829.0,57.9],[-825.3,59.9],[-821.9,62.2],[-820.4,63.5],[-819.1,65.0],[-816.8,68.2],[-815.0,71.6],[-814.3,73.4],[-813.8,77.2],[-813.9,81.1],[-814.5,84.8],[-815.8,88.3],[-819.2,95.0],[-821.5,98.1],[-824.2,101.1],[-827.1,103.9],[-830.3,106.4],[-833.9,108.4],[-841.7,111.8]],[[-538.0,-6.7],[-498.0,-13.1],[-478.0,-15.8],[-462.0,-18.2],[-452.4,-19.2],[-448.6,-19.2],[-444.7,-18.6],[-440.9,-17.2],[-437.0,-15.6],[-433.6,-13.4],[-430.7,-10.5],[-429.5,-8.9],[-428.6,-7.1],[-427.9,-5.2],[-427.1,-1.4],[-425.6,10.0],[-425.5,13.8],[-426.0,21.3],[-426.6,25.1],[-427.2,26.9],[-430.3,34.3],[-432.2,37.8],[-434.6,40.7],[-437.2,43.5],[-440.1,46.1],[-443.5,48.4],[-447.1,50.5],[-454.6,54.3]],[[-314.7,33.2],[-310.9,32.1],[-307.3,30.7],[-302.0,28.3],[-300.3,27.4],[-297.3,24.9],[-291.8,19.0],[-289.3,15.7],[-288.3,14.0],[-286.7,10.1],[-283.9,2.1],[-283.5,0.1],[-283.1,-3.7],[-283.3,-11.3],[-283.8,-15.1],[-284.3,-17.1],[-286.4,-22.9],[-287.3,-24.7],[-289.5,-27.9],[-295.8,-35.1],[-298.5,-37.6],[-301.5,-39.9],[-304.7,-41.5],[-306.4,-42.1],[-308.2,-42.4],[-310.1,-42.4],[-314.0,-41.9],[-356.0,-35.6],[-373.9,-32.7],[-377.9,-31.9],[-379.9,-31.3],[-383.7,-29.8],[-387.2,-27.7],[-388.7,-26.5],[-391.5,-23.6],[-394.0,-20.6],[-395.0,-19.0],[-396.7,-15.4],[-398.0,-11.6],[-399.0,-5.9],[-399.3,0.0],[-399.0,4.0],[-397.7,9.7],[-396.5,13.5],[-394.8,17.4],[-391.3,22.7],[-388.8,26.1],[-385.9,29.2],[-382.6,31.6],[-377.6,34.6],[-374.0,36.3],[-370.1,37.5],[-360.1,39.8]],[[-240.9,17.1],[-247.0,12.9],[-251.6,9.4],[-254.7,6.9],[-257.8,3.9],[-259.2,2.3],[-261.5,-1.2],[-264.2,-6.5],[-265.5,-10.3],[-266.5,-16.2],[-266.7,-20.2],[-266.5,-24.1],[-265.5,-29.7],[-264.2,-33.5],[-263.4,-35.4],[-259.5,-42.8],[-257.4,-46.0],[-255.0,-48.6],[-253.6,-49.8],[-252.1,-50.7],[-250.4,-51.3],[-248.5,-51.8],[-203.3,-58.2],[-163.9,-64.5],[-155.6,-65.6],[-147.5,-65.9],[-143.6,-65.7],[-141.6,-65.4],[-139.6,-64.9],[-135.7,-63.5],[-129.9,-61.1],[-128.2,-60.0],[-125.2,-57.4],[-121.1,-53.3],[-118.5,-50.4],[-115.5,-45.4],[-113.8,-41.9],[-112.3,-38.3],[-111.8,-36.5],[-111.1,-32.6],[-110.8,-28.7],[-110.8,-26.7],[-111.3,-22.8],[-112.6,-17.0],[-113.9,-13.2],[-114.8,-11.5],[-116.9,-8.1],[-119.2,-4.8],[-121.9,-1.9],[-125.0,0.5],[-135.1,6.6]],[[-57.5,-5.4],[-65.8,-7.3],[-69.8,-8.7],[-73.5,-10.7],[-78.6,-14.6],[-81.7,-17.3],[-84.2,-20.4],[-87.9,-27.1],[-89.4,-30.7],[-90.3,-34.6],[-91.1,-40.5],[-90.8,-44.7],[-89.4,-51.1],[-88.2,-55.1],[-85.6,-60.5],[-83.7,-63.8],[-81.6,-67.1],[-79.0,-70.0],[-74.3,-73.6],[-69.4,-76.6],[-65.7,-78.0],[-59.9,-79.5],[-56.0,-80.0],[-48.2,-80.6],[-36.6,-83.0],[21.0,-91.1],[32.9,-93.2]],[[32.0,-92.4],[27.4,-125.8],[27.1,-127.4],[26.5,-128.8],[25.2,-130.0],[23.3,-130.5],[21.3,-130.4],[13.1,-129.2],[-3.3,-127.3]],[[-240.1,-92.2],[-234.2,-93.0],[-226.2,-93.5],[-216.4,-95.0],[-204.8,-97.1],[-199.0,-98.8]],[[-387.5,-136.7],[-384.7,-115.8]]],"hold":[[[-1026.3,76.7],[-1027.8,59.5]],[[-785.5,49.0],[-831.0,56.0]],[[-399.0,-9.0],[-427.5,-5.2]],[[-266.0,-28.6],[-287.3,-25.5]],[[-88.0,-54.6],[-119.0,-51.3]]],"teeth":[[[-398.4,-156.2],[-404.7,-154.9],[-406.7,-154.3],[-408.5,-153.4],[-410.2,-152.2],[-411.5,-150.8],[-412.6,-149.2],[-413.4,-147.5],[-413.9,-145.7],[-414.0,-143.8],[-413.7,-141.9],[-413.0,-140.0],[-411.9,-138.2],[-410.5,-136.8],[-408.8,-135.7],[-407.0,-134.9],[-405.0,-134.4],[-403.0,-134.3],[-401.1,-134.5],[-387.8,-136.6],[-384.2,-137.4],[-382.4,-138.2],[-380.9,-139.4],[-379.6,-140.8],[-378.7,-142.3],[-378.1,-143.9],[-377.6,-147.4]],[[-381.0,-108.1],[-383.5,-111.3],[-384.8,-112.6],[-386.6,-113.8],[-388.6,-114.6],[-390.7,-115.0],[-392.8,-115.1],[-395.0,-115.0],[-399.0,-114.4],[-402.9,-113.3],[-406.5,-111.7],[-409.7,-109.3],[-411.1,-107.9],[-413.2,-104.7],[-414.7,-101.1],[-415.3,-99.3],[-415.8,-95.5],[-415.9,-91.8],[-415.5,-88.0],[-413.8,-80.2],[-412.2,-76.6],[-410.1,-73.1],[-407.7,-69.9],[-404.8,-67.2],[-401.7,-64.8],[-398.2,-62.8],[-394.2,-61.3],[-390.1,-60.3],[-385.9,-59.9],[-383.8,-60.0],[-381.8,-60.5],[-380.1,-61.4],[-378.6,-62.5],[-377.4,-63.7],[-376.5,-65.1],[-375.9,-66.7],[-375.7,-68.3],[-375.8,-69.9],[-376.4,-72.1]]],"red":[[[-381.7,-147.0],[-231.7,-170.3]],[[-384.0,-105.8],[-213.0,-133.0]],[[-376.7,-72.0],[-240.0,-90.8]],[[-345.0,-210.0],[-333.3,-200.0],[-323.3,-193.7],[-315.0,-192.8],[-238.3,-204.2]],[[-200.0,-175.0],[-196.7,-160.0],[-195.8,-150.0],[-199.0,-140.8]],[[-726.7,-104.0],[-710.0,-110.0],[-693.3,-120.8],[-666.7,-142.5],[-643.3,-163.3],[-616.7,-177.5],[-590.0,-183.3],[-560.0,-187.5],[-493.0,-196.3],[-451.7,-201.2],[-426.7,-205.8],[-405.0,-216.3],[-373.3,-232.5]],[[-62.5,-88.0],[-67.0,-120.0]]],"dash":[[[-236.7,-203.3],[-203.3,-180.0]]],"white":[[[-380.6,-289.5],[-372.4,-236.1],[-371.3,-232.3],[-369.6,-228.9],[-368.5,-227.3],[-367.1,-225.8],[-363.9,-223.2],[-329.6,-197.9],[-326.1,-195.7],[-322.4,-193.8],[-320.4,-193.2],[-316.0,-192.5]],[[-377.8,-289.5],[-377.0,-285.6],[-375.8,-277.9],[-374.9,-274.1],[-374.3,-272.2],[-371.8,-266.8],[-371.2,-264.9],[-367.3,-238.7],[-366.3,-234.7],[-365.4,-232.8],[-364.2,-231.0],[-362.8,-229.3],[-359.7,-226.6],[-323.5,-200.4],[-322.0,-199.5],[-320.3,-198.8],[-316.7,-198.2],[-314.9,-198.2],[-311.2,-198.5],[-300.1,-200.2],[-298.1,-200.2],[-291.9,-199.7],[-289.9,-199.8],[-271.9,-202.2],[-239.9,-207.1]],[[-384.2,-105.3],[-338.5,-112.4],[-320.6,-115.0],[-261.0,-124.0],[-245.1,-126.6]],[[-384.0,-100.2],[-323.9,-109.2],[-251.9,-120.2],[-240.0,-122.2]],[[-542.6,-258.5],[-537.0,-255.7],[-529.6,-253.0],[-527.4,-251.9]],[[-521.8,-278.0],[-521.8,-275.7],[-522.3,-270.3],[-522.3,-268.4],[-520.8,-257.0],[-520.5,-253.0]],[[-473.3,-282.4],[-475.1,-278.2],[-475.4,-276.0],[-475.1,-273.8],[-473.9,-271.8],[-472.2,-270.4],[-470.4,-269.3],[-466.7,-267.6],[-462.9,-266.2],[-457.4,-264.7],[-455.1,-263.8]],[[-404.2,-289.9],[-403.8,-285.9],[-403.3,-284.1],[-402.2,-282.3],[-400.7,-281.0],[-390.5,-275.4]]],"seam":[[[-659.9,-231.5],[-618.5,-237.9],[-602.7,-240.0],[-596.8,-241.3],[-591.1,-243.3],[-589.1,-243.6],[-583.0,-243.5],[-579.1,-243.9],[-539.6,-249.8],[-527.7,-251.3],[-507.9,-254.7],[-488.0,-257.5],[-464.2,-261.3],[-454.2,-262.6],[-444.3,-264.4],[-418.4,-268.2],[-323.7,-282.5],[-317.8,-283.6],[-308.1,-286.0],[-263.0,-293.0]],[[-659.9,-205.3],[-608.6,-213.2],[-594.8,-215.1],[-573.1,-218.4],[-563.3,-220.2],[-557.3,-220.7],[-547.5,-222.4],[-521.8,-226.2],[-484.5,-232.1],[-464.8,-234.8],[-372.5,-249.1],[-323.0,-256.5],[-317.1,-257.5],[-309.4,-260.3],[-303.6,-261.7],[-291.7,-263.5],[-283.7,-264.3],[-277.8,-265.3],[-271.8,-266.0],[-265.9,-267.1],[-256.0,-268.3]],[[-590.0,-184.0],[-463.0,-176.2],[-461.0,-176.3],[-457.2,-177.2],[-431.6,-186.8]],[[-495.0,-220.9],[-433.2,-202.7]],[[-520.6,-200.0],[-517.1,-176.3],[-505.5,-101.6]],[[-411.4,-246.7],[-411.4,-244.4],[-412.4,-238.8],[-412.5,-236.9],[-412.2,-233.0],[-410.5,-221.5],[-409.9,-215.7]],[[-397.6,-186.3],[-318.1,-198.5],[-300.2,-200.9]],[[-634.9,-190.4],[-623.8,-192.5],[-622.1,-192.7],[-620.6,-192.3],[-619.4,-191.2],[-618.7,-189.5],[-618.2,-187.6],[-617.8,-185.7],[-617.8,-183.9],[-618.4,-182.3],[-619.7,-181.3],[-621.5,-180.8],[-627.3,-180.0],[-629.2,-179.8],[-631.0,-179.9],[-632.5,-180.5],[-633.4,-181.8],[-633.8,-183.4],[-634.8,-190.8]],[[-501.6,-204.2],[-478.9,-197.8],[-477.2,-197.0],[-476.0,-195.9],[-475.5,-194.3],[-475.4,-192.4],[-476.2,-184.4],[-476.4,-182.7],[-477.0,-181.3],[-478.2,-180.4],[-479.9,-179.9],[-483.9,-179.8],[-499.9,-180.6],[-501.6,-180.9],[-503.1,-181.6],[-503.9,-183.0],[-504.0,-184.8],[-501.9,-204.0]],[[-687.3,-177.9],[-671.1,-157.5],[-666.3,-151.1],[-661.9,-144.4],[-657.2,-137.9]],[[-712.9,-133.4],[-700.0,-117.8],[-692.5,-108.2],[-687.3,-102.0]],[[-511.3,-141.3],[-507.0,-137.3],[-503.1,-133.0],[-502.0,-131.4],[-500.3,-127.9],[-498.3,-122.2],[-497.4,-118.3],[-497.2,-114.5],[-497.3,-108.7],[-497.7,-104.9],[-498.7,-101.2],[-501.3,-95.7],[-504.3,-90.3],[-505.5,-88.7],[-508.4,-86.0],[-514.9,-81.2]],[[-498.3,-101.8],[-495.3,-83.4]],[[-547.7,-114.9],[-545.2,-95.2],[-543.2,-83.5],[-540.0,-60.0]],[[-543.4,-87.3],[-486.3,-59.1]]],"plate":[[-551.0,-173.0,"A1"],[-478.5,-183.0,"A2"],[-433.7,-171.7,"A3"],[-404.5,-184.2,"A4"],[-623.0,-157.5,"B1"],[-652.5,-134.7,"B2"],[-683.0,-96.7,"B3"],[-548.3,-113.8,"B4"],[-500.8,-120.0,"B5"]],"pit":[[-628.5,-166.3],[-643.3,-164.0],[-608.3,-169.3],[-627.5,-150.5],[-624.6,-126.3],[-621.7,-107.8],[-620.0,-91.2],[-659.2,-98.0],[-504.7,-97.5],[-528.7,-97.8],[-533.3,-171.3],[-532.5,-201.5],[-500.0,-175.8],[-473.3,-158.7]],"ring":[[-503.7,-246.7,1.0],[-471.7,-251.2,1.0],[-432.5,-257.5,1.0],[-400.3,-262.0,1.0],[-616.3,-224.7,1.0]]},"runway":[[-1133.0,178.7],[1141.6,-160.9]]}`),sfg:{lanes:[[[6361.2,-6605.8],[6365.8,-6610.7],[6372,-6620.5]],[[6508.6,-6560.3],[6506.5,-6567.7],[6506.7,-6579.3]],[[6506.7,-6579.3],[6504.1,-6574],[6500,-6569.2],[6495.1,-6564.9]],[[6372,-6620.5],[6371.4,-6609.2],[6372.6,-6602.3]],[[6511.5,-6595.2],[6506.7,-6579.3]],[[6372,-6620.5],[6384.7,-6660.6],[6387,-6676.4],[6391.9,-6694.7]],[[6387,-6676.4],[6387.6,-6673.9],[6391.9,-6671.4],[6505.6,-6636.4],[6512.7,-6633.1],[6518.4,-6626.1],[6519,-6620.8],[6511.5,-6595.2]],[[6483.4,-6643.2],[6490.2,-6644],[6494.4,-6648.8],[6504.9,-6684],[6505.1,-6688.4],[6500.7,-6693.8],[6479,-6700.9],[6472.3,-6700.5],[6468,-6696.3],[6457.6,-6663.4],[6457.6,-6659],[6459.4,-6654.7],[6464.5,-6649]],[[6457.6,-6663.4],[6452.8,-6658.2],[6448,-6656.3],[6442.8,-6655.7]],[[6494.4,-6648.8],[6494.6,-6644.4],[6499.3,-6638.3]],[[6461.9,-6677.2],[6468.2,-6680.9],[6493.2,-6674.7],[6497.4,-6671.9],[6499.5,-6665.5]],[[6412.7,-6665],[6420.3,-6667.1],[6425.4,-6672.3],[6431.8,-6692.5]],[[6426.7,-6675.5],[6426.6,-6667.7],[6429.2,-6662.9],[6433.3,-6658.6]],[[6519,-6620.8],[6525.3,-6643.7],[6528.6,-6645.5],[6536.3,-6644.4],[6539.8,-6645.8],[6543,-6652.9],[6542,-6655.6],[6537.9,-6659.1],[6511.2,-6667.5],[6506.1,-6667.9],[6499.5,-6665.5]],[[6543,-6652.9],[6544.5,-6656.3],[6551.1,-6659.1],[6555.7,-6658.8],[6573.9,-6653.8],[6578.3,-6650.1],[6579.9,-6646.3],[6578.9,-6638.9],[6577.2,-6636.7],[6573.3,-6634.5],[6568.3,-6634.2],[6533.9,-6644.7]],[[6578.9,-6638.9],[6578.5,-6634.8],[6581.4,-6630.3],[6618,-6620.1]],[[6580,-6642.9],[6582.5,-6644.9],[6586.3,-6644.9],[6603.8,-6639.7],[6607.1,-6636.5],[6608,-6633.2]],[[6580,-6642.9],[6587.4,-6670.2],[6589,-6672.7],[6595.8,-6672.5],[6612.6,-6667.7],[6615,-6664],[6614.9,-6660.5],[6606.6,-6628],[6605.1,-6625.7],[6600.7,-6624.8]],[[6614.9,-6660.5],[6615.6,-6663.1],[6618.1,-6665.4],[6622.2,-6665.4],[6628.4,-6663.6]],[[6611.3,-6668.4],[6622.2,-6665.4]],[[6606.6,-6628],[6606.8,-6625.1],[6609.9,-6622.4]],[[6608,-6633.2],[6609.3,-6635.4],[6612.3,-6637],[6621.6,-6634.9]],[[6583.8,-6656.8],[6585.2,-6658.4],[6588.8,-6659.2],[6607.6,-6654.5],[6610.6,-6652.3],[6612,-6649]],[[6612,-6649],[6615.1,-6651.2],[6617.6,-6651.3],[6625,-6649.1]],[[6543.5,-6655],[6549,-6673.3],[6548.3,-6677.1],[6545.9,-6679.7],[6542.5,-6681.6],[6514.8,-6689.4],[6509.4,-6688.1],[6504.9,-6684]],[[6549,-6673.3],[6552,-6677.5],[6558.3,-6679.9],[6570.3,-6677.2],[6574.6,-6677.6],[6578.8,-6680.4],[6581.9,-6687.7],[6585.8,-6690.1],[6626.6,-6698.3],[6631,-6700.8],[6632.7,-6703],[6642.2,-6737.5],[6641,-6743.7],[6636.6,-6747.4],[6609.2,-6755.7],[6602.9,-6755.3],[6599.5,-6753.1],[6598.5,-6751.2],[6580.8,-6685.7]],[[6593.2,-6731.6],[6595.2,-6734.4],[6600,-6736.6],[6616.7,-6738.2]],[[6589,-6716.2],[6590.7,-6718.8],[6596.2,-6721.7],[6636.3,-6729.1],[6640.9,-6732.7]],[[6584.8,-6700.3],[6589.2,-6705.3],[6630.4,-6713.1],[6634.4,-6715.2],[6637,-6718.4]],[[6632.7,-6703],[6627.8,-6685.4],[6623.4,-6682.8],[6611.9,-6680.6]],[[6561.8,-6703.9],[6578.2,-6698.7],[6581.2,-6694.5],[6581.8,-6689.4]],[[6565.8,-6718.5],[6582.3,-6712.8],[6585.1,-6708.6],[6585.8,-6704.1]],[[6570,-6733.1],[6585.6,-6727.8],[6588.8,-6724.1],[6589.8,-6719.1]],[[6574,-6747.4],[6590.4,-6741.8],[6592.6,-6738.9],[6593.6,-6733.2]],[[6577.9,-6762.1],[6594.1,-6756.6],[6597.2,-6752],[6597.7,-6748.3]],[[6570.3,-6677.2],[6579.6,-6674.6],[6583.1,-6672.1],[6585.1,-6668.5],[6585.7,-6663.8]],[[6384.7,-6660.6],[6386.9,-6664],[6391,-6666.7],[6404.3,-6671.1],[6412.2,-6675.5],[6415.7,-6679.1],[6425,-6707.5]],[[6417.5,-6683.1],[6416,-6677.9],[6416.3,-6670.7],[6418.7,-6666.4],[6423.8,-6661.5]]],stands:{},bridges:[],aprons:[[[6394.1,-6653.6],[6390,-6649.5],[6382.4,-6633],[6369.4,-6637.7],[6386.3,-6693],[6365.9,-6699.1],[6344,-6748.6],[6345,-6753.6],[6370.2,-6749.8],[6390.6,-6732.9],[6394.7,-6735.6],[6398.7,-6735.2],[6401.2,-6741.4],[6429.6,-6733.4],[6429.2,-6732.2],[6431.3,-6731.6],[6430.3,-6727.1],[6494.8,-6709.1],[6496.3,-6715],[6521.3,-6708.5],[6520,-6704.1],[6555,-6692.9],[6574,-6766.1],[6647.3,-6746.5],[6632.5,-6681.5],[6634,-6671.5],[6618.7,-6608.1],[6528.1,-6632.4],[6516.9,-6591.8],[6502.9,-6596.3],[6506.1,-6609],[6506,-6614],[6504.3,-6618.7],[6498.4,-6627],[6488.5,-6633.6],[6416.4,-6657.1],[6405.3,-6657.6],[6399.4,-6656.4]]],paint:{white:[[[6386.9,-6736.5],[6389.2,-6733],[6391.8,-6729.9],[6395,-6727.3],[6398.4,-6725.7],[6403.9,-6724.5],[6423.3,-6721.6],[6436.6,-6718.5],[6453.4,-6713.6],[6474.7,-6707],[6501.9,-6699],[6574.6,-6676.3]],[[6403.2,-6740],[6403.2,-6737.5],[6403.5,-6735.7],[6404.2,-6733.8],[6405.4,-6732],[6407.1,-6730.6],[6409,-6729.6],[6412.8,-6728.6],[6426.2,-6726.3],[6432.2,-6726.1],[6434.2,-6726],[6436.2,-6725.5],[6451.7,-6720.8],[6471.4,-6715.5],[6485.1,-6711.4],[6495,-6709]],[[6530.1,-6699],[6558.3,-6691.2],[6586.9,-6683.8],[6629.9,-6671.6]],[[6399.4,-6724.6],[6398.3,-6716.9],[6398.3,-6714.9],[6398.8,-6711],[6403.7,-6691.1],[6404.3,-6689.2],[6405.3,-6687.7],[6406.7,-6686.5],[6410.4,-6685.1],[6446.8,-6674.1],[6479,-6663.9],[6531.6,-6647.9],[6550,-6642.1]],[[6397.8,-6715.2],[6377.8,-6694.8]],[[6562,-6668.3],[6561.7,-6656.4],[6561.4,-6652.5],[6560.4,-6648.5],[6556.5,-6636.6],[6556.2,-6634.8],[6556.5,-6633.1],[6557.6,-6631.8],[6559.2,-6630.9],[6561.1,-6630.3],[6569,-6627.9],[6588.5,-6621.7],[6590.4,-6621.3],[6592.2,-6621.5],[6593.9,-6622.5],[6595.3,-6624],[6596.3,-6625.9],[6597.8,-6629.7],[6598.8,-6635.3],[6598.9,-6639.1],[6598.2,-6642.8],[6596.3,-6648.3],[6594.3,-6651.7],[6586.5,-6660.5],[6575.7,-6674.7],[6573.6,-6678.4],[6571.9,-6682.4],[6570.7,-6686.4],[6570.1,-6690.3],[6570.1,-6696.3],[6570.3,-6698.3],[6571.2,-6702.3],[6585,-6751.7]],[[6624.3,-6733.9],[6618.5,-6735.8],[6607,-6739.1],[6605.2,-6739.2],[6603.6,-6738.7],[6602.6,-6737.5],[6601.9,-6735.9],[6600.2,-6730],[6596.7,-6716.3],[6592.2,-6700.9],[6591.4,-6696.8],[6591.1,-6694.7],[6591.2,-6692.6],[6591.5,-6690.6],[6592.1,-6688.7],[6594.7,-6683.4],[6596.9,-6680.1],[6601.8,-6674],[6603.1,-6672.6],[6606.3,-6670],[6607.9,-6668.9],[6609.6,-6668.1],[6611.3,-6668],[6612.7,-6669],[6613.5,-6670.6],[6614,-6672.5],[6619.5,-6702.2],[6621.9,-6714.1],[6624.8,-6730]],[[6435.1,-6718.3],[6430.2,-6705.7],[6428.5,-6702.4],[6425.9,-6699.4]],[[6437,-6718],[6432.1,-6704.8],[6431.2,-6703.2],[6430,-6701.9],[6426.6,-6699.7]],[[6484.2,-6703.6],[6481.8,-6695.8],[6480.1,-6692],[6477.8,-6689],[6476.6,-6687.9],[6473.7,-6686]],[[6484.2,-6704.7],[6481.3,-6693],[6480.1,-6689.4],[6479.2,-6687.9],[6478,-6686.6],[6474.7,-6684.4]],[[6533.4,-6688.5],[6529.7,-6675.3]],[[6533.4,-6689],[6529.6,-6675]],[[6564.6,-6679.3],[6566.8,-6673.7],[6572.7,-6660.9]],[[6566.3,-6679.2],[6575,-6660.8]]],lane:[[[6412.6,-6718.4],[6422.9,-6698.5]],[[6434.6,-6679.3],[6437.4,-6671.6],[6442,-6662.5]],[[6412.7,-6718.2],[6401.7,-6682.3],[6400.3,-6678.4],[6397.9,-6672.6]],[[6455.2,-6712.8],[6442.6,-6697.9],[6440.2,-6694.8],[6438.5,-6691.1],[6434,-6677.5],[6431.9,-6671.8],[6431.1,-6670],[6430.1,-6668.4],[6428.8,-6666.9],[6426,-6664.6],[6422.9,-6662.4]],[[6454.9,-6712.9],[6459.7,-6706.6],[6460.7,-6705],[6464.8,-6696.4],[6470.8,-6685.9]],[[6482.6,-6662.6],[6491,-6647.5]],[[6461.5,-6702.6],[6458.9,-6695.1],[6447.5,-6657.5]],[[6503.3,-6698],[6490.6,-6681.8],[6488.3,-6678.3],[6486.8,-6674.6],[6482.5,-6661.3],[6480.9,-6657.4],[6479,-6653.7],[6477.8,-6652.1],[6476.5,-6650.7],[6475.1,-6649.7],[6471.9,-6647.7]],[[6503.5,-6698.2],[6507,-6693.9],[6509.1,-6690.9],[6515.2,-6679.2],[6520.7,-6669.1]],[[6532.4,-6647.4],[6535.8,-6640.4]],[[6510.7,-6687.5],[6504.4,-6668.2],[6496.8,-6642.6]],[[6552.9,-6682.7],[6546.4,-6674.5],[6541,-6668.2],[6538.6,-6664.8],[6536.8,-6660.9],[6535.2,-6656.9],[6530.9,-6643.9],[6529.2,-6640.2],[6524.9,-6633.4]],[[6552.5,-6683],[6556.4,-6678.7],[6558.8,-6675.6],[6571,-6651.8]],[[6579.9,-6634.9],[6585.3,-6624.9]],[[6560,-6672.5],[6555.8,-6659.4],[6546.1,-6627.5]],[[6383.3,-6670.4],[6388.9,-6668.8],[6390.8,-6668.5],[6396.7,-6667.9],[6398.6,-6667.4],[6400.4,-6666.7],[6405.8,-6663.7],[6409.5,-6662.3],[6436.3,-6654.1],[6438.3,-6653.6],[6444.4,-6653],[6446.3,-6652.4],[6451.7,-6649.6],[6455.5,-6648.2],[6496.2,-6635.4],[6527.6,-6626.1],[6542.8,-6621.2],[6593,-6605.8],[6594.8,-6605.3],[6596.7,-6605.2],[6598.6,-6605.3],[6600.5,-6605.8],[6602.3,-6606.6],[6604,-6607.9],[6605.3,-6609.4],[6606.4,-6611.3],[6607.9,-6615.2],[6612.4,-6630.4],[6620.7,-6656.8],[6622.3,-6662.5],[6625.1,-6675.8],[6629.6,-6699.9]],[[6387.3,-6706.7],[6389.3,-6697.1],[6390.6,-6689.2],[6390.8,-6687.1],[6390.7,-6685],[6390.3,-6682.9],[6385.9,-6671],[6383.1,-6661],[6382.6,-6659],[6381.7,-6653],[6381.2,-6651.1],[6379.8,-6647.5],[6376.8,-6642.4],[6376,-6640.6],[6368.3,-6617.6],[6366.5,-6614],[6363.1,-6609],[6360.6,-6606],[6359.2,-6604.7],[6354.3,-6601.2],[6350.9,-6599.2],[6347.4,-6597.8],[6340,-6595.6]],[[6368.2,-6616.7],[6368.2,-6610.1],[6368.5,-6605.9],[6370.2,-6598.2],[6371.5,-6594.6],[6372.4,-6592.8],[6374.5,-6589.5],[6376.9,-6586.2],[6378.2,-6584.7],[6381.4,-6582],[6386.7,-6578.3]],[[6505.6,-6585.1],[6507.5,-6592.3],[6508.7,-6596],[6510.1,-6599.7],[6513.1,-6605.1],[6514.3,-6609],[6514.7,-6611.1],[6514.7,-6613.3],[6514.5,-6615.5],[6513.9,-6619.7],[6513.4,-6621.6],[6511.9,-6625],[6507.6,-6630.9]],[[6514.1,-6616],[6516.8,-6626],[6517.6,-6630],[6517.7,-6633.9],[6517.6,-6641.7]]],hold:[[[6381,-6631.7],[6366.4,-6636.7]],[[6515.4,-6591.7],[6500.4,-6595.4]]],ring:[[6370.7,-6703.5,6.8]]},runway:[[5979.2,-6704.7],[7127.6,-6352.6]]}},Js=`
  float hash21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  // A runway digit from straight strokes, p in metres from its middle, h half height, w half width: distance to the nearest stroke.
  float bar(vec2 p, vec2 a, vec2 b){ vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
  float digit(float n, vec2 p, float h, float w){
    if (n < .5) { vec2 q = abs(p) - vec2(w, h) + 2.2; return abs(length(max(q, 0.)) + min(max(q.x, q.y), 0.) - 2.2); }
    if (n < 1.5) return min(bar(p, vec2(0., -h), vec2(0., h)), bar(p, vec2(0., h), vec2(-w * .8, h - w)));
    float top = bar(p, vec2(-w, h), vec2(w, h)), low = bar(p, vec2(-w, -h), vec2(w, -h)), mid = bar(p, vec2(-w, 0.), vec2(w, 0.)), ru = bar(p, vec2(w, 0.), vec2(w, h));
    if (n < 2.5) return min(min(top, low), min(ru, bar(p, vec2(w, 0.), vec2(-w, -h))));
    float d = min(min(top, low), min(mid, min(ru, bar(p, vec2(w, -h), vec2(w, 0.)))));
    return n < 3.5 ? d : min(d, bar(p, vec2(-w, -h), vec2(-w, h)));
  }

  vec3 runwayAt(float m, float along, float len, float wide, float depth, float grain){
      float big = step(40., wide), first = step(along, len * .5);
      float d = mix(mix(160., 0., big), mix(60., 94.5, big), first), t = mix(len - along, along, first) - d, x = abs(m);
      vec2 w = fwidth(vec2(x, t)) * .7 + .02;
      #define BAND(v, a, b, e) (smoothstep(a - e, a + e, v) * (1. - smoothstep(b - e, b + e, v)))
      float paint = BAND(x, wide * .5 - 1.3, wide * .5 - .3, w.x);
      float s = along - mix(60., 94.5, big), dash = mod(s - 90., 50.);
      paint = max(paint, (1. - smoothstep(.6 - w.x, .6 + w.x, x)) * BAND(dash, 0., 30., w.y) * step(90., s) * step(90., t));
      float key = mod(x - 2.2, 3.3);
      paint = max(paint, BAND(t, 6., 36., w.y) * BAND(key, 0., 1.9, w.x) * step(2.2, x) * step(x, 2.2 + mix(13.2, 19.8, big)));
      paint = max(paint, BAND(t, mix(250., 300., big), mix(295., 345., big), w.y) * BAND(x, mix(6., 9., big), mix(10., 16., big), w.x));
      if (t < 625.) {
      float bar = mod(x - 9., 3.2), many = t < 180. ? 3. : t < 480. ? 2. : 1.;
      paint = max(paint, big * max(max(BAND(t, 150., 172., w.y), BAND(t, 450., 472., w.y)), BAND(t, 600., 622., w.y)) * BAND(bar, 0., 1.8, w.x) * step(9., x) * step(x, 9. + many * 3.2));
      }
      if (d > 0.) paint = max(paint, BAND(t, -2.4, 0., w.y) * step(x, wide * .5 - 1.));
      // Before a displaced threshold, arrows that point at it.
      float tip = mod(-t - 14., 57.), arrow = max(BAND(tip, 6., 26., w.y) * (1. - smoothstep(.35, .35 + w.x, x)), BAND(tip, 0., 8., w.y) * BAND(x, tip * .24 - .5, tip * .24 + .4, w.x));
      paint = max(paint, arrow * step(t, -14.) * step(20., t + d));
      // 10 and 28 at Juliana, 12 and 30 at Grand Case, read from the end they belong to.
      vec2 pair = big > .5 ? (first > .5 ? vec2(1., 0.) : vec2(2., 8.)) : (first > .5 ? vec2(1., 2.) : vec2(3., 0.));
      float tallN = mix(6., 9., big), wideN = mix(1.7, 2.3, big), gap = mix(3.4, 4.8, big), side = first > .5 ? m : -m, stroke = mix(.85, 1.2, big);
      vec2 at = vec2(side, t - 48. - tallN);
      if (abs(at.y) < tallN + 2. && x < 14.) {  // every pixel of the runway asked for the digits, which stand on twenty metres of it
        float n = digit(side < 0. ? pair.x : pair.y, at - vec2(side < 0. ? -gap : gap, 0.), tallN - stroke, wideN);
        paint = max(paint, 1. - smoothstep(stroke - w.x, stroke + w.x, n));
      }
      // Tarmac is laid in lanes and in days: no two strips the same grey, a seam between them, and tar poured into the cracks.
      float close = 1. - smoothstep(20., 140., depth), lane = floor(m / 3.75), day = floor((along + 40. * hash21(vec2(lane, 3.))) / 180.);
      vec3 tar = mix(vec3(.15, .149, .147), vec3(.216, .213, .207), big) * (.88 + .26 * hash21(vec2(lane, day))) * (1. + (grain - .5) * mix(.1, .5, close));
      if (depth < 420.) {
      float seam = abs(fract(m / 3.75) - .5) * 3.75, wander = m * .9 + 1.7 * sin(m * .31 + along * .02), cut = abs(fract((along + wander) / 47.) - .5) * 47.;
      // The tar in a seam is worn: it comes and goes along the lane.
      float worn = .12 + .5 * smoothstep(.25, .8, hash21(vec2(floor(m / 3.75 + .5), floor(along / 23.))) * .6 + .4 * sin(along * .11 + floor(m / 3.75 + .5) * 2.4) * .5 + .2);
      tar *= 1. - .45 * max(worn * (1. - smoothstep(.02, .05 + w.x, 1.875 - seam)), .5 * (1. - smoothstep(.03, .09 + w.y, cut)) * step(.45, hash21(vec2(floor((along + wander) / 47.), 7.)))) * (1. - smoothstep(120., 420., depth));
      }
      // Rubber where the wheels touch: a dark haze over the touchdown zone, and in it the single marks, each from its own landing.
      float gear = mix(2.4, 3.8, big), zone = smoothstep(130., 260., t) * (1. - smoothstep(460., 800., t)), track = exp(-(x - gear) * (x - gear) / 3.2);
      float skid = 0.;
      if (t > 148. && t < 720. && w.x < .5) for (float i = 0.; i < 2.; i++) {
        float cell = floor(m / .42 + i * .5), h = hash21(vec2(cell, 11. + i + first * 5.)), from = 150. + 420. * h, run = 18. + 70. * fract(h * 57.);
        float off = (fract(m / .42 + i * .5) - .5) * .42 - .05 * sin(t * .02 + h * 40.);
        skid = max(skid, (1. - smoothstep(.09, .13 + w.x, abs(off))) * smoothstep(from, from + 1.5, t) * (1. - smoothstep(from + run * .4, from + run, t)) * step(fract(h * 91.), .25 + .75 * track));
      }
      float rubber = max(zone * track * (.62 + .2 * sin(along * .13 + m)), .8 * skid * (1. - smoothstep(.12, .5, w.x)));
      // Paint wears off the high stones first.
      paint *= mix(1., smoothstep(.12, .42, grain + .25 * hash21(floor(vec2(m, along) * 1.3))), .55 * close);
      return mix(tar, vec3(.74, .735, .7) * (.86 + .14 * grain), paint) * (1. - .66 * rubber);
  }`,Ys=[[3869.9,-79.7],[3926,-71.9],[3967.3,-66.4],[4047.8,-55.3],[4151.5,-43.1],[4211.9,-36.5],[4265.9,-31],[4376,-18.8],[4434.3,-11.1],[4444.8,-10],[4507.3,-3.3],[4562.4,3.3],[4605.8,8.9]],Xs=[[3863.5,-70.8],[3869.9,-62],[3909.1,-7.7],[3923.9,14.4]],Zs=[[3951.5,48.7],[4738.2,73]],Qs=[[3842.4,-116.2],[3951.5,-45.4]],$s=[3948.3,69.7],ec=[[3860,-78,20],[3839,-121,9],[3936.6,48.7,9],[3954,63,8],[4667,3,13],[4624,31,13],[4603,12,9]],tc=[3945,5,32],nc=(e,t)=>[...ec,tc].some(([n,r,i])=>Math.hypot(e-n,t-r)<i),rc=[[3969,24],[3974,8],[3977,-12],[3981,-32],[3988,-54],[3997,-78]],ic=e=>[4262+205*e,-14+13*Math.sin(e*9.4)],ac=(e,t,n,r)=>n.some((i,a)=>{if(!a)return!1;let o=n[a-1],s=i[0]-o[0],c=i[1]-o[1],l=Math.min(1,Math.max(0,((e-o[0])*s+(t-o[1])*c)/(s*s+c*c)));return Math.hypot(e-o[0]-s*l,t-o[1]-c*l)<r}),oc=Array.from({length:21},(e,t)=>ic(t/20)),sc=(e,t)=>e>3830&&e<4760&&t>-140&&t<110&&(ac(e,t,Ys,7)||ac(e,t,Xs,7)||ac(e,t,oc,7)||Math.hypot(e-3931,t-64)<6||ac(e,t,[[3932,48],[3972,49]],12)||ac(e,t,rc,6)||ac(e,t,[Zs[1],[4715,72]],14)||ec.some(([n,r,i])=>Math.hypot(e-n,t-r)<i+3)),cc=`#bd9a68`,lc=`#a98a62`,uc=`#8d979c`,dc=`#2c3439`,fc=`#c22a26`,pc=`#2f7d4a`,mc=`#b9b4a8`;function hc({quad:e,tri:t,box:n,axis:r,slab:i,hall:a,windows:o,mark:s,height:c,finish:l}){function u(t,n,r,i,a=i){let o=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],s=Math.hypot(o[0],o[2]),c=Math.hypot(s,o[1])||1,l=s>.01?[-o[2]/s,0,o[0]/s]:[1,0,0],u=[(o[1]*l[2]-o[2]*l[1])/c,(o[2]*l[0]-o[0]*l[2])/c,(o[0]*l[1]-o[1]*l[0])/c],d=(e,t,n)=>[0,1,2].map(r=>e[r]+l[r]*t*i/2+u[r]*n*a/2),f=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){let[a,o]=f[i],[s,c]=f[(i+1)%4];e(t,d(n,a,o),d(r,a,o),d(r,s,c),d(n,s,c))}e(t,d(n,-1,-1),d(n,1,-1),d(n,1,1),d(n,-1,1)),e(t,d(r,-1,1),d(r,1,1),d(r,1,-1),d(r,-1,-1))}function d(e,t,n,r,i=10){let a=r=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r-4*n*r*(1-r),e[2]+(t[2]-e[2])*r];for(let e=0;e<i;e++)u(dc,a(e/i),a((e+1)/i),r);return a}function f(e,t,n){let r=Math.max(1,Math.round(Math.hypot(t[0]-e[0],t[1]-e[1])/2.2)),i=(r,i)=>[e[0]+(t[0]-e[0])*r,n+i,e[1]+(t[1]-e[1])*r];for(let e of[.5,1.1])u(cc,i(0,e),i(1,e),.12);for(let e=0;e<=r;e++)u(cc,i(e/r,0),i(e/r,1.16),.14)}function p(e,t,n=[]){i(lc,e,t-.35,t),e.forEach((r,i)=>{let a=e[(i+1)%e.length];n.includes(i)||f(r,a,t);for(let[e,n]of[r,[(r[0]+a[0])/2,(r[1]+a[1])/2]]){let r=c(e,n);r<t-.5&&u(uc,[e,r-1.5,n],[e,t-.3,n],.32)}})}let m=(e,t)=>Math.max(...e.map(e=>c(...e)))+t,h=(e,t,n,r)=>[e(t,-r),e(n,-r),e(n,r),e(t,r)];function g(e,t,a){let o=r(e,t).at,c=m(h(o,-5,6,4),.3);i(mc,h(o,-5.5,7,4.2),c-3,c);for(let e of[-1.5,3])n(o,uc,e,0,.8,.8,c,c+4.2);n(o,a,.5,0,9,2.6,c+4.4,c+5.9,`#dfe3e2`);for(let e=0;e<12;e++){let t=e/12*2*Math.PI,n=(e+1)/12*2*Math.PI,r=e=>{let[t,n]=o(-2.4+2.5*Math.cos(e),2.5*Math.sin(e));return[t,c+3.9,n]};if(u(dc,r(t),r(n),.3),e%3==0){let[e,n]=o(-2.4,0);u(uc,[e,c+3.9,n],r(t),.16)}}return s(o(0,0),6,c+6),c+3.9}function _(e,t){let r=e.length-1,i=e.map((t,n)=>{let i=e[Math.max(0,n-1)],a=e[Math.min(r,n+1)],o=Math.hypot(a[0]-i[0],a[1]-i[1]);return[-(a[1]-i[1])/o,(a[0]-i[0])/o]}),a=e.map((e,n)=>n===0?t[0]:n===r?t[1]:c(...e)+9.5);for(let t=1;t<r;t++){let[n,r]=e[t],[o,l]=i[t],d=a[t];u(uc,[n,c(n,r)-2,r],[n,d+.5,r],.75),u(uc,[n-o*2.9,d+.55,r-l*2.9],[n+o*2.9,d+.55,r+l*2.9],.34);for(let e of[-1,1])u(dc,[n+e*o*2.5-l*1.3,d+.2,r+e*l*2.5+o*1.3],[n+e*o*2.5+l*1.3,d+.2,r+e*l*2.5-o*1.3],.3);s([n,r],3,d+1)}let o=9;for(let t=0;t<r;t++){let[r,s]=[e[t],e[t+1]],c=Math.hypot(s[0]-r[0],s[1]-r[1]),l=[-1,1].map(e=>d([r[0]+e*i[t][0]*2.5,a[t],r[1]+e*i[t][1]*2.5],[s[0]+e*i[t+1][0]*2.5,a[t+1],s[1]+e*i[t+1][1]*2.5],c*.012,.09,Math.ceil(c/14))),f=(s[0]-r[0])/c,p=(s[1]-r[1])/c;for(;o<c;o+=26)for(let e of l){let[t,r,i]=e(o/c),a=(e,n)=>[t+f*e-p*n,i+p*e+f*n];u(dc,[t,r,i],[t,r-1.9,i],.1),n(a,dc,-.28,0,.1,2.1,r-2.35,r-1.7),n(a,pc,0,0,.55,2.1,r-2.45,r-2.33),n(a,uc,.5,0,.08,1.9,r-2.95,r-2.88)}o-=c}}_(Ys,[g(Ys[0],Ys[1],pc),g(Ys.at(-1),Ys.at(-2),pc)]),_(Xs,[g(Xs[0],Xs[1],pc),g(Xs[3],Xs[2],pc)]);let v=r(...Zs),y=v.at,b=[-5.4,-1.8,1.8,5.4],x=h(y,-9,2.4,8),S=m(x,.6);p(x,S,[1,3]);let C=S+8.6,w=-10.5;for(let e of b)n(y,mc,w,e,1.5,1.1,Math.min(c(...y(w,e)),S)-2,C-.7);{let n=(e,t)=>{let[n,r]=y(w+.95*Math.cos(t),e);return[n,C+.95*Math.sin(t),r]};for(let r=0;r<10;r++){let i=r/10*2*Math.PI,a=(r+1)/10*2*Math.PI;e(uc,n(-9,i),n(9,i),n(9,a),n(-9,a));for(let e of[-9,9])t(dc,n(e,i),n(e,a),[...y(w,e)].toSpliced(1,0,C))}}for(let e of[-7.2,-3.6,0,3.6,7.2]){let t=t=>y(t,e);f(t(-5),t(.6),S)}for(let e of b){n(y,lc,-3.4,e,2.6,2.6,S,S+.45),n(y,lc,-2.6,e,1.2,2.6,S+.45,S+.85),n(y,`#1f6a3c`,2.35,e,.08,3.1,S+.1,S+1.15);for(let t of[-1.6,1.6])n(y,uc,2.35,e+t,.14,.14,S-.3,S+1.5)}let T=c(...Zs[1])+1.2;b.forEach((e,t)=>{let[r,i]=y(w,e),[a,o]=y(v.length,e*.8),s=d([r,C+.9,i],[a,T+7.5,o],14,.15,26);for(let e of[[.016,.3],[.016,.55],[.016,.8],[.016,.15]][t]){let t=s(e),r=s(e+.003),i=Math.hypot(r[0]-t[0],r[2]-t[2]),a=e=>t.map((t,n)=>t+(r[n]-t)/i*e);u(fc,a(-1),a(1),.28,.55),u(dc,t,[t[0],t[1]-1.7,t[2]],.12),n((e,n)=>[t[0]+e,t[2]+n],fc,0,0,.7,.6,t[1]-2.2,t[1]-1.7)}});let E=h(y,v.length-16,v.length-2,8);p(E,m(E,.7),[3]);for(let e of[-7.5,0,7.5])n(y,uc,v.length,e,.5,.5,c(...y(v.length,e))-1,T+7.9);n(y,uc,v.length,0,.6,16,T+7.3,T+7.9),s(y(-4,0),9,S+9),s(y(v.length,0),8,T+8);function D(t,n){let r=[];for(let e=0;e+1<t.length;e++){let[n,i]=[t[e],t[e+1]],a=Math.ceil(Math.hypot(i[0]-n[0],i[1]-n[1])/3);for(let t=+!!e;t<=a;t++)r.push([n[0]+(i[0]-n[0])*t/a,n[1]+(i[1]-n[1])*t/a])}let i=r.map(e=>Math.max(...[[0,0],[1,0],[-1,0],[0,1],[0,-1]].map(([t,r])=>c(e[0]+t*n/2,e[1]+r*n/2)))+.7);for(let e=0;e<4;e++)i=i.map((e,t)=>Math.max(e,((i[t-1]??e)+(i[t+1]??e))/2));let a=r.map((e,t)=>{let a=r[Math.max(0,t-1)],o=r[Math.min(r.length-1,t+1)],s=Math.hypot(o[0]-a[0],o[1]-a[1]),c=[-(o[1]-a[1])/s*n/2,(o[0]-a[0])/s*n/2];return[-1,1].map(n=>[e[0]+n*c[0],i[t],e[1]+n*c[1]])}),o=(e,t)=>[e[0],e[1]+t,e[2]];for(let t=0;t+1<r.length;t++){let[n,r]=a[t],[i,s]=a[t+1];e(lc,n,r,s,i),e(lc,n,i,s,r);for(let[e,a]of[[n,i],[r,s]]){u(lc,o(e,-.18),o(a,-.18),.2,.34);for(let t of[.55,1.1])u(cc,o(e,t),o(a,t),.1);u(cc,e,o(e,1.15),.13);let n=c(e[0],e[2]);t%2==0&&n<e[1]-.6&&u(uc,[e[0],n-1,e[2]],o(e,-.3),.22)}}for(let[e,t]of r.entries())e%3==0&&s(t,3,i[e]+1.2)}D([[3930,55],[3928,66],[3935,78],[3947,83]],2.6),D([[3928,18],[3941,24],[3944,40]],2.6);let O=[[3929,41],[3942,41],[3942,55],[3929,55]],k=m(O,.8);p(O,k);for(let[e,t]of[[3932,44],[3939,44],[3939,52],[3932,52]])u(cc,[e,k,t],[e,k+2.9,t],.24);{let e=[[3931,43],[3940,43],[3940,53],[3931,53]].map(([e,t])=>[e,k+2.8,t]);for(let n=0;n<4;n++)t(`#5f6d66`,e[n],e[(n+1)%4],[3935.5,k+4.6,48])}s([3936,48],9,k+5);let A=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},j=c(...$s),M=[`#8b847a`,`#969085`,`#7c766d`,`#9f988c`,`#8c8173`,`#837c72`];function N(e,n,r,i,a){let o=Math.min(c(e+r*1.6,n),c(e,n))-5,l=i-o,u=[[1.3,0],[1.16,.3],[1.05,.55],[.95,.78],[.74,.93],[.32,1]].map(([t,i],s)=>Array.from({length:8},(c,u)=>{let d=(u+.6*A(a*3+u))/8*2*Math.PI,f=r*t*(.62+.46*A(a*7+u*1.3)+.34*A(a+u*5+s*11));return[e+f*Math.cos(d)-2.5*i,o+l*i+(s&&s<5?l*.14*(A(a+u*9+s*4)-.5):0),n+f*Math.sin(d)]}));for(let e=0;e+1<u.length;e++)for(let n=0;n<8;n++){let r=(n+1)%8,i=M[Math.floor(A(a*13+n*3+(e>>1))*M.length)];t(i,u[e][n],u[e+1][n],u[e+1][r]),t(i,u[e][n],u[e+1][r],u[e][r])}for(let e=1;e<7;e++)t(M[3],u[5][0],u[5][e+1],u[5][e]);s([e,n],r,i)}for(let[e,t,n]of[[0,-6,-2],[1,0,2],[2,6.5,13]])for(let r=0;r<=26;r++){let i=e*40+r,a=(r+.7*A(i+.2))/27,o=a*(rc.length-1),s=Math.floor(o),l=rc[s],u=rc[s+1],d=a<.42?1:a<.5?.35:.62;if(d<1&&e!==1&&A(i+.9)<.55)continue;let f=l[0]+(u[0]-l[0])*(o-s)+t*d+4*(A(i+.3)-.5),p=l[1]+(u[1]-l[1])*(o-s),m=c(f,p),h=j+7*Math.sin(Math.min(1,a/.42)*2.6)-60*Math.max(0,a-.3)**1.1-(d<.5?12:0)-n-9*A(i+.5)**2;N(f,p,(3+3.4*A(i+.1))*(.6+.4*d),Math.max(m+2.5,h),i+1)}[[3968,74,3.4,5],[3974,88,3,4],[3992,4,4,6],[3999,-24,3.6,5],[4006,-50,4,6],[3962,96,3,4]].forEach(([e,t,n,r],i)=>N(e,t,n,c(e,t)+r,60+i)),d(...Qs.map(e=>{let t=[[-3,-3],[3,-3],[3,3],[-3,3]].map(([t,n])=>[e[0]+t,e[1]+n]),n=m(t,2.2);return p(t,n,[1]),u(cc,[e[0],n,e[1]],[e[0],n+3.4,e[1]],.4),s(e,4,n+3.5),[e[0],n+3.1,e[1]]}),2.4,.1,8);for(let t=0;t<44;t++){let n=ic(t/44),r=ic((t+1)/44),i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=[-(r[1]-n[1])/i,(r[0]-n[0])/i],o=(e,t,n)=>{let r=e[0]+a[0]*t,i=e[1]+a[1]*t;return[r,Math.max(c(...e),c(r,i))+n,i]};e(`#1d6b5d`,o(n,-1.5,.7),o(r,-1.5,.7),o(r,1.5,.7),o(n,1.5,.7));for(let t of[-1.5,1.5])e(`#3fbf4f`,o(n,t,.2),o(r,t,.2),o(r,t,1.5),o(n,t,1.5))}for(let[e,t,n,r]of[[[[4675,.8],[4658.6,.8]],11,4.2,7.6],[[[4662.6,5],[4662.6,12.6]],8.2,3.9,6.6]]){let i=a([...e,t],n,r,`#b7a68a`,`#a4513a`,`#f4efe2`);o(i.at,i.L,t,i.y,1,2.9,`#4a3524`,pc,3.4)}let P=a([[4616,31],[4632,31],15],4,7,`#e9e0cc`,pc,`#fff9ed`);o(P.at,P.L,15,P.y,.9,3,`#275469`,null,3.2),l(`Rainforest Adventures`,2600)}var gc={tanks:[[2899.4,1808.3,5.2,9.2],[3051.4,1932.1,11.1,12.5],[2911.4,1817.6,5.2,8.9],[3113,1921.8,5.2,11.9],[3150.5,1870.7,6.4,10.4],[3101.1,1899.1,6,8.7],[3032.1,1916.3,11.2,12.8],[3160,1859.2,6.4,4.8],[2835.7,1795.6,6,4.5],[2893.3,1846,5.2,9.7],[3124.1,1908.6,5.8,10.5],[2856.9,1803.2,5.7,4.9],[2868.9,1828.2,5.2,4.8],[7828,-7530.4,8.5,4.4],[2587.4,-4765.5,5.1,9.7],[2593.8,-4754.9,5.1,10.6],[8262.9,1102.4,9.2,5.2],[2874.5,1814.4,5.2,10.6],[4509.1,-1818.9,12.4,6.1],[3103.4,1914.5,3.8,3.6],[2871.4,1839.5,2.8,5.5],[2881.6,1802.6,2.9,7.4],[2890.1,1815.6,3.3,8.3],[2903,1830.2,4.1,5.8],[2872,1786.2,4.6,6.9],[2854.5,1778.5,9.4,5.2],[2885.4,1827.6,3.6,7.4],[4014.5,1605.6,12.8,11.8],[4041.5,1622,13.3,7.6],[4520,-2623.6,8.1,3.2],[4519,-2642.6,8,2.8],[3473.3,-623.3,4.1,3.1],[2738.4,1684.9,7.6,9.4],[3141.2,1887.2,7.2,5.7],[3111.7,1907.4,3,4.3],[3092.2,1908.1,2.2,5],[7120.4,3379.3,7.4,6.1],[7145,3367.1,7.4,4.8],[-2455.3,-1128.9,12.1,12.6],[-588.3,-19.5,3.1,4.4]],masts:[[6264.8,-4031.3,30],[6250.2,-4034.5,30],[6286.9,-4064.4,30],[8174.1,-3247.2,30],[6321.6,-3950.1,45],[6216.4,-4023.7,30],[2474.7,-711.5,30],[3697.6,-1051.3,30],[6189.4,-4020.5,30],[6125,-3700.1,30],[5203.5,1689.7,30]],moles:[[138.6,-2217.5,145.6,-2233.3,139.5,-2236.1,141.8,-2242,162,-2234.9,159.9,-2228.5,154,-2230.8,145.3,-2214.5],[81.2,-2242.6,88.6,-2264.5,96.9,-2262.2,98.7,-2267.6,76.8,-2274.8,75,-2269.9,81.7,-2267.3,74.3,-2245.2],[18.4,-2269.2,31.2,-2295.5,42.5,-2291.1,44.7,-2297.4,14.3,-2311.3,11.4,-2304.6,21.9,-2298.7,10.1,-2271.9],[1776.3,-2520.7,1769.7,-2540.8,1769.8,-2542.6,1772.8,-2544.5,1775,-2543.4,1779.1,-2534.7,1783.1,-2522.9],[1701.5,-2498.4,1696.5,-2520.1,1698.8,-2523.6,1701.1,-2522.9,1708.7,-2501.5],[1545.1,739.8,1555,754.2,1556.3,757.9,1552.9,760.4,1550.2,759.3,1545.5,751,1529.7,735.6,1513.3,728.9,1511.9,725.5,1512.8,723.2,1519.1,723.9,1535,730.5],[1633.4,813.2,1640.1,818.3,1637.2,820.2,1609,826.7,1605.4,826.1,1603.3,822.9,1604,817.8,1606.4,816.3],[2379.1,-3158.1,2374.5,-3148.3,2376.1,-3145.9,2368,-3125.2,2349.6,-3097.4,2336.3,-3083.7,2318.7,-3068.3,2296.3,-3054.1,2280,-3046,2259.1,-3038.9,2237.7,-3034,2214.8,-3032.3,2191.7,-3033.5,2156.5,-3041,2143.3,-3046,2128.7,-3052.4,2116.6,-3059.4,2093.2,-3076.9,2066.9,-3105,2064.3,-3101.5,2068.6,-3099,2091.5,-3075.6,2101.3,-3067.5,2127.5,-3051,2142.5,-3044.7,2156.6,-3039.3,2191.4,-3031.4,2214.6,-3029.8,2238.2,-3031.3,2259.9,-3036.2,2281.6,-3043.6,2297.8,-3051.8,2320.7,-3066.8,2338.6,-3081.8,2351.8,-3096.1,2370.1,-3123.9,2376.3,-3135.9,2378.9,-3145.1,2381.5,-3146.6,2386.3,-3155.9],[2035.5,-3251.9,2036,-3248.4,2038.5,-3245.9,2051.8,-3236,2059.6,-3237,2063,-3240.8,2065.5,-3241.1,2067.5,-3258.2,2066.8,-3260.1,2059.3,-3267,2058.8,-3272.4,2070.6,-3297,2079.8,-3312.9,2100.6,-3337.2,2112.7,-3346.8,2127.3,-3356.4,2164,-3375.8,2198.1,-3386.2,2212.3,-3387.4,2235.6,-3388.1,2260.8,-3385.8,2292.7,-3378.5,2295.8,-3378.6,2300,-3381.1,2286.8,-3387.7,2284.7,-3392.9,2278.6,-3397.4,2280,-3399.9,2275.6,-3401.8,2273.5,-3400.9,2247.7,-3401.4,2243.2,-3400.4,2242.1,-3401.9,2230.6,-3402.8,2202.2,-3401.1,2198.1,-3399.8,2194.6,-3401.1,2181.2,-3397.2,2179.6,-3395.8,2172.3,-3395.3,2161,-3390.1,2154.6,-3389.7,2151.1,-3387.2,2143.6,-3385.6,2142.8,-3383.1,2121.3,-3371.6,2114.7,-3366.3,2103.7,-3360.2,2086.4,-3343.9,2068.4,-3322.1,2055.5,-3302,2043.4,-3276.7]]},_c=(e,t)=>gc.tanks.some(([n,r])=>Math.hypot(e-n,t-r)<2),vc=e=>gc.masts.map(([t,n,r])=>[t,e(t,n)+r,n]),yc=e=>e*.045,bc=e=>yc(e)*Math.SQRT2,xc=e=>gc.masts.map(([t,n,r])=>[t,n,e(t,n)+r,bc(r)]);function Sc(e,t,n,r=0){for(let[i,a,o]of gc.masts)if(Math.hypot(t-i,n-a)<=bc(o)+r)return e(i,a)+o;return-1}function Cc(e,t,n,r=0){let i=Sc(e,t,n,r);for(let[a,o,s,c]of gc.tanks){let l=Math.max(0,Math.hypot(t-a,n-o)-r);if(l>s+Ac)continue;let{floor:u,h:d}=pt(e,a,o,1,0,s,s,c);i=Math.max(i,u+d+s*kc*Math.max(0,1-l/s))}for(let{box:e,ring:a,crest:o,rocks:s}of Tc())if(!(t<e[0]-r||n<e[1]-r||t>e[2]+r||n>e[3]+r)){Ec(a,t,n)&&(i=Math.max(i,o));for(let[e,a,o,c,l]of s)t>=e-r&&n>=a-r&&t<=o+r&&n<=c+r&&(i=Math.max(i,l))}return i}var wc,Tc=()=>wc??=gc.moles.map((e,t)=>{let{ring:n,rocks:r}=Vc(e,t),i=r.map(e=>{e.computeBoundingBox();let{min:t,max:n}=e.boundingBox;return[t.x,t.z,n.x,n.z,n.y]});return{box:[0,1,2,3].map(e=>(e<2?Math.min:Math.max)(...i.map(t=>t[e]))),ring:n,crest:Rc,rocks:i}}),Ec=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r},Dc=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)};function Oc(e,t){let{count:n}=e.attributes.position,r=new a(t).toArray();return e.setAttribute(`color`,new z(Array.from({length:n*3},(e,t)=>r[t%3]),3)),e}var kc=.12,Ac=.85,jc=20,Mc=`#e6e5de`,Nc=`#a9aca6`,Pc=(e,t,n,r,i,a,o)=>Oc(new J(i,n,Math.abs(a-r),jc,1,!0).translate(e,(r+a)/2,t),o),Fc=(e,t,n,r,i,a)=>Oc(new v(n,r,jc,1).rotateX(-Math.PI/2).translate(e,i,t),a);function Ic([e,t,n,r],i){let{floor:a,h:o,down:s}=pt(i,e,t,1,0,n,n,r),c=a+o,l=[],u=Oc(new J(n,n,o+s,jc,1,!0).translate(e,a+(o-s)/2,t),Mc),d=Oc(new J(0,n,n*kc,jc,1,!0).translate(e,c+n*kc/2,t),`#cfd0ca`);l.push(Pc(e,t,n+.07,c-.2,n+.07,c+.03,Nc),Fc(e,t,n-.05,n+.07,c+.03,Nc)),s<2&&l.push(Pc(e,t,n+.4,a-s,n+.4,a+.22,`#9a958a`),Fc(e,t,n,n+.4,a+.22,`#aaa59a`));let f=[],p=6.28*Dc(e+t),m=(e,t,n,r)=>f.push(...e,...t,...n,...e,...n,...r),h=(r,i,a)=>[e+Math.cos(r)*(n+i),a,t+Math.sin(r)*(n+i)];if(n>4){let e=Math.ceil(o/.9),t=o*1.35/n;for(let r=0;r<e;r++){let i=p+t*r/e,s=p+t*(r+1)/e,c=a+o*r/e,l=a+o*(r+1)/e;m(h(i,.05,c),h(i,.8,c),h(s,.8,l),h(s,.05,l)),m(h(i,.8,c-.22),h(s,.8,l-.22),h(s,.8,l),h(i,.8,c)),m(h(i,.8,c+.98),h(s,.8,l+.98),h(s,.8,l+1.06),h(i,.8,c+1.06)),m(h(i,.8,c),h(i+.05/n,.8,c),h(i+.05/n,.8,c+1),h(i,.8,c+1))}for(let e=0;e<jc;e++){let t=e/jc*6.2832,r=(e+1)/jc*6.2832;m(h(t,-.1,c+1),h(r,-.1,c+1),h(r,-.1,c+1.07),h(t,-.1,c+1.07)),m(h(t,-.1,c),h(t+.06/n,-.1,c),h(t+.06/n,-.1,c+1.05),h(t,-.1,c+1.05))}}else{for(let e of[-.24,.2])m(h(p+e/n,.16,a),h(p+(e+.05)/n,.16,a),h(p+(e+.05)/n,.16,c+.9),h(p+e/n,.16,c+.9));for(let e=a+.3;e<c+.1;e+=.4)m(h(p-.24/n,.16,e),h(p+.24/n,.16,e),h(p+.24/n,.16,e+.05),h(p-.24/n,.16,e+.05))}let g=new U;g.setAttribute(`position`,new z(f,3)),g.computeVertexNormals(),l.push(Oc(g,Nc));let _=[u,d,...l].map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e));_.forEach((r,i)=>Lc(r,i>1?null:(r,o,s)=>[(Math.atan2(s-t,r-e)+Math.PI)*n,i?Math.hypot(r-e,s-t):o-a,i+1]));for(let e of _.slice(0,2)){let t=e.attributes.plate.array;for(let e=0;e<t.length;e+=9)for(let r of[0,3,6])Math.max(t[e],t[e+3],t[e+6])-t[e+r]>3*n&&(t[e+r]+=2*Math.PI*n)}return _}function Lc(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);if(t)for(let e=0;e<n.count;e++)r.set(t(n.getX(e),n.getY(e),n.getZ(e)),e*3);return e.setAttribute(`plate`,new z(r,3)),e}var Rc=.5,zc=[`#8b8a86`,`#75746f`,`#9f9c94`,`#827b70`].map(e=>new a(e).toArray());function Bc(e,t,n,r,i){let a=new ke(r*(1+.6*Dc(i)),r*(.7+.3*Dc(i+.1)),r),o=zc[Math.floor(4*Dc(i+.2))],s=[];a.setIndex([...a.index.array].filter((e,t)=>t<18||t>=24));let c=a.toNonIndexed(),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=.62+.38*Dc(i+1+(l.getX(e)>0)+2*(l.getY(e)>0)+4*(l.getZ(e)>0));l.setXYZ(e,l.getX(e)*t,l.getY(e)*(.5+.5*t),l.getZ(e)*t)}c.rotateX(.7*(Dc(i+.3)-.5)).rotateZ(.7*(Dc(i+.4)-.5)).rotateY(6.28*Dc(i+.5)).translate(e,t,n).computeVertexNormals();for(let e=0;e<l.count;e++)s.push(...o.map(t=>t*(.42+.58*Math.min(1,Math.max(0,l.getY(e)/.7)))));return c.setAttribute(`color`,new z(s,3)),c.deleteAttribute(`uv`),c}function Vc(e,t){let n=[],r=[],i=t*900,a=e.length>60?1.5:1,o=(e,t,n,o)=>r.push(Bc(e,t,n,o*a,i+r.length));for(let t=0;t<e.length;t+=2)n.push(new qe(e[t],e[t+1]));he.isClockWise(n)||n.reverse();let s=n.map(e=>e.x),c=n.map(e=>e.y),l=n.map((e,t)=>{let r=n.at(t-1),i=n[(t+1)%n.length];return e.clone().add(new qe(r.y-i.y,i.x-r.x).setLength(1.2))});n.forEach((e,t)=>{let r=(t+1)%n.length,s=Math.max(1,Math.round(e.distanceTo(n[r])/2.1/a));for(let a=0;a<s;a++){let c=e.clone().lerp(n[r],(a+.3*Dc(i+t+a))/s),u=l[t].clone().lerp(l[r],(a+.5)/s);o(c.x,.45+.3*Dc(i+t+a+.5),c.y,1.5+.7*Dc(i+a+.7)),o(u.x,-.1,u.y,1.5+.6*Dc(i+t+a+.9))}});for(let e=Math.min(...s)+1;e<Math.max(...s);e+=2.3*a)for(let t=Math.min(...c)+1;t<Math.max(...c);t+=2.3*a){let r=i+e*3.1+t*1.7,a=e+1.2*Dc(r),s=t+1.2*Dc(r+.5);Ec(n,a,s)&&o(a,.55+.35*Dc(r+.8),s,1.4+.8*Dc(r+.2))}return{ring:n,foot:l,rocks:r}}function Hc(e,t){let{ring:n,foot:r,rocks:i}=Vc(e,t),a=[],o=e=>[e.x,Rc,e.y],s=e=>[e.x,-1,e.y];for(let e of he.triangulateShape(n,[]))a.push(...e.reverse().flatMap(e=>o(n[e])));n.forEach((e,t)=>{let i=(t+1)%n.length;a.push(...o(e),...s(r[t]),...o(n[i]),...o(n[i]),...s(r[t]),...s(r[i]))});let c=new U;return c.setAttribute(`position`,new z(a,3)),c.computeVertexNormals(),[Oc(c,`#4a463f`),...i]}var Uc=[.065,.03],Wc=new a(`#b3392b`).toArray(),Gc=new a(`#d9d8d2`).toArray();function Kc([e,t,n],r,{at:i,to:a,colour:o}){let s=r(e,t)-1,c=e=>yc(n)*(1-.7*e/(n+1)),l=[0];for(;l.at(-1)<n+1;)l.push(Math.min(n+1,l.at(-1)+Math.max(1.3,2.1*c(l.at(-1)))));let u=(n,r)=>[e+(n%4==1||n%4==2?1:-1)*c(r),s+r,t+(n%4>1?1:-1)*c(r)],d=(e,t,n,r)=>{for(let[s,c]of[[e,-1],[e,1],[t,1],[e,-1],[t,1],[t,-1]])i.push(...s),a.push(t[0]-e[0],t[1]-e[1],t[2]-e[2],c*n),o.push(...r)};l.slice(1).forEach((e,t)=>{let r=l[t],i=Math.floor((r+e)/2/(n+1)*7)%2?Gc:Wc;for(let n=0;n<4;n++)d(u(n,r),u(n,e),Uc[0],i),d(u(n,e),u(n+1,e),Uc[1],i),d(u(n+t%2,r),u(n+1-t%2,e),Uc[1],i)})}function qc([e,t,n],r,i){let a=r(e,t),o=yc(n)*.36+.25,s=[];for(let r=0;r<6;r++){let c=r*Math.PI/3+i;s.push(new ke(.16,2,.32).rotateY(-c).translate(e+Math.cos(c)*o,a+n-1.6-r%2*2.6,t+Math.sin(c)*o))}for(let r of[0,1]){let o=2.4*i+2*r,c=yc(n)*.5+.1;s.push(new J(.6,.6,.5,12).rotateZ(Math.PI/2).rotateY(-o).translate(e+Math.cos(o)*c,a+n*(.72-.12*r),t+Math.sin(o)*c))}return s.map(e=>(e.deleteAttribute(`uv`),Lc(Oc(e.toNonIndexed(),`#dcdcd6`))))}function Jc(e){let t=new Map,n=new U,r={at:[],to:[],colour:[]},i=([e,n],r)=>{let i=Math.floor(e/1500)+`,`+Math.floor(n/1500);t.set(i,[...t.get(i)??[],...r])};for(let t of gc.tanks)i(t,Ic(t,e));gc.moles.forEach((e,t)=>i(e,Hc(e,t).map(e=>Lc(e)))),gc.masts.forEach((t,n)=>{i(t,qc(t,e,n)),Kc(t,e,r)});for(let[e,t,i]of[[`position`,r.at,3],[`to`,r.to,4],[`color`,r.colour,3]])n.setAttribute(e,new z(t,i));let a=[...t.values()],o=a.filter(e=>e.reduce((e,t)=>e+t.attributes.position.count,0)>6e3),s=a.filter(e=>!o.includes(e));return{solids:[...o,s.flat()].map(e=>Fi(e)),lattice:n}}function Yc(e,{sunPx:t}){let r=e(new n({vertexColors:!0,transparent:!0,side:2,forceSinglePass:!0}));return r.onBeforeCompile=e=>{e.uniforms.sunPx=t,e.vertexShader=`attribute vec4 to; uniform vec3 sunPx; varying float vPart, vAcross;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      vec4 mvPosition = viewMatrix * vec4(position, 1.);
      float pixel = -mvPosition.z * 2. / (projectionMatrix[1][1] * sunPx.z), half_ = max(abs(to.w), pixel * .6);   // sunPx.z: the height of the picture
      vec3 across = cross((viewMatrix * vec4(to.xyz, 0.)).xyz, mvPosition.xyz);
      mvPosition.xyz += across / max(length(across), 1e-4) * half_ * sign(to.w);
      vPart = abs(to.w) / half_; vAcross = sign(to.w);
      gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=`varying float vPart, vAcross;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      diffuseColor.rgb *= .75 + .25 * sqrt(1. - vAcross * vAcross);   // round, so darker at its edges
      diffuseColor.a = sqrt(vPart);   // the root: at its true share of a pixel a mast 200 m off was gone against a cloud`)},r}function Xc(e,t,n){let{solids:r,lattice:i}=Jc(t),a=new me,o=e(new P({vertexColors:!0,side:2}));o.onBeforeCompile=e=>{e.uniforms.dusk=n.dusk,e.vertexShader=`attribute vec3 plate; varying vec3 vPlate;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPlate = plate;`),e.fragmentShader=`uniform float dusk; varying vec3 vPlate;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      if (vPlate.z > .5) {
        // Courses of steel plates, each shifted against the one below, welded, and streaked with rust from the rim and the seams. Wet earth splashes up at the foot.
        bool roof = vPlate.z > 1.5;
        float row = floor(vPlate.y / 2.3), up = fract(vPlate.y / 2.3) * 2.3, col = vPlate.x / (roof ? 3. : 5.2) + row * .37, px = fwidth(vPlate.y) + .004, side_ = fwidth(vPlate.x) + .004;
        float own = fract(sin(dot(vec2(floor(col), row), vec2(12.9898, 78.233)) + vPlate.z) * 43758.5453), d = (.5 - abs(fract(col) - .5)) * (roof ? 3. : 5.2);
        float seam = max((1. - smoothstep(.02, .02 + px, min(up, 2.3 - up))) * min(1., .05 / px), (1. - smoothstep(.02, .02 + side_, d)) * min(1., .05 / side_));
        float streak = sin(vPlate.x * 2.1 + 3. * sin(vPlate.x * .37)) * sin(vPlate.x * 5.3 + 1.7) * .5 + .5;
        diffuseColor.rgb *= (.93 + .11 * own) * (1. - .5 * seam);
        if (!roof) {
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.34, .19, .1), .42 * smoothstep(.62, .95, streak) * (.3 + .7 * exp(-(2.3 - up) * 1.4)));
          diffuseColor.rgb *= mix(vec3(.52, .47, .4), vec3(1.), smoothstep(-.1, 1.1 + .5 * streak, vPlate.y));
        } else diffuseColor.rgb *= .9 + .1 * streak;
      }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse = diffuseColor.rgb * mix(vec3(.3, .25, .18), fogColor * .44 * dusk, dot(normal, viewMatrix[1].xyz) * .5 + .5);`)},a.userData.night=e=>o.color.setScalar(1-.45*e);let s=new Fe(e(i),Yc(e,n));s.name=`masts`,a.add(...r.map(t=>Object.assign(new Fe(e(t),o),{name:`tanks and moles`})),s);for(let e of[a,...a.children])e.matrixAutoUpdate=!1;return a}var Zc=new URL(`bark-n-DigkTiEe.webp`,import.meta.url).href,Qc=new URL(`bark-CHC6a7nC.webp`,import.meta.url).href,$c=new URL(`canopy-DMUJFZs0.webp`,import.meta.url).href,el=new URL(`cumulus-B3dfSHaR.webp`,import.meta.url).href,tl=new URL(`detail-DdmRSdVz.webp`,import.meta.url).href,nl=new URL(`env-CwgK2B60.webp`,import.meta.url).href,rl=new URL(`facade-m-DL5udF8y.webp`,import.meta.url).href,il=new URL(`facade-n-QIzLe2I7.webp`,import.meta.url).href,al=new URL(`facade-CXHsM0NO.webp`,import.meta.url).href,ol=new URL(`foam-DeOYlXZ-.webp`,import.meta.url).href,sl=new URL(`sand-DmWvCWXB.webp`,import.meta.url).href,cl=new URL(`sky-DT482un8.webp`,import.meta.url).href,ll=new URL(`veg-w6kty-ap.webp`,import.meta.url).href,ul=new URL(`water-BthntCWC.webp`,import.meta.url).href,dl=new URL(`waves-BmuSg3mA.webp`,import.meta.url).href,fl={grid:8,cell:128,gutter:2,cells:{W1:[0,3.2,3.2],W2:[1,3.2,3.2],W3:[2,3.2,3.2],W4:[3,3.2,3.2],SHOP:[4,3.2,3.2],BLANK:[5,3.2,3.2],CRE1:[6,3.2,3.2],CRE2:[7,3.2,3.2],CRE3:[8,3.2,3.2],ARCADE:[9,3.2,3.2],LOGGIA:[10,3.2,3.2],STAIR:[11,3.2,3.2],RAIL:[12,3.2,1.1],TRIM:[13,1.6,1.6],GINGER:[14,1.6,.6],TILE:[15,2.4,2.4],TIN:[16,2.4,2.4],FLAT:[17,4,4],PLINTH:[18,3.2,1.6],DECK:[19,2.4,2.4],HANGAR:[20,3.2,3.2],GLASSWALL:[21,3.2,3.2],SEAM:[22,2.4,2.4],AWNING:[23,1.2,1.2]}},pl=`#f6f7f6`,ml=`#a8b7c4`,hl=`#204657`,gl=`#273443`,_l=`#d6bf3c`,vl=`#cdd3d0`,yl=`#a5453c`,bl=`#85847d`,xl=`#17191b`,Sl=`#e8b11f`,Cl=`#d9581f`,wl=`#7c8890`,Tl={sxm:[-478,-300,-.1524],sfg:[6475,-6735,.266]},El={sxm:[[-113,17.5,22],[-45.5,17.5,22],[28.5,17.5,22],[104.5,17.5,22]],sfg:[[-47,19.5,10],[27,19.5,10]]},Dl=new Set([`-829.1,-244.9`,`-586.1,-38.6`,`-589,-45.6`,`-577.9,-17.2`,`-588.3,-19.3`,`6518.5,-6737.8`,`6533.7,-6710.1`,`6500.6,-6721.4`,`6527.7,-6724.2`,`6427.1,-6738`,`6489.1,-6740.4`,`6497.6,-6738.6`,`6498.8,-6750.2`,`6504.3,-6756.5`]),Ol=(e,t,n)=>e.reduce((r,[i,a],o)=>{let[s,c]=e[(o+1)%e.length];return a>n!=c>n&&t<i+(n-a)/(c-a)*(s-i)?!r:r},!1),kl=(e,t,n)=>e.reduce((e,[r,i,a,o=1])=>(Array.isArray(o)?Ol(o,t,n):Math.hypot(t-r,n-i)<o)?Math.max(e,a):e,0),Al=(e,t,n,r,i)=>Array.from({length:Math.round((t-e)/n)+1},(t,a)=>[0,e+a*n,r,i]),jl={jet:[[0,1.2,5.2,1.3],...Al(3,35,2,6.5,2),[0,33.4,8.9,.9],[0,35.3,11,1.3],[0,37.6,12.1,1.3],[0,39.2,12.2,.8],[4.8,19.2,4.4,3.7],[6,15.8,3.7,1.3],[8.6,21.2,4.5,2.8],[11.4,22.4,4.7,2.5],[14,23.3,4.9,2.1],[16.6,23.8,5.4,1.7],[3,36,6,1.7],[5.2,37.3,6.3,1.5]],prop:[[0,.9,2,.7],...Al(3.4,12.4,1.5,2.9,.9),[0,2,2.5,.8],[0,13.9,4,.7],[0,14.6,5.8,.7],[0,15.4,6,.7],...[1.6,3.2,4.8,6.4,8,9.2].map(e=>[e,6.8,3.6,1.3]),[3.2,4.8,3.8,1],[1.5,14.4,2.7,1],[2.5,14.6,2.7,.8]]},Ml=({x:e,y:t,z:n,angle:r,scale:i,prop:a})=>jl[a?`prop`:`jet`].flatMap(([a,o,s,c])=>(a?[-a,a]:[0]).map(a=>{let l=Math.cos(r),u=Math.sin(r),d=o-5*i;return[e+l*a-u*d,n+u*a+l*d,t+s,c]}));function Nl({pos:e,idx:t},n,r,i){let a=new Map,o=(e,t)=>e*65536+t,s=e=>Math.floor(e/16);for(let c=n;c<r;c+=3){let[n,r,l]=[0,1,2].map(n=>e.slice(3*t[c+n],3*t[c+n]+3)),u=(r[0]-n[0])*(l[2]-n[2])-(l[0]-n[0])*(r[2]-n[2]),d=Math.max(n[1],r[1],l[1]);if(!(Math.abs(u)<1e-4||d<i((n[0]+r[0]+l[0])/3,(n[2]+r[2]+l[2])/3)+2.5))for(let e=s(Math.min(n[0],r[0],l[0]));e<=s(Math.max(n[0],r[0],l[0]));e++)for(let t=s(Math.min(n[2],r[2],l[2]));t<=s(Math.max(n[2],r[2],l[2]));t++)a.has(o(e,t))||a.set(o(e,t),[]),a.get(o(e,t)).push([n,r,l,u])}return(e,t)=>{let n=0;for(let[r,i,c,l]of a.get(o(s(e),s(t)))??[]){let a=((e-r[0])*(c[2]-r[2])-(c[0]-r[0])*(t-r[2]))/l,o=((i[0]-r[0])*(t-r[2])-(e-r[0])*(i[2]-r[2]))/l;a>=0&&o>=0&&a+o<=1&&(n=Math.max(n,r[1]+a*(i[1]-r[1])+o*(c[1]-r[1])))}return n}}var Pl={jet:()=>15,prop:e=>7.5-5*e},Fl={jet:[[0,-14.35,.45],[-3.8,1.97,.6],[3.8,1.97,.6]],prop:[[0,-5.98,.36],[-1.86,-.21,.42],[1.86,-.21,.42]]},Il=[0,1,0],Ll=[0,-1,0],Rl=(e,t)=>Math.atan2(e[0]-t[0],t[1]-e[1]),zl=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function Bl(e,t,n,r,i=1){let a=Math.cos(r)*i,o=Math.sin(r)*i;return(r,s,c)=>[e+a*r-o*c,t+s*i,n+o*r+a*c]}function Vl(e,t){let n=new Map;function r(r,i,o=Il,s=`BLANK`,c=0,l=1){let u=i+s;if(!n.has(u)){let e=new a(i);n.set(u,{tint:e,accent:e,cells:t(s),seed:1})}let d=s===`GLASSWALL`?Math.floor(Math.abs(r[0][0]*7+r[0][2]*3))%61:0,f=c?[[d,d],[d+c,d],[d+c,d+l],[d,d+l]]:[[.3,.3],[.7,.3],[.7,.7],[.3,.7]];if(r.length>4)for(let t=1;t<r.length-1;t++)e.poly([r[0],r[t],r[t+1]],f,[1,1,1],n.get(u),o);else e.poly(r,f,[1,1,1,1],n.get(u),o)}function i(e,t,n,i=`BLANK`){for(let a=0;a<e.length;a++){let o=(a+1)%e.length,s=e[a],c=e[o];r([s,c,t[o],t[a]],n,[c[2]-s[2],0,s[0]-c[0]],i,i===`BLANK`?0:Math.max(1,Math.round(Math.hypot(c[2]-s[2],c[0]-s[0])/3.2)),(t[a][1]-s[1])/3.2)}}function o(e,t,n,i=n){let a=[...e,...t],o=[0,1,2].map(e=>a.reduce((t,n)=>t+n[e],0)/a.length),s=(e,t)=>r(e,t,[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length-o[t]));for(let r=0;r<e.length;r++){let i=(r+1)%e.length;s([e[r],e[i],t[i],t[r]],n)}return i&&s(t,i),s}function s(e,t,n,a,o,s,c,l,u){let d=n=>[e(t-o/2,n,a-c/2),e(t+o/2,n,a-c/2),e(t+o/2,n,a+c/2),e(t-o/2,n,a+c/2)],f=d(n),p=d(n+s);i(f,p,l,u),r(p,l),r(f,l,Ll)}function c(e,t,n,r,i){let a=Math.abs(n[1]-t[1])>Math.hypot(n[0]-t[0],n[2]-t[2]),s=Math.hypot(n[0]-t[0],n[2]-t[2])||1,c=a?[r,0,0]:[(n[2]-t[2])/s*r,0,-(n[0]-t[0])/s*r],l=a?[0,0,r]:[0,r,0],u=t=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,r])=>e(...t.map((e,t)=>e+n*c[t]+r*l[t])));o(u(t),u(n),i,null)}function l(e,t,n,r,i,a,s,c,l=r,u=c){let d=(r,i)=>Array.from({length:s},(a,o)=>e(t+r*Math.cos(2*Math.PI*o/s),i,n+r*Math.sin(2*Math.PI*o/s)));o(d(r,i),d(l,a),c,u)}function u(e,t,n,r,i=r*.7){let a=i=>Array.from({length:8},(a,o)=>e(t+i,r+r*Math.sin(o*Math.PI/4+Math.PI/8)/Math.cos(Math.PI/8),n+r*Math.cos(o*Math.PI/4+Math.PI/8)/Math.cos(Math.PI/8))),s=a(-i/2),c=a(i/2),l=o(s,c,xl,null);l(s,wl),l(c,wl)}return{face:r,sides:i,box:s,bar:c,drum:l,wheel:u,hull:o}}var Hl=(e,t,n,r,i,a)=>[e(t,a,r),e(n,a,r),e(n,a,i),e(t,a,i)];function Ul(e,t,n,r,i,{decal:a,fine:o,porch:s,solids:c,hangars:l}){let u=Vl(e,t),{face:d,sides:f,box:p,bar:m,drum:h,hull:g}=u,[_,v,y]=Tl[n],b=Gl(a,r),x=(e,t,n,r,a,o)=>{for(let s=t;s<n+8;s+=8)for(let t=r;t<a+8;t+=8){let[r,c,l]=e(Math.min(s,n),o,Math.min(t,a)),u=Math.floor(r/16)+`,`+Math.floor(l/16);i.set(u,Math.max(c,i.get(u)||0))}},S=(e,t,n,i,a=y)=>{let o=Bl(e,0,t,a),s=0;for(let e of[-n,0,n])for(let t of[-i,0,i]){let[n,,i]=o(e,0,t);s=Math.max(s,r(n,i))}return Bl(e,s+.1,t,a)},C=(e,t,n,r,i,a,o=pl)=>{let s=t=>Array.from({length:10},(n,o)=>e(t,a+i*Math.sin(o*Math.PI/5),r+i*Math.cos(o*Math.PI/5))),c=s(t),l=s(n);g(c,l,o)(c,o);for(let o of[t+1.2,n-1.2])p(e,o,-.5,r,.4,a-i*.6+.5,i*1.5,ml)};n===`sxm`?(w(),T(),E()):(D(),O(),k());function w(){let e=S(_,v,110,10),t=e=>14.7-.00277*(e+48)**2,n=4.6,r=-10.5,i=e=>58-176*Math.sqrt(1-Math.min(0,(e+12)/76)**2),a=e=>Math.min(115.1-.026*e,116-i(e)),s=[r,...Array.from({length:12},(e,t)=>-12-76*Math.sin((t+.5)*Math.PI/24)),-88],c=[...s.map(e=>[i(e),e]),...s.slice(0,-1).reverse().map(e=>[a(e),e])];for(let n=1;n<s.length;n++){let[r,o]=[s[n-1],s[n]];d([[i(r),r],[a(r),r],[a(o),o],[i(o),o]].map(([n,r])=>e(n,t(r),r)),`#fbfcfb`,Il,`SEAM`,(a(r)-i(r))/2.4,(r-o)/2.4),x(e,i(r),a(r),o,r,t(o)+.5)}let l=du(c,2.2).map(([e,t])=>[e<-88?e+5:e,t]),u=e=>t(e)-.9,g=(t,n)=>e(t[0],n,t[1]);c.forEach((e,r)=>{let i=(r+1)%c.length,a=c[i],o=l[r],s=l[i],f=(([e,,t],[n,,r])=>[r-t,0,e-n])(g(e,0),g(a,0)),p=zl(o,s),m=i===0,h=e[0]>112&&a[0]>112;d([g(e,u(e[1])),g(a,u(a[1])),g(a,t(a[1])+.06),g(e,t(e[1])+.06)],pl,f),d([g(e,u(e[1])),g(a,u(a[1])),g(s,u(s[1])),g(o,u(o[1]))],`#dfe3e3`,Ll);let _=(e,t,n,r)=>d([g(o,e),g(s,e),g(s,t??u(s[1])),g(o,t??u(o[1]))],n,f,r,r?Math.round(p/3.2):0,((t??u(o[1]))-e)/3.2);m?_(n,null,hl,`GLASSWALL`):h?(_(-1.5,4,`#39557a`),_(4,6,pl),_(6,8.4,hl,`GLASSWALL`),_(8.4,null,pl)):(_(-1.5,4.2,hl,`GLASSWALL`),_(4.2,5.2,pl),_(5.2,null,hl,`GLASSWALL`))});for(let t=-106;t<113;t+=5.2)m(e,[t,n,-12.5],[t,u(r),-11],.17,pl);for(let[t,n]of[[-116,-11.6],[-115.4,-17],[-113,-24],[-108,-32.5]])h(e,t,n,.34,-1.5,u(n),8,pl,.34,null);f(Hl(e,-113,115,-11.5,-5,-1.5),Hl(e,-113,115,-11.5,-5,4.1),`#39557a`),d(Hl(e,-113.4,115.2,-12.5,-1.8,n),`#eef1ef`,Il),d(Hl(e,-113.4,115.2,-12.5,-1.8,3.8999999999999995),`#8c9596`,Ll),f(Hl(e,-113.4,115.2,-12.5,-1.8,3.8999999999999995),Hl(e,-113.4,115.2,-12.5,-1.8,4.6499999999999995),pl);for(let t=-109;t<115;t+=10.1)p(e,t,-1.5,-2.5,.45,5.3999999999999995,.45,pl);x(e,-113,115,r,-2,5.6),b(e,1,-5,228,7,.5),o.push(()=>{for(let t=-107;t<112;t+=10.1){let n=(t,n,r,i)=>d([e(t,0,-4.95),e(n,0,-4.95),e(n,r,-4.95),e(t,r,-4.95)],i,a),r=e(0,0,0),i=e(0,0,1),a=[i[0]-r[0],0,i[2]-r[2]];n(t-1.9,t+1.9,3.3,`#c9d0d2`),n(t+3,t+4,2.2,gl)}for(let t=-106;t<113;t+=2.6)m(e,[t,n,-12.65],[t,u(r),-12.65],.05,pl);m(e,[-106,6.8999999999999995,-12.6],[112,6.8999999999999995,-12.6],.07,pl)})}function T(){let t=S(-828,-245,5,5),n=9.4,r=`#cdc3b5`,i=5.75,a=[0,16.75,.6],s=(e,n)=>Array.from({length:8},(r,i)=>{let a=Math.PI*(2*i+1)/8,o=e/Math.cos(Math.PI/8);return t(o*Math.cos(a),n,.6+o*Math.sin(a))}),l=e=>Hl(t,-7.2,5.8,-6.4,7.2,e);f(l(-3),l(n),r),d(l(n),`#a9a294`);for(let e of[4.7,9.1])f(Hl(t,-7.25,5.85,-6.45,7.25,e),Hl(t,-7.25,5.85,-6.45,7.25,e+.25),`#e9e2d2`);f(s(4.6,n),s(5.7,12),`#1c2a31`,`GLASSWALL`),d(s(6.6,11.9),`#8d887c`,Ll),f(s(6.6,11.9),s(6.6,12.3),pl),f(s(6.6,12.3),s(6.6,15.3),r),d(s(6.6,15.3),`#c8c2b4`),g(Hl(t,-7.2,-3.6,2.6,7.2,n),[t(-7.2,12.6,2.6),t(-3.6,15.2,2.6),t(-3.6,15.2,6.4),t(-7.2,12.6,6.4)],r);for(let[e,r]of[[[-7,-6.2],[-4.4,-4]],[[5.6,-6.2],[4.4,-4]],[[5.6,7],[4.4,5.2]],[[-.7,-6.3],[-.7,-5.9]],[[5.7,.4],[6.3,.4]],[[-.7,7.1],[-.7,7]]])m(t,[e[0],n,e[1]],[r[0],11.9,r[1]],.16,wl);let[u,h,_]=t(...a),v=(e,t)=>{let n=e*Math.PI/8,r=-.3+(Math.PI/2+.3)*t/7;return[u+i*Math.cos(r)*Math.cos(n),h+i*Math.sin(r),_+i*Math.cos(r)*Math.sin(n)]};for(let t=0;t<16;t++)for(let n=0;n<7;n++){let r=[v(t,n),v(t+1,n),v(t+1,n+1),v(t,n+1)].slice(0,n===6?3:4),a=e.a.nor.length;d(r,`#f4f4f1`,r[0].map((e,t)=>e-[u,h,_][t])),r.forEach((t,n)=>t.forEach((t,r)=>{e.a.nor[a+n*3+r]=(t-[u,h,_][r])/i}))}o.push(()=>{for(let[e,n]of[[0,.6],[1.6,1.4],[-1.5,1.6]])m(t,[e,22,n],[e,22.5+(e?.9:.5),n],.05,e?wl:`#fc4a28`);let e=l(n),r=(...e)=>e;e.forEach((t,n)=>{let i=e[(n+1)%4];for(let e of[.55,1.05])m(r,[t[0],t[1]+e,t[2]],[i[0],i[1]+e,i[2]],.035,wl);for(let e=0;e<8;e++){let n=t[0]+(i[0]-t[0])*e/8,a=t[2]+(i[2]-t[2])*e/8;m(r,[n,t[1],a],[n,t[1]+1.05,a],.035,wl)}});for(let e of[2.4,6.6])p(t,-4.6,e,7.22,1,1.2,.08,`#8d7f68`);p(t,6.9,4.6,2,2.2,.15,3.4,wl),p(t,5.85,4.75,2,.08,2.1,1,gl),p(t,5.85,0,-1,.08,2.2,1.1,gl);for(let e of[.4,3.6])m(t,[7.9,-2,e],[7.9,5.8,e],.08,wl);for(let e of[5.3,5.8])m(t,[7.9,e,.4],[7.9,e,3.6],.035,wl)}),b(t,-.7,.4,13,13.6,.5),x(t,-7,5.8,-6.4,7.2,23.5);let y=e=>e.map(e=>[e[0],e[2]]),[C,,w]=t(-.7,0,.4);c.push([C,w,l(n)[0][1]+1.05,y(l(0)),6.5],[u,_,s(1,15.3)[0][1],y(s(6.6,0)),6.6],[u,_,h+i,i])}function E(){let e=S(-640,-25,70,18,-.1564);for(let t of[-12.5,-4.5])C(e,47,60,t,1.35,2);for(let t of[15,18])C(e,33.5,41.5,t,1.1,1.6);C(e,52,67,18,1.1,1.6),h(e,49,13.5,3.9,-.5,6.4,16,pl,3.9,`#e4e8e8`),b(e,49,13.5,8,8);let t=[[31,-16.5],[62,-18],[69,18],[62,20.5],[42,20.5]];t.slice(1).forEach((n,r)=>m(e,[t[r][0],.3,t[r][1]],[n[0],.3,n[1]],.18,`#c9c4b6`));for(let[t,n]of[[14,28.3],[57,25]])p(e,t+4.2,.5,n,1.9,2.1,2.3,`#2f6fae`),p(e,t+4.5,1.5,n,1.5,.8,2.36,hl),p(e,t,.6,n,8,.35,2,gl),C(e,t-4,t+3,n,1.05,2),b(e,t,n,11,2.6),o.push(()=>{for(let r of[-3,-1.8,4])for(let i of[-1,1])u.wheel((a,o,s)=>e(t+r+s,o,n+i*.95+a),0,0,.5,.35)});x(e,-5,60,-14,28,7)}function D(){let e=S(_,v,45,14),t=`#a9dcc2`,n=`#7fc4a3`,r=2.9,i=(t,n,r,i)=>{for(let a=Math.round((n-t)/4.6),o=0;o<a;o++){let s=t+(n-t)*(o+.12)/a,c=t+(n-t)*(o+.88)/a,l=e(0,0,0),u=e(0,0,i);d([e(s,.25,r),e(c,.25,r),e(c,2.35,r),e(s,2.35,r)],hl,[u[0]-l[0],0,u[2]-l[2]],`GLASSWALL`,1,.66)}};for(let[t,n,i,a]of[[-43.4,23,-3,14.6],[-53,10.3,-15.2,-2.9],[10.3,14.2,-11.5,-3]])f(Hl(e,t,n,i,a,-1),Hl(e,t,n,i,a,r),`#ecd9a0`),f(Hl(e,t-.25,n+.25,i-.25,a+.25,2.85),Hl(e,t-.25,n+.25,i-.25,a+.25,3.1999999999999997),pl),d(Hl(e,t-.25,n+.25,i-.25,a+.25,3.1999999999999997),`#8b9196`,Il),d(Hl(e,t-.25,n+.25,i-.25,a+.25,2.85),pl,Ll),x(e,t,n,i,a,6.5),b(e,(t+n)/2,(i+a)/2,n-t,a-i);i(-43,23,14.64,1),i(-52,-34,-15.24,-1),i(-28.5,-13,-15.24,-1),i(-7.5,10,-15.24,-1),i(11,22.5,-3.04,-1);for(let[t,n,r,i]of[[-53,-40.2,-16,-3],[-25.6,-12.2,-15.8,-8.4],[-2.3,10.4,-15.9,-3],[-36.2,-25,-.8,11.5],[-20.8,-1.2,-.4,11.6],[1,12.6,-.4,11.6],[14.8,20,2.8,7.6]]){let a=Hl(e,t,n,r,i,3.1799999999999997),o=Math.min(n-t,i-r)/2,s=(t+n)/2,c=(r+i)/2,l=3.1799999999999997+o*.46,u=e(Math.min(s,t+o),l,Math.min(c,r+o)),p=e(Math.max(s,n-o),l,Math.max(c,i-o)),m=n-t>i-r,h=(e,t)=>zl([e[0],e[2]],[t[0],t[2]])/2.4,g=e(s,l-9,c);for(let[e,t,n,r]of m?[[0,1,p,u],[1,2,p],[2,3,u,p],[3,0,u]]:[[0,1,u],[1,2,p,u],[2,3,p],[3,0,u,p]]){let i=[a[e],a[t],n,...r?[r]:[]],s=[0,1,2].map(e=>i.reduce((t,n)=>t+n[e],0)/i.length-g[e]);d(i,`#c65a55`,s,`TIN`,h(a[e],a[t]),o/2.4)}f(Hl(e,t,n,r,i,2.96),a,pl)}for(let t of[[[14.6,-15.2],[22.8,-15.2],[22.8,-4],[14.6,-4]],[[22.2,-38],[26,-38],[21.4,-15.3],[15.8,-15.3]]]){let r=n=>t.map(([t,r])=>e(t,n,r));f(r(2.6),r(2.75),`#d9ece1`),d(r(2.75),`#cfe6da`,Il),d(r(2.6),pl,Ll);for(let[r,i]of t)p(e,r+(r<19?.25:-.25),-.5,i+(i<-14&&i>-16?.2:0),.16,3.1,.16,n);x(e,Math.min(...t.map(e=>e[0])),26,t[0][1],t[2][1],4)}let a=(e,t,n,r,i,a,o,s)=>{for(let s of[-1,1]){let c=e(t,a,0),l=e(t,i,s*r);d([l,e(n,i,s*r),e(n,a,0),c],o,[l[0]-c[0],2,l[2]-c[2]],`TIN`,(n-t)/2.4,r/2.4)}for(let o of[t,n]){let c=e(o,i,0),l=e((t+n)/2,i,0);d([e(o,i,-r),e(o,i,r),e(o,a,0)],s,[c[0]-l[0],0,c[2]-l[2]])}};a(e,-40.2,-2.4,2.6,3.4,4.8,t,pl);for(let i of[-31.4,-10.2]){a((t,n,r)=>e(i+r,n,t),-19.4,-8.4,2.7,r,5.199999999999999,t,`#58ad8c`);for(let t of[-1,1])for(let r of[-19,-15.6])p(e,i+t*2.3,-.6,r,.24,3.5,.24,n);x(e,i-3,i+3,-19,-9,6.5)}s.push(()=>{for(let[r,i,a]of[[-26.3,-22.8,17],[-19.2,-1,18.6],[3.9,8.6,17.2],[14.4,18.7,18.3]]){p(e,(r+i)/2,2.55,(14.5+a)/2,i-r,.14,a-14.5,t);for(let t of[r+.2,i-.2])p(e,t,-.5,a-.2,.16,3.05,.16,n)}})}function O(){let e=S(_,v,55,15),[t,r,i,a]=[25.5,60,-20.6,9.9],o=7.4,s=(t+r)/2,c=Hl(e,t,r,i,a,-1),u=c.map(e=>[e[0],e[2]]),p=u.map((e,t)=>{let n=u[(t+1)%4],r=zl(e,n);return{a:e,b:n,len:r,n:[(n[1]-e[1])/r,-(n[0]-e[0])/r]}});f(c,Hl(e,t,r,i,a,o),`#cdd3d3`,`HANGAR`);for(let n of[-1,1]){let o=n<0?t-.3:r+.3;d([e(o,7.3500000000000005,i-.3),e(s,8.3,i-.3),e(s,8.3,a+.3),e(o,7.3500000000000005,a+.3)],`#a9b5b8`,[0,1,0],`SEAM`,(r-t)/4.8,(a-i)/2.4)}for(let n of[i,a]){let i=e(0,0,n),a=e(0,0,0);d([e(t,o,n),e(r,o,n),e(s,8.280000000000001,n)],`#cdd3d3`,[i[0]-a[0],0,i[2]-a[2]])}for(let t of[39.7,45.2])for(let n of[-17.3,-6.8,7])h(e,t,n,.7,7.9,8.75,8,pl);l.push({loop:u,floorY:e(0,0,0)[1],Htop:e(0,o,0)[1],front:Yl(n,p)}),x(e,t,r,i,a,9.4),b(e,s,(i+a)/2,r-t,a-i)}function k(){let e=S(6535.9,-6705.7,4,3),t=(t,n)=>Hl(e,-3.7*t,3.7*t,-3*t,3*t,n),n=e=>e.map(e=>[e[0],e[2]]);f(t(1,-1),t(1,7.3),`#e4e2da`),f(t(1.04,7.1),t(1.04,7.5),pl),f(t(1,7.5),t(1,9.9),hl,`GLASSWALL`),d(t(1.1,9.9),`#8d9292`,Ll),f(t(1.1,9.9),t(1.1,10.5),pl),d(t(1.1,10.5),`#62686b`),o.push(()=>{t(1.02,7.5).forEach((e,n)=>m((...e)=>e,e,t(1.02,9.9)[n],.1,pl));for(let t of[-2,1.4])m(e,[t,10.5,.8],[t,12,.8],.04,wl);p(e,0,0,3.02,1,2.1,.06,gl)}),b(e,0,0,7.4,6),x(e,-3.7,3.7,-3,3,12);let[r,i,a]=e(0,10.5,0);c.push([r,a,i,n(t(1.1,0)),3.3],[r,a,i+1.5,2])}}var Wl={A:[[[0,0],[.3,1],[.6,0]],[[.12,.35],[.48,.35]]],B:[[[0,0],[0,1],[.45,1],[.57,.77],[.45,.54],[0,.54]],[[.45,.54],[.6,.28],[.45,0],[0,0]]],1:[[[.1,.75],[.35,1],[.35,0]]],2:[[[0,.8],[.15,1],[.45,1],[.6,.78],[0,0],[.6,0]]],3:[[[0,1],[.58,1],[.25,.6],[.5,.55],[.6,.3],[.45,0],[.15,0],[0,.15]]],4:[[[.45,0],[.45,1],[0,.3],[.6,.3]]],5:[[[.55,1],[.05,1],[0,.55],[.4,.6],[.6,.33],[.45,0],[.15,0],[0,.12]]]},Gl=(e,t)=>(n,r,i,a,o,s=.42)=>{let c=e.n;for(let[c,l,u]of[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]){let[d,,f]=n(r+c*(a/2+(u?0:.45)),0,i+l*(o/2+(u?0:.45)));e.pos.push(d,t(d,f)+.12,f),e.col.push(.03,.03,.035,u?s:0),e.out.push(0,0),e.n++}for(let[t,n,r,i]of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])e.idx.push(c+t,c+n,c+r,c+t,c+r,c+i)};function Kl(e,t,n,r,i,{decal:a,fine:o,served:s}){let{face:c,box:l,bar:u,drum:d,wheel:f,hull:p}=Vl(e,t),m=[],h=[],g=Gl(a,r),{bridges:_,lanes:v,stands:y,paint:b}=qs[n],[x,S,C]=Tl[n],w=Bl(x,0,S,C);function T(e,t,n,r){for(let a=Math.floor((e-r)/16);a<=Math.floor((e+r)/16);a++)for(let e=Math.floor((t-r)/16);e<=Math.floor((t+r)/16);e++)i.set(a+`,`+e,Math.max(n,i.get(a+`,`+e)||0))}function E(e,t,n,i,a=.09){let o=e.flatMap((t,n)=>{let i=e[n+1];if(!i)return[t];let a=Math.ceil(zl(t,i)/7)||1,o=e=>[t[0]+(i[0]-t[0])*e/a,t[1]+(i[1]-t[1])*e/a],s=[0,a].map(e=>r(...o(e))),c=Array.from({length:a},(e,t)=>o(t));return c.every((e,t)=>Math.abs(r(...e)-s[0]-(s[1]-s[0])*t/a)<.02)?[t]:c}),s=o.map((e,i)=>{let[s,c]=[[o[i-1]??e,e],[e,o[i+1]??e]].map(([e,t])=>{let n=zl(e,t)||1;return[(t[1]-e[1])/n,(e[0]-t[0])/n]}),l=s[0]+c[0],u=s[1]+c[1],d=Math.max(.5,(l*l+u*u)/(Math.hypot(...s)+Math.hypot(...c)||1));return[t,n].map(t=>{let n=e[0]+l*t/d,i=e[1]+u*t/d;return[n,r(n,i)+a,i]})});for(let e=1;e<s.length;e++)c([s[e-1][0],s[e-1][1],s[e][1],s[e][0]],i)}let D=(e,t,n,r,i)=>E([e,t],-n,n,r,i),O=(e,t)=>e.slice(1).flatMap((n,r)=>{let i=e[r],a=zl(i,n),o=Math.round(a/t);return Array.from({length:o},(e,t)=>[i[0]+(n[0]-i[0])*(t+.5)/o,i[1]+(n[1]-i[1])*(t+.5)/o,(n[1]-i[1])/a,(i[0]-n[0])/a])}),k=(e,t)=>{let[n,,r]=w(e,0,t);return[n,r]};for(let[e,t,i]of El[n]){let[n,a]=k(e,t),s=r(n,a),c=Bl(n,s,a,C);d(c,0,0,.3,-.4,i,8,`#c9cfd2`,.16),l(c,0,i-.25,0,2.6,.2,.3,wl),o.push(()=>{for(let e of[-1.1,-.4,.4,1.1])l(c,e,i-.1,.25,.5,.5,.35,pl);l(c,0,0,0,1,.5,1,`#c9c4b6`)}),T(n,a,s+i+1,1.5),h.push([n,a,s+i+1])}if(n===`sxm`)for(let e of[.6,9.6])D(k(-112,e),k(114,e),.1,pl);let A=(e,t,n,r,i,a,o)=>{let s=(t,n,r=0)=>[e(-a-r,n-r,t),e(a+r,n-r,t),e(a+r,n+o+r,t),e(-a-r,n+o+r,t)];p(s(t,r),s(n,i),pl,null);let c=Math.round((n-t)/3.2);for(let e=0;e<=c;e++){let a=e/c,o=t+(n-t)*a,l=r+(i-r)*a;p(s(o-.09,l,.07),s(o+.09,l,.07),`#cdd5d8`,null)}},j=[`A1`,`A3`,`A4`];for(let[e,t,n]of _){let i=r(...t),[a,s]=Object.entries(y).find(([,e])=>zl(e.at(-1),n)<31),c=j.includes(a),m=Bl(e[0],i,e[1],Rl(e,t)),h=zl(e,t),g=Rl(e,t),_=c?n:[t[0]-19.2*Math.sin(g),t[1]+19.2*Math.cos(g)],v=Bl(t[0],i,t[1],Rl(t,_)),b=zl(t,_),x=4.3,S=3.35;A(m,-9.5,h,4.8,x,1.5,2.6),A(v,0,b,x,3.45,1.75,2.75);for(let[e,t]of[[m,h],[v,b]])for(let n=0;n<t+4;n+=4){let[t,,r]=e(0,0,n);T(t,r,i+x+3.5,3)}l(v,0,1.1,b-3.5,.9,2.35,1.1,ml),l(v,0,.9,b-3.5,2.6,.3,.7,Sl);let C=Bl(_[0],i,_[1],c?Rl(s.at(-1),s.at(-2)):g+Math.PI/2);l(C,-.3,S,0,3.5,3,3.8,pl),l(C,1.5,S,0,.14,2.9,3,gl);for(let e of[-1.93,1.93])l(C,-.2,4.55,e,3,1,.05,hl);let w=Bl(t[0],i,t[1],0);d(w,0,0,2.3,3.9499999999999997,7.3,12,pl),d(w,0,0,2.5,7.3,7.55,12,ml),d(w,0,0,.6,-.6,3.9499999999999997,8,`#c9cfd2`,.6,null),o.push(()=>{for(let e of[-.95,.95])f(v,e,b-3.5,.62,.42);let e=5.4,t=3.5500000000000003,n=b-6-e,r=(t,r,i)=>v(t,i,n+e*r);for(let e=0;e<16;e++){let n=t*(e+1)/16;p([r(1.95,e/16,n-.12),r(2.95,e/16,n-.12),r(2.95,(e+1)/16,n-.12),r(1.95,(e+1)/16,n-.12)],[r(1.95,e/16,n),r(2.95,e/16,n),r(2.95,(e+1)/16,n),r(1.95,(e+1)/16,n)],wl)}for(let r of[1.95,2.95]){u(v,[r,.95,n],[r,4.5,n+e],.04,wl);for(let i of[0,.5,1])u(v,[r,t*i-.2,n+e*i],[r,t*i+.95,n+e*i],.04,wl)}l(v,2.35,3.43,n+e+.55,1.3,.12,1.2,wl)})}function M(e,t,n){let i=Pl[t?`prop`:`jet`](n),a=Fl[t?`prop`:`jet`],s=(t,n)=>{let[i,a,o]=e(t,0,n);return r(i,o)-a},c=(t,n)=>{let r=s(t,n);return(t,n,i)=>e(t,n+r,i)},m=(e,t)=>{let n=c(e,t);l(n,e,0,t,.42,.06,.42,xl),d(n,e,t,.16,.06,.4,6,Cl,.09,null),d(n,e,t,.09,.4,.56,6,pl,.062,null),d(n,e,t,.062,.56,.74,6,Cl,.03)},h=(t,n,r)=>{let i=c(t,n);if(g(e,t,n,1.9,2.6),l(i,t,.42,n,1.7,.14,2.4,wl),r===0)l(i,t,.56,n,1.5,1.35,1.5,`#c7ced2`),l(i,t,.56,n+.76,1.3,1.15,.04,`#33566e`);else if(r===1)l(i,t,.56,n,1.6,.8,2.1,`#3f6a85`);else for(let e=0;e<6;e++)l(i,t-.4+e%2*.8,.56+(e>3?.34:0),n-.75+(e%4>>1)*1.1,.62,.34,.85,[`#27364a`,`#6d2b27`,`#3a3d40`,`#8a6a38`][(e*3+1)%4]);o.push(()=>{for(let e of[-.72,.72])for(let r of[-.85,.85])f(i,t+e,n+r,.24,.16);u(i,[t,.45,n-1.2],[t,.4,n-1.75],.04,gl)})},_=(t,n)=>{let r=c(6.2,t),i=n-s(6.2,t);g(e,6.2,t,5.4,2.1),l(r,6.4,.45,t,4.6,.55,1.8,Sl),l(r,8.2,1,t-.5,1,.85,.75,Sl),l(r,8.2,1.4,t-.5,1.02,.4,.77,hl);let a=(e,n)=>[r(e,n,t+.05),r(e,n,t+.95)],[d,m]=a(8.4,1.05),[h,_]=a(2.2,i),[v,y]=a(8.4,1.22),[b,x]=a(2.2,i+.17);p([d,m,_,h],[v,y,x,b],gl,`#2d3033`),u(r,[5,1,t+.5],[4.4,(1.05+i)/2+.1,t+.5],.09,wl),o.push(()=>{for(let e of[4.6,8.2])for(let n of[-.85,.85])f(r,e,t+n,.42,.3);for(let e of[.05,.95])u(r,[8.4,1.62,t+e],[2.5,i+.5,t+e],.03,Sl);l(r,5.4,(1.05+i)/2+.3,t+.5,.5,.38,.62,`#6d2b27`)})},v=(t,n)=>{let r=c(t,n);g(e,t,n,1.5,2.5),l(r,t,.4,n,1.35,1,2.2,`#d8d5c9`),l(r,t,1.4,n,1.2,.16,2,Sl),l(r,t+.69,.55,n,.03,.65,1.5,gl),o.push(()=>{for(let e of[-.62,.62])for(let i of[-.75,.75])f(r,t+e,n+i,.3,.2);u(r,[t,.45,n+1.1],[t,.25,n+1.9],.04,gl),u(r,[t-.7,.9,n],[t-1.6,.08,n+.6],.035,xl)})};if(t)h(5.8,i+4.2,2),v(3.6,i-6.4),o.push(()=>{for(let[e,t]of[[-11,i-.4],[11,i-.4],[0,i+10.6],[-4.6,i-4],[4.6,i-4]])m(e,t)});else{_(i-12.5,2.65),_(i+7.4,2.95),v(5.4,i-17.2),[1,0,0,2].forEach((e,t)=>h(11.2,i+9+t*3.5,e));let t=c(11.2,i+24);g(e,11.2,i+24,1.9,3),l(t,11.2,.35,i+23.9,1.5,.65,2.6,pl),l(t,11.2,1,i+23.5,1.42,.85,1.1,pl),l(t,11.2,1.35,i+23.5,1.46,.42,1.14,hl),o.push(()=>{for(let e of[-.7,.7])for(let n of[23.1,24.8])f(t,11.2+e,i+n,.34,.24);u(t,[11.2,.45,i+22.6],[11.2,.45,i+21.2],.04,gl),l(t,11.2,1.85,i+23.5,.24,.18,.24,Cl)});let n=c(0,i-25);g(e,0,i-25,3,4.6,.5),l(n,0,.45,i-25,2.7,.75,4.4,Sl),l(n,0,1.2,i-26.3,2.2,.9,1.35,Sl),l(n,0,1.5,i-26.3,2.24,.45,1.39,hl),l(n,0,1.2,i-23.7,2.5,.2,1.6,gl),u(e,[0,.6+s(0,i-25),i-22.8],[0,.45,i-15.1],.09,pl),o.push(()=>{for(let e of[-1.28,1.28])for(let t of[-26.4,-23.6])f(n,e,i+t,.55,.42);l(n,0,2.1,i-26.3,.34,.22,.34,Cl);for(let[e,t]of[[-19.6,i+1.6],[19.6,i+1.6],[0,i+23],[-7.6,i-10],[7.6,i-10]])m(e,t);let e=c(10.6,i+5.6);l(e,10.6,.35,i+5.6,1.2,.6,2,`#b8322a`),d(e,10.6,i+5.6,.45,.95,1.25,8,wl);for(let t of[-.55,.55])for(let n of[-.7,.7])f(e,10.6+t,i+5.6+n,.24,.16);u(e,[10,.1,i+5.6],[7.4,.1+s(7.4,i+3.4)-s(10.6,i+5.6),i+3.4],.06,xl)})}o.push(()=>{for(let[t,n,r]of a)for(let a of[-1,1])l(e,t,Math.max(0,s(t,i+n)),i+n+a*(r+.14),.55,.16,.2,Sl)})}function N(e,t,n,i,a=!1){let o=Rl(e,t),c=r(...e),l=Bl(e[0],c,e[1],o,n);m.push({x:e[0],y:c,z:e[1],angle:o,scale:n,color:i,prop:a}),s&&M(Bl(e[0],c,e[1],o),a,n);for(let e of[3,12,23,30]){let[t,,r]=l(0,0,e);T(t,r,c+n*(e===30?12.5:6.6),(e===12?18:5)*n)}}if(n===`sxm`){for(let[e,t]of[`#318bb6`,`#df5935`,`#214d75`].entries()){let n=y[j[e]].at(-1),r=y[j[e]].at(-2),i=_.find(([,,e])=>zl(e,n)<31)[2],a=Bl(i[0],0,i[1],Rl(n,r)),[o,,s]=a(3.8,0,0),[c,,l]=a(3.8,0,10);N([o,s],[c,l],1,t)}for(let e of[`B3`,`C8`]){let[t,n]=y[e];N(n,t,.53,`#125583`,!0)}}else{D(k(-20,-23.5),k(-20,-15.4),9.8,`#9fcdb6`,.07);let[e,t]=[.569,.822],n=e=>Pl.prop(e)-.5;for(let[r,i,a,o]of[[6428.8,-6688,.65,`#dc582d`],[6526.5,-6658,.67,`#2782a0`],[6575.5,-6643,.48,`#162c52`],[6477,-6673]]){for(let n of[-1.6,0,1.6])D([r-e*6.5-t*n,i-t*6.5+e*n],[r+e*6.5-t*n,i+t*6.5+e*n],.82,`#b3b9b6`,.07);a&&N([r+e*n(a),i+t*n(a)],[r-e*30,i-t*30],a,o,!0)}}return o.push(()=>{I(),P(),n===`sxm`&&s&&F()}),{fleet:m,masts:h};function P(){for(let e of b.lane??v)E(e,-.15,.15,_l);if(!b.lane)for(let e of Object.values(y))E(e,-.2,.2,bl,.08),E(e,-.12,.12,_l,.1);for(let e of b.edge??[])E(e,-.24,-.08,_l),E(e,.08,.24,_l);for(let e of b.white??[])E(e,-.1,.1,vl);for(let e of b.red??[])E(e,-.14,.14,yl);for(let e of b.dash??[])O(e,3).forEach(([e,t,n,r],i)=>D([e+r*1.5,t-n*1.5],[e-r*1.5,t+n*1.5],.15,i%2?vl:yl));for(let e of b.hold){for(let t of[0,.6])E(e,t,t+.3,_l,.1);for(let[t,n,r,i]of O(e,1.8))for(let e of[1.2,1.8])D([t+r*e+i*.45,n+i*e-r*.45],[t+r*e-i*.45,n+i*e+r*.45],.15,_l,.1)}for(let e of b.seam??[])E(e,-.05,.05,bl,.08);for(let[e,t,n]of b.ring)E(Array.from({length:25},(r,i)=>[e+n*Math.cos(i*Math.PI/12),t+n*Math.sin(i*Math.PI/12)]),-.05-n*.03,.05+n*.03,n>2?_l:yl);for(let e of b.teeth??[]){E(e,-.12,.12,_l);for(let[t,n,r,i]of O(e,7))D([t,n],[t+r*3.8,n+i*3.8],.25,_l)}if(n!==`sxm`)return;for(let[e,t]of b.pit)D([e-1,t],[e+1,t],1,`#a5a49d`,.08),D([e-.7,t],[e+.7,t],.7,`#6c6e6c`,.1);for(let e=45.6;e<65;e+=5.1)D(k(-186,e),k(106,e),.04,bl,.08);for(let e=-184;e<106;e+=5)D(k(e,40),k(e,66),.04,bl,.08);for(let[e,t,n]of[[-118,1,9],[-81.7,1,9],[-56.6,1,9],[-30.7,1,9],[101.3,20,31]])for(let r=t;r<=n;r+=1.1)D(k(e-2,r),k(e+2,r),.27,vl);let e=[[-5,.5],[-5.3,26],[5,20],[17,9.5],[17.5,2]];for(let[,[t,n]]of _){let r=(t-x)*Math.cos(C)+(n-S)*Math.sin(C),i=(n-S)*Math.cos(C)-(t-x)*Math.sin(C),a=([e,t])=>k(r+e,i+t);E([...e,e[0]].map(a),-.1,.1,yl);for(let t of[-1,1])for(let n=-32;n<32;n+=1.9){let r=e.flatMap(([r,i],a)=>{let[o,s]=e[(a+1)%5],c=r+t*i-n,l=o+t*s-n;return c*l<0?[[r+(o-r)*c/(c-l),i+(s-i)*c/(c-l)]]:[]});r.length===2&&D(...r.map(a),.11,yl)}}for(let[e,t,n]of b.plate){let r=y[n],[i,a]=[r.at(-1)[0]-r[0][0],r.at(-1)[1]-r[0][1]].map((e,t,n)=>e/Math.hypot(...n)),o=n[0]===`A`,s=(n,r)=>[e+i*r-a*n,t+a*r+i*n];o&&D(s(0,-2.5),s(0,2.5),1.9,_l,.1),[...n].forEach((e,t)=>{for(let n of Wl[e])E(n.map(([e,n])=>s((e-.3)*2.6+(t?.95:-.95),(n-.5)*3.6)),-.17,.17,o?xl:_l,.13)})}}function F(){let e=(e,t,n=0)=>Bl(e,r(e,t),t,C+n),t=(e,t)=>{l(e,0,.28,0,2.6,.16,1.7,`#b4bab7`),l(e,0,0,0,2.1,.28,1.4,xl),t&&l(e,0,.44,0,2.3,t,1.6,t>1?pl:`#b9b7ae`)};g(e(-541,-267),0,0,17,6);for(let n=0;n<7;n++)t(e(-547.7+n%4*4.1,n<4?-265.7-n%4*.55:-268.6-n%4*.55),1.6);for(let n=0;n<8;n++)t(e(-464+n%4*3.9,n<4?-275.2-n%4*.6:-271.6-n%4*.6),n%3?.5:0);for(let n=0;n<24;n++)t(e(-617+n%6*4.6+n*7%5*.3,-256+Math.floor(n/6)*3.9-n%6*.5,(n*13%7-3)*.14));for(let t=0;t<9;t++){let n=e(-393.5+t*.55,-295.6+t*2.66),r=t===7?`#7d2f2f`:pl,i=[3.6,3.4,3.6,6.4,4.6,4.2,4.2,5,4.2][t];g(n,0,0,i+.6,2.4),l(n,0,.4,0,i,.75,1.85,r),l(n,-.25*i,1.15,0,i*.42,.75,1.75,r),l(n,-.25*i,1.3,0,i*.43,.45,1.79,hl),i>4.5&&l(n,.24*i,1.15,0,i*.5,1,1.85,r);for(let e of[-.32,.32])l(n,e*i,0,0,.6,.6,1.9,xl)}}function I(){for(let e of Xl(n,(e,t)=>i.has(Math.floor(e/16)+`,`+Math.floor(t/16)))){let t=(e,t,n,i,a)=>{let o=r(...e),s=r(...t),l=zl(e,t),u=[(t[1]-e[1])/l,0,-(t[0]-e[0])/l];for(let r of[-1,1])c([[e[0],o+n,e[1]],[t[0],s+n,t[1]],[t[0],s+i,t[1]],[e[0],o+i,e[1]]],a,u.map(e=>e*r))};for(let[n,r]of e.entries()){let i=e[n+1]??e[n-1],a=.08/zl(r,i);if(t(r,[r[0]+(i[0]-r[0])*a,r[1]+(i[1]-r[1])*a],-.2,2.4,ml),n%4==0&&n<e.length-1)for(let[i,a]of[[.3,.36],[1.25,1.31],[2.14,2.26]])t(r,e[Math.min(e.length-1,n+4)],i,a,wl)}}}}var ql=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*a)/(i*i+a*a||1)));return Math.hypot(e-n[0]-i*o,t-n[1]-a*o)};function Jl(e,{a:t,b:n,n:r}){let{aprons:i,lanes:a}=qs[e],o=[...a,...i.map(e=>[...e,e[0]])],s=e=>Math.min(...o.flatMap(i=>i.slice(1).map((a,o)=>ql((t[0]+n[0])/2+r[0]*e,(t[1]+n[1])/2+r[1]*e,i[o],a))));return s(-8)-s(8)}function Yl(e,t){let n=t.map(t=>t.len<16?-1/0:Jl(e,t)),r=Math.min(8,Math.max(...n)-.01);return n.map(e=>e>r)}function Xl(e,t){let{aprons:n,lanes:r,stands:i,bridges:a,runway:[o,s]}=qs[e],c=zl(o,s),l=[(s[0]-o[0])/c,(s[1]-o[1])/c],u=[...r,...Object.values(i),...a],d=(e,t)=>n.some(n=>n.reduce((r,i,a)=>{let o=n[(a+1)%n.length];return i[1]>t!=o[1]>t&&e<i[0]+(t-i[1])/(o[1]-i[1])*(o[0]-i[0])?!r:r},!1)),f=[];for(let e of n)for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length],a=zl(r,i),s=Math.max(1,Math.round(a/3)),c=[(i[1]-r[1])/a,-(i[0]-r[0])/a],p=[(r[0]+i[0])/2,(r[1]+i[1])/2];if(d(p[0]+c[0]*1.5,p[1]+c[1]*1.5)&&(c=[-c[0],-c[1]]),Math.sign((e=>(e[1]-o[1])*l[0]-(e[0]-o[0])*l[1])(p))*(c[1]*l[0]-c[0]*l[1])<.5)continue;let m=null;for(let e=0;e<=s;e++){let n=r[0]+(i[0]-r[0])*e/s+c[0]*2,a=r[1]+(i[1]-r[1])*e/s+c[1]*2;t(n,a)||d(n,a)||u.some(e=>e.some((t,r)=>r&&ql(n,a,e[r-1],t)<14))?m=null:(m||f.push(m=[]),m.push([n,a]))}}return f.filter(e=>e.length>5)}var Zl=new URL(new URL(`town-DWdlYXNK.json`,import.meta.url).href,``+import.meta.url).href,Ql=e=>new URL(Object.assign({"./tex/bark-n.webp":Zc,"./tex/bark.webp":Qc,"./tex/canopy.webp":$c,"./tex/cumulus.webp":el,"./tex/detail.webp":tl,"./tex/env.webp":nl,"./tex/facade-m.webp":rl,"./tex/facade-n.webp":il,"./tex/facade.webp":al,"./tex/foam.webp":ol,"./tex/sand.webp":sl,"./tex/sky.webp":cl,"./tex/veg.webp":ll,"./tex/water.webp":ul,"./tex/waves.webp":dl})[`./tex/${e}.webp`],import.meta.url).href,$l=e=>fl.cells[e][0],eu=e=>fl.cells[e],tu=Math.PI/180,nu={sxm:{caps:[`#b5583b`,`#a64a30`,`#c26a4b`,`#9d4a36`],accent:[`#2e8f91`,`#2c6a4f`,`#264a73`,`#c9573a`,`#f4f1ea`,`#d9a432`]},sfg:{caps:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#3f6f8f`,`#8c9298`,`#7a2f27`],accent:[`#2f6f55`,`#1f5c8b`,`#b8432f`,`#e6b422`,`#f3efe6`,`#2a8f8a`,`#d9622b`]}},ru=(e,t=0,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function iu(e){let t=Math.floor(e*4294967296)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var au=(e,t)=>e[Math.floor(t()*e.length)%e.length],ou=(...e)=>{let t=e.map($l);for(;t.length<4;)t.push(t[t.length-1]);return t[0]+32*t[1]+1024*t[2]+32768*t[3]},su=(e,t)=>new a(e).offsetHSL(0,(t()-.5)*.05,(t()-.5)*.05);function cu(e,t){let n=e.dx/2,r=e.dz/2,i=new Map,a=(a,o)=>{let s=a*100003+o,c=i.get(s);return c===void 0&&i.set(s,c=t(e.x0+a*n,e.z0+o*r)),c},o=(t,i)=>{let o=(t-e.x0)/n,s=(i-e.z0)/r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=a(c,l),p=a(c+1,l),m=a(c,l+1),h=a(c+1,l+1);return u+d<=1?f+u*(p-f)+d*(m-f):h+(1-u)*(m-h)+(1-d)*(p-h)};return o.sx=n,o.sz=r,o.x0=e.x0,o.z0=e.z0,o}function lu(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[i],[s,c]=t[r];o>e[1]!=c>e[1]&&e[0]<a+(e[1]-o)/(c-o)*(s-a)&&(n=!n)}return n}var uu=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0)/2;function du(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[(r[1]-a[1])/s,-(r[0]-a[0])/s],u=[(o[1]-r[1])/c,-(o[0]-r[0])/c],d=l[0]+u[0],f=l[1]+u[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=t/Math.max(.35,d*l[0]+f*l[1]);return[r[0]-d*m,r[1]-f*m]})}function fu(){let e={pos:[],nor:[],uv:[],col:[],acc:[],cel:[],idx:[]},t=0,n=(n,r,i,a,o)=>(e.pos.push(n[0],n[1],n[2]),e.nor.push(r[0],r[1],r[2]),e.uv.push(i[0],i[1]),e.col.push(a.tint.r,a.tint.g,a.tint.b),e.acc.push(a.accent.r,a.accent.g,a.accent.b,o),e.cel.push(a.cells,a.seed),t++);return{a:e,poly:(t,r,i,a,o)=>{let[s,c,l]=t,u=(c[1]-s[1])*(l[2]-s[2])-(c[2]-s[2])*(l[1]-s[1]),d=(c[2]-s[2])*(l[0]-s[0])-(c[0]-s[0])*(l[2]-s[2]),f=(c[0]-s[0])*(l[1]-s[1])-(c[1]-s[1])*(l[0]-s[0]),p=Math.hypot(u,d,f);if(p<1e-6)return;u/=p,d/=p,f/=p;let m=u*o[0]+d*o[1]+f*o[2]<0;m&&(u=-u,d=-d,f=-f);let h=t.map((e,t)=>n(e,[u,d,f],r[t],a,i[t]));for(let n=1;n<t.length-1;n++)e.idx.push(h[0],h[m?n+1:n],h[m?n:n+1])}}}var pu=150,mu=520;function hu(e,t){let{key:n,B:r,groundAt:i,eyes:o,inland:s,props:c,roofs:l,decal:u}=t,[d,f,p,m,h,g,_,v,y,b,x,S,C,w,T]=e,E=[];for(let t=15;t<e.length;t+=2)E.push([e[t],e[t+1]]);let D=nu[n],O=iu(ru(g*.37,_*.41,d)),k=Math.cos(v),A=Math.sin(v),j=4*y*b*x/100,M=x>=(d>=2?94:86),N=(e,t,n)=>[g+e*k-n*A,t,_+e*A+n*k],P=uu(E)>0?E:E.slice().reverse(),F,I;M?(F=[[-y,-b],[y,-b],[y,b],[-y,b]].map(([e,t])=>[g+e*k-t*A,_+e*A+t*k]),I=[T,S,w,C]):(F=P,I=F.map(()=>0));let ee=F.map((e,t)=>{let n=F[(t+1)%F.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1e-6;return{a:e,b:n,len:r,n:[(n[1]-e[1])/r,-(n[0]-e[0])/r],clear:I[t],long:M?Math.abs((n[0]-e[0])*k+(n[1]-e[1])*A)>r*.7:r>6}}),te=1e9,ne=-1e9,re=(e,t)=>{let n=i(e,t);n<te&&(te=n),n>ne&&(ne=n)};for(let e of ee)for(let t=0,n=Math.max(1,Math.ceil(e.len/2));t<=n;t++)re(e.a[0]+(e.b[0]-e.a[0])*t/n,e.a[1]+(e.b[1]-e.a[1])*t/n);let ie=F.map(e=>e[0]),ae=F.map(e=>e[1]);for(let e=Math.ceil((Math.min(...ie)-i.x0)/i.sx)*i.sx+i.x0;e<Math.max(...ie);e+=i.sx)for(let t=Math.ceil((Math.min(...ae)-i.z0)/i.sz)*i.sz+i.z0;t<Math.max(...ae);t+=i.sz)lu([e,t],F)&&re(e,t);re(g,_);let L=Math.max(te+(ne-te)*.5+.15,ne-1.5),oe=te-.5,R;R=d===2?`terminal`:d===3?`hangar`:d===4?`shed`:p===4?`chapel`:n===`sxm`?d===1&&j>300?`resort`:d===1||p===3&&j>200?`villa`:p===1?`restaurant`:p===2?`shop`:p===6||j>900&&f<10?`shed`:j>650?`block`:j>170?`villa`:`cottage`:d===1||p===3?`guesthouse`:p===1?`restaurant`:p===2?`shop`:p===6?`shed`:j>600?`block`:j>230&&O()<.35?`guesthouse`:`creole`;let se=1e9,ce=L+f/2;for(let e=0;e<o.length;e+=3)se=Math.min(se,(o[e]-g)**2+(o[e+1]-ce)**2+(o[e+2]-_)**2);se=Math.sqrt(se);let z=d>=2||se<pu?0:se<mu?1:2,le=new a(`#`+e.coat[0]),ue=su(au(D.accent,O),O),de=Math.floor(O()*90)+1,B=(e,t=le,n=ue)=>({cells:ou(...e),tint:t,accent:n,seed:de,tw:eu(e[0])[1],th:eu(e[0])[2]}),fe=B([`PLINTH`],le.clone().multiplyScalar(.88)),V=B([`TRIM`],new a(`#ffffff`)),H=(...e)=>r.poly(...e),pe=[0,1,0],me=(e,t,n,r,{vt:i=r.th,ao0:a=1,ao1:o=1,u0:s=0,v0:c=0}={})=>{let l=Math.max(1,Math.round(e.len/r.tw));H([[e.a[0],t,e.a[1]],[e.b[0],t,e.b[1]],[e.b[0],n,e.b[1]],[e.a[0],n,e.a[1]]],[[s,c],[s+l,c],[s+l,c+(n-t)/i],[s,c+(n-t)/i]],[a,a,o,o],r,[e.n[0],0,e.n[1]])},U=(e,t,n,r)=>H(e,e.map(r),e.map(()=>1),t,n),ge=R===`hangar`||R===`terminal`?1:Math.max(1,Math.floor(f/2.9+.3)),_e=R===`hangar`||R===`terminal`?f:Math.min(3.4,Math.max(2.7,f/ge)),W=L+ge*_e,ve={resort:[`ARCADE`,`ARCADE`,`W3`,`ARCADE`],block:p===2?[`SHOP`,`SHOP`,`W4`,`W1`]:[`W1`,`W4`,`W2`,`W1`],villa:[`W3`,`W1`,`W2`,`W1`],cottage:[`W2`,`W1`,`W2`,`W3`],shop:[`SHOP`,`SHOP`,`W4`,`SHOP`],restaurant:[`W4`,n===`sfg`?`CRE3`:`W3`,`W4`,`W2`],creole:[`CRE1`,`CRE2`,`CRE1`,`CRE3`],guesthouse:[`CRE1`,`CRE3`,`CRE2`,`CRE1`],chapel:[`W1`,`W1`,`W3`,`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`]}[R],ye={resort:z===0?[`W3`,`W1`,`W3`,`W4`]:[`LOGGIA`,`LOGGIA`,`W3`,`W1`],block:[`W1`,`W4`,`W1`,`W2`],villa:[`W2`,`W1`,`W3`,`W4`],cottage:[`W2`,`W1`,`W2`,`W1`],shop:[`W1`,`W4`,`W2`,`W1`],restaurant:[`W4`,`W2`,`W4`,`W1`],creole:[`CRE1`,`CRE3`,`CRE1`,`CRE2`],guesthouse:[`CRE1`,`CRE3`,`CRE1`,`CRE3`],chapel:[`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`]}[R],be={resort:[`BLANK`,`W1`,`BLANK`,`STAIR`],block:[`BLANK`,`W1`],terminal:[`BLANK`],shed:[`HANGAR`],hangar:[`HANGAR`]}[R],xe=B(ve),Se=B(ye),Ce=be&&B(be),we=B([`BLANK`]),Te=R!==`shed`&&ge>1,Ee=L+_e,De=R===`terminal`||R===`hangar`||R===`shed`?3.2:_e,Oe=z===2||z===1&&L-te<.9;for(let e of ee){let t=e.long||!Ce,n=t?xe:Ce,r=t?Se:Ce,i=Oe?oe:L,a=Oe?{v0:(oe-L)/De}:{};Oe||me(e,oe,L,fe,{vt:1.6,ao0:.74,ao1:.96}),e.len<2.2?me(e,L,W,we):Te?(me(e,i,Ee,n,{vt:De,ao0:Oe?.68:.62,ao1:.97,...a}),me(e,Ee,W,r,{vt:De,ao0:.97,ao1:1})):me(e,i,W,n,{vt:De,ao0:Oe?.7:.66,ao1:1,...a})}let ke=n===`sxm`,Ae;Ae=R===`terminal`||R===`block`?`flat`:R===`hangar`||R===`shed`?`gable`:m===1?`flat`:m===3?`gable`:m===2||m===4?`hip`:{resort:`flat`,villa:O()<.5?`hip`:`flat`,shop:ke?`flat`:`gable`,restaurant:ke?`flat`:`hip`,cottage:O()<.5?`hip`:`gable`,creole:`gable`,chapel:`gable`,guesthouse:`hip`}[R],!M&&Ae!==`flat`&&(Ae=x>62?`pyr`:`flat`);let je=!ke||R===`shed`||R===`restaurant`||R===`cottage`&&O()<.4,G=new a(`#`+e.coat[1]),Me=Ae===`flat`?`FLAT`:R===`hangar`?`SEAM`:je||R===`shed`?`TIN`:`TILE`,K=B([Me],G,G),Ne=eu(Me)[1],q=new a(`#ffffff`),Pe=B([`BLANK`]),J=W,Y=z===2||!M?0:Math.max(0,Math.min(R===`creole`||R===`guesthouse`?.6:.45,h/2-.08));if(Ae===`flat`){let e=z>0?0:R===`terminal`?.5:.6,t=e?du(F,.2):F,n=t.map(e=>new qe(e[0],e[1]));for(let[e,r,i]of he.triangulateShape(n,[]))U([[t[e][0],W,t[e][1]],[t[r][0],W,t[r][1]],[t[i][0],W,t[i][1]]],K,pe,e=>[e[0]/Ne,e[2]/Ne]);if(e){let n=B([`BLANK`],q);for(let t of ee)me(t,W,W+e,Pe,{vt:3.2,ao0:.96,ao1:1});t.forEach((r,i)=>{let a=(i+1)%t.length,o=t[a],s=F[i],c=F[a],l=Math.hypot(o[0]-r[0],o[1]-r[1])||1e-6,u=[-(o[1]-r[1])/l,0,(o[0]-r[0])/l];H([[r[0],W,r[1]],[o[0],W,o[1]],[o[0],W+e,o[1]],[r[0],W+e,r[1]]],[[0,0],[l/3.2,0],[l/3.2,e/3.2],[0,e/3.2]],[.62,.62,.92,.92],Pe,u),H([[s[0],W+e,s[1]],[c[0],W+e,c[1]],[o[0],W+e,o[1]],[r[0],W+e,r[1]]],[[0,0],[1,0],[1,1],[0,1]],[1,1,1,1],n,pe)}),J+=e}}else if(Ae===`pyr`){let e=Math.min(3.4,.3*Math.sqrt(j)+.6),t=F.reduce((e,t)=>[e[0]+t[0]/F.length,e[1]+t[1]/F.length],[0,0]),n=e*1.35;for(let r of ee)H([[r.a[0],W,r.a[1]],[r.b[0],W,r.b[1]],[t[0],W+e,t[1]]],[[0,0],[r.len/Ne,0],[r.len/2/Ne,n/Ne]],[1,1,1],K,[r.n[0],.8,r.n[1]]);J+=e}else{let e=R===`hangar`?9:R===`shed`?12:R===`creole`||R===`chapel`?36:R===`guesthouse`?30:24,t=b,n=y,r=Math.min(Math.tan(e*tu),(R===`hangar`||R===`shed`?2.6:3.4)/t),i=Math.min(Y,.35),a=W-Y*r,o=W+t*r,s=Math.hypot(t+Y,o-a),c=(e,t,n)=>N(e,t,n);if(Ae===`gable`){let e=(2*n+2*i)/Ne;for(let r of[-1,1])H([c(-n-i,a,r*(t+Y)),c(n+i,a,r*(t+Y)),c(n+i,o,0),c(-n-i,o,0)],[[0,0],[e,0],[e,s/Ne],[0,s/Ne]],[1,1,1,1],K,[-A*r,.8,k*r]);for(let e of[-1,1])H([c(e*n,W,-t),c(e*n,W,t),c(e*n,o,0)],[[0,0],[2*t/3.2,0],[t/3.2,(o-W)/3.2]],[.95,.95,1],Pe,[k*e,0,A*e]);if(z===0&&i>0)for(let e of[-1,1])for(let r of[-1,1]){let s=c(e*(n+i),a,r*(t+Y)),l=c(e*(n+i),o,0);H([s,l,[l[0],l[1]-.2,l[2]],[s[0],s[1]-.2,s[2]]],[[0,0],[1,0],[1,.12],[0,.12]],[1,1,.85,.85],V,[k*e,0,A*e])}}else{let e=Math.max(0,n-t),r=2*n+2*Y,i=2*t+2*Y,l=c(-e,o,0),u=c(e,o,0),d=[c(-n-Y,a,-t-Y),c(n+Y,a,-t-Y),c(n+Y,a,t+Y),c(-n-Y,a,t+Y)],f=(t+Y)/Ne,p=(r-t-Y)/Ne,m=s/Ne;H([d[0],d[1],u,l],[[0,0],[r/Ne,0],[p,m],[f,m]],[1,1,1,1],K,[A,.8,-k]),H([d[3],d[2],u,l],[[0,0],[r/Ne,0],[p,m],[f,m]],[1,1,1,1],K,[-A,.8,k]),H([d[1],d[2],u],[[0,0],[i/Ne,0],[i/2/Ne,m]],[1,1,1],K,[k,.8,A]),H([d[0],d[3],l],[[0,0],[i/Ne,0],[i/2/Ne,m]],[1,1,1],K,[-k,.8,-A])}if(z===0&&Y>.2)for(let e of[-1,1]){let r=c(-n-i,a,e*(t+Y)),o=c(n+i,a,e*(t+Y));H([r,o,[o[0],o[1]-.16,o[2]],[r[0],r[1]-.16,r[2]]],[[0,0],[2*n/1.6,0],[2*n/1.6,.1],[0,.1]],[1,1,.8,.8],V,[-A*e,0,k*e])}J=o}let Fe=ee.filter(e=>e.long),Ie=()=>{if(!M||z===2)return;let e=B([`STAIR`]),t=B([`BLANK`]),n=su(au(D.caps,O),O),r=B([`TILE`],n,n);for(let n of Fe){if(n.clear<1.8||n.len<14)continue;let i=n.len>70?3:n.len>36?2:1,a=1.2,o=3.4,s=W+(Ae===`flat`?1.5:.3);for(let c=0;c<i;c++){let l=(c+.5)/i,u=n.a[0]+(n.b[0]-n.a[0])*l,d=n.a[1]+(n.b[1]-n.a[1])*l,f=(n.b[0]-n.a[0])/n.len,p=(n.b[1]-n.a[1])/n.len,m=(e,t)=>[u+f*e+n.n[0]*t,d+p*e+n.n[1]*t],[h,g,_,v]=[m(-1.7,0),m(o/2,0),m(o/2,a),m(-1.7,a)],y=(e,t,n,r,i)=>H([[e[0],L,e[1]],[t[0],L,t[1]],[t[0],s,t[1]],[e[0],s,e[1]]],[[0,0],[i/3.2,0],[i/3.2,(s-L)/_e],[0,(s-L)/_e]],[.7,.7,1,1],n,r);y(v,_,e,[n.n[0],0,n.n[1]],o),y(h,v,t,[-f,0,-p],a),y(_,g,t,[f,0,p],a);let b=(h[0]+_[0])/2,x=(h[1]+_[1])/2,S=[h,g,_,v].map(e=>[b+(e[0]-b)*1.14,x+(e[1]-x)*1.14]);S.forEach((e,t)=>{let n=S[(t+1)%4];H([[e[0],s,e[1]],[n[0],s,n[1]],[b,s+1.7,x]],[[0,0],[1.5,0],[.75,1.2]],[1,1,1],r,[(e[0]+n[0])/2-b,.8,(e[1]+n[1])/2-x])})}}J=Math.max(J,W+3.4)},Le=()=>{if(z!==0||!M)return;let e=B([`RAIL`],q),t=B([`FLAT`],q),n=B([`BLANK`],q);for(let r of Fe){if(r.clear<2.4||r.len<10)continue;let i=1.1,a=r.len-2,o=(r.b[0]-r.a[0])/r.len,s=(r.b[1]-r.a[1])/r.len;for(let c=1;c<ge;c++){let l=L+c*_e,u=[r.a[0]+o,r.a[1]+s],d=(e,t)=>[u[0]+o*e+r.n[0]*t,l,u[1]+s*e+r.n[1]*t];H([d(0,0),d(a,0),d(a,i),d(0,i)],[[0,0],[a/3.2,0],[a/3.2,i/3.2],[0,i/3.2]],[.8,.8,.9,.9],t,pe);let f=d(0,i),p=d(a,i);H([f,p,[p[0],l-.22,p[2]],[f[0],l-.22,f[2]]],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],n,[r.n[0],0,r.n[1]]),H([f,p,[p[0],l+1,p[2]],[f[0],l+1,f[2]]],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],e,[r.n[0],0,r.n[1]])}}},Re=e=>{if(!M||z===2)return;let t=Fe.filter(e=>e.clear>=2.6).sort((e,t)=>t.clear-e.clear)[0];if(!t)return;let n=Math.min(2.2,t.clear-.5),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=[t.a[0]+r*.5,t.a[1]+i*.5],o=t.len-1,s=B([`DECK`],q),c=B([`RAIL`],q),l=B([`GINGER`],q),u=(e,n,o)=>[a[0]+r*e+t.n[0]*n,o,a[1]+i*e+t.n[1]*n],d=[t.n[0],0,t.n[1]],f=B([`TIN`],G,G);for(let r=0;r<e;r++){let i=L+r*_e+.02,a=L+(r+1)*_e-.4,p=a-.4;H([u(0,0,i),u(o,0,i),u(o,n,i),u(0,n,i)],[[0,0],[o/2.4,0],[o/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],s,pe),r===0&&H([u(0,n,i),u(o,n,i),u(o,n,oe+.2),u(0,n,oe+.2)],[[0,0],[o/3.2,0],[o/3.2,(i-oe)/1.6],[0,(i-oe)/1.6]],[.85,.85,.5,.5],fe,d),H([u(0,n,i),u(o,n,i),u(o,n,i+1),u(0,n,i+1)],[[0,0],[o/3.2,0],[o/3.2,1],[0,1]],[.9,.9,1,1],c,d),r===e-1&&(H([u(0,n,p-.45),u(o,n,p-.45),u(o,n,p),u(0,n,p)],[[0,0],[o/1.6,0],[o/1.6,1],[0,1]],[1,1,1,1],l,d),H([u(-.2,0,a),u(o+.2,0,a),u(o+.2,n+.25,p),u(-.2,n+.25,p)],[[0,0],[o/2.4,0],[o/2.4,(n+.25)/2.4],[0,(n+.25)/2.4]],[1,1,1,1],f,[t.n[0]*.5,1,t.n[1]*.5]))}let p=Math.max(2,Math.round(o/2.8)),m=L+.02,h=L+e*_e-.8;for(let e=0;e<=p;e++){let r=o*e/p,i=.1;for(let[e,a]of[[u(r-i,n,0),u(r+i,n,0)],[u(r,n-i,0),u(r,n+i,0)]])H([[e[0],m,e[2]],[a[0],m,a[2]],[a[0],h,a[2]],[e[0],h,e[2]]],[[0,0],[.2,0],[.2,(h-m)/1.6],[0,(h-m)/1.6]],[.9,.9,1,1],V,[t.n[0],0,t.n[1]])}},ze=()=>{if(z!==0||!M)return;let e=B([`AWNING`],q);for(let t of Fe){if(t.clear<2.2||t.len<4)continue;let n=(t.b[0]-t.a[0])/t.len,r=(t.b[1]-t.a[1])/t.len,i=L+2.7,a=1.4,o=[t.a[0]+n*.4,t.a[1]+r*.4],s=t.len-.8,c=(e,i,a)=>[o[0]+n*e+t.n[0]*i,a,o[1]+r*e+t.n[1]*i];H([c(0,0,i),c(s,0,i),c(s,a,i-.45),c(0,a,i-.45)],[[0,0],[s/1.2,0],[s/1.2,a/1.2],[0,a/1.2]],[1,1,.85,.85],e,[t.n[0]*.5,1,t.n[1]*.5]);break}},Be=()=>{if(z===2||!M)return;let e=Fe.filter(e=>e.clear>=3.2).sort((e,t)=>s(e.a[0]+e.n[0]*9,e.a[1]+e.n[1]*9)-s(t.a[0]+t.n[0]*9,t.a[1]+t.n[1]*9))[0];if(!e)return;let t=e,n=Math.min(3.4,t.clear-.6),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=t.len-.6,o=[t.a[0]+r*.3,t.a[1]+i*.3],c=L+.03,l=(e,n,a)=>[o[0]+r*e+t.n[0]*n,a,o[1]+i*e+t.n[1]*n];H([l(0,0,c),l(a,0,c),l(a,n,c),l(0,n,c)],[[0,0],[a/2.4,0],[a/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],B([`DECK`],q),pe),H([l(0,n,c),l(a,n,c),l(a,n,oe+.1),l(0,n,oe+.1)],[[0,0],[a/3.2,0],[a/3.2,(c-oe)/1.6],[0,(c-oe)/1.6]],[.85,.85,.5,.5],fe,[t.n[0],0,t.n[1]]),H([l(0,n,c),l(a,n,c),l(a,n,c+1),l(0,n,c+1)],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],B([`RAIL`],q),[t.n[0],0,t.n[1]])};if(R===`resort`)Ie(),Le();else if(R===`creole`)Re(1);else if(R===`guesthouse`)Re(ge>1?2:1);else if(R===`villa`&&Ae!==`flat`&&n===`sfg`)Re(1);else if(R===`shop`||R===`block`&&p===2)ze();else if(R===`restaurant`)Be(),ze();else if(R===`block`)Ie();else if(R===`terminal`&&M){let e=Fe.filter(e=>e.clear>=4).sort((e,t)=>t.len-e.len)[0];if(e){let t=3.2,n=W-.45,r=(e.b[0]-e.a[0])/e.len,i=(e.b[1]-e.a[1])/e.len,o=(t,n,a)=>[e.a[0]+r*t+e.n[0]*n,a,e.a[1]+i*t+e.n[1]*n];H([o(0,0,n),o(e.len,0,n),o(e.len,t,n),o(0,t,n)],[[0,0],[e.len/4,0],[e.len/4,t/4],[0,t/4]],[1,1,1,1],B([`FLAT`],new a(`#e9e8e4`)),pe),H([o(0,t,n),o(e.len,t,n),o(e.len,t,n-.35),o(0,t,n-.35)],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],B([`BLANK`],new a(`#f1f0ec`)),[e.n[0],0,e.n[1]])}}if(d===3&&c.hangars.push({loop:F,floorY:L,Htop:W,front:Yl(n,ee),ridge:M&&{line:[[-y+3,0],[y-3,0]].map(([e,t])=>{let n=N(e,0,t);return[n[0],n[2]]}),y:J}}),Ae===`flat`&&z<2&&M&&(R===`resort`||R===`block`||R===`villa`||R===`shed`)){let e=R===`resort`?Math.min(5,1+Math.floor(j/400)):+(O()<.6);for(let t=0;t<e;t++){let e=N((O()*2-1)*(y-2.2),W,(O()*2-1)*(b-2.2));(O()<.55?c.ac:c.tank).push([e[0],W,e[2],O()*6.28,.85+O()*.5,O()])}}if(z===0||z===1&&j>120){let e=du(F,-(R===`resort`||R===`terminal`?3:1.8));F.forEach((t,n)=>{let r=(n+1)%F.length,a=F[r],o=e[n],s=e[r],c=(o[0]+s[0]-t[0]-a[0])/2,l=(o[1]+s[1]-t[1]-a[1])/2,d=Math.hypot(c,l)||1,f=(e,t,n)=>(u.pos.push(e,i(e,t)+.14,t),u.col.push(.03,.03,.035,n),u.out.push(c/d,l/d),u.n++),p=f(t[0],t[1],.42),m=f(a[0],a[1],.42),h=f(s[0],s[1],0),g=f(o[0],o[1],0);u.idx.push(p,h,g,p,m,h)})}let Ve=F.map(e=>e[0]),He=F.map(e=>e[1]);for(let e=Math.floor(Math.min(...Ve)/16);e<=Math.floor(Math.max(...Ve)/16);e++)for(let t=Math.floor(Math.min(...He)/16);t<=Math.floor(Math.max(...He)/16);t++)l.set(e+`,`+t,Math.max(J,l.get(e+`,`+t)||0));return z}async function gu(e,t,n,{eyes:r,inland:i,site:a,rest:o,served:s=!0}){let c=fu(),l={ac:[],tank:[],hangars:[]},u=new Map,d={pos:[],col:[],out:[],idx:[],n:0},f=[],p=[],m=e.filter(e=>e[0]===2),h=a&&m.length?m.reduce((e,t)=>Math.hypot(t[5]-a.x,t[6]-a.z)<Math.hypot(e[5]-a.x,e[6]-a.z)?t:e):null,g=[0,0,0],_=[0,0,0],v=[],y=0;for(let[a,s]of e.entries()){if(s===h||Dl.has(s[5]+`,`+s[6]))continue;let e=c.a.idx.length/3,f=hu(s,{key:t,B:c,groundAt:n,eyes:r,inland:i,props:l,roofs:u,decal:d});g[f]++,_[f]+=c.a.idx.length/3-e,s.beside&&(y=c.a.idx.length),o?await o():a%80==79&&await new Promise(e=>setTimeout(e))}let b=c.a.idx.length;h&&Ul(c,ou,t,n,u,{decal:d,fine:f,porch:p,solids:v,hangars:l.hangars});let x=c.a.idx.length,{fleet:S,masts:C}=h?Kl(c,ou,t,n,u,{decal:d,fine:f,served:s}):{fleet:[],masts:[]},w=Nl(c.a,b,c.a.idx.length,n),T=c.a.idx.length;for(let e of f)e();let E=c.a.idx.length;for(let e of p)e();return{B:c,props:l,roofs:u,decal:d,lods:g,lodTris:_,mainIndices:x,fineIndices:T,porchIndices:E,besideIndices:y,fleet:S,masts:C,solids:v,topAt:w,airportFrom:b}}var _u=900,vu=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2+e.y**2<_u**2;function yu(e){let t=[],n=new Float32Array(9);for(let r=0;r<=200;r++)e(r/200,n),t.push(n[3],n[4],n[5]),t.push(n[0]+(n[3]-n[0])*2.8,n[4],n[2]+(n[5]-n[2])*2.8);return t}function bu(e,t){return e[t].forEach((n,r)=>{n.coat=e.coats[t][r]}),[...e.beside[t].filter(e=>!_c(e[3],e[4])).map(([e,t,n,r,i,a,o,s,c,l,...u])=>{let d=Math.cos(a),f=Math.sin(a),p=u.length?u:[[-o,-s],[o,-s],[o,s],[-o,s]].flatMap(([e,t])=>[r+e*d-t*f,i+e*f+t*d]);return Object.assign([e,t,0,n,0,r,i,a,o,s,u.length?70:100,0,0,0,0,...p],{coat:[c,l],beside:!0})}),...e[t]]}var xu={sxm:`sfg`,sfg:`sxm`};async function Su(e,t){let{bitmap:n}=await it(async()=>{let{bitmap:e}=await import(`./rain-sound-Bu7hq-_-.js`).then(e=>e.o);return{bitmap:e}},__vite__mapDeps([0,1]),import.meta.url),[r,i,a,o]=await Promise.all([fetch(Zl,{signal:t}),...[`facade`,`facade-n`,`facade-m`].map(e=>n(e+`.webp`,Ql(e),t,!0))]);if(!r.ok)throw Error(`town ${r.status}`);i.colorSpace=He;for(let e of[i,a,o])e.anisotropy=4;let s=await r.json(),c=[`-1163.6,0.7`,`-1252.4,13`,`-1147.2,-75.5`,`-1168.9,-25`,`-1465.5,-5.3`,`-1338.8,-8.4`,`-1394.5,-87.7`],l=e=>bu(s,e).filter(e=>!c.includes(e[5]+`,`+e[6]));return{rows:l(e),other:l(xu[e]).filter(e=>!e.beside),albedo:i,nrm:a,mask:o}}var Cu=X.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`),wu=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`;async function Tu(e,t,r,i,o,s,c,l,u){let d=await gu(r.rows,t,i,{eyes:c,inland:l,site:u});o.hangars={value:d.props.hangars},o.sunDir||={value:new et(-.7,.14,-.7)};let f={dusk:s,facadeMap:{value:r.albedo},facadeNrm:{value:r.nrm},facadeMask:{value:r.mask},nStrength:{value:1.5}};for(let t of[r.albedo,r.nrm,r.mask])e(t);let p=e(new g({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.95}));p.onBeforeCompile=e=>{Object.assign(e.uniforms,o,f),e.vertexShader=`attribute vec4 acc; attribute vec2 cel; varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT; varying vec3 vTop;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAcc = acc; vCel = cel; vUvT = uv; vTop = vec3(position.xz, normal.y);`),e.fragmentShader=`${wu}
      uniform sampler2D facadeMap, facadeNrm, facadeMask; uniform float dusk, nStrength; uniform vec3 sunDir;
      varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT; varying vec3 vTop;  // vTop: x, z, and how far the surface faces up
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      vec4 atlas(sampler2D t, float k, vec2 f, vec2 gx, vec2 gy){
        vec2 px = vec2(mod(k, 8.), floor(k / 8.)) * 128. + 2. + vec2(f.x, 1. - f.y) * 124.;
        return textureGrad(t, vec2(px.x, 1024. - px.y) / 1024., gx * (124. / 1024.), gy * (124. / 1024.));
      }\n`+e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 uvT = vUvT, gx = dFdx(uvT), gy = dFdy(uvT), fT = fract(uvT);
        float pk = floor(h21(floor(uvT) + vCel.y) * 4.);
        float cellId = mod(floor(vCel.x / (pk < .5 ? 1. : pk < 1.5 ? 32. : pk < 2.5 ? 1024. : 32768.)), 32.);
        vec3 fAlb = atlas(facadeMap, cellId, fT, gx, gy).rgb;
        vec3 fNrm = atlas(facadeNrm, cellId, fT, gx, gy).rgb;
        vec3 fMsk = atlas(facadeMask, cellId, fT, gx, gy).rgb;
        vec3 paint = fAlb * mix(vec3(1.), vColor.rgb, fMsk.b);
        paint = mix(paint, fAlb * vAcc.rgb, fMsk.g * (1. - fMsk.b));
        if (vTop.z > .5) {
          // A roof weathers by place, not by sheet: blotches some 9 and 4 m wide, and streaks that run down the slope.
          vec2 p = vTop.xy; float run = uvT.x * 2.4;
          paint *= .93 + .09 * sin(p.x * .71 + 1.9 * sin(p.y * .43 + 1.) + vCel.y * 9.) * sin(p.y * .63 + 1.7 * sin(p.x * .39)) + .05 * sin(p.x * 1.6 + 1.3 * sin(p.y * 1.1)) * sin(p.y * 1.5 + p.x * .4)
            + .05 * sin(run * 2.3 + 2. * sin(run * .83 + vCel.y * 5.)) * sin(run * 5.1 + vCel.y * 7.);
        }
        diffuseColor.rgb *= paint * vAcc.a;`).replace(`#include <color_fragment>`,``).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(fNrm.b, .07, fMsk.r);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = fMsk.r * .5;`).replace(`#include <normal_fragment_maps>`,`
        {
          vec3 mapN = normalize(vec3((fNrm.rg * 2. - 1.) * nStrength, 1.));
          vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition);
          vec2 duv1 = dFdx(uvT), duv2 = dFdy(uvT);
          vec3 dp2perp = cross(dp2, normal), dp1perp = cross(normal, dp1);
          vec3 T = dp2perp * duv1.x + dp1perp * duv2.x, Bt = dp2perp * duv1.y + dp1perp * duv2.y;
          float invmax = inversesqrt(max(max(dot(T, T), dot(Bt, Bt)), 1e-12));
          normal = normalize(mat3(T * invmax, Bt * invmax, normal) * mapN);
        }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float lit = step(.55, h21(floor(uvT) + vCel.y * 1.7 + 9.1));
        float glowing = fMsk.r * lit * dusk;
        totalEmissiveRadiance += vec3(1., .6, .28) * glowing * 1.6;
        vec3 Nw = inverseTransformDirection(normal, viewMatrix), Vw = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
        float sunK = smoothstep(.1, .9, dot(Nw, sunDir));
        diffuseColor.rgb *= mix(vec3(1.), vec3(1.07, .985, .86), sunK);
        // Sunlight on the glass: a pane flashes when it throws the sun back at the camera (each pane a little different),
        // and a faint warm edge glows on walls that turn toward the sun.
        float sd = max(dot(reflect(-Vw, Nw), sunDir), 0.), pane = .55 + .45 * h21(floor(uvT) + vCel.y * 3.3);
        totalEmissiveRadiance += vec3(1., .8, .52) * fMsk.r * (pow(sd, 70.) * 4.5 + pow(sd, 9.) * .35) * pane * (1. - .6 * dusk);
        totalEmissiveRadiance += vec3(1., .62, .3) * pow(1. - max(dot(Nw, Vw), 0.), 3.) * max(dot(Nw, sunDir), 0.) * .22 * (1. - fMsk.r) * (1. - dusk);`).replace(`#include <fog_fragment>`,Cu+`
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1., .8, .5), .6 * glowing); gl_FragColor.a = 1. - .8 * glowing * glowing;`)};let m=e(new n({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.onBeforeCompile=e=>{Object.assign(e.uniforms,o),e.vertexShader=`attribute vec2 away; uniform vec3 keyDir; varying float vBounce;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBounce = max(dot(away, normalize(keyDir.xz + 1e-4)), 0.);`),e.fragmentShader=`varying float vBounce;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(vColor.rgb, vec3(.95, .6, .3), vBounce * .8); diffuseColor.a *= vColor.a * mix(1., .55, vBounce);`)};let h=({B:{a:t},props:n,decal:r})=>{let i=e(new U);i.setAttribute(`position`,new z(t.pos,3)),i.setAttribute(`normal`,new z(t.nor,3)),i.setAttribute(`uv`,new z(t.uv,2)),i.setAttribute(`color`,new z(t.col,3)),i.setAttribute(`acc`,new z(t.acc,4)),i.setAttribute(`cel`,new z(t.cel,2)),i.setIndex(new Ce(t.idx,1)),i.computeBoundingSphere();let s=new Fe(i,p);s.name=`buildings`,s.renderOrder=-.9;let c=new me;if(c.name=`town`,c.add(s),r.n){let t=e(new U);t.setAttribute(`position`,new z(r.pos,3)),t.setAttribute(`color`,new z(r.col,4)),t.setAttribute(`away`,new z(r.out,2)),t.setIndex(new Ce(r.idx,1));let n=new Fe(t,m);n.name=`contact`,n.renderOrder=1,c.add(n)}let l=(t,n,r)=>{if(!n.length)return;let i=e(new g({color:r,roughness:.7,metalness:.1,envMapIntensity:.8}));i.onBeforeCompile=e=>{Object.assign(e.uniforms,o),e.fragmentShader=wu+`
`+e.fragmentShader.replace(`#include <fog_fragment>`,Cu)};let s=new K(e(t),i,n.length),l=new ee,u=new a;n.forEach(([e,t,n,r,i,a],o)=>{l.makeRotationY(r).scale({x:i,y:i,z:i}).setPosition(e,t,n),s.setMatrixAt(o,l),s.setColorAt(o,u.set(`#ffffff`).multiplyScalar(.8+a*.25))}),s.computeBoundingSphere(),c.add(s)};return l(new ke(1.1,.9,.8).translate(0,.45,0),n.ac,`#c9ccd0`),l(new J(.62,.62,1.5,10).translate(0,.75,0),n.tank,`#e8e8e4`),c},_=h(d),v=_.children[0],y=v.geometry,{roofs:b,lods:x,mainIndices:S,fineIndices:C,porchIndices:T,besideIndices:E,fleet:D,masts:O,solids:k}=d,A=r.rows.filter(e=>e.beside).map(e=>new We(new et(e[5],i(e[5],e[6]),e[6]),40)),j=new w,M=new ee,N=e=>{let t=e.position,n=(t.x-u.x)**2+(t.z-u.z)**2+t.y**2<2400**2;e.updateMatrixWorld(),j.setFromProjectionMatrix(M.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let r=!_.userData.flying&&A.some(e=>j.intersectsSphere(e))?0:E;return y.setDrawRange(r,(n?vu(t,u)?_.userData.flying?y.index.count:T:C:S)-r),n},P=[...O,...k,...D.flatMap(Ml)],F=[d.topAt];return v.userData.across=async(e,n,i)=>{let a=xu[t],o=e.island.airports[a],s=ot(o.runway),c=mt(o,s,n),l=await gu(r.other,a,Object.assign((e,t)=>n(e,t),{x0:0,z0:0,sx:8,sz:8}),{eyes:yu(_t(a,s,c,3)),inland:e.far.inland,site:c,rest:i,served:!1}),u=h(l),d=u.children[0];P.push(...l.masts,...l.solids),F.push(l.topAt),u.name=`town across`,d.name=`buildings across`,d.castShadow=!0;let{center:f,radius:p}=d.geometry.boundingSphere;return u.userData.update=e=>{u.visible=e.position.distanceTo(f)-p<3500,d.geometry.setDrawRange(0,vu(e.position,c)?d.geometry.index.count:l.fineIndices)},d.onBeforeRender=()=>{d.receiveShadow=v.receiveShadow},u},_.userData={roofs:b,lods:x,update:N,fleet:D,floods:O,masts:P,topAt:(e,t)=>Math.max(...F.map(n=>n(e,t))),tris:(d.B.a.idx.length+d.decal.idx.length)/3},_}var Eu=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return he.area(t.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},Du=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return t},Ou=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},ku=(...e)=>{let t=Math.sin(e.reduce((e,t,n)=>e+t*(12.9898+65.233*n),1.7))*43758.5453;return t-Math.floor(t)},Au={sonesta:Eu(705,625,735,590,840,585,905,590,1e3,585,1045,640,1030,690,960,715,900,735,830,735,780,700,715,690),roof:Eu(1510,960,1540,925,1610,925,1655,945,1735,912,1755,975,1660,1030,1580,1050,1530,1030,1512,1e3),plage:Eu(1105,960,1150,935,1215,945,1240,1010,1235,1080,1210,1120,1160,1110,1125,1060,1105,1010),point:Eu(385,1e3,410,960,460,945,520,965,535,1010,520,1055,470,1080,400,1080),edge:Eu(0,1020,45,1015,90,1035,130,1075,135,1090,95,1085,50,1070,0,1070),sun:Eu(0,945,45,925,100,935,140,985,135,1040,95,1030,45,1010,0,1012),swim:Eu(655,690,690,664,716,680,712,700,680,712),tents:Eu(515,900,638,808,692,868,568,968),bar:Eu(582,985,655,940,672,972,602,1015)},ju=[...Object.values(Au),...ia.hotels,...ia.maho],Mu=ju.map(e=>{let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return[Math.min(...t)-4,Math.max(...t)+4,Math.min(...n)-4,Math.max(...n)+4]}),Nu=(e,t)=>e>-1575&&e<-1095&&t>-160&&t<100&&ju.some((n,r)=>e>Mu[r][0]&&e<Mu[r][1]&&t>Mu[r][2]&&t<Mu[r][3]&&[[0,0],[4,0],[-4,0],[0,4],[0,-4]].some(([r,i])=>Ou(n,e+r,t+i))),Pu=`#f7f5ee`,Fu=`#f7f5ee plaster`,Iu=`#efe6d2 plaster`,Lu=`#d3c6b0 paving`,Ru=`#aca293 rubble`,zu=`#7d8a72 roof`,Bu=`#b58e68 wood`,Vu=[`#16303b glass`,`#1c3a46 glass`,`#132933 glass`,`#21424d glass`],Hu=[`#cfc9ba glass`,`#bdb39d glass`,`#c9d0cf glass`,`#a9a08f glass`],Uu=[`#e9e4d8`,`#7a5c43 wood`,`#4d555a`,`#d9d4c6`],Wu=[`#e8ecee cloth`,`#3f9fb5 cloth`,`#e08a4a cloth`,`#d9d2b8 cloth`,`#c8505a cloth`],Gu=[`#ece8de cloth`,`#ece8de cloth`,`#e4dccb cloth`,`#dfe5e6 cloth`];function Ku(e){let{quad:t,panel:n,cap:r,sides:i,slab:a,box:o,tri:s,round:c,mark:l,axis:u,pen:d,height:f,finish:p}=e,m=[];m.pools=[];let h=m.shade={at:[],dark:[]},g=(e,t)=>{let n=d.part;d.part=e,t(),d.part=n},_=m.fine=[],v=e=>{let t=d.nook;_.push(()=>{d.nook=t,e(),d.nook=null})},y=([e,t],n)=>[e,n,t],b=e=>Math.max(...e.map(e=>f(...e))),x=e=>Math.min(...e.map(e=>f(...e)));function S(e,r,a,s,c,f=r-1){let p=c.floor||3.3,h=c.depth||1.7,_=r+s*p;g(`cast`,()=>i(c.foot||Ru,e,f,r+a*p));for(let i=0;i<e.length;i++){let{at:f,length:b}=u(e[i],e[(i+1)%e.length]),[x,S]=f(0,0),w=f(1,0)[0]-x,E=f(1,0)[1]-S;for(let e=0;e<b;e+=8)l(f(e,4),12,_+4);if(d.part=-w<-.05||E>.92?`far`:`plain`,a||C(f,b,r,c.foot===Ru?`#8a7858 plaster`:`#d8d2c2 plaster`),b<7){g(`cast`,()=>n(c.wall,f(0,0),f(b,0),r+a*p,_));for(let e=a;b>2.6&&e<s;e++){let t=r+e*p;n(Pu,f(b/2-.75,-.05),f(b/2+.75,-.05),t+.8,t+2.45),n(Vu[e%4],f(b/2-.62,-.09),f(b/2+.62,-.09),t+.93,t+2.32),v(()=>{o(f,Pu,b/2,-.1,1.7,.2,t+.72,t+.8),n(Pu,f(b/2-.03,-.11),f(b/2+.03,-.11),t+.93,t+2.32)})}continue}let D=.55,O=Math.max(1,Math.round((b-2*D)/4.1)),k=(b-2*D)/O;g(`cast`,()=>{for(let[e,t]of[[0,D],[b-D,b]])n(c.wall,f(e,0),f(t,0),r+a*p,_)});for(let e=a;e<s;e++){let a=r+e*p,s=a+p-.26;n(c.slab,f(D,-.06),f(b-D,-.06),a+p-.28,a+p+.06),(e||c.rail!==`glass`)&&o(f,`#e4e6e4`,b/2,0,b-2*D,.08,a+.98,a+1.05);for(let r=0;r<O;r++){let l=D+r*k,u=k/2,_=ku(i,e,r),b=ku(e,r,i+7),x=a+.05,S=a+2.4;d.enter(f(l,0),w,E,s,k),t(Lu,y(f(l,0),a+.02),y(f(l,h),a+.02),y(f(l+k,h),a+.02),y(f(l+k,0),a+.02)),t(c.wall,y(f(l,0),s),y(f(l,h),s),y(f(l+k,h),s),y(f(l+k,0),s)),g(`cast`,()=>n(c.wall,f(l,h),f(l+k,h),a,a+p));for(let e of[l+.07,l+k-.07])n(c.wall,f(e,.05),f(e,h),a,s);n(Pu,f(l+.38,h-.04),f(l+k-.38,h-.04),x,S+.08);for(let[t,a,o]of[[0,l+.47,l+u-.035],[1,l+u+.035,l+k-.47]]){let s=ku(r,t,e+i*5),c=s<.34?0:s<.5?o-a:(o-a)*(.18+.3*ku(e,t,r)),l=t?o-c:a+c,u=b>.9&&t?`#0b1114`:Vu[Math.floor(_*4)],d=Hu[Math.floor(b*4)];c<o-a&&n(u,f(t?a:l,h-.07),f(t?l:o,h-.07),x+.07,S),c&&n(d,f(t?l:a,h-.07),f(t?o:l,h-.07),x+.07,S)}m.push([f(l+.48,h-.1),f(l+k-.48,h-.1),x+.05,S]),v(()=>{n(`#c9c4b8`,f(l+u-.02,h-.1),f(l+u+.02,h-.1),x+.9,x+1.25);let s=(e,r,i,s)=>{let c=Math.cos(i),u=Math.sin(i),d=(t,n)=>f(l+e+t*c-n*u,r+t*u+n*c);o(d,s,0,0,.56,.54,a+.36,a+.44);for(let e of[-.24,.24])n(s,d(e,-.24),d(e,.24),a+.03,a+.62);t(s,y(d(-.27,.24),a+.44),y(d(.27,.24),a+.44),y(d(.27,.38),a+.98),y(d(-.27,.38),a+.98))},d=Uu[Math.floor(ku(i,3)*2.99)+(_>.93)];if(_<.62&&(s(k*.24,h*.5,.5+b,d),o(f,d,l+k*.24+.75,h*.55,.42,.42,a+.46,a+.5),n(d,f(l+k*.24+.73,h*.55),f(l+k*.24+.77,h*.55),a+.03,a+.46)),_<.4&&s(k*.24+1.5,h*.5,-.6-b,d),_>.72&&_<.82&&(o(f,d,l+k*.55,h*.5,1.75,.62,a+.3,a+.38),t(Gu[r%4],y(f(l+k*.55-.85,h*.5-.3),a+.42),y(f(l+k*.55-.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5-.3),a+.42))),c.rail===`glass`&&b>.1&&b<.19){let i=l+k*(.2+.5*_);for(let t of[-.07,.07])n(Wu[(r+e)%5],f(i,t),f(i+.72,t),a+(t<0?.42:.6),a+1.08);t(Wu[(r+e)%5],y(f(i,-.07),a+1.08),y(f(i,.07),a+1.08),y(f(i+.72,.07),a+1.08),y(f(i+.72,-.07),a+1.08))}}),(e||c.rail!==`glass`)&&n(c.rail===`solid`?c.tint:c.tint+` rail`,f(l,0),f(l+k,0),a+.06,a+(c.rail===`solid`?.98:.96)),d.nook=null,c.plants&&_>.25&&v(()=>{for(let t=0;t<2;t++)T(f(l+k*(t+.5)/2,-.12),a+.85,.3,.45+.4*ku(i,e,r,t),9)})}for(let e=0;e<=O;e++){let t=D+e*k;c.fin&&e%4==0?o(f,c.fin,t,h/2-.15,.32,h+.3,a-.2,a+p):n(c.wall,f(t-.07,.05),f(t+.07,.05),a,s)}}}return d.part=`plain`,w(e,_,c),_}function C(e,t,r,i){let a=Math.floor(t/4.6),o=t/Math.max(1,a);for(let c=0;c<a;c++){let a=(c+.5)*o,l=Math.max(f(...e(a-1.5,-.5)),f(...e(a+1.5,-.5)));for(let t=r-3.3;t>l-.5;t-=3.3){n(i,e(a-1.7,-.05),e(a+1.7,-.05),t,t+2.75),n(`#1d2c33 glass`,e(a-1.45,-.09),e(a+1.45,-.09),t,t+2.1);for(let n=0;n<6;n++){let r=Math.PI*n/6,i=Math.PI*(n+1)/6;s(`#1d2c33 glass`,y(e(a,-.09),t+2.1),y(e(a+1.45*Math.cos(r),-.09),t+2.1+.5*Math.sin(r)),y(e(a+1.45*Math.cos(i),-.09),t+2.1+.5*Math.sin(i)))}}ku(a,t)>.25&&v(()=>T(e(a,-1),l-.2,.7+.6*ku(a,r),1+.7*ku(t,a),34))}}function w(e,i,{parapet:a=Fu,roof:o=zu}){g(`cast`,()=>r(o,e,i+.05));for(let r=0;r<e.length;r++){let{at:o,length:s}=u(e[r],e[(r+1)%e.length]);n(a,o(0,0),o(s,0),i,i+.85),n(a,o(.3,.35),o(s-.3,.35),i,i+.85),t(a,y(o(0,0),i+.85),y(o(.3,.35),i+.85),y(o(s-.3,.35),i+.85),y(o(s,0),i+.85))}}function T([e,n],r,i,a,o){let s=ku(e,n)>.8?[`#b03a78 leaf`,`#c9508c leaf`]:null;for(let c=0;c<o;c++){let l=(c+.5)/o,u=c*2.39996+e,d=i*Math.sqrt(1-(l*1.7-.7)**2*.96)*(.75+.4*ku(e,c,n)),f=Math.min(.33,i*.5)*(.8+.5*ku(c,n)),p=[e+Math.cos(u)*d,r+a*l,n+Math.sin(u)*d],m=u+1.2*(ku(n,c)-.5),h=Math.cos(m),g=Math.sin(m),_=.15+.9*ku(c,e),v=[p[0]+h*f,p[1]+_*f,p[2]+g*f],y=[p[0]-g*f*.42,p[1]+f*.22,p[2]+h*f*.42],b=[p[0]+g*f*.42,p[1]+f*.18,p[2]-h*f*.42],x=[p[0]-h*f*.6,p[1]-.25*f,p[2]-g*f*.6],S=s&&l>.45&&c%3?s[c%2]:l<.3?`#2f4a22 leaf`:[`#3d5f2b leaf`,`#4c7434 leaf`,`#5b8440 leaf`][c%3];t(S,x,b,v,y)}}let E=(e,t,n)=>{let r=e.map(e=>e[0]),i=e.map(e=>e[1]),a=u([0,0],[1,0]).at;for(let s=0,c=0;s<n*9&&c<n;s++){let l=Math.min(...r)+ku(s,n)*(Math.max(...r)-Math.min(...r)),u=Math.min(...i)+ku(n,s,3)*(Math.max(...i)-Math.min(...i));[[-2,-2],[2,-2],[2,2],[-2,2]].some(([t,n])=>!Ou(e,l+t,u+n))||(c++,o((e,t)=>a(l+e,u+t),c%5?`#c4c8c8`:Pu,0,0,c%5?1.5:3.6,c%5?1.1:3,t,t+(c%5?1:2.6),c%5?`#8f9696`:zu))}};function D(e,n){let[r,i,,a]=e,o=u(r,i),s=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.sign((a[0]-r[0])*-(i[1]-r[1])+(a[1]-r[1])*(i[0]-r[0]));for(let e=0;e+1.7<s;e+=2.2)for(let r=0;r+5.8<o.length;r+=6){let i=(e,t,r)=>y(o.at(e,c*t),n+r);t(`#16233a glass`,i(r,e,.3),i(r+5.7,e,.3),i(r+5.7,e+1.7,.75),i(r,e+1.7,.75)),t(`#5d7190`,i(r,e+.82,.54),i(r+5.7,e+.82,.54),i(r+5.7,e+.88,.56),i(r,e+.88,.56))}}let O=e=>{for(let t=0;t<2;t++)e=e.flatMap((t,n)=>{let r=e[(n+1)%e.length];return[[t[0]*.75+r[0]*.25,t[1]*.75+r[1]*.25],[t[0]*.25+r[0]*.75,t[1]*.25+r[1]*.75]]});return e},k=e=>he.area(e.map(([e,t])=>({x:e,y:t})));function A(e,i){e=O(k(e)>0?e:[...e].reverse());let a=du(e,-.5),o=du(e,-1.3),s=e.length,c=i+.15,l=i+.04,d=du(e,1.5);k(d)>.3*k(e)||(d=du(e,.4));for(let r=0;r<s;r++){let u=(r+1)%s;t(`#e9e2d3 coping`,y(e[r],c),y(e[u],c),y(a[u],c),y(a[r],c)),n(`#d9d0bf`,a[r],a[u],i-.1,c),n(`#2f86a8 mosaic`,e[r],e[u],l-.05,c);let f=y(a[r],i+.02),p=y(a[u],i+.02),[m,g]=[o[r],o[u]].map(e=>y(e,i+.02));for(let[e,t]of[[f,.6],[m,0],[g,0],[f,.6],[g,0],[p,.6]])h.at.push(...e),h.dark.push(t);t(`#7ccfd2 water`,y(e[r],l),y(e[u],l),y(d[u],l),y(d[r],l),1,1,.55,.55)}r(`#7ccfd2 water`,d,l,.55),v(()=>{for(let n of[Math.floor(s*.2),Math.floor(s*.7)]){let{at:r}=u(e[n],e[(n+1)%s]);for(let e of[-.25,.25])for(let[n,i,a,o]of[[-.45,0,-.45,.75],[-.45,.75,-.2,.95],[-.2,.95,.12,.75],[.12,.75,.12,-.3]])for(let s of[-.022,.022])t(`#c3cace`,y(r(e-.022,n+s),c+i),y(r(e+.022,n+s),c+i),y(r(e+.022,a+s),c+o),y(r(e-.022,a+s),c+o))}}),m.pools.push([e,i])}function j(e,t,n,r,i){let a=(i,a)=>{let o=i*Math.PI/4;return y(e(Math.cos(o)*t*a,Math.sin(o)*n*a),r+.02)},o=(e,t)=>{h.at.push(...e),h.dark.push(t)};for(let e=0;e<8;e++){let t=a(e,.55),n=a(e+1,.55),r=a(e,1),s=a(e+1,1);for(let[e,c]of[[a(0,0),i],[t,i*.8],[n,i*.8],[t,i*.8],[r,0],[s,0],[t,i*.8],[s,0],[n,i*.8]])o(e,c)}}function M(e,n,r,i,o){let l=.86+.16*o,u=1.5,d=n+2.82,f=n+2.2,p=(t,n,r)=>y(e(n*Math.cos(t),n*Math.sin(t)),r);if(v(()=>{a(`#d9d2c4`,c(e,0,0,.021,5),n,d+.12),a(`#8f8a80`,c(e,0,0,.34,8),n,n+.09)}),o>.9)for(let e=0;e<6;e++){let t=e*Math.PI/3,a=t+Math.PI/3;s(e%2?r:i,p(t,.17,n+1.15),p(a,.17,n+1.15),p(t,.03,d)),s(e%2?r:i,p(a,.17,n+1.15),p(a,.03,d),p(t,.03,d))}else{for(let e=0;e<8;e++){let a=e*Math.PI/4,o=a+Math.PI/8,c=a+Math.PI/4,m=e%2?r:i,h=p(a,.001,d),_=d-.36,y=p(a,u*.55,_),b=p(o,u*.5,_-.06),x=p(c,u*.55,_),S=p(a,u,f),C=p(o,u*.915,f+.055),w=p(c,u,f),T=l,E=l*.9;g(`cast`,()=>{s(m,h,y,b,T,T,E),s(m,h,b,x,T,E,T),t(m,y,S,C,b,T,T,E,E),t(m,b,C,w,x,E,E,T,T)}),v(()=>{let e=(e,t,n,r)=>p(e,t*1.004,n-r);t(m,S,e(a,u,f,.17),e(o,u*.915,f+.055,.2),C,T,.9,.9,E),t(m,C,e(o,u*.915,f+.055,.2),e(c,u,f,.17),w,E,.9,.9,T);let r=.012;t(`#cfc8ba`,p(a-r,.05,n+1.75),p(a+r,.05,n+1.75),p(a+r/2,u*.55,_-.03),p(a-r/2,u*.55,_-.03)),t(`#cfc8ba`,p(a-.02,.2,d-.15),p(a+.02,.2,d-.15),p(a+.008,u,f-.005),p(a-.008,u,f-.005))})}s(r,p(0,.22,d+.02),p(2.09,.22,d+.02),p(1,.001,d+.16)),s(r,p(2.09,.22,d+.02),p(4.19,.22,d+.02),p(1,.001,d+.16)),s(r,p(4.19,.22,d+.02),p(6.28,.22,d+.02),p(1,.001,d+.16))}}function N(e,r,i){let a=[.12,.5,.72,.95][Math.floor(i*4)],s=Gu[Math.floor(i*37)%4],c=`#8b6a4b wood`,l=Math.cos(a),u=Math.sin(a),d=(e,t)=>[.32+e*l-t*u,r+.34+e*u+t*l];v(()=>{for(let t of[-.32,.32]){o(e,c,t,-.12,.05,1.95,r+.24,r+.31);for(let n of[-.98,.74])o(e,c,t,n,.055,.055,r,r+.24)}if(o(e,c,0,-1.08,.64,.05,r+.24,r+.31),o(e,c,0,.84,.64,.05,r+.24,r+.31),i>.55){let a=Wu[Math.floor(i*91)%5];t(a,y(e(-.33,-1.05),r+.435),y(e(.33,-1.05),r+.435),y(e(.33,.1),r+.435),y(e(-.33,.1),r+.435));for(let t of[-.335,.335])n(a,e(t,-1.05),e(t,.1),r+.3,r+.435)}}),o(e,s,0,-.76,.6,.63,r+.31,r+.42),o(e,s,0,-.1,.6,.65,r+.31,r+.42);let f=(t,n,r)=>{let[i,a]=d(n,r);return y(e(t,i),a)};for(let[e,n,r,i]of[[-.05,.68,.1,.3],[.46,.66,.17,.24]]){t(s,f(-i,e,r),f(i,e,r),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,n,-.01),f(-i,n,-.01),.6,.6,.6,.6),t(s,f(-i,n,-.01),f(i,n,-.01),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,e,r),f(-i,e,r));for(let a of[-i,i])t(s,f(a,e,-.01),f(a,n,-.01),f(a,n,r),f(a,e,r),.9,.9,.9,.9)}}function P(e,t,n,r,i=`#efebe0 cloth`,o=4.2,s=t===void 0?null:Lu){let l=e.map(e=>e[0]),u=e.map(e=>e[1]);for(let s=Math.min(...l)+1.5,d=0;s<Math.max(...l);s+=o,d++)for(let l=Math.min(...u)+1.5,p=0;l<Math.max(...u);l+=o,p++){let o=s+ku(d,p)*.9,u=l+ku(p,d,5)*.9,m=(t,r)=>Ou(e,t,r)&&!n.some(e=>Ou(e,t,r)),h=ku(d,p,11);if(![[-1.75,-1.75],[1.75,-1.75],[1.75,1.75],[-1.75,1.75]].every(([e,t])=>m(o+e,u+t)))continue;let g=t??f(o,u)+.03,_=(e,t,n)=>{let i=Math.cos(e),a=Math.sin(e),s=o+t*Math.cos(r)-n*Math.sin(r),c=u+t*Math.sin(r)+n*Math.cos(r);return(e,t)=>[s+e*i-t*a,c+e*a+t*i]};h>.08&&j(_(0,0,.1),2.4,2.4,g,.38),h>.08&&M(_(r+h*6,0,.1),g,i,i.startsWith(`#efebe0`)?`#e6e0d1 cloth`:`#efebe0 cloth`,ku(p,d,3));for(let e of[-.92,.92]){let t=ku(d,p,e),n=_(r+(t-.5)*.34,e,(ku(p,e,d)-.5)*.35);t>.93||(j(n,.85,1.45,g,.6),N(n,g,ku(e,d,p)))}h>.35&&v(()=>{let e=_(r,0,-.45);a(`#d8cfbd wood`,c(e,0,0,.23,7),g+.4,g+.44),a(`#8b6a4b wood`,c(e,0,0,.04,4),g,g+.4),h>.6&&a(h>.8?`#e2742f`:`#bfe0dc`,c(e,.07,.05,.035,5),g+.44,g+.58)})}}function F(e,t,r=3.4){let i=e.map(e=>e[0]),a=e.map(e=>e[1]);v(()=>{for(let s=Math.min(...i)+1.6,c=0;s<Math.max(...i);s+=r,c++)for(let i=Math.min(...a)+1.6,l=0;i<Math.max(...a);i+=r,l++){if(![[-1.2,0],[1.2,0],[0,1.2],[0,-1.2]].every(([t,n])=>Ou(e,s+t,i+n)))continue;let r=ku(c,l)*3,a=(e,t)=>[s+e*Math.cos(r)-t*Math.sin(r),i+e*Math.sin(r)+t*Math.cos(r)];o(a,`#8b6a4b wood`,0,0,.85,.85,t+.7,t+.75),o(a,`#4d4a45`,0,0,.08,.08,t,t+.7);for(let e=0;e<4;e++){let r=e*Math.PI/2+.3*(ku(e,c,l)-.5),i=(e,t)=>a(Math.cos(r)*(.78+t)-Math.sin(r)*e,Math.sin(r)*(.78+t)+Math.cos(r)*e);o(i,`#e6ddca`,0,0,.44,.44,t+.42,t+.47),n(`#e6ddca`,i(-.22,.22),i(.22,.22),t,t+.92);for(let e of[-.2,.2])n(`#e6ddca`,i(e,-.2),i(e,-.16),t,t+.42)}}})}function I(e,n,r,i){let{at:a,length:s}=u(e,n),c=Math.max(1,Math.round(s/2.2)),l=e=>r+(i-r)*e/s;for(let e=0;e<c;e++){let n=e*s/c,r=(e+1)*s/c,i=(e,i,o=.07)=>t(Pu,y(a(n,0),l(n)+e),y(a(n,0),l(n)+e+o),y(a(r,0),l(r)+i+o),y(a(r,0),l(r)+i));o(a,Pu,n,0,.12,.12,l(n),l(n)+1.1),i(1,1,.09),i(.12,.95),i(.95,.12)}}let ee=(e,t,n=Lu)=>g(`cast`,()=>a(Ru,e,x(e)-1.5,t,n)),[te,ne,re,ie,ae,L]=ia.hotels,oe=(e,t)=>n=>n.reduce((n,r)=>Math.hypot(r[0]-e,r[1]-t)<Math.hypot(n[0]-e,n[1]-t)?r:n),R=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(oe(e[n],e[n+1])(te));return he.area(t.map(([e,t])=>({x:e,y:t})))>0==he.area(te.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},se=R(-1335.1,-97.6,-1334.8,-100.4,-1287.7,-114.3,-1291.3,-130.6,-1268.4,-136.4,-1247.8,-56.3,-1275.4,-51.9,-1285.5,-92.2,-1339,-79.6),ce=R(-1375.7,-82.7,-1335.1,-97.6,-1339,-79.6,-1340.9,-86,-1377,-74.4,-1410.5,-47,-1416.7,-54.6),z=S(se,b(se)+.35,0,10,{wall:Fu,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#a9d2d4`,foot:Iu},x(se)-1);E(se,z+.05,22);for(let[e,t,n,r]of[[1125,455,34,40],[935,545,36,34],[995,525,34,34],[1150,550,32,34]])o((n,r)=>[-1560+e/4+n,-220+t/4+r],Fu,0,0,n/4,r/4,z,z+3.2,zu);let le=b(ce)+.3;g(`cast`,()=>a(Iu,ce,x(ce)-1,le+6.8,Lu));for(let e=0;e<ce.length;e++){let{at:t,length:r}=u(ce[e],ce[(e+1)%ce.length]),i=Math.max(1,Math.round(r/4.4)),a=r/i,o=le;if(C(t,r,o,`#d99a5b plaster`),n(Pu,t(0,-.12),t(r,-.12),o+6.5,o+6.95),n(Pu,t(0,-.12),t(r,-.12),o+3.2,o+3.5),r>3)for(let r=0;r<i;r++)for(let i of[0,3.4]){let c=(r+.5)*a,l=Math.min(1.6,a/2-.4),u=o+i+1.55,d=(e,r,i,a)=>{n(e,t(c-r,i),t(c+r,i),a,u);for(let n=0;n<8;n++){let a=Math.PI*n/8,o=Math.PI*(n+1)/8;s(e,y(t(c,i),u),y(t(c+r*Math.cos(a),i),u+r*.85*Math.sin(a)),y(t(c+r*Math.cos(o),i),u+r*.85*Math.sin(o)))}};d(`#e08a45 plaster`,l,-.06,o+i+.05),d(Vu[(r+e)%4],l-.28,-.1,o+i+.05),i&&(n(`#b9d3bd`,t(c-l,-.2),t(c+l,-.2),o+i+.1,o+i+.95),n(Pu,t(c-l,-.22),t(c+l,-.22),o+i+.95,o+i+1.05)),m.push([t(c-l+.4,-.13),t(c+l-.4,-.13),o+i+.1,u])}n(`#b9d3bd`,t(0,.15),t(r,.15),o+6.8,o+7.75),n(Pu,t(0,.13),t(r,.13),o+7.75,o+7.88)}E(ne,S(ne,b(ne)+.35,0,5,{wall:Fu,slab:`#fbfaf6 plaster`,rail:`solid`,tint:`#fbfaf5 plaster`,plants:!0,roof:`#8d948f roof`,foot:Fu,depth:1.9},x(ne)-1)+.05,26);let ue=b(re)+.3,de=ue+5;g(`cast`,()=>a(Iu,re,x(re)-1,de,`#66793f leaf`));for(let e=0;e<re.length;e++){let{at:r,length:i}=u(re[e],re[(e+1)%re.length]);for(let a=.6;a+3.4<i;a+=4)n(Vu[Math.floor(a)%4],r(a,-.06),r(a+3.2,-.06),ue+.2,ue+3.2),n([`#c9502f cloth`,`#2f8a86 cloth`,`#e2a32c cloth`][Math.floor(ku(e,a)*3)],r(a-.1,-.9),r(a+3.3,-.9),ue+3.2,ue+3.75),t(Pu,y(r(a-.1,0),ue+3.9),y(r(a-.1,-.9),ue+3.75),y(r(a+3.3,-.9),ue+3.75),y(r(a+3.3,0),ue+3.9));n(Pu,r(0,0),r(i,0),de,de+.5),i>3&&I(r(0,.1),r(i,.1),de+.3,de+.3)}E(ae,S(ae,b(ae)+.35,0,6,{wall:Fu,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#7fc0dd`,fin:`#d8552e plaster`,roof:`#6b7177 roof`,foot:Fu},x(ae)-1)+.05,12);let B=ia.pools[2],fe=Au.roof;a(Pu,fe,de,de+.28,Lu),A(B,de+.28),P(fe,de+.28,[du(B,k(B)>0?-.6:.6)],.4,void 0,3.8),a(`#8a6a4c`,Eu(1455,828,1478,818,1520,842,1566,902,1535,942,1498,902,1468,868),de,de+.5,Bu);{let[e,t]=Du(1686,985)[0],r=c((n,r)=>[e+n,t+r],0,0,4.2,12);for(let n=0;n<12;n++)s(n%2?`#a8392f seam`:`#b9483c seam`,y(r[n],de+3),y(r[(n+1)%12],de+3),y([e,t],de+4.6));for(let e=0;e<12;e+=2)n(Pu,r[e],[r[e][0]+.15,r[e][1]+.15],de,de+3)}let V=b(ie)+.3;g(`cast`,()=>a(`#d9ccb4 plaster`,ie,x(ie)-1,V+7,`#e3e1da roof`));for(let e=0;e<ie.length;e++){let{at:r,length:i}=u(ie[e],ie[(e+1)%ie.length]);for(let e=0;e<i;e+=10)l(r(e,3),14,V+9);n(Pu,r(0,-.1),r(i,-.1),V+6.5,V+7.4);for(let e=1;e+4<i;e+=5)n(Vu[Math.floor(e/5)%4],r(e,-.05),r(e+3.6,-.05),V+.2,V+3),n(`#a8332b cloth`,r(e-.2,-1.2),r(e+3.8,-1.2),V+3,V+3.7),t(`#c14a3d cloth`,y(r(e-.2,0),V+4.1),y(r(e-.2,-1.2),V+3.7),y(r(e+3.8,-1.2),V+3.7),y(r(e+3.8,0),V+4.1))}let H=u(ie[0],ie[1]);o(H.at,`#7c2c2c`,H.length/2,-3,24,7,V+4.8,V+5.6,`#f6bf44`);for(let e of[-10,-6,6,10])o(H.at,Pu,H.length/2+e,-5.6,.65,.65,V-1,V+4.8);let pe=b(L)+.35,me={wall:Iu,slab:`#f4efe3 plaster`,rail:`glass`,tint:`#9cc9cb`,foot:Ru,floor:3.4},U=S(L,pe,0,4,me,x(L)-1),ge=Eu(430,754,560,667,613,745,601,753,617,776,670,742,680,735,711,781,646,824,664,849,528,939),_e=S(ge,pe,4,6,me,U);E(ge,_e+.05,9),D(Eu(496,800,602,736,624,772,518,836),_e+.05),D(Eu(196,975,262,934,290,975,222,1018),U+.05),D(Eu(302,905,384,856,400,880,318,930),U+.05);let W=ia.pools[0],ve=Eu(722,630,745,605,790,600,798,622,770,645,735,652),ye=Eu(952,604,985,600,1e3,622,994,650,965,657,950,640),be=Au.swim,xe=Au.sonesta,Se=Math.max(b(xe),b(W))+.15;ee(xe,Se);for(let e of[W,ve,ye])A(e,Se);P(xe,Se,[W,ve,ye].map(e=>du(e,k(e)>0?-.6:.6)),.9),o(((e,t)=>(e,t)=>[-1356.25+e,-81.25+t])(815,555),`#d9d2c2`,0,0,4,4,Se,Se+5.5,`#2b8fb0`);for(let[e,n,r,i,o,s]of[[`#e2572f`,805,560,765,612,1.6],[`#f0b323`,825,565,782,618,-1.4],[`#2aa39b`,830,545,850,592,1.9]]){let[l,f]=Du(n,r,i,o),p=u(l,f),m=.62,h=e=>{let t=e/22;return y(p.at(t*p.length,s*Math.sin(t*Math.PI*2)*(1-t*.5)),Se+1.15+4.9*(1-t)**1.4)},_=Array.from({length:23},(e,t)=>{let n=h(t),r=h(t+.01),i=r[0]-n[0],a=r[2]-n[2],o=Math.hypot(i,a),s=-a/o,c=i/o;return Array.from({length:11},(e,t)=>{let r=t/10*Math.PI*2,i=[s*Math.sin(r),-Math.cos(r),c*Math.sin(r)];return{n:i,at:e=>[n[0]+i[0]*e,n[1]+i[1]*e,n[2]+i[2]*e]}})});g(`cast`,()=>{for(let n=0;n<22;n++)for(let r=0;r<10;r++){if(n>17&&r>2&&r<7)continue;let[i,a,o,s]=[_[n][r],_[n][r+1],_[n+1][r+1],_[n+1][r]];if(t(e,i.at(m),a.at(m),o.at(m),s.at(m)),d.bend(i.n,a.n,o.n,s.n),n%4==0&&n)for(let[e,n]of[[m,0],[.71,1]]){let r=t=>[t[0]+(s.at(e)[0]-i.at(e)[0])*.12,t[1]+(s.at(e)[1]-i.at(e)[1])*.12,t[2]+(s.at(e)[2]-i.at(e)[2])*.12];n?t(`#e9e6dc`,i.at(e),a.at(e),r(a.at(e)),r(i.at(e))):t(`#e9e6dc`,i.at(m),a.at(m),a.at(.71),i.at(.71))}}});for(let e of[4,9,14]){let[t,n,r]=h(e);a(`#cfd3d2`,c((e,n)=>[t+e,r+n],0,0,.09,6),Se,n-m)}}A(be,b(be)+.3);let Ce=ia.pools[1],we=Au.plage,Te=b(we)+.15;ee(we,Te),A(Ce,Te),P(we,Te,[du(Ce,k(Ce)>0?-.6:.6)],1.2,`#3f74a8 cloth`,3.6);let Ee=Eu(418,1005,440,985,468,982,485,998,480,1022,455,1040,428,1040,418,1025),De=Au.point,Oe=b(De)+.15;ee(De,Oe),A(Ee,Oe),P(De,Oe,[du(Ee,k(Ee)>0?-.6:.6)],.3,void 0,3.8);let{edge:ke,sun:Ae}=Au,je=Math.max(b(ke),b(Ae))+.15;ee(Ae,je,`#dccfb2 paving`),ee(ke,je),A(ke,je),P(Ae,je,[],.2,void 0,3.6,`#dccfb2 paving`);for(let e of[Au.tents,Au.bar,Eu(385,1085,470,1055,530,1045,525,1068,400,1102)]){let t=b(e)+.3;g(`cast`,()=>a(Pu,e,t+4,t+4.5,`#e9e7e0 roof`)),r(Bu,e,t+3.98);for(let n of e)l(n,10,t+6);for(let n=0;n<e.length;n++){let{at:r,length:i}=u(e[n],e[(n+1)%e.length]);for(let e=.4;e<i;e+=5)o(r,Pu,e,.5,.3,.3,t-2,t+4);i>9&&I(r(.3,.2),r(i-.3,.2),t,t)}ee(e,t,Bu),F(e,t)}for(let e of ia.maho){let t=b(e)+.3,r=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length],[0,0]);g(`cast`,()=>i(Iu,e,x(e)-1,t+4.2));for(let i=0;i<e.length;i++){let a=e[i],c=e[(i+1)%e.length],{at:l,length:d}=u(a,c),f=e=>y([r[0]+(e[0]-r[0])*1.08,r[1]+(e[1]-r[1])*1.08],t+4.1);s(i%2?`#6f9a7e seam`:`#74a083 seam`,f(a),f(c),y(r,t+8.6));for(let e=.8;e+2.4<d;e+=3.2){n(Pu,l(e-.1,-.05),l(e+2.2,-.05),t+.1,t+3),n(Vu[i%4],l(e,-.09),l(e+2.1,-.09),t+.2,t+2.9);for(let r of[.7,1.4])n(Pu,l(e+r-.03,-.11),l(e+r+.03,-.11),t+.2,t+2.9);o(l,Pu,e+1.05,-.12,2.5,.24,t+.02,t+.1)}}l(r,14,t+10)}let G=Du(135,1098,200,1128,236,1160,300,1146,385,1108,500,1096,548,1098,600,1056,640,998,700,982,800,982,880,964,945,958),Me=G.map(e=>Math.max(f(...e)+.8,3));for(let e=1;e<G.length;e++){let n=G[e-1],r=G[e],{at:i,length:a}=u(n,r),o=Math.ceil(a/3),s=t=>Me[e-1]+(Me[e]-Me[e-1])*t/a;for(let e=0;e<o;e++){let n=e*a/o,r=(e+1)*a/o;t(Ru,y(i(n,0),-.5),y(i(n,0),s(n)),y(i(r,0),s(r)),y(i(r,0),-.5))}for(let n of[-.3,.3])t(`#e0d6c2`,y(i(0,n),Me[e-1]+.12),y(i(0,n-.25*n),Me[e-1]),y(i(a,n-.25*n),Me[e]),y(i(a,n),Me[e]+.12));t(`#e0d6c2 coping`,y(i(0,-.3),Me[e-1]+.12),y(i(0,.3),Me[e-1]+.12),y(i(a,.3),Me[e]+.12),y(i(a,-.3),Me[e]+.12)),I(n,r,Me[e-1]+.1,Me[e]+.1)}function K(e,n,r,i){for(let a=1;a<e.length;a++){let{at:o,length:s}=u(e[a-1],e[a]),c=Math.ceil(s/2.5),l=e=>Math.max(f(...o(e,-n/2)),f(...o(e,0)),f(...o(e,n/2)))+.12;for(let e=0;e<c;e++){let u=e*s/c-(e?0:n*.2),d=(e+1)*s/c+(e===c-1?n*.2:0),f=r[Math.floor(ku(a,e,n)*r.length)];t(f,y(o(u,-n/2),l(u)),y(o(u,n/2),l(u)),y(o(d,n/2),l(d)),y(o(d,-n/2),l(d)));for(let e of[-1,1])t(i,y(o(u,e*n/2),l(u)-.3),y(o(u,e*n/2),l(u)+.1),y(o(d,e*n/2),l(d)+.1),y(o(d,e*n/2),l(d)-.3))}}}let Ne=[`#a67c68 brick`],q=[`#b5ad9f paving`];return K(Du(842,752,905,746,945,736,980,726,1020,716,1080,706,1155,693,1185,690),4.4,Ne,`#d9cdb9`),K([...Array(13)].map((e,t)=>Du(725+74*Math.cos(t*Math.PI/6),776+66*Math.sin(t*Math.PI/6))[0]),5,q,`#ddd6c8`),K(Du(797,762,842,752),5,q,`#ddd6c8`),K(Du(692,882,730,858,768,832,806,800,836,764),2,q,`#ddd6c8`),K(Du(960,905,1020,922,1060,930,1098,924,1115,960),1.8,q,`#ddd6c8`),P(Eu(757,905,830,896,880,912,880,950,830,962,772,972),void 0,[],.3,void 0,4.4),P(Eu(1010,942,1052,934,1100,975,1104,1060,1060,1062,1022,1e3),void 0,[],-.7,`#6f86bd cloth`,4.6),p(`Maho resorts`,3200),m}var qu=new URL(`cover-DIuFlkBw.webp`,import.meta.url).href,Ju=new URL(`ground_sfg-CLeDfbeP.webp`,import.meta.url).href,Yu=new URL(`ground_sxm-DGHOyg50.webp`,import.meta.url).href,Xu=new URL(`island-LzQsKz5u.json`,import.meta.url).href,Zu=new URL(`island-B79qdyHy.webp`,import.meta.url).href,Qu=new URL(`relief-BjQpl_nl.webp`,import.meta.url).href,$u=new URL(`seabed-D-byNmqS.webp`,import.meta.url).href;function ed(e,t,n,r){let i=new Float32Array(t*n),a=Math.fround(1.414);for(let t=0;t<i.length;t++)i[t]=e[t]===r?0:1e6;for(let e=0,r=0;e<n;e++)for(let n=0;n<t;n++,r++){let o=i[r];o!==0&&(n&&i[r-1]+1<o&&(o=i[r-1]+1),e&&(i[r-t]+1<o&&(o=i[r-t]+1),n&&i[r-t-1]+a<o&&(o=i[r-t-1]+a),n<t-1&&i[r-t+1]+a<o&&(o=i[r-t+1]+a)),i[r]=o)}for(let e=n-1,r=t*n-1;e>=0;e--)for(let o=t-1;o>=0;o--,r--){let s=i[r];s!==0&&(o<t-1&&i[r+1]+1<s&&(s=i[r+1]+1),e<n-1&&(i[r+t]+1<s&&(s=i[r+t]+1),o<t-1&&i[r+t+1]+a<s&&(s=i[r+t+1]+a),o&&i[r+t-1]+a<s&&(s=i[r+t-1]+a)),i[r]=s)}return i}var td=(e,t)=>Object.assign(document.createElement(`canvas`),{width:e,height:t});function nd(e){let t=e(16,16).getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`rgb(200,100,50)`,t.fillRect(0,0,16,16);let n=t.getImageData(0,0,16,16).data,r=0;for(let e=0;e<n.length;e+=4)n[e]===200&&n[e+1]===100&&n[e+2]===50&&r++;return r>128}async function rd(e,t,n,r){let i=await fetch(e,{signal:r});if(!i.ok)throw Error(`${e} ${i.status}`);let a=new Uint8Array(await new Response(i.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),o=new Uint8Array(t),s=2**n-1,c=8/n;if(a.length!==Math.ceil(t/c))throw Error(`${e} has ${a.length} bytes`);for(let e=0;e<t;e++)o[e]=(a[e/c|0]>>e%c*n&s)*255/s;return o}function id(e,t,n,r,i){e.beginPath();for(let a=0;a<t.length;a+=2)e.lineTo((t[a]-n.x0)*r,(t[a+1]-n.z0)*i);e.closePath(),e.fill(),e.stroke()}function ad(e,{rect:t,w:n,h:r,basins:i},a){let o=a(n,r).getContext(`2d`,{willReadFrequently:!0}),s=n/(t.x1-t.x0),c=r/(t.z1-t.z0),l=()=>{let e=o.getImageData(0,0,n,r).data,t=new Uint8Array(n*r);for(let n=0;n<t.length;n++)t[n]=e[n*4+3];return t};o.drawImage(e,0,0,n,r);let u=l();if(!i)return{land:u,ponds:null};o.clearRect(0,0,n,r),o.setTransform(s,0,0,c,-t.x0*s,-t.z0*c),o.lineWidth=60;for(let e of i)id(o,e,{x0:0,z0:0},1,1);return{land:u,ponds:l()}}function od(e,t,n,r){let{width:i,height:a}=e,o=r(i,a).getContext(`2d`,{willReadFrequently:!0});o.drawImage(e,0,0),o.fillStyle=o.strokeStyle=`#000`,o.lineWidth=1.1,o.lineJoin=`round`;for(let e of t)id(o,e,n,i/(n.x1-n.x0),a/(n.z1-n.z0));let s=o.getImageData(0,0,i,a).data,c=new Uint8Array(i*a);for(let e=0;e<c.length;e++)c[e]=s[e*4];return c}async function sd(e,t){let{from:n,plain:r,rect:i,w:a,h:o,basins:s,far:c,signal:l}=e,u=a*o,d=(i.x1-i.x0)/a,f,p=null;if(nd(t)){let r=await fetch(n,{signal:l});if(!r.ok)throw Error(`${n} ${r.status}`);let i=await createImageBitmap(await r.blob());({land:f,ponds:p}=ad(i,e,t)),i.close()}else{let e=await rd(r,s?2*u:u,1,l);f=e.slice(0,u),s&&(p=e.slice(u))}return{...ld({land:f,ponds:p,w:a,h:o,px:d,far:c}),rect:i,w:a,h:o,px:d,limit:c,ponds:!!p}}function cd({rect:e,w:t,h:n,px:r,off:i,inside:a,limit:o}){let s=(r,i)=>{let a=Math.floor((r-e.x0)/(e.x1-e.x0)*t),o=Math.floor((i-e.z0)/(e.z1-e.z0)*n);return a<0||o<0||a>=t||o>=n?-1:o*t+a};return{index:s,rect:e,inland:(e,t)=>{let n=s(e,t);return n<0?1e6:a[n]*r},offshore:(e,t)=>{let n=s(e,t);return n<0?o:i[n]*r}}}function ld({land:e,ponds:t,w:n,h:r,px:i,far:a}){let o=e.map(e=>+(e>127)),s=ed(o,n,r,1),c=ed(o,n,r,0),l=t?4:1,u=new Uint8Array(s.length*l);for(let e=0;e<s.length;e++)u[e*l]=255*Math.sqrt(Math.min(1,s[e]*i/a));if(t){let e=new Uint8Array(s.length),l=new Int32Array(s.length),d=0,f=t=>{!e[t]&&!o[t]&&(e[t]=1,l[d++]=t)};for(let e=0;e<n;e++)f(e),f((r-1)*n+e);for(;d;){let e=l[--d],t=e%n;t&&f(e-1),t<n-1&&f(e+1),e>=n&&f(e-n),e<s.length-n&&f(e+n)}for(let i=0;i<s.length;i++)if(!e[i]&&!o[i]){let e=i%n,a=(i-e)/n;for(let i=Math.max(0,a-2);i<Math.min(r,a+3);i++)t.fill(255,i*n+Math.max(0,e-2),i*n+Math.min(n,e+3))}for(let e=0;e<s.length;e++)u[e*4+1]=t[e]||(c[e]*i>60?128:0);ud({off:s,inside:c,ponds:t,w:n,h:r,px:i,far:a,bytes:u})}return{off:s,inside:c,bytes:u}}function ud({off:e,inside:t,ponds:n,w:r,h:i,px:a,far:o,bytes:s}){let c=(e,t)=>Math.min(i-1,Math.max(0,t+.5|0))*r+Math.min(r-1,Math.max(0,e+.5|0)),l=(t,n)=>Math.min(o,e[c(t,n)]*a),u=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},d=60/a,f=130/a,p=160/a;for(let i=0;i<e.length;i++){if(s[i*4+2]=s[i*4+3]=128,e[i]*a>170||t[i]>3||n[i])continue;let o=i%r,m=(i-o)/r,h=l(o+d,m)-l(o-d,m),g=l(o,m+d)-l(o,m-d),_=Math.sqrt(h*h+g*g)||1,v=h/_,y=g/_,b=c(o+v*p,m+y*p),x=(l(o-y*f,m+v*f)+l(o+y*f,m-v*f))/2-l(o,m),S=u(-.9,.7,.91*v-.41*y),C=n[b]?0:u(78,138,e[b]*a)*(.6+.4*S)*(1-u(6,34,x)*(.8-.4*S));s[i*4+2]=128+Math.round(127*v*C),s[i*4+3]=128+Math.round(127*y*C)}}async function dd({wide:e,fine:t,height:n,heights:r,squares:i,runways:a,rect:o},s,c){let l=await sd(e,s),u=await sd(t,s);c(`maps`,{far:l,near:u});let d=at(n,new Int16Array(r)),f=Object.assign(cd(l),{squares:i});c(`ground`,fd({field:d,far:f},ct(d,a.map(ot),lt(f,cd(u))),o))}function fd({field:e,far:t},n,r){let{cols:i,rows:a,x0:o,z0:s,dx:c,dz:l}=e,u=[],d=[],f=(e,n,r,i)=>{for(let a=.17;a<1;a+=.33)for(let o=.17;o<1;o+=.33)if(t.offshore(e+o*r,n+a*i)<24)return!0;return!1},p=Math.floor((r.x0-o)/c/8),m=Math.ceil((r.x1-o)/c/8),h=Math.floor((r.z0-s)/l/8),g=Math.ceil((r.z1-s)/l/8);for(let e=0;e*8<a-1;e++)for(let t=0;t*8<i-1;t++){let r=t>=p&&t<m&&e>=h&&e<g,i=r?16:8,a=c*8/i,_=l*8/i,v=o+t*8*c,y=s+e*8*l,b=new Uint8Array(i*i),x=0;for(let e=0;e<i;e++)for(let t=0;t<i;t++)x+=b[e*i+t]=+!!f(v+t*a,y+e*_,a,_);if(!x)continue;let S=u.length/3,C=i+1,w=1e9,T=-1e9;for(let e=0;e<=i;e++)for(let t=0;t<=i;t++){let r=v+t*a,i=y+e*_,o=n(r,i);u.push(r,o,i),w=Math.min(w,o),T=Math.max(T,o)}let E=u.length/3;for(let e of[e=>[e,0],e=>[e,i],e=>[0,e],e=>[i,e]])for(let t=0;t<=i;t++){let[n,r]=e(t),i=S*3+(r*C+n)*3;u.push(u[i],u[i+1]-Math.min(u[i+1],14),u[i+2])}let D=[],O=[],k=(e,t)=>u[(S+t*C+e)*3+1];for(let e=1;e<=i;e*=2){let t=[],n=O.at(-1)??0,r=(t,n)=>{for(let r=0;r<e;r++)for(let a=0;a<e;a++)if(b[(n+r)*i+t+a])return!0;return!1};for(let a=0;a<i;a+=e)for(let o=0;o<i;o+=e){if(!r(o,a))continue;let s=S+a*C+o,c=s+e,l=s+e*C,u=l+e;t.push(s,l,c,c,l,u);let d=k(o,a),f=k(o+e,a),p=k(o,a+e),m=k(o+e,a+e);if(e>1)for(let t=0;t<=e;t++)for(let r=0;r<=e;r++){let i=r+t<=e?d+((f-d)*r+(p-d)*t)/e:m+((p-m)*(e-r)+(f-m)*(e-t))/e;n=Math.max(n,Math.abs(i-k(o+r,a+t)))}let h=(e,n,r,i,a)=>{let o=E+r*C+e,s=E+r*C+n;r===1||r===2?t.push(i,s,a,i,o,s):t.push(i,a,s,i,s,o)};a===0&&h(o,o+e,0,s,c),a+e===i&&h(o,o+e,1,l,u),o===0&&h(a,a+e,2,s,l),o+e===i&&h(a,a+e,3,c,u)}D.push(Uint32Array.from(t)),O.push(n)}let A=v+i*a/2,j=y+i*_/2,M=(w+T)/2,N=Math.hypot(i*a/2,i*_/2,(T-w)/2+14);d.push({cx:A,cy:M,cz:j,radius:N,idx:D,lost:O,patch:r})}return{pos:Float32Array.from(u),chunks:d}}var pd={water:[[4627,1831,4762,2183,4674,2298,4578,2277,4581,1947],[2877,-3617,2834,-3663,2757,-3710,2846,-3678,2877,-3654,2967,-3655,3008,-3635,3038,-3693,3021,-3631,3043,-3542,3015,-3592,2973,-3629,2952,-3635],[6444,-6820,6656,-6749,6629,-6598,6538,-6606,6625,-6593,6680,-6729,6840,-6733,6783,-6866],[-3291,-2299,-3242,-2358,-3415,-2325,-3569,-2380,-3751,-2378,-3809,-2232,-3472,-1961,-3247,-1873,-3254,-1943,-3400,-2060],[3880,-6419,3894,-6410,3933,-6416,3922,-6441,3952,-6425,3979,-6454,3955,-6468,3929,-6445,3878,-6429],[9576,-4619,9624,-4644,9539,-4603,9446,-4635,9218,-4900,9221,-4958,9191,-4882,9259,-4744,9441,-4629,9329,-4641,9238,-4714,9101,-4597,9097,-4529,9279,-4344,9500,-4296,9535,-4145,9740,-4272,9875,-4257,9883,-4181,9985,-4169,10089,-4329,10087,-4424,9715,-4533,9665,-4498],[8715,-7275,8669,-7265,8695,-7193,8701,-7239,8747,-7233,8704,-7167,8776,-7257,8904,-7246,8804,-7224,8835,-7173,8539,-7176,8637,-7285,8737,-7323],[10019,-2450,10042,-2451,9992,-2397,9964,-2396,9943,-2413,9904,-2409,9895,-2426,9911,-2447,9952,-2460],[-3871,-2350,-3906,-2270,-3832,-2236,-3780,-2379,-3911,-2510,-3884,-2432,-3946,-2300,-3913,-2271],[-844,242,-886,279,-877,299,-846,285,-798,237,-793,223,-803,221],[115,-1915,131,-1950,195,-1938,199,-1925,225,-1917,180,-1897],[7006,2298,7001,2305,7021,2319,7061,2294,7137,2186,7154,2122,7184,2112,7226,1972,7234,1811,7222,1972,7195,2068,7175,2103,7152,2113,7129,2190,7072,2273,7023,2311],[7479,-9005,7499,-9001,7530,-8969,7522,-8930,7500,-8916,7466,-8918],[5583,639,5622,644,5668,666,5666,677,5584,651,5550,675,5512,671,5514,661,5547,664,5576,634],[9054,264,9067,195,9150,120,9202,134,9173,191,9132,212,9141,261,9157,268,9133,262,9126,229,9089,269],[3003,-5365,3052,-5345,3092,-5307,3085,-5301],[2985,-5262,2969,-5285,3018,-5257,3036,-5218],[5883,-6438,5986,-6413,5985,-6387,5897,-6391],[9468,-811,9458,-802,9481,-799,9496,-814],[6777,-5634,6784,-5645,6797,-5618,6831,-5632,6838,-5594,6762,-5590,6755,-5611],[6420,-6321,6374,-6352,6369,-6373,6429,-6349,6435,-6335],[-4148,-2329,-4127,-2318,-4150,-2317],[7744,-2433,7771,-2460,7803,-2434,7784,-2410,7748,-2420],[7710,-2436,7722,-2445,7707,-2460,7696,-2443],[7033,-2141,7046,-2147,7050,-2135],[8141,-6013,8157,-6033,8170,-6029],[5452,779,5472,772,5464,751,5445,757],[5449,794,5459,838,5487,832,5477,788],[3822,1888,3846,1861,3824,1899],[3704,1988,3770,1981,3733,2043,3689,2014],[3660,2041,3694,2055,3644,2078],[3619,2103,3644,2098,3655,2124,3633,2130],[6948,1076,6958,1058,7016,1074,7026,1105,6944,1088],[9221,-8616,9222,-8598,9237,-8598,9237,-8617],[9223,-8582,9223,-8553,9237,-8553,9237,-8582],[3044,-3913,3069,-3898,3062,-3888,3038,-3902],[9537,-4833,9558,-4810,9542,-4785,9517,-4807],[9525,-4776,9507,-4763,9550,-4731,9547,-4769],[9459,-4695,9449,-4690,9473,-4673,9478,-4682],[9594,-4739,9561,-4726,9601,-4724],[9623,-4714,9599,-4712,9631,-4693],[9600,-4700,9578,-4683,9537,-4687,9516,-4667,9558,-4657,9606,-4683],[9633,-4796,9665,-4773,9648,-4709,9636,-4728,9643,-4776,9623,-4785],[9450,-4720,9418,-4723,9435,-4702,9460,-4709],[9396,-4745,9414,-4728,9378,-4753,9368,-4779],[9546,-4719,9500,-4698,9493,-4682,9468,-4705,9437,-4758,9464,-4793,9455,-4826,9513,-4824,9458,-4822,9479,-4799,9466,-4797,9478,-4781,9510,-4789,9483,-4775,9486,-4744,9468,-4727,9508,-4712,9520,-4730],[9428,-4798,9403,-4791,9416,-4763,9435,-4787],[6524,-6264,6520,-6247,6535,-6255],[6808,451,6836,440,6910,459,6929,435,6971,430,6949,485,6858,476,6833,448],[4758,5,4771,8,4777,-45,4768,-44],[-916,309,-907,304,-896,321,-912,372,-923,366],[6939,-1735,6957,-1720,6959,-1734],[6838,-1753,6832,-1733,6850,-1744],[7457,-6172,7453,-6160,7468,-6158],[9509,-3110,9519,-3115,9547,-3082,9535,-3079,9524,-3107],[-1017,-3484,-958,-3445,-853,-3494,-855,-3536,-765,-3544,-802,-3598],[6397,-6647,6398,-6629,6498,-6607,6496,-6619],[9388,-4024,9371,-4003,9395,-3968,9400,-3931,9412,-3961,9400,-4019],[7580,-1839,7571,-1827,7583,-1820,7591,-1832],[7666,-2040,7650,-1987,7674,-2038],[-1873,-2888,-2109,-2792,-2148,-2967,-1756,-2940,-1762,-2902],[-1759,-902,-1764,-930,-1797,-928,-1796,-863,-1767,-870],[-1615,-1073,-1699,-983,-1714,-812,-1642,-908,-1488,-868,-1462,-969,-1402,-1015,-1349,-987,-1377,-900,-1477,-865,-1422,-644,-1489,-587,-1476,-497,-1317,-503,-1154,-415,-1e3,-455,-873,-595,-871,-662,-1005,-706,-1096,-629,-1207,-657,-1248,-809,-1207,-940,-1334,-1095,-1350,-1183],[9694,-2967,9675,-2956,9698,-2956],[8551,-6890,8575,-6899,8568,-6884],[13721,-8398,13710,-8429,13734,-8412],[8912,948,8910,892,8941,926,8927,957],[6827,1639,7165,1801,7279,1615,7284,1435,7431,1500,7324,1412,7335,1350,7506,1334,7507,1254,7466,1114,7363,1112,7315,945,7051,852,6724,645,6679,572,6349,404,6090,406,5689,624,5709,1064,5864,1383,6168,1554,6413,1543],[9575,-2994,9551,-2961,9545,-2979,9555,-2975,9561,-2993,9536,-3018,9551,-3022,9549,-2999,9560,-3011,9579,-3e3,9585,-3009,9573,-3020,9567,-3068,9550,-3076,9559,-3081,9619,-2991,9642,-2975,9627,-2979,9614,-2958,9599,-2958,9593,-2976,9619,-2980,9587,-3003],[5672,1864,5681,1533,5722,1458,5546,1061,5430,948,5420,754,5496,703,5499,649,5307,645,5271,687,5297,776,5212,779,5384,936,5376,993,5472,1071,5608,1311],[1690,-2139,1602,-1909,1499,-1924,1506,-1888,1465,-1911,1280,-1764,1095,-1728,1049,-1758,984,-1689,949,-1742,871,-1727,534,-1854,477,-1810,315,-1891,86,-1727,-33,-1708,-108,-1796,-48,-1798,81,-1915,85,-1969,-420,-2165,-728,-2409,-1209,-2911,-1850,-2525,-1968,-2316,-2130,-2364,-2026,-2281,-2079,-2273,-2031,-2243,-2033,-2153,-2106,-2071,-2307,-1949,-2306,-2012,-2504,-2006,-2559,-1866,-2546,-1497,-2623,-1344,-2739,-1367,-2729,-1302,-2650,-1313,-2649,-1260,-2538,-1229,-2436,-1314,-2268,-1360,-1950,-1347,-1810,-1290,-1836,-1265,-1785,-1174,-1615,-1073,-1482,-1245,-1338,-1279,-823,-1241,-657,-1115,-640,-833,-373,-555,-246,-568,-198,-244,24,-249,153,-193,452,-204,764,-292,992,-261,971,-359,1031,-435,1035,-278,1167,-301,1226,-397,1331,-410,1344,-48,1234,3,1327,74,1300,123,1395,237,1513,328,1657,648,1773,701,1825,781,1952,756,1980,864,2180,800,2261,928,2222,958,2384,1136,2610,1239,2534,756,2446,551,2521,525,2487,484,2421,525,2452,463,2414,486,2271,323,2275,199,2130,139,2089,-123,2039,-126,1998,-221,2010,-349,2089,-428,2061,-464,2181,-502,2190,-637,2065,-804,1960,-860,1706,-828,1505,-878,1437,-940,1414,-1053,1444,-1260,1532,-1313,1720,-1120,1849,-1068,1961,-1081,1947,-1248,2069,-1768,2227,-1989,2202,-2272,2360,-2559,2308,-2610,2368,-2636,2315,-2692,2115,-2494,2087,-2523,2005,-2453,1994,-2379,1809,-2152,1695,-2305,1652,-2252,1751,-2157],[8387,-3204,8484,-3251,8597,-3216,8692,-3122,9013,-3139,9287,-2968,9372,-2855,9457,-2919,9795,-2820,9766,-2777,9712,-2820,9674,-2745,9714,-2802,9810,-2733,9786,-2787,9842,-2821,9555,-2880,9377,-3064,9410,-3130,9516,-3049,9390,-3235,9309,-3503,9321,-3882,9364,-3947,9335,-3995,9425,-4160,9184,-4114,9142,-3969,9001,-3771,8674,-3582,8425,-3521,8337,-3278],[8387,-3204,8298,-3094,8230,-3038,8183,-2946,8202,-2899,8182,-2909,8168,-2937,8141,-2914,8253,-3084,8375,-3211],[6368,-6499,5928,-6636,5925,-6737,6013,-6812,6364,-6646,6340,-6787,6415,-6828,6048,-6987,5847,-6835,5746,-6925,5825,-6843,5836,-6760,5796,-6522,5732,-6488,5802,-6519,5836,-6470,6344,-6400],[8706,-6013,8697,-6141,8427,-6160,8303,-6114,8052,-6186,8077,-6105,8169,-6077,8438,-5710,8450,-5751,8493,-5725,8674,-5826,8852,-5742,8904,-5761,8871,-5986,8792,-5983,8828,-6044,8919,-6043],[1614,569,1452,653,1402,621,1594,535],[1366,-2309,1370,-2261,1677,-2065,1690,-2139],[7458,-8253,7694,-7984,7703,-7828,7493,-7788,7579,-7891,7537,-7937,7566,-8072],[1250,36,1271,18,1325,82,1299,105],[4542,-6527,4555,-6446,4567,-6435,4620,-6437,4660,-6409,4638,-6410,4577,-6372,4564,-6377,4570,-6417,4550,-6457,4531,-6531],[7058,-7987,7102,-7916,7130,-7899,7138,-7856,7158,-7832,7204,-7809,7232,-7776,7256,-7771,7223,-7815,7209,-7866,7120,-7936,7084,-7993,7055,-8005,7063,-8057,7051,-8052,7045,-8021],[-1035,-3496,-1047,-3486,-1059,-3500],[3633,-5808,3756,-5632,3896,-5560,3926,-5639,4253,-5824,4260,-5877,4175,-5926,4260,-5915,4366,-6001,4298,-6015,3930,-5861,3718,-5893],[7029,-5694,6962,-5613,6971,-5603,6922,-5616,6904,-5603,6908,-5591,7028,-5566,7028,-5580,7067,-5594,7086,-5654,7073,-5680],[4985,-6349,4947,-6094,5184,-6070,5230,-6137,5150,-6284,5209,-6455],[-1564,-1120,-1699,-983,-1682,-893,-1727,-826,-1672,-835,-1642,-908,-1490,-872,-1428,-1001,-1349,-987,-1377,-900,-1479,-868,-1424,-631,-1492,-581,-1472,-494,-1321,-502,-1142,-423,-1002,-465,-853,-629,-1e3,-705,-1097,-635,-1214,-670,-1225,-987,-1334,-1095,-1339,-1177]],sxm:[[387.1,-248.9,-.03,9],[373.1,-248.4,3.11,9],[387.3,-243.9,-.03,9],[373.3,-243.5,3.11,9],[387.6,-234,-.03,9],[373.6,-233.6,3.11,9],[388,-224.1,-.03,9],[374,-223.7,3.11,9],[388.1,-219.2,-.03,9],[374.1,-218.7,3.11,9],[374.3,-213.8,3.11,9],[388.5,-209.3,-.03,9],[374.5,-208.8,3.11,9],[819.8,-311.7,.07,9],[819.5,-306.8,.07,9],[805.5,-307.7,-3.07,9],[818.8,-296.9,.07,9],[804.8,-297.9,-3.07,9],[818.5,-292,.07,9],[-407.6,-649.5,-2.31,9],[-414.9,-642.8,-2.31,9],[-418.6,-639.5,-2.31,9],[-425.9,-632.8,-2.31,9],[-429.6,-629.5,-2.31,9],[-369,-600.7,.83,9],[-378.4,-611,-2.31,9],[-372.6,-597.4,.83,9],[-376.3,-594,.83,9],[-379.9,-590.7,.83,9],[-383.6,-587.3,.83,9],[-387.2,-584,.83,9],[-396.7,-594.3,-2.31,9],[-400.3,-591,-2.31,9],[-382.6,-622.3,.84,9],[-391.9,-632.7,-2.3,9],[-386.3,-619,.84,9],[-390,-615.7,.84,9],[-401,-605.8,.84,9],[-410.4,-616.2,-2.3,9],[-414,-612.9,-2.3,9],[-417.7,-609.6,-2.3,9],[550.5,-273.2,-1.69,9],[547.2,-258.7,1.46,9],[545.6,-272.6,-1.69,9],[542.3,-258.1,1.46,9],[537.4,-257.6,1.46,9],[535.8,-271.5,-1.69,9],[527.5,-256.4,1.46,9],[525.9,-270.3,-1.69,9],[521,-269.8,-1.69,9],[517.7,-255.3,1.46,9],[516.1,-269.2,-1.69,9],[507.9,-254.2,1.46,9],[506.3,-268.1,-1.69,9],[502.9,-253.6,1.46,9],[768.7,-301.8,-3.06,9],[782.3,-295.7,.08,9],[921.5,-272.8,1.14,9],[915.7,-285.5,-2,9],[917.1,-270.7,1.14,9],[912.6,-268.6,1.14,9],[906.7,-281.3,-2,9],[-364,-575.2,.84,9],[-367.7,-571.9,.84,9],[-371.4,-568.6,.84,9],[-82.2,-244.1,.07,9],[-96.2,-245.1,-3.07,9],[62.4,-226.1,1.83,9],[75.5,-227.4,.25,9],[74.3,-222.6,.25,9],[73,-217.8,.25,9],[59.5,-221.2,-2.9,9],[363.5,-238.1,-.03,9],[349.5,-237.7,3.11,9],[363.8,-228.2,-.03,9],[349.8,-227.8,3.11,9],[364,-218.3,-.03,9],[350.1,-217.9,3.11,9],[364.2,-213.4,-.03,9],[350.2,-213,3.11,9],[364.3,-208.4,-.03,9],[350.3,-208,3.11,9],[575.8,-287.4,2.92,9],[590.5,-285.7,-.23,9],[576.9,-282.6,2.92,9],[591.6,-280.9,-.23,9],[578,-277.7,2.92,9],[579.1,-272.9,2.92,9],[593.8,-271.2,-.23,9],[594.9,-266.4,-.23,9],[581.3,-263.3,2.92,9],[597.1,-256.7,-.23,9],[583.5,-253.6,2.92,9],[-365.4,-558.1,.82,9],[-375,-568.4,-2.32,9]],sfg:[[5619.9,-6928.8,-.87,9],[5623.7,-6925.6,-.87,9],[5627.5,-6922.4,-.87,9],[5618.5,-6911.7,2.27,9],[5631.3,-6919.2,-.87,9],[5622.3,-6908.5,2.27,9],[5635.1,-6916,-.87,9],[5626.1,-6905.3,2.27,9],[5661.3,-6957.6,-.89,9],[5652.5,-6946.7,2.25,9],[5665.1,-6954.5,-.89,9],[5669,-6951.4,-.89,9],[5660.2,-6940.5,2.25,9],[5756.5,-7057.5,-.91,9],[5747.9,-7046.5,2.24,9],[5760.4,-7054.5,-.91,9],[5751.8,-7043.5,2.24,9],[5764.3,-7051.4,-.91,9],[5755.7,-7040.4,2.24,9]]},md=Object.assign({"./geo/cover.webp":qu,"./geo/ground_sfg.webp":Ju,"./geo/ground_sxm.webp":Yu,"./geo/island.json":Xu,"./geo/island.webp":Zu,"./geo/relief.webp":Qu,"./geo/seabed.webp":$u}),hd=e=>md[`./geo/${e}`],gd=[1800,5500],_d=250,vd=600;function yd(e,t){t.throwIfAborted();let n={},r=[`maps`,`ground`].map(e=>new Promise((t,r)=>{n[e]=t,n.fail??=[],n.fail.push(r)})),i=null,a=()=>{i.terminate(),n.fail.forEach(e=>e(t.reason))},o=()=>{t.removeEventListener(`abort`,a),i?.terminate(),e.wide.signal=e.fine.signal=t,dd(e,td,(e,t)=>n[e](t)).catch(e=>n.fail.forEach(t=>t(e)))};try{i=new Worker(new URL(new URL(`ground-worker-Ct4qwJOJ.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return o(),r}return i.onmessage=({data:e})=>{if(e.failed)return o();for(let t in e)n[t](e[t]);e.ground&&(t.removeEventListener(`abort`,a),i.terminate())},i.onerror=o,t.addEventListener(`abort`,a,{once:!0}),i.postMessage(e),r}async function bd(e,t,n){let r=await fetch(hd(`island.json`),{signal:t});if(!r.ok)throw Error(`island.json ${r.status}`);let a=await r.json(),o=a.airports[e];t.aborted||n.map(a);let s=(e,r,i=hd(e),a=!1)=>W(e,i,t,a).then(e=>(r(e),t.aborted||n.picture(e),e)),c=e=>{e.colorSpace=He,e.flipY=!1,e.anisotropy=4},l=e=>{e.flipY=!1,e.anisotropy=4},u=e=>t=>{t.wrapS=t.wrapT=i,t.anisotropy=e},d=(e,t,n,r,i)=>({from:new URL(hd(e),location.href).href,plain:new URL(Se(e.replace(`.webp`,`.bits`)),location.href).href,rect:t,w:n,h:r,basins:i,far:vd}),f=s(a.texture.file,c),p=Object.values(a.airports);f.then(e=>{t.aborted||n.chart(e)}).catch(()=>{});let m=Ie(a.height.file,t).then(e=>[e,...yd({wide:d(a.texture.file,a.texture,1024,729,pd.water),fine:d(o.ground.file,o.ground,1024,1024),height:a.height,heights:e,squares:p.map(e=>e.ground),runways:p.map(e=>e.runway),rect:o.ground},t)]),h=m.then(([,,e])=>e);h.catch(()=>{});let[[g],_,v,y,b,x,S]=await Promise.all([m,m.then(([,e])=>e),s(o.ground.file,c),s(a.relief.file,l),s(`seabed.webp`,c),s(`detail.webp`,u(4),new URL(new URL(`detail-DdmRSdVz.webp`,import.meta.url).href,``+import.meta.url).href,!0),s(`canopy.webp`,u(2),new URL(new URL(`canopy-DMUJFZs0.webp`,import.meta.url).href,``+import.meta.url).href)]),C=xd(_.far),w=xd(_.near);return C.squares=p.map(e=>e.ground),{island:a,airport:o,field:at(a.height,new Int16Array(g)),satellite:await f,groundMap:v,relief:y,seabed:b,detail:x,canopy:S,far:C,near:w,laid:h,berths:pd[e]}}function xd(e){let{w:t,h:n,bytes:r,off:i,ponds:a}=e,o=a?4:1,{index:s,inland:c,offshore:l}=cd(e),u=new k(r,t,n,a?G:ie);return u.magFilter=u.minFilter=Je,u.needsUpdate=!0,{texture:u,rect:e.rect,inland:c,offshore:l,lagoon:(e,t)=>{let n=s(e,t);return n>=0&&a&&i[n]>0&&r[n*o+1]===255},sway:(e,t)=>{let n=s(e,t);if(n<0)return 1;let i=Math.min(1,Math.max(0,(r[n*o]/255-.025)/.245));return(1-(a?.92*r[n*o+1]/255:0))*i*i*(3-2*i)}}}var Sd=new E(1,0),Cd=e=>[e.x0,e.z0,e.x1-e.x0,e.z1-e.z0],wd=`invariant gl_Position; varying vec2 vAt; void main(){ vAt = (modelMatrix * vec4(position, 1.)).xz; vec4 mvPosition = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mvPosition; }`,Td=`uniform sampler2D map; uniform vec4 islandRect, groundRect; varying vec2 vAt;
  void main(){
    vec2 uvG = (vAt - groundRect.xy) / groundRect.zw, edge = min(uvG, 1. - uvG) * groundRect.zw;
    if (min(edge.x, edge.y) > -1. || textureLod(map, (vAt - islandRect.xy) / islandRect.zw, 4.).a < .999) discard;
    gl_FragColor = vec4(0.);
  }`,Ed=`
  #ifdef USE_FOG
    float fogK = smoothstep(fogNear, fogFar, vFogDepth) * mix(1.1, .8, smoothstep(0., 240., vWorld.y));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, sunHaze, hazeK()), clamp(fogK, 0., .96));
  #endif`,Dd=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,Ed)};function Od({pos:e,chunks:t},n){let r=(e,t,n,r)=>{let i=r||e<gd[0]?0:e<gd[1]?1:2;return i+1<t.length&&t[i+1]<e*n?i+1:i};for(let e of t){let t=1e9;for(let r=0;r<n.length;r+=3)t=Math.min(t,Math.hypot(n[r]-e.cx,n[r+1]-e.cy,n[r+2]-e.cz));e.level=e.patch?0:r(t-e.radius,e.lost,5e-4),e.far=0}let i=new Int8Array(e.length);for(let e=1;e<i.length;e+=3)i[e]=127;let a=new U;a.setAttribute(`position`,new De(e,3)),a.setAttribute(`normal`,new ye(i,3,!0));let o=new De(new Uint32Array(t.reduce((e,t)=>e+t.idx[0].length,0)),1);o.setUsage(re),a.setIndex(o),a.boundingSphere=new We(void 0,1e5);let s=new w,c=new ee,l=new ee,u=new Int8Array(t.length).fill(-1),d=[],f=!1,p=-1;return{geometry:a,update:(e,n,i=!1)=>{let m=+!n;if(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p===m+2*i&&c.equals(l))return;l.copy(c),p=m+2*i;let{planes:h}=s.setFromProjectionMatrix(c),{x:g,y:_,z:v}=e.position,y=(n?.002:.004)/e.projectionMatrix.elements[5],b=!1;d.length=0;for(let e=0;e<t.length;e++){let n=t[e],{cx:a,cy:o,cz:s,radius:c}=n,l=1/0;for(let e=0;e<6&&l>=-c-_d;e++){let{normal:t,constant:n}=h[e];l=Math.min(l,t.x*a+t.y*o+t.z*s+n)}n.now=-1,l<-c-_d||(n.far=Math.sqrt((a-g)**2+(o-_)**2+(s-v)**2),n.now=Math.min(i?r(n.far-c,n.lost,y,n.patch):n.patch?0:n.level+m,n.idx.length-1),d.push(n),l>=-c&&u[e]!==n.now&&(b=!0))}if(!b&&i===f)return;f=i,t.forEach((e,t)=>{u[t]=e.now}),d.sort((e,t)=>e.far-t.far);let x=0;for(let e of d){let t=e.idx[e.now];o.array.set(t,x),x+=t.length}a.setDrawRange(0,x),o.clearUpdateRanges(),o.addUpdateRange(0,x),o.needsUpdate=!0},stats:()=>({chunks:t.length,levels:[0,1,2].map(e=>t.filter(t=>t.level===e).length),vertices:e.length/3})}}var kd=`float cloudShade(vec2 p, float t){
    vec2 q = (p + vec2(8., -3.4) * t) / 340.;
    return 1. - .5 * smoothstep(.35, 1.5, sin(q.x + 1.3 * sin(q.y * .7)) + sin(q.y * 1.21 + 1.7 * sin(q.x * .53)) + .6 * sin(q.x * 2.3 + q.y * 1.9));
  }`,Ad=`
  uniform sampler2D sharpMap, sharpReady, closeMap, closeReady; uniform vec4 sharpView, closeView; uniform vec2 sharpFrom;
  float fromClose = 0.;   // how much sharpAt() took from the 50 cm squares
  vec4 sharpAt(vec2 q, float bias){
    vec2 p = q - sharpFrom, d = abs(q - sharpView.xy), e = abs(q - closeView.xy), at = p / sharpView.w, near = p / closeView.w;
    float on = 1. - smoothstep(sharpView.z * .8, sharpView.z * .98, max(d.x, d.y)), fine = 1. - smoothstep(closeView.z * .7, closeView.z * .98, max(e.x, e.y));
    vec3 c = vec3(0.);
    if (on <= 0.) return vec4(0.);  // the finer squares lie well inside these
    on *= texture2D(sharpReady, at).r;
    // The 50 cm squares round the camera, over the towns and runways. Where they are whole, the metre ones are not read.
    if (fine > 0.) {
      fine *= texture2D(closeReady, near).r;
      // Beside a square that is not there lies whatever its place held before, and the smaller copies mix that in: stay six metres off.
      vec2 b = fract(p / 256.) - .5, out_ = step(.4766, abs(b)) * sign(b);
      if (out_ != vec2(0.)) fine *= texture2D(closeReady, (p + out_ * 6.) / closeView.w).r;
    }
    fromClose = fine;
    if (fine < 1.) c = texture2D(sharpMap, at, bias).rgb;
    if (fine > 0.) c = mix(c, texture2D(closeMap, near, bias).rgb, fine);
    // The camera pushed red roofs and clay to a glowing red. Bring only that back to tile.
    float red = max(0., c.r - max(c.g, c.b) * 1.9);
    c = mix(c, vec3(.62, .3, .22) * (.25 + c.r), clamp(red * 2.6, 0., .8));
    return vec4(c, max(on, fine));
  }
  // The same photograph four metres soft, whatever the distance: what kind of ground lies here, without the cars, shrubs and shadows on it.
  vec3 layAt(vec2 q, float fine){
    vec3 c = fine > .5 ? textureLod(closeMap, (q - sharpFrom) / closeView.w, 3.1).rgb : textureLod(sharpMap, (q - sharpFrom) / sharpView.w, 2.1).rgb;
    return mix(c, vec3(dot(c, vec3(.4, .4, .2))) * vec3(1.04, 1., .92), clamp((c.r - max(c.g, c.b) * 1.2) * 9., 0., 1.));
  }`;async function jd(e,t,n,r,i){let a=e(new P({map:e(t.satellite),envMapIntensity:.9}));e(t.groundMap),e(t.relief),e(t.detail),e(t.canopy);let o=ot(t.airport.runway);a.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{gale:Bs,groundMap:{value:t.groundMap},noiseMap:{value:r},reliefMap:{value:t.relief},detailMap:{value:t.detail},canopyMap:{value:t.canopy},farMap:{value:t.far.texture},farRect:{value:Cd(t.far.rect)},islandRect:{value:Cd(t.island.texture)},groundRect:{value:Cd(t.airport.ground)},strip:{value:new be(...o.a,...o.d)},stripSize:{value:new qe(o.length,o.width)}}),e.vertexShader=`invariant gl_Position; varying vec3 vWorld;
      uniform float clock; uniform sampler2D noiseMap; varying float vSun, vReach; ${kd}\n`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
        vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;
        vSun = cloudShade(vWorld.xz, clock);
        // How far the last wave has run up the beach, 0 to 1. The beat is that of the foam (scene.js): t runs from 0, far out, to 1, at the edge.
        vReach = 0.;
        if (vWorld.y < 5.) for (int i = 0; i < 3; i++) {
          float t = fract(clock * .046875 + float(i) * .3333 + .55 * textureLod(noiseMap, (vWorld.xz * .013 + float(i) * 5.3) / 16., 0.).r);
          vReach = max(vReach, max(smoothstep(.86, 1., t), 1. - smoothstep(0., .3, t)));
        }`),e.fragmentShader=`uniform vec3 sunPx, sunHaze, sunDir; uniform float clock, treesEnd, night, gale; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }
      uniform sampler2D groundMap, noiseMap, reliefMap, detailMap, canopyMap, laceMap; uniform vec4 islandRect, groundRect, strip; uniform vec2 stripSize; varying vec3 vWorld;
      ${Js}
      varying float vSun, vReach;
      uniform sampler2D farMap; uniform vec4 farRect;
      ${Ws}
      ${Ad}\n`+e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 q = vWorld.xz, uvG = (q - groundRect.xy) / groundRect.zw, uvI = (q - islandRect.xy) / islandRect.zw;
        // relief.webp: slope of the 2 m survey, ambient occlusion with the tree shade, runway levelling (up to a half) and how deep in a gully (above it).
        vec4 rel = texture2D(reliefMap, uvI);
        float gully = max(0., rel.a * 2. - 1.); rel.a = min(1., rel.a * 2.01);
        vec3 nw = normalize(vec3((rel.r * 2. - 1.) * rel.a, 1., (rel.g * 2. - 1.) * rel.a));
        float steep = 1. - smoothstep(.7, .93, nw.y);
        vec2 edge = min(uvG, 1. - uvG) * groundRect.zw;
        float photo = smoothstep(0., 60., min(edge.x, edge.y));  // how much of the surface is photographed finely enough to stand alone
        float square = photo;
        // How much land there is within a hundred metres. Most of the island has no water that near and skips all that the coast asks for.
        // On the landing the runway is drawn, not photographed: under it nothing of the photograph is read.
        vec2 rw = vec2(dot(q - strip.xy, vec2(-strip.w, strip.z)), dot(q - strip.xy, strip.zw));
        #ifndef SHARP
        bool laid = abs(rw.x) < stripSize.y * .5 + 3.9 && rw.y > 0. && rw.y < stripSize.x;
        #else
        const bool laid = false;
        #endif
        float inner = laid ? 1. : textureLod(map, uvI, 4.).a;
        vec4 land = vec4(.2, .2, .2, 1.);
        if (!laid) {
        land = vec4(0., 0., 0., 1.);
        if (photo < 1.) land = texture2D(map, uvI, steep * 3.);
        if (photo > 0. || inner < .996) {
          vec4 close = vec4(0.);
          if (photo > 0.) { close = texture2D(groundMap, uvG, steep * 4.); land = mix(land, close, photo); }
          // The alpha edge is smoother one mip up. Keep the sharper satellite colour on the land side.
          float coverage = mix(texture2D(map, uvI, 1.25).a, close.a, photo);
          if (coverage < .48 || land.a < .18) discard;
          land.rgb = mix(vec3(.42,.4,.27), land.rgb, smoothstep(.18,.78,land.a));
        }
        }
        #ifndef SHARP
        // The landing: the same photographed squares as in Fly, round the airport. Aprons keep their cleaned picture.
        vec4 sharp = laid ? vec4(0.) : sharpAt(q, steep * 2. + 1.2 * (1. - smoothstep(30., 140., vFogDepth)));
        sharp.a *= (1. - .1 * photo) * smoothstep(.012, .05, max(sharp.r, max(sharp.g, sharp.b)));
        land.rgb = mix(land.rgb, sharp.rgb, sharp.a);
        photo = max(photo, .8 * sharp.a);
        #else
        // Close by, the photo only says what lies where, and the detail below draws it: read two metres soft, or parked cars and pixels show.
        vec4 sharp = sharpAt(q, steep * 2. + 2. * (1. - smoothstep(12., 90., vFogDepth)) - .5);
        sharp.a *= 1. - .1 * photo;  // the runway and its paint are drawn below, over the photograph
        // Wiped out, a red roof would bleed onto the yard around the house that stands on it.
        sharp.rgb = mix(sharp.rgb, vec3(dot(sharp.rgb, vec3(.4, .4, .2))) * vec3(1.04, 1., .92), clamp((sharp.r - max(sharp.g, sharp.b) * 1.2) * 9., 0., 1.) * (1. - smoothstep(120., 420., vFogDepth)));
        sharp.a *= smoothstep(.012, .05, max(sharp.r, max(sharp.g, sharp.b)));  // black is where the photographs end, just off the coast
        land.rgb = mix(land.rgb, sharp.rgb, sharp.a);
        photo = max(photo, sharp.a);
        #endif
        // At the water's edge the photograph is already sea. Where that dark blue lands on a bank, it is wet sand and stone.
        if (inner < .97 && vWorld.y < 11.) {
          float brim = (1. - smoothstep(.8, .97, inner)) * (1. - smoothstep(5., 11., vWorld.y));  // only beside the water: a dark field inland is not wet sand
          float bank = smoothstep(-.004, .012, land.b - land.r) * (1. - smoothstep(.1, .2, dot(land.rgb, vec3(.33)))) * brim;
          land.rgb = max(mix(land.rgb, vec3(.33, .29, .22), bank), vec3(.13, .12, .09) * brim * (1. - photo));
        }
        // The rim of the beach was photographed through the shallows and came out green: it is wet sand.
        if (vWorld.y < 4.) {
          float teal = smoothstep(-.01, .03, land.b - land.r * .8) * smoothstep(.0, .03, land.g - land.r) * smoothstep(.1, .2, land.g) * (1. - smoothstep(2.6, 4., vWorld.y)) * (1. - smoothstep(.97, .995, textureLod(map, uvI, 5.).a));  // beside the sea, not a pond inland
          land.rgb = mix(land.rgb, pow(dot(land.rgb, vec3(.33)), .7) * vec3(1.02, .86, .62), teal);
        }
        // Blue-green on dry land is a tarpaulin, a sports court or a drained pool in the photograph: near the eye it was a puddle.
        if (vFogDepth < 260.) {
          float court = smoothstep(.0, .03, min(land.g, land.b) - land.r * 1.08) * smoothstep(.9, .99, inner) * (1. - smoothstep(90., 260., vFogDepth)) * smoothstep(.1, .16, land.b);
          land.rgb = mix(land.rgb, dot(land.rgb, vec3(.33)) * vec3(1.08, 1., .88), court);
        }
        float veg = smoothstep(-.005, .03, land.g - max(land.r * .92, land.b)) * (1. - smoothstep(.2, .34, dot(land.rgb, vec3(.33))));  // nothing that pale is a plant
        if (laid) veg = 0.;
        // Island green is olive, and the evening light deepens it: hold the colour back a little.
        land.rgb = mix(land.rgb, vec3(dot(land.rgb, vec3(.35, .55, .1))) * vec3(1.08, 1.02, .8), .3 * veg) * (1. + .14 * veg);
        // Sand and pale gravel were photographed in full sun: take the glare down, warm them a little and keep them smooth.
        float most = max(land.r, max(land.g, land.b)), least = min(land.r, min(land.g, land.b)), tint = (most - least) / (most + .001);
        float pale = smoothstep(.38, .8, most) * (1. - veg);
        #ifdef SHARP
        // Tarmac and concrete have no colour of their own: the blue and purple blotches in them are the camera's.
        land.rgb = mix(dot(land.rgb, vec3(.33)) * vec3(1.03, 1.01, .97), land.rgb, smoothstep(.07, .17, tint));
        #endif
        // Concrete and asphalt are smooth: grey ground takes a quarter of the grit.
        float rough = mix(.25, 1., smoothstep(.08, .25, tint)) * (1. - .72 * pale), grain = 1., slope = length(rel.rg * 2. - 1.) * rel.a;
        land.rgb *= 1. - pale * vec3(.24, .27, .33);
        // From the air the photograph is the ground. The detail texture adds leaves and grit near the wheels; what is too far to be seen is not read.
        float grit = 1. - smoothstep(25., 160., vFogDepth), hills = laid ? 0. : smoothstep(4., 18., vWorld.y);
        // How likely bare rock and earth are here: on spurs and steep sides, never down in a gully. The textures below give it its ragged edge.
        float barren = hills * (1. - gully) * smoothstep(.2, .62, slope);
        vec3 df = vec3(.5), fine = df;
        if (vFogDepth < 600.) {
          df = texture2D(detailMap, q / 9.3 + .11).rgb;
          // Flat open ground between 50 and 500 metres away: the photograph has no tufts and stones left there, only a blur of brown.
          float turf = (1. - hills) * smoothstep(.16, .34, tint) * (1. - .5 * pale) * (1. - smoothstep(380., 600., vFogDepth));
          if (turf > .01) {
            vec3 wide = texture2D(detailMap, q.yx / 31. + .3).rgb; float tuft = (df.g - .5) * .9 + (df.b - .5) * .7 + (wide.g - .5) * .8;
            land.rgb *= 1. + turf * tuft * vec3(.9, .8, .9);
          }
          // Pale ground on a slope is cut earth between bushes: in the photograph a white mist, so its edge and its stones are drawn.
          float scar = hills * smoothstep(.12, .4, pale + .8 * (df.b - .5) + .5 * (df.r - .5)) * smoothstep(.02, .1, pale) * (1. - smoothstep(420., 600., vFogDepth));
          land.rgb = mix(land.rgb, mix(vec3(.26, .21, .145), vec3(.47, .4, .3), clamp(.5 + 1.3 * (df.r - .5) + .5 * (pale - .4), 0., 1.)), .8 * scar);
          if (vFogDepth < 300.) {
            #ifndef SHARP
            // Beside the runway the photograph is smeared tarmac: where it is dark the ground is dry mown grass.
            float off = abs(rw.x) - stripSize.y * .5, mown = smoothstep(2., 6., off) * (1. - smoothstep(16., 46., off)) * (1. - smoothstep(.13, .27, most)) * photo;
            #else
            const float mown = 0.;
            #endif
            // Near the wheels the ground is grass, dry grass and earth, not the blue-green blur of the photograph: its light stays, its colour is drawn.
            float low = 1. - smoothstep(70., 300., vFogDepth), green = max(mown, max(veg, smoothstep(0., .035, land.g - land.r) * (1. - smoothstep(.45, .7, most))));
            vec3 broad = texture2D(detailMap, q / 41. + .2).rgb;
            #ifdef SHARP
            float parched = smoothstep(.34, .86, .8 * broad.g + .2 * df.b + .3 * barren - .2 * gully);   // drifts of dry grass metres wide, not spots
            #else
            float parched = smoothstep(.4, .62, .6 * broad.g + .4 * df.b + .04 * mown + .3 * barren - .2 * gully);
            #endif
            land.rgb = mix(land.rgb, dot(land.rgb, vec3(.35, .55, .1)) * mix(vec3(1.05, 1.1, .5), vec3(1.5, 1.2, .7), parched), .8 * green * low);
            if (vFogDepth < 160.) {
              fine = texture2D(detailMap, q.yx / 2.3).rgb;
              grain += grit * rough * ((fine.g - .5) * .5 * green + (fine.b - .5) * mix(.55, .8, green));
              // A picture from the air is a smear at eye height. Read from it only what lies where, and draw that: tufts of grass over
              // earth and stones, tarmac or concrete with their cracks. The grain decides each border, so it is ragged and not soft.
              float eye = 1. - smoothstep(45., 150., vFogDepth), tooth = (fine.g - .5) * .55 + (df.b - .5) * .5, bright = dot(land.rgb, vec3(.33));
              #ifdef SHARP
              // What lies where is read soft: at half a metre every shrub and parked car cut its own piece out of the paving, like a jigsaw.
              vec3 lay = sharp.a > .5 ? layAt(q, fromClose) : land.rgb;
              float high = max(lay.r, max(lay.g, lay.b)), wash = 1. - smoothstep(.2, .34, dot(lay, vec3(.33)));
              tint = (high - min(lay.r, min(lay.g, lay.b))) / (high + .001);
              green = max(smoothstep(-.005, .03, lay.g - max(lay.r * .92, lay.b)) * wash, smoothstep(0., .035, lay.g - lay.r) * (1. - smoothstep(.45, .7, high)));
              float light = smoothstep(.38, .8, high) * (1. - green * wash); bright = mix(bright, dot(lay, vec3(.33)) * (1. - .28 * light), .8);
              // The borders are read soft too, so the grain alone cuts them: a step of a few centimetres with crumbs on both sides.
              float crumb = .5 * tooth + .3 * (fine.b - .5), firm = max(1. - smoothstep(.08, .32, tint) - .6 * green, .5 + 1.5 * (light - .38)) + crumb;
              float paved = smoothstep(.64, .72, firm) * (1. - hills * smoothstep(.12, .3, slope)), worn = smoothstep(.34, .44, firm) * (1. - paved);
              float grass = smoothstep(.42, .52, green + tooth - .75 * barren - .4 * worn) * (1. - paved), bare = smoothstep(.38, .44, light + .2 * tooth);
              // How much lighter or darker this spot is than the ground round it in the photograph: stains, wheel tracks, damp.
              float own = dot(land.rgb, vec3(.33)), spot = clamp(own / max(dot(lay, vec3(.33)), .02), .7, 1.3), clean = 1. - smoothstep(.06, .12, tint);
              // Mown grass burnt by the sun (ground.py gives it its colour): straw all over, pale where the earth shows through.
              float straw = smoothstep(.84, .92, lay.g / (lay.r + .001)) * (1. - smoothstep(.54, .68, lay.b / (lay.r + .001))) * (1. - paved) * (1. - hills) * (1. - green);
              parched = mix(parched, .75 + .25 * df.b, straw); grass = max(grass, straw * smoothstep(-.34, -.1, tooth));
              #else
              float grass = smoothstep(.4, .56, green + tooth - .75 * barren), paved = smoothstep(.45, .6, 1. - smoothstep(.06, .24, tint) - .6 * green + .4 * tooth) * (1. - hills * smoothstep(.12, .3, slope));
              // Pale ground is worn concrete, or sand where it is warm. It ends at a ragged border too, not in a mist over the grass.
              float bare = smoothstep(.3, .46, pale + .7 * tooth);
              #endif
              #ifdef SHARP
              vec3 blade = mix(vec3(.15, .18, .065), vec3(.33, .295, .15), parched) * (.66 + .5 * fine.g + .3 * (df.g - .5));
              #else
              vec3 blade = mix(vec3(.15, .175, .06), vec3(.37, .31, .16), parched) * (.55 + .9 * fine.g);
              #endif
              vec3 earth = mix(vec3(.3, .235, .16), vec3(.41, .33, .235), smoothstep(.2, .8, df.b + .3 * (fine.b - .5)));
              // On the beach nothing is paved: grey in the photograph is damp sand there.
              float dryland = textureLod(map, uvI, 4.).a, strand = vWorld.y < 6. ? (1. - smoothstep(3.5, 6., vWorld.y)) * (1. - smoothstep(.93, .985, dryland)) : 0.;
              #ifdef SHARP
              strand *= smoothstep(.07, .14, tint);   // but an airport beside the water is tarmac: its grey is far cleaner than that of any sand
              #endif
              vec3 shore = mix(vec3(.42, .355, .26), vec3(.56, .485, .37), smoothstep(.08, .36, bright + .2 * tooth));
              #ifdef SHARP
              // A beach is raked by the sea; a sand lot behind it is trodden and driven over, damp here and dry there.
              shore *= mix(1., (.96 + .5 * (fine.b - .5) + .45 * (df.b - .5) + .45 * (broad.b - .5)) * spot, smoothstep(.58, .72, dryland));
              #endif
              paved *= 1. - strand; earth = mix(earth, shore, strand);
              float slab = smoothstep(.2, .26, bright + .1 * tooth), crack = 1. - smoothstep(.0, .035, abs(broad.r - .5));
              vec3 hard = mix(vec3(.196, .194, .189), vec3(.415, .402, .372), slab) * (1. - .4 * crack * (1. - pale));
              bare *= 1. - strand;   // sand has its one colour above: a border on the beach looks like spilled paint
              vec3 sand = mix(vec3(.48, .45, .395), vec3(.57, .48, .345), smoothstep(.12, .26, tint));
              #ifdef SHARP
              // Gravel: stones with dark gaps. The tarmac of an airport (ground.py made it clean grey) keeps the light and dark it was photographed with.
              hard *= (1. + .9 * (fine.b - .5) + .6 * (fine.r - .5)) * .86 * spot;
              hard = mix(hard, min(own, .23 + .27 * own) * vec3(1.06, 1.02, .94) * (.86 + .28 * fine.b) * (1. - .25 * crack), clean);
              hard = mix(hard, sand * (.94 + .65 * (fine.b - .5) + .45 * (df.b - .5) + .4 * (broad.b - .5)) * mix(.84, 1., smoothstep(.12, .26, tint)) * spot, bare * (1. - clean));
              #else
              hard = mix(hard, sand * (.84 + .32 * fine.b), bare);
              #endif
              #ifndef SHARP
              paved = max(paved, bare);
              #endif
              #ifndef SHARP
              // Aprons and taxiways are cast in slabs: thin dark joints, and no two slabs the same grey.
              vec2 bay = vec2(rw.y, rw.x) / 7.5, joint = abs(fract(bay) - .5), aj = fwidth(bay) + .004;
              hard *= 1. - step(0., min(edge.x, edge.y)) * slab * smoothstep(-60., -20., rw.y) * (.26 * max(smoothstep(.5 - aj.x, .5, joint.x), smoothstep(.5 - aj.y, .5, joint.y)) + .09 * (fract(sin(dot(floor(bay), vec2(12.9898, 78.233))) * 43758.5453) - .5));
              #endif
              vec3 drawn = mix(mix(earth, hard, paved), blade, grass * (1. - bare));
              land.rgb = mix(land.rgb, drawn * mix(1., clamp(bright / .24, .6, 1.5), .5 * (1. - bare)), .88 * eye);
              // Bare earth on a slope is no smooth sheet: hollows, washed-out runnels and gravel of a few centimetres.
              float rutted = (1. - grass) * (1. - paved) * (1. - strand) * smoothstep(.03, .14, slope);
              land.rgb *= 1. + eye * rutted * (1.1 * (df.r - .5) + .7 * (fine.r - .5));
              nw = normalize(nw + eye * (mix(.16, .5, grass) + .5 * rutted) * vec3(fine.r + df.g - 1., 0., fine.g + df.r - 1.));
            }
          }
          float closeUp = .2 * (1. - smoothstep(400., 600., vFogDepth)) + .8 * (1. - smoothstep(65., 345., vFogDepth));
          grain += closeUp * ((df.g - .5) * .2 * veg + (df.b - .5) * .3) * rough;
        }
        // Seen from a few metres a photo taken from the air is all glare and shadow: draw its light and dark together there.
        land.rgb *= mix(1., pow(max(dot(land.rgb, vec3(.33)), .02) / .26, -.3), .15 + .85 * grit);
        // Hills. The camera of the survey looked straight down, so a flat reading is true up to steep slopes: nothing is skewed by height, which combed them.
        if (hills > .004) {
          // Turned, so that its repeat never lines up with the finer ones. Broad and soft: the filter for slanting views would be wasted on it.
          vec3 groves = textureLod(detailMap, mat2(.545, .839, -.839, .545) * q / 233. + .37, log2(1. + vFogDepth * .005)).rgb;
          // Where the drawn trees end the ground takes over: a roof of crowns, each lit from the side of the sun.
          float beyond = clamp((vFogDepth / treesEnd - .62) * 2.8, 0., 1.), wild = hills * veg * mix(.45 * (1. - .5 * grit), 1., beyond);
          vec3 roof = texture2D(canopyMap, q / 96.).rgb; float top = roof.g;
          if (wild > .01) {
            land.rgb *= mix(vec3(1.), vec3(.86, .84, .6), hills * veg * max(beyond, .6)) * (1. + wild * ((top - .55) * .8 + dot(roof.rb * 2. - 1., sunDir.xz) * 1.9 + (groves.g - .5) * .7));
          }
          // Damp and dark down in the gullies, parched grass on the spurs between them.
          land.rgb *= mix(vec3(1.), vec3(.62, .72, .56), gully * max(veg, .4) * hills);
          land.rgb = mix(land.rgb, dot(land.rgb, vec3(.35, .55, .1)) * vec3(1.75, 1.42, .82), .55 * barren * veg * clamp(groves.b * 2.9 - 1., 0., 1.));
          // Bare stone lies in the gaps between the bushes, and least where the photograph is dark with trees.
          float rock = clamp((barren * (1.1 - .45 * veg) + (groves.r - .5) * .8 + (df.r - .5) * .4 - .43) * 3.1, 0., 1.) * clamp(1.9 - 2. * top, 0., 1.);
          if (rock > .01) {
            vec3 cut = groves.brg; if (vFogDepth < 300.) cut = texture2D(detailMap, q.yx / 27. + .2).rgb;
            vec3 stone = mix(vec3(.15, .13, .09), vec3(.4, .365, .28), clamp(.5 + (cut.r - .5) * .6 + (df.r - .5) * .5 + (fine.r - .5) * .6, 0., 1.));
            land.rgb = mix(land.rgb, stone, .85 * rock); veg *= 1. - rock;
            nw += rock * .7 * vec3(cut.r + fine.g - 1., 0., cut.b + fine.r - 1.);
          }
        }
        // A quarry wall or a cliff is seen from the side, where a picture taken from above is only streaks: draw cut stone in layers.
        float face = laid ? 0. : (1. - smoothstep(.55, .8, abs(normalize(cross(dFdx(vWorld), dFdy(vWorld))).y))) * mix(1., 1. - smoothstep(.84, .95, nw.y), smoothstep(8., 25., vWorld.y));   // up the hills the smooth slope counts too, or single triangles show
        if (face > .01) {
          vec2 side = vec2(dot(q, vec2(.62, .78)), vWorld.y * 1.7);
          vec3 cut = texture2D(detailMap, side / 41.).rgb, crack = texture2D(detailMap, side.yx / 13. + .2).rgb;
          vec3 mean = texture2D(map, uvI, 5.).rgb;
          float bare = smoothstep(.0, .05, mean.r - mean.g * .82);
          vec3 stone = mix(vec3(.3, .25, .19), vec3(.52, .46, .37), clamp(cut.r * .9 + (crack.r - .5) * .6 + .16 * sin(vWorld.y * .55 + cut.b * 5.), 0., 1.));
          land.rgb = mix(land.rgb, mix(mean * (.6 + .8 * cut.g), stone, bare), face * .92);
          veg *= 1. - face * bare;
        }
        #ifndef SHARP
        // The beach before the runway is pale coral sand. The photograph, taken under cloud, left it grey.
        land.rgb = mix(land.rgb, pow(dot(land.rgb, vec3(.33)), .8) * vec3(1.12, 1., .79), .8 * smoothstep(.1, .24, dot(land.rgb, vec3(.33))) * (1. - veg) * (1. - smoothstep(-60., -20., rw.y)) * photo);
        float grey = (1. - smoothstep(.12, .35, tint)) * step(0., min(edge.x, edge.y));
        #endif
        // The waves run up the sand: it is dark where the last one reached and dries behind it.
        if (inner < .97 && vWorld.y < 3.2) {
          float grainy = texture2D(noiseMap, q * .023).r - .5, sandy = (1. - veg) * (1. - smoothstep(2.2, 3.2, vWorld.y));
          // Metres from the water, read from the soft edge of the land.
          float ashore = ((square > .5 ? textureLod(groundMap, uvG, 3.4).a : textureLod(map, uvI, 1.).a) - .48) * 20. + 1.4 * grainy, wash = 0., reach = vReach, up = 2.4 * vReach;
          // In a storm every breaker runs far up and drains back before the next.
          if (gale > 0. && ashore < 9.) { wash = gale * exposed(texture2D(farMap, (q - farRect.xy) / farRect.zw)).z; float t = fract(surge(q, 0., clock * .625)); reach = mix(reach, smoothstep(0., .25, t) * (1. - smoothstep(.3, 1., t)), wash); up = mix(up, .6 + 6. * reach, wash); }
          float tip = ashore - .3 - up;
          // Damp sand, on it the sheet of water, and a thin lip of froth in front.
          land.rgb *= 1. - (.4 + .12 * wash) * sandy * (1. - smoothstep(2.8 + 4.4 * wash, 4.8 + 3.2 * wash, ashore)) * vec3(.94, 1., 1.06);
          land.rgb = mix(land.rgb, mix(vec3(.3, .42, .41), vec3(.42, .42, .37), wash), .5 * sandy * (1. - smoothstep(-.25, .25, tip)));
          land.rgb = mix(land.rgb, vec3(.8, .82, .8), .7 * (1. - wash) * sandy * reach * (1. - smoothstep(.0, .22, abs(tip + .1))));
          // The storm's froth lies thick along the edge of the sheet and in torn threads on it.
          if (wash > 0.) {
            float froth = .45 * texture2D(laceMap, q / 5.3).r + .3 * texture2D(laceMap, q.yx / 2.9).r + .25 * texture2D(laceMap, q / 1.3).r, thick = max(exp(1.3 * min(tip, 0.)), 1. - .3 * max(ashore, 0.));
            land.rgb = mix(land.rgb, vec3(1.5, 1.28, 1.06) * (.62 + .5 * froth), .9 * wash * sandy * smoothstep(0., .12, -tip) * smoothstep(1. - .85 * thick, 1.35 - .85 * thick, froth));
          }
        }
        land.rgb *= 1. - .5 * night * smoothstep(.12, .4, dot(land.rgb, vec3(.33)));   // roofs, sand and concrete; the woods are dark enough
        diffuseColor.rgb *= land.rgb * grain;
        #ifndef SHARP
        // The runway itself is drawn, not photographed.
        if (abs(rw.x) < stripSize.y * .5 + 8. && rw.y > -4. && rw.y < stripSize.x + 4.) {
          float speck = df.b * .5 + fine.b * .5, tone = dot(texture2D(groundMap, uvG, 4.).rgb, vec3(.33)) / .16;
          vec3 tar = runwayAt(rw.x, rw.y, stripSize.x, stripSize.y, vFogDepth, speck) * clamp(mix(1., tone, .45), .75, 1.3) * (1. + (speck - .5) * .9 * (1. - smoothstep(65., 345., vFogDepth)));
          float rag = (df.g - .5) * 1.6 + (fine.b - .5) * .7;   // grass creeps over the edge
          diffuseColor.rgb = mix(diffuseColor.rgb, tar, 1. - smoothstep(stripSize.y * .5 + 5.4, stripSize.y * .5 + 5.7, abs(rw.x) + rag * .6));
        }
        #endif`).replace(`#include <normal_fragment_maps>`,`
        normal = normalize((viewMatrix * vec4(nw, 0.)).xyz);`).replace(`#include <aomap_fragment>`,`
        reflectedLight.indirectDiffuse *= rel.b;
        reflectedLight.directDiffuse *= mix(1., rel.b, .4);
        reflectedLight.directDiffuse *= vSun;
        #ifndef SHARP
        // Sun on the ground: wet sand at the waterline mirrors it in a broad sheen and a scatter of sparkles, and the pale paint
        // on the runway glints a little. Only where the surface turns the sun toward the lens, so it moves with the camera.
        if (night < 1.) {
          vec3 Rt = reflect(-normalize(cameraPosition - vWorld), nw);
          float sd = max(dot(Rt, sunDir), 0.);
          float sand = smoothstep(.04, .13, land.r - land.b) * (1. - veg) * (1. - smoothstep(.3, 1.7, vWorld.y));
          float mark = grey * smoothstep(.5, .78, dot(land.rgb, vec3(.33)));
          vec2 cell = floor(q * 1.7);
          float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
          float tw = .55 + .45 * sin(clock * 1.9 + h * 40.);
          totalEmissiveRadiance += vec3(1., .78, .5) * (sand * (pow(sd, 22.) * .45 + step(.93, h) * tw * pow(sd, 70.) * 3.) + mark * step(.9, h) * tw * pow(sd, 110.) * 1.6) * (1. - .5 * smoothstep(900., 4000., vFogDepth));
        }
        #endif`),Dd(e)};let s=Od(await t.laid,i),c=new Fe(e(s.geometry),a);c.name=`terrain`,c.renderOrder=1,c.frustumCulled=!1;let l=new Fe(s.geometry,e(new pe({vertexShader:wd,fragmentShader:Td,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4,uniforms:{map:{value:t.satellite},islandRect:{value:Cd(t.island.texture)},groundRect:{value:Cd(t.airport.ground)}}})));return l.name=`terrain depth`,l.renderOrder=-.95,l.frustumCulled=!1,l.visible=!1,c.add(l),c.userData={update:s.update,stats:s.stats,sharpen:e=>{a.defines=e?{...a.defines,SHARP:1}:Object.fromEntries(Object.entries(a.defines).filter(([e])=>e!==`SHARP`)),a.needsUpdate=!0,l.visible=e&&!0}},c}function Md(e,t){let n=new a(t),r=e.attributes.position.count,i=e.index?e.toNonIndexed():e;return i!==e&&e.dispose(),i.deleteAttribute(`uv`),i.setAttribute(`color`,new z(Array.from({length:i.attributes.position.count||r},()=>[n.r,n.g,n.b]).flat(),3)),i}function Nd(){let e=[new se(1.5,.6,12,1,!0).translate(0,2.2,0),new J(1.5,1.49,.16,12,1,!0).translate(0,1.82,0),new J(.04,.04,2.2,4).translate(0,1.1,0)],t=Fi(e);for(let t of e)t.dispose();return t}function Pd(e,t,n,r,i){let{airport:o,near:s,far:c,island:l}=n,u=(e,t)=>[-24,0,24].some(n=>[-24,0,24].some(r=>c.lagoon(e+n,t+r))),d=11,f=()=>(d=d*16807%0x7fffffff)/0x7fffffff,p=new Set;for(let[,,e]of o.buildings)for(let t=0;t<e.length;t+=2){let n=Math.floor(e[t]/9),r=Math.floor(e[t+1]/9);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)p.add(`${n+e},${r+t}`)}let m=l.places.find(e=>e.name===(t===`sxm`?`Maho Beach`:`Grand Case`)),h=[];for(let e=0;e<420&&h.length<400;e+=6)for(let t=0;t<6.28;t+=6/Math.max(6,e)){let n=m.x+Math.cos(t)*e,i=m.z+Math.sin(t)*e,a=s.inland(n,i),[o,c]=r.local(n,0,i);a>3&&a<14&&!u(n,i)&&!(Math.abs(c)<r.width/2+8&&o>-5)&&!p.has(`${Math.floor(n/9)},${Math.floor(i/9)}`)&&h.push([n,i])}let g=new B,_=new a,v=[((t,n,r,a,o)=>{let s=e(new K(e(t),r,n.length));return n.forEach(([e,t],n)=>{g.position.set(e,i(e,t),t),g.rotation.set((f()-.5)*.14,f()*6.28,(f()-.5)*.14),g.scale.setScalar(o*(.8+f()*.4)),g.updateMatrix(),s.setMatrixAt(n,g.matrix),a&&s.setColorAt(n,_.set(a[f()*a.length|0]))}),s.computeBoundingSphere(),s})(Nd(),(e=>Array.from({length:Math.min(e,h.length)},()=>h[f()*h.length|0]).map(([e,t])=>[e+f()*3-1.5,t+f()*3-1.5]))(t===`sxm`?64:44),e(new P({side:2})),[`#ffffff`,`#e0512b`,`#1f8a9c`,`#f0b429`],1)];return t===`sxm`&&v.push(...Fd(e,s,r,i)),v}function Fd(e,t,n,r){let i=[],a=[],o=(e,t,i=0)=>{let[a,,o]=n.world(e,t);return[a,r(a,o)+i,o]},s=e=>{for(let r=-260;r<0;r+=3){let[i,,a]=n.world(r,e);if(t.inland(i,a)>0)return r}return null},c=(e,t,r,[a,o,s],c,l=n.yaw)=>i.push(Md(new ke(e,t,r).rotateY(l).translate(a,o+t/2,s),c)),l=[];for(let e=-120;e<=120;e+=6){let t=s(e);t!==null&&l.push([Math.min(t+17,-22),e])}let u=l.map(([,e],t)=>{let n=l.slice(Math.max(0,t-4),t+5);return[n.reduce((e,t)=>e+t[0],0)/n.length,e]}),d={},f=e=>d[e]??=[],p=[`#e8b52a`,`#c8322a`,`#2a6fa8`,`#2b2f33`,`#3a9a68`,`#e07a2a`],m=5,h=()=>(m=m*16807%0x7fffffff)/0x7fffffff,g=(e,t,n,r,i)=>e.push(...t,...n,...r,...n,...i,...r);for(let e=1;e<u.length;e++){let[t,n]=u[e-1],[r,a]=u[e];if(a-n>7)continue;let s=(e,t,n,r)=>{let[i,,a]=o(e+n,t);return[i,o(e,t)[1]+r,a]},l=(e,i,o,c)=>g(f(e),s(t,n,o,c),s(t,n,i,c),s(r,a,o,c),s(r,a,i,c)),d=(e,i,s,c,l=0,u=1,d=0)=>{let p=(e,s,c)=>o(t+(r-t)*e+i+c,n+(a-n)*e,s);g(f(e),p(l,s,0),p(l,c,d),p(u,s,0),p(u,c,d))};l(`#cbbd9b`,-4.9,4.9,.3),l(`#8b8882`,-3.7,3.7,.37),l(`#a39c8c`,-1.5,-.5,.42),l(`#a39c8c`,1.4,2.2,.42),e%2&&l(`#e4dfcf`,-.07,.07,.47),d(`#c3bba9`,-5.6,-.4,.72),d(`#aaa292`,-5.05,-.4,.72),l(`#d8d1c0`,-5.6,-5.05,.72),d(`#f1f0ea`,5,.42,.92),d(`#c9c8c2`,5.02,.62,.7);for(let e=0;e<5;e++){let e=h()*.9,t=.46+h()*.2;d(p[Math.floor(h()*6)],4.95,t,t+.16+h()*.1,e,e+.03+h()*.05)}for(let e of[.25,.7,1.15,1.6,2.05,2.5])d(`#c2c7cb`,7.4,e,e+.045);for(let e=0;e<1;e+=.125)d(`#b4babf`,7.4,.1,2.5,e,e+.006);for(let[e,t]of[[-.2,2.7],[-.4,2.9]])d(`#9aa1a6`,7.4+e,t,t+.04);c(.12,.9,.12,o(t+5.1,n),`#8f9499`),c(.12,2.6,.12,o(t+7.4,n),`#a9afb4`);for(let e=0;e<3;e++){let s=h(),c=.45+h()*.75,[l,u,d]=o(t+(r-t)*s-6.7-h()*1.8,n+(a-n)*s);i.push(Md(Sd.clone().scale(1.25*c,.75*c,c).rotateY(h()*6).translate(l,u+c*.2,d),[`#8d8679`,`#a29a8b`,`#7c766b`][e]))}}for(let[e,t]of Object.entries(d)){let n=new U;n.setAttribute(`position`,new z(t,3)),n.setAttribute(`normal`,new z(t.map((e,t)=>+(t%3==1)),3)),i.push(Md(n,e))}let _=(t,r,i,s,c,l)=>{let u=document.createElement(`canvas`);u.width=t,u.height=r,i(u.getContext(`2d`));let d=e(new $e(u));d.colorSpace=He,d.anisotropy=4;let f=new Fe(e(s),e(new P({map:d,side:2,emissive:`#2a2320`})));f.position.set(...o(...c,l)),f.rotation.y=n.yaw+.6,a.push(f)},v=e=>u.reduce((t,n)=>Math.abs(n[1]-e)<Math.abs(t[1]-e)?n:t,u[0]||[-40,e])[0];for(let e of[-34,34])_(256,160,e=>{e.fillStyle=`#f4f2ec`,e.fillRect(0,0,256,160),e.fillStyle=`#c4261a`,e.fillRect(0,0,256,62),e.textAlign=`center`,e.fillStyle=`#fff`,e.font=`800 46px sans-serif`,e.fillText(`DANGER`,128,47),e.fillStyle=`#111`,e.font=`700 30px sans-serif`,e.fillText(`JET BLAST`,128,108),e.fillText(`STAY CLEAR`,128,142)},new T(4.2,2.6),[v(e)+5.6,e],2.6);{let e=v(-46)-10,[r,a,s]=o(e,-46),l=n.yaw,u=Math.cos(l),d=Math.sin(l),f=(e,t,n,i,o,l,f)=>c(e,t,n,[r+i*u+o*d,a+l,s-i*d+o*u],f);f(16,.8,12,0,0,0,`#7d5a3e`);for(let[e,t,n,r]of[[16,.16,0,6],[16,.16,0,-6],[.16,12,8,0],[.16,12,-8,0]]){for(let i=0;i<4;i++){let a=Math.max(e,t)/4,o=(i-1.5)*a;f(e>t?a:e,.75,e>t?t:a,n+(e>t?o:0),r+(e>t?0:o),.8,i%2?`#8e2b22`:`#e0702c`)}f(e+.1,.12,t+.1,n,r,1.62,`#2bb3ae`),f(e+.3,.3,t+.3,n,r,4,`#f6f4ee`)}for(let e of[-7.8,-2.6,2.6,7.8])for(let t of[-5.8,5.8])f(.26,3.3,.26,e,t,.8,`#f6f4ee`);for(let e=-6;e<=6;e+=2)f(.14,.16,12,e,0,4.12,`#f6f4ee`);f(6.4,1.15,2.2,0,0,.8,`#e0702c`),f(6.8,.1,2.6,0,0,1.95,`#2bb3ae`),i.push(Md(new se(8.2,2.3,4,1,!0).rotateY(Math.PI/4).scale(1.22,1,.9).rotateY(l).translate(r,a+5.4,s),`#a83a2a`));for(let n=0;n<9;n++){let r=o(e-10-n%3*3.2,-56+Math.floor(n/3)*6);t.inland(r[0],r[2])<1.5||(i.push(Md(new se(2.1,.8,8,1,!0).translate(r[0],r[1]+2.5,r[2]),`#d8321f`)),c(.1,2.2,.1,r,`#e8e4da`))}_(128,384,e=>{e.fillStyle=`#f7c948`,e.fillRect(0,0,128,384),e.fillStyle=`#d8321f`,e.fillRect(56,0,16,384),e.fillStyle=`#10202f`,e.fillRect(8,92,112,200),e.textAlign=`center`,e.fillStyle=`#fff`,e.font=`800 21px sans-serif`,e.fillText(`ARRIVALS`,64,122),e.font=`600 15px monospace`,[`SXM 10`,`MIA`,`JFK`,`CUR`,`PTP`,`EIS`,`AXA`].forEach((t,n)=>e.fillText(t,64,148+n*21))},new Ze(1,40).scale(1.25,3.4,1),[e-6,-34],3.6)}if(i.length){let t=Fi(i);for(let e of i)e.dispose();a.push(new Fe(e(t),e(new P({vertexColors:!0,side:2}))))}return a}var Id=Math.PI/180,Ld=18.04*Id,Rd=-63.11;function zd(e,t=new et){let n=new Date(e.getTime()-144e5),r=n.getUTCHours()*60+n.getUTCMinutes()+n.getUTCSeconds()/60,i=Math.floor((n-Date.UTC(n.getUTCFullYear(),0,0))/864e5),a=2*Math.PI*(i-81)/364,o=23.45*Id*Math.sin(2*Math.PI*(284+i)/365),s=9.87*Math.sin(2*a)-7.53*Math.cos(a)-1.5*Math.sin(a),c=(r+240+4*Rd+s-720)/4*Id,l=Math.sin(Ld)*Math.sin(o)+Math.cos(Ld)*Math.cos(o)*Math.cos(c);return t.set(-Math.cos(o)*Math.sin(c),l,-(Math.cos(Ld)*Math.sin(o)-Math.sin(Ld)*Math.cos(o)*Math.cos(c))),{minute:r,height:Math.asin(l)/Id,dir:t}}var Bd={zenith:[`#070b1c`,`#0a1130`,`#14224f`,`#2a4486`,`#3f68ab`,`#4a80c2`,`#4687cd`,`#3d86cf`,`#2f7ec9`,`#2473c4`],horizon:[`#1b2138`,`#232a48`,`#4a466c`,`#8b6f94`,`#c98d92`,`#dfb096`,`#dcc9b6`,`#cfd9dd`,`#c4def0`,`#c2dff2`],glow:[`#1b2138`,`#3a3052`,`#a94a44`,`#f2683a`,`#ff8436`,`#ffa348`,`#ffc278`,`#ffdca6`,`#ffe9c8`,`#fff0d8`],light:[`#37415f`,`#343d60`,`#7a5970`,`#f0906e`,`#ffad80`,`#ffca98`,`#ffdfb4`,`#fff1d6`,`#fffdf4`,`#ffffff`],mid:[`#252e4c`,`#252d4c`,`#4c4668`,`#9f6a86`,`#d08a8a`,`#e2a898`,`#ebc6ae`,`#ecdccb`,`#e3ebed`,`#e6eef2`],shade:[`#182038`,`#1a2039`,`#2a2d50`,`#4d4f7c`,`#6a6892`,`#8078a0`,`#8b8cac`,`#8c99b6`,`#8198b5`,`#86a0bf`],fog:[`#28314f`,`#2a3152`,`#443f60`,`#806c88`,`#b5939a`,`#cfae9f`,`#d0bfb0`,`#bdc9d0`,`#a4c7de`,`#a6cae2`],sunHaze:[`#3a4464`,`#3a3c60`,`#7d4c58`,`#d9774f`,`#f3965c`,`#f8b06c`,`#f3bd80`,`#eec48a`,`#e9c285`,`#ecd2a4`],key:[`#dfe6ff`,`#dfe6ff`,`#c9b8d8`,`#f0705c`,`#ffa06e`,`#ffb07a`,`#ffc68e`,`#ffdba8`,`#ffebc9`,`#fff4e2`],fill:[`#d6e2ff`,`#d0daff`,`#bebfd9`,`#bfb9c5`,`#cfc2c6`,`#d8cdcf`,`#dbdade`,`#d8e5f2`,`#d6edff`,`#d8efff`],ground:[`#c8cce0`,`#c8c4d8`,`#c0a8b8`,`#d0a898`,`#dcb09a`,`#e8c0a0`,`#f2ceaa`,`#fcdab4`,`#ffe0bd`,`#ffe6c8`]},Vd=[-18,-12,-7,-3,0,3.5,8,15,28,50],Hd={power:[3.2,3,.1,.7,1.5,2.9,3.6,3.8,3.8,3.9],soft:[1.16,1.3,2.4,2.6,1.5,1.16,1.1,1.14,1.16,1.16],probe:[.82,.82,.96,1.02,.88,.8,.8,.82,.84,.86],veilR:[.38,.38,.62,.79,.86,.97,1,1,1,1],veilG:[.43,.43,.58,.72,.77,.93,1,1,1,1],veilB:[.55,.55,.7,.75,.76,.88,.98,1,1,1],lamps:[1,1,1,.92,.62,.12,0,0,0,0],stars:[1,.85,.12,0,0,0,0,0,0,0],glare:[0,0,0,.25,.95,1.1,1.05,1,1,.9]},Ud=Object.fromEntries(Object.entries(Bd).map(([e,t])=>[e,t.map(e=>new a(e))]));function Wd(){let e={veil:new a,unveil:new a,dim:new a,...Object.fromEntries(Object.keys(Bd).map(e=>[e,new a]))};return e.set=t=>{let n=0;for(;n<Vd.length-2&&t>Vd[n+1];)n++;let r=Math.min(1,Math.max(0,(t-Vd[n])/(Vd[n+1]-Vd[n])));for(let t in Ud)e[t].lerpColors(Ud[t][n],Ud[t][n+1],r);for(let t in Hd)e[t]=Hd[t][n]+(Hd[t][n+1]-Hd[t][n])*r;return e.veil.setRGB(e.veilR,e.veilG,e.veilB,``),e.unveil.setRGB(e.veilR**-2.2,e.veilG**-2.2,e.veilB**-2.2,``),e.dim.setRGB(e.veilR**2.2,e.veilG**2.2,e.veilB**2.2,``),e.night=1-Math.min(1,Math.max(0,(t+13)/6.5)),e},e}function Gd(e,t=0){let n=(t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},r=n(-4,1)*(1-n(4,20));return[1-.25*t,(1+.7*r)*(1-.8*t),(1+.5*r)*(1-2*t)]}function Kd(e){let t=0,n=0,r=0,i=0,a=/^\d{1,2}:\d\d$/.test(e||``)&&Date.now(),o=()=>a||Date.now(),s=()=>new Date(o()+t*6e4);if(a){let[n,i]=e.split(`:`).map(Number);t=r=n*60+i-zd(new Date(o())).minute}return{now:s,get real(){return r===0},glide(e,a=performance.now()){let s=e===null?0:e-zd(new Date(o())).minute;for(n=t,r=s,i=a;r-n>720;)r-=1440;for(;r-n<-720;)r+=1440},step(e=performance.now()){if(t===r)return;let a=Math.min(1,(e-i)/5e3);t=n+(r-n)*a*a*(3-2*a),a===1&&(t=r=qd(r))}}}var qd=e=>Math.abs(e%1440)<1e-6?0:e,Jd=4e3;function Yd(e,t=Jd){let n=new Map;for(let r=0;r<e.length/3;r++){let i=`${Math.floor(e[r*3]/t)},${Math.floor(e[r*3+2]/t)}`;n.has(i)||n.set(i,[]),n.get(i).push(r)}return[...n.values()].map(t=>{let n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let i of t)for(let t=0;t<3;t++)n[t]=Math.min(n[t],e[i*3+t]),r[t]=Math.max(r[t],e[i*3+t]);let[i,a,o]=n.map((e,t)=>(e+r[t])/2),s=0,c=0;for(let n of t){let t=e[n*3]-i,r=e[n*3+1]-a,l=e[n*3+2]-o;s=Math.max(s,Math.hypot(t,r,l)),c=Math.max(c,Math.hypot(t,l))}return{ids:t,x:i,y:a,z:o,r:s,flat:c}})}function Xd(e,t=16){let n=Yd(e,900).sort((e,t)=>t.ids.length-e.ids.length).slice(0,t);return n.map(e=>[e.x,e.y+60,e.z,Math.sqrt(e.ids.length/n[0].ids.length)])}var Zd=(e,t,n)=>t.flatMap(t=>Array.from({length:n},(r,i)=>e[t*n+i])),Qd=.18;function $d(e,t,n){let r=Qd*e,i=Math.max(t,1)+n;return(r-i+Math.sqrt((r-i)**2+4*r*n))/(2*Qd)+Qd*Math.max(t,n)+.004*(e+t)}var ef=`gl_Position.z = gl_Position.w * .999997;`,tf=`attribute vec3 at, tint; uniform float lampsOn, gale; varying vec3 vTint, vWorld, vLamp, vOwn;
  void main(){
    // No two of them alike, or a row of lamps reads as a bar code: farther off each has a length, a strength and breaks of its own.
    float own = fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5453), kind = fract(own * 61.7), few = smoothstep(30., 160., distance(cameraPosition.xz, at.xz)), q = mix(1., mix(.45, 1., kind), few);
    vec2 to = cameraPosition.xz - at.xz; float far = max(length(to), 1.), eye = max(cameraPosition.y, 1.), s = ${Qd} * q * far, t = eye + at.y; to /= far;
    // Between these two places a wave can lean enough.
    float from = (s + t - sqrt((s + t) * (s + t) - 4. * s * at.y)) * ${.5/Qd} / q, till = (s - t + sqrt((s - t) * (s - t) + 4. * s * at.y)) * ${.5/Qd} / q, out_ = mix(from, till, position.y + .5);
    float wide = max(${Qd} * mix(at.y, eye, out_ / far), .004 * (far - out_ + eye));
    vWorld = vec3(at.x, 0., at.z); vWorld.xz += to * out_ + vec2(-to.y, to.x) * position.x * wide;
    vOwn = vec3(q * q, wide / (${Qd} * mix(at.y, eye, out_ / far)), few);
    // Farther off many lamps stand in one line, and their columns cover each other: one in sixteen then does for all, which one is left to chance. The mast lamp of a boat on its way is alone out there: its blue is over 1, and it stays.
    float much = (tint.b > 1. ? .9 : gl_InstanceID % 16 == int(16. * fract(sin(float(gl_InstanceID / 16) * 12.9898) * 43758.5453)) ? mix(1., .45 + fract(own * 977.), few) : 1. - few) * (1. - smoothstep(800., 3000., far));
    vLamp = at; vTint = tint * pow(lampsOn, 4.) * much * (1. - .5 * gale);   // at dusk the sky outshines it, a storm scatters it
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.); ${ef} if (much <= 0.) gl_Position = vec4(2., 2., 2., 1.);
  }`,nf=`uniform sampler2D waveMap; uniform float clock; varying vec3 vTint, vWorld, vLamp, vOwn;
  void main(){
    vec3 to = cameraPosition - vWorld; float far = length(to); to /= far;
    vec3 half_ = to + normalize(vLamp - vWorld); vec2 p = vWorld.xz;
    vec2 lean = half_.xz / half_.y + .06 * (2. * (texture2D(waveMap, p / 17. + vec2(.05, .02) * clock).xy + (far < 150. ? texture2D(waveMap, p.yx / 5.3 - vec2(.03, .09) * clock).xy : vec2(.5))) - 2.);
    vec2 way = normalize(to.xz); lean = vec2(dot(lean, way), dot(lean, vec2(-way.y, way.x)) / vOwn.y);   // along the column and across it
    float a = exp(-(lean.x * lean.x / vOwn.x + lean.y * lean.y) / mix(.0009, .0022, smoothstep(40., 500., far)));   // farther off the small waves are finer than a pixel
    if (vOwn.z > 0. && a > .004) a *= mix(1., smoothstep(.25, .6, texture2D(waveMap, p / 560. + 7. * vOwn.x + vec2(.002, .001) * clock).z), .65 * vOwn.z);   // there gusts and calm lanes break it
    gl_FragColor = vec4(vTint * a * (.1 + .9 * pow(1. - to.y, 3.)), 1.);
  }`,rf=(e,t,n,r)=>e(new pe({uniforms:{waveMap:{value:t},clock:n,lampsOn:r,gale:Bs},vertexShader:tf,fragmentShader:nf,blending:5,blendSrc:209,blendDst:201,transparent:!0,depthWrite:!1,side:2})),af=(e,t,n,r)=>of(e,new T(1,1),n,r,t);function of(e,t,n,r,i){let a=e(new ze);e(t),a.setIndex(t.index),a.setAttribute(`position`,t.attributes.position),a.setAttribute(`at`,new Ge(new Float32Array(n),3)),a.setAttribute(`tint`,new Ge(new Float32Array(r),3));let o=new Fe(a,i);return o.frustumCulled=!1,o.renderOrder=901,o}var sf={hull:[`#e9e7e0`,`#e9e7e0`,`#e9e7e0`,`#e6dcc4`,`#1f3a5f`,`#7e2a2c`,`#2f7f86`,`#9fc0d6`,`#2d4f3f`,`#a9b0b5`],bright:[`#e8b31c`,`#1f9aa6`,`#cf4a25`,`#2660a8`,`#3c8a4a`,`#b8332f`],canvas:[`#1c2f52`,`#2456a0`,`#6d2230`,`#c3ac80`,`#2c5243`,`#6b7077`,`#222528`,`#d9d6cc`],ski:[`#ff5325`,`#1b4f9e`,`#f1cd1e`,`#128a80`,`#e0e2e5`,`#95bd27`]},cf=(e,t=0)=>Object.assign(new a(e),{shine:t}),Q={hull:cf(`#f0f`,.3),bright:cf(`#0ff`,.12),canvas:cf(`#0f0`),ski:cf(`#f00`,.3)},$=cf(`#e9e7e0`,.25),lf=cf(`#d3d2c9`),uf=cf(`#aab1b3`,.1),df=cf(`#2b3338`,.1),ff=cf(`#122430`,1),pf=cf(`#a97c50`),mf=cf(`#8a6a4a`),hf=cf(`#c9ced1`,.6),gf=cf(`#6e2c28`),_f=cf(`#233247`),vf=cf(`#17191b`,.15),yf=cf(`#9dbfc4`),bf=cf(`#8f897a`),xf=cf(`#eeeae0`),Sf=cf(`#59636a`),Cf=cf(`#e0661f`),wf=cf(`#3f5b45`),Tf={sail:1.72,cat:2.82,cruiser:1.84,yacht:1.55,tender:1.75,fishing:1.2,ski:1.3},Ef={sail:[[.5,13.2,0,1.35],[-.1,1.4,.95,-.68],[1.3,1.4,.85,-.68]],cat:[[.25,13.5,0,1.35],[-1,1.75,1.96,-.68],[-.2,1.75,1.96,-.68],[.6,1.75,1.96,-.68]],cruiser:[[-2.2,4.1,0,1.35],[-1.3,1.9,1.3,-.68],[-.2,1.9,1.3,-.68],[.9,1.9,1.15,-.68]],yacht:[[-1.2,4.7,0,1.35],...[-3.4,-2,-.6,.8].map(e=>[e,2.2,1.25,-.68]),...[-2.6,-1.2,.2].map(e=>[e,3.2,1.05,-.68])],fishing:[[-3.35,2.64,0,1]],tender:[],ski:[]},Df={ferry:[-.78,3.7],...Object.fromEntries([`sail`,`cruiser`,`fishing`].map(e=>[e,Ef[e][0]]))},Of=.15,kf=60,Af=72,jf=Array.from({length:8},(e,t)=>[Math.cos(t*.7854),Math.sin(t*.7854)]),Mf=(e,t)=>Math.floor(e/Of+Af/2)*kf+Math.floor(t/Of+kf/2),Nf=(e,t,n)=>e+(t-e)*n,Pf=e=>{e(-1),e(1)};function Ff(){let e=[],t=new Float32Array(4320).fill(-9);function n(t,n,r,i){let a=n[0]-t[0],o=n[1]-t[1],s=n[2]-t[2],c=r[0]-t[0],l=r[1]-t[1],u=r[2]-t[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.sqrt(d*d+f*f+p*p)||1;e.push({at:[t,n,r],c:i,x:d/m,y:f/m,z:p/m})}let r=(e,t)=>e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2],i=e=>e.slice(2).map((e,t)=>[0,t+1,t+2]);function a(e,t,{lid:a=i,solid:s=!0}={}){let c=[],l=e[0].length,u=e.length-1,d=(e,t,n,i)=>{r(e,t)||r(t,n)||r(n,e)||c.push([e,t,n,i])};for(let n=0;n<u;n++)for(let r=0;r<l;r++){let i=e[n][r],a=e[n+1][r],o=e[n+1][(r+1)%l],s=e[n][(r+1)%l],c=t(n,r);d(i,a,o,c),d(i,o,s,c)}for(let[n,r,i]of a(e[0]))d(e[0][n],e[0][r],e[0][i],t(-1));for(let[n,r,i]of a(e[u]))d(e[u][i],e[u][r],e[u][n],t(u));let f=c.reduce((e,[t,n,r])=>e+t[0]*(n[1]*r[2]-n[2]*r[1])+t[1]*(n[2]*r[0]-n[0]*r[2])+t[2]*(n[0]*r[1]-n[1]*r[0]),0);for(let[e,t,r,i]of c)f<0?n(e,r,t,i):n(e,t,r,i),s&&o(e,t,r)}function o([e,n,r],[i,a,o],[s,c,l]){if(Math.abs((i-e)*(l-r)-(o-r)*(s-e))<.001)return;let u=Math.ceil(Math.max(Math.abs(i-e),Math.abs(o-r),Math.abs(s-e),Math.abs(l-r))/Of)+1;for(let d=0;d<=u;d++)for(let f=0;f<=u-d;f++){let p=d/u,m=f/u,h=n+(a-n)*p+(c-n)*m,g=Mf(e+(i-e)*p+(s-e)*m,r+(o-r)*p+(l-r)*m);h>t[g]&&(t[g]=h)}}let s=(e,t,n,r,i,o,s)=>a([t,n].map(e=>[[e,r,o],[e,r,s],[e,i,s],[e,i,o]]),()=>e);function c(e,t,n,r=3){a(t.map((e,i)=>{let a=t[Math.max(0,i-1)],o=t[Math.min(t.length-1,i+1)],s=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],c=Math.hypot(...s),l=n[i]??n,u=Math.abs(s[1])>.9*c?[-s[1],s[0],0]:[s[2],0,-s[0]],d=Math.hypot(...u),f=[s[1]*u[2]-s[2]*u[1],s[2]*u[0]-s[0]*u[2],s[0]*u[1]-s[1]*u[0]];return Array.from({length:r},(t,n)=>{let i=n/r*6.2832,a=Math.cos(i)*l/d,o=Math.sin(i)*l/d/c;return[0,1,2].map(t=>e[t]+u[t]*a+f[t]*o)})}),e.isColor?()=>e:e,{solid:!1})}function l(e,t,{stops:n=[0,1],nose:r=.9,arc:i=3,z:o=0}={}){let s=[],c=e.map(([e,t,a,s])=>{let c=Math.min(r,(a-t)*.7),l=n.map(e=>[Nf(t,a-c,e),s*(1-.06*e)]);for(let e=1;e<=i;e++){let t=e/i*Math.PI/2;l.push([a-c+c*Math.sin(t),s*.94*Math.cos(t)**.8])}return l[l.length-1][1]=0,[...l.map(([t,n])=>[t,e,o-n]),...l.slice(0,-1).reverse().map(([t,n])=>[t,e,o+n])]});for(let e=0,t=n.length+i-1;e<=2*t;e++){let r=e<t?e:2*t-1-e;s.push(r<0?[`back`,0]:r<n.length-1?[`side`,r]:[`front`,r-n.length+1])}a(c,(e,n)=>n===void 0?t(Math.max(e,0),`top`,0):t(e,...s[n]))}function u(e,t,i,a){let o=Array.from({length:i+1},(n,r)=>Array.from({length:t+1},(n,a)=>e(a/t,r/i)));for(let e=0;e<i;e++)for(let i=0;i<t;i++){let[t,s,c,l]=[o[e][i],o[e][i+1],o[e+1][i+1],o[e+1][i]];n(t,s,c,a(i,e)),r(c,l)||n(t,c,l,a(i,e))}}function d([e,n,r],i,a,o){let s=0,c=.001;for(let[l,u]of jf){let d=i*l+o*u+1.2*Math.max(a,0)-.15;if(d<=0)continue;let f=0;for(let a of[.3,.7,1.3]){let s=t[Mf(e+i*.2+l*a,r+o*.2+u*a)]-n-.06;s>0&&(f=Math.max(f,s/Math.sqrt(s*s+a*a)))}s+=f*d,c+=d}return(1-.62*s/c)*(1+.45*Math.min(a,0))}function f(){let t=new Map,n=[],r=[],i=[],a=[],o=[];for(let n of e)for(let e of n.at)t.has(e)||t.set(e,{faces:[],corners:[]}),t.get(e).faces.push(n);for(let s of e)for(let e of s.at){let c=t.get(e),l=0,u=0,f=0;for(let e of c.faces)e.x*s.x+e.y*s.y+e.z*s.z>.45&&(l+=e.x,u+=e.y,f+=e.z);let p=Math.sqrt(l*l+u*u+f*f);p?(l/=p,u/=p,f/=p):u=1;let m=c.corners.find(e=>e.c===s.c&&e.x*l+e.y*u+e.z*f>.9999);m||(c.corners.push(m={c:s.c,x:l,y:u,z:f,i:n.length/3}),n.push(...e),r.push(l,u,f),i.push(s.c.r,s.c.g,s.c.b),a.push(s.c.shine,d(e,l,u,f))),o.push(m.i)}let s=new U;for(let[e,t,o]of[[`position`,n,3],[`normal`,r,3],[`color`,i,3],[`skin`,a,2]])s.setAttribute(e,new z(t,o));return s.setIndex(o),s}return{loft:a,box:s,tube:c,house:l,sheet:u,geometry:f}}function If(e,{B:t,x0:n=-4.5,x1:r=4.5,z:i=0,sheer:a,rake:o,stern:s=0,deck:c,water:l,lines:u,lip:d=0,rim:f,top:p=lf,well:m,wall:h=$,floor:g=pf,back:_=Q.hull,cuts:v=[],n:y}){let b=([e,t,n],r)=>r<.42?e+(1-e)*Math.sin(r/.42*Math.PI/2):Math.max(0,1-((r-.42)/.58)**t)**n,x=(e,i)=>{let u=a(e),d=.87*b(l,e),f=Math.max(0,i),p=t*(d+(b(c,e)-d)*f**Nf(.6,1.5,e))*(i<0?.7:1);return[Nf(n,r,e)-o*Math.max(0,(e-.5)*2)**2*(1-f)+s*f*Math.max(0,1-e/.2),i<0?i:i*u,p]},S=.003,C=[...m?m.slice(0,2).flatMap(e=>[e-S,e+S]):[],...v],w=[...Array.from({length:y+1},(e,t)=>1-(1-t/y)**1.25).filter(e=>e===0||e===1||C.every(t=>Math.abs(t-e)>.03)),...C].filter(e=>e>=0).sort((e,t)=>e-t),T=e=>m&&e>m[0]&&e<m[1],E=u.length,D=w.map(e=>{let t=u.map(([t])=>x(e,t)),[n,r,a]=t[E-1],o=Math.max(0,a-.07),s=Math.min(m?.[2]??0,Math.max(0,a-.1)),c=T(e);return d&&t.push([n,r,o],[n,r-d,o]),m&&t.push([n,r-d+.02,s],c?[Math.min(n,x(e,m[3]/r)[0]),m[3],s*(m[4]??1)]:[n,r-d+.02,s]),[...t.map(([e,t,n])=>[e,t,i-n]),...t.reverse().map(([e,t,n])=>[e,t,i+n])]}),O=D[0].length,k=O/2;return e.loft(D,(e,t)=>{if(t===void 0)return _;let n=(w[e]+w[e+1])/2,r=t<k?t:O-2-t;if(r<0)return _f;if(r<E-1){let e=u[r][1];return e.isColor?e:e(n)}let i=t===k-1?9:r-E+1+(d?0:2),o=w[e+1]-w[e]<.01&&a(w[e+1])-a(w[e])>.1;return i===0?f:i===1||i===3||o?h:i===9&&T(n)?g:p.isColor?p:p(n)},{lid:e=>he.triangulateShape(e.map(([,e,t])=>new qe(e,t)),[]).map(e=>e.sort((e,t)=>e-t))}),(e,t=0,a=1)=>{let o=(e-n)/(r-n),[s,c,l]=x(Math.min(1,o),1);return[s,c+t,i+a*l]}}function Lf(e,t,n,r,i=.95,a=[-1,1]){for(let o of a){for(let a of n)e.tube(hf,[t(a,0,o*i),t(a,r,o*i)],.022);for(let a of[r,r*.5])e.tube(hf,n.map(e=>t(e,a,o*i)),.014)}}function Rf(e,t,n,r,i=.92){e.tube(hf,[...n.map(e=>t(e,r,-i)),...n.slice().reverse().map(e=>t(e,r,i))],.028,4);for(let a of n)Pf(n=>e.tube(hf,[t(a,0,n*i),t(a,r,n*i)],.022))}function zf(e,t,n){for(let r of n)Pf(n=>{let[i,a,o]=t(r,0,n),s=o+n*.03;e.tube($,[-.78,-.68,-.28,-.18].map(e=>[i,a+e,s]),[.04,.1,.1,.04],6),e.tube(df,[[i,a-.2,s],[i,a+.02,o]],.012)})}function Bf(e,t,n,r){r!==2&&(e.house([[n,t-.5,t+.12,.2],[n+.2,t-.56,t+.16,.24],[n+.5,t-.5,t+.1,.2],[n+.6,t-.38,t,.12]],e=>e?vf:uf,{nose:.3,arc:r?1:3}),e.box(df,t-.3,t-.08,-.25,n,-.08,.08))}var Vf=(e,t,n,r,i)=>e.tube(df,Array.from({length:9},(e,a)=>[t,n+i*Math.sin(a*.7854),r+i*Math.cos(a*.7854)]),.025);function Hf(e,t,{x:n,foot:r,top:i,aft:a,boom:o,bow:s,stern:c,shroud:[l,u,d],sailing:f}){if(e.tube(hf,[[n,r,0],[n,i,0]],[.085,.11,.15][t],t?3:6),t===2)return;e.tube(hf,[[n-.05,o,0],[a,o+.06,0]],.07,t?3:5);let p=e=>[Nf(s[0],n,e),Nf(s[1],i-.5,e),0];if(f){let r=(e,t)=>.62*Math.sin(e**.75*Math.PI)*(.35+.65*(1-t))+.5*e*(1-t)**.5,[s,c]=t?[2,3]:[6,8];e.sheet((e,t)=>[n-.08-e*((n-a)*(1-t)+.5*Math.sin(t*Math.PI)),Nf(o+.15,i-.25,t),r(e,t)],s,c,()=>xf),e.sheet((e,t)=>{let[n,i]=p(Nf(.03,.93,t));return[n-e*4.5*(1-t),i+e*.25*(1-t),r(e,t)*1.25]},s,c,e=>e===s-1&&!t?Q.canvas:xf)}else e.tube(Q.canvas,[n-.12,Nf(n,a,.3),Nf(n,a,.7),a+.1].map((e,t)=>[e,o+[.34,.32,.26,.17][t],0]),t?.2:[.27,.24,.19,.1],t?3:6),e.tube((e,t)=>t===0?Q.canvas:xf,[.03,.15,.6,.95].map(p),t?.07:[.05,.11,.085,.03],t?3:5);if(t)return;let m=[.4,.7].map(e=>Nf(o,i,e));e.tube(hf,[s,p(1)],.014),Pf(t=>{e.tube(hf,[[n,i,0],[n-.15,m[1],t*d*.42],[n-.15,m[0],t*d*.56],[l,u,t*d]],.014),m.forEach((r,i)=>e.tube(hf,[[n,r,0],[n-.15,r,t*d*[.56,.42][i]]],.025)),e.tube(hf,[[n,i,0],[c[0],c[1],t*c[2]]],.014)}),e.tube(df,[[n,i,0],[n,i+.3,0]],.02)}function Uf(e,t,n,r,i,a,o,s=0){e.house([[i,n,r,a],[i+.07,n+.06,r-.06,a*.86],[i+.1,n+.2,r-.2,a*.5]],()=>t,{nose:.1,arc:1,z:s});for(let t of[n+.1,r-.1])e.tube(hf,[[Nf(t,(n+r)/2,.5),o,s-a],[t,i,s-a*.96],[t,i,s+a*.96],[Nf(t,(n+r)/2,.5),o,s+a]],.02)}function Wf(e,t,n,r,i,a,o,s){let c=r-n,l=t?[0,1]:[...Array.from({length:s},(e,t)=>[t/s,t/s+.03]).flat(),1];e.house([[n,i,a,o],[n+.32*c,i,a-.12*c,o],[n+.82*c,i,a-.55*c,o*.97],[r,i,a-.65*c,o*.96]],(e,n,r)=>e===1&&(n!==`side`||t||r%2!=0)?ff:$,{stops:l,nose:.9,arc:[3,2,1][t]})}var Gf={sail(e,t,n){let r=!t,i=If(e,{B:1.58,sheer:e=>.98+.2*e**1.6,rake:.3,stern:.12,deck:[.86,2.1,.8],water:[.66,1.6,1],n:[13,6,3][t],back:$,lines:[[[-.25,_f],[.06,Q.canvas],[.15,Q.hull],[.52,e=>e>.4&&e<.5||e>.55&&e<.62?ff:Q.hull],[.66,Q.hull],[.88,Q.canvas],[.93,Q.hull],[1]],[[-.2,_f],[.1,Q.hull],[1]],[[-.15,Q.hull],[1]]][t],...r&&{lip:.05,rim:pf,cuts:[.4,.5,.55,.62],well:[-1,.37,.46,.5]}});if(Hf(e,t,{x:.5,foot:1.3,top:13,aft:-3.2,boom:2.6,bow:[4.35,1.25,0],stern:[-4.3,1,.9],shroud:[.3,1.05,1.45],sailing:n}),t===2)return e.house([[.95,-1.15,2.9,.95],[1.45,-1.1,2.2,.75]],()=>$,{arc:1});if(e.house([[.9,-1.15,3.1,.98],[1.16,-1.15,2.95,.96],[1.38,-1.1,2.5,.84],[1.48,-1.02,2.2,.7]],(e,t,n)=>e===1&&t===`side`&&n%2?ff:$,{stops:t?[0,.06,1]:[0,.06,.36,.41,.68,.73,1],nose:1.1,arc:t?1:3}),e.house([[1.25,-1.75,-.6,.86],[1.8,-1.65,-.95,.76],[1.94,-1.5,-1.15,.5]],(e,t)=>e===0&&t===`front`?ff:t===`back`?df:Q.canvas,{nose:.4,arc:t?1:3}),t)return Rf(e,i,[3,4.45],.6);e.box(pf,-2.5,-1.75,.5,1.05,-.15,.15),Pf(t=>{e.house([[.9,-3.7,-1.15,.15],[1.26,-3.55,-1.2,.1]],()=>$,{nose:.1,arc:1,z:t*.9}),e.box(pf,-3.15,-1.25,.9,1,...[.48,.74].map(e=>e*t).sort((e,t)=>e-t)),e.box($,-3.5,-3.38,.9,1.4,t*.6-.07,t*.6+.07),Vf(e,-3.56,1.4,t*.6,.34)}),Uf(e,Q.canvas,-3.9,-2.05,2.25,1.02,1.1),e.box(ff,.95,1.3,1.45,1.51,-.24,.24),e.box(ff,3.3,3.65,1,1.14,-.22,.22),e.box(pf,-4.85,-4.35,.2,.27,-.95,.95),e.box(df,4.25,4.68,1.17,1.25,-.05,.05),Rf(e,i,[3.1,3.8,4.42],.6),Lf(e,i,[-4.3,-3,-1.7,-.4,.9,2.1,3.1],.6),n||zf(e,i,[-1.9,.9])},cat(e,t){let n=!t,r=e=>e<.055?.34:e<.12?.72:1.2+.12*e;Pf(i=>{let a=If(e,{B:.6,z:i*2.1,sheer:r,rake:.12,deck:[.84,2.6,.75],water:[.66,1.7,1],n:[8,5,3][t],top:e=>e<.12?pf:lf,back:$,cuts:n?[.052,.058,.117,.123,.3,.6]:t===1?[.117,.123]:[],lines:[[[-.25,_f],[.05,Q.canvas],[.12,Q.hull],[.6,e=>e>.3&&e<.6?ff:Q.hull],[.74,Q.hull],[.88,uf],[1]],[[-.2,_f],[.1,Q.hull],[1]],[[-.15,Q.hull],[1]]][t]});n&&(Rf(e,a,[2.9,3.7,4.4],.58,.85),Lf(e,a,[-3.2,-1.9,-.6,.7,1.8,2.9],.58,.9,[i]),zf(e,(e,t)=>a(e,t,i),[-1.5]))}),e.box($,-3.5,1.75,.62,1,-1.65,1.65);let i=t===2?1:3;if(e.house([[.98,-1.7,1.85,1.98],[1.4,-1.7,1.75,1.95],[1.98,-1.7,1.35,1.84],[2.14,-1.7,1.25,1.8]],(e,t,r)=>e===1&&!(t===`side`&&n&&r%2==0)?ff:$,{stops:n?[0,.05,.48,.53,1]:[0,1],nose:.8,arc:i}),e.house([[2.13,-3.6,1.5,1.95],[2.25,-3.65,1.45,1.98],[2.33,-3.4,1.15,1.7]].slice(0,t===2?2:3),()=>$,{nose:.7,arc:i}),Hf(e,t,{x:.25,foot:2.3,top:13.3,aft:-3.3,boom:3.25,bow:[3.85,1.2,0],stern:[-.8,1.2,2.5],shroud:[-.35,1.2,2.5]}),t!==2&&(e.box(Sf,1.75,3.85,.96,1,-1.6,1.6),e.tube(hf,[[3.88,1.08,-2.1],[3.88,1.08,2.1]],.08,t?3:6),!t)){e.box($,1.7,3.9,.9,1.06,-.13,.13),e.box(pf,-3.48,-1.72,.98,1.02,-1.6,1.6),Pf(t=>e.tube($,[[-3.4,1,t*1.62],[-3.4,2.15,t*1.75]],.05,4)),e.box($,-3.45,-3,1,1.28,-1.15,1.15),e.box(Q.canvas,-3.47,-2.98,1.28,1.38,-1.1,1.1),e.box(Q.canvas,-3.47,-3.35,1.38,1.7,-1.1,1.1),e.box(pf,-2.65,-2.1,1.35,1.4,-.8,.8),e.box($,-2.45,-2.3,1,1.35,-.1,.1);for(let t of[-.95,.95])e.box(ff,-3.1,-1.9,2.32,2.37,t-.6,t+.6);e.box($,-.85,-.65,2.3,2.72,-1.5,-.7),Vf(e,-.92,2.68,-1.1,.22),e.box(Q.canvas,-1.6,-1.25,2.3,2.6,-1.5,-.7),Uf(e,Q.canvas,-1.75,-.45,2.98,.55,2.3,-1.1)}},cruiser(e,t){let n=!t,r=e=>e>.4&&e<.64&&(e<.5||e>.515||!n)?ff:Q.hull,i=[4,2,1][t],a=If(e,{B:1.66,sheer:e=>1.22+.4*e**1.8,rake:1.2,stern:.12,deck:[.92,2.3,.72],water:[.8,1.7,1.05],n:[13,6,3][t],lines:[[[-.25,_f],[.05,Q.canvas],[.11,Q.hull],[.44,r],[.61,Q.hull],[.84,uf],[.88,Q.hull],[1]],[[-.2,_f],[.1,Q.hull],[.44,r],[.61,Q.hull],[1]],[[-.15,Q.hull],[1]]][t],...t<2&&{well:[.035,.285,1.28,.78],cuts:n?[.4,.5,.515,.64]:[.4,.64]},...n&&{lip:.13,rim:$}});if(e.house([[1.05,-1.95,2.6,1.3],[1.52,-1.95,2.25,1.27],[2.1,-1.95,1.15,1.14],[2.28,-1.95,.9,1.1]].slice(0,t===2?3:4),(e,t,r)=>e===1&&!(t===`side`&&n&&r%2==0)?ff:$,{stops:n?[0,.04,.5,.54,1]:[0,1],nose:1.4,arc:i}),e.house([[2.24,-3.75,1.2,1.28],[2.36,-3.8,1.12,1.34],[2.42,-3.7,.9,1.26]].slice(0,t?2:3),()=>$,{nose:1,arc:i}),e.house([[2.36,-.75,.8,1.14],[2.84,-.8,.35,1.02]],()=>$,{nose:.8,arc:i}),Pf(t=>e.loft([[2.4,-3.1,-2.45,1.2],[3.56,-2.35,-2,.98]].map(([e,n,r,i])=>[[n,e,t*i],[r,e,t*i],[r,e,t*(i-.09)],[n,e,t*(i-.09)]]),()=>$)),t===2)return e.house([[3.55,-2.6,-.1,1],[3.68,-2.6,-.1,1]],()=>Q.canvas,{arc:i});if(e.house([[3.55,-2.75,-.05,1.02],[3.65,-2.78,-.02,1.05],[3.7,-2.5,-.3,.8]],()=>Q.canvas,{nose:.4,arc:n?3:1}),t)return Rf(e,a,[1,4.4],.5);e.house([[2.82,-.6,.33,.94],[3.1,-.5,.02,.82]],(e,t)=>t===`side`||t===`front`?ff:df,{nose:.6,arc:i}),Pf(t=>{e.tube(hf,[[-.1,2.8,+t],[-.35,3.56,t*.95]],.03),e.box($,-3.1,-.7,2.4,2.72,t*1.17-.05,t*1.17+.05),e.tube($,[[-3.55,1.1,t*1.4],[-3.45,2.26,t*1.15]],.05,4),e.tube(df,[[-2.2,3.68,t*.7],[-2.5,4.75,t*.7]],.014)}),e.tube(hf,[[-3.1,2.75,-1.2],[-3.65,2.75,-1.15],[-3.65,2.75,1.15],[-3.1,2.75,1.2]],.025);for(let t of[-1.1,0,1.1])e.tube(hf,[[-3.65,2.4,t],[-3.65,2.75,t]],.022);e.box(Q.canvas,-1.95,-1.5,2.42,2.78,-.75,.75),e.box(Q.canvas,-2.05,-1.93,2.42,3.05,-.75,.75),Vf(e,-.88,2.86,-.45,.2),e.house([[3.68,-2.35,-1.95,.26],[3.86,-2.33,-1.97,.25],[3.95,-2.25,-2.05,.15]],()=>$,{nose:.2}),e.box(Q.canvas,-4.15,-3.75,.78,1.18,-1,1),e.box(pf,-5.05,-4.4,.24,.33,-1.4,1.4),e.house([[1.25,2.3,3.4,.78],[1.5,2.35,3.3,.7]],()=>xf,{nose:.6}),e.box(ff,3.5,3.8,1.35,1.49,-.2,.2),e.box(df,4.15,4.62,1.57,1.63,-.04,.04),Rf(e,a,[.5,1.5,2.5,3.5,4.4],.5,.94),zf(e,a,[-2.6,.1])},yacht(e,t){let n=!t,r=[4,2,1][t],i=(t,n,i,a)=>e.house([[t,n,i,a],[t+.1,n-.04,i+.04,a+.04]],()=>$,{nose:1,arc:r}),a=If(e,{B:1.5,sheer:e=>1.3+.42*e**2,rake:1,stern:.5,back:$,deck:[.88,2.4,.74],water:[.8,1.7,1.05],n:[13,6,4][t],top:t===2?$:pf,...n&&{lip:.12,rim:$,cuts:[.3,.38,.395,.475,.49,.57,.585,.665]},lines:[[[-.1,_f],[.04,Q.canvas],[.07,$],[.44,e=>n&&(e>.3&&e<.38||e>.395&&e<.475||e>.49&&e<.57||e>.585&&e<.665)?ff:$],[.58,$],[.82,uf],[.85,$],[1]],[[-.1,_f],[.06,$],[1]],[[-.1,$],[1]]][t]});if(Wf(e,t,1.2,2.3,-3,2.6,1.28,6),i(2.28,-4,2.1,1.36),Wf(e,t,2.36,3.3,-2.2,1.55,1.1,4),i(3.28,-3.2,1.15,1.2),e.house([[3.36,-1.5,-.5,.5],[3.72,-1.4,-.75,.42],[4.1,-1.35,-1,.2]],()=>$,{nose:.4,arc:r}),t!==2){if(e.box($,-1.28,-1.08,3.84,3.9,-.75,.75),e.tube(hf,[[-1.18,4.1,0],[-1.2,4.7,0]],.02),t)return Rf(e,a,[1.4,4.45],.3);Pf(t=>{e.house([[3.9,-1.33,-1.05,.12],[4.06,-1.3,-1.08,.09]],()=>$,{nose:.1,z:t*.6});for(let[n,r,i]of[[1.3,-3.9,1.2],[2.38,-3.05,1.05]])e.tube($,[[r,n,t*i],[r,n+.98,t*i]],.035,4)});for(let[t,n,r,i]of[[2.38,-3.95,-2.1,1.3],[3.38,-3.15,-.2,1.14]]){for(let a of[.17,.34])e.tube(hf,[[r,t+a,-i],[n,t+a,-i],[n,t+a,i],[r,t+a,i]],.012);for(let a of[n,Nf(n,r,.33),Nf(n,r,.67),r])Pf(n=>e.tube(hf,[[a,t,n*i],[a,t+.34,n*i]],.012))}for(let[t,n]of[[-3.6,1.3],[-2.8,2.38],[-2.6,3.38]])e.box(Q.canvas,t,t+.25,n,n+.14,-.75,.75);e.box(pf,-4.72,-4.2,.12,.17,-1.15,1.15),e.box(df,3.1,3.5,1.5,1.6,-.3,.3),Rf(e,a,[1.4,2.2,3,3.8,4.45],.3,.96)}},tender(e,t){let n=[[-4.5,.5,1.22],[-4.1,.5,1.26],[-2,.5,1.3],[.3,.52,1.3],[1.7,.58,1.18],[2.9,.68,.86],[3.7,.78,.46]].filter((e,n)=>n%[1,3,3][t]===0||t===1&&n===4),r=[...n.map(([e,t,n])=>[e,t,-n]),[4,.84,0],...n.slice().reverse()],i=(e,t,n)=>r.slice(n,r.length-n).map(([n,r,i],a,o)=>{let s=o[Math.max(0,a-1)],c=o[Math.min(o.length-1,a+1)],l=Math.hypot(c[0]-s[0],c[2]-s[2]);return[n+(c[2]-s[2])/l*e,r+t,i-(c[0]-s[0])/l*e]}),a=i(0,0,0);e.tube(Q.hull,a,a.map((e,n)=>!t&&(n===0||n===a.length-1)?.14:.4),[8,5,3][t]),If(e,{B:1.1,x0:-4.2,x1:3.7,sheer:()=>.42,rake:1.3,deck:[.95,2.2,.8],water:[.8,1.7,1],lines:[[-.25,_f],[.3,$],[1]],top:uf,n:[6,4,3][t],back:$}),Bf(e,-4.5,.9,t),t!==2&&(e.box($,-4.32,-4.1,.3,.95,-.9,.9),e.house([[.4,-.35,.8,.44],[1.25,-.25,.55,.4],[1.4,-.2,.35,.34]],()=>$,{nose:.4,arc:t?1:3}),e.box(Q.canvas,-1.5,-.85,.4,1,-.5,.5),t||(e.tube(df,i(.39,0,1),.05),e.tube(vf,i(.05,.4,1),.02),e.loft([[1.34,.5,.2],[1.85,.25,0]].map(([e,t,n],r)=>[[n,e,-.34],[t,e,-.2],[t,e,.2],[n,e,.34],[n-.03,e,.33],[t-.04,e,.18],[t-.04,e,-.18],[n-.03,e,-.33]]),()=>ff),Vf(e,-.36,1.25,0,.2),e.box(Q.canvas,-1.62,-1.5,.9,1.45,-.46,.46),e.house([[.4,1.6,2.9,.62],[.75,1.65,2.8,.55]],()=>Q.canvas,{nose:.7}),e.box(Cf,-3.3,-2.7,.42,.75,-.3,.3),e.tube(hf,[[-3.9,.9,-.85],[-4,2.1,-.75],[-4,2.1,.75],[-3.9,.9,.85]],.035,4)))},fishing(e,t){let n=If(e,{B:1.16,sheer:e=>.72+.85*e**2.6+.08*(1-e)**2,rake:1.5,deck:[.8,2.2,.9],water:[.62,1.6,1.1],n:[12,5,3][t],back:Q.bright,wall:yf,floor:bf,top:e=>t===2?bf:e>.84?Q.bright:mf,...t<2&&{well:[.03,.84,9,.22,.74]},lines:[[[-.25,_f],[.02,gf],[.16,$],[.25,Q.bright],[.74,Q.canvas],[.87,Q.bright],[1]],[[-.2,gf],[.18,Q.bright],[.74,Q.canvas],[.87,Q.bright],[1]],[[-.15,Q.bright],[1]]][t]});if(Bf(e,-4.6,.78,t),t!==2){for(let r of t?[-2,1]:[-2.7,-.5,1.6]){let[,i,a]=n(r,-.2,t?.84:.88);e.box(mf,r-.17,r+.17,i,i+.07,-a,a)}if(!t){e.box($,-2,-1.15,.24,.66,-.42,.42),e.box(Q.canvas,-2.04,-1.11,.66,.73,-.45,.45),e.house([[.22,.05,1.25,.5],[.42,.15,1.15,.42],[.55,.4,.9,.2]],()=>wf,{nose:.5});for(let[t,n]of[[-3.3,.4],[-3.1,-.4],[2.3,.1],[2.55,-.25]])e.tube(Cf,[.24,.32,.54,.62].map(e=>[t,e,n]),[.06,.18,.18,.06],6);e.tube(mf,[[-3.05,.3,0],[-3.35,2.62,0]],.025),e.box(Cf,-3.88,-3.33,2.2,2.55,-.01,.01),Pf(t=>e.tube(mf,[[-2.6,.86,t*.72],[1.9,1.02,t*.7]],.035)),e.tube(xf,[n(3.2,.03,0),n(3.9,.12,0),n(4.45,.02,0)],.03)}}},ferry(e,t){let n=t?1:3,r=If(e,{B:1.5,sheer:e=>1.02+.3*e**2,rake:1.2,deck:[.9,2.3,.75],water:[.8,1.7,1],n:[12,7][t],back:$,...!t&&{lip:.08,rim:$},lines:[[[-.25,_f],[.08,$],[.5,Q.canvas],[.68,$],[.9,uf],[.95,$],[1]],[[-.2,_f],[.1,$],[.5,Q.canvas],[.68,$],[1]]][t]});if(Wf(e,t,.95,1.92,-3.9,2.8,1.22,7),e.house([[1.9,-4.1,2.5,1.36],[1.98,-4.1,2.5,1.36]],()=>$,{nose:.9,arc:n}),Wf(e,t,1.97,2.84,-1.6,1.9,1.08,3),e.house([[2.83,-1.75,1.5,1.12],[2.9,-1.75,1.45,1.12]],()=>$,{nose:.7,arc:n}),e.house([[2.72,-3.9,-1.65,1.1],[2.8,-3.8,-1.65,.95]],()=>Q.canvas,{nose:.1,arc:1}),e.house([[2.9,-.8,-.3,.3],[3.5,-1,-.6,.22]],()=>$,{nose:.2,arc:n}),!t){Pf(t=>{for(let n of[-3.85,-2.7])e.tube($,[[n,1.97,t*1.2],[n,2.74,t*1.05]],.03);for(let n of[2.15,2.32])e.tube(hf,[[-4,n,t*1.3],[-1.6,n,t*1.3]],.018)});for(let t=-3.6;t<-1.8;t+=.45)e.box(Q.canvas,t,t+.16,1.98,2.22,-.95,.95);e.tube(hf,[[-.75,3.4,0],[-.8,3.75,0]],.025),e.box($,-.72,-.55,3.5,3.56,-.4,.4),Rf(e,r,[2.6,3.6,4.4],.4),Lf(e,r,[-4.4,-4],.4)}},ski(e,t){If(e,{B:1.28,sheer:e=>.72+.25*e,rake:1,deck:[.85,2,.7],water:[.8,1.7,.9],lines:[[-.3,vf],[.5,Q.ski],[1]],top:vf,back:vf,n:t?3:7}),e.house([[.7,-3.6,.9,.5],[1.35,-3.3,.8,.36],[1.5,-3,.6,.24]],()=>vf,{nose:.3,arc:1}),e.house([[.75,-.1,3.7,.85],[1.35,.3,3,.62],[1.95,.7,1.7,.34]],e=>e?Q.ski:$,{nose:1.6,arc:t?1:3}),e.tube(vf,[[.75,2.05,-.85],[1,1.95,0],[.75,2.05,.85]],.09)}};function Kf(e,t=0,n=!1){let r=Ff();return Gf[e](r,t,n),r.geometry()}var qf=130,Jf=220,Yf=960;function Xf(e,t){let n=t/9,r=n**(2/3);return{k:n,h:e===`sail`||e===`cat`?n:r,w:r}}var Zf=`${Us}
  uniform float clock; attribute float sway;
  vec3 afloat(vec3 p) {
    vec3 at = instanceMatrix[3].xyz, size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    if (sway < .001 || distance(at, cameraPosition) > 900.) return p;
    vec2 along = instanceMatrix[0].xz / size.x, across = instanceMatrix[2].xz / size.z; float half_ = 4. * size.x, k = sway * min(1., 6. / half_);
    float bow = waveHeight(at.xz + along * half_, clock), stern = waveHeight(at.xz - along * half_, clock);
    float left = waveHeight(at.xz + across * 2., clock), right = waveHeight(at.xz - across * 2., clock);
    float pitch = clamp((bow - stern) / (2. * half_), -.3, .3) * k, roll = clamp((left - right) / 4., -.3, .3) * sway * .7;
    p *= size;
    return vec3(p.x - p.y * pitch, p.y + p.x * pitch + p.z * roll + (bow + stern) * .5 * sway, p.z - p.y * roll) / size;
  }`,Qf=Object.entries(sf).map(([e,t])=>`const vec3 ${e.toUpperCase()}[${t.length}] = vec3[](${t.map(e=>`vec3(${new a(e).toArray().map(e=>e.toFixed(4))})`)});`).join(`
`);function $f(e,t,n,r,i={value:new be(0,0,0,0)}){return e(new pe({side:r?0:2,vertexColors:!0,uniforms:{clock:n,gale:Bs,sunDir:t.sunDir,night:t.night,taken:i},vertexShader:`${r?Zf:`uniform float clock;`} uniform vec4 taken; attribute vec2 skin; varying vec3 own, way, world; varying vec2 look;
      ${Qf}
      void main() {
        if (distance(instanceMatrix[3].xyz, taken.xyz) < taken.w) { gl_Position = vec4(0.); return; }
        vec3 p = position;
        float phase = clock * 1.35 + dot(instanceMatrix[3].xz, vec2(.21,.09));
        p.y += .046*sin(phase) + .032*p.z*cos(phase);
        mat3 m = mat3(instanceMatrix);
        way = m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])));
        // A marker colour in a shape (MARK in hulls.js) stands for this boat's own: picked by its berth, or under way by its size.
        vec2 who = ${r?`instanceMatrix[3].xz`:`vec2(length(instanceMatrix[0].xyz) * 91.7, 7.)`};
        float h = fract(sin(dot(who, vec2(12.9898, 78.233))) * 437.585), j = fract(h * 61.7);
        own = color;
        if (color.r > .99 && color.g < .01) own = color.b > .99 ? HULL[int(h * ${sf.hull.length}.)] : color.b < .01 ? SKI[int(h * ${sf.ski.length}.)] : own;
        else if (color.g > .99 && color.r < .01) own = color.b > .99 ? BRIGHT[int(h * ${sf.bright.length}.)] : color.b < .01 ? CANVAS[int(j * ${sf.canvas.length}.)] : own;
        own *= mix(.62, 1., smoothstep(.0, .3, position.y));  // wet and in the shade of its own hull at the waterline
        ${r?`p = afloat(p);`:``}
        vec4 at = instanceMatrix * vec4(p, 1.);
        world = (modelMatrix * at).xyz; look = skin;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
      }`,fragmentShader:`uniform vec3 sunDir; uniform float night; varying vec3 own, way, world; varying vec2 look;
      void main() {
        vec3 n = normalize(way), to = world - cameraPosition; float far = length(to); to /= far;
        ${r?``:`if (!gl_FrontFacing) n = -n;`}
        float sun = dot(n, sunDir);
        vec3 paint = own * ((vec3(.4,.47,.58) + .2 * n.y) * look.y + vec3(.86,.68,.47) * max(sun, -.25 * sun) * mix(.35, 1., smoothstep(.35, .85, look.y)));
        if (look.x > .01) {
          vec3 back = reflect(to, n);
          vec3 sky = mix(vec3(.7,.8,.88), back.y > 0. ? vec3(.16,.33,.62) : vec3(.03,.13,.17), smoothstep(0., back.y > 0. ? .7 : .15, abs(back.y)));
          float edge = 1. + min(dot(to, n), 0.); edge *= edge;
          paint = mix(paint, sky * (1. - .8 * night), look.x * look.y * (.1 + .75 * edge * edge)) + .9 * look.x * (1. - night) * pow(max(dot(back, sunDir), 0.), 90.);
        }
        paint = mix(paint, vec3(.36,.38,.42), .8 * smoothstep(450., 3000., far)) * (1. - .5 * night);
        gl_FragColor = vec4(paint,${r?`1.`:`.92`});  // .92: it moves by itself (STIRS in wildlife.js)
        #include <colorspace_fragment>
      }`}))}function ep(e,t,n){let r=e(new T(2,2));return r.rotateX(-Math.PI/2),[r,e(new pe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{clock:t,gale:Bs,grain:{value:n}},vertexShader:`${Zf} attribute float beam; varying vec2 q; varying float dim; varying vec2 world;
      void main(){ q = position.xz * vec2(1.22, 2.1);
        vec4 w = instanceMatrix * vec4(position.x * 5.7, 0., position.z * 3.1 * beam, 1.);
        world = w.xz; w.y += waveHeight(w.xz, clock) * sway + .06; vec4 mv = viewMatrix * w; dim = 1. - smoothstep(170., 400., -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D grain; uniform float clock; varying vec2 q; varying float dim; varying vec2 world;
      void main(){
        float n = texture2D(grain, world * .07 + clock * .02).r - .5, m = texture2D(grain, world * .19 - clock * .03).r - .5;
        // The outline of the hull at the water: straight sides, a pointed bow.
        float t = clamp(q.x, -1., 1.), beam = t < 0. ? .93 + .07 * t : pow(max(0., 1. - pow(t, 2.3)), .8), r = max(abs(q.y) / max(beam, .02), abs(q.x)) + 1.4 * smoothstep(.88, 1.15, q.x);
        float shade = (1. - smoothstep(.85, 1.75, r + n * .9 + m * .5)) * .62 * smoothstep(-1.22, -1., q.x), foam = (1. - smoothstep(.03, .13, abs(r - 1.05 + n * .16))) * smoothstep(-.05, .3, m + n) * .5;
        gl_FragColor = vec4(mix(vec3(.015, .07, .085), vec3(.8, .9, .92), foam / (foam + shade + .001)), max(shade, foam) * dim);
      }`}))]}function tp(e,t,n){let r=e(new U);r.setAttribute(`position`,new z(t,3)),r.setAttribute(`watts`,new z(n,1));let i=e(new pe({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float watts; varying vec3 tint;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position,1.);
        float d = max(-mv.z,1.);
        float size = abs(watts)*projectionMatrix[1][1]*980./d;
        gl_PointSize = clamp(size,1.45,32.);
        tint = (watts<0. ? vec3(1.,.63,.26) : vec3(.9,.97,1.)) * min(1.,size*.44) * (1.-smoothstep(1550.,3000.,d));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec3 tint;
      void main(){
        float r = length(gl_PointCoord-.5);
        gl_FragColor = vec4(tint,exp(-r*r*39.)+.16*(1.-smoothstep(.08,.5,r)));
      }`})),a=new C(r,i);return a.renderOrder=903,a.visible=a.frustumCulled=!1,a}var np=e=>(e<0?[1,.63,.26]:[.9,.97,1]).map(t=>t*Math.min(1,Math.abs(e)));function rp(e,t,n){let r=[],i=[],a=[],o=[],s=()=>{o.push(...r.slice(-3)),a.push(...np(i.at(-1)))};for(let{x:e,z:n,a,k:o,h:c,w:l,kind:u}of t){let t=(t,u,d,f)=>{r.push(e+o*t*Math.cos(a)-l*d*Math.sin(a),c*u,n+o*t*Math.sin(a)+l*d*Math.cos(a)),i.push(f),s()};for(let[e,n,r,i]of Ef[u])for(let a of r?[-r,r]:[0])t(e,n,a,i)}let[[c,l,u,d],[f,p,m,h]]=ia.piers;for(let[e,t,n,a,o,g,_]of[[l,u,c,d,.57,-31,1],[f,p,m,h,.52,31,.885]]){let c=(e[0]+t[0])/2,l=(e[1]+t[1])/2,u=(n[0]+a[0])/2-c,d=(n[1]+a[1])/2-l,f=Math.hypot(u,d),p=0;for(let e of[-1,1])Ts((t,n,a,m)=>{let h=Math.sin(t*14.1+m*77+e)*733.3;if(h-Math.floor(h)<.31)return;let v=o+t*_/f,y=(g+e*a*_)/f;r.push(c+u*v-d*y,n,l+d*v+u*y),i.push(-1.45),p++%6==0&&s()})}return tp(e,r,i).add(af(e,n,o,a))}function ip([e,t,n,r,i]){if(r===3)return{x:e,z:t,a:n,kind:`ski`,...Xf(`ski`,r)};let a=n=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)},o=a(1),s=(e,t)=>e+(t-e)*a(2),[c,l]=r>=46?[`yacht`,1]:r===14?[`cat`,s(.9,1)]:r>=20?o<.55?[`cruiser`,s(.84,.96)]:o<.8?[`sail`,s(.8,.95)]:[`cat`,s(.72,.82)]:r===13?o<(i?.75:.55)?[`sail`,s(.86,1)]:o<.7&&!i?[`cat`,s(.84,.92)]:[`cruiser`,s(.82,.98)]:o<.28?[`tender`,s(.46,.58)]:o<.54?[`fishing`,s(.68,.86)]:o<.77?[`sail`,s(.82,.98)]:[`cruiser`,s(.78,.96)];if(!i){let i=r*(1-l)/2;e-=Math.cos(n)*i,t-=Math.sin(n)*i,n+=(a(3)<.3?Math.PI:0)+(a(4)-.5)*.07}return{x:e,z:t,a:n,kind:c,...Xf(c,r*l)}}function ap([e,t],[n,r]){let i=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]));if(i(e,t,n)*i(e,t,r)<0&&i(n,r,e)*i(n,r,t)<0)return 0;let a=(e,t,n)=>{let r=n[0]-t[0],i=n[1]-t[1],a=Math.max(0,Math.min(1,((e[0]-t[0])*r+(e[1]-t[1])*i)/(r*r+i*i||1)));return Math.hypot(e[0]-t[0]-r*a,e[1]-t[1]-i*a)};return Math.min(a(e,n,r),a(t,n,r),a(n,e,t),a(r,e,t))}function op({x:e,z:t,a:n,k:r,w:i,kind:a}){return[.6*Tf[a]*i-5.2*r,4.7*r-.6*Tf[a]*i].map(r=>[e+Math.cos(n)*r,t+Math.sin(n)*r])}function sp(e){let t=[],n=new Map;for(let r of e.map(ip)){let e=Tf[r.kind]*r.w,i=Math.floor(r.x/48),a=Math.floor(r.z/48),o=op(r);if([-1,0,1].some(t=>[-1,0,1].some(r=>n.get(i+t+`,`+(a+r))?.some(t=>ap(o,t.keel)<(e+t.half)*.98))))continue;let s=i+`,`+a;n.has(s)||n.set(s,[]),n.get(s).push({keel:o,half:e}),t.push(r)}return t}function cp(e,t,n,r,i,a){let o=new me,s=new Map,c=new Map,l=new B,u={value:new be(0,0,0,0)},d=$f(e,n,r,!0,u),f=$f(e,n,r,!0),[p,m]=ep(e,r,a),h=fa(()=>0),g=sp(t.filter(([e,t,,n])=>h(e,t,n/2+1)===null));for(let e of g){l.position.set(e.x,0,e.z),l.rotation.y=-e.a,l.scale.set(e.k,e.h,e.w),l.updateMatrix(),e.matrix=l.matrix.clone(),e.sway=i(e.x,e.z);let t=Math.floor(e.x/Yf)+`,`+Math.floor(e.z/Yf);s.has(t)||s.set(t,[]),s.get(t).push(e)}let _=(t,n)=>{let r=e(new U);r.index=t.index;for(let e in t.attributes)r.setAttribute(e,t.attributes[e]);for(let e in n)r.setAttribute(e,new Ge(new Float32Array(n[e]),1));return r},v=e=>{e.updateMatrixWorld(!0),e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1,o.add(e)},y=(t,n,r)=>{let i=e(new K(t,n,r.length));return r.forEach((e,t)=>i.setMatrixAt(t,e.matrix)),i},b=[],x=[],S=new Map;for(let t of s.values()){for(let n of new Set(t.map(e=>e.kind))){c.has(n)||c.set(n,[1,2].map(t=>e(Kf(n,t))));let r=t.filter(e=>e.kind===n),i={sway:r.map(e=>e.sway)},a=c.get(n).map(e=>_(e,i)),o=y(a[0],n===`ski`?f:d,r);o.computeBoundingSphere(),o.name=n,o.userData.forms=a,b.push(o),v(o)}let n=y(_(p,{sway:t.map(e=>e.sway),beam:t.map(e=>Tf[e.kind]/1.45)}),m,t),r=t.reduce((e,t)=>e.add(new et(t.x,0,t.z)),new et).divideScalar(t.length);n.boundingSphere=new We(r,Math.max(...t.map(e=>r.distanceTo(new et(e.x,0,e.z))+6*e.k))),n.name=`under`,n.renderOrder=-.5,x.push(n),v(n)}let C=t=>{let n=e(new K(_(e(Kf(t,0)),{sway:Array(40).fill(0)}),f,40));return n.name=`near `+t,n.count=0,n.frustumCulled=!1,S.set(t,n),v(n),n},w=new et(1/0,0,0),T=[];function E(e){w.copy(e),T.length=0;let t;if(e.y<260)for(let n of g)n.kind===`ski`||Math.abs(n.x-e.x)>=260||Math.abs(n.z-e.z)>=260||(n.away=Math.hypot(n.x-e.x,e.y,n.z-e.z),n.away<qf?T.push(n):n.away<260&&!S.has(n.kind)&&(t=n.kind));T.sort((e,t)=>e.away-t.away),u.value.set(e.x,e.y,e.z,T.length>40?(T[39].away+T[40].away)/2:qf),t&&C(t);for(let e of S.values())e.count=0;for(let e of T.slice(0,40)){let t=S.get(e.kind)??C(e.kind);t.geometry.attributes.sway.array[t.count]=e.sway,t.setMatrixAt(t.count++,e.matrix)}for(let e of S.values())e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=e.geometry.attributes.sway.needsUpdate=!0)}let D;return o.userData.update=t=>{n.harbour?.value&&!D&&(D=rp(e,g,n.glitter),o.add(D)),D&&(D.visible=n.harbour?.value),w.distanceToSquared(t.position)>36&&E(t.position);let r=({boundingSphere:e})=>t.position.distanceTo(e.center)-e.radius;for(let e of b){let t=r(e);e.visible=t<(e.name===`ski`?430:2600),e.geometry=e.userData.forms[+(t>Jf)]}for(let e of x)e.visible=r(e)<400},o}var lp=[[-1850,500,310,210,11],[0,1180,550,245,23],[1980,-4440,450,320,25],[4500,-7350,430,280,17],[6100,2880,260,330,24],[10900,-5390,320,300,12],[5200,3600,380,380,26],[-200,-1200,380,380,9],[400,600,380,380,12],[1e3,-4300,380,380,20],[2300,-5700,380,380,14],[6400,-9800,380,380,22],[10500,-4e3,380,380,11],[9700,-6500,380,380,9],[11500,-8100,380,380,19],[10700,-2400,380,380,13],[9200,2e3,380,380,16],[7100,4400,380,380,28],[-4700,-1800,380,380,24],[2500,2300,380,380,12],[4300,3200,380,380,10],[-1960,130,60,50,14],[-1740,90,95,60,9]],up=[[500,-600,1500,64],[500,1500,650,18],[5700,2900,800,24],[1500,-3700,900,34],[4500,-6500,700,18],[2900,-5e3,500,10],[9850,-6850,420,18],[1e4,-4600,650,14],[6800,-9e3,450,10],[10100,-1900,450,8],[13e3,-8300,500,8]],dp=[[-1290,236],[6110,1870],[5440,-6790],[9930,-4570],[120,580],[-3e3,-900]];function fp(e){let t=11,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[];for(let[t,i,a,o]of up){let s=o+Math.ceil(o*.22);for(let c=0;c<o*14&&s;c++){let o=n()*6.2832,c=Math.sqrt(n())*a,l=t+Math.cos(o)*c,u=i+Math.sin(o)*c,d=e(l,u),f=n();if(d<60||d>520||r.some(e=>Math.hypot(e[0]-l,e[1]-u)<48))continue;let p=f<.44?13:f<.65?14:f<.77?9:f<.97||d<160?20:46;r.push([l,u,-.22+(n()-.5)*.3,p,!0]),s--}}for(let[t,n]of dp){let i=(t,n)=>{let r=e(t+14,n)-e(t-14,n),i=e(t,n+14)-e(t,n-14),a=Math.hypot(r,i)||1;return[r/a,i/a]},a=t,o=n;for(let t=0;t<40;t++){let[t,n]=i(a,o),r=Math.max(-25,Math.min(25,42-e(a,o)));a+=t*r,o+=n*r}let[s,c]=i(a,o);for(let n=0;n<10;n++){if(Math.sin(n*12.3+t)>.62)continue;let i=e=>{let r=Math.sin(n*78.2+t*.37+e*19.1)*43758.5;return r-Math.floor(r)-.5},l=(n%5-2)*8.6+(n<5?0:4)+2.4*i(1),u=(n<5?0:9.4)+2.6*i(2),d=a-c*l+s*u,f=o+s*l+c*u;e(d,f)>=24&&!r.some(e=>Math.hypot(e[0]-d,e[1]-f)<(e[3]>3?30:6))&&r.push([d,f,Math.atan2(c,s)+2.4*i(3),3,!0])}}return r}function pp(e,t,n){let r=new me,i=new B,a=$f(e,t,t.clock,!1);function o(t,n){let i=e(new K(e(t),n,lp.length));return i.frustumCulled=!1,r.add(i),i}let s=Object.fromEntries([`ferry`,`sail`,`cruiser`,`fishing`].map(e=>{let t=o(Kf(e,1,!0),a);return t.name=e,t.userData.forms=[null,t.geometry],[e,t]})),c=o(new T(1,1,14,5),e(new pe({uniforms:{clock:t.clock,gale:Bs,grain:{value:n}},transparent:!0,side:2,forceSinglePass:!0,depthWrite:!1,vertexShader:`${Us}
      varying vec2 trail; varying vec2 world;
      uniform float clock;
      void main() {
        trail = vec2(uv.x,2.*uv.y-1.);
        vec3 p = (instanceMatrix * vec4(3.3 - uv.x*44.,0.,trail.y*(1.8+uv.x*15.),1.)).xyz;
        world = p.xz;
        p.y = waveHeight(world,clock) + .04;
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }`,fragmentShader:`uniform sampler2D grain; uniform float clock;
      varying vec2 trail; varying vec2 world;
      void main(){
        float turbulence = texture2D(grain,world*.026 + clock*.025).r;
        float x = trail.x, side = abs(trail.y + .21*(turbulence-.5));
        float wake = 1.-smoothstep(.02,.23,abs(side-.65));
        float wash = (1.-smoothstep(.08,.57,side)) * smoothstep(.12,.2,x);
        float a = max(wake,wash) * (1.-smoothstep(.12,1.,x)) * smoothstep(0.,.18,x);
        gl_FragColor = vec4(.91,1.,.98,a*(.32+.66*turbulence));
      }`}))),l=tp(e,new Float32Array(lp.length*9),lp.flatMap(()=>[1.3,-1,-1])),u=af(e,t.glitter,new Float32Array(lp.length*9),lp.flatMap(()=>[.9,.97,1.01,...np(-1),...np(-1)])),d=u.geometry.attributes.at;return l.add(u),r.add(l),r.userData.update=n=>{let a=t.clock.value;l.visible=!!t.harbour?.value;let o=0,f=l.geometry.attributes.position;for(let e of Object.values(s))e.count=0,e.userData.near=1/0;c.count=0,lp.forEach(([e,t,r,u,d],p)=>{let m=d<=14&&p%3!=1,h=p*1.73+a*(p%2?-.032:.028)*(m?.43:1),g=e+r*Math.cos(h),_=t+u*Math.sin(h),v=Math.hypot(g-n.position.x,_-n.position.z,n.position.y);if(v>3600)return;let y=m?`sail`:d>18?`ferry`:d>12?`cruiser`:`fishing`,b=s[y],x=Math.atan2(u*Math.cos(h),-r*Math.sin(h))+(p%2?Math.PI:0);i.position.set(g,Vs(g,_,a)*.72,_),i.rotation.set(0,-x,0);let{k:S,h:C,w}=Xf(y,d);if(i.scale.set(S,C,w),i.updateMatrix(),b.userData.near=Math.min(b.userData.near,v),b.setMatrixAt(b.count++,i.matrix),m||c.setMatrixAt(c.count++,i.matrix),l.visible){let e=i.matrix.elements,[t,n]=Df[y];f.setXYZ(o++,g+t*e[0],i.position.y+e[5]*n,_+t*e[2]);for(let t of[-1.06,1.06])f.setXYZ(o++,g+t*e[8],i.position.y+e[5]*1.41,_+t*e[10])}});for(let[t,n]of Object.entries(s))n.geometry=n.userData.near>180?n.userData.forms[1]:n.userData.forms[0]??=e(Kf(t,0,!0));l.visible&&(l.geometry.setDrawRange(0,o),u.geometry.instanceCount=o,d.array.set(f.array),d.needsUpdate=f.needsUpdate=!0);for(let e of r.children)e!==l&&(e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0))},r}function mp(){let e=Kf(`cruiser`),{position:t,color:n,skin:r}=e.attributes,i=new a,o={[Q.hull.getHex()]:new a(sf.hull[0]),[Q.canvas.getHex()]:new a(sf.canvas[0])};for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e),n.setXYZ(e,...(o[i.getHex()]??i).clone().multiplyScalar(r.getY(e)));return e.deleteAttribute(`skin`),e.setAttribute(`surf`,new z(Float32Array.from({length:t.count*3},(e,t)=>t%3?0:.6),3)),e}export{Xc as $,vt as $t,Su as A,Ia as At,ol as B,Z as Bt,od as C,Wa as Ct,Nu as D,aa as Dt,rd as E,Ha as Et,dl as F,ra as Ft,tl as G,lt as Gt,il as H,bt as Ht,ul as I,Fi as It,Qc as J,Ct as Jt,el as K,ut as Kt,ll as L,Li as Lt,du as M,ia as Mt,Tu as N,ea as Nt,Ku as O,pa as Ot,kl as P,Qi as Pt,Cc as Q,dt as Qt,cl as R,Ri as Rt,jd as S,Eo as St,td as T,Ga as Tt,rl as U,mt as Ut,al as V,Pi as Vt,nl as W,pt as Wt,xc as X,ot as Xt,Zc as Y,ft as Yt,vc as Z,ct as Zt,Ed as _,gs as _t,ef as a,qs as at,Pd as b,jo as bt,of as c,Bs as ct,Zd as d,Ks as dt,gt as en,_c as et,Xd as f,Ts as ft,zd as g,us as gt,Wd as h,ws as ht,mp as i,Js as it,cu as j,Fa as jt,yu as k,fa as kt,Yd as l,Gs as lt,Kd as m,Fs as mt,pp as n,nc as nt,af as o,Ws as ot,Gd as p,Ps as pt,$c as q,_t as qt,cp as r,hc as rt,rf as s,Us as st,fp as t,sc as tt,$d as u,Vs as ut,kd as v,ss as vt,nd as w,Va as wt,bd as x,Po as xt,Ad as y,Mo as yt,sl as z,X as zt};