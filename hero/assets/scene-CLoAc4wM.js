const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./rain-sound-CmpBUBzv.js","./rolldown-runtime-P3Pd_6ND.js","./main-dmBPxUvS.js","./debug-B3U5f_mE.js","./debug-D1olFxJD.css"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,$n as n,A as r,Ar as i,At as a,B as o,Bn as s,Bt as c,C as l,Cr as u,Ct as d,D as f,Dr as p,Dt as m,E as h,Er as g,Et as _,F as v,Fn as y,Fr as b,Ft as x,G as S,Gt as C,H as w,Hn as T,Ht as E,I as D,In as O,Ir as k,It as A,Jn as j,Jt as M,K as ee,Kt as N,Ln as P,Lt as te,M as ne,Mr as re,Mt as ie,N as F,Nr as I,Nt as ae,O as oe,Or as se,Ot as ce,P as L,Pr as R,Pt as z,Q as le,Qt as B,R as V,Rn as ue,Rt as de,S as H,Sr as fe,St as U,Tr as pe,Tt as me,U as W,Ut as he,V as ge,Vn as _e,Vt as ve,W as ye,Wt as be,X as G,Xn as xe,Xt as K,Y as Se,Yn as Ce,Yt as q,Z as we,Zn as J,Zt as Te,_ as Y,_r as Ee,_t as De,a as X,an as Oe,ar as ke,b as Ae,br as je,bt as Me,cr as Ne,ct as Pe,d as Fe,dt as Ie,en as Le,er as Re,f as ze,fr as Be,g as Ve,gr as He,gt as Ue,h as We,hr as Ge,ht as Ke,in as qe,ir as Je,it as Ye,j as Xe,jr as Ze,jt as Qe,k as $e,kr as et,kt as tt,l as nt,lr as rt,lt as it,m as at,mr as ot,mt as st,nr as ct,nt as lt,p as ut,pt as dt,q as ft,qn as pt,qt as mt,r as ht,rr as gt,s as _t,sr as vt,st as yt,tr as bt,tt as xt,ur as St,ut as Ct,vr as wt,vt as Tt,w as Et,wr as Dt,wt as Ot,x as kt,xr as At,xt as jt,y as Mt,yr as Z,yt as Nt,zn as Pt,zt as Ft}from"./rain-sound-CmpBUBzv.js";import{$ as It,A as Lt,C as Rt,E as zt,F as Bt,I as Vt,J as Ht,L as Ut,N as Wt,O as Gt,Q as Kt,R as qt,S as Jt,X as Yt,Y as Xt,Z as Zt,_t as Qt,a as $t,at as en,b as tn,c as nn,ct as rn,dt as an,f as on,gt as sn,i as cn,it as ln,j as un,k as dn,l as fn,lt as pn,m as mn,mt as hn,n as gn,o as _n,ot as vn,p as yn,pt as bn,r as xn,rt as Sn,s as Cn,tt as wn,u as Tn,ut as En,y as Dn,z as On}from"./boats-ymT6kxs2.js";import{c as kn,d as An,l as jn,n as Mn,o as Nn,r as Pn,s as Fn,u as In}from"./shore-sound-CTYimb-_.js";import{r as Ln,t as Rn}from"./main-dmBPxUvS.js";function zn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Bn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Vn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Q={common:{diffuse:{value:new l(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new m},alphaMap:{value:null},alphaMapTransform:{value:new m},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m}},envmap:{envMap:{value:null},envMapRotation:{value:new m},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new l(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new l(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m},alphaTest:{value:0},uvTransform:{value:new m}},sprite:{diffuse:{value:new l(0xffffff)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m},alphaMap:{value:null},alphaMapTransform:{value:new m},alphaTest:{value:0}}},Hn={basic:{uniforms:I([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Vn.meshbasic_vert,fragmentShader:Vn.meshbasic_frag},lambert:{uniforms:I([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new l(0)},envMapIntensity:{value:1}}]),vertexShader:Vn.meshlambert_vert,fragmentShader:Vn.meshlambert_frag},phong:{uniforms:I([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new l(0)},specular:{value:new l(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vn.meshphong_vert,fragmentShader:Vn.meshphong_frag},standard:{uniforms:I([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new l(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vn.meshphysical_vert,fragmentShader:Vn.meshphysical_frag},toon:{uniforms:I([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new l(0)}}]),vertexShader:Vn.meshtoon_vert,fragmentShader:Vn.meshtoon_frag},matcap:{uniforms:I([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Vn.meshmatcap_vert,fragmentShader:Vn.meshmatcap_frag},points:{uniforms:I([Q.points,Q.fog]),vertexShader:Vn.points_vert,fragmentShader:Vn.points_frag},dashed:{uniforms:I([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vn.linedashed_vert,fragmentShader:Vn.linedashed_frag},depth:{uniforms:I([Q.common,Q.displacementmap]),vertexShader:Vn.depth_vert,fragmentShader:Vn.depth_frag},normal:{uniforms:I([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Vn.meshnormal_vert,fragmentShader:Vn.meshnormal_frag},sprite:{uniforms:I([Q.sprite,Q.fog]),vertexShader:Vn.sprite_vert,fragmentShader:Vn.sprite_frag},background:{uniforms:{uvTransform:{value:new m},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vn.background_vert,fragmentShader:Vn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m}},vertexShader:Vn.backgroundCube_vert,fragmentShader:Vn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vn.cube_vert,fragmentShader:Vn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vn.equirect_vert,fragmentShader:Vn.equirect_frag},distance:{uniforms:I([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vn.distance_vert,fragmentShader:Vn.distance_frag},shadow:{uniforms:I([Q.lights,Q.fog,{color:{value:new l(0)},opacity:{value:1}}]),vertexShader:Vn.shadow_vert,fragmentShader:Vn.shadow_frag}};Hn.physical={uniforms:I([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new m},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m},sheen:{value:0},sheenColor:{value:new l(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m},attenuationDistance:{value:0},attenuationColor:{value:new l(0)},specularColor:{value:new l(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m}}]),vertexShader:Vn.meshphysical_vert,fragmentShader:Vn.meshphysical_frag};var Un={r:0,b:0,g:0},Wn=new ce,Gn=new m;Gn.set(-1,0,0,0,1,0,0,0,1);function Kn(e,t,n,r,i,a){let o=new l(0),s=i===!0?0:1,c,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new tt(new We(1,1,1),new xe({name:`BackgroundCubeMaterial`,uniforms:pe(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Gn),u.material.toneMapped=Et.getTransfer(i.colorSpace)!==j,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tt(new N(2,2),new xe({name:`BackgroundMaterial`,uniforms:pe(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Et.getTransfer(i.colorSpace)!==j,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(Un,Ze(e)),n.buffers.color.setClear(Un.r,Un.g,Un.b,r,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:h,addToRenderList:g,dispose:v}}function qn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Jn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Yn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(b(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&b(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&b(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:S,samples:C}}function Xn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new C,s=new m,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Zn=class extends u{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new oe(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new We(5,5,5),i=new xe({name:`CubemapFromEquirect`,uniforms:pe(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tt(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Tt),new h(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qn=256,$n=3,er=20,tr=256,nr=16,rr=3,ir=new Z,ar=new l,or=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new h(1,10,null),this._boxMesh=new tt(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ir}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ar));let g=new h(n,r,l);return g.position.copy(o),g.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qn,et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Qn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sr(e,!1,!1),n=Math.log2(e)-$n;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sr(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lr(),this._integrationMaterial=ur());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/nr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rr)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dr());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function sr(e,t,n){return new Zn(e,{minFilter:Nt,generateMipmaps:t,type:G,colorSpace:jt,depthBuffer:n})}function cr(e,t,n){return new xe({name:e,uniforms:t,vertexShader:Vn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lr(){return cr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tr}u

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
	`)}function ur(){return cr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nr}},`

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
	`)}function dr(){return cr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${er}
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
	`)}function fr(){return cr(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pr(){return cr(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new or(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new or(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function hr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&k(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ne:vt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function _r(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:se(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function yr(e,t,n){let r=new WeakMap,i=new je;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Xe(h,p,m,u);g.type=ye,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new wt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function br(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var xr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sr(e,t,n,r,i,a){let o=new u(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new Y;d.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let f=new P({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new tt(d,f),m=new he(-1,1,1,-1,0,1),h=null,g=null,_=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new u(t,n,{type:G,depthBuffer:!1,stencilBuffer:!1}),c=new u(t,n,{type:G,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new v(t,n),a===!0&&(l.format=L,l.type=Be)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},Et.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=xr[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,m),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var Cr=new Je,wr=new v(1,1),Tr=new f(1),Er=new Xe,Dr=new r,Or=new oe,kr=[],Ar=[],jr=new Float32Array(16),Mr=new Float32Array(9),Nr=new Float32Array(4);function Pr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=kr[i];if(a===void 0&&(a=new Float32Array(i),kr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Fr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ir(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function $(e,t){let n=Ar[t];n===void 0&&(n=new Int32Array(t),Ar[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Lr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fr(n,t))return;e.uniform2fv(this.addr,t),Ir(n,t)}}function zr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Fr(n,t))return;e.uniform3fv(this.addr,t),Ir(n,t)}}function Br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fr(n,t))return;e.uniform4fv(this.addr,t),Ir(n,t)}}function Vr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ir(n,t)}else{if(Fr(n,r))return;Nr.set(r),e.uniformMatrix2fv(this.addr,!1,Nr),Ir(n,r)}}function Hr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ir(n,t)}else{if(Fr(n,r))return;Mr.set(r),e.uniformMatrix3fv(this.addr,!1,Mr),Ir(n,r)}}function Ur(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ir(n,t)}else{if(Fr(n,r))return;jr.set(r),e.uniformMatrix4fv(this.addr,!1,jr),Ir(n,r)}}function Wr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fr(n,t))return;e.uniform2iv(this.addr,t),Ir(n,t)}}function Kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fr(n,t))return;e.uniform3iv(this.addr,t),Ir(n,t)}}function qr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fr(n,t))return;e.uniform4iv(this.addr,t),Ir(n,t)}}function Jr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fr(n,t))return;e.uniform2uiv(this.addr,t),Ir(n,t)}}function Xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fr(n,t))return;e.uniform3uiv(this.addr,t),Ir(n,t)}}function Zr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fr(n,t))return;e.uniform4uiv(this.addr,t),Ir(n,t)}}function Qr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function $r(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Qr(wr):Cr,n.setTexture2D(t||a,i)}function ei(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Dr,i)}function ti(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Qr(Tr):Or,n.setTextureCube(t||a,i)}function ni(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Er,i)}function ri(e){switch(e){case 5126:return Lr;case 35664:return Rr;case 35665:return zr;case 35666:return Br;case 35674:return Vr;case 35675:return Hr;case 35676:return Ur;case 5124:case 35670:return Wr;case 35667:case 35671:return Gr;case 35668:case 35672:return Kr;case 35669:case 35673:return qr;case 5125:return Jr;case 36294:return Yr;case 36295:return Xr;case 36296:return Zr;case 35678:case 36198:case 36298:case 36306:case 35682:return $r;case 35679:case 36299:case 36307:return ei;case 35680:case 36300:case 36308:case 36293:return ti;case 36289:case 36303:case 36311:case 36292:return ni}}function ii(e,t){e.uniform1fv(this.addr,t)}function ai(e,t){let n=Pr(t,this.size,2);e.uniform2fv(this.addr,n)}function oi(e,t){let n=Pr(t,this.size,3);e.uniform3fv(this.addr,n)}function si(e,t){let n=Pr(t,this.size,4);e.uniform4fv(this.addr,n)}function ci(e,t){let n=Pr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function li(e,t){let n=Pr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ui(e,t){let n=Pr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function di(e,t){e.uniform1iv(this.addr,t)}function fi(e,t){e.uniform2iv(this.addr,t)}function pi(e,t){e.uniform3iv(this.addr,t)}function mi(e,t){e.uniform4iv(this.addr,t)}function hi(e,t){e.uniform1uiv(this.addr,t)}function gi(e,t){e.uniform2uiv(this.addr,t)}function _i(e,t){e.uniform3uiv(this.addr,t)}function vi(e,t){e.uniform4uiv(this.addr,t)}function yi(e,t,n){let r=this.cache,i=t.length,a=$(n,i);Fr(r,a)||(e.uniform1iv(this.addr,a),Ir(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Qr(wr):Cr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bi(e,t,n){let r=this.cache,i=t.length,a=$(n,i);Fr(r,a)||(e.uniform1iv(this.addr,a),Ir(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Dr,a[e])}function xi(e,t,n){let r=this.cache,i=t.length,a=$(n,i);Fr(r,a)||(e.uniform1iv(this.addr,a),Ir(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Qr(Tr):Or;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Si(e,t,n){let r=this.cache,i=t.length,a=$(n,i);Fr(r,a)||(e.uniform1iv(this.addr,a),Ir(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Er,a[e])}function Ci(e){switch(e){case 5126:return ii;case 35664:return ai;case 35665:return oi;case 35666:return si;case 35674:return ci;case 35675:return li;case 35676:return ui;case 5124:case 35670:return di;case 35667:case 35671:return fi;case 35668:case 35672:return pi;case 35669:case 35673:return mi;case 5125:return hi;case 36294:return gi;case 36295:return _i;case 36296:return vi;case 35678:case 36198:case 36298:case 36306:case 35682:return yi;case 35679:case 36299:case 36307:return bi;case 35680:case 36300:case 36308:case 36293:return xi;case 36289:case 36303:case 36311:case 36292:return Si}}var wi=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ri(t.type)}},Ti=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ci(t.type)}},Ei=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Di=/(\w+)(\])?(\[|\.)?/g;function Oi(e,t){e.seq.push(t),e.map[t.id]=t}function ki(e,t,n){let r=e.name,i=r.length;for(Di.lastIndex=0;;){let a=Di.exec(r),o=Di.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Oi(n,l===void 0?new wi(s,e,t):new Ti(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ei(s),Oi(n,e)),n=e}}}var Ai=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ki(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ji(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Mi=37297,Ni=0;function Pi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Fi=new m;function Ii(e){Et._getMatrix(Fi,Et.workingColorSpace,e);let t=`mat3( ${Fi.elements.map(e=>e.toFixed(4))} )`;switch(Et.getTransfer(e)){case U:return[t,`LinearTransferOETF`];case j:return[t,`sRGBTransferOETF`];default:return b(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Li(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Pi(e.getShaderSource(t),r)}return i}function Ri(e,t){let n=Ii(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var zi={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Bi(e,t){let n=zi[t];return n===void 0?(b(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Vi=new Z;function Hi(){return Et.getLuminanceCoefficients(Vi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Vi.x.toFixed(4)}, ${Vi.y.toFixed(4)}, ${Vi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ui(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ki).join(`
`)}function Wi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Gi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ki(e){return e!==``}function qi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ji(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xi(e){return e.replace(Yi,Zi)}function Zi(e,t){let n=Vn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Xi(n)}var Qi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $i(e){return e.replace(Qi,ea)}function ea(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ta(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var na={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ra(e){return na[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ia={302:`ENVMAP_MODE_REFRACTION`};function aa(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ia[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var oa={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sa(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:oa[e.combine]||`ENVMAP_BLENDING_NONE`}function ca(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ra(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=aa(n),d=sa(n),f=Ui(n),p=Wi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ki).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ki).join(`
`),g.length>0&&(g+=`
`)):(h=[ta(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ki).join(`
`),g=[ta(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Vn.tonemapping_pars_fragment,n.toneMapping===0?``:Bi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Vn.colorspace_pars_fragment,Ri(`linearToOutputTexel`,n.outputColorSpace),Hi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ki).join(`
`)),o=Xi(o),o=qi(o,n),o=Ji(o,n),s=Xi(s),s=qi(s,n),s=Ji(s,n),o=$i(o),s=$i(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,x=ji(i,i.VERTEX_SHADER,v),S=ji(i,i.FRAGMENT_SHADER,y);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=Li(i,x,`vertex`),n=Li(i,S,`fragment`);se(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):b(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new Ai(i,m),T=Gi(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,Mi)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ni++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var la=0,ua=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new da(e),t.set(e,n)),n}},da=class{constructor(e){this.id=la++,this.code=e,this.usedTimes=0}};function fa(e){return e===1030||e===37490||e===36285}function pa(e,t,n,r,i,a){let o=new dt,s=new ua,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||v,y),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&b(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,T=w===void 0?0:w.length,E=0;_.morphAttributes.position!==void 0&&(E=1),_.morphAttributes.normal!==void 0&&(E=2),_.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=Hn[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,L=!!i.roughnessMap,R=i.anisotropy>0,z=i.clearcoat>0,le=i.diffuseRoughness>0,B=i.dispersion>0,V=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,H=i.transmission>0,fe=R&&!!i.anisotropyMap,U=z&&!!i.clearcoatMap,pe=z&&!!i.clearcoatNormalMap,me=z&&!!i.clearcoatRoughnessMap,W=le&&!!i.diffuseRoughnessMap,he=ue&&!!i.iridescenceMap,ge=ue&&!!i.iridescenceThicknessMap,_e=de&&!!i.sheenColorMap,ve=de&&!!i.sheenRoughnessMap,ye=!!i.specularMap,be=!!i.specularColorMap,G=!!i.specularIntensityMap,xe=H&&!!i.transmissionMap,K=H&&!!i.thicknessMap,Se=!!i.gradientMap,Ce=!!i.alphaMap,q=i.alphaTest>0,we=!!i.alphaHash,J=!!i.extensions,Te=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Te=e.toneMapping);let Y=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Ee={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?Y.length-1:null,envMapSize:re?Y[0].width:null,aoMap:ie,lightMap:F,bumpMap:I,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&fa(i.normalMap.format),metalnessMap:ce,roughnessMap:L,anisotropy:R,anisotropyMap:fe,clearcoat:z,clearcoatMap:U,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,diffuseRoughness:le,diffuseRoughnessMap:W,dispersion:B,retroreflection:V,iridescence:ue,iridescenceMap:he,iridescenceThicknessMap:ge,sheen:de,sheenColorMap:_e,sheenRoughnessMap:ve,specularMap:ye,specularColorMap:be,specularIntensityMap:G,transmission:H,transmissionMap:xe,thicknessMap:K,gradientMap:Se,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ce,alphaTest:q,alphaHash:we,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:L&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:U&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(i.sheenRoughnessMap.channel),specularMapUv:ye&&p(i.specularMap.channel),specularColorMapUv:be&&p(i.specularColorMap.channel),specularIntensityMapUv:G&&p(i.specularIntensityMap.channel),transmissionMapUv:xe&&p(i.transmissionMap.channel),thicknessMapUv:K&&p(i.thicknessMap.channel),alphaMapUv:Ce&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||R),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ce),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Te,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Et.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Et.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:J&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(J&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Hn[t];n=rt.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ca(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ma(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ha(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ga(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _a(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ha),r.length>1&&r.sort(t||ga),i.length>1&&i.sort(t||ga)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function va(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _a,e.set(t,[i])):n>=r.length?(i=new _a,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ya(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new l};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new l,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new l,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new l,groundColor:new l};break;case`RectAreaLight`:n={color:new l,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function ba(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xa=0;function Sa(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ca(e){let t=new ya,n=ba(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new ce,o=new ce;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Sa);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=xa++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function wa(e){let t=new Ca(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ta(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wa(e),t.set(n,[a])):r>=i.length?(a=new wa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ea=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Da=`uniform sampler2D shadow_pass;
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
}`,Oa=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],ka=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Aa=new ce,ja=new Z,Ma=new Z;function Na(e,t,n){let r=new ee,i=new wt,a=new wt,o=new je,s=new Qe,c=new ie,l={},d=n.maxTextureSize,p={0:1,1:0,2:2},m=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Ea,fragmentShader:Da}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Y;g.setAttribute(`position`,new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,s){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(b(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],p=l.shadow;if(p===void 0){b(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(l.isPointLight){b(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new u(i.x,i.y,{format:y,type:G,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),p.map.texture.name=l.name+`.shadowMap`,p.map.depthTexture=new v(i.x,i.y,ye),p.map.depthTexture.name=l.name+`.shadowMapDepth`,p.map.depthTexture.format=F,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=te,p.map.depthTexture.magFilter=te}else l.isPointLight?(p.map=new Zn(i.x),p.map.depthTexture=new f(i.x,ot)):(p.map=new u(i.x,i.y),p.map.depthTexture=new v(i.x,i.y,ot)),p.map.depthTexture.name=l.name+`.shadowMap`,p.map.depthTexture.format=F,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=Tt,p.map.depthTexture.magFilter=Tt):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=te,p.map.depthTexture.magFilter=te);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();l.isPointLight!==!0&&p.updateMatrices(l,s);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:s.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(l.isPointLight){let e=p.camera,n=p.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ja.setFromMatrixPosition(l.matrixWorld),e.position.copy(ja),Ma.copy(e.position),Ma.add(Oa[t]),e.up.copy(ka[t]),e.lookAt(Ma),e.updateMatrixWorld(),n.makeTranslation(-ja.x,-ja.y,-ja.z),Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Aa,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,s,i,l,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,s),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(c,l,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new u(i.x,i.y,{format:y,type:G}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Pa(e,t){function n(){let t=!1,n=new je,r=null,i=new je(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new l(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=P>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new je().fromArray(ie),ae=new je().fromArray(F);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),fe(!1),U(1),L(e.CULL_FACE),de(0);function L(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function R(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function z(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function B(t){return g!==t&&(e.useProgram(t),g=t,!0)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(R(e.BLEND),_=!1);else if(_===!1&&(L(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:se(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:se(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:se(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:se(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(V[n],V[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function H(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function U(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function pe(t){t!==A&&(N&&e.lineWidth(t),A=t)}function me(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function W(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function he(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function ge(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function ve(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(e){se(`WebGLState:`,e)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(e){se(`WebGLState:`,e)}}function G(){try{e.texSubImage2D(...arguments)}catch(e){se(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){se(`WebGLState:`,e)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(e){se(`WebGLState:`,e)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(e){se(`WebGLState:`,e)}}function Ce(){try{e.texStorage2D(...arguments)}catch(e){se(`WebGLState:`,e)}}function q(){try{e.texStorage3D(...arguments)}catch(e){se(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){se(`WebGLState:`,e)}}function J(){try{e.texImage3D(...arguments)}catch(e){se(`WebGLState:`,e)}}function Te(t){return f[t]===void 0?e.getParameter(t):f[t]}function Y(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Ee(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function De(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function X(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Oe(t,n,r){let i=u.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},ne=null,re={},p={},c={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new l(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,I.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:z,drawBuffers:le,useProgram:B,setBlending:de,setMaterial:H,setFlipSided:fe,setCullFace:U,setLineWidth:pe,setPolygonOffset:me,setScissorTest:W,activeTexture:he,bindTexture:ge,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:we,texImage3D:J,pixelStorei:Y,getParameter:Te,updateUBOMapping:X,uniformBlockBinding:Oe,texStorage2D:Ce,texStorage3D:q,texSubImage2D:G,texSubImage3D:xe,compressedTexSubImage2D:K,compressedTexSubImage3D:Se,scissor:Ee,viewport:De,reset:ke}}function Fa(e,t,n,r,a,o,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new wt,f=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return y?new OffscreenCanvas(e,t):p(`canvas`)}function S(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=x(n,a));let o=t?x(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),b(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&b(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];b(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||b(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?U:Et.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,b(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function M(e){N(e.target)}function ee(e){P(e.target)}function N(e){e.removeEventListener(`dispose`,M),j(e),ne(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&m.delete(e)}function P(e){e.removeEventListener(`dispose`,ee),j(e),ie(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],c.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&N(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function I(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)b(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)b(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[s]:e.REPEAT,[H]:e.CLAMP_TO_EDGE,[A]:e.MIRRORED_REPEAT},R={[te]:e.NEAREST,[Ft]:e.NEAREST_MIPMAP_NEAREST,[de]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[Me]:e.LINEAR_MIPMAP_NEAREST,[Nt]:e.LINEAR_MIPMAP_LINEAR},z={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&b(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,R[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,R[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,z[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function B(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),k(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=I(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function V(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=V(n.start,r.width,4),c=V(t.start,r.width,4);n.start<=i+1&&a===c&&V(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=B(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=Et.getPrimaries(Et.workingColorSpace),r=s.colorSpace===``?null:Et.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=S(s.image,!1,a.maxTextureSize);t=G(s,t);let r=o.convert(s.format,s.colorSpace),p=o.convert(s.type),h=E(s.internalFormat,r,p,s.normalized,s.colorSpace,s.isVideoTexture);le(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=f.__version===void 0||u===!0,x=d.dataReady,T=O(s,t);if(s.isDepthTexture)h=D(s.format===L,s.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,null));else if(s.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data);s.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height),x&&ue(s,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,t.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],s.format!==1023){if(r!==null){if(v){if(x){if(s.layerUpdates.size>0){let t=i(g.width,g.height,s.format,s.type);for(let i of s.layerUpdates){let o=g.data.subarray(i*t/g.data.BYTES_PER_ELEMENT,(i+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,i,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,g.data,0,0)}else b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,r,p,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],s.format===1023?v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data):r===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,t.width,t.height,t.depth),x){if(s.layerUpdates.size>0){let a=i(t.width,t.height,s.format,s.type);for(let i of s.layerUpdates){let o=t.data.subarray(i*a/t.data.BYTES_PER_ELEMENT,(i+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,r,p,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,p,t.data)}else if(s.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,T,h,t.width,t.height,t.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,p,t.data);else if(s.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<T;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,h,r,p,g);s.generateMipmaps=!1}else if(v){if(y){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,p,t);C(s)&&s.mipmapsAutoUpdate===!0&&w(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function pe(t,i,s){if(i.image.length!==6)return;let c=B(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Et.getPrimaries(Et.workingColorSpace),r=i.colorSpace===``?null:Et.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(i.image[e],!0,a.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=G(i,m[e]);let h=m[0],g=o.convert(i.format,i.colorSpace),_=o.convert(i.type),v=E(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,x=u.__version===void 0||c===!0,T=l.dataReady,k=O(i,h);le(e.TEXTURE_CUBE_MAP,i);let A;if(i.isDepthTexture){if(v=D(i.format===L,i.type),x){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,h.width,h.height);for(let t=0;t<6;t++){A=m[t].mipmaps;for(let r=0;r<A.length;r++){let a=A[r];i.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(A=i.mipmaps,y&&x){A.length>0&&k++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<A.length;r++){let i=A[r];y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}C(i)&&i.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,s,c,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,ve(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function W(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),c=o.convert(a.type),u=E(a.internalFormat,s,c,a.normalized,a.colorSpace);ye(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=s.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),W(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),W(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(a.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function G(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Et.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&b(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):se(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=F;return e>=a.maxTextures&&b(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),s=r.get(i);t.addEventListener(`dispose`,ee),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),W(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),le(c,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),C(o)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):N(t))}_.clear(),m.clear()}}function Ia(e,t){function n(n,r=``){let i,a=Et.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var La=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ra=`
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

}`,za=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ge(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xe({vertexShader:La,fragmentShader:Ra,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new N(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ba=class extends o{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new za,_={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new wt,E=null,D=null,O=new be;O.viewport=new je;let k=new be;k.viewport=new je;let A=[O,k],j=new ze,M=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Dt,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Dt,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Dt,C[e]=t),t.getHandSpace()};function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}M=null,ee=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?L:F,a=y.stencil?Be:ot);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new u(f.textureWidth,f.textureHeight,{format:qe,type:St,depthTexture:new v(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new u(p.framebufferWidth,p.framebufferHeight,{format:qe,type:St,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(M!==j.near||ee!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,ee=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ne(j,i);for(let e=0;e<a.length;e++)ne(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),re(e,j,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Le*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return _[e]};let ie=null;function I(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new be,o.layers.enable(n),o.viewport=new je,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new ge,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ae=new zn;ae.setAnimationLoop(I),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Va=new ce,Ha=new m;Ha.set(-1,0,0,0,1,0,0,0,1);function Ua(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ze(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Va.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ha),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Wa(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?b(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):b(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ga=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ka=null;function qa(){return Ka===null&&(Ka=new ne(Ga,16,16,y,G),Ka.name=`DFG_LUT`,Ka.minFilter=Tt,Ka.magFilter=Tt,Ka.wrapS=H,Ka.wrapT=H,Ka.generateMipmaps=!1,Ka.needsUpdate=!0),Ka}var Ja=class{constructor(e={}){let{canvas:t=g(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=St}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let _=m,v=new Set([Oe,O,Pt]),y=new Set([St,ot,Ee,Be,Ge,He]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],D=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,N=null,P=null,te=null;this._outputColorSpace=pt;let ne=0,ie=0,F=null,I=-1,ae=null,oe=new je,L=new je,z=null,le=new l(0),B=0,V=t.width,ue=t.height,de=1,H=null,U=null,pe=new je(0,0,V,ue),me=new je(0,0,V,ue),W=!1,he=new ee,ge=new ft,_e=!1,ve=!1,ye=new ce,be=new Z,xe=new je,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return F===null?de:1}let q=n;function we(e,n){return t.getContext(e,n)}let J,Te,Y,De,X,ke,Ae,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Ve,Ue,We,Ke,qe,Je,Ye,Xe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,$e,!1),t.addEventListener(`webglcontextrestored`,et,!1),t.addEventListener(`webglcontextcreationerror`,tt,!1),q===null){let t=`webgl2`;if(q=we(t,e),q===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ze()}catch(e){throw t.removeEventListener(`webglcontextlost`,$e,!1),t.removeEventListener(`webglcontextrestored`,et,!1),t.removeEventListener(`webglcontextcreationerror`,tt,!1),se(`WebGLRenderer: `+e.message),e}function Ze(){J=new hr(q),J.init(),Je=new Ia(q,J),Te=new Yn(q,J,e,Je),Y=new Pa(q,J),Te.reversedDepthBuffer&&p&&Y.buffers.depth.setReversed(!0),N=q.createFramebuffer(),P=q.createFramebuffer(),te=q.createFramebuffer(),De=new vr(q),X=new ma,ke=new Fa(q,J,Y,X,Te,Je,De),Ae=new mr(A),Me=new Bn(q),Ye=new qn(q,Me),Ne=new gr(q,Me,De,Ye),Pe=new br(q,Ne,Me,Ye,De),We=new yr(q,Te,ke),ze=new Xn(X),Fe=new pa(A,Ae,J,Te,Ye,ze),Ie=new Ua(A,X),Le=new va,Re=new Ta(J),Ue=new Kn(A,Ae,Y,Pe,h,s),Ve=new Na(A,Pe,Te),Xe=new Wa(q,De,Te,Y),Ke=new Jn(q,J,De),qe=new _r(q,J,De),De.programs=Fe.programs,A.capabilities=Te,A.extensions=J,A.properties=X,A.renderLists=Le,A.shadowMap=Ve,A.state=Y,A.info=De}_!==1009&&(k=new Sr(_,t.width,t.height,o,r,i));let Qe=new Ba(A,q);this.xr=Qe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let e=J.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=J.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(V,ue,!1))},this.getSize=function(e){return e.set(V,ue)},this.setSize=function(e,n,r=!0){Qe.isPresenting?b(`WebGLRenderer: Can't change size while VR device is presenting.`):(V=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(V*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){V=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)se(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){b(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),Y.viewport(oe.copy(pe).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),Y.scissor(L.copy(me).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(e){Y.setScissorTest(W=e)},this.setOpaqueSort=function(e){H=e},this.setTransparentSort=function(e){U=e},this.getClearColor=function(e){return e.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=v.has(t)}if(e){let e=F.texture.type,t=y.has(e),n=Ue.getClearColor(),r=Ue.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,q.clearBufferuiv(q.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,q.clearBufferiv(q.COLOR,0,S))}else r|=q.COLOR_BUFFER_BIT}t&&(r|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&q.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,$e,!1),t.removeEventListener(`webglcontextrestored`,et,!1),t.removeEventListener(`webglcontextcreationerror`,tt,!1),Ue.dispose(),Le.dispose(),Re.dispose(),ke.dispose(),X.dispose(),Ae.dispose(),Pe.dispose(),Ne.dispose(),Ye.dispose(),Xe.dispose(),Fe.dispose(),Qe.dispose(),Qe.removeEventListener(`sessionstart`,lt),Qe.removeEventListener(`sessionend`,ut),dt.stop()};function $e(e){e.preventDefault(),re(`WebGLRenderer: Context Lost.`),j=!0}function et(){re(`WebGLRenderer: Context Restored.`),j=!1;let e=De.autoReset,t=Ve.enabled,n=Ve.autoUpdate,r=Ve.needsUpdate,i=Ve.type;Ze(),De.autoReset=e,Ve.enabled=t,Ve.autoUpdate=n,Ve.needsUpdate=r,Ve.type=i}function tt(e){se(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nt(e){let t=e.target;t.removeEventListener(`dispose`,nt),rt(t)}function rt(e){it(e),X.remove(e)}function it(e){let t=X.get(e).programs;t!==void 0&&(t.forEach(function(e){Fe.releaseProgram(e)}),e.isShaderMaterial&&Fe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=K);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);Y.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ne.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ye.setup(i,r,s,n,c);let h,g=Ke;if(c!==null&&(h=Me.get(c),g=qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(Y.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(q.LINES)):g.setMode(q.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),Y.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(q.LINES):i.isLineLoop?g.setMode(q.LINE_LOOP):g.setMode(q.LINE_STRIP)}else i.isPoints?g.setMode(q.POINTS):i.isSprite&&g.setMode(q.TRIANGLES);if(i.isBatchedMesh){if(J.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Me.get(c).bytesPerElement:1,o=X.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(q,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function at(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),_e===!0&&ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),T=Re.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),M!==null&&M.updateLights(T.state.lightsArray),ve=this.localClippingEnabled,_e=ze.init(this.clippingPlanes,ve),_e===!0&&ze.setGlobalState(this.clippingPlanes,t),M!==null&&Ve.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];at(o,n,t,e),r.add(o)}else at(i,n,t,e),r.add(i)}}),T=D.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=X.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}J.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let st=null;function ct(e){st&&st(e)}function lt(){dt.stop()}function ut(){dt.start()}let dt=new zn;dt.setAnimationLoop(ct),typeof self<`u`&&dt.setContext(self),this.setAnimationLoop=function(e){st=e,Qe.setAnimationLoop(e),e===null?dt.stop():dt.start()},Qe.addEventListener(`sessionstart`,lt),Qe.addEventListener(`sessionend`,ut),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){se(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=Qe.enabled===!0&&Qe.isPresenting===!0,r=k!==null&&(F===null||n)&&k.begin(A,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(t),t=Qe.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,F),T=Re.get(e,D.length),T.init(t),T.state.textureUnits=ke.getTextureUnits(),D.push(T),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,fe,t.reversedDepth),ve=this.localClippingEnabled,_e=ze.init(this.clippingPlanes,ve),w=Le.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,Qe.enabled===!0&&Qe.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,A.sortObjects)}mt(e,t,0,A.sortObjects),w.finish(),M!==null&&M.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(H,U),Se=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,Se&&Ue.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ze.beginShadows();let i=T.state.shadowsArray;if(Ve.render(i,e,t),_e===!0&&ze.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gt(n,r,e,i[t]);Se&&Ue.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(w,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),Se&&Ue.render(e),ht(w,e,t)}F!==null&&ie===0&&(ke.updateMultisampleRenderTarget(F),ke.updateRenderTargetMipmap(F)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),Ye.resetDefaultState(),I=-1,ae=null,D.pop(),D.length>0?(T=D[D.length-1],ke.setTextureUnits(T.state.textureUnits),_e===!0&&ze.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,M!==null&&M.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Pe.update(e),a=e.material;a.visible&&w.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Pe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,xe.z,s,t)}}else a.visible&&w.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),_e===!0&&ze.setGlobalState(A.clippingPlanes,n),r&&Y.viewport(oe.copy(r)),i.length>0&&_t(i,t,n),a.length>0&&_t(a,t,n),o.length>0&&_t(o,t,n),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=J.has(`EXT_color_buffer_half_float`)||J.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new u(1,1,{generateMipmaps:!0,type:e?G:St,minFilter:Nt,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(le),B=A.getClearAlpha(),B<1&&A.setClearColor(0xffffff,.5),A.clear(),Se&&Ue.render(n);let d=A.toneMapping;A.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),_e===!0&&ze.setGlobalState(A.clippingPlanes,r),_t(e,n,r),ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a),J.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(le,B),f!==void 0&&(r.viewport=f),A.toneMapping=d}function _t(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vt(o,t,n,s,l,c)}}function vt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function yt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bt(e,t,n){t.isScene!==!0&&(t=K);let r=X.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Fe.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Fe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Fe.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=Fe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ze.uniform),wt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yt(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xt(e,t,n,r,i){let a=X.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ai.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=X.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=K),ke.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Et.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=X.get(r),y=T.state.lights;if(_e===!0&&(ve===!0||e!==ae)){let t=e===ae&&r.id===I;ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ze.numPlanes||v.numIntersection!==ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yt(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?xt(r,t,i,s,h):bt(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let w=!1,E=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(Y.useProgram(S.program)&&(w=!0,E=!0,D=!0),r.id!==I&&(I=r.id,E=!0),w||ae!==e){Y.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(q,`projectionMatrix`,e.projectionMatrix),O.setValue(q,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(q,be.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&O.setValue(q,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(q,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(q,`sunShadowMap`,y.state.sunShadowMap,ke),y.state.directionalShadowMap.length>0&&O.setValue(q,`directionalShadowMap`,y.state.directionalShadowMap,ke),y.state.spotShadowMap.length>0&&O.setValue(q,`spotShadowMap`,y.state.spotShadowMap,ke),y.state.pointShadowMap.length>0&&O.setValue(q,`pointShadowMap`,y.state.pointShadowMap,ke)),i.isSkinnedMesh){O.setOptional(q,i,`bindMatrix`),O.setOptional(q,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(q,`boneTexture`,e.boneTexture,ke))}i.isBatchedMesh&&(O.setOptional(q,i,`batchingTexture`),O.setValue(q,`batchingTexture`,i._matricesTexture,ke),O.setOptional(q,i,`batchingIdTexture`),O.setValue(q,`batchingIdTexture`,i._indirectTexture,ke),O.setOptional(q,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(q,`batchingColorTexture`,i._colorsTexture,ke));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&We.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(q,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=qa()),E){if(O.setValue(q,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Dt(k,D),a&&r.fog===!0&&Ie.refreshFogUniforms(k,a),Ie.refreshMaterialUniforms(k,r,de,ue,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Ai.upload(q,Ct(v),k,ke)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ai.upload(q,Ct(v),k,ke),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(q,`center`,i.center),O.setValue(q,`modelViewMatrix`,i.modelViewMatrix),O.setValue(q,`normalMatrix`,i.normalMatrix),O.setValue(q,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Xe.update(n,S),Xe.bind(n,S)}}return S}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=X.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),X.get(e.texture).__webglTexture=t,X.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=X.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ne=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=X.get(e);if(o.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(q.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),L.copy(e.scissor),z=e.scissorTest,Y.viewport(oe),Y.scissor(L),Y.setScissorTest(z),I=-1;return}if(o.__webglFramebuffer===void 0)ke.setupRenderTarget(e);else if(o.__hasExternalTextures)ke.rebindTextures(e,X.get(e.texture).__webglTexture,X.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&X.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ke.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=X.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ke.useMultisampledRTT(e)===!1?X.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),L.copy(e.scissor),z=e.scissorTest}else oe.copy(pe).multiplyScalar(de).floor(),L.copy(me).multiplyScalar(de).floor(),z=W;if(n!==0&&(r=N),Y.bindFramebuffer(q.FRAMEBUFFER,r)&&Y.drawBuffers(e,r),Y.viewport(oe),Y.scissor(L),Y.setScissorTest(z),i){let r=X.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=X.get(e.textures[t]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=X.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,t.__webglTexture,n)}I=-1};function kt(e){let t=X.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){se(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=X.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){Y.bindFramebuffer(q.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){se(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){se(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&q.readPixels(t,n,r,i,Je.convert(c),Je.convert(l),a)}finally{let e=F===null?null:X.get(F).__webglFramebuffer;Y.bindFramebuffer(q.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=X.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){Y.bindFramebuffer(q.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.bufferData(q.PIXEL_PACK_BUFFER,a.byteLength,q.STREAM_READ),q.readPixels(t,n,r,i,Je.convert(l),Je.convert(u),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let p=F===null?null:X.get(F).__webglFramebuffer;Y.bindFramebuffer(q.FRAMEBUFFER,p);let m=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await R(q,m,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,a),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(f),q.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ke.setTexture2D(e,0),q.copyTexSubImage2D(q.TEXTURE_2D,n,0,0,o,s,i,a),Y.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Je.convert(t.format),_=Je.convert(t.type),v;t.isData3DTexture?(ke.setTexture3D(t,0),v=q.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ke.setTexture2DArray(t,0),v=q.TEXTURE_2D_ARRAY):(ke.setTexture2D(t,0),v=q.TEXTURE_2D),Y.activeTexture(q.TEXTURE0),Y.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,t.flipY),Y.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),Y.pixelStorei(q.UNPACK_ALIGNMENT,t.unpackAlignment);let y=Y.getParameter(q.UNPACK_ROW_LENGTH),b=Y.getParameter(q.UNPACK_IMAGE_HEIGHT),x=Y.getParameter(q.UNPACK_SKIP_PIXELS),S=Y.getParameter(q.UNPACK_SKIP_ROWS),C=Y.getParameter(q.UNPACK_SKIP_IMAGES);Y.pixelStorei(q.UNPACK_ROW_LENGTH,h.width),Y.pixelStorei(q.UNPACK_IMAGE_HEIGHT,h.height),Y.pixelStorei(q.UNPACK_SKIP_PIXELS,l),Y.pixelStorei(q.UNPACK_SKIP_ROWS,u),Y.pixelStorei(q.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=X.get(e),r=X.get(t),h=X.get(n.__renderTarget),g=X.get(r.__renderTarget);Y.bindFramebuffer(q.READ_FRAMEBUFFER,h.__webglFramebuffer),Y.bindFramebuffer(q.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,X.get(e).__webglTexture,i,d+n),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,X.get(t).__webglTexture,a,m+n)),q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.DEPTH_BUFFER_BIT,q.NEAREST);Y.bindFramebuffer(q.READ_FRAMEBUFFER,null),Y.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||X.has(e)){let n=X.get(e),r=X.get(t);Y.bindFramebuffer(q.READ_FRAMEBUFFER,P),Y.bindFramebuffer(q.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,n.__webglTexture,i),T?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,r.__webglTexture,a),i===0?T?q.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):q.copyTexSubImage2D(v,a,f,p,l,u,o,s):q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.COLOR_BUFFER_BIT,q.NEAREST);Y.bindFramebuffer(q.READ_FRAMEBUFFER,null),Y.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?q.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h);Y.pixelStorei(q.UNPACK_ROW_LENGTH,y),Y.pixelStorei(q.UNPACK_IMAGE_HEIGHT,b),Y.pixelStorei(q.UNPACK_SKIP_PIXELS,x),Y.pixelStorei(q.UNPACK_SKIP_ROWS,S),Y.pixelStorei(q.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&q.generateMipmap(v),Y.unbindTexture()},this.initRenderTarget=function(e){X.get(e).__webglFramebuffer===void 0&&ke.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ke.setTextureCube(e,0):e.isData3DTexture?ke.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ke.setTexture2DArray(e,0):ke.setTexture2D(e,0),Y.unbindTexture()},this.resetState=function(){ne=0,ie=0,F=null,Y.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}},Ya=[[1,.66,.3],[1,.86,.62],[.78,.88,1],[1,.66,.3],[1,.9,.74],[1,.82,.58]],Xa=e=>{let t=Math.sin(e*78.233+1.7)*43758.5453;return t-Math.floor(t)};function Za({geo:e,height:t},{boxes:n,streets:r,walk:i}){let a=[],o=(e,t,n,r)=>a.push([e,t,n,r]);for(let e=0,r=0;e<n.length;e+=7,r++){if(Xa(r)>.62)continue;let[i,a,s,c,l,u]=n.slice(e,e+6),d=Xa(r+.3)>.5?1:-1,f=(Xa(r+.6)-.5)*l,p=i+s*f-c*d*(u+.5),m=a+c*f+s*d*(u+.5);o(p,Math.max(t(p,m),0)+2.5,m,Xa(r+.9)>.8?2:Xa(r+.9)>.4?0:1)}wn(r,(n,r,i)=>{let a=sn(e.island.border,n,r);o(n,Math.max(t(n,r),0)+7,r,(Xa(i+.7)<(a?.5:.45)?3:a?5:4)|8)});for(let{x:e,z:n}of On(i))o(e,Math.max(t(e,n),0)+3.8,n,12);let s=e.near,c=(e,t)=>e>s.rect.x0+20&&e<s.rect.x1-20&&t>s.rect.z0+20&&t<s.rect.z1-20;a.forEach((n,r)=>{let[i,,a]=n;if(!(t(i,a)>22||Xa(r+.2)>.5))for(let t=0;t<6.28;t+=.785){let r=i+Math.cos(t)*130,o=a+Math.sin(t)*130;if((c(r,o)?s.offshore(r,o):e.far.offshore(r,o))>0){n[3]|=16;return}}}),a.sort((e,t)=>e[0]-t[0]);let l=a.map(e=>Math.round(e[0]*1.5));return Int16Array.from([...l.map((e,t)=>t?e-l[t-1]:e),...a.map(e=>Math.round(e[1]*10)),...a.map(e=>Math.round(e[2]*1.5)),...a.map(e=>e[3])])}function Qa(e){let t=new Int16Array(e),n=t.length/4,r=new Float32Array(n*3);for(let e=0,i=0;e<n;e++)i+=t[e],r[e*3]=i/1.5,r[e*3+1]=t[n+e]/10,r[e*3+2]=t[2*n+e]/1.5;return{n,at:r,kind:t.subarray(3*n)}}var $a=new URL(`bark-n-DigkTiEe.webp`,import.meta.url).href,eo=new URL(`bark-CHC6a7nC.webp`,import.meta.url).href,to=new URL(`canopy-DMUJFZs0.webp`,import.meta.url).href,no=new URL(`cumulus-B3dfSHaR.webp`,import.meta.url).href,ro=new URL(`detail-DdmRSdVz.webp`,import.meta.url).href,io=new URL(`env-CwgK2B60.webp`,import.meta.url).href,ao=new URL(`facade-m-DL5udF8y.webp`,import.meta.url).href,oo=new URL(`facade-n-QIzLe2I7.webp`,import.meta.url).href,so=new URL(`facade-CXHsM0NO.webp`,import.meta.url).href,co=new URL(`sand-DmWvCWXB.webp`,import.meta.url).href,lo=new URL(`sky-DT482un8.webp`,import.meta.url).href,uo=new URL(`veg-CZVOovC4.webp`,import.meta.url).href,fo=new URL(`water-BthntCWC.webp`,import.meta.url).href,po=new URL(`waves-BmuSg3mA.webp`,import.meta.url).href;function mo(e){let t=new Map,n=new Map,r=e.clone();return ho(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ho(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ho(e.children[r],t.children[r],n)}var go=class extends d{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Co(e)}),this.register(function(e){return new wo(e)}),this.register(function(e){return new To(e)}),this.register(function(e){return new Po(e)}),this.register(function(e){return new Fo(e)}),this.register(function(e){return new Io(e)}),this.register(function(e){return new Do(e)}),this.register(function(e){return new Oo(e)}),this.register(function(e){return new ko(e)}),this.register(function(e){return new Ao(e)}),this.register(function(e){return new So(e)}),this.register(function(e){return new jo(e)}),this.register(function(e){return new Eo(e)}),this.register(function(e){return new No(e)}),this.register(function(e){return new Mo(e)}),this.register(function(e){return new bo(e)}),this.register(function(e){return new Lo(e,yo.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Lo(e,yo.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ro(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Ot.extractUrlBase(e);a=Ot.resolveURL(t,this.path)}else a=Ot.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new w(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===zo){try{a[yo.KHR_BINARY_GLTF]=new Ho(e)}catch(e){r&&r(e);return}i=JSON.parse(a[yo.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ms(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case yo.KHR_MATERIALS_UNLIT:a[t]=new xo;break;case yo.KHR_DRACO_MESH_COMPRESSION:a[t]=new Uo(i,this.dracoLoader);break;case yo.KHR_TEXTURE_TRANSFORM:a[t]=new Wo;break;case yo.KHR_MESH_QUANTIZATION:a[t]=new Go;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function _o(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function vo(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var yo={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},bo=class{constructor(e){this.parser=e,this.name=yo.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new l(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],jt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new D(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new mt(s),o.distance=c;break;case`spot`:o=new gt(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),os(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},xo=class{constructor(){this.name=yo.KHR_MATERIALS_UNLIT}getMaterialType(){return a}extendParams(e,t,n){let r=[];e.color=new l(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],jt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,pt))}return Promise.all(r)}},So=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Co=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new wt(e,e)}return Promise.all(r)}},wo=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},To=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Eo=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Do=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_SHEEN}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new l(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Oo=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},ko=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_VOLUME}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new l().setRGB(i[0],i[1],i[2],jt),Promise.all(r)}},Ao=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_IOR}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},jo=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new l().setRGB(i[0],i[1],i[2],jt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,pt)),Promise.all(r)}},Mo=class{constructor(e){this.parser=e,this.name=yo.EXT_MATERIALS_BUMP}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},No=class{constructor(e){this.parser=e,this.name=yo.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vo(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=vo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Po=class{constructor(e){this.parser=e,this.name=yo.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Fo=class{constructor(e){this.parser=e,this.name=yo.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Io=class{constructor(e){this.parser=e,this.name=yo.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Lo=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ro=class{constructor(e){this.name=yo.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Yo.TRIANGLES&&e.mode!==Yo.TRIANGLE_STRIP&&e.mode!==Yo.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new ce,n=new Z,a=new Te,s=new Z(1,1,1),c=new Ye(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new xt(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Y,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new xt(t.array,t.itemSize,t.normalized))}ve.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},zo=`glTF`,Bo=12,Vo={JSON:0x4e4f534a,BIN:5130562},Ho=class{constructor(e){this.name=yo.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zo)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Bo,i=new DataView(e,Bo),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Vo.JSON){let r=new Uint8Array(e,Bo+a,t);this.content=n.decode(r)}else if(r===Vo.BIN){let n=Bo+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Uo=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=yo.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=es[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=es[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Xo[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,jt,n)})})}},Wo=class{constructor(){this.name=yo.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Go=class{constructor(){this.name=yo.KHR_MESH_QUANTIZATION}},Ko=class extends it{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},qo=new Te,Jo=class extends Ko{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return qo.fromArray(i).normalize().toArray(i),i}},Yo={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zo={9728:te,9729:Tt,9984:Ft,9985:Me,9986:de,9987:Nt},Qo={33071:H,33648:A,10497:s},$o={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},es={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},ts={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ns={CUBICSPLINE:void 0,LINEAR:Ie,STEP:Ct},rs={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function is(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new x({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function as(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function os(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ss(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function cs(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ls(e){let t,n=e.extensions&&e.extensions[yo.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+us(n.attributes):e.indices+`:`+us(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+us(e.targets[n]);return t}function us(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function ds(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function fs(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ps=new ce,ms=class{constructor(e={},n={}){this.json=e,this.extensions={},this.plugins={},this.options=n,this.cache=new _o,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let r=!1,i=-1,a=!1,o=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;r=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);i=r&&t?parseInt(t[1],10):-1,a=e.indexOf(`Firefox`)>-1,o=a?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||r&&i<17||a&&o<98?(this.textureLoader=new ke(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new t(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new w(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return as(i,a,r),os(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yo.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Ot.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=$o[r.type],t=Xo[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ve(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=$o[r.type],o=Xo[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new yt(f,u/s),t.cache.add(n,c)),p=new Pe(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ve(f,a,d);if(r.sparse!==void 0){let t=$o.SCALAR,n=Xo[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ve(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Zo[n.magFilter]||1006,t.minFilter=Zo[n.minFilter]||1008,t.wrapS=Qo[n.wrapS]||1e3,t.wrapT=Qo[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Je(e);t.needsUpdate=!0,n(t)}),t.load(Ot.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),os(e,a),e.userData.mimeType=a.mimeType||fs(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[yo.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[yo.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[yo.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new q,me.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ke,me.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return x}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],o,s={},c=i.extensions||{},u=[];if(c[yo.KHR_MATERIALS_UNLIT]){let e=r[yo.KHR_MATERIALS_UNLIT];o=e.getMaterialType(),u.push(e.extendParams(s,i,t))}else{let n=i.pbrMetallicRoughness||{};if(s.color=new l(1,1,1),s.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;s.color.setRGB(e[0],e[1],e[2],jt),s.opacity=e[3]}n.baseColorTexture!==void 0&&u.push(t.assignTexture(s,`map`,n.baseColorTexture,pt)),s.metalness=n.metallicFactor===void 0?1:n.metallicFactor,s.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(s,`metalnessMap`,n.metallicRoughnessTexture)),u.push(t.assignTexture(s,`roughnessMap`,n.metallicRoughnessTexture))),o=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,s)})))}i.doubleSided===!0&&(s.side=2);let d=i.alphaMode||rs.OPAQUE;if(d===rs.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,d===rs.MASK&&(s.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&o!==a&&(u.push(t.assignTexture(s,`normalMap`,i.normalTexture)),s.normalScale=new wt(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;s.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&o!==a&&(u.push(t.assignTexture(s,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&o!==a){let e=i.emissiveFactor;s.emissive=new l().setRGB(e[0],e[1],e[2],jt)}return i.emissiveTexture!==void 0&&o!==a&&u.push(t.assignTexture(s,`emissiveMap`,i.emissiveTexture,pt)),Promise.all(u).then(function(){let n=new o(s);return i.name&&(n.name=i.name),os(n,i),t.associations.set(n,{materials:e}),i.extensions&&as(r,n,i),n})}createUniqueName(e){let t=K.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[yo.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return gs(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ls(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[yo.KHR_DRACO_MESH_COMPRESSION]?i(o):gs(new Y,o,t),o.mode===Yo.TRIANGLE_STRIP?e=e.then(e=>en(e,1)):o.mode===Yo.TRIANGLE_FAN&&(e=e.then(e=>en(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?is(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Yo.TRIANGLES||u.mode===Yo.TRIANGLE_STRIP||u.mode===Yo.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Re(l,f):new tt(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Yo.LINES)d=new De(l,f);else if(u.mode===Yo.LINE_STRIP)d=new st(l,f);else if(u.mode===Yo.LINE_LOOP)d=new Ue(l,f);else if(u.mode===Yo.POINTS)d=new M(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&cs(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),os(d,i),u.extensions&&as(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&as(r,c[0],i),c[0];let l=new Se;i.extensions&&as(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new be(_.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new he(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],r=[];for(let e=0,n=t.joints.length;e<n;e++)r.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?r.push(null):r.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(r).then(function(e){let r=e.pop(),i=e,a=[],o=[];for(let e=0,n=i.length;e<n;e++){let n=i[e];if(n){a.push(n);let t=new ce;r!==null&&t.fromArray(r.array,e*16),o.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new n(a,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Fe(i,void 0,l);return os(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ps)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new Z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new ut:t.length>1?new Se:t.length===1?t[0]:new ve,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),os(o,i),i.extensions&&as(n,o,i),i.matrix!==void 0){let e=new ce;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Se;n.name&&(i.name=r.createUniqueName(n.name)),os(i,n),n.extensions&&as(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(mo(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof me||e instanceof Je)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}ts[i.path]===ts.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o);let u;switch(ts[i.path]){case ts.weights:u=c;break;case ts.rotation:u=B;break;case ts.translation:case ts.scale:u=At;break;default:u=n.itemSize===1?c:At}let d=r.interpolation===void 0?Ie:ns[r.interpolation],f=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new u(s[e]+`.`+ts[i.path],t.array,f,d);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=ds(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof B?Jo:Ko)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hs(e,t,n){let r=t.attributes,i=new at;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new Z(t[0],t[1],t[2]),new Z(a[0],a[1],a[2])),e.normalized){let t=ds(Xo[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new Z,t=new Z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=ds(Xo[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new bt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function gs(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=es[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Et.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),os(e,t),hs(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ss(e,t.targets,n)})}function _s(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function vs(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var ys={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},bs={duration:.5,overwrite:!1,delay:0},xs,Ss,Cs,ws=1e8,Ts=1/ws,Es=Math.PI*2,Ds=Es/4,Os=0,ks=Math.sqrt,As=Math.cos,js=Math.sin,Ms=function(e){return typeof e==`string`},Ns=function(e){return typeof e==`function`},Ps=function(e){return typeof e==`number`},Fs=function(e){return e===void 0},Is=function(e){return typeof e==`object`},Ls=function(e){return e!==!1},Rs=function(){return typeof window<`u`},zs=function(e){return Ns(e)||Ms(e)},Bs=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Vs=Array.isArray,Hs=/random\([^)]+\)/g,Us=/,\s*/g,Ws=/(?:-?\.?\d|\.)+/gi,Gs=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,qs=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Js=/[+-]=-?[.\d]+/,Ys=/[^,'"\[\]\s]+/gi,Xs=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Zs,Qs,$s,ec,tc={},nc={},rc,ic=function(e){return(nc=Ic(e,tc))&&td},ac=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},oc=function(e,t){return!t&&console.warn(e)},sc=function(e,t){return e&&(tc[e]=t)&&nc&&(nc[e]=t)||tc},cc=function(){return 0},lc={suppressEvents:!0,isStart:!0,kill:!1},uc={suppressEvents:!0,kill:!1},dc={suppressEvents:!0},fc={},pc=[],mc={},hc,gc={},_c={},vc=30,yc=[],bc=``,xc=function(e){var t=e[0],n,r;if(Is(t)||Ns(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=yc.length;r--&&!yc[r].targetTest(t););n=yc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new du(e[r],n)))||e.splice(r,1);return e},Sc=function(e){return e._gsap||xc(yl(e))[0]._gsap},Cc=function(e,t,n){return(n=e[t])&&Ns(n)?e[t]():Fs(n)&&e.getAttribute&&e.getAttribute(t)||n},wc=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Tc=function(e){return Math.round(e*1e5)/1e5||0},Ec=function(e){return Math.round(e*1e7)/1e7||0},Dc=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Oc=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},kc=function(){var e=pc.length,t=pc.slice(0),n,r;for(mc={},pc.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ac=function(e){return!!(e._initted||e._startAt||e.add)},jc=function(e,t,n,r){pc.length&&!Ss&&kc(),e.render(t,n,r||!!(Ss&&t<0&&Ac(e))),pc.length&&!Ss&&kc()},Mc=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(Ys).length<2?t:Ms(e)?e.trim():e},Nc=function(e){return e},Pc=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Fc=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Ic=function(e,t){for(var n in t)e[n]=t[n];return e},Lc=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Is(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Rc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},zc=function(e){var t=e.parent||Zs,n=e.keyframes?Fc(Vs(e.keyframes)):Pc;if(Ls(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Bc=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Vc=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Hc=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Uc=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Wc=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Gc=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Kc=function(e,t,n,r){return e._startAt&&(Ss?e._startAt.revert(uc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},qc=function e(t){return!t||t._ts&&e(t.parent)},Jc=function(e){return e._repeat?Yc(e._tTime,e=e.duration()+e._rDelay)*e:0},Yc=function(e,t){var n=Math.floor(e=Ec(e/t));return e&&n===e?n-1:n},Xc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Zc=function(e){return e._end=Ec(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ts)||0))},Qc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ec(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Zc(e),n._dirty||Wc(n,e)),e},$c=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Xc(e.rawTime(),t),(!t._dur||pl(0,t.totalDuration(),n)-t._tTime>Ts)&&t.render(n,!0)),Wc(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ts}},el=function(e,t,n,r){return t.parent&&Uc(t),t._start=Ec((Ps(n)?n:!n&&il(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Zs?ul(e,n,t):e._time)+t._delay),t._end=Ec(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Vc(e,t,`_first`,`_last`,e._sort?`_start`:0),il(t)||(e._recent=t),r||$c(e,t),e._ts<0&&Qc(e,e._tTime),e},tl=function(e,t){return(tc.ScrollTrigger||ac(`scrollTrigger`,t))&&tc.ScrollTrigger.create(t,e)},nl=function(e,t,n,r,i){if(bu(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!Ss&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&hc!==Zl.frame)return pc.push(e),e._lazy=[i,r],1},rl=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},il=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},al=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&rl(e)&&(e._initted||!il(e))||(e._ts<0||e._dp._ts<0)&&!il(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=pl(0,e._tDur,t),l=Yc(s,o),e._yoyo&&l&1&&(a=1-a),l!==Yc(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||Ss||r||e._zTime===Ts||!t&&e._zTime){if(!e._initted&&nl(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?Ts:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Kc(e,t,n,!0),e._onUpdate&&!n&&Il(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Il(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Uc(e,1),!n&&!Ss&&(Il(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},ol=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},sl=function(e,t,n,r){var i=e._repeat,a=Ec(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Ec(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Qc(e,e._tTime=e._tDur*o),e.parent&&Zc(e),n||Wc(e.parent,e),e},cl=function(e){return e instanceof pu?Wc(e):sl(e,e._dur)},ll={_start:0,endTime:cc,totalDuration:cc},ul=function e(t,n,r){var i=t.labels,a=t._recent||ll,o=t.duration()>=ws?a.endTime(!1):t._dur,s,c,l;return Ms(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Vs(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},dl=function(e,t,n){var r=Ps(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Ls(s.vars.inherit)&&s.parent;a.immediateRender=Ls(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Du(t[0],a,t[i+1])},fl=function(e,t){return e||e===0?t(e):t},pl=function(e,t,n){return n<e?e:n>t?t:n},ml=function(e,t){return!Ms(e)||!(t=Xs.exec(e))?``:t[1]},hl=function(e,t,n){return fl(n,function(n){return pl(e,t,n)})},gl=[].slice,_l=function(e,t){return e&&Is(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Is(e[0]))&&!e.nodeType&&e!==Qs},vl=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Ms(e)&&!t||_l(e,1)?(r=n).push.apply(r,yl(e)):n.push(e)})||n},yl=function(e,t,n){return Cs&&!t&&Cs.selector?Cs.selector(e):Ms(e)&&!n&&($s||!Ql())?gl.call((t||ec).querySelectorAll(e),0):Vs(e)?vl(e,n):_l(e)?gl.call(e,0):e?[e]:[]},bl=function(e){return e=yl(e)[0]||oc(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return yl(t,n.querySelectorAll?n:n===e?oc(`Invalid scope`)||ec.createElement(`div`):e)}},xl=function(e){return e.sort(function(){return .5-Math.random()})},Sl=function(e){if(Ns(e))return e;var t=Is(e)?e:{each:e},n=ou(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Ms(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,ws])[1],!S){for(b=-ws;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===ws?0:s?f*u/S-.5:r/S|0,b=0,x=ws,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):ks(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&xl(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=ml(t.amount||t.each)||0,n=n&&f<0?au(n):n}return f=(p[e]-p.min)/p.max||0,Ec(p.b+(n?n(f):f)*p.v)+p.u}},Cl=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Ec(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Ps(n)?0:ml(n))}},wl=function(e,t){var n=Vs(e),r,i;return!n&&Is(e)&&(r=n=e.radius||ws,e.values?(e=yl(e.values),(i=!Ps(e[0]))&&(r*=r)):e=Cl(e.increment)),fl(t,n?Ns(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=ws,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Ps(t)?s:s+ml(t)}:Cl(e))},Tl=function(e,t,n,r){return fl(Vs(e)?!t:n===!0?!!(n=0):!r,function(){return Vs(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},El=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Dl=function(e,t){return function(n){return e(parseFloat(n))+(t||ml(n))}},Ol=function(e,t,n){return Nl(e,t,0,1,n)},kl=function(e,t,n){return fl(n,function(n){return e[~~t(n)]})},Al=function e(t,n,r){var i=n-t;return Vs(t)?kl(t,e(0,t.length),n):fl(r,function(e){return(i+(e-t)%i)%i+t})},jl=function e(t,n,r){var i=n-t,a=i*2;return Vs(t)?kl(t,e(0,t.length-1),n):fl(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Ml=function(e){return e.replace(Hs,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Us);return Tl(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Nl=function(e,t,n,r,i){var a=t-e,o=r-n;return fl(i,function(t){return n+((t-e)/a*o||0)})},Pl=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Ms(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Vs(t)&&!Vs(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Ic(Vs(t)?[]:{},t));if(!u){for(c in n)hu.call(s,t,c,`get`,n[c]);a=function(e){return Iu(e,s)||(o?t.p:t)}}}return fl(r,a)},Fl=function(e,t,n){var r=e.labels,i=ws,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Il=function(e,t,n){var r=e.vars,i=r[t],a=Cs,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&pc.length&&kc(),o&&(Cs=o),l=s?i.apply(c,s):i.call(c),Cs=a,l},Ll=function(e){return Uc(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Ss),e.progress()<1&&Il(e,`onInterrupt`),e},Rl,zl=[],Bl=function(e){if(e){if(e=!e.name&&e.default||e,Rs()||e.headless){var t=e.name,n=Ns(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:cc,render:Iu,add:hu,kill:Ru,modifier:Lu,rawVars:0},a={targetTest:0,get:0,getSetter:Mu,aliases:{},register:0};if(Ql(),e!==r){if(gc[t])return;Pc(r,Pc(Rc(e,i),a)),Ic(r.prototype,Ic(i,Rc(e,a))),gc[r.prop=t]=r,e.targetTest&&(yc.push(r),fc[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}sc(t,r),e.register&&e.register(td,r,Vu)}else zl.push(e)}},Vl=255,Hl={aqua:[0,Vl,Vl],lime:[0,Vl,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Vl],navy:[0,0,128],white:[Vl,Vl,Vl],olive:[128,128,0],yellow:[Vl,Vl,0],orange:[Vl,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Vl,0,0],pink:[Vl,192,203],cyan:[0,Vl,Vl],transparent:[Vl,Vl,Vl,0]},Ul=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Vl+.5|0},Wl=function(e,t,n){var r=e?Ps(e)?[e>>16,e>>8&Vl,e&Vl]:0:Hl.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Hl[e])r=Hl[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Vl,r&Vl,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Vl,e&Vl]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Ws),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Ul(s+1/3,i,a),r[1]=Ul(s,i,a),r[2]=Ul(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Gs),n&&r.length<4&&(r[3]=1),r}else r=e.match(Ws)||Hl.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Vl,a=r[1]/Vl,o=r[2]/Vl,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Gl=function(e){var t=[],n=[],r=-1;return e.split(ql).forEach(function(e){var i=e.match(Ks)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Kl=function(e,t,n){var r=``,i=(e+r).match(ql),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Wl(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Gl(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(ql,`1`).split(Ks),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(ql),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},ql=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Hl)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Jl=/hsl[a]?\(/,Yl=function(e){var t=e.join(` `),n;if(ql.lastIndex=0,ql.test(t))return n=Jl.test(t),e[1]=Kl(e[1],n),e[0]=Kl(e[0],n,Gl(e[1])),!0},Xl,Zl=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){rc&&(!$s&&Rs()&&(Qs=$s=window,ec=Qs.document||{},tc.gsap=td,(Qs.gsapVersions||(Qs.gsapVersions=[])).push(td.version),ic(nc||Qs.GreenSockGlobals||!Qs.gsap&&Qs||{}),zl.forEach(Bl)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Xl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Xl=0,l=cc},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Ql(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),Ql=function(){return!Xl&&Zl.wake()},$l={},eu=/^[\d.\-M][\d.\-,\s]/,tu=/["']/g,nu=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(tu,``).trim():+c,r=s.substr(o+1).trim();return t},ru=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},iu=function(e){var t=(e+``).split(`(`),n=$l[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[nu(t[1])]:ru(e).split(`,`).map(Mc)):$l._CE&&eu.test(e)?$l._CE(``,e):n},au=function(e){return function(t){return 1-e(1-t)}},ou=function(e,t){return e&&(Ns(e)?e:$l[e]||iu(e))||t},su=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return wc(e,function(e){for(var t in $l[e]=tc[e]=i,$l[a=e.toLowerCase()]=n,i)$l[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=$l[e+`.`+t]=i[t]}),i},cu=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},lu=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Es*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*js((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:cu(s);return a=Es/a,c.config=function(n,r){return e(t,n,r)},c},uu=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:cu(r);return i.config=function(n){return e(t,n)},i};wc(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;su(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),$l.Linear.easeNone=$l.none=$l.Linear.easeIn,su(`Elastic`,lu(`in`),lu(`out`),lu()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};su(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),su(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),su(`Circ`,function(e){return-(ks(1-e*e)-1)}),su(`Sine`,function(e){return e===1?1:-As(e*Ds)+1}),su(`Back`,uu(`in`),uu(`out`),uu()),$l.SteppedEase=$l.steps=tc.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-Ts;return function(e){return((r*pl(0,a,e)|0)+i)*n}}},bs.ease=$l[`quad.out`],wc(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return bc+=e+`,`+e+`Params,`});var du=function(e,t){this.id=Os++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Cc,this.set=t?t.getSetter:Mu},fu=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,sl(this,+e.duration,1,1),this.data=e.data,Cs&&(this._ctx=Cs,Cs.data.push(this)),Xl||Zl.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,sl(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Ql(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Qc(this,e),!n._dp||n.parent||$c(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&el(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===Ts||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),jc(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Jc(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Jc(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Yc(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-Ts?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Xc(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-Ts?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(pl(-Math.abs(this._delay),i,n),t!==!1),Zc(this),Gc(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ql(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==Ts,r;if(n)for(this._tTime-=Ts,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+Ts){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Ec(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&el(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Ls(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Xc(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=dc);var t=Ss;return Ss=e,Ac(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),Ss=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,cl(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,cl(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(ul(this,e),Ls(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Ls(t)),this._dur||(this._zTime=-Ts),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-Ts:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ts,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-Ts)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Ns(e)?e:Nc,a=function(){var e=t.then;t.then=null,n&&n(),Ns(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Ll(this)},e}();Pc(fu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ts,_prom:0,_ps:!1,_rts:1});var pu=function(e){vs(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Ls(t.sortChildren),Zs&&el(t.parent||Zs,_s(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&tl(_s(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return dl(0,arguments,this),this},n.from=function(e,t,n){return dl(1,arguments,this),this},n.fromTo=function(e,t,n,r){return dl(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,zc(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Du(e,t,ul(this,n),1),this},n.call=function(e,t,n){return el(this,Du.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Du(e,n,ul(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,zc(n).immediateRender=Ls(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,zc(r).immediateRender=Ls(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Ec(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Zs&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Ec(o%f),o===i?(d=this._repeat,c=a):(_=Ec(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Yc(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Ec(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Il(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=ol(this,Ec(r),Ec(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Il(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-Ts);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||Ss&&Ac(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-Ts:Ts);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-Ts)._zTime=c>=r?1:-1,this._ts))return this._start=g,Zc(this),this.render(e,t,n);this._onUpdate&&!t&&Il(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Uc(this,1),t||e<0&&!r||!o&&!r&&i||(Il(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Ps(t)||(t=ul(this,t,e)),!(e instanceof fu)){if(Vs(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Ms(e))return this.addLabel(e,t);if(Ns(e))e=Du.delayedCall(0,e);else return this}return this===e?this:el(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-ws);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Du?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Ms(e)?this.removeLabel(e):Ns(e)?this.killTweensOf(e):(e.parent===this&&Hc(this,e),e===this._recent&&(this._recent=this._last),Wc(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ec(Zl.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=ul(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Du.delayedCall(0,t||cc,n);return r.data=`isPause`,this._hasPause=1,el(this,r,ul(this,e))},n.removePause=function(e){var t=this._first;for(e=ul(this,e);t;)t._start===e&&t.data===`isPause`&&Uc(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)vu!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=yl(e),i=this._first,a=Ps(t),o;i;)i instanceof Du?Oc(i._targets,r)&&(a?(!vu||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=ul(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Du.to(n,Pc({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||Ts,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&sl(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Pc({startAt:{time:ul(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Fl(this,ul(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Fl(this,ul(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+Ts)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Ec(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Wc(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Wc(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=ws,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,el(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Ec(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;sl(n,n===Zs&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Zs._ts&&(jc(Zs,Xc(e,Zs)),hc=Zl.frame),Zl.frame>=vc){vc+=ys.autoSleep||120;var t=Zs._first;if((!t||!t._ts)&&ys.autoSleep&&Zl._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Zl.sleep()}}},t}(fu);Pc(pu.prototype,{_lock:0,_hasPause:0,_forcing:0});var mu=function(e,t,n,r,i,a,o){var s=new Vu(this._pt,e,t,0,1,Fu,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Ml(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(qs)||[];u=qs.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Dc(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=qs.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Js.test(r)||g)&&(s.e=0),this._pt=s,s},hu=function(e,t,n,r,i,a,o,s,c,l){Ns(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Ns(u)?c?e[t.indexOf(`set`)||!Ns(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Ns(u)?c?Au:ku:Ou,p;if(Ms(r)&&(~r.indexOf(`random(`)&&(r=Ml(r)),r.charAt(1)===`=`&&(p=Dc(d,r)+(ml(d)||0),(p||p===0)&&(r=p))),!l||d!==r||yu)return!isNaN(d*r)&&r!==``?(p=new Vu(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Pu:Nu,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&ac(t,r),mu.call(this,e,t,d,r,f,s||ys.stringFilter,c))},gu=function(e,t,n,r,i){if(Ns(e)&&(e=wu(e,i,t,n,r)),!Is(e)||e.style&&e.nodeType||Vs(e)||Bs(e))return Ms(e)?wu(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=wu(e[o],i,t,n,r);return a},_u=function(e,t,n,r,i,a){var o,s,c,l;if(gc[e]&&(o=new gc[e]).init(i,o.rawVars?t[e]:gu(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Vu(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Rl))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},vu,yu,bu=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!xs,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,ee,N;if(!b||f&&a||(a=`none`),t._ease=ou(a,bs.ease),t._rEase=x&&(ou(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?Sc(g[0]).harness:0,ee=k&&i[k.prop],S=Rc(i,fc),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?uc:lc),h._lazy=0),o){if(Uc(t._startAt=Du.set(g,Pc({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Ls(c),startAt:null,delay:0,onUpdate:l&&function(){return Il(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Ss||!s&&!p)&&t._startAt.revert(uc),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Pc({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Ls(c),immediateRender:s,stagger:0,parent:_},S),ee&&(w[k.prop]=ee),Uc(t._startAt=Du.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Ss?t._startAt.revert(uc):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,Ts,Ts);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Ls(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||xc(g)[C]._gsap,t._ptLookup[C]=j={},mc[O.id]&&pc.length&&kc(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,ee||S,t,M,v)!==!1&&(t._pt=T=new Vu(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||ee)for(w in S)gc[w]&&(A=_u(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=hu.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(vu=t,Zs.killTweensOf(E,j,t.globalTime(n)),N=!t.parent,vu=0),t._pt&&c&&(mc[O.id]=1)}D&&Bu(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!N,f&&n<=0&&b.render(ws,!0,!0)},xu=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return yu=1,e.vars[t]=`+=0`,bu(e,o),yu=0,s?oc(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Tc(n)+ml(u.e)),u.b&&(u.b=l.s+ml(u.b))},Su=function(e,t){var n=e[0]?Sc(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Ic({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Cu=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Vs(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},wu=function(e,t,n,r,i){return Ns(e)?e.call(t,n,r,i):Ms(e)&&~e.indexOf(`random(`)?Ml(e):e},Tu=bc+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Eu={};wc(Tu+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Eu[e]=1}),Tu=Tu.split(`,`);var Du=function(e){vs(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:zc(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Zs,g=(Vs(t)||Bs(t)?Ps(t[0]):`length`in n)?[t]:yl(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?xc(g):oc(`GSAP target `+t+` not found. https://gsap.com`,!ys.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||zs(s)||zs(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new pu({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=_s(a),_._start=0,u||zs(s)||zs(c)){if(b=g.length,C=u&&Sl(u),Is(u))for(x in u)~Tu.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Rc(n,Eu),y.stagger=0,T&&(y.easeReverse=T),w&&Ic(y,w),S=g[v],y.duration=+wu(s,_s(a),v,S,g),y.delay=(+wu(c,_s(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=$l.none;_.duration()?s=c=0:a.timeline=0}else if(f){zc(Pc(_.vars.defaults,{ease:`none`})),_._ease=ou(f.ease||n.ease||`none`);var E=0,D,O,k;if(Vs(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||Cu(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!xs&&(vu=_s(a),Zs.killTweensOf(g),vu=0),el(h,_s(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Ec(h._time)&&Ls(l)&&qc(_s(a))&&h.data!==`nested`)&&(a._tTime=-Ts,a.render(Math.max(0,-c)||0)),m&&tl(_s(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-Ts&&!o?i:e<Ts?0:e,c,l,u,d,f,p,m,h;if(!a)al(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Ec(s%d),s===i?(u=this._repeat,c=a):(f=Ec(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Yc(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Ec(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(nl(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Il(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Kc(this,e,t,n),Il(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Il(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&Kc(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Uc(this,1),!t&&(!o||r)&&(s||r||p)&&(Il(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Xl||Zl.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||bu(this,a),o=this._ease(a/this._dur),xu(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Qc(this,0),this.parent||Vc(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Ll(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ss),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,vu&&vu.vars.overwrite!==!0)._first||Ll(this),this.parent&&n!==this.timeline.totalDuration()&&sl(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?yl(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Bc(r,i))return t===`all`&&(this._pt=0),Ll(this);for(s=this._op=this._op||[],t!==`all`&&(Ms(t)&&(d={},wc(t,function(e){return d[e]=1}),t=d),t=Su(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||Hc(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Ll(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return dl(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return dl(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Zs.killTweensOf(e,t,n)},t}(fu);Pc(Du.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),wc(`staggerTo,staggerFrom,staggerFromTo`,function(e){Du[e]=function(){var t=new pu,n=gl.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Ou=function(e,t,n){return e[t]=n},ku=function(e,t,n){return e[t](n)},Au=function(e,t,n,r){return e[t](r.fp,n)},ju=function(e,t,n){return e.setAttribute(t,n)},Mu=function(e,t){return Ns(e[t])?ku:Fs(e[t])&&e.setAttribute?ju:Ou},Nu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Pu=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Fu=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Iu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Lu=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Ru=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Hc(this,t,`_pt`):t.dep||(n=1),t=r;return!n},zu=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Bu=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Vu=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Nu,this.d=o||this,this.set=s||Ou,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=zu,this.m=e,this.mt=n,this.tween=t},e}();wc(bc+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return fc[e]=1}),tc.TweenMax=tc.TweenLite=Du,tc.TimelineLite=tc.TimelineMax=pu,Zs=new pu({sortChildren:!1,defaults:bs,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),ys.stringFilter=Yl;var Hu=[],Uu={},Wu=[],Gu=0,Ku=0,qu=function(e){return(Uu[e]||Wu).map(function(e){return e()})},Ju=function(){var e=Date.now(),t=[];e-Gu>2&&(qu(`matchMediaInit`),Hu.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Qs.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),qu(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Gu=e,qu(`matchMedia`))},Yu=function(){function e(e,t){this.selector=t&&bl(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Ku++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Ns(e)&&(n=t,t=e,e=Ns);var r=this,i=function(){var e=Cs,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=bl(n)),Cs=r,a=t.apply(r,arguments),Ns(a)&&r._r.push(a),Cs=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Ns?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=Cs;Cs=null,e(this),Cs=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Du&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof pu?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Du)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Hu.length;r--;)Hu[r].id===this.id&&Hu.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(Ju):e.removeEventListener(`change`,Ju)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),Xu=function(){function e(e){this.contexts=[],this.scope=e,Cs&&Cs.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Is(e)||(e={matches:e});var r=new Yu(0,n||this.scope),i=r.conditions={},a,o,s;for(o in Cs&&!r.selector&&(r.selector=Cs.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Qs.matchMedia(e[o]),a&&(Hu.indexOf(r)<0&&Hu.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Ju):a.addEventListener(`change`,Ju),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Zu={registerPlugin:function(){[...arguments].forEach(function(e){return Bl(e)})},timeline:function(e){return new pu(e)},getTweensOf:function(e,t){return Zs.getTweensOf(e,t)},getProperty:function(e,t,n,r){Ms(e)&&(e=yl(e)[0]);var i=Sc(e||{}).get,a=n?Nc:Mc;return n===`native`&&(n=``),e&&(t?a((gc[t]&&gc[t].get||i)(e,t,n,r)):function(t,n,r){return a((gc[t]&&gc[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=yl(e),e.length>1){var r=e.map(function(e){return td.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=gc[t],o=Sc(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Rl._pt=0,r.init(e,n?t+n:t,Rl,0,[e]),r.render(1,r),Rl._pt&&Iu(1,Rl)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=td.to(e,Pc((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Zs.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ou(e.ease,bs.ease)),Lc(bs,e||{})},config:function(e){return Lc(ys,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!gc[e]&&!tc[e]&&oc(t+` effect requires `+e+` plugin.`)}),_c[t]=function(e,t,r){return n(yl(e),Pc(t||{},i),r)},a&&(pu.prototype[t]=function(e,n,r){return this.add(_c[t](e,Is(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){$l[e]=ou(t)},parseEase:function(e,t){return arguments.length?ou(e,t):$l},getById:function(e){return Zs.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new pu(e),r,i;for(n.smoothChildTiming=Ls(e.smoothChildTiming),Zs.remove(n),n._dp=0,n._time=n._tTime=Zs._time,r=Zs._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Du&&r.vars.onComplete===r._targets[0]))&&el(n,r,r._start-r._delay),r=i;return el(Zs,n,0),n},context:function(e,t){return e?new Yu(e,t):Cs},matchMedia:function(e){return new Xu(e)},matchMediaRefresh:function(){return Hu.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Ju()},addEventListener:function(e,t){var n=Uu[e]||(Uu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Uu[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Al,wrapYoyo:jl,distribute:Sl,random:Tl,snap:wl,normalize:Ol,getUnit:ml,clamp:hl,splitColor:Wl,toArray:yl,selector:bl,mapRange:Nl,pipe:El,unitize:Dl,interpolate:Pl,shuffle:xl},install:ic,effects:_c,ticker:Zl,updateRoot:pu.updateRoot,plugins:gc,globalTimeline:Zs,core:{PropTween:Vu,globals:sc,Tween:Du,Timeline:pu,Animation:fu,getCache:Sc,_removeLinkedListItem:Hc,reverting:function(){return Ss},context:function(e){return e&&Cs&&(Cs.data.push(e),e._ctx=Cs),Cs},suppressOverwrites:function(e){return xs=e}}};wc(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Zu[e]=Du[e]}),Zl.add(pu.updateRoot),Rl=Zu.to({},{duration:0});var Qu=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},$u=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Qu(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},ed=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Ms(n)&&(r={},wc(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}$u(e,n)}}}},td=Zu.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Ss?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ed(`roundProps`,Cl),ed(`modifiers`),ed(`snap`,wl))||Zu;Du.version=pu.version=td.version=`3.15.1`,rc=1,Rs()&&Ql(),$l.Power0,$l.Power1,$l.Power2,$l.Power3,$l.Power4,$l.Linear,$l.Quad,$l.Cubic,$l.Quart,$l.Quint,$l.Strong,$l.Elastic,$l.Back,$l.SteppedEase,$l.Bounce,$l.Sine,$l.Expo,$l.Circ;var nd,rd,id,ad,od,sd,cd,ld=function(){return typeof window<`u`},ud={},dd=180/Math.PI,fd=Math.PI/180,pd=Math.atan2,md=1e8,hd=/([A-Z])/g,gd=/(left|right|width|margin|padding|x)/i,_d=/[\s,\(]\S/,vd={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},yd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},bd=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},xd=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Sd=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Cd=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},wd=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Td=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Ed=function(e,t,n){return e.style[t]=n},Dd=function(e,t,n){return e.style.setProperty(t,n)},Od=function(e,t,n){return e._gsap[t]=n},kd=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Ad=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},jd=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Md=`transform`,Nd=Md+`Origin`,Pd=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in ud&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=vd[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=$d(i,e)}):this.tfm[t]=o.x?o[t]:$d(i,t),t===Nd&&(this.tfm.zOrigin=o.zOrigin);else return vd.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Md)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Nd,n,``)),t=Md}(a||n)&&this.props.push(t,n,a[t])},Fd=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Id=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(hd,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=cd(),i&&i.isStart||n[Md]||(Fd(n),r.zOrigin&&n[Nd]&&(n[Nd]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Ld=function(e,t){var n={target:e,props:[],revert:Id,save:Pd};return e._gsap||td.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Rd,zd=function(e,t){var n=rd.createElementNS?rd.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):rd.createElement(e);return n&&n.style?n:rd.createElement(e)},Bd=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(hd,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Hd(n)||n,1)||``},Vd=`O,Moz,ms,Ms,Webkit`.split(`,`),Hd=function(e,t,n){var r=(t||od).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Vd[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Vd[i]:``)+e},Ud=function(){ld()&&window.document&&(nd=window,rd=nd.document,id=rd.documentElement,od=zd(`div`)||{style:{}},zd(`div`),Md=Hd(Md),Nd=Md+`Origin`,od.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Rd=!!Hd(`perspective`),cd=td.core.reverting,ad=1)},Wd=function(e){var t=e.ownerSVGElement,n=zd(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),id.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),id.removeChild(n),i},Gd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Kd=function(e){var t,n;try{t=e.getBBox()}catch{t=Wd(e),n=1}return t&&(t.width||t.height)||n||(t=Wd(e)),t&&!t.width&&!t.x&&!t.y?{x:+Gd(e,[`x`,`cx`,`x1`])||0,y:+Gd(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},qd=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Kd(e))},Jd=function(e,t){if(t){var n=e.style,r;t in ud&&t!==Nd&&(t=Md),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(hd,`-$1`).toLowerCase())):n.removeAttribute(t)}},Yd=function(e,t,n,r,i,a){var o=new Vu(e._pt,t,n,0,1,a?Td:wd);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Xd={deg:1,rad:1,turn:1},Zd={grid:1,flex:1},Qd=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=od.style,c=gd.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Xd[i]||Xd[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&qd(t),(p||o===`%`)&&(ud[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Tc(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==rd&&h.appendChild||(h=rd.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Zl.time&&!g.uncache)return Tc(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Jd(t,n)}else(p||o===`%`)&&!Zd[Bd(h,`display`)]&&(s.position=Bd(t,`position`)),h===t&&(s.position=`static`),h.appendChild(od),m=od[u],h.removeChild(od),s.position=`absolute`;return c&&p&&(g=Sc(h),g.time=Zl.time,g.width=h[u]),Tc(f?m*a/d:m&&a?d/m*a:0)},$d=function(e,t,n,r){var i;return ad||Ud(),t in vd&&t!==`transform`&&(t=vd[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),ud[t]&&t!==`transform`?(i=ff(e,r),i=t===`transformOrigin`?i.svg?i.origin:pf(Bd(e,Nd))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=af[t]&&af[t](e,t,n)||Bd(e,t)||Cc(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Qd(e,t,i,n)+n:i},ef=function(e,t,n,r){if(!n||n===`none`){var i=Hd(t,e,1),a=i&&Bd(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Bd(e,`borderTopColor`))}var o=new Vu(this._pt,e.style,t,0,1,Fu),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Bd(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Bd(e,t)||r,m?e.style[t]=m:Jd(e,t)),l=[n,r],Yl(l),n=l[0],r=l[1],d=n.match(Ks)||[],b=r.match(Ks)||[],b.length){for(;u=Ks.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Dc(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Ks.lastIndex-v.length,v||(v=v||ys.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Qd(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Td:wd;return Js.test(r)&&(o.e=0),this._pt=o,o},tf={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},nf=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=tf[n]||n,t[1]=tf[r]||r,t.join(` `)},rf=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],ud[o]&&(s=1,o=o===`transformOrigin`?Nd:Md),Jd(n,o);s&&(Jd(n,Md),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,ff(n,1),a.uncache=1,Fd(r)))}},af={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Vu(e._pt,t,n,0,0,rf);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},of=[1,0,0,1,0,0],sf={},cf=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},lf=function(e){var t=Bd(e,Md);return cf(t)?of:t.substr(7).match(Gs).map(Tc)},uf=function(e,t){var n=e._gsap||Sc(e),r=e.style,i=lf(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?of:i):(i===of&&!e.offsetParent&&e!==id&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,id.appendChild(e)),i=lf(e),s?r.display=s:Jd(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):id.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},df=function(e,t,n,r,i,a){var o=e._gsap,s=i||uf(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==of&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Kd(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Nd]=`0px 0px`,a&&(Yd(a,o,`xOrigin`,c,y),Yd(a,o,`yOrigin`,l,b),Yd(a,o,`xOffset`,u,o.xOffset),Yd(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},ff=function(e,t){var n=e._gsap||new du(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Bd(e,Nd)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,ee,N,P,te,ne,re,ie,F;return n.svg=!!(e.getCTM&&qd(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Md]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Md]===`none`?``:s[Md])),r.scale=r.rotate=r.translate=`none`),S=uf(e,n.svg),n.svg&&(n.uncache?(ee=e.getBBox(),c=n.xOrigin-ee.x+`px `+(n.yOrigin-ee.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),df(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==of&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?pd(D,E)*dd:0,_=O||k?pd(O,k)*dd+m:0,_&&(p*=Math.abs(Math.cos(_*fd))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(F=S[6],re=S[7],P=S[8],te=S[9],ne=S[10],ie=S[11],l=S[12],u=S[13],d=S[14],C=pd(F,ne),h=C*dd,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+P*T,ee=j*w+te*T,N=F*w+ne*T,P=A*-T+P*w,te=j*-T+te*w,ne=F*-T+ne*w,ie=re*-T+ie*w,A=M,j=ee,F=N),C=pd(-O,ne),g=C*dd,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-P*T,ee=D*w-te*T,N=O*w-ne*T,ie=k*T+ie*w,E=M,D=ee,O=N),C=pd(D,E),m=C*dd,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,ee=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=ee),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Tc(Math.sqrt(E*E+D*D+O*O)),p=Tc(Math.sqrt(j*j+F*F)),C=pd(A,j),_=Math.abs(C)>2e-4?C*dd:0,y=ie?1/(ie<0?-ie:ie):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!cf(Bd(e,Md)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Tc(f),n.scaleY=Tc(p),n.rotation=Tc(m)+o,n.rotationX=Tc(h)+o,n.rotationY=Tc(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Nd]=pf(c)),n.xOffset=n.yOffset=0,n.force3D=ys.force3D,n.renderTransform=n.svg?bf:Rd?yf:hf,n.uncache=0,n},pf=function(e){return(e=e.split(` `))[0]+` `+e[1]},mf=function(e,t,n){var r=ml(t);return Tc(parseFloat(t)+parseFloat(Qd(e,`x`,n+`px`,r)))+r},hf=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,yf(e,t)},gf=`0deg`,_f=`0px`,vf=`) `,yf=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==gf||l!==gf)){var x=parseFloat(l)*fd,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*fd,w=Math.cos(x),a=mf(_,a,S*w*-v),o=mf(_,o,-Math.sin(x)*-v),s=mf(_,s,C*w*-v+v)}h!==_f&&(y+=`perspective(`+h+vf),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==_f||o!==_f||s!==_f)&&(y+=s!==_f||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+vf),c!==gf&&(y+=`rotate(`+c+vf),l!==gf&&(y+=`rotateY(`+l+vf),u!==gf&&(y+=`rotateX(`+u+vf),(d!==gf||f!==gf)&&(y+=`skew(`+d+`, `+f+vf),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+vf),_.style[Md]=y||`translate(0, 0)`},bf=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=fd,c*=fd,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=fd,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Tc(b),x=Tc(x),S=Tc(S),C=Tc(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Qd(f,`x`,a,`px`),y=Qd(f,`y`,o,`px`)),(p||m||h||g)&&(v=Tc(v+p-(p*b+m*S)+h),y=Tc(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Tc(v+r/100*w.width),y=Tc(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Md]=w)},xf=function(e,t,n,r,i){var a=360,o=Ms(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?dd:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*md)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*md)%a-~~(s/a)*a)),e._pt=u=new Vu(e._pt,t,n,r,s,bd),u.e=c,u.u=`deg`,e._props.push(n),u},Sf=function(e,t){for(var n in t)e[n]=t[n];return e},Cf=function(e,t,n){var r=Sf({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Md]=t,o=ff(n,1),Jd(n,Md),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Md],a[Md]=t,o=ff(n,1),a[Md]=c),ud)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=ml(c),p=ml(l),u=f===p?parseFloat(c):Qd(n,s,c,p),d=parseFloat(l),e._pt=new Vu(e._pt,o,s,u,d-u,yd),e._pt.u=p||0,e._props.push(s));Sf(o,r)};wc(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});af[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return $d(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var wf={name:`css`,register:Ud,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in ad||Ud(),this.styles=this.styles||Ld(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(gc[m]&&_u(m,t,n,r,e,i)))){if(f=typeof l,p=af[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Ml(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,ql.lastIndex=0,ql.test(c)||(h=ml(c),g=ml(l),g?h!==g&&(c=Qd(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Ms(c)&&~c.indexOf(`random(`)&&(c=Ml(c)),ml(c+``)||c===`auto`||(c+=ys.units[m]||ml($d(e,m))||``),(c+``).charAt(1)===`=`&&(c=$d(e,m))):c=$d(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in vd&&(m===`autoAlpha`&&(d===1&&$d(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Yd(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=vd[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in ud){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Bd(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Bd(e,`perspective`),T?e.style.perspective=T:Jd(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||ff(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Vu(this._pt,o,Md,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Vu(this._pt,b,`scaleY`,b.scaleY,(_?Dc(b.scaleY,_+u):u)-b.scaleY||0,yd),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Nd,0,o[Nd]),l=nf(l),b.svg?df(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Yd(this,b,`zOrigin`,b.zOrigin,g),Yd(this,o,m,pf(c),pf(l)));continue}else if(m===`svgOrigin`){df(e,l,1,x,0,this);continue}else if(m in sf){xf(this,b,m,d,_?Dc(d,_+l):l);continue}else if(m===`smoothOrigin`){Yd(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){Cf(this,l,e);continue}}else m in o||(m=Hd(m)||m);if(v||(u||u===0)&&(d||d===0)&&!_d.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=ml(l)||(m in ys.units?ys.units[m]:h),h!==g&&(d=Qd(e,m,c,g)),this._pt=new Vu(this._pt,v?b:o,m,d,(_?Dc(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Cd:yd),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=Sd):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=xd);else if(m in o)ef.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){ac(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Bu(this)},render:function(e,t){if(t.tween._time||!cd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:$d,aliases:vd,getSetter:function(e,t,n){var r=vd[t];return r&&r.indexOf(`,`)<0&&(t=r),t in ud&&t!==Nd&&(e._gsap.x||$d(e,`x`))?n&&sd===n?t===`scale`?kd:Od:(sd=n||{})&&(t===`scale`?Ad:jd):e.style&&!Fs(e.style[t])?Ed:~t.indexOf(`-`)?Dd:Mu(e,t)},core:{_removeProperty:Jd,_getMatrix:uf}};td.utils.checkPrefix=Hd,td.core.getStyleSaver=Ld,(function(e,t,n,r){var i=wc(e+`,`+t+`,`+n,function(e){ud[e]=1});wc(t,function(e){ys.units[e]=`deg`,sf[e]=1}),vd[i[13]]=e+`,`+t,wc(r,function(e){var t=e.split(`:`);vd[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),wc(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){ys.units[e]=`px`}),td.registerPlugin(wf);var Tf=td.registerPlugin(wf)||td;Tf.core.Tween;function Ef(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function Df(e,t,n){return t&&Ef(e.prototype,t),n&&Ef(e,n),e}var Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf=function(){return Of||typeof window<`u`&&(Of=window.gsap)&&Of.registerPlugin&&Of},Hf=1,Uf=[],Wf=[],Gf=[],Kf=Date.now,qf=function(e,t){return t},Jf=function(){var e=If.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Wf),r.push.apply(r,Gf),Wf=n,Gf=r,qf=function(e,n){return t[e](n)}},Yf=function(e,t){return~Gf.indexOf(e)&&Gf[Gf.indexOf(e)+1][t]},Xf=function(e){return!!~Lf.indexOf(e)},Zf=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},Qf=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},$f=`scrollLeft`,ep=`scrollTop`,tp=function(){return Rf&&Rf.isPressed||Wf.cache++},np=function(e,t){var n=function n(r){if(r||r===0){Hf&&Af.history.scrollRestoration!==`manual`&&(Af.history.scrollRestoration=`manual`);var i=Rf&&Rf.isPressed;r=n.v=Math.round(r)||(Rf&&Rf.iOS?1:0),e(r),n.cacheID=Wf.cache,i&&qf(`ss`,r)}else(t||Wf.cache!==n.cacheID||qf(`ref`))&&(n.cacheID=Wf.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},rp={s:$f,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:np(function(e){return arguments.length?Af.scrollTo(e,ip.sc()):Af.pageXOffset||jf[$f]||Mf[$f]||Nf[$f]||0})},ip={s:ep,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:rp,sc:np(function(e){return arguments.length?Af.scrollTo(rp.sc(),e):Af.pageYOffset||jf[ep]||Mf[ep]||Nf[ep]||0})},ap=function(e,t){return(t&&t._ctx&&t._ctx.selector||Of.utils.toArray)(e)[0]||(typeof e==`string`&&Of.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},op=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},sp=function(e,t){var n=t.s,r=t.sc;Xf(e)&&(e=jf.scrollingElement||Mf);var i=Wf.indexOf(e),a=r===ip.sc?1:2;!~i&&(i=Wf.push(e)-1),Wf[i+a]||Zf(e,`scroll`,tp);var o=Wf[i+a],s=o||(Wf[i+a]=np(Yf(e,n),!0)||(Xf(e)?r:np(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=Of.getProperty(e,`scrollBehavior`)===`smooth`),s},cp=function(e,t,n){var r=e,i=e,a=Kf(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=Kf();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=Kf();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},lp=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},up=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},dp=function(){If=Of.core.globals().ScrollTrigger,If&&If.core&&Jf()},fp=function(e){return Of=e||Vf(),!kf&&Of&&typeof document<`u`&&document.body&&(Af=window,jf=document,Mf=jf.documentElement,Nf=jf.body,Lf=[Af,jf,Mf,Nf],Of.utils.clamp,Bf=Of.core.context||function(){},Ff=`onpointerenter`in Nf?`pointer`:`mouse`,Pf=pp.isTouch=Af.matchMedia&&Af.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in Af||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,zf=pp.eventTypes=(`ontouchstart`in Mf?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in Mf?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Hf=0},500),kf=1),If||dp(),kf};rp.op=ip,Wf.cache=0;var pp=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){kf||fp(Of)||console.warn(`Please gsap.registerPlugin(Observer)`),If||dp();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,ee=e.onGestureEnd,N=e.onWheel,P=e.onEnable,te=e.onDisable,ne=e.onClick,re=e.scrollSpeed,ie=e.capture,F=e.allowClicks,I=e.lockAxis,ae=e.onLockAxis;this.target=i=ap(i)||Mf,this.vars=e,u&&=Of.utils.toArray(u),t||=1e-9,n||=0,d||=1,re||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(Af.getComputedStyle(Nf).lineHeight)||22;var oe,se,ce,L,R,z,le,B=this,V=0,ue=0,de=e.passive||!s&&e.passive!==!1,H=sp(i,rp),fe=sp(i,ip),U=H(),pe=fe(),me=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&zf[0]===`pointerdown`,W=Xf(i),he=i.ownerDocument||jf,ge=[0,0,0],_e=[0,0,0],ve=0,ye=function(){return ve=Kf()},be=function(e,t){return(B.event=e)&&u&&op(e.target,u)||t&&me&&e.pointerType!==`touch`||A&&A(e,t)},G=function(){B._vx.reset(),B._vy.reset(),se.pause(),c&&c(B)},xe=function(){var e=B.deltaX=up(ge),n=B.deltaY=up(_e),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(B,e,n,ge,_e),r&&(v&&B.deltaX>0&&v(B),y&&B.deltaX<0&&y(B),S&&S(B),T&&B.deltaX<0!=V<0&&T(B),V=B.deltaX,ge[0]=ge[1]=ge[2]=0),i&&(x&&B.deltaY>0&&x(B),b&&B.deltaY<0&&b(B),C&&C(B),E&&B.deltaY<0!=ue<0&&E(B),ue=B.deltaY,_e[0]=_e[1]=_e[2]=0),(L||ce)&&(k&&k(B),ce&&=(p&&ce===1&&p(B),h&&h(B),0),L=!1),z&&!(z=!1)&&ae&&ae(B),R&&=(N(B),!1),oe=0},K=function(e,t,n){ge[n]+=e,_e[n]+=t,B._vx.update(e),B._vy.update(t),o?oe||=requestAnimationFrame(xe):xe()},Se=function(e,t){I&&!le&&(B.axis=le=Math.abs(e)>Math.abs(t)?`x`:`y`,z=!0),le!==`y`&&(ge[2]+=e,B._vx.update(e,!0)),le!==`x`&&(_e[2]+=t,B._vy.update(t,!0)),o?oe||=requestAnimationFrame(xe):xe()},Ce=function(e){if(!be(e,1)){e=lp(e,s);var t=e.clientX,r=e.clientY,i=t-B.x,a=r-B.y,o=B.isDragging;B.x=t,B.y=r,(o||(i||a)&&(Math.abs(B.startX-t)>=n||Math.abs(B.startY-r)>=n))&&(ce||=o?2:1,o||(B.isDragging=!0),Se(i,a))}},q=B.onPress=function(e){be(e,1)||e&&e.button||(B.axis=le=null,se.pause(),B.isPressed=!0,e=lp(e),V=ue=0,B.startX=B.x=e.clientX,B.startY=B.y=e.clientY,B._vx.reset(),B._vy.reset(),Zf(j?i:he,zf[1],Ce,de,!0),B.deltaX=B.deltaY=0,g&&g(B))},we=B.onRelease=function(e){if(!be(e,1)){Qf(j?i:he,zf[1],Ce,!0);var t=!isNaN(B.y-B.startY),n=B.isDragging,r=n&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),a=lp(e);!r&&t&&(B._vx.reset(),B._vy.reset(),s&&F&&Of.delayedCall(.08,function(){if(Kf()-ve>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(he.createEvent){var t=he.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,Af,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,c&&n&&!j&&se.restart(!0),ce&&xe(),m&&n&&m(B),_&&_(B,r)}},J=function(e){return e.touches&&e.touches.length>1&&(B.isGesturing=!0)&&M(e,B.isDragging)},Te=function(){return(B.isGesturing=!1)||ee(B)},Y=function(e){if(!be(e)){var t=H(),n=fe();K((t-U)*re,(n-pe)*re,1),U=t,pe=n,c&&se.restart(!0)}},Ee=function(e){if(!be(e)){e=lp(e,s),N&&(R=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?Af.innerHeight:1)*d;K(e.deltaX*t,e.deltaY*t,0),c&&!j&&se.restart(!0)}},De=function(e){if(!be(e)){var t=e.clientX,n=e.clientY,r=t-B.x,i=n-B.y;B.x=t,B.y=n,L=!0,c&&se.restart(!0),(r||i)&&Se(r,i)}},X=function(e){B.event=e,D(B)},Oe=function(e){B.event=e,O(B)},ke=function(e){return be(e)||lp(e,s)&&ne(B)};se=B._dc=Of.delayedCall(l||.25,G).pause(),B.deltaX=B.deltaY=0,B._vx=cp(0,50,!0),B._vy=cp(0,50,!0),B.scrollX=H,B.scrollY=fe,B.isDragging=B.isGesturing=B.isPressed=!1,Bf(this),B.enable=function(e){return B.isEnabled||(Zf(W?he:i,`scroll`,tp),r.indexOf(`scroll`)>=0&&Zf(W?he:i,`scroll`,Y,de,ie),r.indexOf(`wheel`)>=0&&Zf(i,`wheel`,Ee,de,ie),(r.indexOf(`touch`)>=0&&Pf||r.indexOf(`pointer`)>=0)&&(Zf(i,zf[0],q,de,ie),Zf(he,zf[2],we),Zf(he,zf[3],we),F&&Zf(i,`click`,ye,!0,!0),ne&&Zf(i,`click`,ke),M&&Zf(he,`gesturestart`,J),ee&&Zf(he,`gestureend`,Te),D&&Zf(i,Ff+`enter`,X),O&&Zf(i,Ff+`leave`,Oe),k&&Zf(i,Ff+`move`,De)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=L=ce=!1,B._vx.reset(),B._vy.reset(),U=H(),pe=fe(),e&&e.type&&q(e),P&&P(B)),B},B.disable=function(){B.isEnabled&&(Uf.filter(function(e){return e!==B&&Xf(e.target)}).length||Qf(W?he:i,`scroll`,tp),B.isPressed&&(B._vx.reset(),B._vy.reset(),Qf(j?i:he,zf[1],Ce,!0)),Qf(W?he:i,`scroll`,Y,ie),Qf(i,`wheel`,Ee,ie),Qf(i,zf[0],q,ie),Qf(he,zf[2],we),Qf(he,zf[3],we),Qf(i,`click`,ye,!0),Qf(i,`click`,ke),Qf(he,`gesturestart`,J),Qf(he,`gestureend`,Te),Qf(i,Ff+`enter`,X),Qf(i,Ff+`leave`,Oe),Qf(i,Ff+`move`,De),B.isEnabled=B.isPressed=B.isDragging=!1,te&&te(B))},B.kill=B.revert=function(){B.disable();var e=Uf.indexOf(B);e>=0&&Uf.splice(e,1),Rf===B&&(Rf=0)},Uf.push(B),j&&Xf(i)&&(Rf=B),B.enable(f)},Df(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();pp.version=`3.15.1`,pp.create=function(e){return new pp(e)},pp.register=fp,pp.getAll=function(){return Uf.slice()},pp.getById=function(e){return Uf.filter(function(t){return t.vars.id===e})[0]},Vf()&&Of.registerPlugin(pp);var mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,Vp,Hp,Up,Wp,Gp,Kp,qp,Jp=1,Yp=Date.now,Xp=Yp(),Zp=0,Qp=0,$p=function(e,t,n){var r=hm(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},em=function(e,t){return t&&(!hm(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},tm=function e(){return Qp&&requestAnimationFrame(e)},nm=function(){return Dp=1},rm=function(){return Dp=0},im=function(e){return e},am=function(e){return Math.round(e*1e5)/1e5||0},om=function(){return typeof window<`u`},sm=function(){return mp||om()&&(mp=window.gsap)&&mp.registerPlugin&&mp},cm=function(e){return!!~bp.indexOf(e)},lm=function(e){return(e===`Height`?Wp:gp[`inner`+e])||vp[`client`+e]||yp[`client`+e]},um=function(e){return Yf(e,`getBoundingClientRect`)||(cm(e)?function(){return Lh.width=gp.innerWidth,Lh.height=Wp,Lh}:function(){return Bm(e)})},dm=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=Yf(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?lm(i):e[`client`+i])||0}},fm=function(e,t){return!t||~Gf.indexOf(e)?um(e):function(){return Lh}},pm=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=Yf(e,n))?a()-um(e)()[i]:cm(e)?(vp[n]||yp[n])-lm(r):e[n]-e[`offset`+r])},mm=function(e,t){for(var n=0;n<Mp.length;n+=3)(!t||~t.indexOf(Mp[n+1]))&&e(Mp[n],Mp[n+1],Mp[n+2])},hm=function(e){return typeof e==`string`},gm=function(e){return typeof e==`function`},_m=function(e){return typeof e==`number`},vm=function(e){return typeof e==`object`},ym=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},bm=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},xm=Math.abs,Sm=`left`,Cm=`top`,wm=`right`,Tm=`bottom`,Em=`width`,Dm=`height`,Om=`Right`,km=`Left`,Am=`Top`,jm=`Bottom`,Mm=`padding`,Nm=`margin`,Pm=`Width`,Fm=`Height`,Im=`px`,Lm=function(e){return gp.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Rm=function(e){var t=Lm(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},zm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Bm=function(e,t){var n=t&&Lm(e)[Op]!==`matrix(1, 0, 0, 1, 0, 0)`&&mp.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Vm=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Hm=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Um=function(e){return function(t){return mp.utils.snap(Hm(e),t)}},Wm=function(e){var t=mp.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},Gm=function(e){return function(t,n){return Wm(Hm(e))(t,n.direction)}},Km=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},qm=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},Jm=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ym=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},Xm={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},Zm={toggleActions:`play`,anticipatePin:0},Qm={top:0,left:0,center:.5,bottom:1,right:1},$m=function(e,t){if(hm(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Qm?Qm[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},eh=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=_p.createElement(`div`),m=cm(n)||Yf(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?yp:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===ip?wm:Tm)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],th(p,0,r,_),p},th=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+Pm]=1,i[`border`+o+Pm]=0,i[n.p]=t+`px`,mp.set(e,i)},nh=[],rh={},ih,ah=function(){return Yp()-Zp>34&&(ih||=requestAnimationFrame(Oh))},oh=function(){(!Ip||!Ip.isPressed||Ip.startX>yp.clientWidth)&&(Wf.cache++,Ip?ih||=requestAnimationFrame(Oh):Oh(),Zp||fh(`scrollStart`),Zp=Yp())},sh=function(){zp=gp.innerWidth,Rp=gp.innerHeight},ch=function(e){Wf.cache++,(e===!0||!Ep&&!Fp&&!_p.fullscreenElement&&!_p.webkitFullscreenElement&&(!Lp||zp!==gp.innerWidth||Math.abs(gp.innerHeight-Rp)>gp.innerHeight*.25))&&xp.restart(!0)},lh={},uh=[],dh=function e(){return Jm(Wh,`scrollEnd`,e)||wh(!0)},fh=function(e){return lh[e]&&lh[e].map(function(e){return e()})||uh},ph=[],mh=function(e){for(var t=0;t<ph.length;t+=5)(!e||ph[t+4]&&ph[t+4].query===e)&&(ph[t].style.cssText=ph[t+1],ph[t].getBBox&&ph[t].setAttribute(`transform`,ph[t+2]||``),ph[t+3].uncache=1)},hh=function(){Wf.cache++,Wf.forEach(function(e){return gm(e)&&(e.rec=e())})},gh=function(e,t){var n;for(kp=0;kp<nh.length;kp++)n=nh[kp],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Gp=!0,t&&mh(t),t||fh(`revert`)},_h=function(e,t){Wf.cache++,(t||!vh)&&Wf.forEach(function(e){return gm(e)&&e.cacheID++&&(e.rec=0)}),hm(e)&&(Hp=e,gp.history.scrollRestoration!==e&&(gp.history.scrollRestoration=e))},vh,yh=0,bh,xh=function(){if(bh!==yh){var e=bh=yh;requestAnimationFrame(function(){return e===yh&&wh(!0)})}},Sh=function(){yp.appendChild(Up),Wp=!Ip&&Up.offsetHeight||gp.innerHeight,yp.removeChild(Up)},Ch=function(e){return Sp(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},wh=function(e,t){if(vp=_p.documentElement,yp=_p.body,bp=[gp,_p,vp,yp],Zp&&!e&&!Gp)qm(Wh,`scrollEnd`,dh);else{Sh(),vh=Wh.isRefreshing=!0,Gp||hh();var n=fh(`refreshInit`);Np&&Wh.sort(),t||gh(),Wf.forEach(function(e){gm(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),nh.slice(0).forEach(function(e){return e.refresh()}),Gp=!1,nh.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),Kp=1,Ch(!0),nh.forEach(function(e){var t=pm(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),Ch(!1),Kp=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),Wf.forEach(function(e){gm(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),_h(Hp,1),xp.pause(),yh++,vh=2,Oh(2),nh.forEach(function(e){return gm(e.vars.onRefresh)&&e.vars.onRefresh(e)}),vh=Wh.isRefreshing=!1,fh(`refresh`)}},Th=0,Eh=1,Dh,Oh=function(e){if(e===2||!vh&&!Gp){Wh.isUpdating=!0,Dh&&Dh.update(0);var t=nh.length,n=Yp(),r=n-Xp>=50,i=t&&nh[0].scroll();if(Eh=Th>i?-1:1,vh||(Th=i),r&&(Zp&&!Dp&&n-Zp>200&&(Zp=0,fh(`scrollEnd`)),wp=Xp,Xp=n),Eh<0){for(kp=t;kp-->0;)nh[kp]&&nh[kp].update(0,r);Eh=1}else for(kp=0;kp<t;kp++)nh[kp]&&nh[kp].update(0,r);Wh.isUpdating=!1}ih=0},kh=[Sm,Cm,Tm,wm,Nm+jm,Nm+Om,Nm+Am,Nm+km,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],Ah=kh.concat([Em,Dm,`boxSizing`,`max`+Pm,`max`+Fm,`position`,Nm,Mm,Mm+Am,Mm+Om,Mm+jm,Mm+km]),jh=function(e,t,n){Ph(n);var r=e._gsap;if(r.spacerIsNative)Ph(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},Mh=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=kh.length,a=t.style,o=e.style,s;i--;)s=kh[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[Tm]=o[wm]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[Em]=Vm(e,rp)+Im,a[Dm]=Vm(e,ip)+Im,a[Mm]=o[Nm]=o[Cm]=o[Sm]=`0`,Ph(r),o[Em]=o[`max`+Pm]=n[Em],o[Dm]=o[`max`+Fm]=n[Dm],o[Mm]=n[Mm],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Nh=/([A-Z])/g,Ph=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||mp.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(Nh,`-$1`).toLowerCase())}},Fh=function(e){for(var t=Ah.length,n=e.style,r=[],i=0;i<t;i++)r.push(Ah[i],n[Ah[i]]);return r.t=e,r},Ih=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},Lh={left:0,top:0},Rh=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){gm(e)&&(e=e(s)),hm(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?$m(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),_m(e))f&&(e=mp.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&th(o,n,r,!0);else{gm(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=ap(t,s)||yp,y=Bm(_)||{},y&&(y.left||y.top)||Lm(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Bm(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=$m(v[0],y[r.d]),x=$m(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&th(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,th(a,C,r,w&&C>20||!w&&(u?Math.max(yp[h],vp[h]):a.parentNode[h])<=C+1),u&&(c=Bm(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Im))}return f&&_&&(h=Bm(_),f.seek(d),g=Bm(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},zh=/(webkit|moz|length|cssText|inset)/i,Bh=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===yp){for(a in e._stOrig=i.cssText,o=Lm(e))!+a&&!zh.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;mp.core.getCache(e).uncache=1,t.appendChild(e)}},Vh=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},Hh=function(e,t,n){var r={};r[t.p]=`+=`+n,mp.set(e,r)},Uh=function(e,t){var n=sp(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=Vh(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){Wf.cache++,t.tween&&Oh()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=mp.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},qm(e,`wheel`,n.wheelHandler),Wh.isTouch&&qm(e,`touchmove`,n.wheelHandler),i},Wh=function(){function e(t,n){hp||e.register(mp)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Vp(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Qp)this.update=this.refresh=this.kill=im;else{t=zm(hm(t)||_m(t)||t.nodeType?{trigger:t}:t,Zm);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?rp:ip,T=!l&&l!==0,E=ap(t.scroller||gp),D=mp.core.getCache(E),O=cm(E),k=(`pinType`in t?t.pinType:Yf(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:Zm.markers,ee=O?0:parseFloat(Lm(E)[`border`+w.p2+Pm])||0,N=this,P=t.onRefreshInit&&function(){return t.onRefreshInit(N)},te=dm(E,O,w),ne=fm(E,O),re=0,ie=0,F=0,I=sp(E,w),ae,oe,se,ce,L,R,z,le,B,V,ue,de,H,fe,U,pe,me,W,he,ge,_e,ve,ye,be,G,xe,K,Se,Ce,q,we,J,Te,Y,Ee,De,X,Oe,ke;if(N._startClamp=N._endClamp=!1,N._dir=w,m*=45,N.scroller=E,N.scroll=x?x.time.bind(x):I,ce=I(),Gp&&I.rec==null&&(I.rec=ce),N.vars=t,n||=t.animation,`refreshPriority`in t&&(Np=1,t.refreshPriority===-9999&&(Dh=N)),D.tweenScroll=D.tweenScroll||{top:Uh(E,ip),left:Uh(E,rp)},N.tweenTo=ae=D.tweenScroll[w.p],N.scrubDuration=function(e){Te=_m(e)&&e,Te?J?J.duration(e):J=mp.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Te,paused:!0,onComplete:function(){return h&&h(N)}}):(J&&J.progress(1).kill(),J=0)},n&&(n.vars.lazy=!1,n._initted&&!N.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),N.animation=n.pause(),n.scrollTrigger=N,N.scrubDuration(l),q=0,o||=n.vars.id),v&&((!vm(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in yp.style&&mp.set(O?[yp,vp]:E,{scrollBehavior:`auto`}),Wf.forEach(function(e){return gm(e)&&e.target===(O?_p.scrollingElement||vp:E)&&(e.smooth=!1)}),se=gm(v.snapTo)?v.snapTo:v.snapTo===`labels`?Um(n):v.snapTo===`labelsDirectional`?Gm(n):v.directional===!1?mp.utils.snap(v.snapTo):function(e,t){return Wm(v.snapTo)(e,Yp()-ie<500?0:t.direction)},Y=v.duration||{min:.1,max:2},Y=vm(Y)?Cp(Y.min,Y.max):Cp(Y,Y),Ee=mp.delayedCall(v.delay||Te/2||.1,function(){var e=I(),t=Yp()-ie<500,r=ae.tween;if((t||Math.abs(N.getVelocity())<10)&&!r&&!Dp&&re!==e){var i=(e-R)/fe,a=n&&!T?n.totalProgress():i,o=t?0:(a-we)/(Yp()-wp)*1e3||0,s=mp.utils.clamp(-i,1-i,xm(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=se(c,N),_m(l)||(l=c),u=Math.max(0,Math.round(R+l*fe)),e<=z&&e>=R&&u!==e){if(r&&!r._initted&&r.data<=xm(u-e))return;v.inertia===!1&&(s=l-i),ae(u,{duration:Y(xm(Math.max(xm(c-a),xm(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:xm(u-e),onInterrupt:function(){return Ee.restart(!0)&&p&&bm(N,p)},onComplete:function(){N.update(),re=I(),n&&!T&&(J?J.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),q=we=n&&!T?n.totalProgress():N.progress,g&&g(N),m&&bm(N,m)}},e,s*fe,u-e-s*fe),f&&bm(N,f,ae.tween)}}else N.isActive&&re!==e&&Ee.restart(!0)}).pause()),o&&(rh[o]=N),u=N.trigger=ap(u||d!==!0&&d),ke=u&&u._gsap&&u._gsap.stRevert,ke&&=ke(N),d=d===!0?u:ap(d),hm(a)&&(a={targets:u,className:a}),d&&(f===!1||f===Nm||(f=!f&&d.parentNode&&d.parentNode.style&&Lm(d.parentNode).display===`flex`?!1:Mm),N.pin=d,oe=mp.core.getCache(d),oe.spacer?U=oe.pinState:(b&&(b=ap(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),oe.spacerIsNative=!!b,b&&(oe.spacerState=Fh(b))),oe.spacer=W=b||_p.createElement(`div`),W.classList.add(`pin-spacer`),o&&W.classList.add(`pin-spacer-`+o),oe.pinState=U=Fh(d)),t.force3D!==!1&&mp.set(d,{force3D:!0}),N.spacer=W=oe.spacer,Ce=Lm(d),be=Ce[f+w.os2],ge=mp.getProperty(d),_e=mp.quickSetter(d,w.a,Im),Mh(d,W,Ce),me=Fh(d)),M){de=vm(M)?zm(M,Xm):Xm,V=eh(`scroller-start`,o,E,w,de,0),ue=eh(`scroller-end`,o,E,w,de,0,V),he=V[`offset`+w.op.d2];var Ae=ap(Yf(E,`content`)||E);le=this.markerStart=eh(`start`,o,Ae,w,de,he,0,x),B=this.markerEnd=eh(`end`,o,Ae,w,de,he,0,x),x&&(Oe=mp.quickSetter([le,B],w.a,Im)),!k&&!(Gf.length&&Yf(E,`fixedMarkers`)===!0)&&(Rm(O?yp:E),mp.set([V,ue],{force3D:!0}),xe=mp.quickSetter(V,w.a,Im),Se=mp.quickSetter(ue,w.a,Im))}if(x){var je=x.vars.onUpdate,Me=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){N.update(0,0,1),je&&je.apply(x,Me||[])})}if(N.previous=function(){return nh[nh.indexOf(N)-1]},N.next=function(){return nh[nh.indexOf(N)+1]},N.revert=function(e,t){if(!t)return N.kill(!0);var r=e!==!1||!N.enabled,i=Ep;r!==N.isReverted&&(r&&(De=Math.max(I(),N.scroll.rec||0),F=N.progress,X=n&&n.progress()),le&&[le,B,V,ue].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(Ep=N,N.update(r)),!d||y&&N.isActive||(r?jh(d,W,U):Mh(d,W,Lm(d),G)),r||N.update(r),Ep=i,N.isReverted=r)},N.refresh=function(r,i,a,o){if(!Ep&&N.enabled||i){if(d&&r&&Zp)qm(e,`scrollEnd`,dh);else{!vh&&P&&P(N),Ep=N,ae.tween&&!a&&(ae.tween.kill(),ae.tween=0),J&&J.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),N.isReverted||N.revert(!0,!0),N._subPinOffset=!1;var s=te(),l=ne(),m=x?x.duration():pm(E,w),h=fe<=.01||!fe,g=0,_=o||0,v=vm(a)?a.end:t.end,b=t.endTrigger||u,S=vm(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=N.pinnedContainer=t.pinnedContainer&&ap(t.pinnedContainer,N),D=u&&Math.max(0,nh.indexOf(N))||0,A=D,j,oe,se,de,he,_e,be,xe,Se,Ce,q,we,Te;for(M&&vm(a)&&(we=mp.getProperty(V,w.p),Te=mp.getProperty(ue,w.p));A-->0;)_e=nh[A],_e.end||_e.refresh(0,1)||(Ep=N),be=_e.pin,be&&(be===u||be===d||be===C)&&!_e.isReverted&&(Ce||=[],Ce.unshift(_e),_e.revert(!0,!0)),_e!==nh[A]&&(D--,A--);for(gm(S)&&(S=S(N)),S=$p(S,`start`,N),R=Rh(S,u,s,w,I(),le,V,N,l,ee,k,m,x,N._startClamp&&`_startClamp`)||(d?-.001:0),gm(v)&&(v=v(N)),hm(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(hm(S)?S.split(` `)[0]:``)+v:(g=$m(v.substr(2),s),v=hm(S)?S:(x?mp.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,R):R)+g,b=u)),v=$p(v,`end`,N),z=Math.max(R,Rh(v||(b?`100% 0`:m),b,s,w,I()+g,B,ue,N,l,ee,k,m,x,N._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)_e=nh[A]||{},be=_e.pin,be&&_e.start-_e._pinPush<=R&&!x&&_e.end>0&&(j=_e.end-(N._startClamp?Math.max(0,_e.start):_e.start),(be===u&&_e.start-_e._pinPush<R||be===C)&&isNaN(S)&&(g+=j*(1-_e.progress)),be===d&&(_+=j));if(R+=g,z+=g,N._startClamp&&(N._startClamp+=g),N._endClamp&&!vh&&(N._endClamp=z||-.001,z=Math.min(z,pm(E,w))),fe=z-R||(R-=.01)&&.001,h&&(F=mp.utils.clamp(0,1,mp.utils.normalize(R,z,De))),N._pinPush=_,le&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+I()),mp.set([le,B],j)),d&&!(Kp&&N.end>=pm(E,w)))j=Lm(d),de=w===ip,se=I(),ve=parseFloat(ge(w.a))+_,!m&&z>1&&(q=(O?_p.scrollingElement||vp:E).style,q={style:q,value:q[`overflow`+w.a.toUpperCase()]},O&&Lm(yp)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(q.style[`overflow`+w.a.toUpperCase()]=`scroll`)),Mh(d,W,j),me=Fh(d),oe=Bm(d,!0),xe=k&&sp(E,de?rp:ip)(),f?(G=[f+w.os2,fe+_+Im],G.t=W,A=f===Mm?Vm(d,w)+fe+_:0,A&&(G.push(w.d,A+Im),W.style.flexBasis!==`auto`&&(W.style.flexBasis=A+Im)),Ph(G),C&&nh.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&I(De)):(A=Vm(d,w),A&&W.style.flexBasis!==`auto`&&(W.style.flexBasis=A+Im)),k&&(he={top:oe.top+(de?se-R:xe)+Im,left:oe.left+(de?xe:se-R)+Im,boxSizing:`border-box`,position:`fixed`},he[Em]=he[`max`+Pm]=Math.ceil(oe.width)+Im,he[Dm]=he[`max`+Fm]=Math.ceil(oe.height)+Im,he[Nm]=he[Nm+Am]=he[Nm+Om]=he[Nm+jm]=he[Nm+km]=`0`,he[Mm]=j[Mm],he[Mm+Am]=j[Mm+Am],he[Mm+Om]=j[Mm+Om],he[Mm+jm]=j[Mm+jm],he[Mm+km]=j[Mm+km],pe=Ih(U,he,y),vh&&I(0)),n?(Se=n._initted,Pp(1),n.render(n.duration(),!0,!0),ye=ge(w.a)-ve+fe+_,K=Math.abs(fe-ye)>1,k&&K&&pe.splice(pe.length-2,2),n.render(0,!0,!0),Se||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Pp(0)):ye=fe,q&&(q.value?q.style[`overflow`+w.a.toUpperCase()]=q.value:q.style.removeProperty(`overflow-`+w.a));else if(u&&I()&&!x)for(oe=u.parentNode;oe&&oe!==yp;)oe._pinOffset&&(R-=oe._pinOffset,z-=oe._pinOffset),oe=oe.parentNode;Ce&&Ce.forEach(function(e){return e.revert(!1,!0)}),N.start=R,N.end=z,ce=L=vh?De:I(),x||vh||Gp||(ce<De&&I(De),N.scroll.rec=0),N.revert(!1,!0),ie=Yp(),Ee&&(re=-1,Ee.restart(!0)),Ep=0,n&&T&&(n._initted||X)&&n.progress()!==X&&n.progress(X||0,!0).render(n.time(),!0,!0),(h||F!==N.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||F||n.vars.immediateRender!==!1)&&n.totalProgress(x&&R<-.001&&!F?mp.utils.normalize(R,z,0):F,!0),N.progress=h||(ce-R)/fe===F?0:F),d&&f&&(W._pinOffset=Math.round(N.progress*ye)),J&&J.invalidate(),isNaN(we)||(we-=mp.getProperty(V,w.p),Te-=mp.getProperty(ue,w.p),Hh(V,w,we),Hh(le,w,we-(o||0)),Hh(ue,w,Te),Hh(B,w,Te-(o||0))),h&&!vh&&N.update(),c&&!vh&&!H&&(H=!0,c(N),H=!1)}}},N.getVelocity=function(){return(I()-L)/(Yp()-wp)*1e3||0},N.endAnimation=function(){ym(N.callbackAnimation),n&&(J?J.progress(1):n.paused()?T||ym(n,N.direction<0,1):ym(n,n.reversed()))},N.labelToScroll=function(e){return n&&n.labels&&(R||N.refresh()||R)+n.labels[e]/n.duration()*fe||0},N.getTrailing=function(e){var t=nh.indexOf(N),n=N.direction>0?nh.slice(0,t).reverse():nh.slice(t+1);return(hm(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return N.direction>0?e.end<=R:e.start>=z})},N.update=function(e,t,r){if(!x||r||e){var o=vh===!0?De:N.scroll(),c=e?0:(o-R)/fe,u=c<0?0:c>1?1:c||0,p=N.progress,h,g,b,D,O,M,ee,P;if(t&&(L=ce,ce=x?I():o,v&&(we=q,q=n&&!T?n.totalProgress():u)),m&&d&&!Ep&&!Jp&&Zp&&(!u&&R<o+(o-L)/(Yp()-wp)*m?u=1e-4:u===1&&z>o+(o-L)/(Yp()-wp)*m&&(u=.9999)),u!==p&&N.enabled){if(h=N.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,N.direction=u>p?1:-1,N.progress=u,O&&!Ep&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],P=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||P)&&(P||l||!n)&&(gm(C)?C(N):N.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(J&&!Ep&&!Jp?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo(`totalProgress`,u,n._tTime/n._tDur):(J.vars.totalProgress=u,J.invalidate().restart())):n&&n.totalProgress(u,!!(Ep&&(ie||e)))),d){if(e&&f&&(W.style[f+w.os2]=be),!k)_e(am(ve+ye*u));else if(O){if(ee=!e&&u>p&&z+1>o&&o+1>=pm(E,w),y){if(!e&&(h||ee)){var te=Bm(d,!0),ne=o-R;Bh(d,yp,te.top+(w===ip?ne:0)+Im,te.left+(w===ip?0:ne)+Im)}else Bh(d,W)}Ph(h||ee?pe:me),K&&u<1&&h||_e(ve+(u===1&&!ee?ye:0))}}v&&!ae.tween&&!Ep&&!Jp&&Ee.restart(!0),a&&(M||_&&u&&(u<1||!qp))&&Sp(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(N),O&&!Ep?(T&&(P&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(N)),(M||!qp)&&(s&&M&&bm(N,s),A[b]&&bm(N,A[b]),_&&(u===1?N.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&bm(N,A[b]))),S&&!h&&Math.abs(N.getVelocity())>(_m(S)?S:2500)&&(ym(N.callbackAnimation),J?J.progress(1):ym(n,D===`reverse`?1:!u,1))):T&&i&&!Ep&&i(N)}if(Se){var re=x?o/x.duration()*(x._caScrollDist||0):o;xe(re+ +!!V._isFlipped),Se(re)}Oe&&Oe(-o/x.duration()*(x._caScrollDist||0))}},N.enable=function(t,n){N.enabled||(N.enabled=!0,qm(E,`resize`,ch),O||qm(E,`scroll`,oh),P&&qm(e,`refreshInit`,P),t!==!1&&(N.progress=F=0,ce=L=re=I()),n!==!1&&N.refresh())},N.getTween=function(e){return e&&ae?ae.tween:J},N.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}N.refresh(!1,!1,{start:em(e,n&&!!N._startClamp),end:em(t,n&&!!N._endClamp)},r),N.update()},N.adjustPinSpacing=function(e){if(G&&e){var t=G.indexOf(w.d)+1;G[t]=parseFloat(G[t])+e+Im,G[1]=parseFloat(G[1])+e+Im,Ph(G)}},N.disable=function(t,n){if(t!==!1&&N.revert(!0,!0),N.enabled&&(N.enabled=N.isActive=!1,n||J&&J.pause(),De=0,oe&&(oe.uncache=1),P&&Jm(e,`refreshInit`,P),Ee&&(Ee.pause(),ae.tween&&ae.tween.kill()&&(ae.tween=0)),!O)){for(var r=nh.length;r--;)if(nh[r].scroller===E&&nh[r]!==N)return;Jm(E,`resize`,ch),O||Jm(E,`scroll`,oh)}},N.kill=function(e,r){N.disable(e,r),J&&!r&&J.kill(),o&&delete rh[o];var i=nh.indexOf(N);i>=0&&nh.splice(i,1),i===kp&&Eh>0&&kp--,i=0,nh.forEach(function(e){return e.scroller===N.scroller&&(i=1)}),i||vh||Gp||(N.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),le&&[le,B,V,ue].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),Dh===N&&(Dh=0),d&&(oe&&(oe.uncache=1),i=0,nh.forEach(function(e){return e.pin===d&&i++}),i||(oe.spacer=0)),t.onKill&&t.onKill(N)},nh.push(N),N.enable(!1,!1),ke&&ke(N),n&&n.add&&!fe){var Ne=N.update;N.update=function(){N.update=Ne,Wf.cache++,R||z||N.refresh()},mp.delayedCall(.01,N.update),fe=.01,R=z=0}else N.refresh();d&&xh()}},e.register=function(t){return hp||=(mp=t||sm(),om()&&window.document&&e.enable(),Qp)},e.defaults=function(e){if(e)for(var t in e)Zm[t]=e[t];return Zm},e.disable=function(e,t){Qp=0,nh.forEach(function(n){return n[t?`kill`:`disable`](e)}),Jm(gp,`wheel`,oh),Jm(_p,`scroll`,oh),clearInterval(Tp),Jm(_p,`touchcancel`,im),Jm(yp,`touchstart`,im),Km(Jm,_p,`pointerdown,touchstart,mousedown`,nm),Km(Jm,_p,`pointerup,touchend,mouseup`,rm),xp.kill(),mm(Jm);for(var n=0;n<Wf.length;n+=3)Ym(Jm,Wf[n],Wf[n+1]),Ym(Jm,Wf[n],Wf[n+2])},e.enable=function(){if(gp=window,_p=document,vp=_p.documentElement,yp=_p.body,mp){if(Sp=mp.utils.toArray,Cp=mp.utils.clamp,Vp=mp.core.context||im,Pp=mp.core.suppressOverwrites||im,Hp=gp.history.scrollRestoration||`auto`,Th=gp.pageYOffset||0,mp.core.globals(`ScrollTrigger`,e),yp){Qp=1,Up=document.createElement(`div`),Up.style.height=`100vh`,Up.style.position=`absolute`,Sh(),tm(),pp.register(mp),e.isTouch=pp.isTouch,Bp=pp.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Lp=pp.isTouch===1,qm(gp,`wheel`,oh),bp=[gp,_p,vp,yp],mp.matchMedia?(e.matchMedia=function(e){var t=mp.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},mp.addEventListener(`matchMediaInit`,function(){hh(),gh()}),mp.addEventListener(`matchMediaRevert`,function(){return mh()}),mp.addEventListener(`matchMedia`,function(){wh(0,1),fh(`matchMedia`)}),mp.matchMedia().add(`(orientation: portrait)`,function(){return sh(),sh})):console.warn(`Requires GSAP 3.11.0 or later`),sh(),qm(_p,`scroll`,oh);var t=yp.hasAttribute(`style`),n=yp.style,r=n.borderTopStyle,i=mp.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Bm(yp),ip.m=Math.round(a.top+ip.sc())||0,rp.m=Math.round(a.left+rp.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(yp.setAttribute(`style`,``),yp.removeAttribute(`style`)),Tp=setInterval(ah,250),mp.delayedCall(.5,function(){return Jp=0}),qm(_p,`touchcancel`,im),qm(yp,`touchstart`,im),Km(qm,_p,`pointerdown,touchstart,mousedown`,nm),Km(qm,_p,`pointerup,touchend,mouseup`,rm),Op=mp.utils.checkPrefix(`transform`),Ah.push(Op),hp=Yp(),xp=mp.delayedCall(.2,wh).pause(),Mp=[_p,`visibilitychange`,function(){var e=gp.innerWidth,t=gp.innerHeight;_p.hidden?(Ap=e,jp=t):(Ap!==e||jp!==t)&&ch()},_p,`DOMContentLoaded`,wh,gp,`load`,wh,gp,`resize`,ch],mm(qm),nh.forEach(function(e){return e.enable(0,1)}),o=0;o<Wf.length;o+=3)Ym(Jm,Wf[o],Wf[o+1]),Ym(Jm,Wf[o],Wf[o+2])}else _p&&_p.addEventListener(`DOMContentLoaded`,function t(){e.enable(),_p.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(qp=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(Tp)||(Tp=n)&&setInterval(ah,n),`ignoreMobileResize`in t&&(Lp=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(mm(Jm)||mm(qm,t.autoRefreshEvents||`none`),Fp=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=ap(e),r=Wf.indexOf(n),i=cm(n);~r&&Wf.splice(r,i?6:2),t&&(i?Gf.unshift(gp,t,yp,t,vp,t):Gf.unshift(n,t))},e.clearMatchMedia=function(e){nh.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(hm(e)?ap(e):e).getBoundingClientRect(),i=r[n?Em:Dm]*t||0;return n?r.right-i>0&&r.left+i<gp.innerWidth:r.bottom-i>0&&r.top+i<gp.innerHeight},e.positionInViewport=function(e,t,n){hm(e)&&(e=ap(e));var r=e.getBoundingClientRect(),i=r[n?Em:Dm],a=t==null?i/2:t in Qm?Qm[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/gp.innerWidth:(r.top+a)/gp.innerHeight},e.killAll=function(e){if(nh.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=lh.killAll||[];lh={},t.forEach(function(e){return e()})}},e}();Wh.version=`3.15.1`,Wh.saveStyles=function(e){return e?Sp(e).forEach(function(e){if(e&&e.style){var t=ph.indexOf(e);t>=0&&ph.splice(t,5),ph.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),mp.core.getCache(e),Vp())}}):ph},Wh.revert=function(e,t){return gh(!e,t)},Wh.create=function(e,t){return new Wh(e,t)},Wh.refresh=function(e){return e?ch(!0):(hp||Wh.register())&&wh(!0)},Wh.update=function(e){return++Wf.cache&&Oh(e===!0?2:0)},Wh.clearScrollMemory=_h,Wh.maxScroll=function(e,t){return pm(e,t?rp:ip)},Wh.getScrollFunc=function(e,t){return sp(ap(e),t?rp:ip)},Wh.getById=function(e){return rh[e]},Wh.getAll=function(){return nh.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Wh.isScrolling=function(){return!!Zp},Wh.snapDirectional=Wm,Wh.addEventListener=function(e,t){var n=lh[e]||(lh[e]=[]);~n.indexOf(t)||n.push(t)},Wh.removeEventListener=function(e,t){var n=lh[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Wh.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=mp.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&gm(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return gm(a)&&(a=a(),qm(Wh,`refresh`,function(){return a=t.batchMax()})),Sp(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Wh.create(t))}),n};var Gh=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Kh=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(pp.isTouch?` pinch-zoom`:``):`none`,t===vp&&e(yp,n)},qh={auto:1,scroll:1},Jh=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||mp.core.getCache(i),o=Yp(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==yp&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(qh[(s=Lm(i)).overflowY]||qh[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!cm(i)&&(qh[(s=Lm(i)).overflowY]||qh[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},Yh=function(e,t,n,r){return pp.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=Jh,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&qm(_p,pp.eventTypes[0],Qh,!1,!0)},onDisable:function(){return Jm(_p,pp.eventTypes[0],Qh,!0)}})},Xh=/(input|label|select|textarea)/i,Zh,Qh=function(e){var t=Xh.test(e.target.tagName);(t||Zh)&&(e._gsapAllow=!0,Zh=t)},$h=function(e){vm(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=ap(e.target)||vp,l=mp.core.globals().ScrollSmoother,u=l&&l.get(),d=Bp&&(e.content&&ap(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=sp(c,ip),p=sp(c,rp),m=1,h=(pp.isTouch&&gp.visualViewport?gp.visualViewport.scale*gp.visualViewport.width:gp.outerWidth)/gp.innerWidth,g=0,_=gm(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=Yh(c,e.type,!0,i),x=function(){return y=!1},S=im,C=im,w=function(){s=pm(c,ip),C=Cp(+!!Bp,s),n&&(S=Cp(0,pm(c,rp))),v=yh},T=function(){d._gsap.y=am(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=am(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=am((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=Wf.cache,Oh()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&mp.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return Bp&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=am((gp.visualViewport&&gp.visualViewport.scale||1)/h),D.pause(),e!==m&&Kh(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=yh},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{Wf.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=Gh(p,i,o,pm(c,rp)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=Gh(f,i,o,pm(c,ip)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(Bp&&D.vars.scrollY>=s||i>=s-1)&&mp.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),Yp()-g>1e3&&(v=0,g=Yp())},e.onChange=function(e,t,r,i,a){if(yh!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&Oh()},e.onEnable=function(){Kh(c,!n&&`x`),Wh.addEventListener(`refresh`,j),qm(gp,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){Kh(c,!0),Jm(gp,`resize`,j),Wh.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new pp(e),o.iOS=Bp,Bp&&!f()&&f(1),Bp&&mp.ticker.add(im),A=o._dc,D=mp.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:Vh(f,f(),function(){return D.pause()})},onUpdate:Oh,onComplete:A.vars.onComplete}),o};Wh.sort=function(e){if(gm(e))return nh.sort(e);var t=gp.pageYOffset||0;return Wh.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+gp.innerHeight}),nh.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Wh.observe=function(e){return new pp(e)},Wh.normalizeScroll=function(e){if(e===void 0)return Ip;if(e===!0&&Ip)return Ip.enable();if(e===!1)Ip&&Ip.kill(),Ip=e;else{var t=e instanceof pp?e:$h(e);return Ip&&Ip.target===t.target&&Ip.kill(),cm(t.target)&&(Ip=t),t}},Wh.core={_getVelocityProp:cp,_inputObserver:Yh,_scrollers:Wf,_proxies:Gf,bridge:{ss:function(){Zp||fh(`scrollStart`),Zp=Yp()},ref:function(){return Ep}}},sm()&&mp.registerPlugin(Wh);async function eg(e,t,n){let r=t;if(r===null&&e)try{let e=await fetch(`/api/weather`,{signal:n});e.ok&&(r=(await e.json())?.sky)}catch{return``}return[`clear`,`cloud`,`rain`,`downpour`,`storm`].includes(r)?r:``}var tg=e=>!!ig[e]?.rain,ng=(e,t)=>t??tg(e)?tg(e)?e:`rain`:``;function rg(e,t){let n=!(t??tg(e));return n===tg(e)?null:n}var ig={cloud:{cover:.48,visibility:.86,rain:0},rain:{cover:.69,visibility:.57,rain:.46},downpour:{cover:.82,visibility:.34,rain:.85},storm:{cover:.91,visibility:.26,rain:1}};function ag(e,t,n=1){let r=ig[t],i=r.cover*n;return e.power*=1-i,e.glare*=1-n,e.stars*=1-i,e.probe*=1-.3*i,e.fog.lerp(e.mid,i).multiplyScalar(1-.55*i),e.zenith.lerp(e.fog,i),e.horizon.lerp(e.fog,i),e.sunHaze.lerp(e.fog,i),e.glow.multiplyScalar(1-i),e.light.lerp(e.mid,i).multiplyScalar(1-.72*i),e.mid.multiplyScalar(1-.65*i),e.shade.multiplyScalar(1-.55*i),n===1?r:{cover:i,visibility:1-(1-r.visibility)*n,rain:r.rain*n}}var og=new Z(36,24,36),sg=new Z(-5,-9,2),cg=1800;function lg(e){let t=new N(2,1).translate(0,.5,0),n=e(new lt);n.setIndex(t.index),n.setAttribute(`position`,t.attributes.position);let r=11;n.setAttribute(`seed`,new xt(Float32Array.from({length:cg*3},()=>(r=r*16807%0x7fffffff)/0x7fffffff),3));let i={drift:{value:new Z},along:{value:new Z(0,1,0)},tint:{value:new l},near:{value:1},pixel:{value:.001}},a=e(new xe({uniforms:i,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:203,blendSrcAlpha:201,blendDstAlpha:200,vertexShader:`attribute vec3 seed; uniform vec3 drift, along; uniform float near, pixel; varying float vFade; varying vec2 vAt;
      void main(){
        const vec3 box = vec3(${og.toArray().map(e=>e.toFixed(1))});
        vec3 p = mod(seed * box + drift - cameraPosition, box) - .5 * box;   // from the camera
        float away = length(p), close = clamp(away / 15., .12, 1.) * (.55 + .45 * fract(seed.x * 61.));   // a drop near the camera is cut down, or on the fast landing it draws a white bar across the picture
        float half_ = .009, wide = max(half_, pixel * away * 1.3);   // never thinner than the pixels can show: it gets fainter instead
        vec3 side = normalize(cross(p, along) + 1e-5) * wide;   // this order turns the card to the camera: the other way it is culled
        vFade = smoothstep(near, near + 3., away) * (1. - smoothstep(11., 18., length(p.xz))) * (half_ / wide) * (.5 + .5 * fract(seed.z * 37.));
        vAt = position.xy;
        gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + p + along * close * position.y + side * position.x, 1.);
      }`,fragmentShader:`uniform vec3 tint; varying float vFade; varying vec2 vAt;
      void main(){
        float round_ = 1. - vAt.x * vAt.x, ends = smoothstep(0., .3, vAt.y) * (1. - smoothstep(.35, 1., vAt.y)), lit = vFade * round_ * round_ * ends;   // soft at the sides, drawn out to nothing at both ends
        if (lit < .03) discard;
        gl_FragColor = vec4(tint * lit, .92);
        #include <colorspace_fragment>
      }`})),o=new tt(n,a),s=new Z,c=new Z;o.name=`rain`,o.frustumCulled=!1,o.renderOrder=906,o.visible=!1;let u=0;return o.userData.update=(e,t,r,a,l,d,f)=>{if(o.visible=r>.01,!o.visible)return;let p=t-u;u=t,c.subVectors(e.position,s).divideScalar(p||1),s.copy(e.position),(!(p>0&&p<.5)||c.length()>300)&&c.setScalar(0);let m=i.along.value.subVectors(c,sg).multiplyScalar(1/30).clampLength(.35,1.2).length(),h=i.drift.value.copy(sg).multiplyScalar(t);h.set(h.x%og.x,h.y%og.y,h.z%og.z),i.tint.value.copy(d).multiplyScalar(.19+.26*r).addScalar(.008).multiplyScalar(1-.35*Math.max(0,m-.6)/.6),i.near.value=a,i.pixel.value=2/(e.projectionMatrix.elements[5]*f),n.instanceCount=Math.round(l*(.35+.65*r))},o}var ug=new URL(`10_15-DmNIDlXM.webp`,import.meta.url).href,dg=new URL(`10_16-60SXvzh9.webp`,import.meta.url).href,fg=new URL(`10_17-DIBe4aQm.webp`,import.meta.url).href,pg=new URL(`10_18-BCayvKZ0.webp`,import.meta.url).href,mg=new URL(`10_19-B0BhLQ2D.webp`,import.meta.url).href,hg=new URL(`10_20-B0y74ZM0.webp`,import.meta.url).href,gg=new URL(`10_21-D4ul5_ah.webp`,import.meta.url).href,_g=new URL(`10_22-BAszsrbj.webp`,import.meta.url).href,vg=new URL(`10_23-COyFxGLh.webp`,import.meta.url).href,yg=new URL(`10_24-DGSgcIdt.webp`,import.meta.url).href,bg=new URL(`10_25-BrmuBRIw.webp`,import.meta.url).href,xg=new URL(`10_26-31kpo8-p.webp`,import.meta.url).href,Sg=new URL(`10_27-C9ThoWBX.webp`,import.meta.url).href,Cg=new URL(`10_28-DymTmRV3.webp`,import.meta.url).href,wg=new URL(`10_29-Djay5k6C.webp`,import.meta.url).href,Tg=new URL(`10_30-CDZvOGib.webp`,import.meta.url).href,Eg=new URL(`10_31-DtPEieqk.webp`,import.meta.url).href,Dg=new URL(`11_16-j748SwuF.webp`,import.meta.url).href,Og=new URL(`11_17-CF0YAbQA.webp`,import.meta.url).href,kg=new URL(`11_18-C-fr40gG.webp`,import.meta.url).href,Ag=new URL(`11_19-BfKgJ6zy.webp`,import.meta.url).href,jg=new URL(`11_20-C7HO07TN.webp`,import.meta.url).href,Mg=new URL(`11_21-CZWP-9OP.webp`,import.meta.url).href,Ng=new URL(`11_22-A45pJR4y.webp`,import.meta.url).href,Pg=new URL(`11_23-DO_q1aql.webp`,import.meta.url).href,Fg=new URL(`11_24-Cihys3kP.webp`,import.meta.url).href,Ig=new URL(`11_25-ti5fBU4_.webp`,import.meta.url).href,Lg=new URL(`11_26-CkznyC_S.webp`,import.meta.url).href,Rg=new URL(`11_27-sqbuguKL.webp`,import.meta.url).href,zg=new URL(`11_28-BLi4X3MY.webp`,import.meta.url).href,Bg=new URL(`11_29-BboykiYJ.webp`,import.meta.url).href,Vg=new URL(`11_30-CS0XGDI1.webp`,import.meta.url).href,Hg=new URL(`11_31-pObGqle1.webp`,import.meta.url).href,Ug=new URL(`12_10-CzWglmYC.webp`,import.meta.url).href,Wg=new URL(`12_16-B6bv1aqB.webp`,import.meta.url).href,Gg=new URL(`12_17-CZOd9QXS.webp`,import.meta.url).href,Kg=new URL(`12_18-D5sjXIrg.webp`,import.meta.url).href,qg=new URL(`12_19-BMT_Dalx.webp`,import.meta.url).href,Jg=new URL(`12_20-BFflu_Hu.webp`,import.meta.url).href,Yg=new URL(`12_21-DAezH8He.webp`,import.meta.url).href,Xg=new URL(`12_22-BKZSYGLs.webp`,import.meta.url).href,Zg=new URL(`12_23-DEnflWQh.webp`,import.meta.url).href,Qg=new URL(`12_24-BmBTPFq2.webp`,import.meta.url).href,$g=new URL(`12_25-CM12VJ9r.webp`,import.meta.url).href,e_=new URL(`12_26-kKbEV7YF.webp`,import.meta.url).href,t_=new URL(`12_27-BkdSWh44.webp`,import.meta.url).href,n_=new URL(`12_28-D5H_tGs0.webp`,import.meta.url).href,r_=new URL(`12_29-5dMzAvUz.webp`,import.meta.url).href,i_=new URL(`12_3-D98rRM0Z.webp`,import.meta.url).href,a_=new URL(`12_30-C3-5zgyn.webp`,import.meta.url).href,o_=new URL(`12_4-47jDnbe6.webp`,import.meta.url).href,s_=new URL(`12_9-vb_8fSLt.webp`,import.meta.url).href,c_=new URL(`13_14-B5sSvuGg.webp`,import.meta.url).href,l_=new URL(`13_15-BQlSx8tO.webp`,import.meta.url).href,u_=new URL(`13_16-I5MKKRNf.webp`,import.meta.url).href,d_=new URL(`13_17-y3t02w5T.webp`,import.meta.url).href,f_=new URL(`13_18-BYb5n5bf.webp`,import.meta.url).href,p_=new URL(`13_19-BV0wuVnc.webp`,import.meta.url).href,m_=new URL(`13_2-BvsbekIi.webp`,import.meta.url).href,h_=new URL(`13_20-DxFuivt6.webp`,import.meta.url).href,g_=new URL(`13_21-BLaX4DJi.webp`,import.meta.url).href,__=new URL(`13_22-BdYVeffj.webp`,import.meta.url).href,v_=new URL(`13_23-DeazGqWE.webp`,import.meta.url).href,y_=new URL(`13_24-DGn8Qu7Q.webp`,import.meta.url).href,b_=new URL(`13_25-aSYwNtmQ.webp`,import.meta.url).href,x_=new URL(`13_26-CXn1Owoa.webp`,import.meta.url).href,S_=new URL(`13_27-G3IxKzXf.webp`,import.meta.url).href,C_=new URL(`13_28-52jbcSu_.webp`,import.meta.url).href,w_=new URL(`13_29-CFYnpnhX.webp`,import.meta.url).href,T_=new URL(`13_3-DgZZyVlx.webp`,import.meta.url).href,E_=new URL(`13_31-BJbPpgfa.webp`,import.meta.url).href,D_=new URL(`13_4-DKEDjISf.webp`,import.meta.url).href,O_=new URL(`13_5-DafKjMjq.webp`,import.meta.url).href,k_=new URL(`13_6-C2SSB_Az.webp`,import.meta.url).href,A_=new URL(`13_7-_sLvIJ66.webp`,import.meta.url).href,j_=new URL(`13_8-6nj310j2.webp`,import.meta.url).href,M_=new URL(`13_9-CWbKDjWU.webp`,import.meta.url).href,N_=new URL(`14_14-CeKpbmJ1.webp`,import.meta.url).href,P_=new URL(`14_15-Boz6EyL_.webp`,import.meta.url).href,F_=new URL(`14_16-CeNfPCSN.webp`,import.meta.url).href,I_=new URL(`14_17-BZ760g0-.webp`,import.meta.url).href,L_=new URL(`14_18-BKY2IgxV.webp`,import.meta.url).href,R_=new URL(`14_19-CfflkZRG.webp`,import.meta.url).href,z_=new URL(`14_2-D39RZT0E.webp`,import.meta.url).href,B_=new URL(`14_20-FR4dDoRP.webp`,import.meta.url).href,V_=new URL(`14_21-BbAS0juI.webp`,import.meta.url).href,H_=new URL(`14_22-DX-BNwJA.webp`,import.meta.url).href,U_=new URL(`14_23-CWmcHli7.webp`,import.meta.url).href,W_=new URL(`14_24-BYaoBBEH.webp`,import.meta.url).href,G_=new URL(`14_25-DQdW6kwk.webp`,import.meta.url).href,K_=new URL(`14_26-BoX6SpZ5.webp`,import.meta.url).href,q_=new URL(`14_27-d8iVC08c.webp`,import.meta.url).href,J_=new URL(`14_28-CELCWtwY.webp`,import.meta.url).href,Y_=new URL(`14_29-tqb766FC.webp`,import.meta.url).href,X_=new URL(`14_3-CdJCMrI4.webp`,import.meta.url).href,Z_=new URL(`14_30-DPoM_7ZD.webp`,import.meta.url).href,Q_=new URL(`14_31-CUwga4lH.webp`,import.meta.url).href,$_=new URL(`14_4-B0bl9eVo.webp`,import.meta.url).href,e1=new URL(`14_5-CWRTmyjW.webp`,import.meta.url).href,t1=new URL(`14_6-uWNax9u3.webp`,import.meta.url).href,n1=new URL(`14_7-CUGgNf4u.webp`,import.meta.url).href,r1=new URL(`14_8-Chlp2Jkv.webp`,import.meta.url).href,i1=new URL(`14_9-BkBG3ihg.webp`,import.meta.url).href,a1=new URL(`15_1-PIu9N86T.webp`,import.meta.url).href,o1=new URL(`15_10-CNaI809J.webp`,import.meta.url).href,s1=new URL(`15_11-pCsxQz2M.webp`,import.meta.url).href,c1=new URL(`15_12-CTr53iCk.webp`,import.meta.url).href,l1=new URL(`15_13-BdW5zPez.webp`,import.meta.url).href,u1=new URL(`15_14-Yoc2RkCY.webp`,import.meta.url).href,d1=new URL(`15_15-ClKNPWs7.webp`,import.meta.url).href,f1=new URL(`15_16-pFCMGvJ4.webp`,import.meta.url).href,p1=new URL(`15_17-Ba4VSJHT.webp`,import.meta.url).href,m1=new URL(`15_18-BEIKUstf.webp`,import.meta.url).href,h1=new URL(`15_19-nyqZvd-N.webp`,import.meta.url).href,g1=new URL(`15_2-BUJAZRtQ.webp`,import.meta.url).href,_1=new URL(`15_20-DpSMvCWj.webp`,import.meta.url).href,v1=new URL(`15_21-BhVk2IoL.webp`,import.meta.url).href,y1=new URL(`15_22-q7wzcaWh.webp`,import.meta.url).href,b1=new URL(`15_23-ccycySu1.webp`,import.meta.url).href,x1=new URL(`15_24-CtgiOQyH.webp`,import.meta.url).href,S1=new URL(`15_25-CawdmTm1.webp`,import.meta.url).href,C1=new URL(`15_26-CzF1lTYB.webp`,import.meta.url).href,w1=new URL(`15_27-CzIK2bVF.webp`,import.meta.url).href,T1=new URL(`15_28-DM4bKutg.webp`,import.meta.url).href,E1=new URL(`15_29-CscCE57m.webp`,import.meta.url).href,D1=new URL(`15_3-CJiERXLR.webp`,import.meta.url).href,O1=new URL(`15_30-CmpFNGFB.webp`,import.meta.url).href,k1=new URL(`15_4-DocXdxEK.webp`,import.meta.url).href,A1=new URL(`15_5-BwFqcBr3.webp`,import.meta.url).href,j1=new URL(`15_6-D9BQOjhW.webp`,import.meta.url).href,M1=new URL(`15_7-DFkZvJBq.webp`,import.meta.url).href,N1=new URL(`15_9-Bhc7AHud.webp`,import.meta.url).href,P1=new URL(`16_10-DgIylhzc.webp`,import.meta.url).href,F1=new URL(`16_11-BTV_qMpY.webp`,import.meta.url).href,I1=new URL(`16_12-BdfLoVVC.webp`,import.meta.url).href,L1=new URL(`16_13-Ci_nCvrL.webp`,import.meta.url).href,R1=new URL(`16_14-Bses_agU.webp`,import.meta.url).href,z1=new URL(`16_15-CT3ZCBqH.webp`,import.meta.url).href,B1=new URL(`16_16-CIHytveP.webp`,import.meta.url).href,V1=new URL(`16_17-C8f1KzxT.webp`,import.meta.url).href,H1=new URL(`16_18-qFG-ayO9.webp`,import.meta.url).href,U1=new URL(`16_19-BaOtv-Hp.webp`,import.meta.url).href,W1=new URL(`16_20-Cv_QcbYp.webp`,import.meta.url).href,G1=new URL(`16_21-BJqDtLtk.webp`,import.meta.url).href,K1=new URL(`16_22-BradTtg1.webp`,import.meta.url).href,q1=new URL(`16_23-B5_Wm3um.webp`,import.meta.url).href,J1=new URL(`16_24-DOwIw1Um.webp`,import.meta.url).href,Y1=new URL(`16_25-BxuXlWfw.webp`,import.meta.url).href,X1=new URL(`16_26-CjSjlaiV.webp`,import.meta.url).href,Z1=new URL(`16_27-Cr3E2EfM.webp`,import.meta.url).href,Q1=new URL(`16_28-D2qShimX.webp`,import.meta.url).href,$1=new URL(`16_29-BStK5Uwd.webp`,import.meta.url).href,e0=new URL(`16_3-BzZ-Rjrn.webp`,import.meta.url).href,t0=new URL(`16_30-DahflG3K.webp`,import.meta.url).href,n0=new URL(`16_31-8hHo1bEu.webp`,import.meta.url).href,r0=new URL(`16_4-BCd_8d6E.webp`,import.meta.url).href,i0=new URL(`16_5-XxeJChtn.webp`,import.meta.url).href,a0=new URL(`16_6-uyzi6x0D.webp`,import.meta.url).href,o0=new URL(`17_10-Dex1CfHe.webp`,import.meta.url).href,s0=new URL(`17_11-_S8UxC5n.webp`,import.meta.url).href,c0=new URL(`17_12-C5-3X0sf.webp`,import.meta.url).href,l0=new URL(`17_13-D_pQ1TGW.webp`,import.meta.url).href,u0=new URL(`17_14-BeCAEyUq.webp`,import.meta.url).href,d0=new URL(`17_15-CtJPFye0.webp`,import.meta.url).href,f0=new URL(`17_16-Diky7o79.webp`,import.meta.url).href,p0=new URL(`17_17-CsY2zpju.webp`,import.meta.url).href,m0=new URL(`17_18-BKJObyE6.webp`,import.meta.url).href,h0=new URL(`17_19-CTLUnEjp.webp`,import.meta.url).href,g0=new URL(`17_20-pynoiZQy.webp`,import.meta.url).href,_0=new URL(`17_21-B2yr1Gms.webp`,import.meta.url).href,v0=new URL(`17_22-yDQ2WQE4.webp`,import.meta.url).href,y0=new URL(`17_23-mIUDQPs3.webp`,import.meta.url).href,b0=new URL(`17_24-RGRIM0OY.webp`,import.meta.url).href,x0=new URL(`17_25-BdOUYf8T.webp`,import.meta.url).href,S0=new URL(`17_26-B4cJAbVy.webp`,import.meta.url).href,C0=new URL(`17_27-CDyYhpI3.webp`,import.meta.url).href,w0=new URL(`17_28-BNlngZyY.webp`,import.meta.url).href,T0=new URL(`17_29-nfcL4GBQ.webp`,import.meta.url).href,E0=new URL(`17_30-D1mbHOk1.webp`,import.meta.url).href,D0=new URL(`17_31-CFVp57Ze.webp`,import.meta.url).href,O0=new URL(`17_4-DydwSMHi.webp`,import.meta.url).href,k0=new URL(`17_5-nxcpqHJS.webp`,import.meta.url).href,A0=new URL(`17_6-Ckf0LljJ.webp`,import.meta.url).href,j0=new URL(`17_7-DcAksgCa.webp`,import.meta.url).href,M0=new URL(`17_8-D-bKNXzd.webp`,import.meta.url).href,N0=new URL(`17_9-4Jrr_GUZ.webp`,import.meta.url).href,P0=new URL(`18_10-DgSp0YK_.webp`,import.meta.url).href,F0=new URL(`18_12-CKShon-H.webp`,import.meta.url).href,I0=new URL(`18_13-DeaYZ6uK.webp`,import.meta.url).href,L0=new URL(`18_14-BVxJBcKL.webp`,import.meta.url).href,R0=new URL(`18_15-D7F90Axu.webp`,import.meta.url).href,z0=new URL(`18_16-cWCa6Xx8.webp`,import.meta.url).href,B0=new URL(`18_17-B1lBh4ZO.webp`,import.meta.url).href,V0=new URL(`18_18-Bap4nSQc.webp`,import.meta.url).href,H0=new URL(`18_19-evrAQ44-.webp`,import.meta.url).href,U0=new URL(`18_20-BQMqq8-C.webp`,import.meta.url).href,W0=new URL(`18_21-fZ2xeFKB.webp`,import.meta.url).href,G0=new URL(`18_22-BYMYt_LA.webp`,import.meta.url).href,K0=new URL(`18_23-CYkvO4V7.webp`,import.meta.url).href,q0=new URL(`18_24-DN3WM6Os.webp`,import.meta.url).href,J0=new URL(`18_25-8WHgoRCC.webp`,import.meta.url).href,Y0=new URL(`18_26-B0KJ0YrT.webp`,import.meta.url).href,X0=new URL(`18_27-B6v9tkCT.webp`,import.meta.url).href,Z0=new URL(`18_28-CooAYU35.webp`,import.meta.url).href,Q0=new URL(`18_29-DSZ4Fc_-.webp`,import.meta.url).href,$0=new URL(`18_30-Beor00Nd.webp`,import.meta.url).href,ev=new URL(`18_5-BgP5zjRo.webp`,import.meta.url).href,tv=new URL(`18_6-BJ7h55V3.webp`,import.meta.url).href,nv=new URL(`18_7-CdKEwWcO.webp`,import.meta.url).href,rv=new URL(`18_8-D0e1a65A.webp`,import.meta.url).href,iv=new URL(`18_9-QlIgLypq.webp`,import.meta.url).href,av=new URL(`19_10-Bc0nxB5-.webp`,import.meta.url).href,ov=new URL(`19_11-DJyZnI-v.webp`,import.meta.url).href,sv=new URL(`19_12-BP3D703W.webp`,import.meta.url).href,cv=new URL(`19_13-BAmunz5P.webp`,import.meta.url).href,lv=new URL(`19_14-Bm3JdmnQ.webp`,import.meta.url).href,uv=new URL(`19_15-DbELj7mU.webp`,import.meta.url).href,dv=new URL(`19_16-DR9-kcxI.webp`,import.meta.url).href,fv=new URL(`19_17-2Ipu59N6.webp`,import.meta.url).href,pv=new URL(`19_18-C4fBu0KV.webp`,import.meta.url).href,mv=new URL(`19_19-mEnkbwPb.webp`,import.meta.url).href,hv=new URL(`19_20-Dl_U_QW2.webp`,import.meta.url).href,gv=new URL(`19_21-BggUPVWD.webp`,import.meta.url).href,_v=new URL(`19_22-COjexVgC.webp`,import.meta.url).href,vv=new URL(`19_23-DdcbvGLG.webp`,import.meta.url).href,yv=new URL(`19_24-BQoakyl5.webp`,import.meta.url).href,bv=new URL(`19_25-Bf4-Qtac.webp`,import.meta.url).href,xv=new URL(`19_26-CYphK0OY.webp`,import.meta.url).href,Sv=new URL(`19_27-DsGjmAz0.webp`,import.meta.url).href,Cv=new URL(`19_28-DYPrpu9r.webp`,import.meta.url).href,wv=new URL(`19_29-PV9oXuAE.webp`,import.meta.url).href,Tv=new URL(`19_30-4FHgSCwY.webp`,import.meta.url).href,Ev=new URL(`19_7-Dh5XnSHM.webp`,import.meta.url).href,Dv=new URL(`19_8-CfkKZWnt.webp`,import.meta.url).href,Ov=new URL(`19_9-B9uul0Vr.webp`,import.meta.url).href,kv=new URL(`1_27-7mosWAyq.webp`,import.meta.url).href,Av=new URL(`1_28-YI7rkBxB.webp`,import.meta.url).href,jv=new URL(`1_37-8xI3rg9Z.webp`,import.meta.url).href,Mv=new URL(`1_38-BqYp39fO.webp`,import.meta.url).href,Nv=new URL(`1_39-BElCer1x.webp`,import.meta.url).href,Pv=new URL(`20_10-CMny3aSY.webp`,import.meta.url).href,Fv=new URL(`20_11-CPD7tUH7.webp`,import.meta.url).href,Iv=new URL(`20_12-CF9G4xtY.webp`,import.meta.url).href,Lv=new URL(`20_13-SwyoTBFM.webp`,import.meta.url).href,Rv=new URL(`20_14-CfIw_zzP.webp`,import.meta.url).href,zv=new URL(`20_15-CQxVONNu.webp`,import.meta.url).href,Bv=new URL(`20_16-BF3fgCUJ.webp`,import.meta.url).href,Vv=new URL(`20_17-DB10vxm-.webp`,import.meta.url).href,Hv=new URL(`20_18-CtPk1din.webp`,import.meta.url).href,Uv=new URL(`20_19-RztRkV50.webp`,import.meta.url).href,Wv=new URL(`20_20-gzQyUOqT.webp`,import.meta.url).href,Gv=new URL(`20_21-DjNG2eSJ.webp`,import.meta.url).href,Kv=new URL(`20_22-Cyxg_JJR.webp`,import.meta.url).href,qv=new URL(`20_23-C5qOuwWy.webp`,import.meta.url).href,Jv=new URL(`20_24-BRTm4K_0.webp`,import.meta.url).href,Yv=new URL(`20_25-D7I1W3ZT.webp`,import.meta.url).href,Xv=new URL(`20_26-CTAYX6mI.webp`,import.meta.url).href,Zv=new URL(`20_27-DiV-TUnV.webp`,import.meta.url).href,Qv=new URL(`20_28-CGYVTK6z.webp`,import.meta.url).href,$v=new URL(`20_29-CDOzDf6O.webp`,import.meta.url).href,ey=new URL(`20_7-Gfs_6iKt.webp`,import.meta.url).href,ty=new URL(`20_8-y7wXwlFF.webp`,import.meta.url).href,ny=new URL(`20_9-C7d_aixb.webp`,import.meta.url).href,ry=new URL(`21_13-3KegvWQs.webp`,import.meta.url).href,iy=new URL(`21_14-Da4A9zMT.webp`,import.meta.url).href,ay=new URL(`21_15-C2xF57lG.webp`,import.meta.url).href,oy=new URL(`21_16-Cs7SCSXP.webp`,import.meta.url).href,sy=new URL(`21_17-CSSkE8La.webp`,import.meta.url).href,cy=new URL(`21_18-CVDZB6I3.webp`,import.meta.url).href,ly=new URL(`21_19-CFMqahE9.webp`,import.meta.url).href,uy=new URL(`21_20-XiR68k95.webp`,import.meta.url).href,dy=new URL(`21_21-CCUK_uGb.webp`,import.meta.url).href,fy=new URL(`21_22-Y-FlCSH0.webp`,import.meta.url).href,py=new URL(`21_23-DUfLRVeD.webp`,import.meta.url).href,my=new URL(`21_24-C9sEry_Y.webp`,import.meta.url).href,hy=new URL(`21_25-Ct693xe-.webp`,import.meta.url).href,gy=new URL(`21_26-BqZa5Sn9.webp`,import.meta.url).href,_y=new URL(`21_27-BBtK4tIZ.webp`,import.meta.url).href,vy=new URL(`21_28-BRsfKDdt.webp`,import.meta.url).href,yy=new URL(`21_29-DehxhB7C.webp`,import.meta.url).href,by=new URL(`21_9-DC8lMSDy.webp`,import.meta.url).href,xy=new URL(`22_13-CDnf-h_5.webp`,import.meta.url).href,Sy=new URL(`22_14-TAFUAf-C.webp`,import.meta.url).href,Cy=new URL(`22_15-D2DU0QRz.webp`,import.meta.url).href,wy=new URL(`22_16-C3lCYNeY.webp`,import.meta.url).href,Ty=new URL(`22_17-BNlI2dtm.webp`,import.meta.url).href,Ey=new URL(`22_18-DBJO_rR2.webp`,import.meta.url).href,Dy=new URL(`22_19-CuUoURtM.webp`,import.meta.url).href,Oy=new URL(`22_20-DNj9A9qD.webp`,import.meta.url).href,ky=new URL(`22_21-BoGSDe4x.webp`,import.meta.url).href,Ay=new URL(`22_22-DdpCO9fO.webp`,import.meta.url).href,jy=new URL(`22_23--0vaepY6.webp`,import.meta.url).href,My=new URL(`22_24-Becd3vEV.webp`,import.meta.url).href,Ny=new URL(`22_25-Plj7d0EK.webp`,import.meta.url).href,Py=new URL(`22_26-BFNemch3.webp`,import.meta.url).href,Fy=new URL(`22_27-DfGOmeqt.webp`,import.meta.url).href,Iy=new URL(`22_28-8aiR2qSf.webp`,import.meta.url).href,Ly=new URL(`22_29-BTFUCiv8.webp`,import.meta.url).href,Ry=new URL(`23_14-CrxkamPm.webp`,import.meta.url).href,zy=new URL(`23_15-CROMGdAt.webp`,import.meta.url).href,By=new URL(`23_16-CCi9iXg9.webp`,import.meta.url).href,Vy=new URL(`23_17-Ch8_ldmj.webp`,import.meta.url).href,Hy=new URL(`23_18-BBNqOoeB.webp`,import.meta.url).href,Uy=new URL(`23_19-D78U2r36.webp`,import.meta.url).href,Wy=new URL(`23_20-Ctm1AcYp.webp`,import.meta.url).href,Gy=new URL(`23_21-BmNqQiaV.webp`,import.meta.url).href,Ky=new URL(`23_22-DuNXZDzP.webp`,import.meta.url).href,qy=new URL(`23_23-Brut14mu.webp`,import.meta.url).href,Jy=new URL(`23_24-CkgPbEs0.webp`,import.meta.url).href,Yy=new URL(`23_25-CYrssRgR.webp`,import.meta.url).href,Xy=new URL(`23_26-BnvMQgo1.webp`,import.meta.url).href,Zy=new URL(`23_27-xvoh-TqZ.webp`,import.meta.url).href,Qy=new URL(`23_28-BMNP3S2O.webp`,import.meta.url).href,$y=new URL(`24_16-DcSDun8Z.webp`,import.meta.url).href,e2=new URL(`24_17-DR3PD4ZF.webp`,import.meta.url).href,t2=new URL(`24_18-BTBM0sbi.webp`,import.meta.url).href,n2=new URL(`24_19-F6DvbB1q.webp`,import.meta.url).href,r2=new URL(`24_20-uGriMhHz.webp`,import.meta.url).href,i2=new URL(`24_21-DoRwxyex.webp`,import.meta.url).href,a2=new URL(`24_24-ChYGUAQP.webp`,import.meta.url).href,o2=new URL(`24_25-8xXuQsz0.webp`,import.meta.url).href,s2=new URL(`24_26-D8Ib5sBr.webp`,import.meta.url).href,c2=new URL(`24_27-ChVZtJEm.webp`,import.meta.url).href,l2=new URL(`24_28-BlJ-Gnhn.webp`,import.meta.url).href,u2=new URL(`24_29-4LJ9dH_S.webp`,import.meta.url).href,d2=new URL(`24_33-DSWJTc8v.webp`,import.meta.url).href,f2=new URL(`25_18-awydRk5T.webp`,import.meta.url).href,p2=new URL(`25_19-D6LzdfwM.webp`,import.meta.url).href,m2=new URL(`25_20-niNSsBSq.webp`,import.meta.url).href,h2=new URL(`25_21-BMQAdZ_u.webp`,import.meta.url).href,g2=new URL(`25_23-syKqSfdd.webp`,import.meta.url).href,_2=new URL(`25_24-CxvItb-1.webp`,import.meta.url).href,v2=new URL(`25_25-BeKnVpD5.webp`,import.meta.url).href,y2=new URL(`25_26-C8sAJp1B.webp`,import.meta.url).href,b2=new URL(`25_27-BH9YrznE.webp`,import.meta.url).href,x2=new URL(`25_29-DQrLvN0p.webp`,import.meta.url).href,S2=new URL(`26_21-DFhYzhCt.webp`,import.meta.url).href,C2=new URL(`26_23-BPbx2Sxa.webp`,import.meta.url).href,w2=new URL(`26_24-tXzsA-TA.webp`,import.meta.url).href,T2=new URL(`26_25-CGHOK4tO.webp`,import.meta.url).href,E2=new URL(`26_26-DUcOJdoV.webp`,import.meta.url).href,D2=new URL(`26_31-B2qfW1Fj.webp`,import.meta.url).href,O2=new URL(`26_32-BPZz2Q1e.webp`,import.meta.url).href,k2=new URL(`27_24-CVKMpLX_.webp`,import.meta.url).href,A2=new URL(`27_25-Y-vYBs2B.webp`,import.meta.url).href,j2=new URL(`2_24-BSclCpYx.webp`,import.meta.url).href,M2=new URL(`2_25-BP-Z50r3.webp`,import.meta.url).href,N2=new URL(`2_26-COfrHFs_.webp`,import.meta.url).href,P2=new URL(`2_27-BJwoGquU.webp`,import.meta.url).href,F2=new URL(`2_28-mZuxpLJ5.webp`,import.meta.url).href,I2=new URL(`2_29-BianiryY.webp`,import.meta.url).href,L2=new URL(`2_36-CABJcr4h.webp`,import.meta.url).href,R2=new URL(`2_37-DyvJ0EEV.webp`,import.meta.url).href,z2=new URL(`2_38-DLIoSTiw.webp`,import.meta.url).href,B2=new URL(`2_39-Dpi2feCv.webp`,import.meta.url).href,V2=new URL(`3_21-DfYmbFAi.webp`,import.meta.url).href,H2=new URL(`3_22-Cr-pHR_T.webp`,import.meta.url).href,U2=new URL(`3_23-IsPn-qOI.webp`,import.meta.url).href,W2=new URL(`3_24-BahykMK9.webp`,import.meta.url).href,G2=new URL(`3_25-DoWB7bnt.webp`,import.meta.url).href,K2=new URL(`3_26-C4gYMOjZ.webp`,import.meta.url).href,q2=new URL(`3_27-DvrdnINS.webp`,import.meta.url).href,J2=new URL(`3_28-BU5kYhlt.webp`,import.meta.url).href,Y2=new URL(`3_29-X_sazk6e.webp`,import.meta.url).href,X2=new URL(`3_35-BoEiJe9y.webp`,import.meta.url).href,Z2=new URL(`3_36-CzTcOwcb.webp`,import.meta.url).href,Q2=new URL(`3_37-su6BlUkR.webp`,import.meta.url).href,$2=new URL(`3_38-BY46DBU2.webp`,import.meta.url).href,e4=new URL(`3_39-CBPfkDAl.webp`,import.meta.url).href,t4=new URL(`4_22-_iX0-5xB.webp`,import.meta.url).href,n4=new URL(`4_23-DP4WaRbo.webp`,import.meta.url).href,r4=new URL(`4_24-CjQjXpb2.webp`,import.meta.url).href,i4=new URL(`4_25-CS9VwhQV.webp`,import.meta.url).href,a4=new URL(`4_26-CHueQ_IT.webp`,import.meta.url).href,o4=new URL(`4_27-BMeQMREl.webp`,import.meta.url).href,s4=new URL(`4_28-IAjLKgZS.webp`,import.meta.url).href,c4=new URL(`4_29-DagE227E.webp`,import.meta.url).href,l4=new URL(`4_35-CVizCUHG.webp`,import.meta.url).href,u4=new URL(`4_36-BzRkZS82.webp`,import.meta.url).href,d4=new URL(`5_22-BP9g3p1r.webp`,import.meta.url).href,f4=new URL(`5_23-BvwFKLhl.webp`,import.meta.url).href,p4=new URL(`5_24-D8HgqBFa.webp`,import.meta.url).href,m4=new URL(`5_25-AYJZmsU5.webp`,import.meta.url).href,h4=new URL(`5_26-wI5s2Mm8.webp`,import.meta.url).href,g4=new URL(`5_27-Bw_GWksd.webp`,import.meta.url).href,_4=new URL(`5_28-BklPxhfc.webp`,import.meta.url).href,v4=new URL(`5_29-rN-m36Nw.webp`,import.meta.url).href,y4=new URL(`5_30-CasYxCgp.webp`,import.meta.url).href,b4=new URL(`5_31-Ct3FduCI.webp`,import.meta.url).href,x4=new URL(`6_18-BR7_-2-H.webp`,import.meta.url).href,S4=new URL(`6_19-tOChJQ2A.webp`,import.meta.url).href,C4=new URL(`6_21-D9PzndUs.webp`,import.meta.url).href,w4=new URL(`6_22-B2DnF_di.webp`,import.meta.url).href,T4=new URL(`6_23-Cx-k_Rol.webp`,import.meta.url).href,E4=new URL(`6_24-CPZf0uC-.webp`,import.meta.url).href,D4=new URL(`6_25-CHv0zu7M.webp`,import.meta.url).href,O4=new URL(`6_26-BSmwa961.webp`,import.meta.url).href,k4=new URL(`6_27-jNZ0ow8B.webp`,import.meta.url).href,A4=new URL(`6_28-khxYtlEX.webp`,import.meta.url).href,j4=new URL(`6_29-BTsOW3wj.webp`,import.meta.url).href,M4=new URL(`6_30-BzfUw0v-.webp`,import.meta.url).href,N4=new URL(`7_17-C54Ex_Zj.webp`,import.meta.url).href,P4=new URL(`7_18-4Jrk6oWB.webp`,import.meta.url).href,F4=new URL(`7_19-Dl4B0LBt.webp`,import.meta.url).href,I4=new URL(`7_20-CzZB8hdC.webp`,import.meta.url).href,L4=new URL(`7_21-CS6_lJhy.webp`,import.meta.url).href,R4=new URL(`7_22-CxZDBi70.webp`,import.meta.url).href,z4=new URL(`7_23-CfWjsNRF.webp`,import.meta.url).href,B4=new URL(`7_24-Bxb-iAh_.webp`,import.meta.url).href,V4=new URL(`7_25-BTc65pxa.webp`,import.meta.url).href,H4=new URL(`7_26-CdCL-IWg.webp`,import.meta.url).href,U4=new URL(`7_27-Oh-9vL4D.webp`,import.meta.url).href,W4=new URL(`7_28-CpVm4qmw.webp`,import.meta.url).href,G4=new URL(`8_17-g5YAUDrY.webp`,import.meta.url).href,K4=new URL(`8_18-B_hEKFD6.webp`,import.meta.url).href,q4=new URL(`8_19-RGE5fO5b.webp`,import.meta.url).href,J4=new URL(`8_20-BFw9lJ1u.webp`,import.meta.url).href,Y4=new URL(`8_21-CqbmynG6.webp`,import.meta.url).href,X4=new URL(`8_22-CchZc2fR.webp`,import.meta.url).href,Z4=new URL(`8_23-BisTEwQu.webp`,import.meta.url).href,Q4=new URL(`8_24-BLMmMjN1.webp`,import.meta.url).href,$4=new URL(`8_25-BEgxTS3T.webp`,import.meta.url).href,e3=new URL(`8_26-DjFu9MHx.webp`,import.meta.url).href,t3=new URL(`8_27-BpMXyWYT.webp`,import.meta.url).href,n3=new URL(`8_28-BNu4apuY.webp`,import.meta.url).href,r3=new URL(`9_16-BxWjGp97.webp`,import.meta.url).href,i3=new URL(`9_17-CxdaFYnf.webp`,import.meta.url).href,a3=new URL(`9_18-G7of0grt.webp`,import.meta.url).href,o3=new URL(`9_19-DuCo41jc.webp`,import.meta.url).href,s3=new URL(`9_20-PMTL5LTJ.webp`,import.meta.url).href,c3=new URL(`9_21-Bcojee5s.webp`,import.meta.url).href,l3=new URL(`9_22-s6iPxwqE.webp`,import.meta.url).href,u3=new URL(`9_23-Dv9xN9f1.webp`,import.meta.url).href,d3=new URL(`9_24-jbsEDeJt.webp`,import.meta.url).href,f3=new URL(`9_25-BO2mz5pR.webp`,import.meta.url).href,p3=new URL(`9_26-Cf2wDNZc.webp`,import.meta.url).href,m3=new URL(`9_27-CNy1f4BG.webp`,import.meta.url).href,h3=new URL(`9_28-DaJyDomv.webp`,import.meta.url).href,g3=new URL(`9_29-BUNOFUao.webp`,import.meta.url).href,_3=new URL(`9_31-BVlzXe1l.webp`,import.meta.url).href,v3=new URL(`10_44-Odc1P5mv.webp`,import.meta.url).href,y3=new URL(`10_45-Da7ZKbX4.webp`,import.meta.url).href,b3=new URL(`10_50-BG2SJDst.webp`,import.meta.url).href,x3=new URL(`10_51-Ifw-CaZB.webp`,import.meta.url).href,S3=new URL(`10_55-CL8mvQIq.webp`,import.meta.url).href,C3=new URL(`10_56-DXxMrfCG.webp`,import.meta.url).href,w3=new URL(`10_57-uOu-lT3o.webp`,import.meta.url).href,T3=new URL(`11_44-DxPM3_Zb.webp`,import.meta.url).href,E3=new URL(`11_45-BbwzMTJE.webp`,import.meta.url).href,D3=new URL(`11_51-Cx5ty26O.webp`,import.meta.url).href,O3=new URL(`11_54-C0olKfqW.webp`,import.meta.url).href,k3=new URL(`11_55-yNOpkHF9.webp`,import.meta.url).href,A3=new URL(`11_56-PfYFz8bn.webp`,import.meta.url).href,j3=new URL(`11_60-JPblj6cO.webp`,import.meta.url).href,M3=new URL(`12_44-CC6q1366.webp`,import.meta.url).href,N3=new URL(`12_45-BlsfSnX5.webp`,import.meta.url).href,P3=new URL(`12_46-BWdAPJsk.webp`,import.meta.url).href,F3=new URL(`12_47-CL-t2G8f.webp`,import.meta.url).href,I3=new URL(`12_48-N6NfZweo.webp`,import.meta.url).href,L3=new URL(`12_53-CpdO18fD.webp`,import.meta.url).href,R3=new URL(`12_54-F2LChjwt.webp`,import.meta.url).href,z3=new URL(`12_55-CHXXV9sk.webp`,import.meta.url).href,B3=new URL(`12_56-CHYQiv9F.webp`,import.meta.url).href,V3=new URL(`13_43-ChJyJWII.webp`,import.meta.url).href,H3=new URL(`13_44-sShC4j3h.webp`,import.meta.url).href,U3=new URL(`13_45-BMaeArZ9.webp`,import.meta.url).href,W3=new URL(`13_47-BnquNMMD.webp`,import.meta.url).href,G3=new URL(`13_48-BKb0YMxT.webp`,import.meta.url).href,K3=new URL(`13_49-Hp2_aKGS.webp`,import.meta.url).href,q3=new URL(`13_53-C6FAPjE0.webp`,import.meta.url).href,J3=new URL(`13_54-DtqP7n-L.webp`,import.meta.url).href,Y3=new URL(`13_55-BQd_sKlK.webp`,import.meta.url).href,X3=new URL(`13_56-DOvzaDB_.webp`,import.meta.url).href,Z3=new URL(`13_57-B2wPMYT1.webp`,import.meta.url).href,Q3=new URL(`14_40-DtnVQcHO.webp`,import.meta.url).href,$3=new URL(`14_41-dWWXVfJn.webp`,import.meta.url).href,e6=new URL(`14_42-BaG64v6l.webp`,import.meta.url).href,t6=new URL(`14_43-sD1GNG1n.webp`,import.meta.url).href,n6=new URL(`14_44-blI5wv1q.webp`,import.meta.url).href,r6=new URL(`14_46-C2dKzDol.webp`,import.meta.url).href,i6=new URL(`14_47-CSGQvmJW.webp`,import.meta.url).href,a6=new URL(`14_48-C9iPSFYe.webp`,import.meta.url).href,o6=new URL(`14_49-C6td7Du6.webp`,import.meta.url).href,s6=new URL(`14_53--Pl3oF0g.webp`,import.meta.url).href,c6=new URL(`14_54-D4Bwwfgd.webp`,import.meta.url).href,l6=new URL(`14_55-Yj7N53p1.webp`,import.meta.url).href,u6=new URL(`14_56-CZ0qVzY3.webp`,import.meta.url).href,d6=new URL(`14_57-DQHueOgG.webp`,import.meta.url).href,f6=new URL(`15_37-CGoX5CLL.webp`,import.meta.url).href,p6=new URL(`15_39-BuKcGH1n.webp`,import.meta.url).href,m6=new URL(`15_40-COi4Iy5m.webp`,import.meta.url).href,h6=new URL(`15_41-Doy7jHZe.webp`,import.meta.url).href,g6=new URL(`15_42-DExBPSj7.webp`,import.meta.url).href,_6=new URL(`15_44-DO-bp3sd.webp`,import.meta.url).href,v6=new URL(`15_45-QpkZmGBS.webp`,import.meta.url).href,y6=new URL(`15_46-B5uGPPOT.webp`,import.meta.url).href,b6=new URL(`15_49-Bnh2d-BX.webp`,import.meta.url).href,x6=new URL(`15_50-DD8cOiGv.webp`,import.meta.url).href,S6=new URL(`15_51-CB-R6VJB.webp`,import.meta.url).href,C6=new URL(`15_52-C7fnr6DH.webp`,import.meta.url).href,w6=new URL(`15_53-DrcUcQa0.webp`,import.meta.url).href,T6=new URL(`15_54-CxHxFxfF.webp`,import.meta.url).href,E6=new URL(`15_55-bF3pwOHu.webp`,import.meta.url).href,D6=new URL(`15_56-D7E-HFuY.webp`,import.meta.url).href,O6=new URL(`16_36-CeVMOccD.webp`,import.meta.url).href,k6=new URL(`16_37-D4eWf7xt.webp`,import.meta.url).href,A6=new URL(`16_38-DjEzjYVW.webp`,import.meta.url).href,j6=new URL(`16_39-BsfXhFGc.webp`,import.meta.url).href,M6=new URL(`16_40-_pxBrUhw.webp`,import.meta.url).href,N6=new URL(`16_41-vFIDVuNI.webp`,import.meta.url).href,P6=new URL(`16_49-Dd-dtehT.webp`,import.meta.url).href,F6=new URL(`16_50-CIN42foz.webp`,import.meta.url).href,I6=new URL(`16_51-BRCMXaGX.webp`,import.meta.url).href,L6=new URL(`16_52-DAOPwcPh.webp`,import.meta.url).href,R6=new URL(`16_53-DTSf_Q-d.webp`,import.meta.url).href,z6=new URL(`16_56-DFcPMk9h.webp`,import.meta.url).href,B6=new URL(`17_35-BQUGhRIl.webp`,import.meta.url).href,V6=new URL(`17_36-BiUTh0bJ.webp`,import.meta.url).href,H6=new URL(`17_39-BVxF4x3y.webp`,import.meta.url).href,U6=new URL(`17_40-L926atDg.webp`,import.meta.url).href,W6=new URL(`17_49-CBnajd89.webp`,import.meta.url).href,G6=new URL(`17_51-Dk8l8TtC.webp`,import.meta.url).href,K6=new URL(`17_52-C4b7z-35.webp`,import.meta.url).href,q6=new URL(`17_54-BAnuHnpH.webp`,import.meta.url).href,J6=new URL(`17_55-BTL1SBZC.webp`,import.meta.url).href,Y6=new URL(`17_57-C6p7DCTT.webp`,import.meta.url).href,X6=new URL(`18_34-DXMm0jsI.webp`,import.meta.url).href,Z6=new URL(`18_35-BctCBM0s.webp`,import.meta.url).href,Q6=new URL(`18_39-CFz7sNwK.webp`,import.meta.url).href,$6=new URL(`18_40-B2gUTg20.webp`,import.meta.url).href,eb=new URL(`18_55-BPZ1d4a_.webp`,import.meta.url).href,tb=new URL(`18_56-DKw6ip8r.webp`,import.meta.url).href,nb=new URL(`18_57-dRcKCQFF.webp`,import.meta.url).href,rb=new URL(`19_34-DOCRitP2.webp`,import.meta.url).href,ib=new URL(`19_35-DahpvSJn.webp`,import.meta.url).href,ab=new URL(`19_38-eKRR6SKn.webp`,import.meta.url).href,ob=new URL(`19_39-DmBdZvM9.webp`,import.meta.url).href,sb=new URL(`19_40-u8zHepF4.webp`,import.meta.url).href,cb=new URL(`19_41-C_Yasc3b.webp`,import.meta.url).href,lb=new URL(`19_48-Dq0FKuhG.webp`,import.meta.url).href,ub=new URL(`19_53-CZ1kuv-f.webp`,import.meta.url).href,db=new URL(`19_54-BpV0_RLD.webp`,import.meta.url).href,fb=new URL(`19_55-mktQfowr.webp`,import.meta.url).href,pb=new URL(`19_56-B2swKFPu.webp`,import.meta.url).href,mb=new URL(`19_57-C5RtBZWW.webp`,import.meta.url).href,hb=new URL(`19_58-BRiIJz6v.webp`,import.meta.url).href,gb=new URL(`20_34-7yl4qeio.webp`,import.meta.url).href,_b=new URL(`20_35-CqT2L9kJ.webp`,import.meta.url).href,vb=new URL(`20_36-CpSnuaX-.webp`,import.meta.url).href,yb=new URL(`20_37-CvHKSEZz.webp`,import.meta.url).href,bb=new URL(`20_38-CNOUZvlu.webp`,import.meta.url).href,xb=new URL(`20_39-ChuYSm8f.webp`,import.meta.url).href,Sb=new URL(`20_40-0bITUZWU.webp`,import.meta.url).href,Cb=new URL(`20_41-Ca-WLSjR.webp`,import.meta.url).href,wb=new URL(`20_54-Dn7mufQW.webp`,import.meta.url).href,Tb=new URL(`20_55-AK8E8F1D.webp`,import.meta.url).href,Eb=new URL(`20_56-CLV_bWkS.webp`,import.meta.url).href,Db=new URL(`20_57-BpLPFSVJ.webp`,import.meta.url).href,Ob=new URL(`20_58-CGT-qGpH.webp`,import.meta.url).href,kb=new URL(`20_59-BVruOIko.webp`,import.meta.url).href,Ab=new URL(`21_32-Cy1EzN-r.webp`,import.meta.url).href,jb=new URL(`21_33-CSqVt4-t.webp`,import.meta.url).href,Mb=new URL(`21_34-DZ0yOYLb.webp`,import.meta.url).href,Nb=new URL(`21_35-DaJR0led.webp`,import.meta.url).href,Pb=new URL(`21_36-DIk0Szpd.webp`,import.meta.url).href,Fb=new URL(`21_37-qeGBY50m.webp`,import.meta.url).href,Ib=new URL(`21_38-BXMQDM3A.webp`,import.meta.url).href,Lb=new URL(`21_39-BgZ4Yxox.webp`,import.meta.url).href,Rb=new URL(`21_40-CeeyCGCV.webp`,import.meta.url).href,zb=new URL(`21_54-wmPTxyDl.webp`,import.meta.url).href,Bb=new URL(`21_56-DyFTVQm2.webp`,import.meta.url).href,Vb=new URL(`21_57-M3GsGWKK.webp`,import.meta.url).href,Hb=new URL(`21_59-DWYGWnkK.webp`,import.meta.url).href,Ub=new URL(`21_60-eAXO0_mx.webp`,import.meta.url).href,Wb=new URL(`22_35-YRcT0v5w.webp`,import.meta.url).href,Gb=new URL(`22_36-CnMACK_y.webp`,import.meta.url).href,Kb=new URL(`22_37-DhkCpxJ-.webp`,import.meta.url).href,qb=new URL(`22_38-BYTKmsHA.webp`,import.meta.url).href,Jb=new URL(`22_39-gWIhZDNs.webp`,import.meta.url).href,Yb=new URL(`22_40-hHNVeXcH.webp`,import.meta.url).href,Xb=new URL(`22_55-Bn1_iygV.webp`,import.meta.url).href,Zb=new URL(`22_60-1gTnfN80.webp`,import.meta.url).href,Qb=new URL(`22_61-BDhteEzy.webp`,import.meta.url).href,$b=new URL(`23_35-B0ontZQJ.webp`,import.meta.url).href,e8=new URL(`23_37-hJrL9ibl.webp`,import.meta.url).href,t8=new URL(`23_38-CPakCCbe.webp`,import.meta.url).href,n8=new URL(`23_39-BCEOeIV3.webp`,import.meta.url).href,r8=new URL(`23_41-BzuHgvar.webp`,import.meta.url).href,i8=new URL(`23_44-BHLN3aY-.webp`,import.meta.url).href,a8=new URL(`23_45-DQ4gZk7y.webp`,import.meta.url).href,o8=new URL(`23_55-B-aK5Meo.webp`,import.meta.url).href,s8=new URL(`23_56-CdI2YQoA.webp`,import.meta.url).href,c8=new URL(`24_33-BTWKPJv_.webp`,import.meta.url).href,l8=new URL(`24_34-DFugpX-E.webp`,import.meta.url).href,u8=new URL(`24_35-IPc13qnU.webp`,import.meta.url).href,d8=new URL(`24_37-l5Oij_hq.webp`,import.meta.url).href,f8=new URL(`24_38-By684y2t.webp`,import.meta.url).href,p8=new URL(`24_46-DIbNTsO2.webp`,import.meta.url).href,m8=new URL(`24_53-CPfAF8jp.webp`,import.meta.url).href,h8=new URL(`24_54-Do0C-PWb.webp`,import.meta.url).href,g8=new URL(`24_55-uU6yDnM8.webp`,import.meta.url).href,_8=new URL(`24_56-B28SpC2-.webp`,import.meta.url).href,v8=new URL(`24_57-D45nkpAG.webp`,import.meta.url).href,y8=new URL(`25_32-BUQdEDIV.webp`,import.meta.url).href,b8=new URL(`25_33-Bxuw-05A.webp`,import.meta.url).href,x8=new URL(`25_34-B0GgMVB-.webp`,import.meta.url).href,S8=new URL(`25_35-BssDwzl_.webp`,import.meta.url).href,C8=new URL(`25_36-CgQEgUTs.webp`,import.meta.url).href,w8=new URL(`25_53-eXg38jB5.webp`,import.meta.url).href,T8=new URL(`25_54-Dg6q44W6.webp`,import.meta.url).href,E8=new URL(`25_55-CQXU8Skk.webp`,import.meta.url).href,D8=new URL(`25_56-Bh8fz-4G.webp`,import.meta.url).href,O8=new URL(`26_10-Dqp6kmYu.webp`,import.meta.url).href,k8=new URL(`26_17-B1YXYrI2.webp`,import.meta.url).href,A8=new URL(`26_19-DGdYB2lR.webp`,import.meta.url).href,j8=new URL(`26_31-BIwPnPj4.webp`,import.meta.url).href,M8=new URL(`26_32-MVIw4HA7.webp`,import.meta.url).href,N8=new URL(`26_33-BU5M6RLp.webp`,import.meta.url).href,P8=new URL(`26_34-CSdl74Ne.webp`,import.meta.url).href,F8=new URL(`26_35-BxiLPsBi.webp`,import.meta.url).href,I8=new URL(`26_37-Bm98Z0aT.webp`,import.meta.url).href,L8=new URL(`26_40-CYTCoKRH.webp`,import.meta.url).href,R8=new URL(`26_41-DBYWjT5L.webp`,import.meta.url).href,z8=new URL(`26_42-CZFmcfOA.webp`,import.meta.url).href,B8=new URL(`26_51-Bs4e8qqi.webp`,import.meta.url).href,V8=new URL(`26_52-Do6EleYI.webp`,import.meta.url).href,H8=new URL(`26_53-C1zYQ_-y.webp`,import.meta.url).href,U8=new URL(`26_54-DyendyJ1.webp`,import.meta.url).href,W8=new URL(`26_55-BTIVKDl1.webp`,import.meta.url).href,G8=new URL(`26_6-BSgLiLT5.webp`,import.meta.url).href,K8=new URL(`26_7-DLKrYzY5.webp`,import.meta.url).href,q8=new URL(`26_8-ie2_tG0R.webp`,import.meta.url).href,J8=new URL(`26_9-SrQzVXLj.webp`,import.meta.url).href,Y8=new URL(`27_10-DM2SdHXD.webp`,import.meta.url).href,X8=new URL(`27_11-CY6EwNm5.webp`,import.meta.url).href,Z8=new URL(`27_12-B-v2TQHd.webp`,import.meta.url).href,Q8=new URL(`27_16-DDASA8XL.webp`,import.meta.url).href,$8=new URL(`27_17-CfYEj9RU.webp`,import.meta.url).href,ex=new URL(`27_31-BVh6j0Yh.webp`,import.meta.url).href,tx=new URL(`27_32-BtnrGCgv.webp`,import.meta.url).href,nx=new URL(`27_33-Bo_Y4trG.webp`,import.meta.url).href,rx=new URL(`27_34-BW2gZabl.webp`,import.meta.url).href,ix=new URL(`27_35-DqQO0047.webp`,import.meta.url).href,ax=new URL(`27_36-gvqyuhKA.webp`,import.meta.url).href,ox=new URL(`27_37-BlsEykjw.webp`,import.meta.url).href,sx=new URL(`27_41-BdKfV0fK.webp`,import.meta.url).href,cx=new URL(`27_42-BMDDwKzg.webp`,import.meta.url).href,lx=new URL(`27_50-Ga-JkfU9.webp`,import.meta.url).href,ux=new URL(`27_51-CE4oafkY.webp`,import.meta.url).href,dx=new URL(`27_52-BKJDgG_3.webp`,import.meta.url).href,fx=new URL(`27_53-DPq_i5lf.webp`,import.meta.url).href,px=new URL(`27_54-tks_gEs5.webp`,import.meta.url).href,mx=new URL(`27_55-C0E02kkt.webp`,import.meta.url).href,hx=new URL(`27_56-CmAnmL37.webp`,import.meta.url).href,gx=new URL(`27_6-C0wLO79i.webp`,import.meta.url).href,_x=new URL(`27_7-tEl9Dv_5.webp`,import.meta.url).href,vx=new URL(`27_8-DTfgztFw.webp`,import.meta.url).href,yx=new URL(`27_9-XriPpmIr.webp`,import.meta.url).href,bx=new URL(`28_10-qcAkwmNx.webp`,import.meta.url).href,xx=new URL(`28_11-CQosN3nh.webp`,import.meta.url).href,Sx=new URL(`28_12-DbVR3UAk.webp`,import.meta.url).href,Cx=new URL(`28_13-DWEmcHBe.webp`,import.meta.url).href,wx=new URL(`28_15-aod5Uge1.webp`,import.meta.url).href,Tx=new URL(`28_16-DfS-9Dap.webp`,import.meta.url).href,Ex=new URL(`28_31-CJkk4bud.webp`,import.meta.url).href,Dx=new URL(`28_32-Dg69SyVK.webp`,import.meta.url).href,Ox=new URL(`28_33-Bm_hBYeI.webp`,import.meta.url).href,kx=new URL(`28_34-xUndEkv5.webp`,import.meta.url).href,Ax=new URL(`28_35-BYYyaNMA.webp`,import.meta.url).href,jx=new URL(`28_36-B06aYY3A.webp`,import.meta.url).href,Mx=new URL(`28_37-Bh1SqLyK.webp`,import.meta.url).href,Nx=new URL(`28_50-6HVZHfEw.webp`,import.meta.url).href,Px=new URL(`28_51-DdS-tFMu.webp`,import.meta.url).href,Fx=new URL(`28_52-e2CAcVDE.webp`,import.meta.url).href,Ix=new URL(`28_53-BP9MFOMN.webp`,import.meta.url).href,Lx=new URL(`28_54-CidvcmDD.webp`,import.meta.url).href,Rx=new URL(`28_55-DOVmErv3.webp`,import.meta.url).href,zx=new URL(`28_56-D8XTWp5E.webp`,import.meta.url).href,Bx=new URL(`28_57-BMVywhjP.webp`,import.meta.url).href,Vx=new URL(`28_58-Dy4HXtsu.webp`,import.meta.url).href,Hx=new URL(`28_6-DqhzyeD4.webp`,import.meta.url).href,Ux=new URL(`28_7-DbCwJ3IX.webp`,import.meta.url).href,Wx=new URL(`28_8-D2khYz9-.webp`,import.meta.url).href,Gx=new URL(`28_9-CBL6aC-7.webp`,import.meta.url).href,Kx=new URL(`29_10-CzBQnN8_.webp`,import.meta.url).href,qx=new URL(`29_11-hBWuJJ9g.webp`,import.meta.url).href,Jx=new URL(`29_12-BbBFyQHW.webp`,import.meta.url).href,Yx=new URL(`29_13-m77F-CTA.webp`,import.meta.url).href,Xx=new URL(`29_14-C5-zCPFH.webp`,import.meta.url).href,Zx=new URL(`29_15-C6uQvdhZ.webp`,import.meta.url).href,Qx=new URL(`29_19-CfrLtz92.webp`,import.meta.url).href,$x=new URL(`29_30-BkwbGjNn.webp`,import.meta.url).href,e5=new URL(`29_31-DJjye1cx.webp`,import.meta.url).href,t5=new URL(`29_32-DBkq9rHb.webp`,import.meta.url).href,n5=new URL(`29_33-DBjAsqdw.webp`,import.meta.url).href,r5=new URL(`29_34-CV4xCLL_.webp`,import.meta.url).href,i5=new URL(`29_35-D_slNxGN.webp`,import.meta.url).href,a5=new URL(`29_36-DbF1nNBu.webp`,import.meta.url).href,o5=new URL(`29_37-BhH657qz.webp`,import.meta.url).href,s5=new URL(`29_4-BuLBEDxl.webp`,import.meta.url).href,c5=new URL(`29_5-B9mzktOr.webp`,import.meta.url).href,l5=new URL(`29_50-CbpdIDOf.webp`,import.meta.url).href,u5=new URL(`29_51-CUpuBDsA.webp`,import.meta.url).href,d5=new URL(`29_52-CVPOdpyd.webp`,import.meta.url).href,f5=new URL(`29_53-9fOWRJGx.webp`,import.meta.url).href,p5=new URL(`29_54-QslpoOiH.webp`,import.meta.url).href,m5=new URL(`29_55-C0GkfWie.webp`,import.meta.url).href,h5=new URL(`29_56-SsuCzFyT.webp`,import.meta.url).href,g5=new URL(`29_59-DyGjHJSb.webp`,import.meta.url).href,_5=new URL(`29_7-CYlKaOSL.webp`,import.meta.url).href,v5=new URL(`29_8-COowyvUU.webp`,import.meta.url).href,y5=new URL(`29_9-COFR_c-k.webp`,import.meta.url).href,b5=new URL(`30_10-BnwfJsgt.webp`,import.meta.url).href,x5=new URL(`30_11-DlcFLHjF.webp`,import.meta.url).href,S5=new URL(`30_13-CHhtlgc2.webp`,import.meta.url).href,C5=new URL(`30_19-DSKgJlq2.webp`,import.meta.url).href,w5=new URL(`30_20-Cg1jsPd7.webp`,import.meta.url).href,T5=new URL(`30_21-1zDBms3L.webp`,import.meta.url).href,E5=new URL(`30_27-sJbhK4vh.webp`,import.meta.url).href,D5=new URL(`30_28-D5q6YQcd.webp`,import.meta.url).href,O5=new URL(`30_29-D_jV0HYO.webp`,import.meta.url).href,k5=new URL(`30_30-oaAL-tz8.webp`,import.meta.url).href,A5=new URL(`30_31-ZQFcgXg-.webp`,import.meta.url).href,j5=new URL(`30_34-EpUYPHDA.webp`,import.meta.url).href,M5=new URL(`30_35-Bkb330Bn.webp`,import.meta.url).href,N5=new URL(`30_36-DIs3RYYP.webp`,import.meta.url).href,P5=new URL(`30_37-CwD2SYLl.webp`,import.meta.url).href,F5=new URL(`30_4-jrjjTg8X.webp`,import.meta.url).href,I5=new URL(`30_49-Bvw7hfNK.webp`,import.meta.url).href,L5=new URL(`30_5-UvixQO9C.webp`,import.meta.url).href,R5=new URL(`30_50-_62AvXrO.webp`,import.meta.url).href,z5=new URL(`30_51-DllhABBa.webp`,import.meta.url).href,B5=new URL(`30_52-HirDzaxK.webp`,import.meta.url).href,V5=new URL(`30_54-DhLdiunF.webp`,import.meta.url).href,H5=new URL(`30_6-evHa0KqF.webp`,import.meta.url).href,U5=new URL(`31_10-C-1WRJ5a.webp`,import.meta.url).href,W5=new URL(`31_11-ClnfYsqn.webp`,import.meta.url).href,G5=new URL(`31_12-NE0v0M39.webp`,import.meta.url).href,K5=new URL(`31_13-DEuwdSk1.webp`,import.meta.url).href,q5=new URL(`31_20-BAsp5qLg.webp`,import.meta.url).href,J5=new URL(`31_21-C8ThvlNS.webp`,import.meta.url).href,Y5=new URL(`31_22-Cpht3yhb.webp`,import.meta.url).href,X5=new URL(`31_23-8J2FBzWY.webp`,import.meta.url).href,Z5=new URL(`31_24-Chw7H-PH.webp`,import.meta.url).href,Q5=new URL(`31_25-CGy-b3Jc.webp`,import.meta.url).href,$5=new URL(`31_26-DVmQJ8o-.webp`,import.meta.url).href,e7=new URL(`31_27-CXCu8P3-.webp`,import.meta.url).href,t7=new URL(`31_28-CmcNR5k8.webp`,import.meta.url).href,n7=new URL(`31_30-Dy4zroMH.webp`,import.meta.url).href,r7=new URL(`31_31-DmO6eFv8.webp`,import.meta.url).href,i7=new URL(`31_35-qYRJjyZn.webp`,import.meta.url).href,a7=new URL(`31_36-CsbXqz7H.webp`,import.meta.url).href,o7=new URL(`31_37-DnYczpBi.webp`,import.meta.url).href,s7=new URL(`31_41-WHaOH7Ql.webp`,import.meta.url).href,c7=new URL(`31_48-C3vkTOSi.webp`,import.meta.url).href,l7=new URL(`31_49-C2CTkTH5.webp`,import.meta.url).href,u7=new URL(`31_5-BnnkGg8b.webp`,import.meta.url).href,d7=new URL(`31_50-DEWVk1ff.webp`,import.meta.url).href,f7=new URL(`31_59-BiSFfYDY.webp`,import.meta.url).href,p7=new URL(`31_6-D1JcjjRd.webp`,import.meta.url).href,m7=new URL(`31_60-BgsTeke0.webp`,import.meta.url).href,h7=new URL(`31_61-BcstHlHx.webp`,import.meta.url).href,g7=new URL(`31_9-DCczfdD7.webp`,import.meta.url).href,_7=new URL(`32_10-BbiMDW2S.webp`,import.meta.url).href,v7=new URL(`32_11-B9dVj-8j.webp`,import.meta.url).href,y7=new URL(`32_22-CHWZmOaO.webp`,import.meta.url).href,b7=new URL(`32_23-D2vhKFQs.webp`,import.meta.url).href,x7=new URL(`32_24-BBJb7B0W.webp`,import.meta.url).href,S7=new URL(`32_25-BBrAHip5.webp`,import.meta.url).href,C7=new URL(`32_26-KSE2Rj3H.webp`,import.meta.url).href,w7=new URL(`32_27-CXzD5WS7.webp`,import.meta.url).href,T7=new URL(`32_30-_kMXhDg5.webp`,import.meta.url).href,E7=new URL(`32_31-BH-mhfY0.webp`,import.meta.url).href,D7=new URL(`32_39-CzN586kp.webp`,import.meta.url).href,O7=new URL(`32_40-DpjfKV3b.webp`,import.meta.url).href,k7=new URL(`32_41-BQZIx5c4.webp`,import.meta.url).href,A7=new URL(`32_42-BixyrMyg.webp`,import.meta.url).href,j7=new URL(`32_43-Ctx94YHY.webp`,import.meta.url).href,M7=new URL(`32_51-_CxAYjcS.webp`,import.meta.url).href,N7=new URL(`32_59-CngovNwJ.webp`,import.meta.url).href,P7=new URL(`32_60-BGVCYjsC.webp`,import.meta.url).href,F7=new URL(`32_61-P-5sLir0.webp`,import.meta.url).href,I7=new URL(`32_8-Dn2LnwMx.webp`,import.meta.url).href,L7=new URL(`32_9-bOVQRBBV.webp`,import.meta.url).href,R7=new URL(`33_11-CenVolMG.webp`,import.meta.url).href,z7=new URL(`33_25-B2C3opeG.webp`,import.meta.url).href,B7=new URL(`33_37-kBZbwE44.webp`,import.meta.url).href,V7=new URL(`33_38-Ckk2IBVR.webp`,import.meta.url).href,H7=new URL(`33_39-D_BW47rM.webp`,import.meta.url).href,U7=new URL(`33_40-B0_AeMit.webp`,import.meta.url).href,W7=new URL(`33_41-DP9esLAN.webp`,import.meta.url).href,G7=new URL(`33_42-DbBJAC92.webp`,import.meta.url).href,K7=new URL(`33_43-DzA5ZlyS.webp`,import.meta.url).href,q7=new URL(`33_44-BsEsYWPN.webp`,import.meta.url).href,J7=new URL(`33_46-D7FY6qiF.webp`,import.meta.url).href,Y7=new URL(`33_47-CPTW1ryS.webp`,import.meta.url).href,X7=new URL(`33_50-Bf6nd4v5.webp`,import.meta.url).href,Z7=new URL(`33_51-DW_18G7I.webp`,import.meta.url).href,Q7=new URL(`33_52-WDTXHN0G.webp`,import.meta.url).href,$7=new URL(`33_56--Q5lYh_W.webp`,import.meta.url).href,e9=new URL(`33_57-CbKRO92x.webp`,import.meta.url).href,t9=new URL(`33_58-B69ldIqF.webp`,import.meta.url).href,n9=new URL(`33_60-BnPm0Hhk.webp`,import.meta.url).href,r9=new URL(`33_61-B754LW3N.webp`,import.meta.url).href,i9=new URL(`33_62-C3qwrSAR.webp`,import.meta.url).href,a9=new URL(`33_9-pD-kqNtb.webp`,import.meta.url).href,o9=new URL(`34_10-C6QE344H.webp`,import.meta.url).href,s9=new URL(`34_11-YQWSw7yH.webp`,import.meta.url).href,c9=new URL(`34_13-DLHF7wmN.webp`,import.meta.url).href,l9=new URL(`34_14-XKh7gnHq.webp`,import.meta.url).href,u9=new URL(`34_37-BY8rkDbr.webp`,import.meta.url).href,d9=new URL(`34_38-D4VNe4IL.webp`,import.meta.url).href,f9=new URL(`34_39-Biv0C5bN.webp`,import.meta.url).href,p9=new URL(`34_40-CCJQc5-3.webp`,import.meta.url).href,m9=new URL(`34_41-DJMpwgvX.webp`,import.meta.url).href,h9=new URL(`34_42-DRoZ_nNF.webp`,import.meta.url).href,g9=new URL(`34_46-DyR1QDm3.webp`,import.meta.url).href,_9=new URL(`34_47-DOGh-ewK.webp`,import.meta.url).href,v9=new URL(`34_48-Csx1GGoo.webp`,import.meta.url).href,y9=new URL(`34_49-B1Qe0eBv.webp`,import.meta.url).href,b9=new URL(`34_50-DkYGKVHd.webp`,import.meta.url).href,x9=new URL(`34_51-BZRDqNQc.webp`,import.meta.url).href,S9=new URL(`34_52-DdWJu2Qa.webp`,import.meta.url).href,C9=new URL(`34_56-pIZ73txl.webp`,import.meta.url).href,w9=new URL(`34_57-DKVZjVxF.webp`,import.meta.url).href,T9=new URL(`34_58-BOpulZ8F.webp`,import.meta.url).href,E9=new URL(`34_59-BuDY1idW.webp`,import.meta.url).href,D9=new URL(`34_60-DLvXrzLP.webp`,import.meta.url).href,O9=new URL(`34_9-C6k90HoX.webp`,import.meta.url).href,k9=new URL(`35_12-Bilm9Kkz.webp`,import.meta.url).href,A9=new URL(`35_13-BLODktsn.webp`,import.meta.url).href,j9=new URL(`35_14-BlaTIkNK.webp`,import.meta.url).href,M9=new URL(`35_15-uHiJ1EUB.webp`,import.meta.url).href,N9=new URL(`35_16-DirNvJxS.webp`,import.meta.url).href,P9=new URL(`35_17-CJS860Mg.webp`,import.meta.url).href,F9=new URL(`35_18-BSq9wBal.webp`,import.meta.url).href,I9=new URL(`35_37-D3AuGP3i.webp`,import.meta.url).href,L9=new URL(`35_38-CHiGW2af.webp`,import.meta.url).href,R9=new URL(`35_39-B0uNoopH.webp`,import.meta.url).href,z9=new URL(`35_40-Ix7mNBEx.webp`,import.meta.url).href,B9=new URL(`35_41-DBZ7W171.webp`,import.meta.url).href,V9=new URL(`35_42-BvWQM7aX.webp`,import.meta.url).href,H9=new URL(`35_46-CGhtahPe.webp`,import.meta.url).href,U9=new URL(`35_47-Cz1bNN3v.webp`,import.meta.url).href,W9=new URL(`35_48-Bbelqid2.webp`,import.meta.url).href,G9=new URL(`35_49-BKzpY6Ik.webp`,import.meta.url).href,K9=new URL(`35_50-CEaAzRQh.webp`,import.meta.url).href,q9=new URL(`35_51-CoNmPI_6.webp`,import.meta.url).href,J9=new URL(`35_53-DCKNJYF-.webp`,import.meta.url).href,Y9=new URL(`35_54-T3ytc_61.webp`,import.meta.url).href,X9=new URL(`35_55-DK7hNR_J.webp`,import.meta.url).href,Z9=new URL(`35_57-DW0xY99Y.webp`,import.meta.url).href,Q9=new URL(`35_58-CTdmb7Zj.webp`,import.meta.url).href,$9=new URL(`35_59-kqubEbwY.webp`,import.meta.url).href,eS=new URL(`36_12-BCuYPXPT.webp`,import.meta.url).href,tS=new URL(`36_13-C7qmMvwl.webp`,import.meta.url).href,nS=new URL(`36_38-CPH-rG2b.webp`,import.meta.url).href,rS=new URL(`36_39-DfQyvXfy.webp`,import.meta.url).href,iS=new URL(`36_40-CHAWDuYn.webp`,import.meta.url).href,aS=new URL(`36_41-g_4xMOBR.webp`,import.meta.url).href,oS=new URL(`36_42-B7dTLfYw.webp`,import.meta.url).href,sS=new URL(`36_46-D-boOWYa.webp`,import.meta.url).href,cS=new URL(`36_47-DdKc8xC4.webp`,import.meta.url).href,lS=new URL(`36_48-DG85d2Fv.webp`,import.meta.url).href,uS=new URL(`36_49-QTgUpLIC.webp`,import.meta.url).href,dS=new URL(`36_50-CpEs5l72.webp`,import.meta.url).href,fS=new URL(`36_51-Cy0W2OqV.webp`,import.meta.url).href,pS=new URL(`36_52-RNOUBd-P.webp`,import.meta.url).href,mS=new URL(`36_53-CUEKwYsG.webp`,import.meta.url).href,hS=new URL(`36_58-C2AMy76R.webp`,import.meta.url).href,gS=new URL(`36_59-CETTOyce.webp`,import.meta.url).href,_S=new URL(`37_35-DrwEmR2o.webp`,import.meta.url).href,vS=new URL(`37_38-C89ApYlc.webp`,import.meta.url).href,yS=new URL(`37_39-DZ_Fv8pV.webp`,import.meta.url).href,bS=new URL(`37_40-vNbo2yHW.webp`,import.meta.url).href,xS=new URL(`37_41-XB8fMWYu.webp`,import.meta.url).href,SS=new URL(`37_42-CATwZkBK.webp`,import.meta.url).href,CS=new URL(`37_43-vakclteX.webp`,import.meta.url).href,wS=new URL(`37_46-D6gujZ8-.webp`,import.meta.url).href,TS=new URL(`37_48-BUGnskgj.webp`,import.meta.url).href,ES=new URL(`37_49-CLqeCC25.webp`,import.meta.url).href,DS=new URL(`37_50-aw5hPTQy.webp`,import.meta.url).href,OS=new URL(`37_51-BSe2_JEb.webp`,import.meta.url).href,kS=new URL(`37_52-Cs0bFTJB.webp`,import.meta.url).href,AS=new URL(`37_53-BCuOFKQa.webp`,import.meta.url).href,jS=new URL(`37_54-C91s5T_7.webp`,import.meta.url).href,MS=new URL(`37_57-WcFsJxHH.webp`,import.meta.url).href,NS=new URL(`37_58-DYl0OnWL.webp`,import.meta.url).href,PS=new URL(`37_59-hmizR7uA.webp`,import.meta.url).href,FS=new URL(`38_17-BNJLpifM.webp`,import.meta.url).href,IS=new URL(`38_18-Bezp5pTN.webp`,import.meta.url).href,LS=new URL(`38_19-ClrFhy4M.webp`,import.meta.url).href,RS=new URL(`38_24-DctSwh-N.webp`,import.meta.url).href,zS=new URL(`38_32--s3zvhdE.webp`,import.meta.url).href,BS=new URL(`38_33-Dydq-R01.webp`,import.meta.url).href,VS=new URL(`38_34-Bj3iafDe.webp`,import.meta.url).href,HS=new URL(`38_35-D1dkhML0.webp`,import.meta.url).href,US=new URL(`38_38-GbQimj12.webp`,import.meta.url).href,WS=new URL(`38_39-Bp5tJnwz.webp`,import.meta.url).href,GS=new URL(`38_40-Br83jh_y.webp`,import.meta.url).href,KS=new URL(`38_41-DJJa7yGJ.webp`,import.meta.url).href,qS=new URL(`38_42-CIWE4T7v.webp`,import.meta.url).href,JS=new URL(`38_45-CT2gBuHh.webp`,import.meta.url).href,YS=new URL(`38_46-WviR55PR.webp`,import.meta.url).href,XS=new URL(`38_47-DljDKpTR.webp`,import.meta.url).href,ZS=new URL(`38_48-DkOlAkZa.webp`,import.meta.url).href,QS=new URL(`38_49-C2UchYVp.webp`,import.meta.url).href,$S=new URL(`38_51-CRvOmrVi.webp`,import.meta.url).href,eC=new URL(`38_52-AwqrWpDr.webp`,import.meta.url).href,tC=new URL(`38_53-BE_e3SwU.webp`,import.meta.url).href,nC=new URL(`38_56-CDIOYkMp.webp`,import.meta.url).href,rC=new URL(`38_57-Dk908ahG.webp`,import.meta.url).href,iC=new URL(`38_58-Cuzwg90u.webp`,import.meta.url).href,aC=new URL(`38_59-DhEdNdkZ.webp`,import.meta.url).href,oC=new URL(`39_16-DWY1nUEx.webp`,import.meta.url).href,sC=new URL(`39_17-DnyuhGug.webp`,import.meta.url).href,cC=new URL(`39_18-D09fRVAN.webp`,import.meta.url).href,lC=new URL(`39_19-DHt8WfFj.webp`,import.meta.url).href,uC=new URL(`39_21-CYtFeR0l.webp`,import.meta.url).href,dC=new URL(`39_22-DBu7CeAN.webp`,import.meta.url).href,fC=new URL(`39_23-BE5fTdmk.webp`,import.meta.url).href,pC=new URL(`39_24-BLH5ToaQ.webp`,import.meta.url).href,mC=new URL(`39_25-65n5gQBD.webp`,import.meta.url).href,hC=new URL(`39_26-CeC2HKPa.webp`,import.meta.url).href,gC=new URL(`39_30-gsdqLACM.webp`,import.meta.url).href,_C=new URL(`39_32-7_Aqmv1B.webp`,import.meta.url).href,vC=new URL(`39_33-CmT6T0M4.webp`,import.meta.url).href,yC=new URL(`39_34-CE-rZEwG.webp`,import.meta.url).href,bC=new URL(`39_39-IfOyTMmY.webp`,import.meta.url).href,xC=new URL(`39_40-D8mBjAPm.webp`,import.meta.url).href,SC=new URL(`39_41-CkMhgNBi.webp`,import.meta.url).href,CC=new URL(`39_42-A7K2J732.webp`,import.meta.url).href,wC=new URL(`39_46-DnRCYber.webp`,import.meta.url).href,TC=new URL(`39_47-1hST1Cd1.webp`,import.meta.url).href,EC=new URL(`39_49-DxPbNYs7.webp`,import.meta.url).href,DC=new URL(`39_51-DfFQoeJh.webp`,import.meta.url).href,OC=new URL(`39_52-CAWcfiwX.webp`,import.meta.url).href,kC=new URL(`39_55-C1IPlygS.webp`,import.meta.url).href,AC=new URL(`39_56-Bd0iq7Za.webp`,import.meta.url).href,jC=new URL(`39_57-CKndktbJ.webp`,import.meta.url).href,MC=new URL(`39_58-S2GoSON6.webp`,import.meta.url).href,NC=new URL(`40_17-CaaDpiCP.webp`,import.meta.url).href,PC=new URL(`40_18-BjJJI2iV.webp`,import.meta.url).href,FC=new URL(`40_19-CGLUebxJ.webp`,import.meta.url).href,IC=new URL(`40_20-BPWfVKy4.webp`,import.meta.url).href,LC=new URL(`40_21-DwamtF02.webp`,import.meta.url).href,RC=new URL(`40_23-Bxcf3dwV.webp`,import.meta.url).href,zC=new URL(`40_24-Dax1yc7H.webp`,import.meta.url).href,BC=new URL(`40_25-Du_8xN1d.webp`,import.meta.url).href,VC=new URL(`40_26-Z3rDPXsd.webp`,import.meta.url).href,HC=new URL(`40_27-BUw3gdT2.webp`,import.meta.url).href,UC=new URL(`40_30-Ciqkv5cy.webp`,import.meta.url).href,WC=new URL(`40_31-BLy43MZp.webp`,import.meta.url).href,GC=new URL(`40_32-Bggvz_X0.webp`,import.meta.url).href,KC=new URL(`40_33-Ct2CVQ2C.webp`,import.meta.url).href,qC=new URL(`40_34-77mF8-fb.webp`,import.meta.url).href,JC=new URL(`40_39-DtZvQT6c.webp`,import.meta.url).href,YC=new URL(`40_40-CJvukJ_Z.webp`,import.meta.url).href,XC=new URL(`40_41-BKOgXBnd.webp`,import.meta.url).href,ZC=new URL(`40_42-CrF5-GqN.webp`,import.meta.url).href,QC=new URL(`40_45-CLRbnApa.webp`,import.meta.url).href,$C=new URL(`40_46-BT3KHgXj.webp`,import.meta.url).href,ew=new URL(`40_47-BddrjpUI.webp`,import.meta.url).href,tw=new URL(`40_49-DOo6_1NM.webp`,import.meta.url).href,nw=new URL(`40_50-69tL0iiy.webp`,import.meta.url).href,rw=new URL(`40_51-B1P6-I8u.webp`,import.meta.url).href,iw=new URL(`40_52-yPe-nsMh.webp`,import.meta.url).href,aw=new URL(`41_17-OOkDJaC3.webp`,import.meta.url).href,ow=new URL(`41_18-CjPT5KWq.webp`,import.meta.url).href,sw=new URL(`41_19-DEhJ86L5.webp`,import.meta.url).href,cw=new URL(`41_26-ww7Aaaqx.webp`,import.meta.url).href,lw=new URL(`41_27-KgpS6a7_.webp`,import.meta.url).href,uw=new URL(`41_31-CDeQGXi1.webp`,import.meta.url).href,dw=new URL(`41_32-DDa6GlEV.webp`,import.meta.url).href,fw=new URL(`41_33-D3pe8qth.webp`,import.meta.url).href,pw=new URL(`41_34-BFvISonX.webp`,import.meta.url).href,mw=new URL(`41_35-DgPGDC4I.webp`,import.meta.url).href,hw=new URL(`41_39-aQVZFQWP.webp`,import.meta.url).href,gw=new URL(`41_40-BE9xU2EX.webp`,import.meta.url).href,_w=new URL(`41_41-BhdJNFrJ.webp`,import.meta.url).href,vw=new URL(`41_42-BL-dly1X.webp`,import.meta.url).href,yw=new URL(`41_43-DenAUaAo.webp`,import.meta.url).href,bw=new URL(`41_44-ChBl4eMD.webp`,import.meta.url).href,xw=new URL(`41_45-CpUNz9pQ.webp`,import.meta.url).href,Sw=new URL(`41_47-4Zar-1ln.webp`,import.meta.url).href,Cw=new URL(`41_48-DyX6nomX.webp`,import.meta.url).href,ww=new URL(`41_49-j_zSeiTF.webp`,import.meta.url).href,Tw=new URL(`41_50-B2tVHOj1.webp`,import.meta.url).href,Ew=new URL(`41_51-BjibHhCL.webp`,import.meta.url).href,Dw=new URL(`41_55-DzU_T-CX.webp`,import.meta.url).href,Ow=new URL(`41_56-CHlRX6OX.webp`,import.meta.url).href,kw=new URL(`41_57-Df8T489n.webp`,import.meta.url).href,Aw=new URL(`42_19-C0t5-v_U.webp`,import.meta.url).href,jw=new URL(`42_28-D4UmFJco.webp`,import.meta.url).href,Mw=new URL(`42_29-BBP1H1CJ.webp`,import.meta.url).href,Nw=new URL(`42_31-B1ONH9FZ.webp`,import.meta.url).href,Pw=new URL(`42_32-Cf8n-KvL.webp`,import.meta.url).href,Fw=new URL(`42_33-BQbUBDC0.webp`,import.meta.url).href,Iw=new URL(`42_34-BZlD8Nkb.webp`,import.meta.url).href,Lw=new URL(`42_35-BNSM2d_5.webp`,import.meta.url).href,Rw=new URL(`42_37-DcuOubtU.webp`,import.meta.url).href,zw=new URL(`42_38-yR8I8CHD.webp`,import.meta.url).href,Bw=new URL(`42_39-zL9OrDEd.webp`,import.meta.url).href,Vw=new URL(`42_40-CgUN6e-2.webp`,import.meta.url).href,Hw=new URL(`42_41-DfvYjMEQ.webp`,import.meta.url).href,Uw=new URL(`42_42-Bd-vtNPN.webp`,import.meta.url).href,Ww=new URL(`42_43-DbJJFciG.webp`,import.meta.url).href,Gw=new URL(`42_44-CThp3_79.webp`,import.meta.url).href,Kw=new URL(`42_48-Cnay8aiv.webp`,import.meta.url).href,qw=new URL(`42_49-DH32x1Jx.webp`,import.meta.url).href,Jw=new URL(`42_50-CUhIdoCS.webp`,import.meta.url).href,Yw=new URL(`42_51-BO7kSqEN.webp`,import.meta.url).href,Xw=new URL(`42_52-BVLQf5zP.webp`,import.meta.url).href,Zw=new URL(`42_55-CoxlAs7g.webp`,import.meta.url).href,Qw=new URL(`42_56-fLXgPNWW.webp`,import.meta.url).href,$w=new URL(`43_19-oI1pjw-1.webp`,import.meta.url).href,eT=new URL(`43_28-DD5qf4bl.webp`,import.meta.url).href,tT=new URL(`43_29-Fm-kg6sh.webp`,import.meta.url).href,nT=new URL(`43_30-BKM0ScsA.webp`,import.meta.url).href,rT=new URL(`43_31-CdfGkmd9.webp`,import.meta.url).href,iT=new URL(`43_32-Db_oaUOO.webp`,import.meta.url).href,aT=new URL(`43_33-CNL67rBv.webp`,import.meta.url).href,oT=new URL(`43_34-DG_BFzMY.webp`,import.meta.url).href,sT=new URL(`43_35-AKIHSH9v.webp`,import.meta.url).href,cT=new URL(`43_37-CaOda1l8.webp`,import.meta.url).href,lT=new URL(`43_38-D874BoOW.webp`,import.meta.url).href,uT=new URL(`43_39-u61yq4lC.webp`,import.meta.url).href,dT=new URL(`43_40-BODtxjOa.webp`,import.meta.url).href,fT=new URL(`43_41-BupvyZr1.webp`,import.meta.url).href,pT=new URL(`43_42-CuVUcrSB.webp`,import.meta.url).href,mT=new URL(`43_43-DEazEgNm.webp`,import.meta.url).href,hT=new URL(`43_50-Ht-KGwSj.webp`,import.meta.url).href,gT=new URL(`43_51-DfjIY-Fa.webp`,import.meta.url).href,_T=new URL(`43_55-Xlq7PqSg.webp`,import.meta.url).href,vT=new URL(`43_56-DePiDvJ_.webp`,import.meta.url).href,yT=new URL(`44_27-C5VGI7WA.webp`,import.meta.url).href,bT=new URL(`44_28-DLDrJ9k-.webp`,import.meta.url).href,xT=new URL(`44_29-BMWVhSG9.webp`,import.meta.url).href,ST=new URL(`44_30-qxFMbX1H.webp`,import.meta.url).href,CT=new URL(`44_31-CgfhDef8.webp`,import.meta.url).href,wT=new URL(`44_32-B0P54kp_.webp`,import.meta.url).href,TT=new URL(`44_33-34oEF2n7.webp`,import.meta.url).href,ET=new URL(`44_34-D1xnwLl1.webp`,import.meta.url).href,DT=new URL(`44_36-CHuDw1aL.webp`,import.meta.url).href,OT=new URL(`44_37-CyNHBYXy.webp`,import.meta.url).href,kT=new URL(`44_38-B1cxav-a.webp`,import.meta.url).href,AT=new URL(`44_39-CUHlxVLu.webp`,import.meta.url).href,jT=new URL(`44_40-CbS43kT8.webp`,import.meta.url).href,MT=new URL(`44_41-BT5alYdZ.webp`,import.meta.url).href,NT=new URL(`44_43-SnPz96xu.webp`,import.meta.url).href,PT=new URL(`44_44-RQatmOUB.webp`,import.meta.url).href,FT=new URL(`44_47-DJ-DEKLB.webp`,import.meta.url).href,IT=new URL(`44_48-2ZeQfWPR.webp`,import.meta.url).href,LT=new URL(`44_50-BirEvveY.webp`,import.meta.url).href,RT=new URL(`44_51-BwoSLSPE.webp`,import.meta.url).href,zT=new URL(`44_52-Dirk4lrE.webp`,import.meta.url).href,BT=new URL(`44_53-ClP4ipbB.webp`,import.meta.url).href,VT=new URL(`44_55-CxxDHbI4.webp`,import.meta.url).href,HT=new URL(`44_56-DgT7AQbG.webp`,import.meta.url).href,UT=new URL(`44_57-B9G1T1MX.webp`,import.meta.url).href,WT=new URL(`45_27-OsXUr5jp.webp`,import.meta.url).href,GT=new URL(`45_28-DU_Fe0lg.webp`,import.meta.url).href,KT=new URL(`45_29-m7K7J9Dx.webp`,import.meta.url).href,qT=new URL(`45_30-BFQMgZSb.webp`,import.meta.url).href,JT=new URL(`45_31-CTZVuLJJ.webp`,import.meta.url).href,YT=new URL(`45_32-BnpB4Lu6.webp`,import.meta.url).href,XT=new URL(`45_33-IYTBRyCK.webp`,import.meta.url).href,ZT=new URL(`45_34-HjJtO85C.webp`,import.meta.url).href,QT=new URL(`45_37-B5aN_lah.webp`,import.meta.url).href,$T=new URL(`45_40-D4Rw8dky.webp`,import.meta.url).href,eE=new URL(`45_43-B0FRwaL3.webp`,import.meta.url).href,tE=new URL(`45_44-Cgq-8a2w.webp`,import.meta.url).href,nE=new URL(`45_47-CodjcPjX.webp`,import.meta.url).href,rE=new URL(`45_48-B0DuOM_W.webp`,import.meta.url).href,iE=new URL(`45_50-xpVxWNJ6.webp`,import.meta.url).href,aE=new URL(`45_51-B9_qK9Wu.webp`,import.meta.url).href,oE=new URL(`45_52-DESyChLP.webp`,import.meta.url).href,sE=new URL(`45_53-BNuOongA.webp`,import.meta.url).href,cE=new URL(`46_28-BTMJ7jqE.webp`,import.meta.url).href,lE=new URL(`46_29--CLQ6P3J.webp`,import.meta.url).href,uE=new URL(`46_31-D7Ru5uef.webp`,import.meta.url).href,dE=new URL(`46_32-DViGbfAT.webp`,import.meta.url).href,fE=new URL(`46_33-BTwjeWcL.webp`,import.meta.url).href,pE=new URL(`46_34-Cpd-NpZQ.webp`,import.meta.url).href,mE=new URL(`46_37-DWWzHUt2.webp`,import.meta.url).href,hE=new URL(`46_38-D_5U6fk7.webp`,import.meta.url).href,gE=new URL(`46_39-B5dNBBdU.webp`,import.meta.url).href,_E=new URL(`46_40-CftYU7yb.webp`,import.meta.url).href,vE=new URL(`46_43-D5i11Ikg.webp`,import.meta.url).href,yE=new URL(`46_44-Car7VIjx.webp`,import.meta.url).href,bE=new URL(`46_45-D70kvJxI.webp`,import.meta.url).href,xE=new URL(`46_46-uBHLzHHM.webp`,import.meta.url).href,SE=new URL(`46_47-kcPauA6Y.webp`,import.meta.url).href,CE=new URL(`46_48-CSOFcsJp.webp`,import.meta.url).href,wE=new URL(`46_49-SzeA0d9l.webp`,import.meta.url).href,TE=new URL(`46_50-DE5YVhWe.webp`,import.meta.url).href,EE=new URL(`46_51-D0wAbRwz.webp`,import.meta.url).href,DE=new URL(`47_29-DlM1n6iZ.webp`,import.meta.url).href,OE=new URL(`47_33-Dt_JYbLm.webp`,import.meta.url).href,kE=new URL(`47_34-CVzSkGmZ.webp`,import.meta.url).href,AE=new URL(`47_35-B1lO7_Y3.webp`,import.meta.url).href,jE=new URL(`47_36-DTPauDzj.webp`,import.meta.url).href,ME=new URL(`47_38-BxNnLxZx.webp`,import.meta.url).href,NE=new URL(`47_40-CKPbHm4T.webp`,import.meta.url).href,PE=new URL(`47_41-B5vjIEAd.webp`,import.meta.url).href,FE=new URL(`47_42-Db0kQoDq.webp`,import.meta.url).href,IE=new URL(`47_43-BJGwTSfs.webp`,import.meta.url).href,LE=new URL(`47_46-lwdgsz8T.webp`,import.meta.url).href,RE=new URL(`47_47-BzcHX8c3.webp`,import.meta.url).href,zE=new URL(`47_48-XsvmSQ0p.webp`,import.meta.url).href,BE=new URL(`47_49-aeSDvWJi.webp`,import.meta.url).href,VE=new URL(`47_50-CEDCh2se.webp`,import.meta.url).href,HE=new URL(`48_34-DHQkxd1L.webp`,import.meta.url).href,UE=new URL(`48_36-C8KZbjwt.webp`,import.meta.url).href,WE=new URL(`48_38-BIjVk1Iv.webp`,import.meta.url).href,GE=new URL(`48_40-Djmo6OcA.webp`,import.meta.url).href,KE=new URL(`48_41-D1AS3gzq.webp`,import.meta.url).href,qE=new URL(`48_42-O2WA9ZY2.webp`,import.meta.url).href,JE=new URL(`48_49-Cpon1fW7.webp`,import.meta.url).href,YE=new URL(`48_50-BgdpxYJz.webp`,import.meta.url).href,XE=new URL(`48_51-CE5Vpvyo.webp`,import.meta.url).href,ZE=new URL(`49_37-BwiweaXc.webp`,import.meta.url).href,QE=new URL(`49_38-CkV0sSKC.webp`,import.meta.url).href,$E=new URL(`49_41-LGQURe_q.webp`,import.meta.url).href,eD=new URL(`49_49-RKbL3TTo.webp`,import.meta.url).href,tD=new URL(`49_52-DY8nNsU8.webp`,import.meta.url).href,nD=new URL(`50_42-CtBwxEqK.webp`,import.meta.url).href,rD=new URL(`50_48-BXaxekuM.webp`,import.meta.url).href,iD=new URL(`50_51-Bcb-L-YY.webp`,import.meta.url).href,aD=new URL(`50_52-DbttDGE6.webp`,import.meta.url).href,oD=new URL(`50_53-DbJvYWL6.webp`,import.meta.url).href,sD=new URL(`51_48-CdScNPNW.webp`,import.meta.url).href,cD=new URL(`51_49-7tKP5mV-.webp`,import.meta.url).href,lD=new URL(`51_50-BiRawgFb.webp`,import.meta.url).href,uD=new URL(`51_51-D4dMB6Gy.webp`,import.meta.url).href,dD=new URL(`51_52-D7eoUgHs.webp`,import.meta.url).href,fD=new URL(`51_53-Bn-nfnWB.webp`,import.meta.url).href,pD=new URL(`52_49-KjPQY93D.webp`,import.meta.url).href,mD=new URL(`52_50-B2S1yeFH.webp`,import.meta.url).href,hD=new URL(`52_51-DvAMKcat.webp`,import.meta.url).href,gD=new URL(`52_52-D5G4xhZw.webp`,import.meta.url).href,_D=new URL(`53_49-D1k-Gb6m.webp`,import.meta.url).href,vD=new URL(`53_50-COBK0PAE.webp`,import.meta.url).href,yD=new URL(`6_50-B8iXTJOH.webp`,import.meta.url).href,bD=new URL(`8_49-WEznVqrO.webp`,import.meta.url).href,xD=new URL(`8_50-NzW1hB3u.webp`,import.meta.url).href,SD=new URL(`8_51-BP9EnV91.webp`,import.meta.url).href,CD=new URL(`9_45-DIyQI1NT.webp`,import.meta.url).href,wD=new URL(`9_50-Ba-ROHWI.webp`,import.meta.url).href,TD=new URL(`9_51-TRYrVOwQ.webp`,import.meta.url).href,ED=new URL(`16_8-DEK46n--.webp`,import.meta.url).href,DD=new URL(`17_6-4eA5r79U.webp`,import.meta.url).href,OD=new URL(`7_19-2sj1kh-a.webp`,import.meta.url).href,kD=new URL(`9_20-5Mez8bmd.webp`,import.meta.url).href,AD={sharp:{metres:512,path:`./geo/tiles/`,files:Object.assign({"./geo/tiles/10_15.webp":ug,"./geo/tiles/10_16.webp":dg,"./geo/tiles/10_17.webp":fg,"./geo/tiles/10_18.webp":pg,"./geo/tiles/10_19.webp":mg,"./geo/tiles/10_20.webp":hg,"./geo/tiles/10_21.webp":gg,"./geo/tiles/10_22.webp":_g,"./geo/tiles/10_23.webp":vg,"./geo/tiles/10_24.webp":yg,"./geo/tiles/10_25.webp":bg,"./geo/tiles/10_26.webp":xg,"./geo/tiles/10_27.webp":Sg,"./geo/tiles/10_28.webp":Cg,"./geo/tiles/10_29.webp":wg,"./geo/tiles/10_30.webp":Tg,"./geo/tiles/10_31.webp":Eg,"./geo/tiles/11_16.webp":Dg,"./geo/tiles/11_17.webp":Og,"./geo/tiles/11_18.webp":kg,"./geo/tiles/11_19.webp":Ag,"./geo/tiles/11_20.webp":jg,"./geo/tiles/11_21.webp":Mg,"./geo/tiles/11_22.webp":Ng,"./geo/tiles/11_23.webp":Pg,"./geo/tiles/11_24.webp":Fg,"./geo/tiles/11_25.webp":Ig,"./geo/tiles/11_26.webp":Lg,"./geo/tiles/11_27.webp":Rg,"./geo/tiles/11_28.webp":zg,"./geo/tiles/11_29.webp":Bg,"./geo/tiles/11_30.webp":Vg,"./geo/tiles/11_31.webp":Hg,"./geo/tiles/12_10.webp":Ug,"./geo/tiles/12_16.webp":Wg,"./geo/tiles/12_17.webp":Gg,"./geo/tiles/12_18.webp":Kg,"./geo/tiles/12_19.webp":qg,"./geo/tiles/12_20.webp":Jg,"./geo/tiles/12_21.webp":Yg,"./geo/tiles/12_22.webp":Xg,"./geo/tiles/12_23.webp":Zg,"./geo/tiles/12_24.webp":Qg,"./geo/tiles/12_25.webp":$g,"./geo/tiles/12_26.webp":e_,"./geo/tiles/12_27.webp":t_,"./geo/tiles/12_28.webp":n_,"./geo/tiles/12_29.webp":r_,"./geo/tiles/12_3.webp":i_,"./geo/tiles/12_30.webp":a_,"./geo/tiles/12_4.webp":o_,"./geo/tiles/12_9.webp":s_,"./geo/tiles/13_14.webp":c_,"./geo/tiles/13_15.webp":l_,"./geo/tiles/13_16.webp":u_,"./geo/tiles/13_17.webp":d_,"./geo/tiles/13_18.webp":f_,"./geo/tiles/13_19.webp":p_,"./geo/tiles/13_2.webp":m_,"./geo/tiles/13_20.webp":h_,"./geo/tiles/13_21.webp":g_,"./geo/tiles/13_22.webp":__,"./geo/tiles/13_23.webp":v_,"./geo/tiles/13_24.webp":y_,"./geo/tiles/13_25.webp":b_,"./geo/tiles/13_26.webp":x_,"./geo/tiles/13_27.webp":S_,"./geo/tiles/13_28.webp":C_,"./geo/tiles/13_29.webp":w_,"./geo/tiles/13_3.webp":T_,"./geo/tiles/13_31.webp":E_,"./geo/tiles/13_4.webp":D_,"./geo/tiles/13_5.webp":O_,"./geo/tiles/13_6.webp":k_,"./geo/tiles/13_7.webp":A_,"./geo/tiles/13_8.webp":j_,"./geo/tiles/13_9.webp":M_,"./geo/tiles/14_14.webp":N_,"./geo/tiles/14_15.webp":P_,"./geo/tiles/14_16.webp":F_,"./geo/tiles/14_17.webp":I_,"./geo/tiles/14_18.webp":L_,"./geo/tiles/14_19.webp":R_,"./geo/tiles/14_2.webp":z_,"./geo/tiles/14_20.webp":B_,"./geo/tiles/14_21.webp":V_,"./geo/tiles/14_22.webp":H_,"./geo/tiles/14_23.webp":U_,"./geo/tiles/14_24.webp":W_,"./geo/tiles/14_25.webp":G_,"./geo/tiles/14_26.webp":K_,"./geo/tiles/14_27.webp":q_,"./geo/tiles/14_28.webp":J_,"./geo/tiles/14_29.webp":Y_,"./geo/tiles/14_3.webp":X_,"./geo/tiles/14_30.webp":Z_,"./geo/tiles/14_31.webp":Q_,"./geo/tiles/14_4.webp":$_,"./geo/tiles/14_5.webp":e1,"./geo/tiles/14_6.webp":t1,"./geo/tiles/14_7.webp":n1,"./geo/tiles/14_8.webp":r1,"./geo/tiles/14_9.webp":i1,"./geo/tiles/15_1.webp":a1,"./geo/tiles/15_10.webp":o1,"./geo/tiles/15_11.webp":s1,"./geo/tiles/15_12.webp":c1,"./geo/tiles/15_13.webp":l1,"./geo/tiles/15_14.webp":u1,"./geo/tiles/15_15.webp":d1,"./geo/tiles/15_16.webp":f1,"./geo/tiles/15_17.webp":p1,"./geo/tiles/15_18.webp":m1,"./geo/tiles/15_19.webp":h1,"./geo/tiles/15_2.webp":g1,"./geo/tiles/15_20.webp":_1,"./geo/tiles/15_21.webp":v1,"./geo/tiles/15_22.webp":y1,"./geo/tiles/15_23.webp":b1,"./geo/tiles/15_24.webp":x1,"./geo/tiles/15_25.webp":S1,"./geo/tiles/15_26.webp":C1,"./geo/tiles/15_27.webp":w1,"./geo/tiles/15_28.webp":T1,"./geo/tiles/15_29.webp":E1,"./geo/tiles/15_3.webp":D1,"./geo/tiles/15_30.webp":O1,"./geo/tiles/15_4.webp":k1,"./geo/tiles/15_5.webp":A1,"./geo/tiles/15_6.webp":j1,"./geo/tiles/15_7.webp":M1,"./geo/tiles/15_9.webp":N1,"./geo/tiles/16_10.webp":P1,"./geo/tiles/16_11.webp":F1,"./geo/tiles/16_12.webp":I1,"./geo/tiles/16_13.webp":L1,"./geo/tiles/16_14.webp":R1,"./geo/tiles/16_15.webp":z1,"./geo/tiles/16_16.webp":B1,"./geo/tiles/16_17.webp":V1,"./geo/tiles/16_18.webp":H1,"./geo/tiles/16_19.webp":U1,"./geo/tiles/16_20.webp":W1,"./geo/tiles/16_21.webp":G1,"./geo/tiles/16_22.webp":K1,"./geo/tiles/16_23.webp":q1,"./geo/tiles/16_24.webp":J1,"./geo/tiles/16_25.webp":Y1,"./geo/tiles/16_26.webp":X1,"./geo/tiles/16_27.webp":Z1,"./geo/tiles/16_28.webp":Q1,"./geo/tiles/16_29.webp":$1,"./geo/tiles/16_3.webp":e0,"./geo/tiles/16_30.webp":t0,"./geo/tiles/16_31.webp":n0,"./geo/tiles/16_4.webp":r0,"./geo/tiles/16_5.webp":i0,"./geo/tiles/16_6.webp":a0,"./geo/tiles/17_10.webp":o0,"./geo/tiles/17_11.webp":s0,"./geo/tiles/17_12.webp":c0,"./geo/tiles/17_13.webp":l0,"./geo/tiles/17_14.webp":u0,"./geo/tiles/17_15.webp":d0,"./geo/tiles/17_16.webp":f0,"./geo/tiles/17_17.webp":p0,"./geo/tiles/17_18.webp":m0,"./geo/tiles/17_19.webp":h0,"./geo/tiles/17_20.webp":g0,"./geo/tiles/17_21.webp":_0,"./geo/tiles/17_22.webp":v0,"./geo/tiles/17_23.webp":y0,"./geo/tiles/17_24.webp":b0,"./geo/tiles/17_25.webp":x0,"./geo/tiles/17_26.webp":S0,"./geo/tiles/17_27.webp":C0,"./geo/tiles/17_28.webp":w0,"./geo/tiles/17_29.webp":T0,"./geo/tiles/17_30.webp":E0,"./geo/tiles/17_31.webp":D0,"./geo/tiles/17_4.webp":O0,"./geo/tiles/17_5.webp":k0,"./geo/tiles/17_6.webp":A0,"./geo/tiles/17_7.webp":j0,"./geo/tiles/17_8.webp":M0,"./geo/tiles/17_9.webp":N0,"./geo/tiles/18_10.webp":P0,"./geo/tiles/18_12.webp":F0,"./geo/tiles/18_13.webp":I0,"./geo/tiles/18_14.webp":L0,"./geo/tiles/18_15.webp":R0,"./geo/tiles/18_16.webp":z0,"./geo/tiles/18_17.webp":B0,"./geo/tiles/18_18.webp":V0,"./geo/tiles/18_19.webp":H0,"./geo/tiles/18_20.webp":U0,"./geo/tiles/18_21.webp":W0,"./geo/tiles/18_22.webp":G0,"./geo/tiles/18_23.webp":K0,"./geo/tiles/18_24.webp":q0,"./geo/tiles/18_25.webp":J0,"./geo/tiles/18_26.webp":Y0,"./geo/tiles/18_27.webp":X0,"./geo/tiles/18_28.webp":Z0,"./geo/tiles/18_29.webp":Q0,"./geo/tiles/18_30.webp":$0,"./geo/tiles/18_5.webp":ev,"./geo/tiles/18_6.webp":tv,"./geo/tiles/18_7.webp":nv,"./geo/tiles/18_8.webp":rv,"./geo/tiles/18_9.webp":iv,"./geo/tiles/19_10.webp":av,"./geo/tiles/19_11.webp":ov,"./geo/tiles/19_12.webp":sv,"./geo/tiles/19_13.webp":cv,"./geo/tiles/19_14.webp":lv,"./geo/tiles/19_15.webp":uv,"./geo/tiles/19_16.webp":dv,"./geo/tiles/19_17.webp":fv,"./geo/tiles/19_18.webp":pv,"./geo/tiles/19_19.webp":mv,"./geo/tiles/19_20.webp":hv,"./geo/tiles/19_21.webp":gv,"./geo/tiles/19_22.webp":_v,"./geo/tiles/19_23.webp":vv,"./geo/tiles/19_24.webp":yv,"./geo/tiles/19_25.webp":bv,"./geo/tiles/19_26.webp":xv,"./geo/tiles/19_27.webp":Sv,"./geo/tiles/19_28.webp":Cv,"./geo/tiles/19_29.webp":wv,"./geo/tiles/19_30.webp":Tv,"./geo/tiles/19_7.webp":Ev,"./geo/tiles/19_8.webp":Dv,"./geo/tiles/19_9.webp":Ov,"./geo/tiles/1_27.webp":kv,"./geo/tiles/1_28.webp":Av,"./geo/tiles/1_37.webp":jv,"./geo/tiles/1_38.webp":Mv,"./geo/tiles/1_39.webp":Nv,"./geo/tiles/20_10.webp":Pv,"./geo/tiles/20_11.webp":Fv,"./geo/tiles/20_12.webp":Iv,"./geo/tiles/20_13.webp":Lv,"./geo/tiles/20_14.webp":Rv,"./geo/tiles/20_15.webp":zv,"./geo/tiles/20_16.webp":Bv,"./geo/tiles/20_17.webp":Vv,"./geo/tiles/20_18.webp":Hv,"./geo/tiles/20_19.webp":Uv,"./geo/tiles/20_20.webp":Wv,"./geo/tiles/20_21.webp":Gv,"./geo/tiles/20_22.webp":Kv,"./geo/tiles/20_23.webp":qv,"./geo/tiles/20_24.webp":Jv,"./geo/tiles/20_25.webp":Yv,"./geo/tiles/20_26.webp":Xv,"./geo/tiles/20_27.webp":Zv,"./geo/tiles/20_28.webp":Qv,"./geo/tiles/20_29.webp":$v,"./geo/tiles/20_7.webp":ey,"./geo/tiles/20_8.webp":ty,"./geo/tiles/20_9.webp":ny,"./geo/tiles/21_13.webp":ry,"./geo/tiles/21_14.webp":iy,"./geo/tiles/21_15.webp":ay,"./geo/tiles/21_16.webp":oy,"./geo/tiles/21_17.webp":sy,"./geo/tiles/21_18.webp":cy,"./geo/tiles/21_19.webp":ly,"./geo/tiles/21_20.webp":uy,"./geo/tiles/21_21.webp":dy,"./geo/tiles/21_22.webp":fy,"./geo/tiles/21_23.webp":py,"./geo/tiles/21_24.webp":my,"./geo/tiles/21_25.webp":hy,"./geo/tiles/21_26.webp":gy,"./geo/tiles/21_27.webp":_y,"./geo/tiles/21_28.webp":vy,"./geo/tiles/21_29.webp":yy,"./geo/tiles/21_9.webp":by,"./geo/tiles/22_13.webp":xy,"./geo/tiles/22_14.webp":Sy,"./geo/tiles/22_15.webp":Cy,"./geo/tiles/22_16.webp":wy,"./geo/tiles/22_17.webp":Ty,"./geo/tiles/22_18.webp":Ey,"./geo/tiles/22_19.webp":Dy,"./geo/tiles/22_20.webp":Oy,"./geo/tiles/22_21.webp":ky,"./geo/tiles/22_22.webp":Ay,"./geo/tiles/22_23.webp":jy,"./geo/tiles/22_24.webp":My,"./geo/tiles/22_25.webp":Ny,"./geo/tiles/22_26.webp":Py,"./geo/tiles/22_27.webp":Fy,"./geo/tiles/22_28.webp":Iy,"./geo/tiles/22_29.webp":Ly,"./geo/tiles/23_14.webp":Ry,"./geo/tiles/23_15.webp":zy,"./geo/tiles/23_16.webp":By,"./geo/tiles/23_17.webp":Vy,"./geo/tiles/23_18.webp":Hy,"./geo/tiles/23_19.webp":Uy,"./geo/tiles/23_20.webp":Wy,"./geo/tiles/23_21.webp":Gy,"./geo/tiles/23_22.webp":Ky,"./geo/tiles/23_23.webp":qy,"./geo/tiles/23_24.webp":Jy,"./geo/tiles/23_25.webp":Yy,"./geo/tiles/23_26.webp":Xy,"./geo/tiles/23_27.webp":Zy,"./geo/tiles/23_28.webp":Qy,"./geo/tiles/24_16.webp":$y,"./geo/tiles/24_17.webp":e2,"./geo/tiles/24_18.webp":t2,"./geo/tiles/24_19.webp":n2,"./geo/tiles/24_20.webp":r2,"./geo/tiles/24_21.webp":i2,"./geo/tiles/24_24.webp":a2,"./geo/tiles/24_25.webp":o2,"./geo/tiles/24_26.webp":s2,"./geo/tiles/24_27.webp":c2,"./geo/tiles/24_28.webp":l2,"./geo/tiles/24_29.webp":u2,"./geo/tiles/24_33.webp":d2,"./geo/tiles/25_18.webp":f2,"./geo/tiles/25_19.webp":p2,"./geo/tiles/25_20.webp":m2,"./geo/tiles/25_21.webp":h2,"./geo/tiles/25_23.webp":g2,"./geo/tiles/25_24.webp":_2,"./geo/tiles/25_25.webp":v2,"./geo/tiles/25_26.webp":y2,"./geo/tiles/25_27.webp":b2,"./geo/tiles/25_29.webp":x2,"./geo/tiles/26_21.webp":S2,"./geo/tiles/26_23.webp":C2,"./geo/tiles/26_24.webp":w2,"./geo/tiles/26_25.webp":T2,"./geo/tiles/26_26.webp":E2,"./geo/tiles/26_31.webp":D2,"./geo/tiles/26_32.webp":O2,"./geo/tiles/27_24.webp":k2,"./geo/tiles/27_25.webp":A2,"./geo/tiles/2_24.webp":j2,"./geo/tiles/2_25.webp":M2,"./geo/tiles/2_26.webp":N2,"./geo/tiles/2_27.webp":P2,"./geo/tiles/2_28.webp":F2,"./geo/tiles/2_29.webp":I2,"./geo/tiles/2_36.webp":L2,"./geo/tiles/2_37.webp":R2,"./geo/tiles/2_38.webp":z2,"./geo/tiles/2_39.webp":B2,"./geo/tiles/3_21.webp":V2,"./geo/tiles/3_22.webp":H2,"./geo/tiles/3_23.webp":U2,"./geo/tiles/3_24.webp":W2,"./geo/tiles/3_25.webp":G2,"./geo/tiles/3_26.webp":K2,"./geo/tiles/3_27.webp":q2,"./geo/tiles/3_28.webp":J2,"./geo/tiles/3_29.webp":Y2,"./geo/tiles/3_35.webp":X2,"./geo/tiles/3_36.webp":Z2,"./geo/tiles/3_37.webp":Q2,"./geo/tiles/3_38.webp":$2,"./geo/tiles/3_39.webp":e4,"./geo/tiles/4_22.webp":t4,"./geo/tiles/4_23.webp":n4,"./geo/tiles/4_24.webp":r4,"./geo/tiles/4_25.webp":i4,"./geo/tiles/4_26.webp":a4,"./geo/tiles/4_27.webp":o4,"./geo/tiles/4_28.webp":s4,"./geo/tiles/4_29.webp":c4,"./geo/tiles/4_35.webp":l4,"./geo/tiles/4_36.webp":u4,"./geo/tiles/5_22.webp":d4,"./geo/tiles/5_23.webp":f4,"./geo/tiles/5_24.webp":p4,"./geo/tiles/5_25.webp":m4,"./geo/tiles/5_26.webp":h4,"./geo/tiles/5_27.webp":g4,"./geo/tiles/5_28.webp":_4,"./geo/tiles/5_29.webp":v4,"./geo/tiles/5_30.webp":y4,"./geo/tiles/5_31.webp":b4,"./geo/tiles/6_18.webp":x4,"./geo/tiles/6_19.webp":S4,"./geo/tiles/6_21.webp":C4,"./geo/tiles/6_22.webp":w4,"./geo/tiles/6_23.webp":T4,"./geo/tiles/6_24.webp":E4,"./geo/tiles/6_25.webp":D4,"./geo/tiles/6_26.webp":O4,"./geo/tiles/6_27.webp":k4,"./geo/tiles/6_28.webp":A4,"./geo/tiles/6_29.webp":j4,"./geo/tiles/6_30.webp":M4,"./geo/tiles/7_17.webp":N4,"./geo/tiles/7_18.webp":P4,"./geo/tiles/7_19.webp":F4,"./geo/tiles/7_20.webp":I4,"./geo/tiles/7_21.webp":L4,"./geo/tiles/7_22.webp":R4,"./geo/tiles/7_23.webp":z4,"./geo/tiles/7_24.webp":B4,"./geo/tiles/7_25.webp":V4,"./geo/tiles/7_26.webp":H4,"./geo/tiles/7_27.webp":U4,"./geo/tiles/7_28.webp":W4,"./geo/tiles/8_17.webp":G4,"./geo/tiles/8_18.webp":K4,"./geo/tiles/8_19.webp":q4,"./geo/tiles/8_20.webp":J4,"./geo/tiles/8_21.webp":Y4,"./geo/tiles/8_22.webp":X4,"./geo/tiles/8_23.webp":Z4,"./geo/tiles/8_24.webp":Q4,"./geo/tiles/8_25.webp":$4,"./geo/tiles/8_26.webp":e3,"./geo/tiles/8_27.webp":t3,"./geo/tiles/8_28.webp":n3,"./geo/tiles/9_16.webp":r3,"./geo/tiles/9_17.webp":i3,"./geo/tiles/9_18.webp":a3,"./geo/tiles/9_19.webp":o3,"./geo/tiles/9_20.webp":s3,"./geo/tiles/9_21.webp":c3,"./geo/tiles/9_22.webp":l3,"./geo/tiles/9_23.webp":u3,"./geo/tiles/9_24.webp":d3,"./geo/tiles/9_25.webp":f3,"./geo/tiles/9_26.webp":p3,"./geo/tiles/9_27.webp":m3,"./geo/tiles/9_28.webp":h3,"./geo/tiles/9_29.webp":g3,"./geo/tiles/9_31.webp":_3})},close:{metres:256,path:`./geo/close/`,files:Object.assign({"./geo/close/10_44.webp":v3,"./geo/close/10_45.webp":y3,"./geo/close/10_50.webp":b3,"./geo/close/10_51.webp":x3,"./geo/close/10_55.webp":S3,"./geo/close/10_56.webp":C3,"./geo/close/10_57.webp":w3,"./geo/close/11_44.webp":T3,"./geo/close/11_45.webp":E3,"./geo/close/11_51.webp":D3,"./geo/close/11_54.webp":O3,"./geo/close/11_55.webp":k3,"./geo/close/11_56.webp":A3,"./geo/close/11_60.webp":j3,"./geo/close/12_44.webp":M3,"./geo/close/12_45.webp":N3,"./geo/close/12_46.webp":P3,"./geo/close/12_47.webp":F3,"./geo/close/12_48.webp":I3,"./geo/close/12_53.webp":L3,"./geo/close/12_54.webp":R3,"./geo/close/12_55.webp":z3,"./geo/close/12_56.webp":B3,"./geo/close/13_43.webp":V3,"./geo/close/13_44.webp":H3,"./geo/close/13_45.webp":U3,"./geo/close/13_47.webp":W3,"./geo/close/13_48.webp":G3,"./geo/close/13_49.webp":K3,"./geo/close/13_53.webp":q3,"./geo/close/13_54.webp":J3,"./geo/close/13_55.webp":Y3,"./geo/close/13_56.webp":X3,"./geo/close/13_57.webp":Z3,"./geo/close/14_40.webp":Q3,"./geo/close/14_41.webp":$3,"./geo/close/14_42.webp":e6,"./geo/close/14_43.webp":t6,"./geo/close/14_44.webp":n6,"./geo/close/14_46.webp":r6,"./geo/close/14_47.webp":i6,"./geo/close/14_48.webp":a6,"./geo/close/14_49.webp":o6,"./geo/close/14_53.webp":s6,"./geo/close/14_54.webp":c6,"./geo/close/14_55.webp":l6,"./geo/close/14_56.webp":u6,"./geo/close/14_57.webp":d6,"./geo/close/15_37.webp":f6,"./geo/close/15_39.webp":p6,"./geo/close/15_40.webp":m6,"./geo/close/15_41.webp":h6,"./geo/close/15_42.webp":g6,"./geo/close/15_44.webp":_6,"./geo/close/15_45.webp":v6,"./geo/close/15_46.webp":y6,"./geo/close/15_49.webp":b6,"./geo/close/15_50.webp":x6,"./geo/close/15_51.webp":S6,"./geo/close/15_52.webp":C6,"./geo/close/15_53.webp":w6,"./geo/close/15_54.webp":T6,"./geo/close/15_55.webp":E6,"./geo/close/15_56.webp":D6,"./geo/close/16_36.webp":O6,"./geo/close/16_37.webp":k6,"./geo/close/16_38.webp":A6,"./geo/close/16_39.webp":j6,"./geo/close/16_40.webp":M6,"./geo/close/16_41.webp":N6,"./geo/close/16_49.webp":P6,"./geo/close/16_50.webp":F6,"./geo/close/16_51.webp":I6,"./geo/close/16_52.webp":L6,"./geo/close/16_53.webp":R6,"./geo/close/16_56.webp":z6,"./geo/close/17_35.webp":B6,"./geo/close/17_36.webp":V6,"./geo/close/17_39.webp":H6,"./geo/close/17_40.webp":U6,"./geo/close/17_49.webp":W6,"./geo/close/17_51.webp":G6,"./geo/close/17_52.webp":K6,"./geo/close/17_54.webp":q6,"./geo/close/17_55.webp":J6,"./geo/close/17_57.webp":Y6,"./geo/close/18_34.webp":X6,"./geo/close/18_35.webp":Z6,"./geo/close/18_39.webp":Q6,"./geo/close/18_40.webp":$6,"./geo/close/18_55.webp":eb,"./geo/close/18_56.webp":tb,"./geo/close/18_57.webp":nb,"./geo/close/19_34.webp":rb,"./geo/close/19_35.webp":ib,"./geo/close/19_38.webp":ab,"./geo/close/19_39.webp":ob,"./geo/close/19_40.webp":sb,"./geo/close/19_41.webp":cb,"./geo/close/19_48.webp":lb,"./geo/close/19_53.webp":ub,"./geo/close/19_54.webp":db,"./geo/close/19_55.webp":fb,"./geo/close/19_56.webp":pb,"./geo/close/19_57.webp":mb,"./geo/close/19_58.webp":hb,"./geo/close/20_34.webp":gb,"./geo/close/20_35.webp":_b,"./geo/close/20_36.webp":vb,"./geo/close/20_37.webp":yb,"./geo/close/20_38.webp":bb,"./geo/close/20_39.webp":xb,"./geo/close/20_40.webp":Sb,"./geo/close/20_41.webp":Cb,"./geo/close/20_54.webp":wb,"./geo/close/20_55.webp":Tb,"./geo/close/20_56.webp":Eb,"./geo/close/20_57.webp":Db,"./geo/close/20_58.webp":Ob,"./geo/close/20_59.webp":kb,"./geo/close/21_32.webp":Ab,"./geo/close/21_33.webp":jb,"./geo/close/21_34.webp":Mb,"./geo/close/21_35.webp":Nb,"./geo/close/21_36.webp":Pb,"./geo/close/21_37.webp":Fb,"./geo/close/21_38.webp":Ib,"./geo/close/21_39.webp":Lb,"./geo/close/21_40.webp":Rb,"./geo/close/21_54.webp":zb,"./geo/close/21_56.webp":Bb,"./geo/close/21_57.webp":Vb,"./geo/close/21_59.webp":Hb,"./geo/close/21_60.webp":Ub,"./geo/close/22_35.webp":Wb,"./geo/close/22_36.webp":Gb,"./geo/close/22_37.webp":Kb,"./geo/close/22_38.webp":qb,"./geo/close/22_39.webp":Jb,"./geo/close/22_40.webp":Yb,"./geo/close/22_55.webp":Xb,"./geo/close/22_60.webp":Zb,"./geo/close/22_61.webp":Qb,"./geo/close/23_35.webp":$b,"./geo/close/23_37.webp":e8,"./geo/close/23_38.webp":t8,"./geo/close/23_39.webp":n8,"./geo/close/23_41.webp":r8,"./geo/close/23_44.webp":i8,"./geo/close/23_45.webp":a8,"./geo/close/23_55.webp":o8,"./geo/close/23_56.webp":s8,"./geo/close/24_33.webp":c8,"./geo/close/24_34.webp":l8,"./geo/close/24_35.webp":u8,"./geo/close/24_37.webp":d8,"./geo/close/24_38.webp":f8,"./geo/close/24_46.webp":p8,"./geo/close/24_53.webp":m8,"./geo/close/24_54.webp":h8,"./geo/close/24_55.webp":g8,"./geo/close/24_56.webp":_8,"./geo/close/24_57.webp":v8,"./geo/close/25_32.webp":y8,"./geo/close/25_33.webp":b8,"./geo/close/25_34.webp":x8,"./geo/close/25_35.webp":S8,"./geo/close/25_36.webp":C8,"./geo/close/25_53.webp":w8,"./geo/close/25_54.webp":T8,"./geo/close/25_55.webp":E8,"./geo/close/25_56.webp":D8,"./geo/close/26_10.webp":O8,"./geo/close/26_17.webp":k8,"./geo/close/26_19.webp":A8,"./geo/close/26_31.webp":j8,"./geo/close/26_32.webp":M8,"./geo/close/26_33.webp":N8,"./geo/close/26_34.webp":P8,"./geo/close/26_35.webp":F8,"./geo/close/26_37.webp":I8,"./geo/close/26_40.webp":L8,"./geo/close/26_41.webp":R8,"./geo/close/26_42.webp":z8,"./geo/close/26_51.webp":B8,"./geo/close/26_52.webp":V8,"./geo/close/26_53.webp":H8,"./geo/close/26_54.webp":U8,"./geo/close/26_55.webp":W8,"./geo/close/26_6.webp":G8,"./geo/close/26_7.webp":K8,"./geo/close/26_8.webp":q8,"./geo/close/26_9.webp":J8,"./geo/close/27_10.webp":Y8,"./geo/close/27_11.webp":X8,"./geo/close/27_12.webp":Z8,"./geo/close/27_16.webp":Q8,"./geo/close/27_17.webp":$8,"./geo/close/27_31.webp":ex,"./geo/close/27_32.webp":tx,"./geo/close/27_33.webp":nx,"./geo/close/27_34.webp":rx,"./geo/close/27_35.webp":ix,"./geo/close/27_36.webp":ax,"./geo/close/27_37.webp":ox,"./geo/close/27_41.webp":sx,"./geo/close/27_42.webp":cx,"./geo/close/27_50.webp":lx,"./geo/close/27_51.webp":ux,"./geo/close/27_52.webp":dx,"./geo/close/27_53.webp":fx,"./geo/close/27_54.webp":px,"./geo/close/27_55.webp":mx,"./geo/close/27_56.webp":hx,"./geo/close/27_6.webp":gx,"./geo/close/27_7.webp":_x,"./geo/close/27_8.webp":vx,"./geo/close/27_9.webp":yx,"./geo/close/28_10.webp":bx,"./geo/close/28_11.webp":xx,"./geo/close/28_12.webp":Sx,"./geo/close/28_13.webp":Cx,"./geo/close/28_15.webp":wx,"./geo/close/28_16.webp":Tx,"./geo/close/28_31.webp":Ex,"./geo/close/28_32.webp":Dx,"./geo/close/28_33.webp":Ox,"./geo/close/28_34.webp":kx,"./geo/close/28_35.webp":Ax,"./geo/close/28_36.webp":jx,"./geo/close/28_37.webp":Mx,"./geo/close/28_50.webp":Nx,"./geo/close/28_51.webp":Px,"./geo/close/28_52.webp":Fx,"./geo/close/28_53.webp":Ix,"./geo/close/28_54.webp":Lx,"./geo/close/28_55.webp":Rx,"./geo/close/28_56.webp":zx,"./geo/close/28_57.webp":Bx,"./geo/close/28_58.webp":Vx,"./geo/close/28_6.webp":Hx,"./geo/close/28_7.webp":Ux,"./geo/close/28_8.webp":Wx,"./geo/close/28_9.webp":Gx,"./geo/close/29_10.webp":Kx,"./geo/close/29_11.webp":qx,"./geo/close/29_12.webp":Jx,"./geo/close/29_13.webp":Yx,"./geo/close/29_14.webp":Xx,"./geo/close/29_15.webp":Zx,"./geo/close/29_19.webp":Qx,"./geo/close/29_30.webp":$x,"./geo/close/29_31.webp":e5,"./geo/close/29_32.webp":t5,"./geo/close/29_33.webp":n5,"./geo/close/29_34.webp":r5,"./geo/close/29_35.webp":i5,"./geo/close/29_36.webp":a5,"./geo/close/29_37.webp":o5,"./geo/close/29_4.webp":s5,"./geo/close/29_5.webp":c5,"./geo/close/29_50.webp":l5,"./geo/close/29_51.webp":u5,"./geo/close/29_52.webp":d5,"./geo/close/29_53.webp":f5,"./geo/close/29_54.webp":p5,"./geo/close/29_55.webp":m5,"./geo/close/29_56.webp":h5,"./geo/close/29_59.webp":g5,"./geo/close/29_7.webp":_5,"./geo/close/29_8.webp":v5,"./geo/close/29_9.webp":y5,"./geo/close/30_10.webp":b5,"./geo/close/30_11.webp":x5,"./geo/close/30_13.webp":S5,"./geo/close/30_19.webp":C5,"./geo/close/30_20.webp":w5,"./geo/close/30_21.webp":T5,"./geo/close/30_27.webp":E5,"./geo/close/30_28.webp":D5,"./geo/close/30_29.webp":O5,"./geo/close/30_30.webp":k5,"./geo/close/30_31.webp":A5,"./geo/close/30_34.webp":j5,"./geo/close/30_35.webp":M5,"./geo/close/30_36.webp":N5,"./geo/close/30_37.webp":P5,"./geo/close/30_4.webp":F5,"./geo/close/30_49.webp":I5,"./geo/close/30_5.webp":L5,"./geo/close/30_50.webp":R5,"./geo/close/30_51.webp":z5,"./geo/close/30_52.webp":B5,"./geo/close/30_54.webp":V5,"./geo/close/30_6.webp":H5,"./geo/close/31_10.webp":U5,"./geo/close/31_11.webp":W5,"./geo/close/31_12.webp":G5,"./geo/close/31_13.webp":K5,"./geo/close/31_20.webp":q5,"./geo/close/31_21.webp":J5,"./geo/close/31_22.webp":Y5,"./geo/close/31_23.webp":X5,"./geo/close/31_24.webp":Z5,"./geo/close/31_25.webp":Q5,"./geo/close/31_26.webp":$5,"./geo/close/31_27.webp":e7,"./geo/close/31_28.webp":t7,"./geo/close/31_30.webp":n7,"./geo/close/31_31.webp":r7,"./geo/close/31_35.webp":i7,"./geo/close/31_36.webp":a7,"./geo/close/31_37.webp":o7,"./geo/close/31_41.webp":s7,"./geo/close/31_48.webp":c7,"./geo/close/31_49.webp":l7,"./geo/close/31_5.webp":u7,"./geo/close/31_50.webp":d7,"./geo/close/31_59.webp":f7,"./geo/close/31_6.webp":p7,"./geo/close/31_60.webp":m7,"./geo/close/31_61.webp":h7,"./geo/close/31_9.webp":g7,"./geo/close/32_10.webp":_7,"./geo/close/32_11.webp":v7,"./geo/close/32_22.webp":y7,"./geo/close/32_23.webp":b7,"./geo/close/32_24.webp":x7,"./geo/close/32_25.webp":S7,"./geo/close/32_26.webp":C7,"./geo/close/32_27.webp":w7,"./geo/close/32_30.webp":T7,"./geo/close/32_31.webp":E7,"./geo/close/32_39.webp":D7,"./geo/close/32_40.webp":O7,"./geo/close/32_41.webp":k7,"./geo/close/32_42.webp":A7,"./geo/close/32_43.webp":j7,"./geo/close/32_51.webp":M7,"./geo/close/32_59.webp":N7,"./geo/close/32_60.webp":P7,"./geo/close/32_61.webp":F7,"./geo/close/32_8.webp":I7,"./geo/close/32_9.webp":L7,"./geo/close/33_11.webp":R7,"./geo/close/33_25.webp":z7,"./geo/close/33_37.webp":B7,"./geo/close/33_38.webp":V7,"./geo/close/33_39.webp":H7,"./geo/close/33_40.webp":U7,"./geo/close/33_41.webp":W7,"./geo/close/33_42.webp":G7,"./geo/close/33_43.webp":K7,"./geo/close/33_44.webp":q7,"./geo/close/33_46.webp":J7,"./geo/close/33_47.webp":Y7,"./geo/close/33_50.webp":X7,"./geo/close/33_51.webp":Z7,"./geo/close/33_52.webp":Q7,"./geo/close/33_56.webp":$7,"./geo/close/33_57.webp":e9,"./geo/close/33_58.webp":t9,"./geo/close/33_60.webp":n9,"./geo/close/33_61.webp":r9,"./geo/close/33_62.webp":i9,"./geo/close/33_9.webp":a9,"./geo/close/34_10.webp":o9,"./geo/close/34_11.webp":s9,"./geo/close/34_13.webp":c9,"./geo/close/34_14.webp":l9,"./geo/close/34_37.webp":u9,"./geo/close/34_38.webp":d9,"./geo/close/34_39.webp":f9,"./geo/close/34_40.webp":p9,"./geo/close/34_41.webp":m9,"./geo/close/34_42.webp":h9,"./geo/close/34_46.webp":g9,"./geo/close/34_47.webp":_9,"./geo/close/34_48.webp":v9,"./geo/close/34_49.webp":y9,"./geo/close/34_50.webp":b9,"./geo/close/34_51.webp":x9,"./geo/close/34_52.webp":S9,"./geo/close/34_56.webp":C9,"./geo/close/34_57.webp":w9,"./geo/close/34_58.webp":T9,"./geo/close/34_59.webp":E9,"./geo/close/34_60.webp":D9,"./geo/close/34_9.webp":O9,"./geo/close/35_12.webp":k9,"./geo/close/35_13.webp":A9,"./geo/close/35_14.webp":j9,"./geo/close/35_15.webp":M9,"./geo/close/35_16.webp":N9,"./geo/close/35_17.webp":P9,"./geo/close/35_18.webp":F9,"./geo/close/35_37.webp":I9,"./geo/close/35_38.webp":L9,"./geo/close/35_39.webp":R9,"./geo/close/35_40.webp":z9,"./geo/close/35_41.webp":B9,"./geo/close/35_42.webp":V9,"./geo/close/35_46.webp":H9,"./geo/close/35_47.webp":U9,"./geo/close/35_48.webp":W9,"./geo/close/35_49.webp":G9,"./geo/close/35_50.webp":K9,"./geo/close/35_51.webp":q9,"./geo/close/35_53.webp":J9,"./geo/close/35_54.webp":Y9,"./geo/close/35_55.webp":X9,"./geo/close/35_57.webp":Z9,"./geo/close/35_58.webp":Q9,"./geo/close/35_59.webp":$9,"./geo/close/36_12.webp":eS,"./geo/close/36_13.webp":tS,"./geo/close/36_38.webp":nS,"./geo/close/36_39.webp":rS,"./geo/close/36_40.webp":iS,"./geo/close/36_41.webp":aS,"./geo/close/36_42.webp":oS,"./geo/close/36_46.webp":sS,"./geo/close/36_47.webp":cS,"./geo/close/36_48.webp":lS,"./geo/close/36_49.webp":uS,"./geo/close/36_50.webp":dS,"./geo/close/36_51.webp":fS,"./geo/close/36_52.webp":pS,"./geo/close/36_53.webp":mS,"./geo/close/36_58.webp":hS,"./geo/close/36_59.webp":gS,"./geo/close/37_35.webp":_S,"./geo/close/37_38.webp":vS,"./geo/close/37_39.webp":yS,"./geo/close/37_40.webp":bS,"./geo/close/37_41.webp":xS,"./geo/close/37_42.webp":SS,"./geo/close/37_43.webp":CS,"./geo/close/37_46.webp":wS,"./geo/close/37_48.webp":TS,"./geo/close/37_49.webp":ES,"./geo/close/37_50.webp":DS,"./geo/close/37_51.webp":OS,"./geo/close/37_52.webp":kS,"./geo/close/37_53.webp":AS,"./geo/close/37_54.webp":jS,"./geo/close/37_57.webp":MS,"./geo/close/37_58.webp":NS,"./geo/close/37_59.webp":PS,"./geo/close/38_17.webp":FS,"./geo/close/38_18.webp":IS,"./geo/close/38_19.webp":LS,"./geo/close/38_24.webp":RS,"./geo/close/38_32.webp":zS,"./geo/close/38_33.webp":BS,"./geo/close/38_34.webp":VS,"./geo/close/38_35.webp":HS,"./geo/close/38_38.webp":US,"./geo/close/38_39.webp":WS,"./geo/close/38_40.webp":GS,"./geo/close/38_41.webp":KS,"./geo/close/38_42.webp":qS,"./geo/close/38_45.webp":JS,"./geo/close/38_46.webp":YS,"./geo/close/38_47.webp":XS,"./geo/close/38_48.webp":ZS,"./geo/close/38_49.webp":QS,"./geo/close/38_51.webp":$S,"./geo/close/38_52.webp":eC,"./geo/close/38_53.webp":tC,"./geo/close/38_56.webp":nC,"./geo/close/38_57.webp":rC,"./geo/close/38_58.webp":iC,"./geo/close/38_59.webp":aC,"./geo/close/39_16.webp":oC,"./geo/close/39_17.webp":sC,"./geo/close/39_18.webp":cC,"./geo/close/39_19.webp":lC,"./geo/close/39_21.webp":uC,"./geo/close/39_22.webp":dC,"./geo/close/39_23.webp":fC,"./geo/close/39_24.webp":pC,"./geo/close/39_25.webp":mC,"./geo/close/39_26.webp":hC,"./geo/close/39_30.webp":gC,"./geo/close/39_32.webp":_C,"./geo/close/39_33.webp":vC,"./geo/close/39_34.webp":yC,"./geo/close/39_39.webp":bC,"./geo/close/39_40.webp":xC,"./geo/close/39_41.webp":SC,"./geo/close/39_42.webp":CC,"./geo/close/39_46.webp":wC,"./geo/close/39_47.webp":TC,"./geo/close/39_49.webp":EC,"./geo/close/39_51.webp":DC,"./geo/close/39_52.webp":OC,"./geo/close/39_55.webp":kC,"./geo/close/39_56.webp":AC,"./geo/close/39_57.webp":jC,"./geo/close/39_58.webp":MC,"./geo/close/40_17.webp":NC,"./geo/close/40_18.webp":PC,"./geo/close/40_19.webp":FC,"./geo/close/40_20.webp":IC,"./geo/close/40_21.webp":LC,"./geo/close/40_23.webp":RC,"./geo/close/40_24.webp":zC,"./geo/close/40_25.webp":BC,"./geo/close/40_26.webp":VC,"./geo/close/40_27.webp":HC,"./geo/close/40_30.webp":UC,"./geo/close/40_31.webp":WC,"./geo/close/40_32.webp":GC,"./geo/close/40_33.webp":KC,"./geo/close/40_34.webp":qC,"./geo/close/40_39.webp":JC,"./geo/close/40_40.webp":YC,"./geo/close/40_41.webp":XC,"./geo/close/40_42.webp":ZC,"./geo/close/40_45.webp":QC,"./geo/close/40_46.webp":$C,"./geo/close/40_47.webp":ew,"./geo/close/40_49.webp":tw,"./geo/close/40_50.webp":nw,"./geo/close/40_51.webp":rw,"./geo/close/40_52.webp":iw,"./geo/close/41_17.webp":aw,"./geo/close/41_18.webp":ow,"./geo/close/41_19.webp":sw,"./geo/close/41_26.webp":cw,"./geo/close/41_27.webp":lw,"./geo/close/41_31.webp":uw,"./geo/close/41_32.webp":dw,"./geo/close/41_33.webp":fw,"./geo/close/41_34.webp":pw,"./geo/close/41_35.webp":mw,"./geo/close/41_39.webp":hw,"./geo/close/41_40.webp":gw,"./geo/close/41_41.webp":_w,"./geo/close/41_42.webp":vw,"./geo/close/41_43.webp":yw,"./geo/close/41_44.webp":bw,"./geo/close/41_45.webp":xw,"./geo/close/41_47.webp":Sw,"./geo/close/41_48.webp":Cw,"./geo/close/41_49.webp":ww,"./geo/close/41_50.webp":Tw,"./geo/close/41_51.webp":Ew,"./geo/close/41_55.webp":Dw,"./geo/close/41_56.webp":Ow,"./geo/close/41_57.webp":kw,"./geo/close/42_19.webp":Aw,"./geo/close/42_28.webp":jw,"./geo/close/42_29.webp":Mw,"./geo/close/42_31.webp":Nw,"./geo/close/42_32.webp":Pw,"./geo/close/42_33.webp":Fw,"./geo/close/42_34.webp":Iw,"./geo/close/42_35.webp":Lw,"./geo/close/42_37.webp":Rw,"./geo/close/42_38.webp":zw,"./geo/close/42_39.webp":Bw,"./geo/close/42_40.webp":Vw,"./geo/close/42_41.webp":Hw,"./geo/close/42_42.webp":Uw,"./geo/close/42_43.webp":Ww,"./geo/close/42_44.webp":Gw,"./geo/close/42_48.webp":Kw,"./geo/close/42_49.webp":qw,"./geo/close/42_50.webp":Jw,"./geo/close/42_51.webp":Yw,"./geo/close/42_52.webp":Xw,"./geo/close/42_55.webp":Zw,"./geo/close/42_56.webp":Qw,"./geo/close/43_19.webp":$w,"./geo/close/43_28.webp":eT,"./geo/close/43_29.webp":tT,"./geo/close/43_30.webp":nT,"./geo/close/43_31.webp":rT,"./geo/close/43_32.webp":iT,"./geo/close/43_33.webp":aT,"./geo/close/43_34.webp":oT,"./geo/close/43_35.webp":sT,"./geo/close/43_37.webp":cT,"./geo/close/43_38.webp":lT,"./geo/close/43_39.webp":uT,"./geo/close/43_40.webp":dT,"./geo/close/43_41.webp":fT,"./geo/close/43_42.webp":pT,"./geo/close/43_43.webp":mT,"./geo/close/43_50.webp":hT,"./geo/close/43_51.webp":gT,"./geo/close/43_55.webp":_T,"./geo/close/43_56.webp":vT,"./geo/close/44_27.webp":yT,"./geo/close/44_28.webp":bT,"./geo/close/44_29.webp":xT,"./geo/close/44_30.webp":ST,"./geo/close/44_31.webp":CT,"./geo/close/44_32.webp":wT,"./geo/close/44_33.webp":TT,"./geo/close/44_34.webp":ET,"./geo/close/44_36.webp":DT,"./geo/close/44_37.webp":OT,"./geo/close/44_38.webp":kT,"./geo/close/44_39.webp":AT,"./geo/close/44_40.webp":jT,"./geo/close/44_41.webp":MT,"./geo/close/44_43.webp":NT,"./geo/close/44_44.webp":PT,"./geo/close/44_47.webp":FT,"./geo/close/44_48.webp":IT,"./geo/close/44_50.webp":LT,"./geo/close/44_51.webp":RT,"./geo/close/44_52.webp":zT,"./geo/close/44_53.webp":BT,"./geo/close/44_55.webp":VT,"./geo/close/44_56.webp":HT,"./geo/close/44_57.webp":UT,"./geo/close/45_27.webp":WT,"./geo/close/45_28.webp":GT,"./geo/close/45_29.webp":KT,"./geo/close/45_30.webp":qT,"./geo/close/45_31.webp":JT,"./geo/close/45_32.webp":YT,"./geo/close/45_33.webp":XT,"./geo/close/45_34.webp":ZT,"./geo/close/45_37.webp":QT,"./geo/close/45_40.webp":$T,"./geo/close/45_43.webp":eE,"./geo/close/45_44.webp":tE,"./geo/close/45_47.webp":nE,"./geo/close/45_48.webp":rE,"./geo/close/45_50.webp":iE,"./geo/close/45_51.webp":aE,"./geo/close/45_52.webp":oE,"./geo/close/45_53.webp":sE,"./geo/close/46_28.webp":cE,"./geo/close/46_29.webp":lE,"./geo/close/46_31.webp":uE,"./geo/close/46_32.webp":dE,"./geo/close/46_33.webp":fE,"./geo/close/46_34.webp":pE,"./geo/close/46_37.webp":mE,"./geo/close/46_38.webp":hE,"./geo/close/46_39.webp":gE,"./geo/close/46_40.webp":_E,"./geo/close/46_43.webp":vE,"./geo/close/46_44.webp":yE,"./geo/close/46_45.webp":bE,"./geo/close/46_46.webp":xE,"./geo/close/46_47.webp":SE,"./geo/close/46_48.webp":CE,"./geo/close/46_49.webp":wE,"./geo/close/46_50.webp":TE,"./geo/close/46_51.webp":EE,"./geo/close/47_29.webp":DE,"./geo/close/47_33.webp":OE,"./geo/close/47_34.webp":kE,"./geo/close/47_35.webp":AE,"./geo/close/47_36.webp":jE,"./geo/close/47_38.webp":ME,"./geo/close/47_40.webp":NE,"./geo/close/47_41.webp":PE,"./geo/close/47_42.webp":FE,"./geo/close/47_43.webp":IE,"./geo/close/47_46.webp":LE,"./geo/close/47_47.webp":RE,"./geo/close/47_48.webp":zE,"./geo/close/47_49.webp":BE,"./geo/close/47_50.webp":VE,"./geo/close/48_34.webp":HE,"./geo/close/48_36.webp":UE,"./geo/close/48_38.webp":WE,"./geo/close/48_40.webp":GE,"./geo/close/48_41.webp":KE,"./geo/close/48_42.webp":qE,"./geo/close/48_49.webp":JE,"./geo/close/48_50.webp":YE,"./geo/close/48_51.webp":XE,"./geo/close/49_37.webp":ZE,"./geo/close/49_38.webp":QE,"./geo/close/49_41.webp":$E,"./geo/close/49_49.webp":eD,"./geo/close/49_52.webp":tD,"./geo/close/50_42.webp":nD,"./geo/close/50_48.webp":rD,"./geo/close/50_51.webp":iD,"./geo/close/50_52.webp":aD,"./geo/close/50_53.webp":oD,"./geo/close/51_48.webp":sD,"./geo/close/51_49.webp":cD,"./geo/close/51_50.webp":lD,"./geo/close/51_51.webp":uD,"./geo/close/51_52.webp":dD,"./geo/close/51_53.webp":fD,"./geo/close/52_49.webp":pD,"./geo/close/52_50.webp":mD,"./geo/close/52_51.webp":hD,"./geo/close/52_52.webp":gD,"./geo/close/53_49.webp":_D,"./geo/close/53_50.webp":vD,"./geo/close/6_50.webp":yD,"./geo/close/8_49.webp":bD,"./geo/close/8_50.webp":xD,"./geo/close/8_51.webp":SD,"./geo/close/9_45.webp":CD,"./geo/close/9_50.webp":wD,"./geo/close/9_51.webp":TD})}},jD=Object.entries(Object.assign({"./geo/strip/16_8.webp":ED,"./geo/strip/17_6.webp":DD,"./geo/strip/7_19.webp":OD,"./geo/strip/9_20.webp":kD})).map(([e,t])=>({url:t,at:e.match(/(\d+)_(\d+)/).slice(1).map(Number)})),MD=512,ND=4,PD={premultiplyAlpha:`none`,colorSpaceConversion:`none`},FD=Array.from({length:Math.log2(MD)},(e,t)=>MD>>t+1);async function ID(e){let t=[e];for(let e of FD){let n=t.at(-1),r=await createImageBitmap(n,{...PD,resizeWidth:e,resizeHeight:e,resizeQuality:`medium`}).catch(()=>null);if(r?.width===e){t.push(r);continue}r?.close();let i=document.createElement(`canvas`);i.width=i.height=e,i.getContext(`2d`).drawImage(n,0,0,e,e),t.push(await createImageBitmap(i,PD))}return t}function LD(e){let t=null,n=!self.Worker||!self.ImageDecoder,r=0,i=new Map,a=(e,t)=>{i.get(e)?.(t),i.delete(e)},o=()=>{t?.terminate(),t=null;for(let e of[...i.keys()])a(e,null)};return e.addEventListener(`abort`,o,{once:!0}),{make(s,c){if(n||e.aborted)return null;try{t??=new Worker(new URL(new URL(`sharp-worker-BO26uYVN.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return n=!0,null}return t.onmessage=({data:e})=>{n||=!!e.unable,a(e.id,e.images)},t.onerror=()=>{n=!0,o()},new Promise(e=>{i.set(++r,e),t.postMessage({id:r,url:new URL(s,location.href).href,...c})})},rest(){i.size||o()}}}function RD(e,t,n,r,i,a,o=`sharp`){let{metres:c,path:l,files:u}=AD[o],d=e=>u[`${l}${e}.webp`],f=a*MD,p=(a/2-.5)*c,m=e(new ne(null,f,f,qe));m.colorSpace=pt,m.wrapS=m.wrapT=s,m.magFilter=Tt,m.minFilter=Nt,m.generateMipmaps=!0,m.anisotropy=4,m.source.dataReady=!1,m.needsUpdate=!0;let h=e(new ne(new Uint8Array(a*a),a,a,ue));h.wrapS=h.wrapT=s,h.magFilter=h.minFilter=te,h.needsUpdate=!0;let g=t.getContext();function _(e,n,r){t.properties.get(m).__webglTexture||t.initTexture(m),t.state.activeTexture(g.TEXTURE0),t.state.bindTexture(g.TEXTURE_2D,t.properties.get(m).__webglTexture);for(let[e,n]of[[g.UNPACK_FLIP_Y_WEBGL,!1],[g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[g.UNPACK_ALIGNMENT,4],[g.UNPACK_ROW_LENGTH,0],[g.UNPACK_SKIP_PIXELS,0],[g.UNPACK_SKIP_ROWS,0],[g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE]])t.state.pixelStorei(e,n);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAX_LEVEL,Math.log2(MD)),e.forEach((e,t)=>{g.texSubImage2D(g.TEXTURE_2D,t,n>>t,r>>t,g.RGBA,g.UNSIGNED_BYTE,e),e.close()})}let v=new je(0,0,p,a*c),y={[o+`Map`]:{value:m},[o+`Ready`]:{value:h},[o+`View`]:{value:v},sharpFrom:{value:new wt(n.x0,n.z0)}},b=!1,x=Array(a*a).fill(``),S=new Set,C=[],w=new Set,T=e=>(e%a+a)%a,E=1e9,D=1e9,O=(e,t)=>Math.abs(e+.5-E)<a/2&&Math.abs(t+.5-D)<a/2;async function k(e,t,n){S.add(e);try{let a=await i.make(d(e),{sizes:b?[]:FD});if(!a){let t=await fetch(d(e),{signal:r});if(!t.ok)throw Error(t.status);let n=await createImageBitmap(await t.blob(),PD);a=b?[n]:await ID(n)}if(r.aborted||!O(t,n))return a.forEach(e=>e.close());C.push({name:e,r:t,c:n,images:a})}catch{r.aborted||w.add(e)}finally{S.delete(e)}}async function A({url:e,at:[t,n]}){let o=[0,1,2,3].map(e=>[t+(e>>1),n+e%2,e]).filter(([e,t])=>O(e,t)&&d(`${e}_${t}`)&&x[T(e)*a+T(t)]!==`${e}_${t}`);if(!o.length)return;let s=MD/2,c=o.map(([,,e])=>[e%2*s,(e>>1)*s,s,s]),l=([e,t],n)=>C.push({name:`${e}_${t}_`,r:e,c:t,images:[n]}),u=await i.make(e,{parts:c,size:MD});if(u)return u.forEach((e,t)=>l(o[t],e));let f=await fetch(e,{signal:r});if(!f.ok)return;let p=await createImageBitmap(await f.blob(),PD);for(let[e,t]of c.entries()){let n=await createImageBitmap(p,...t,{...PD,resizeWidth:MD,resizeHeight:MD,resizeQuality:`medium`}).catch(()=>null);if(n?.width!==MD){n?.close();let e=document.createElement(`canvas`);e.width=e.height=MD,e.getContext(`2d`).drawImage(p,...t,0,0,MD,MD),n=await createImageBitmap(e,PD)}l(o[e],n)}p.close()}return{uniforms:y,release(){E=D=1e9,x.fill(``);for(let e of C.splice(0))e.images.forEach(e=>e.close());h.image.data.fill(0),h.needsUpdate=!0,m.dispose()},pending:()=>S.size+C.length,async fill(e,n){let a=async t=>{do this.update(e,t,!0,n),await new Promise(e=>setTimeout(e,4));while(!r.aborted&&this.pending()&&E<1e9)};b=!0,await a(!0),n&&E<1e9&&(await Promise.all(jD.map(A)).catch(()=>{}),await a(!1)),b=!1,i.rest(),r.aborted||E>1e8||(t.state.activeTexture(g.TEXTURE0),t.state.bindTexture(g.TEXTURE_2D,t.properties.get(m).__webglTexture),g.generateMipmap(g.TEXTURE_2D),x.forEach((e,t)=>{e&&(h.image.data[t]=255)}),h.needsUpdate=!0)},update(e,t=!0,r=!0,i=1e9){v.x=e.x,v.y=e.z;let o=Math.round((e.x-n.x0)/c),s=Math.round((e.z-n.z0)/c);(s!==E||o!==D)&&(E=s,D=o,x.forEach((e,t)=>{if(!e)return;let[n,r]=e.split(`_`).map(Number);O(n,r)||(x[t]=``,h.image.data[t]=0,h.needsUpdate=!0)}));let l=r&&C.shift();if(l){let{name:e,r:t,c:n,images:r}=l,i=T(t)*a+T(n);O(t,n)?(_(r,T(n)*MD,T(t)*MD),x[i]=e,b||(h.image.data[i]=255,h.needsUpdate=!0)):r.forEach(e=>e.close())}if(!t||S.size>=ND)return;let u=null,f=1e9;for(let t=E-a/2;t<E+a/2;t++)for(let r=D-a/2;r<D+a/2;r++){let o=`${t}_${r}`;if(!d(o)||x[T(t)*a+T(r)]===o||S.has(o)||w.has(o)||C.some(e=>e.name===o))continue;let s=Math.hypot((r+.5)*c+n.x0-e.x,(t+.5)*c+n.z0-e.z);s<f&&s<i&&(f=s,u=[o,t,r])}u&&k(...u)}}}function zD(e,t,n,r){let i=new Se,a={};i.name=`parked`;for(let o of n){let n=o.prop?`prop`:`jet`,s=a[n]??=BD(t[n]),c=new l(o.color),u=s.geometry.attributes.color.array.slice();s.worn??=r.map(e=>{let t=[];for(let n=0;n<u.length;n+=3)Math.abs(u[n]-e.r)+Math.abs(u[n+1]-e.g)+Math.abs(u[n+2]-e.b)<.004&&t.push(n);return t}),s.worn.forEach((e,t)=>{let n=t===1?.45:1,r=c.r*n,i=c.g*n,a=c.b*n;for(let t of e)u[t]=r,u[t+1]=i,u[t+2]=a});let d=e(new Y).setIndex(s.geometry.index);for(let e of[`position`,`normal`,`surf`])d.setAttribute(e,s.geometry.attributes[e]);d.setAttribute(`color`,new Ve(u,3));let f=new tt(d,s.material),p=Math.sin(o.angle),m=Math.cos(o.angle),h=-5*o.scale-s.nose;f.rotation.y=-o.angle,f.position.set(o.x-p*h,o.y+s.drop,o.z+m*h),f.castShadow=!0,f.matrixAutoUpdate=!1,f.updateMatrix(),i.add(f)}return i}function BD(e){e.updateMatrixWorld(!0);let t=[],n=e.matrixWorld.clone().invert(),r;e.traverse(e=>{e.isMesh&&e.geometry.attributes.surf&&(t.push(e.geometry.clone().applyMatrix4(n.clone().multiply(e.matrixWorld))),r=e.material)});let i=Sn(t);return i.computeBoundingBox(),{geometry:i,material:r,nose:i.boundingBox.min.z,drop:-i.boundingBox.min.y}}var VD=96,HD=`attribute vec4 at; attribute float dry; uniform float clock, level; uniform vec2 size; uniform vec4 strip, rect; uniform sampler2D groundMap;
  varying vec3 vCol;
  void main(){
    float cs = dot(cameraPosition.xz - strip.xy, strip.zw), s = at.x + ${VD}. * floor((cs - at.x) / ${VD}. + .5);
    vec2 root = strip.xy + strip.zw * s + vec2(-strip.w, strip.z) * at.y;
    float far = distance(vec3(root.x, level, root.y), cameraPosition), up = position.y * 2.;
    float grow = (1. - smoothstep(30., 47., far)) * step(-50., s) * step(s, size.x + 50.) * at.z, c = cos(at.w), n = sin(at.w);
    vec3 photo = textureLod(groundMap, (root - rect.xy) / rect.zw, 2.).rgb;
    float bright = dot(photo, vec3(.33)); grow *= 1. - smoothstep(.24, .34, bright);   // none on concrete
    float wind = sin(clock * 2.1 + root.x * .19 + root.y * .13) * .5 + sin(clock * 3.7 + root.y * .41) * .25;
    vec3 p = position; p.xz += side * (1. + far / 16.); p *= vec3(1., grow, 1.); p.x += wind * up * up * .06;
    vec4 mv = viewMatrix * vec4(root.x + c * p.x - n * p.z, level + p.y, root.y + n * p.x + c * p.z, 1.);
    vCol = mix(vec3(.13, .19, .045), vec3(.4, .34, .17), dry) * mix(.45, 1.25, up) * (1. + .18 * wind * up);
    if (grow < .05) mv.z = 1e4;
    gl_Position = projectionMatrix * mv;
  }`.replace(`attribute float dry;`,`attribute float dry; attribute vec2 side;`),UD=`varying vec3 vCol;
  void main(){
    gl_FragColor = vec4(vCol * vec3(1.35, 1.25, 1.05), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function WD(e,t,n,r){let i=e=>{let t=Math.sin(e*12.9898+4.7)*43758.5453;return t-Math.floor(t)},a=[],o=[],s=[],c=(e,t,n,r,i)=>{a.push(e,t,n),o.push(-Math.sin(r)*i,Math.cos(r)*i)};for(let e=0;e<11;e++){let t=e*2.4,n=.5*i(e+.5)**.5,r=.06+.2*i(e+9),o=.2+.26*i(e+17),l=Math.cos(t)*n,u=Math.sin(t)*n,d=a.length/3,f=Math.cos(t*1.7)*r,p=Math.sin(t*1.7)*r;c(l,0,u,t,-.009),c(l,0,u,t,.009),c(l+f*.35,o*.6,u+p*.35,t,-.007),c(l+f*.35,o*.6,u+p*.35,t,.007),c(l+f,o,u+p,t,0),s.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}let l=[],u=[];for(let e=0;e<6500;e++){let n=VD*i(e+6e3),r=t.width/2+5.6+24*i(e+3e3)**1.4,a=(i(e+.3)>.5?1:-1)*r,o=Math.sin(n*Math.PI/12+a*.31)*Math.cos(a*.23+n*Math.PI/24);l.push(n,a,.55+.5*i(e+2e3)+.25*o,i(e+1e3)*6.28),u.push(Math.min(1,Math.max(0,.5-.35*o+.7*(i(e+4e3)-.5))))}let d=e(new lt),f=n.airport.ground;d.setAttribute(`position`,new W(a,3)),d.setAttribute(`side`,new W(o,2)),d.setIndex(s),d.setAttribute(`at`,new xt(new Float32Array(l),4)),d.setAttribute(`dry`,new xt(new Float32Array(u),1));let p=new tt(d,e(new xe({vertexShader:HD,fragmentShader:UD,side:2,uniforms:{clock:r,groundMap:{value:n.groundMap},level:{value:n.airport.runway.elevation},size:{value:new wt(t.length,t.width)},strip:{value:new je(...t.a,...t.d)},rect:{value:new je(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0)}}})));return p.frustumCulled=!1,p.name=`grass`,p}var GD={size:[1024,1280],cells:{frond:[0,0,512,128],frondB:[512,0,512,128],broadleaf:[0,128,256,256],seagrape:[256,128,256,256],flamboyant:[512,128,256,256],scrub:[768,128,256,256],mangrove:[0,384,256,256],umbrella:[256,384,256,256],bougain:[512,384,256,256],mango:[768,384,256,256]},from:640,side:128,above:20,boards:{palm:[0,2,10.695,.6734],seagrape:[2,2,6.604,.3206],broadleaf:[4,4,11.9398,.5119],flamboyant:[8,1,15.376,.3902],scrub:[9,2,3.968,.2268],mangrove:[11,2,7.44,.4032],royal:[13,1,10.974,.7654],umbrella:[14,2,18.352,.3269],bougain:[16,1,3.807,.3152],rock:[17,1,2.281,.2192],mango:[18,2,10.646,.4631]}},KD=[`palm`,`seagrape`,`broadleaf`,`flamboyant`,`scrub`,`mangrove`,`royal`,`umbrella`,`bougain`,`rock`,`mango`],qD=[[0,0,7.2,.3],[2.8,1.7,.74,.15],[4.8,3.7,3.14,.24],[6.2,2.4,4.1,.27],[1.6,1,.1,.06],[3,1.9,1.5,.13],[0,0,8,.3],[7.4,2.6,3.9,.34],[1.7,1.3,.16,.06],[1,.6,.1,0],[4.2,3.3,2,.3]],[JD,YD]=GD.size,XD=e=>{let[t,n,r,i]=GD.cells[e];return new je(t/JD,n/YD,r/JD,i/YD)},ZD=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff;function QD(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=ln(Sn(t));for(let n of[...e,...t])n.dispose();return n}function $D(e,t,n,r,i,a,o,s,c=new Float32Array(e.length)){let l=new Y,u=e.length/3;l.setAttribute(`position`,new W(e,3)),l.setAttribute(`normal`,new W(t,3)),l.setAttribute(`uv`,new W(n,2));let d=e=>Float32Array.from({length:u},(t,n)=>typeof e==`function`?e(n):e);return l.setAttribute(`part`,new W(d(i),1)),l.setAttribute(`along`,new W(d(a),1)),l.setAttribute(`tip`,new W(d(o),1)),l.setAttribute(`shade`,new W(d(s),1)),l.setAttribute(`mid`,new W(c,3)),r&&l.setIndex(r),l}function eO(e,t,n,r,i,a=.5){let o=[],s=[],c=[],l=[],u=[];for(let u=0;u<e;u++){let d=u/(e-1),f=(n+(r-n)*d)*(1+a*Math.max(0,1-d*6)**2);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2;o.push(Math.cos(n)*f,0,Math.sin(n)*f),s.push(Math.cos(n),0,Math.sin(n)),c.push(e/t,d*i/1.6),l.push(d)}}for(let n=0;n<e-1;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+1,a=r+t+1,o=a+1;u.push(r,a,i,i,a,o)}return $D(o,s,c,u,0,e=>l[e],0,e=>.45+.55*l[e])}function tO(e,t,n,r,i,a,o,s=1){let{x:c,y:l,z:u,w:d}=XD(o),f=[],p=[],m=[],h=Math.cos(e),g=Math.sin(e);for(let e=0;e<=a;e++){let o=e/a,s=t*o,m=-.12+.42*Math.min(1,o*5)+n*Math.sin(o*Math.PI*.85)-r*o*o;for(let e of[-1,0,1]){let t=e*i/2*(.18+.82*Math.sin(Math.PI*o)**.65)*(1.12-.32*o),n=Math.abs(t)*(.23+.55*o);f.push(h*s-g*t,m-n,g*s+h*t),p.push(c+u*o,l+d*(e*.5+.5))}}for(let e=0;e<a;e++)for(let t=0;t<2;t++){let n=e*3+t,r=n+1,i=n+3,a=i+1;m.push(n,i,r,r,i,a)}let _=$D(f,f.map(()=>0),p,m,s,1,e=>Math.floor(e/3)/a,e=>.55+.45*Math.floor(e/3)/a);_.computeVertexNormals();let v=_.attributes.normal;for(let e=0;e<v.count;e++){let t=v.getY(e)<0?-.55:.55,n=v.getX(e)*t,r=v.getY(e)*t,i=v.getZ(e)*t,a=Math.hypot(n,r+.65,i);v.setXYZ(e,n/a,(r+.65)/a,i/a)}return _}function nO(e,t){let n=[],r=[],i=[],a=[];for(let[a,o]of e)for(let e=0;e<t;e++){let s=e/t*Math.PI*2;n.push(Math.cos(s)*o,a,Math.sin(s)*o),r.push(Math.cos(s),0,Math.sin(s)),i.push(0,0)}for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let r=n*t+e,i=n*t+(e+1)%t;a.push(r,r+t,i,i,r+t,i+t)}return $D(n,r,i,a,2,1,0,.6)}function rO(e){let t=ZD(11),n=[],r=e?13:17,i=e?3:5;n.push(e?eO(3,4,.235,.128,7.2):eO(7,6,.235,.128,7.2));for(let e=0;e<r;e++){let a=(e+.5)/r,o=()=>t()-.5;n.push(tO(e*2.4+.5*o(),(2.7+2.7*a**.7)*(1+.18*o()),3-2.2*a+.6*o(),.5+2.9*a+.6*o(),1.85*(1+.25*o()),i,e%2?`frondB`:`frond`))}if(n.push(tO(r*2.4+.7,3.4,.35,4.4,1.15,i,`frondB`,1.4)),n.push(e?nO([[-.75,.15],[.3,.2]],4):nO([[-.85,.14],[-.25,.31],[.4,.07]],6)),!e){let e=new E(.18,0);for(let r=0;r<5;r++){let i=r*1.35+t()*.4,a=e.clone().translate(Math.cos(i)*.34,-.28-.16*t(),Math.sin(i)*.34),o=a.attributes.position.count;n.push($D([...a.attributes.position.array],[...a.attributes.normal.array],new Float32Array(o*2),null,2,1,0,.6)),a.dispose()}e.dispose()}return QD(n)}var iO=[[0,.62,0],[.6,.06,.08],[.1,.2,.62],[-.58,.16,.2],[-.26,-.02,-.6],[.38,.28,-.46]];function aO(e){let t=ZD(3),n=[e?eO(4,5,1,.6,4,.7):eO(7,8,1,.6,4,.7)];if(!e)for(let e=0;e<3;e++){let t=eO(3,4,.5,.14,2,0),{position:r,part:i}=t.attributes;for(let t=0;t<r.count;t++)i.setX(t,-1),r.setY(t,e*2.094);n.push(t)}let r=[],i=[],a=[],o=[],s=[],c=[],l=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},u=(e,n,u,d,f)=>{let p=r.length/3,m=l([-n[2]||.001,0,n[0]]),h=[n[1]*m[2]-n[2]*m[1],n[2]*m[0]-n[0]*m[2],n[0]*m[1]-n[1]*m[0]],g=t()*6.28,_=m.map((e,t)=>e*Math.cos(g)+h[t]*Math.sin(g)),v=h.map((e,t)=>e*Math.cos(g)-m[t]*Math.sin(g));for(let[t,c]of[[0,0],[1,0],[0,1],[1,1]]){let p=e.map((e,r)=>e+(_[r]*(t-.5)+v[r]*(c-.5)+n[r]*(t===c?-.05:.05))*u);r.push(...p),i.push(...l(p.map((e,t)=>e-d[t]*.6))),a.push(t,1-c),s.push(...e),o.push(f*(.42+.58*Math.min(1,Math.max(0,(p[1]+.7)/1.5)))*(.72+.28*Math.min(1,Math.hypot(...p)/.9)))}c.push(p,p+1,p+2,p+1,p+3,p+2)},d=e?24:40;for(let n=0;n<d;n++){let r=.97-1.45*(n+.5)/d,i=n*2.39996+.6*t(),a=Math.sqrt(1-r*r),o=[a*Math.cos(i),r,a*Math.sin(i)],s=0,c=iO[0];for(let e of iO){let t=(o[0]*e[0]+o[1]*e[1]+o[2]*e[2])/Math.hypot(...e);t>s&&(s=t,c=e)}let f=.4+.36*s**5+.16*t();u(o.map(e=>e*f),l([o[0]+1.2*(t()-.5),o[1]+.35+1.2*(t()-.5),o[2]+1.2*(t()-.5)]),(e?.87:.7)*(.82+.36*t()),c,1)}for(let[t,n]of[[[0,.3,0],[.2,1,.1]],[[.08,-.04,0],[1,.15,.3]],[[-.1,-.02,.06],[-.4,.1,1]],[[0,-.1,-.1],[-.5,-.2,-.85]]].slice(0,e?2:4))u(t,l(n),e?1.05:.9,[0,0,0],.72);return n.push($D(r,i,a,c,1,1,1,e=>o[e],s)),QD(n)}function oO(){return QD([[0,0,0,.62,.1],[.62,-.1,.3,.4,2],[-.4,-.12,.52,.34,4]].map(([e,t,n,r,i])=>{let a=ln(new le(r,2).deleteAttribute(`normal`).deleteAttribute(`uv`)),o=a.attributes.position;for(let a=0;a<o.count;a++){let s=new Z().fromBufferAttribute(o,a).divideScalar(r),c=1+.2*Math.sin(s.x*2.9+i)*Math.cos(s.z*3.3-i)+.1*Math.sin(s.y*6.1+s.x*4.7+i);s.multiplyScalar(r*Math.min(c,1.06)),o.setXYZ(a,s.x*1.15+e,s.y*.82+t+.12,s.z+n)}a.computeVertexNormals();let s=o.count,c=$D([...o.array],[...a.attributes.normal.array],Array.from({length:s*2},(e,t)=>o.array[(t>>1)*3+t%2*(1+(t>>1)%2)]*.7),[...a.index.array],-1,0,0,e=>.45+.55*Math.min(1,Math.max(0,o.getY(e)*2.2)));return a.dispose(),c}))}function sO(){let e=[],t=[];for(let n of[0,.36,1])for(let r of[-.5,.5])e.push(r,n,0),t.push(r+.5,1-n);return $D(e,e.map((e,t)=>+(t%3==2)),t,[0,1,2,1,3,2,2,3,4,3,5,4],3,1,0,1)}var cO={grid:8,cell:128,gutter:2,cells:{W1:[0,3.2,3.2],W2:[1,3.2,3.2],W3:[2,3.2,3.2],W4:[3,3.2,3.2],SHOP:[4,3.2,3.2],BLANK:[5,3.2,3.2],CRE1:[6,3.2,3.2],CRE2:[7,3.2,3.2],CRE3:[8,3.2,3.2],ARCADE:[9,3.2,3.2],LOGGIA:[10,3.2,3.2],STAIR:[11,3.2,3.2],RAIL:[12,3.2,1.1],TRIM:[13,1.6,1.6],GINGER:[14,1.6,.6],TILE:[15,2.4,2.4],TIN:[16,2.4,2.4],FLAT:[17,4,4],PLINTH:[18,3.2,1.6],DECK:[19,2.4,2.4],HANGAR:[20,3.2,3.2],GLASSWALL:[21,3.2,3.2],SEAM:[22,2.4,2.4],AWNING:[23,1.2,1.2]}},lO={sxm:{lanes:[[[-410.4,17.7],[-410.5,26.6],[-412.3,37.2],[-416.4,46.8]],[[-279,26.3],[-274.1,14.4],[-272.7,-3.1]],[[-272.7,-3.1],[-268.5,9.2],[-265.3,15],[-259.1,23]],[[-105.8,-0],[-102,-8.9],[-99.9,-26.5]],[[-99.9,-26.5],[-92.3,-9.9],[-86,-2.6]],[[-1112,118],[-1037.5,139.6]],[[-482,-155.2],[-469.2,-153.9],[-456.7,-150.1],[-447,-142.2],[-438.5,-133],[-431.8,-119.4]],[[-422.3,-60.1],[-417.2,-50.4],[-411.5,-44.8],[-404,-40.9],[-392.4,-39],[-123,-80.3],[-90.2,-85],[-63,-87.6]],[[-232.9,-63.7],[-226.5,-66.2],[-220.8,-70.2],[-217.1,-75],[-214.5,-80.9],[-213.3,-90.8],[-219.9,-134.3],[-222,-141],[-230,-146.4],[-238,-148.6],[-248.3,-147.5],[-410.6,-123.1],[-424,-122],[-430.3,-125.2],[-438.5,-133]],[[-420.1,-176.2],[-427.8,-168.4],[-432.1,-160.2],[-434.4,-150],[-435,-139.9],[-414.7,-9.1]],[[-410.6,-123.1],[-416.5,-120.6],[-421.1,-116.4],[-424.7,-111.4],[-428.5,-99.5]],[[-213.3,-90.8],[-210.1,-84.3],[-205.2,-78.3],[-199.3,-73.8],[-191.6,-71],[-187.1,-70.3],[-182.2,-71]],[[-392.4,-39],[-399.5,-36.4],[-407.9,-29.2],[-412.7,-20.4],[-414.7,-9.1]],[[163.9,-97.8],[172.2,-41.6]],[[-800.8,66.3],[-804.8,57.3],[-814.4,47.6],[-824.1,43.1],[-834,41.4],[-840.1,41.5],[-1026.7,69.2],[-1047.2,74.9],[-1068.3,85.8],[-1105.3,113.4],[-1118.6,121.7],[-1125.8,129.4],[-1130.4,139.8],[-1131.5,144.6],[-1131.1,153.2]],[[-279.4,-41.4],[-283.4,-47.8],[-288.4,-51.8],[-296.8,-54]],[[-106.3,-65.7],[-109.6,-73.7],[-114.3,-77.5],[-123,-80.3]],[[-106.3,-65.7],[-105.1,-71],[-102.2,-76.4],[-98.2,-80.6],[-90.2,-85]],[[-279.4,-41.4],[-274.1,-52.5],[-271.7,-55.2],[-266.9,-58]],[[-99.9,-26.5],[-106.3,-65.7]],[[-272.7,-3.1],[-279.4,-41.4]],[[-414.7,-9.1],[-410.4,17.7]],[[-410.4,17.7],[-406.5,30.2],[-400.2,39.6],[-396.5,43.8]],[[1030.5,-169.3],[1091.3,-216.3],[1104,-215.1],[1113.5,-210.7],[1120.8,-205.2],[1129.2,-194.1],[1132.3,-184.5]],[[1069.4,-125],[1119.2,-63.9]],[[993.7,-113.2],[1003.2,-48.1]],[[-435.3,-168],[-343.4,-219]],[[-804.2,104.5],[-802.4,101],[-799.6,88.5],[-798.8,78.9],[-800.8,66.3]],[[-798.8,78.9],[-794,91.1],[-787.5,100.7],[-786.1,102.1]],[[-800.8,66.3],[-803.1,49.1],[-802.8,38.8],[-800.5,29.1],[-797.1,22],[-792.8,15.3],[-787.5,9.8]],[[-840.1,41.5],[-829.1,37.8],[-814.6,30.1],[-799.2,19.4],[-787.5,9.8]],[[-787.5,9.8],[-672.7,-85.5],[-626,-122.8],[-615.7,-129.7],[-595.4,-138.6],[-464.7,-157.4],[-450.5,-160.2],[-435.3,-168]],[[1133.9,-134.4],[1156.3,-112],[1165.9,-100.3],[1173.8,-87.7],[1177.6,-84.7],[1182.7,-83.8],[1249.1,-93.8],[1257.7,-94.2],[1262.2,-91.5],[1264.1,-88.2],[1267.9,-66.7]],[[1239.4,-62.5],[1236.4,-83.5],[1233.8,-87.5],[1227.9,-90.6]],[[1211.1,-58.3],[1207.8,-79.8],[1204.9,-84.2],[1199.4,-86.3]]],stands:{A1:[[-549.3,-145.3],[-566.1,-274.4]],A2:[[-476.6,-155.9],[-493.7,-285.7]],A3:[[-435,-139.9],[-437.5,-158.7],[-435.5,-171.9],[-413.6,-200.2],[-407.9,-213.3],[-405.4,-225.3],[-408.8,-240.7],[-415.1,-250.1],[-422.1,-297]],A4:[[-343.4,-219],[-333.3,-227],[-329.8,-237.4],[-329.8,-247],[-334.4,-257.2],[-340.4,-264.3],[-343.8,-266.8],[-350,-309.1]],B2:[[-637.4,-113.7],[-706.7,-203]],B3:[[-672.7,-85.5],[-739.6,-167.2]],B1:[[-615.7,-129.7],[-634.6,-235]],B5:[[-509.3,-151.2],[-500,-114.1],[-490.6,-52.2]],B4:[[-537.4,-44.7],[-553.2,-144.8]],C7:[[-357.7,-77.7],[-365.4,-129.9]],C8:[[-325.2,-82.6],[-333,-134.9]],C9:[[-292.1,-87.8],[-300.6,-140]],C10:[[-260.6,-92.3],[-268.2,-144.9]],C3:[[-270.2,-165.4],[-272.3,-178.4],[-270.8,-183],[-272.2,-185.6],[-276,-187.1],[-278.4,-186.4],[-280.7,-182.3],[-274.8,-144]],C5:[[-343.6,-180.6],[-336.8,-134.2]],C6:[[-370.1,-164.6],[-364.9,-130]],C4:[[-303.1,-160.6],[-305.4,-173.5],[-305.2,-179.2],[-307.8,-181.4],[-310.2,-181.5],[-312.2,-180.7],[-314.3,-177.5],[-306.7,-139]],C2:[[-238.1,-169.8],[-240.7,-189.2],[-243.2,-191.1],[-245.6,-191.2],[-247.8,-190.5],[-249.1,-188.8],[-242.9,-148.1]],C1:[[-222.1,-152.8],[-209.6,-170.3],[-210.1,-173.1],[-215.3,-175.2],[-235.9,-148]],C11:[[-168.7,-114.5],[-171,-123],[-173.4,-124.3],[-178.2,-122.1],[-178.6,-118.4],[-171.8,-72.6]],C12:[[-138.2,-118.7],[-138.5,-120.8],[-136.9,-124.9],[-137.3,-127.2],[-139.1,-128.3],[-140.8,-129.2],[-144.6,-128.4],[-146.9,-126.2],[-147.1,-124.1],[-139.7,-77.7]]},bridges:[[[-369.9,-318.3],[-367.2,-301],[-346.1,-283]],[[-444.4,-307.1],[-441.8,-287.7],[-418,-269.5]],[[-519.8,-295.7],[-516.8,-275.9],[-490.1,-258.5]],[[-586.2,-285.6],[-582.8,-263.9],[-562.8,-249]]],aprons:[[[981.8,-42.1],[986.7,-10.3],[1149.4,-35],[1144.6,-66.2]],[[-193.1,-99],[-197.8,-133.5],[-41.9,-157],[-7,-152.7],[-5.4,-126.4]],[[-381.5,-106.2],[-375.9,-72],[-231.9,-93.6],[-237.6,-129]],[[-61.8,-78.9],[-64.6,-98.5],[9.6,-108.8],[12.4,-89.2]],[[-615.3,-63],[-603.9,-84.6],[-578.1,-94.2],[-504.2,-105.9],[-486,-104],[-473.8,-85.7],[-462.7,-13.1],[-553.9,1.7],[-558.8,-6.4],[-571.8,-64],[-615.5,-57.6]],[[-327.3,-194.8],[-385.5,-160.8],[-383.5,-147.7],[-238.4,-169.8],[-219.7,-165],[-212,-159.1],[-203.2,-147.7],[-200.9,-141],[-196.9,-144.3],[-194.9,-150],[-199.8,-176],[-203.5,-180.1],[-237,-204.2],[-243.2,-205],[-316.5,-193.4],[-321.9,-193.1]],[[-1051.6,19.7],[-990.8,-27.6],[-964.9,6.1],[-902.7,-32.1],[-897,-23.2],[-839.6,-68.9],[-835.4,-66.9],[-828.3,-17],[-860.6,10.1],[-868.3,8.1],[-1048.9,34.7]],[[66,-119.4],[94.6,-124.2],[92.2,-138.4],[109.9,-140.5],[110.8,-134.1],[149.8,-131.9],[149.9,-141.5],[240.4,-131.6],[242.5,-109.6],[71.5,-83.9]],[[1196.2,-73.7],[1201.7,-40.2],[1207.1,-38.3],[1213.7,-37.7],[1237.7,-40.7],[1284.5,-48.4],[1284.8,-55],[1278.9,-86.5]],[[-747,-177.6],[-736.1,-102.8],[-713.8,-105.4],[-636.6,-166],[-623.2,-173.9],[-603.6,-179.8],[-592.1,-181.6],[-604,-270.9],[-629.7,-267.1]],[[-604,-270.9],[-354.7,-308.3],[-345.6,-239],[-373.9,-234.7],[-424.7,-206.8],[-592.1,-181.6]]],runway:[[-1133,178.7],[1141.6,-160.9]]},sfg:{lanes:[[[6361.2,-6605.8],[6365.8,-6610.7],[6372,-6620.5]],[[6508.6,-6560.3],[6506.5,-6567.7],[6506.7,-6579.3]],[[6506.7,-6579.3],[6504.1,-6574],[6500,-6569.2],[6495.1,-6564.9]],[[6372,-6620.5],[6371.4,-6609.2],[6372.6,-6602.3]],[[6511.5,-6595.2],[6506.7,-6579.3]],[[6372,-6620.5],[6384.7,-6660.6],[6387,-6676.4],[6391.9,-6694.7]],[[6387,-6676.4],[6387.6,-6673.9],[6391.9,-6671.4],[6505.6,-6636.4],[6512.7,-6633.1],[6518.4,-6626.1],[6519,-6620.8],[6511.5,-6595.2]],[[6483.4,-6643.2],[6490.2,-6644],[6494.4,-6648.8],[6504.9,-6684],[6505.1,-6688.4],[6500.7,-6693.8],[6479,-6700.9],[6472.3,-6700.5],[6468,-6696.3],[6457.6,-6663.4],[6457.6,-6659],[6459.4,-6654.7],[6464.5,-6649]],[[6457.6,-6663.4],[6452.8,-6658.2],[6448,-6656.3],[6442.8,-6655.7]],[[6494.4,-6648.8],[6494.6,-6644.4],[6499.3,-6638.3]],[[6461.9,-6677.2],[6468.2,-6680.9],[6493.2,-6674.7],[6497.4,-6671.9],[6499.5,-6665.5]],[[6412.7,-6665],[6420.3,-6667.1],[6425.4,-6672.3],[6431.8,-6692.5]],[[6426.7,-6675.5],[6426.6,-6667.7],[6429.2,-6662.9],[6433.3,-6658.6]],[[6519,-6620.8],[6525.3,-6643.7],[6528.6,-6645.5],[6536.3,-6644.4],[6539.8,-6645.8],[6543,-6652.9],[6542,-6655.6],[6537.9,-6659.1],[6511.2,-6667.5],[6506.1,-6667.9],[6499.5,-6665.5]],[[6543,-6652.9],[6544.5,-6656.3],[6551.1,-6659.1],[6555.7,-6658.8],[6573.9,-6653.8],[6578.3,-6650.1],[6579.9,-6646.3],[6578.9,-6638.9],[6577.2,-6636.7],[6573.3,-6634.5],[6568.3,-6634.2],[6533.9,-6644.7]],[[6578.9,-6638.9],[6578.5,-6634.8],[6581.4,-6630.3],[6618,-6620.1]],[[6580,-6642.9],[6582.5,-6644.9],[6586.3,-6644.9],[6603.8,-6639.7],[6607.1,-6636.5],[6608,-6633.2]],[[6580,-6642.9],[6587.4,-6670.2],[6589,-6672.7],[6595.8,-6672.5],[6612.6,-6667.7],[6615,-6664],[6614.9,-6660.5],[6606.6,-6628],[6605.1,-6625.7],[6600.7,-6624.8]],[[6614.9,-6660.5],[6615.6,-6663.1],[6618.1,-6665.4],[6622.2,-6665.4],[6628.4,-6663.6]],[[6611.3,-6668.4],[6622.2,-6665.4]],[[6606.6,-6628],[6606.8,-6625.1],[6609.9,-6622.4]],[[6608,-6633.2],[6609.3,-6635.4],[6612.3,-6637],[6621.6,-6634.9]],[[6583.8,-6656.8],[6585.2,-6658.4],[6588.8,-6659.2],[6607.6,-6654.5],[6610.6,-6652.3],[6612,-6649]],[[6612,-6649],[6615.1,-6651.2],[6617.6,-6651.3],[6625,-6649.1]],[[6543.5,-6655],[6549,-6673.3],[6548.3,-6677.1],[6545.9,-6679.7],[6542.5,-6681.6],[6514.8,-6689.4],[6509.4,-6688.1],[6504.9,-6684]],[[6549,-6673.3],[6552,-6677.5],[6558.3,-6679.9],[6570.3,-6677.2],[6574.6,-6677.6],[6578.8,-6680.4],[6581.9,-6687.7],[6585.8,-6690.1],[6626.6,-6698.3],[6631,-6700.8],[6632.7,-6703],[6642.2,-6737.5],[6641,-6743.7],[6636.6,-6747.4],[6609.2,-6755.7],[6602.9,-6755.3],[6599.5,-6753.1],[6598.5,-6751.2],[6580.8,-6685.7]],[[6593.2,-6731.6],[6595.2,-6734.4],[6600,-6736.6],[6616.7,-6738.2]],[[6589,-6716.2],[6590.7,-6718.8],[6596.2,-6721.7],[6636.3,-6729.1],[6640.9,-6732.7]],[[6584.8,-6700.3],[6589.2,-6705.3],[6630.4,-6713.1],[6634.4,-6715.2],[6637,-6718.4]],[[6632.7,-6703],[6627.8,-6685.4],[6623.4,-6682.8],[6611.9,-6680.6]],[[6561.8,-6703.9],[6578.2,-6698.7],[6581.2,-6694.5],[6581.8,-6689.4]],[[6565.8,-6718.5],[6582.3,-6712.8],[6585.1,-6708.6],[6585.8,-6704.1]],[[6570,-6733.1],[6585.6,-6727.8],[6588.8,-6724.1],[6589.8,-6719.1]],[[6574,-6747.4],[6590.4,-6741.8],[6592.6,-6738.9],[6593.6,-6733.2]],[[6577.9,-6762.1],[6594.1,-6756.6],[6597.2,-6752],[6597.7,-6748.3]],[[6570.3,-6677.2],[6579.6,-6674.6],[6583.1,-6672.1],[6585.1,-6668.5],[6585.7,-6663.8]],[[6384.7,-6660.6],[6386.9,-6664],[6391,-6666.7],[6404.3,-6671.1],[6412.2,-6675.5],[6415.7,-6679.1],[6425,-6707.5]],[[6417.5,-6683.1],[6416,-6677.9],[6416.3,-6670.7],[6418.7,-6666.4],[6423.8,-6661.5]]],stands:{},bridges:[],aprons:[[[6394.1,-6653.6],[6390,-6649.5],[6382.4,-6633],[6369.4,-6637.7],[6386.3,-6693],[6365.9,-6699.1],[6344,-6748.6],[6345,-6753.6],[6370.2,-6749.8],[6390.6,-6732.9],[6394.7,-6735.6],[6398.7,-6735.2],[6401.2,-6741.4],[6429.6,-6733.4],[6429.2,-6732.2],[6431.3,-6731.6],[6430.3,-6727.1],[6494.8,-6709.1],[6496.3,-6715],[6521.3,-6708.5],[6520,-6704.1],[6555,-6692.9],[6574,-6766.1],[6647.3,-6746.5],[6632.5,-6681.5],[6634,-6671.5],[6618.7,-6608.1],[6528.1,-6632.4],[6516.9,-6591.8],[6502.9,-6596.3],[6506.1,-6609],[6506,-6614],[6504.3,-6618.7],[6498.4,-6627],[6488.5,-6633.6],[6416.4,-6657.1],[6405.3,-6657.6],[6399.4,-6656.4]]],runway:[[5979.2,-6704.7],[7127.6,-6352.6]]}},uO=`#f6f7f6`,dO=`#a8b7c4`,fO=`#204657`,pO=`#273443`,mO=`#b9a163`,hO=`#17191b`,gO=`#e8b11f`,_O=`#d9581f`,vO=`#7c8890`,yO={u:21,h:15,clear:95},bO=(e,t,n)=>e.reduce((r,[i,a],o)=>{let[s,c]=e[(o+1)%e.length];return a>n!=c>n&&t<i+(n-a)/(c-a)*(s-i)?!r:r},!1),xO=e=>e.flatMap(({mast:e})=>e?[e]:[]),SO=(e,t,n)=>e.reduce((e,[r,i,a,o=1])=>(Array.isArray(o)?bO(o,t,n):Math.hypot(t-r,n-i)<o)?Math.max(e,a):e,0),CO={jet:()=>15,prop:e=>7.5-5*e},wO={jet:[[0,-14.35,.45],[-3.8,1.97,.6],[3.8,1.97,.6]],prop:[[0,-5.98,.36],[-1.86,-.21,.42],[1.86,-.21,.42]]},TO=[0,1,0],EO=[0,-1,0],DO=(e,t)=>Math.atan2(e[0]-t[0],t[1]-e[1]),OO=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function kO(e,t,n,r,i=1){let a=Math.cos(r)*i,o=Math.sin(r)*i;return(r,s,c)=>[e+a*r-o*c,t+s*i,n+o*r+a*c]}function AO(e,t){let n=new Map;function r(r,i,a=TO,o=`BLANK`,s=0){let c=i+o;if(!n.has(c)){let e=new l(i);n.set(c,{tint:e,accent:e,cells:t(o),seed:1})}let u=s?[[0,0],[s,0],[s,1],[0,1]]:[[.3,.3],[.7,.3],[.7,.7],[.3,.7]];if(r.length>4)for(let t=1;t<r.length-1;t++)e.poly([r[0],r[t],r[t+1]],u,[1,1,1],n.get(c),a);else e.poly(r,u,[1,1,1,1],n.get(c),a)}function i(e,t,n,i=`BLANK`){for(let a=0;a<e.length;a++){let o=(a+1)%e.length,s=e[a],c=e[o];r([s,c,t[o],t[a]],n,[c[2]-s[2],0,s[0]-c[0]],i,i===`GLASSWALL`?Math.max(1,Math.round(Math.hypot(c[2]-s[2],c[0]-s[0])/3)):0)}}function a(e,t,n,i=n){let a=[...e,...t],o=[0,1,2].map(e=>a.reduce((t,n)=>t+n[e],0)/a.length),s=(e,t)=>r(e,t,[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length-o[t]));for(let r=0;r<e.length;r++){let i=(r+1)%e.length;s([e[r],e[i],t[i],t[r]],n)}return i&&s(t,i),s}function o(e,t,n,a,o,s,c,l,u){let d=n=>[e(t-o/2,n,a-c/2),e(t+o/2,n,a-c/2),e(t+o/2,n,a+c/2),e(t-o/2,n,a+c/2)],f=d(n),p=d(n+s);i(f,p,l,u),r(p,l),r(f,l,EO)}function s(e,t,n,r,i){let o=Math.abs(n[1]-t[1])>Math.hypot(n[0]-t[0],n[2]-t[2]),s=Math.hypot(n[0]-t[0],n[2]-t[2])||1,c=o?[r,0,0]:[(n[2]-t[2])/s*r,0,-(n[0]-t[0])/s*r],l=o?[0,0,r]:[0,r,0],u=t=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,r])=>e(...t.map((e,t)=>e+n*c[t]+r*l[t])));a(u(t),u(n),i,null)}function c(e,t,n,r,i,o,s,c,l=r,u=c){let d=(r,i)=>Array.from({length:s},(a,o)=>e(t+r*Math.cos(2*Math.PI*o/s),i,n+r*Math.sin(2*Math.PI*o/s)));a(d(r,i),d(l,o),c,u)}function u(e,t,n,r,i=r*.7){let o=i=>Array.from({length:8},(a,o)=>e(t+i,r+r*Math.sin(o*Math.PI/4+Math.PI/8)/Math.cos(Math.PI/8),n+r*Math.cos(o*Math.PI/4+Math.PI/8)/Math.cos(Math.PI/8))),s=o(-i/2),c=o(i/2),l=a(s,c,hO,null);l(s,vO),l(c,vO)}return{face:r,sides:i,box:o,bar:s,drum:c,wheel:u,hull:a}}function jO(e,t,n,r,i,a,o,s,c,l){let{face:u,box:d,sides:f,bar:p,drum:m}=AO(e,t),h=n===`sxm`?8:4,g=(e,t)=>Array.from({length:h},(n,s)=>{let c=Math.PI*(2*s+1)/h,l=t/Math.cos(Math.PI/h);return r(a*l*Math.cos(c),i+e,o*l*Math.sin(c))}),_=g(.1,1.43),v=g(4.1,1.44);f(g(-2.1,.93),g(-.4,1.35),dO),f(g(-.4,1.43),_,uO),u(_,dO),f(g(.1,1.12),g(3.55,1.35),fO,`GLASSWALL`),f(g(3.55,1.44),v,uO),u(v,uO),u(g(3.55,1.44),dO,EO),d(r,0,i+4.1,0,4,1.2,3,dO);for(let e of[-2.9,0,2.9])d(r,e,i+4.1,0,.16,e?3.1:5.6,.16,pO);d(r,0,i+9.7,0,.48,.4,.48,`#fc4a28`);let y=s.filter(e=>e.len>2.4),b=c+3.4,x=i-3,S=e=>{let t=(e.b[0]-e.a[0])/e.len,n=(e.b[1]-e.a[1])/e.len;return(r,i,a)=>[e.a[0]+t*r+e.n[0]*a,i,e.a[1]+n*r+e.n[1]*a]},C=(e,t,n,r,i,a,o,s)=>u([e(t,r,a),e(n,r,a),e(n,i,a),e(t,i,a)],o,s);return y.forEach((e,t)=>{let n=S(e),r=[e.n[0],0,e.n[1]],a=e.len/2;if(t%2==0)for(let e=b;e<x-1.6;e+=3.4)C(n,a-.4,a+.4,e,e+1.9,.04,fO,r);let o=c+(i-c)*.52;C(n,0,e.len,o,o+.34,.22,uO,r),u([n(0,o+.34,0),n(e.len,o+.34,0),n(e.len,o+.34,.22),n(0,o+.34,.22)],uO)}),l.push(()=>{let e=g(.1,1.41),t=g(.1,1.135),n=g(3.55,1.365),a=(e,t,n)=>[e,t,n];e.forEach((r,i)=>{let o=e[(i+1)%h],s=Math.hypot(o[0]-r[0],o[2]-r[2]),c=Math.max(2,Math.round(s/1.6));for(let e=0;e<c;e++){let t=r[0]+(o[0]-r[0])*e/c,n=r[2]+(o[2]-r[2])*e/c;p(a,[t,r[1],n],[t,r[1]+1.05,n],.035,vO)}p(a,[r[0],r[1]+1.08,r[2]],[o[0],o[1]+1.08,o[2]],.05,uO);for(let e of[0,1/3,2/3]){let r=t[i].map((n,r)=>n+(t[(i+1)%h][r]-n)*e),o=n[i].map((t,r)=>t+(n[(i+1)%h][r]-t)*e);p(a,r,o,.07,uO)}});for(let[e,t,n]of[[1.4,.9,2.4],[-1.5,-.8,1.8],[-1.2,1,3.2]])d(r,e,i+5.3,t,.07,n,.07,vO);m(r,1.2,-.9,.55,i+5.3,i+5.85,10,uO,.25);let o=y[0],s=S(o);C(s,o.len/2-.65,o.len/2+.65,c,c+2.3,.05,pO,[o.n[0],0,o.n[1]]),C(s,o.len/2-1.1,o.len/2+1.1,c+2.55,c+2.75,.6,dO,[o.n[0],0,o.n[1]])}),i+10.1}function MO(e,t,n,r){let i=!1;for(let{a,b:o}of e){let e=o[0]-a[0],s=o[1]-a[1],c=Math.max(0,Math.min(1,((t-a[0])*e+(n-a[1])*s)/(e*e+s*s||1)));if(Math.hypot(t-a[0]-e*c,n-a[1]-s*c)<r)return!1;a[1]>n!=o[1]>n&&t<a[0]+(n-a[1])/s*e&&(i=!i)}return i}function NO(e,t,n,r,i,a,o){let{face:s,box:c,drum:l,bar:u}=AO(e,t),d=n===`sxm`;for(let{a:e,b:t,len:n,n:o}of r){if(n<9)continue;let r=kO(e[0],i,e[1],Math.atan2(t[1]-e[1],t[0]-e[0])),s=a-i,l=Math.max(1,Math.round(n/(d?10:5))),u=o[1]<0?3.8:1.35;c(r,n/2,s-.56,-u/2,n,.62,u+.18,d?uO:`#2d9595`),d&&c(r,n/2,6.16,-.4,n,.48,.96,dO);for(let e=0;e<l;e++)c(r,(e+.5)*n/l,-.42,-u*.74,.45,s,.45,d?uO:`#69bbc0`)}if(d)return p();function f(e,t,n,r,i){for(let a of[-1,1])s([e(-t,0,a*n),e(t,0,a*n),e(0,r,a*n)],uO,[0,0,a]),s([e(0,r,-n),e(0,r,n),e(a*t,0,n),e(a*t,0,-n)],i,TO,`SEAM`,n/1.2)}return f(kO(6459,a,-6739,.266+Math.PI/2),13.8,33,4.2,`#d35e62`),f(kO(6473,a,-6746,.266),7,11,5.5,`#ade1bd`),a+5.5;function p(){let e=r.reduce((e,t)=>t.len>e.len?t:e),t=Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0]),n=kO(e.a[0],a,e.a[1],t),d=n(0,0,1),f=(d[0]-e.a[0])*e.n[0]+(d[2]-e.a[1])*e.n[1]>0?-1:1,p=[];for(let t=0;t<4;t++)for(let i=0;i*13<e.len+40;i++){let e=i*13-14+t%2*5.5,a=f*(15+t*17),[o,,l]=n(e,0,a),u=(i*5+t*3)%7;if(MO(r,o,l,8)){if(t%2){c(n,e,0,a,8.4,.45,3,dO);let t=(t,r,i)=>[n(e-r,t,a-i),n(e+r,t,a-i),n(e+r,t,a+i),n(e-r,t,a+i)],r=t(.45,4,1.4),i=t(1.15,3.6,.12);for(let e=0;e<4;e++)s([r[e],r[(e+1)%4],i[(e+1)%4],i[e]],`#5f8797`,[(r[e][0]+r[(e+1)%4][0])/2-o,1.5,(r[e][2]+r[(e+1)%4][2])/2-l]);s(i,uO)}else if(u<5){let t=3+u%3,r=1.2+u%2*.7;c(n,e,.35,a,t,r,2.4,u%3?`#c3c9cd`:`#d9d6cc`);for(let r of[-t/2+.3,t/2-.3])c(n,e+r,0,a,.25,.35,2.4,pO);p.push([n,e,a,t,r])}}}return o.push(()=>{for(let[e,t,n,r,i]of p){for(let a=0;a<Math.floor(r/1.4);a++)l(e,t-r/2+.9+a*1.4,n,.52,i+.35,i+.47,8,pO,.52);u(e,[t+r/2,.7,n],[t+r/2+2.2,.7,n],.3,vO),c(e,t+r/2+2.2,0,n,.7,1,.7,vO)}for(let{a:e,b:t,len:n,n:a}of r)for(let r=6;n>30&&r<n-6;r+=14){let o=(i,o)=>[e[0]+(t[0]-e[0])*(r+i)/n+a[0]*.06,o,e[1]+(t[1]-e[1])*(r+i)/n+a[1]*.06];s([o(-1.2,i),o(1.2,i),o(1.2,i+2.6),o(-1.2,i+2.6)],pO,[a[0],0,a[1]]),s([o(-1.35,i+2.6),o(1.35,i+2.6),o(1.35,i+2.82),o(-1.35,i+2.82)],gO,[a[0],0,a[1]])}}),a+2.4}}function PO(e,t,n,r,i,{decal:a,fine:o,site:s,served:c}){let{face:l,box:u,bar:d,drum:f,wheel:p,hull:m}=AO(e,t),h=[],{bridges:g,lanes:_,stands:v,aprons:y}=lO[n];function b(e,t,n,i,o,s=.42){let c=a.n;for(let[c,l,u]of[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]){let[d,,f]=e(t+c*(i/2+(u?0:.45)),0,n+l*(o/2+(u?0:.45)));a.pos.push(d,r(d,f)+.12,f),a.col.push(.03,.03,.035,u?s:0),a.out.push(0,0),a.n++}for(let[e,t,n,r]of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])a.idx.push(c+e,c+t,c+n,c+e,c+n,c+r)}function x(e,t,n,r){for(let a=Math.floor((e-r)/16);a<=Math.floor((e+r)/16);a++)for(let e=Math.floor((t-r)/16);e<=Math.floor((t+r)/16);e++)i.set(a+`,`+e,Math.max(n,i.get(a+`,`+e)||0))}for(let e of[..._,...Object.values(v)])for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t],a=OO(n,i);if(a<.2)continue;let o=kO(n[0],0,n[1],DO(n,i)),s=(e,t)=>{let n=o(e,0,t);return n[1]=r(n[0],n[2])+.09,n};for(let e=0;e<a;e+=7){let t=Math.min(a,e+7);l([s(-.12,e),s(.12,e),s(.12,t),s(-.12,t)],mO)}}for(let[e,t,n]of g){let i=r(...t);for(let[r,a,s]of[[e,t,6.1],[t,n,5.25]]){let e=kO(r[0],i,r[1],DO(r,a)),t=OO(r,a);u(e,0,s,t/2,3.65,3.2,t+.33,uO),u(e,0,s+.7,t/2,3.71,1.55,t,fO);for(let n=2;n<t;n+=4)u(e,0,s,n,3.77,3.25,.17,dO);u(e,0,-1,t-2,1.05,s+1,1.8,dO),u(e,0,s+3.2,t/2,3.9,.18,t,dO);for(let n=0;n<t+4;n+=4){let[t,,r]=e(0,0,n);x(t,r,i+s+3.7,3)}o.push(()=>{for(let n of[-.75,.75])p(e,n,t-2,.62,.42);d(e,[-1.1,.62,t-2],[1.1,.62,t-2],.16,gO)})}let a=Object.values(v).find(e=>OO(e.at(-1),n)<31),s=kO(n[0],i,n[1],DO(a.at(-1),a.at(-2)));u(s,-.2,4.8,0,3.5,4.09,3.8,uO),u(s,1.62,4.8,0,.14,3.5,3,pO);for(let e of[-1.93,1.93])u(s,-.2,6.6,e,3,1,.05,fO);let c=kO(t[0],i,t[1],0);f(c,0,0,2.6,4.8,9.6,10,uO),f(c,0,0,2.85,9.6,9.95,10,dO),f(c,0,0,.75,-.6,4.8,8,dO,.75,null),o.push(()=>{let e=kO(t[0],i,t[1],DO(t,n)),r=OO(t,n)-2.6,a=7.4,o=(t,n,i)=>e(t,i,r-a+a*n);for(let e=0;e<20;e++){let t=5.25*(e+1)/20;m([o(2.1,e/20,t-.12),o(3.2,e/20,t-.12),o(3.2,(e+1)/20,t-.12),o(2.1,(e+1)/20,t-.12)],[o(2.1,e/20,t),o(3.2,e/20,t),o(3.2,(e+1)/20,t),o(2.1,(e+1)/20,t)],vO)}for(let t of[2.1,3.2]){d(e,[t,.95,r-a],[t,6.2,r],.04,gO);for(let n of[0,.5,1])d(e,[t,5.25*n-.2,r-a+a*n],[t,5.25*n+.95,r-a+a*n],.04,vO)}u(e,2.65,5.13,r+.4,1.2,.14,1.2,vO)})}function S(e,t,n){let i=CO[t?`prop`:`jet`](n),a=wO[t?`prop`:`jet`],s=(t,n)=>{let[i,a,o]=e(t,0,n);return r(i,o)-a},c=(t,n)=>{let r=s(t,n);return(t,n,i)=>e(t,n+r,i)},l=(e,t)=>{let n=c(e,t);u(n,e,0,t,.42,.06,.42,hO),f(n,e,t,.16,.06,.4,6,_O,.09,null),f(n,e,t,.09,.4,.56,6,uO,.062,null),f(n,e,t,.062,.56,.74,6,_O,.03)},h=(t,n,r)=>{let i=c(t,n);if(b(e,t,n,1.9,2.6),u(i,t,.42,n,1.7,.14,2.4,vO),r===0)u(i,t,.56,n,1.5,1.35,1.5,`#c7ced2`),u(i,t,.56,n+.76,1.3,1.15,.04,`#33566e`);else if(r===1)u(i,t,.56,n,1.6,.8,2.1,`#3f6a85`);else for(let e=0;e<6;e++)u(i,t-.4+e%2*.8,.56+(e>3?.34:0),n-.75+(e%4>>1)*1.1,.62,.34,.85,[`#27364a`,`#6d2b27`,`#3a3d40`,`#8a6a38`][(e*3+1)%4]);o.push(()=>{for(let e of[-.72,.72])for(let r of[-.85,.85])p(i,t+e,n+r,.24,.16);d(i,[t,.45,n-1.2],[t,.4,n-1.75],.04,pO)})},g=(t,n)=>{let r=c(6.2,t),i=n-s(6.2,t);b(e,6.2,t,5.4,2.1),u(r,6.4,.45,t,4.6,.55,1.8,gO),u(r,8.2,1,t-.5,1,.85,.75,gO),u(r,8.2,1.4,t-.5,1.02,.4,.77,fO);let a=(e,n)=>[r(e,n,t+.05),r(e,n,t+.95)],[l,f]=a(8.4,1.05),[h,g]=a(2.2,i),[_,v]=a(8.4,1.22),[y,x]=a(2.2,i+.17);m([l,f,g,h],[_,v,x,y],pO,`#2d3033`),d(r,[5,1,t+.5],[4.4,(1.05+i)/2+.1,t+.5],.09,vO),o.push(()=>{for(let e of[4.6,8.2])for(let n of[-.85,.85])p(r,e,t+n,.42,.3);for(let e of[.05,.95])d(r,[8.4,1.62,t+e],[2.5,i+.5,t+e],.03,gO);u(r,5.4,(1.05+i)/2+.3,t+.5,.5,.38,.62,`#6d2b27`)})},_=(t,n)=>{let r=c(t,n);b(e,t,n,1.5,2.5),u(r,t,.4,n,1.35,1,2.2,`#d8d5c9`),u(r,t,1.4,n,1.2,.16,2,gO),u(r,t+.69,.55,n,.03,.65,1.5,pO),o.push(()=>{for(let e of[-.62,.62])for(let i of[-.75,.75])p(r,t+e,n+i,.3,.2);d(r,[t,.45,n+1.1],[t,.25,n+1.9],.04,pO),d(r,[t-.7,.9,n],[t-1.6,.08,n+.6],.035,hO)})};if(t)h(5.8,i+4.2,2),_(3.6,i-6.4),o.push(()=>{for(let[e,t]of[[-11,i-.4],[11,i-.4],[0,i+10.6],[-4.6,i-4],[4.6,i-4]])l(e,t)});else{g(i-12.5,2.65),g(i+7.4,2.95),_(5.4,i-17.2),[1,0,0,2].forEach((e,t)=>h(11.2,i+9+t*3.5,e));let t=c(11.2,i+24);b(e,11.2,i+24,1.9,3),u(t,11.2,.35,i+23.9,1.5,.65,2.6,uO),u(t,11.2,1,i+23.5,1.42,.85,1.1,uO),u(t,11.2,1.35,i+23.5,1.46,.42,1.14,fO),o.push(()=>{for(let e of[-.7,.7])for(let n of[23.1,24.8])p(t,11.2+e,i+n,.34,.24);d(t,[11.2,.45,i+22.6],[11.2,.45,i+21.2],.04,pO),u(t,11.2,1.85,i+23.5,.24,.18,.24,_O)});let n=c(0,i-25);b(e,0,i-25,3,4.6,.5),u(n,0,.45,i-25,2.7,.75,4.4,gO),u(n,0,1.2,i-26.3,2.2,.9,1.35,gO),u(n,0,1.5,i-26.3,2.24,.45,1.39,fO),u(n,0,1.2,i-23.7,2.5,.2,1.6,pO),d(e,[0,.6+s(0,i-25),i-22.8],[0,.45,i-15.1],.09,uO),o.push(()=>{for(let e of[-1.28,1.28])for(let t of[-26.4,-23.6])p(n,e,i+t,.55,.42);u(n,0,2.1,i-26.3,.34,.22,.34,_O);for(let[e,t]of[[-19.6,i+1.6],[19.6,i+1.6],[0,i+23],[-7.6,i-10],[7.6,i-10]])l(e,t);let e=c(10.6,i+5.6);u(e,10.6,.35,i+5.6,1.2,.6,2,`#b8322a`),f(e,10.6,i+5.6,.45,.95,1.25,8,vO);for(let t of[-.55,.55])for(let n of[-.7,.7])p(e,10.6+t,i+5.6+n,.24,.16);d(e,[10,.1,i+5.6],[7.4,.1+s(7.4,i+3.4)-s(10.6,i+5.6),i+3.4],.06,hO)})}o.push(()=>{for(let[t,n,r]of a)for(let a of[-1,1])u(e,t,Math.max(0,s(t,i+n)),i+n+a*(r+.14),.55,.16,.2,gO)})}function C(e,t,n,i,a=!1){let l=DO(e,t),d=r(...e),p=kO(e[0],d,e[1],l,n),m=kO(e[0],d,e[1],l);h.push({x:e[0],y:d,z:e[1],angle:l,scale:n,color:i,prop:a}),c&&S(m,a,n);let[g,,_]=m(yO.u,0,0);if(!s||Math.hypot(e[0]-s.x,e[1]-s.z)>yO.clear){let e=r(g,_),t=kO(g,e,_,l);f(t,0,0,.24,-.4,d+yO.h-e,6,vO,.13),u(t,0,d+yO.h-e-.1,0,.3,.22,2.6,vO),o.push(()=>{for(let n of[-1,0,1])u(t,-.2,d+yO.h-e+.1,n,.3,.42,.6,uO);u(t,0,0,0,.8,.5,.8,gO)}),x(g,_,d+yO.h+1,1.5),h.at(-1).mast=[g,_,d+yO.h+1]}for(let e of[3,12,23,30]){let[t,,r]=p(0,0,e);x(t,r,d+n*(e===30?12.5:6.6),(e===12?18:5)*n)}}if(n===`sxm`){for(let[e,t]of[[`A1`,`#318bb6`],[`A3`,`#df5935`],[`A4`,`#214d75`]]){let n=v[e].at(-1),r=g.find(([,,e])=>OO(e,n)<31)[2],i=v[e].at(-2),a=kO(r[0],0,r[1],DO(n,i)),[o,,s]=a(3.8,0,0),[c,,l]=a(3.8,0,10);C([o,s],[c,l],1,t)}for(let e of[`B3`,`C8`]){let[t,n]=v[e];C(n,t,.53,`#125583`,!0)}}else C([6413,-6708],[6404,-6676],.65,`#dc582d`,!0),C([6501,-6688],[6494,-6649],.67,`#2782a0`,!0),C([6540,-6663],[6534,-6645],.48,`#162c52`,!0);return o.push(()=>w()),h;function w(){for(let e of RO(n,(e,t)=>i.has(Math.floor(e/16)+`,`+Math.floor(t/16)))){let t=(e,t,n,i,a)=>{let o=r(...e),s=r(...t),c=OO(e,t),u=[(t[1]-e[1])/c,0,-(t[0]-e[0])/c];for(let r of[-1,1])l([[e[0],o+n,e[1]],[t[0],s+n,t[1]],[t[0],s+i,t[1]],[e[0],o+i,e[1]]],a,u.map(e=>e*r))};for(let[n,r]of e.entries()){let i=e[n+1]??e[n-1],a=.08/OO(r,i);if(t(r,[r[0]+(i[0]-r[0])*a,r[1]+(i[1]-r[1])*a],-.2,2.4,dO),n%4==0&&n<e.length-1)for(let[i,a]of[[.3,.36],[1.25,1.31],[2.14,2.26]])t(r,e[Math.min(e.length-1,n+4)],i,a,vO)}}}}var FO=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*a)/(i*i+a*a||1)));return Math.hypot(e-n[0]-i*o,t-n[1]-a*o)};function IO(e,{a:t,b:n,n:r}){let{aprons:i,lanes:a}=lO[e],o=[...a,...i.map(e=>[...e,e[0]])],s=e=>Math.min(...o.flatMap(i=>i.slice(1).map((a,o)=>FO((t[0]+n[0])/2+r[0]*e,(t[1]+n[1])/2+r[1]*e,i[o],a))));return s(-8)-s(8)}function LO(e,t){let n=t.map(t=>t.len<16?-1/0:IO(e,t)),r=Math.min(8,Math.max(...n)-.01);return n.map(e=>e>r)}function RO(e,t){let{aprons:n,lanes:r,stands:i,bridges:a,runway:[o,s]}=lO[e],c=OO(o,s),l=[(s[0]-o[0])/c,(s[1]-o[1])/c],u=[...r,...Object.values(i),...a],d=(e,t)=>n.some(n=>n.reduce((r,i,a)=>{let o=n[(a+1)%n.length];return i[1]>t!=o[1]>t&&e<i[0]+(t-i[1])/(o[1]-i[1])*(o[0]-i[0])?!r:r},!1)),f=[];for(let e of n)for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length],a=OO(r,i),s=Math.max(1,Math.round(a/3)),c=[(i[1]-r[1])/a,-(i[0]-r[0])/a],p=[(r[0]+i[0])/2,(r[1]+i[1])/2];if(d(p[0]+c[0]*1.5,p[1]+c[1]*1.5)&&(c=[-c[0],-c[1]]),Math.sign((e=>(e[1]-o[1])*l[0]-(e[0]-o[0])*l[1])(p))*(c[1]*l[0]-c[0]*l[1])<.5)continue;let m=null;for(let e=0;e<=s;e++){let n=r[0]+(i[0]-r[0])*e/s+c[0]*2,a=r[1]+(i[1]-r[1])*e/s+c[1]*2;t(n,a)||d(n,a)||u.some(e=>e.some((t,r)=>r&&FO(n,a,e[r-1],t)<14))?m=null:(m||f.push(m=[]),m.push([n,a]))}}return f.filter(e=>e.length>5)}var zO=new URL(new URL(`town-C8WxkU11.json`,import.meta.url).href,``+import.meta.url).href,BO=e=>new URL(Object.assign({"./tex/bark-n.webp":$a,"./tex/bark.webp":eo,"./tex/canopy.webp":to,"./tex/cumulus.webp":no,"./tex/detail.webp":ro,"./tex/env.webp":io,"./tex/facade-m.webp":ao,"./tex/facade-n.webp":oo,"./tex/facade.webp":so,"./tex/sand.webp":co,"./tex/sky.webp":lo,"./tex/veg.webp":uo,"./tex/water.webp":fo,"./tex/waves.webp":po})[`./tex/${e}.webp`],import.meta.url).href,VO=e=>cO.cells[e][0],HO=e=>cO.cells[e],UO=Math.PI/180,WO={sxm:{caps:[`#b5583b`,`#a64a30`,`#c26a4b`,`#9d4a36`],accent:[`#2e8f91`,`#2c6a4f`,`#264a73`,`#c9573a`,`#f4f1ea`,`#d9a432`]},sfg:{caps:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#3f6f8f`,`#8c9298`,`#7a2f27`],accent:[`#2f6f55`,`#1f5c8b`,`#b8432f`,`#e6b422`,`#f3efe6`,`#2a8f8a`,`#d9622b`]}},GO=(e,t=0,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function KO(e){let t=Math.floor(e*4294967296)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var qO=(e,t)=>e[Math.floor(t()*e.length)%e.length],JO=(...e)=>{let t=e.map(VO);for(;t.length<4;)t.push(t[t.length-1]);return t[0]+32*t[1]+1024*t[2]+32768*t[3]},YO=(e,t)=>new l(e).offsetHSL(0,(t()-.5)*.05,(t()-.5)*.05);function XO(e,t){let n=e.dx/2,r=e.dz/2,i=new Map,a=(a,o)=>{let s=a*100003+o,c=i.get(s);return c===void 0&&i.set(s,c=t(e.x0+a*n,e.z0+o*r)),c},o=(t,i)=>{let o=(t-e.x0)/n,s=(i-e.z0)/r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=a(c,l),p=a(c+1,l),m=a(c,l+1),h=a(c+1,l+1);return u+d<=1?f+u*(p-f)+d*(m-f):h+(1-u)*(m-h)+(1-d)*(p-h)};return o.sx=n,o.sz=r,o.x0=e.x0,o.z0=e.z0,o}function ZO(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[i],[s,c]=t[r];o>e[1]!=c>e[1]&&e[0]<a+(e[1]-o)/(c-o)*(s-a)&&(n=!n)}return n}var QO=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0)/2;function $O(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[(r[1]-a[1])/s,-(r[0]-a[0])/s],u=[(o[1]-r[1])/c,-(o[0]-r[0])/c],d=l[0]+u[0],f=l[1]+u[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=t/Math.max(.35,d*l[0]+f*l[1]);return[r[0]-d*m,r[1]-f*m]})}function ek(){let e={pos:[],nor:[],uv:[],col:[],acc:[],cel:[],idx:[]},t=0,n=(n,r,i,a,o)=>(e.pos.push(n[0],n[1],n[2]),e.nor.push(r[0],r[1],r[2]),e.uv.push(i[0],i[1]),e.col.push(a.tint.r,a.tint.g,a.tint.b),e.acc.push(a.accent.r,a.accent.g,a.accent.b,o),e.cel.push(a.cells,a.seed),t++);return{a:e,poly:(t,r,i,a,o)=>{let[s,c,l]=t,u=(c[1]-s[1])*(l[2]-s[2])-(c[2]-s[2])*(l[1]-s[1]),d=(c[2]-s[2])*(l[0]-s[0])-(c[0]-s[0])*(l[2]-s[2]),f=(c[0]-s[0])*(l[1]-s[1])-(c[1]-s[1])*(l[0]-s[0]),p=Math.hypot(u,d,f);if(p<1e-6)return;u/=p,d/=p,f/=p;let m=u*o[0]+d*o[1]+f*o[2]<0;m&&(u=-u,d=-d,f=-f);let h=t.map((e,t)=>n(e,[u,d,f],r[t],a,i[t]));for(let n=1;n<t.length-1;n++)e.idx.push(h[0],h[m?n+1:n],h[m?n:n+1])}}}var tk=150,nk=520;function rk(e,t){let{key:n,B:r,groundAt:i,eyes:a,inland:o,boardRow:s,props:c,roofs:u,decal:d,fine:f,solids:p}=t,[m,h,g,_,v,y,b,x,S,C,w,T,E,D,O]=e,k=[];for(let t=15;t<e.length;t+=2)k.push([e[t],e[t+1]]);let A=WO[n],j=KO(GO(y*.37,b*.41,m)),M=Math.cos(x),ee=Math.sin(x),N=4*S*C*w/100,P=w>=(m>=2?94:86)&&e!==s,te=(e,t,n)=>[y+e*M-n*ee,t,b+e*ee+n*M],ne=QO(k)>0?k:k.slice().reverse(),re,ie;P?(re=[[-S,-C],[S,-C],[S,C],[-S,C]].map(([e,t])=>[y+e*M-t*ee,b+e*ee+t*M]),ie=[O,T,D,E]):(re=ne,ie=re.map(()=>0));let F=re.map((e,t)=>{let n=re[(t+1)%re.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1e-6;return{a:e,b:n,len:r,n:[(n[1]-e[1])/r,-(n[0]-e[0])/r],clear:ie[t],long:P?Math.abs((n[0]-e[0])*M+(n[1]-e[1])*ee)>r*.7:r>6}}),I=1e9,ae=-1e9,oe=(e,t)=>{let n=i(e,t);n<I&&(I=n),n>ae&&(ae=n)};for(let e of F)for(let t=0,n=Math.max(1,Math.ceil(e.len/2));t<=n;t++)oe(e.a[0]+(e.b[0]-e.a[0])*t/n,e.a[1]+(e.b[1]-e.a[1])*t/n);let se=re.map(e=>e[0]),ce=re.map(e=>e[1]);for(let e=Math.ceil((Math.min(...se)-i.x0)/i.sx)*i.sx+i.x0;e<Math.max(...se);e+=i.sx)for(let t=Math.ceil((Math.min(...ce)-i.z0)/i.sz)*i.sz+i.z0;t<Math.max(...ce);t+=i.sz)ZO([e,t],re)&&oe(e,t);oe(y,b);let L=Math.max(I+(ae-I)*.5+.15,ae-1.5),R=I-.5,z;z=m===2?`terminal`:m===3?`hangar`:m===4?`tower`:g===4?`chapel`:n===`sxm`?m===1&&N>300?`resort`:m===1||g===3&&N>200?`villa`:g===1?`restaurant`:g===2?`shop`:g===6||N>900&&h<10?`shed`:N>650?`block`:N>170?`villa`:`cottage`:m===1||g===3?`guesthouse`:g===1?`restaurant`:g===2?`shop`:g===6?`shed`:N>600?`block`:N>230&&j()<.35?`guesthouse`:`creole`;let le=1e9,B=L+h/2;for(let e=0;e<a.length;e+=3)le=Math.min(le,(a[e]-y)**2+(a[e+1]-B)**2+(a[e+2]-b)**2);le=Math.sqrt(le);let V=m>=2||le<tk?0:le<nk?1:2,ue=new l(`#`+e.coat[0]),de=YO(qO(A.accent,j),j),H=Math.floor(j()*90)+1,fe=(e,t=ue,n=de)=>({cells:JO(...e),tint:t,accent:n,seed:H,tw:HO(e[0])[1],th:HO(e[0])[2]}),U=fe([`PLINTH`],ue.clone().multiplyScalar(.88)),pe=fe([`TRIM`],new l(`#ffffff`)),me=(...e)=>r.poly(...e),W=[0,1,0],he=(e,t,n,r,{vt:i=r.th,ao0:a=1,ao1:o=1,u0:s=0,v0:c=0}={})=>{let l=Math.max(1,Math.round(e.len/r.tw));me([[e.a[0],t,e.a[1]],[e.b[0],t,e.b[1]],[e.b[0],n,e.b[1]],[e.a[0],n,e.a[1]]],[[s,c],[s+l,c],[s+l,c+(n-t)/i],[s,c+(n-t)/i]],[a,a,o,o],r,[e.n[0],0,e.n[1]])},ge=(e,t,n,r)=>me(e,e.map(r),e.map(()=>1),t,n),_e=z===`hangar`||z===`tower`||z===`terminal`?1:Math.max(1,Math.floor(h/2.9+.3)),ve=z===`hangar`||z===`terminal`||z===`tower`?h:Math.min(3.4,Math.max(2.7,h/_e)),ye=e===s,be=z===`tower`&&n===`sfg`?11.5:_e*ve,G=L+(ye?n===`sxm`?17:5.1:be),xe=(m===3||y===-646.8&&b===-24.9)&&{loop:re,floorY:L,Htop:G,obb:P,front:LO(n,F)};xe&&c.hangars.push(xe);let K={resort:[`ARCADE`,`ARCADE`,`W3`,`ARCADE`],block:g===2?[`SHOP`,`SHOP`,`W4`,`W1`]:[`W1`,`W4`,`W2`,`W1`],villa:[`W3`,`W1`,`W2`,`W1`],cottage:[`W2`,`W1`,`W2`,`W3`],shop:[`SHOP`,`SHOP`,`W4`,`SHOP`],restaurant:[`W4`,n===`sfg`?`CRE3`:`W3`,`W4`,`W2`],creole:[`CRE1`,`CRE2`,`CRE1`,`CRE3`],guesthouse:[`CRE1`,`CRE3`,`CRE2`,`CRE1`],chapel:[`W1`,`W1`,`W3`,`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[z],Se={resort:V===0?[`W3`,`W1`,`W3`,`W4`]:[`LOGGIA`,`LOGGIA`,`W3`,`W1`],block:[`W1`,`W4`,`W1`,`W2`],villa:[`W2`,`W1`,`W3`,`W4`],cottage:[`W2`,`W1`,`W2`,`W1`],shop:[`W1`,`W4`,`W2`,`W1`],restaurant:[`W4`,`W2`,`W4`,`W1`],creole:[`CRE1`,`CRE3`,`CRE1`,`CRE2`],guesthouse:[`CRE1`,`CRE3`,`CRE1`,`CRE3`],chapel:[`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[z],Ce={resort:[`BLANK`,`W1`,`BLANK`,`STAIR`],block:[`BLANK`,`W1`],terminal:[`BLANK`],tower:[`BLANK`],shed:[`HANGAR`],hangar:[`HANGAR`]}[z],q=fe(K),we=fe(Se),Te=Ce&&fe(Ce),Y=fe([`BLANK`]),Ee=z!==`hangar`&&z!==`shed`&&z!==`tower`&&_e>1||ye&&n===`sxm`,De=z===`terminal`?L+6.4:L+ve,X=z===`terminal`||z===`hangar`||z===`shed`||z===`tower`?3.2:ve,Oe=V===2||V===1&&L-I<.9;for(let e of F){let t=e.long||!Te,n=t?q:Te,r=t?we:Te,i=Oe?R:L,a=Oe?{v0:(R-L)/X}:{};Oe||he(e,R,L,U,{vt:1.6,ao0:.74,ao1:.96}),e.len<2.2?he(e,L,G,Y):Ee?(he(e,i,De,n,{vt:X,ao0:Oe?.68:.62,ao1:.97,...a}),he(e,De,G,r,{vt:X,ao0:.97,ao1:1})):he(e,i,G,n,{vt:X,ao0:Oe?.7:.66,ao1:1,...a})}let ke=n===`sxm`,Ae;Ae=z===`terminal`||z===`tower`||z===`block`?`flat`:z===`hangar`||z===`shed`?`gable`:_===1?`flat`:_===3?`gable`:_===2||_===4?`hip`:{resort:`flat`,villa:j()<.5?`hip`:`flat`,shop:ke?`flat`:`gable`,restaurant:ke?`flat`:`hip`,cottage:j()<.5?`hip`:`gable`,creole:`gable`,chapel:`gable`,guesthouse:`hip`}[z],!P&&Ae!==`flat`&&(Ae=w>62?`pyr`:`flat`);let je=!ke||z===`shed`||z===`restaurant`||z===`cottage`&&j()<.4,Me=new l(`#`+e.coat[1]);ye&&Me.set(ke?`#ffffff`:`#ba5754`);let Ne=ye?`SEAM`:Ae===`flat`?`FLAT`:z===`hangar`?`SEAM`:je||z===`shed`?`TIN`:`TILE`,Pe=fe([Ne],Me,Me),Fe=HO(Ne)[1],Ie=new l(`#ffffff`),Le=fe([`BLANK`]),Re=G,ze=V===2||!P?0:Math.max(0,Math.min(z===`creole`||z===`guesthouse`?.6:.45,v/2-.08));if(Ae===`flat`){let e=V>0?0:z===`terminal`?.5:z===`tower`?.3:.6,t=e?$O(re,.2):re,n=t.map(e=>new wt(e[0],e[1]));for(let[e,r,i]of J.triangulateShape(n,[]))ge([[t[e][0],G,t[e][1]],[t[r][0],G,t[r][1]],[t[i][0],G,t[i][1]]],Pe,W,e=>[e[0]/Fe,e[2]/Fe]);if(e){let n=fe([`BLANK`],Ie);for(let t of F)he(t,G,G+e,Le,{vt:3.2,ao0:.96,ao1:1});t.forEach((r,i)=>{let a=(i+1)%t.length,o=t[a],s=re[i],c=re[a],l=Math.hypot(o[0]-r[0],o[1]-r[1])||1e-6,u=[-(o[1]-r[1])/l,0,(o[0]-r[0])/l];me([[r[0],G,r[1]],[o[0],G,o[1]],[o[0],G+e,o[1]],[r[0],G+e,r[1]]],[[0,0],[l/3.2,0],[l/3.2,e/3.2],[0,e/3.2]],[.62,.62,.92,.92],Le,u),me([[s[0],G+e,s[1]],[c[0],G+e,c[1]],[o[0],G+e,o[1]],[r[0],G+e,r[1]]],[[0,0],[1,0],[1,1],[0,1]],[1,1,1,1],n,W)}),Re+=e}}else if(Ae===`pyr`){let e=Math.min(3.4,.3*Math.sqrt(N)+.6),t=re.reduce((e,t)=>[e[0]+t[0]/re.length,e[1]+t[1]/re.length],[0,0]),n=e*1.35;for(let r of F)me([[r.a[0],G,r.a[1]],[r.b[0],G,r.b[1]],[t[0],G+e,t[1]]],[[0,0],[r.len/Fe,0],[r.len/2/Fe,n/Fe]],[1,1,1],Pe,[r.n[0],.8,r.n[1]]);Re+=e}else{let e=z===`hangar`?9:z===`shed`?12:z===`creole`||z===`chapel`?36:z===`guesthouse`?30:24,t=C,n=S,r=Math.min(Math.tan(e*UO),(z===`hangar`||z===`shed`?2.6:3.4)/t),i=Math.min(ze,.35),a=G-ze*r,o=G+t*r,s=Math.hypot(t+ze,o-a),c=(e,t,n)=>te(e,t,n);if(Ae===`gable`){let e=(2*n+2*i)/Fe;for(let r of[-1,1])me([c(-n-i,a,r*(t+ze)),c(n+i,a,r*(t+ze)),c(n+i,o,0),c(-n-i,o,0)],[[0,0],[e,0],[e,s/Fe],[0,s/Fe]],[1,1,1,1],Pe,[-ee*r,.8,M*r]);for(let e of[-1,1])me([c(e*n,G,-t),c(e*n,G,t),c(e*n,o,0)],[[0,0],[2*t/3.2,0],[t/3.2,(o-G)/3.2]],[.95,.95,1],Le,[M*e,0,ee*e]);if(V===0&&i>0)for(let e of[-1,1])for(let r of[-1,1]){let s=c(e*(n+i),a,r*(t+ze)),l=c(e*(n+i),o,0);me([s,l,[l[0],l[1]-.2,l[2]],[s[0],s[1]-.2,s[2]]],[[0,0],[1,0],[1,.12],[0,.12]],[1,1,.85,.85],pe,[M*e,0,ee*e])}}else{let e=Math.max(0,n-t),r=2*n+2*ze,i=2*t+2*ze,l=c(-e,o,0),u=c(e,o,0),d=[c(-n-ze,a,-t-ze),c(n+ze,a,-t-ze),c(n+ze,a,t+ze),c(-n-ze,a,t+ze)],f=(t+ze)/Fe,p=(r-t-ze)/Fe,m=s/Fe;me([d[0],d[1],u,l],[[0,0],[r/Fe,0],[p,m],[f,m]],[1,1,1,1],Pe,[ee,.8,-M]),me([d[3],d[2],u,l],[[0,0],[r/Fe,0],[p,m],[f,m]],[1,1,1,1],Pe,[-ee,.8,M]),me([d[1],d[2],u],[[0,0],[i/Fe,0],[i/2/Fe,m]],[1,1,1],Pe,[M,.8,ee]),me([d[0],d[3],l],[[0,0],[i/Fe,0],[i/2/Fe,m]],[1,1,1],Pe,[-M,.8,-ee])}if(V===0&&ze>.2)for(let e of[-1,1]){let r=c(-n-i,a,e*(t+ze)),o=c(n+i,a,e*(t+ze));me([r,o,[o[0],o[1]-.16,o[2]],[r[0],r[1]-.16,r[2]]],[[0,0],[2*n/1.6,0],[2*n/1.6,.1],[0,.1]],[1,1,.8,.8],pe,[-ee*e,0,M*e])}Re=o}let Be=F.filter(e=>e.long),Ve=()=>{if(!P||V===2)return;let e=fe([`STAIR`]),t=fe([`BLANK`]),n=YO(qO(A.caps,j),j),r=fe([`TILE`],n,n);for(let n of Be){if(n.clear<1.8||n.len<14)continue;let i=n.len>70?3:n.len>36?2:1,a=1.2,o=3.4,s=G+(Ae===`flat`?1.5:.3);for(let c=0;c<i;c++){let l=(c+.5)/i,u=n.a[0]+(n.b[0]-n.a[0])*l,d=n.a[1]+(n.b[1]-n.a[1])*l,f=(n.b[0]-n.a[0])/n.len,p=(n.b[1]-n.a[1])/n.len,m=(e,t)=>[u+f*e+n.n[0]*t,d+p*e+n.n[1]*t],[h,g,_,v]=[m(-1.7,0),m(o/2,0),m(o/2,a),m(-1.7,a)],y=(e,t,n,r,i)=>me([[e[0],L,e[1]],[t[0],L,t[1]],[t[0],s,t[1]],[e[0],s,e[1]]],[[0,0],[i/3.2,0],[i/3.2,(s-L)/ve],[0,(s-L)/ve]],[.7,.7,1,1],n,r);y(v,_,e,[n.n[0],0,n.n[1]],o),y(h,v,t,[-f,0,-p],a),y(_,g,t,[f,0,p],a);let b=(h[0]+_[0])/2,x=(h[1]+_[1])/2,S=[h,g,_,v].map(e=>[b+(e[0]-b)*1.14,x+(e[1]-x)*1.14]);S.forEach((e,t)=>{let n=S[(t+1)%4];me([[e[0],s,e[1]],[n[0],s,n[1]],[b,s+1.7,x]],[[0,0],[1.5,0],[.75,1.2]],[1,1,1],r,[(e[0]+n[0])/2-b,.8,(e[1]+n[1])/2-x])})}}Re=Math.max(Re,G+3.4)},He=()=>{if(V!==0||!P)return;let e=fe([`RAIL`],Ie),t=fe([`FLAT`],Ie),n=fe([`BLANK`],Ie);for(let r of Be){if(r.clear<2.4||r.len<10)continue;let i=1.1,a=r.len-2,o=(r.b[0]-r.a[0])/r.len,s=(r.b[1]-r.a[1])/r.len;for(let c=1;c<_e;c++){let l=L+c*ve,u=[r.a[0]+o,r.a[1]+s],d=(e,t)=>[u[0]+o*e+r.n[0]*t,l,u[1]+s*e+r.n[1]*t];me([d(0,0),d(a,0),d(a,i),d(0,i)],[[0,0],[a/3.2,0],[a/3.2,i/3.2],[0,i/3.2]],[.8,.8,.9,.9],t,W);let f=d(0,i),p=d(a,i);me([f,p,[p[0],l-.22,p[2]],[f[0],l-.22,f[2]]],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],n,[r.n[0],0,r.n[1]]),me([f,p,[p[0],l+1,p[2]],[f[0],l+1,f[2]]],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],e,[r.n[0],0,r.n[1]])}}},Ue=e=>{if(!P||V===2)return;let t=Be.filter(e=>e.clear>=2.6).sort((e,t)=>t.clear-e.clear)[0];if(!t)return;let n=Math.min(2.2,t.clear-.5),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=[t.a[0]+r*.5,t.a[1]+i*.5],o=t.len-1,s=fe([`DECK`],Ie),c=fe([`RAIL`],Ie),l=fe([`GINGER`],Ie),u=(e,n,o)=>[a[0]+r*e+t.n[0]*n,o,a[1]+i*e+t.n[1]*n],d=[t.n[0],0,t.n[1]],f=fe([`TIN`],Me,Me);for(let r=0;r<e;r++){let i=L+r*ve+.02,a=L+(r+1)*ve-.4,p=a-.4;me([u(0,0,i),u(o,0,i),u(o,n,i),u(0,n,i)],[[0,0],[o/2.4,0],[o/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],s,W),r===0&&me([u(0,n,i),u(o,n,i),u(o,n,R+.2),u(0,n,R+.2)],[[0,0],[o/3.2,0],[o/3.2,(i-R)/1.6],[0,(i-R)/1.6]],[.85,.85,.5,.5],U,d),me([u(0,n,i),u(o,n,i),u(o,n,i+1),u(0,n,i+1)],[[0,0],[o/3.2,0],[o/3.2,1],[0,1]],[.9,.9,1,1],c,d),r===e-1&&(me([u(0,n,p-.45),u(o,n,p-.45),u(o,n,p),u(0,n,p)],[[0,0],[o/1.6,0],[o/1.6,1],[0,1]],[1,1,1,1],l,d),me([u(-.2,0,a),u(o+.2,0,a),u(o+.2,n+.25,p),u(-.2,n+.25,p)],[[0,0],[o/2.4,0],[o/2.4,(n+.25)/2.4],[0,(n+.25)/2.4]],[1,1,1,1],f,[t.n[0]*.5,1,t.n[1]*.5]))}let p=Math.max(2,Math.round(o/2.8)),m=L+.02,h=L+e*ve-.8;for(let e=0;e<=p;e++){let r=o*e/p,i=.1;for(let[e,a]of[[u(r-i,n,0),u(r+i,n,0)],[u(r,n-i,0),u(r,n+i,0)]])me([[e[0],m,e[2]],[a[0],m,a[2]],[a[0],h,a[2]],[e[0],h,e[2]]],[[0,0],[.2,0],[.2,(h-m)/1.6],[0,(h-m)/1.6]],[.9,.9,1,1],pe,[t.n[0],0,t.n[1]])}},We=()=>{if(V!==0||!P)return;let e=fe([`AWNING`],Ie);for(let t of Be){if(t.clear<2.2||t.len<4)continue;let n=(t.b[0]-t.a[0])/t.len,r=(t.b[1]-t.a[1])/t.len,i=L+2.7,a=1.4,o=[t.a[0]+n*.4,t.a[1]+r*.4],s=t.len-.8,c=(e,i,a)=>[o[0]+n*e+t.n[0]*i,a,o[1]+r*e+t.n[1]*i];me([c(0,0,i),c(s,0,i),c(s,a,i-.45),c(0,a,i-.45)],[[0,0],[s/1.2,0],[s/1.2,a/1.2],[0,a/1.2]],[1,1,.85,.85],e,[t.n[0]*.5,1,t.n[1]*.5]);break}},Ge=()=>{if(V===2||!P)return;let e=Be.filter(e=>e.clear>=3.2).sort((e,t)=>o(e.a[0]+e.n[0]*9,e.a[1]+e.n[1]*9)-o(t.a[0]+t.n[0]*9,t.a[1]+t.n[1]*9))[0];if(!e)return;let t=e,n=Math.min(3.4,t.clear-.6),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=t.len-.6,s=[t.a[0]+r*.3,t.a[1]+i*.3],c=L+.03,l=(e,n,a)=>[s[0]+r*e+t.n[0]*n,a,s[1]+i*e+t.n[1]*n];me([l(0,0,c),l(a,0,c),l(a,n,c),l(0,n,c)],[[0,0],[a/2.4,0],[a/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],fe([`DECK`],Ie),W),me([l(0,n,c),l(a,n,c),l(a,n,R+.1),l(0,n,R+.1)],[[0,0],[a/3.2,0],[a/3.2,(c-R)/1.6],[0,(c-R)/1.6]],[.85,.85,.5,.5],U,[t.n[0],0,t.n[1]]),me([l(0,n,c),l(a,n,c),l(a,n,c+1),l(0,n,c+1)],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],fe([`RAIL`],Ie),[t.n[0],0,t.n[1]])};if(z===`resort`)Ve(),He();else if(z===`creole`)Ue(1);else if(z===`guesthouse`)Ue(_e>1?2:1);else if(z===`villa`&&Ae!==`flat`&&n===`sfg`)Ue(1);else if(z===`shop`||z===`block`&&g===2)We();else if(z===`restaurant`)Ge(),We();else if(z===`block`)Ve();else if(ye)Re=NO(r,JO,n,F,L,G,f);else if(z===`terminal`&&P&&e!==s){let e=Be.filter(e=>e.clear>=4).sort((e,t)=>t.len-e.len)[0];if(e){let t=3.2,n=G-.45,r=(e.b[0]-e.a[0])/e.len,i=(e.b[1]-e.a[1])/e.len,a=(t,n,a)=>[e.a[0]+r*t+e.n[0]*n,a,e.a[1]+i*t+e.n[1]*n];me([a(0,0,n),a(e.len,0,n),a(e.len,t,n),a(0,t,n)],[[0,0],[e.len/4,0],[e.len/4,t/4],[0,t/4]],[1,1,1,1],fe([`FLAT`],new l(`#e9e8e4`)),W),me([a(0,t,n),a(e.len,t,n),a(e.len,t,n-.35),a(0,t,n-.35)],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],fe([`BLANK`],new l(`#f1f0ec`)),[e.n[0],0,e.n[1]])}}else if(z===`tower`){Re=jO(r,JO,n,te,G,S,C,F,L,f);let[e,,t]=te(0,0,0),i=n===`sxm`?8:4,a=1.44/Math.cos(Math.PI/i),o=Array.from({length:i},(e,t)=>{let n=Math.PI*(2*t+1)/i;return te(S*a*Math.cos(n),0,C*a*Math.sin(n))}).map(e=>[e[0],e[2]]);p.push([e,t,G+5.3,o,1.44*Math.min(S,C)],[e,t,Re,3.2])}if(xe&&P&&(xe.ridge={line:[[-S+3,0],[S-3,0]].map(([e,t])=>{let n=te(e,0,t);return[n[0],n[2]]}),y:Re}),Ae===`flat`&&V<2&&P&&(z===`resort`||z===`block`||z===`villa`||z===`shed`)){let e=z===`resort`?Math.min(5,1+Math.floor(N/400)):+(j()<.6);for(let t=0;t<e;t++){let e=te((j()*2-1)*(S-2.2),G,(j()*2-1)*(C-2.2));(j()<.55?c.ac:c.tank).push([e[0],G,e[2],j()*6.28,.85+j()*.5,j()])}}if(V===0||V===1&&N>120){let e=$O(re,-(z===`resort`||z===`terminal`?3:1.8));re.forEach((t,n)=>{let r=(n+1)%re.length,a=re[r],o=e[n],s=e[r],c=(o[0]+s[0]-t[0]-a[0])/2,l=(o[1]+s[1]-t[1]-a[1])/2,u=Math.hypot(c,l)||1,f=(e,t,n)=>(d.pos.push(e,i(e,t)+.14,t),d.col.push(.03,.03,.035,n),d.out.push(c/u,l/u),d.n++),p=f(t[0],t[1],.42),m=f(a[0],a[1],.42),h=f(s[0],s[1],0),g=f(o[0],o[1],0);d.idx.push(p,h,g,p,m,h)})}let Ke=re.map(e=>e[0]),qe=re.map(e=>e[1]);for(let e=Math.floor(Math.min(...Ke)/16);e<=Math.floor(Math.max(...Ke)/16);e++)for(let t=Math.floor(Math.min(...qe)/16);t<=Math.floor(Math.max(...qe)/16);t++)u.set(e+`,`+t,Math.max(Re,u.get(e+`,`+t)||0));return V}async function ik(e,t,n,{eyes:r,inland:i,site:a,rest:o,served:s=!0}){let c=ek(),l={ac:[],tank:[],hangars:[]},u=new Map,d={pos:[],col:[],out:[],idx:[],n:0},f=[],p=e.filter(e=>e[0]===2),m=a&&p.length?p.reduce((e,t)=>Math.hypot(t[5]-a.x,t[6]-a.z)<Math.hypot(e[5]-a.x,e[6]-a.z)?t:e):null,h=[0,0,0],g=[0,0,0],_=[],v=0;for(let[a,s]of e.entries()){let e=c.a.idx.length/3,p=rk(s,{key:t,B:c,groundAt:n,eyes:r,inland:i,boardRow:m,props:l,roofs:u,decal:d,fine:f,solids:_});h[p]++,g[p]+=c.a.idx.length/3-e,s.beside&&(v=c.a.idx.length),o?await o():a%80==79&&await new Promise(e=>setTimeout(e))}let y=c.a.idx.length,b=m?PO(c,JO,t,n,u,{decal:d,fine:f,site:a,served:s}):[],x=c.a.idx.length;for(let e of f)e();return{B:c,props:l,roofs:u,decal:d,lods:h,lodTris:g,mainIndices:y,fineIndices:x,besideIndices:v,fleet:b,solids:_}}var ak=900,ok=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2+e.y**2<ak**2;function sk(e){let t=[],n=new Float32Array(9);for(let r=0;r<=200;r++)e(r/200,n),t.push(n[3],n[4],n[5]),t.push(n[0]+(n[3]-n[0])*2.8,n[4],n[2]+(n[5]-n[2])*2.8);return t}function ck(e,t){return e[t].forEach((n,r)=>{n.coat=e.coats[t][r]}),[...e.beside[t].filter(e=>!Rt(e[3],e[4])).map(([e,t,n,r,i,a,o,s,c,l,...u])=>{let d=Math.cos(a),f=Math.sin(a),p=u.length?u:[[-o,-s],[o,-s],[o,s],[-o,s]].flatMap(([e,t])=>[r+e*d-t*f,i+e*f+t*d]);return Object.assign([e,t,0,n,0,r,i,a,o,s,u.length?70:100,0,0,0,0,...p],{coat:[c,l],beside:!0})}),...e[t]]}var lk={sxm:`sfg`,sfg:`sxm`};async function uk(e,t){let{bitmap:n}=await Rn(async()=>{let{bitmap:e}=await import(`./rain-sound-CmpBUBzv.js`).then(e=>e.o);return{bitmap:e}},__vite__mapDeps([0,1,2]),import.meta.url),[r,i,a,o]=await Promise.all([fetch(zO,{signal:t}),...[`facade`,`facade-n`,`facade-m`].map(e=>n(e+`.webp`,BO(e),t,!0))]);if(!r.ok)throw Error(`town ${r.status}`);i.colorSpace=pt;for(let e of[i,a,o])e.anisotropy=4;let s=await r.json(),c=[`-1163.6,0.7`,`-1252.4,13`,`-1147.2,-75.5`,`-1168.9,-25`,`-1465.5,-5.3`,`-1338.8,-8.4`,`-1394.5,-87.7`],l=e=>ck(s,e).filter(e=>!c.includes(e[5]+`,`+e[6]));return{rows:l(e),other:l(lk[e]).filter(e=>!e.beside),albedo:i,nrm:a,mask:o}}var dk=Vn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`),fk=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`;async function pk(e,t,n,r,i,o,s,c,u){let d=await ik(n.rows,t,r,{eyes:s,inland:c,site:u});i.hangars={value:d.props.hangars},i.sunDir||={value:new Z(-.7,.14,-.7)};let f={dusk:o,facadeMap:{value:n.albedo},facadeNrm:{value:n.nrm},facadeMask:{value:n.mask},nStrength:{value:1.5}};for(let t of[n.albedo,n.nrm,n.mask])e(t);let p=e(new x({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.95}));p.onBeforeCompile=e=>{Object.assign(e.uniforms,i,f),e.vertexShader=`attribute vec4 acc; attribute vec2 cel; varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT; varying vec3 vTop;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAcc = acc; vCel = cel; vUvT = uv; vTop = vec3(position.xz, normal.y);`),e.fragmentShader=`${fk}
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
        totalEmissiveRadiance += vec3(1., .62, .3) * pow(1. - max(dot(Nw, Vw), 0.), 3.) * max(dot(Nw, sunDir), 0.) * .22 * (1. - fMsk.r) * (1. - dusk);`).replace(`#include <fog_fragment>`,dk+`
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1., .8, .5), .6 * glowing); gl_FragColor.a = 1. - .8 * glowing * glowing;`)};let m=e(new a({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute vec2 away; uniform vec3 keyDir; varying float vBounce;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBounce = max(dot(away, normalize(keyDir.xz + 1e-4)), 0.);`),e.fragmentShader=`varying float vBounce;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(vColor.rgb, vec3(.95, .6, .3), vBounce * .8); diffuseColor.a *= vColor.a * mix(1., .55, vBounce);`)};let h=({B:{a:t},props:n,decal:r})=>{let a=e(new Y);a.setAttribute(`position`,new W(t.pos,3)),a.setAttribute(`normal`,new W(t.nor,3)),a.setAttribute(`uv`,new W(t.uv,2)),a.setAttribute(`color`,new W(t.col,3)),a.setAttribute(`acc`,new W(t.acc,4)),a.setAttribute(`cel`,new W(t.cel,2)),a.setIndex(new Ne(t.idx,1)),a.computeBoundingSphere();let o=new tt(a,p);o.name=`buildings`,o.renderOrder=-.9;let s=new Se;if(s.name=`town`,s.add(o),r.n){let t=e(new Y);t.setAttribute(`position`,new W(r.pos,3)),t.setAttribute(`color`,new W(r.col,4)),t.setAttribute(`away`,new W(r.out,2)),t.setIndex(new Ne(r.idx,1));let n=new tt(t,m);n.name=`contact`,n.renderOrder=1,s.add(n)}let c=(t,n,r)=>{if(!n.length)return;let a=e(new x({color:r,roughness:.7,metalness:.1,envMapIntensity:.8}));a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.fragmentShader=fk+`
`+e.fragmentShader.replace(`#include <fog_fragment>`,dk)};let o=new Ye(e(t),a,n.length),c=new ce,u=new l;n.forEach(([e,t,n,r,i,a],s)=>{c.makeRotationY(r).scale({x:i,y:i,z:i}).setPosition(e,t,n),o.setMatrixAt(s,c),o.setColorAt(s,u.set(`#ffffff`).multiplyScalar(.8+a*.25))}),o.computeBoundingSphere(),s.add(o)};return c(new We(1.1,.9,.8).translate(0,.45,0),n.ac,`#c9ccd0`),c(new $e(.62,.62,1.5,10).translate(0,.75,0),n.tank,`#e8e8e4`),s},g=h(d),_=g.children[0],v=_.geometry,{roofs:y,lods:b,mainIndices:S,fineIndices:C,besideIndices:w,fleet:T,solids:E}=d,D=n.rows.filter(e=>e.beside).map(e=>new bt(new Z(e[5],r(e[5],e[6]),e[6]),40)),O=new ee,k=new ce,A=e=>{let t=e.position,n=(t.x-u.x)**2+(t.z-u.z)**2+t.y**2<2400**2;e.updateMatrixWorld(),O.setFromProjectionMatrix(k.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let r=!g.userData.flying&&D.some(e=>O.intersectsSphere(e))?0:w;return v.setDrawRange(r,(n?ok(t,u)?v.index.count:C:S)-r),n},j=[...xO(T),...E];return _.userData.across=async(e,r,i)=>{let a=lk[t],o=e.island.airports[a],s=bn(o.runway),c=vn(o,s,r),l=await ik(n.other,a,Object.assign((e,t)=>r(e,t),{x0:0,z0:0,sx:8,sz:8}),{eyes:sk(En(a,s,c,3)),inland:e.far.inland,site:c,rest:i,served:!1}),u=h(l),d=u.children[0];j.push(...xO(l.fleet),...l.solids),u.name=`town across`,d.name=`buildings across`,d.castShadow=!0;let{center:f,radius:p}=d.geometry.boundingSphere;return u.userData.update=e=>{u.visible=e.position.distanceTo(f)-p<3500,d.geometry.setDrawRange(0,ok(e.position,c)?d.geometry.index.count:l.fineIndices)},d.onBeforeRender=()=>{d.receiveShadow=_.receiveShadow},u},g.userData={roofs:y,lods:b,update:A,fleet:T,masts:j,tris:(d.B.a.idx.length+d.decal.idx.length)/3},g}var mk=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return J.area(t.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},hk=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return t},gk=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},_k=(...e)=>{let t=Math.sin(e.reduce((e,t,n)=>e+t*(12.9898+65.233*n),1.7))*43758.5453;return t-Math.floor(t)},vk={sonesta:mk(705,625,735,590,840,585,905,590,1e3,585,1045,640,1030,690,960,715,900,735,830,735,780,700,715,690),roof:mk(1510,960,1540,925,1610,925,1655,945,1735,912,1755,975,1660,1030,1580,1050,1530,1030,1512,1e3),plage:mk(1105,960,1150,935,1215,945,1240,1010,1235,1080,1210,1120,1160,1110,1125,1060,1105,1010),point:mk(385,1e3,410,960,460,945,520,965,535,1010,520,1055,470,1080,400,1080),edge:mk(0,1020,45,1015,90,1035,130,1075,135,1090,95,1085,50,1070,0,1070),sun:mk(0,945,45,925,100,935,140,985,135,1040,95,1030,45,1010,0,1012),swim:mk(655,690,690,664,716,680,712,700,680,712),tents:mk(515,900,638,808,692,868,568,968),bar:mk(582,985,655,940,672,972,602,1015)},yk=[...Object.values(vk),...It.hotels,...It.maho],bk=yk.map(e=>{let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return[Math.min(...t)-4,Math.max(...t)+4,Math.min(...n)-4,Math.max(...n)+4]}),xk=(e,t)=>e>-1575&&e<-1095&&t>-160&&t<100&&yk.some((n,r)=>e>bk[r][0]&&e<bk[r][1]&&t>bk[r][2]&&t<bk[r][3]&&[[0,0],[4,0],[-4,0],[0,4],[0,-4]].some(([r,i])=>gk(n,e+r,t+i))),Sk=`#f7f5ee`,Ck=`#f7f5ee plaster`,wk=`#efe6d2 plaster`,Tk=`#d3c6b0 paving`,Ek=`#aca293 rubble`,Dk=`#7d8a72 roof`,Ok=`#b58e68 wood`,kk=[`#16303b glass`,`#1c3a46 glass`,`#132933 glass`,`#21424d glass`],Ak=[`#cfc9ba glass`,`#bdb39d glass`,`#c9d0cf glass`,`#a9a08f glass`],jk=[`#e9e4d8`,`#7a5c43 wood`,`#4d555a`,`#d9d4c6`],Mk=[`#e8ecee cloth`,`#3f9fb5 cloth`,`#e08a4a cloth`,`#d9d2b8 cloth`,`#c8505a cloth`],Nk=[`#ece8de cloth`,`#ece8de cloth`,`#e4dccb cloth`,`#dfe5e6 cloth`];function Pk(e){let{quad:t,panel:n,cap:r,sides:i,slab:a,box:o,tri:s,round:c,mark:l,axis:u,pen:d,height:f,finish:p}=e,m=[];m.pools=[];let h=m.shade={at:[],dark:[]},g=(e,t)=>{let n=d.part;d.part=e,t(),d.part=n},_=m.fine=[],v=e=>{let t=d.nook;_.push(()=>{d.nook=t,e(),d.nook=null})},y=([e,t],n)=>[e,n,t],b=e=>Math.max(...e.map(e=>f(...e))),x=e=>Math.min(...e.map(e=>f(...e)));function S(e,r,a,s,c,f=r-1){let p=c.floor||3.3,h=c.depth||1.7,_=r+s*p;g(`cast`,()=>i(c.foot||Ek,e,f,r+a*p));for(let i=0;i<e.length;i++){let{at:f,length:b}=u(e[i],e[(i+1)%e.length]),[x,S]=f(0,0),w=f(1,0)[0]-x,E=f(1,0)[1]-S;for(let e=0;e<b;e+=8)l(f(e,4),12,_+4);if(d.part=-w<-.05||E>.92?`far`:`plain`,a||C(f,b,r,c.foot===Ek?`#8a7858 plaster`:`#d8d2c2 plaster`),b<7){g(`cast`,()=>n(c.wall,f(0,0),f(b,0),r+a*p,_));for(let e=a;b>2.6&&e<s;e++){let t=r+e*p;n(Sk,f(b/2-.75,-.05),f(b/2+.75,-.05),t+.8,t+2.45),n(kk[e%4],f(b/2-.62,-.09),f(b/2+.62,-.09),t+.93,t+2.32),v(()=>{o(f,Sk,b/2,-.1,1.7,.2,t+.72,t+.8),n(Sk,f(b/2-.03,-.11),f(b/2+.03,-.11),t+.93,t+2.32)})}continue}let D=.55,O=Math.max(1,Math.round((b-2*D)/4.1)),k=(b-2*D)/O;g(`cast`,()=>{for(let[e,t]of[[0,D],[b-D,b]])n(c.wall,f(e,0),f(t,0),r+a*p,_)});for(let e=a;e<s;e++){let a=r+e*p,s=a+p-.26;n(c.slab,f(D,-.06),f(b-D,-.06),a+p-.28,a+p+.06),(e||c.rail!==`glass`)&&o(f,`#e4e6e4`,b/2,0,b-2*D,.08,a+.98,a+1.05);for(let r=0;r<O;r++){let l=D+r*k,u=k/2,_=_k(i,e,r),b=_k(e,r,i+7),x=a+.05,S=a+2.4;d.enter(f(l,0),w,E,s,k),t(Tk,y(f(l,0),a+.02),y(f(l,h),a+.02),y(f(l+k,h),a+.02),y(f(l+k,0),a+.02)),t(c.wall,y(f(l,0),s),y(f(l,h),s),y(f(l+k,h),s),y(f(l+k,0),s)),g(`cast`,()=>n(c.wall,f(l,h),f(l+k,h),a,a+p));for(let e of[l+.07,l+k-.07])n(c.wall,f(e,.05),f(e,h),a,s);n(Sk,f(l+.38,h-.04),f(l+k-.38,h-.04),x,S+.08);for(let[t,a,o]of[[0,l+.47,l+u-.035],[1,l+u+.035,l+k-.47]]){let s=_k(r,t,e+i*5),c=s<.34?0:s<.5?o-a:(o-a)*(.18+.3*_k(e,t,r)),l=t?o-c:a+c,u=b>.9&&t?`#0b1114`:kk[Math.floor(_*4)],d=Ak[Math.floor(b*4)];c<o-a&&n(u,f(t?a:l,h-.07),f(t?l:o,h-.07),x+.07,S),c&&n(d,f(t?l:a,h-.07),f(t?o:l,h-.07),x+.07,S)}m.push([f(l+.48,h-.1),f(l+k-.48,h-.1),x+.05,S]),v(()=>{n(`#c9c4b8`,f(l+u-.02,h-.1),f(l+u+.02,h-.1),x+.9,x+1.25);let s=(e,r,i,s)=>{let c=Math.cos(i),u=Math.sin(i),d=(t,n)=>f(l+e+t*c-n*u,r+t*u+n*c);o(d,s,0,0,.56,.54,a+.36,a+.44);for(let e of[-.24,.24])n(s,d(e,-.24),d(e,.24),a+.03,a+.62);t(s,y(d(-.27,.24),a+.44),y(d(.27,.24),a+.44),y(d(.27,.38),a+.98),y(d(-.27,.38),a+.98))},d=jk[Math.floor(_k(i,3)*2.99)+(_>.93)];if(_<.62&&(s(k*.24,h*.5,.5+b,d),o(f,d,l+k*.24+.75,h*.55,.42,.42,a+.46,a+.5),n(d,f(l+k*.24+.73,h*.55),f(l+k*.24+.77,h*.55),a+.03,a+.46)),_<.4&&s(k*.24+1.5,h*.5,-.6-b,d),_>.72&&_<.82&&(o(f,d,l+k*.55,h*.5,1.75,.62,a+.3,a+.38),t(Nk[r%4],y(f(l+k*.55-.85,h*.5-.3),a+.42),y(f(l+k*.55-.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5-.3),a+.42))),c.rail===`glass`&&b>.1&&b<.19){let i=l+k*(.2+.5*_);for(let t of[-.07,.07])n(Mk[(r+e)%5],f(i,t),f(i+.72,t),a+(t<0?.42:.6),a+1.08);t(Mk[(r+e)%5],y(f(i,-.07),a+1.08),y(f(i,.07),a+1.08),y(f(i+.72,.07),a+1.08),y(f(i+.72,-.07),a+1.08))}}),(e||c.rail!==`glass`)&&n(c.rail===`solid`?c.tint:c.tint+` rail`,f(l,0),f(l+k,0),a+.06,a+(c.rail===`solid`?.98:.96)),d.nook=null,c.plants&&_>.25&&v(()=>{for(let t=0;t<2;t++)T(f(l+k*(t+.5)/2,-.12),a+.85,.3,.45+.4*_k(i,e,r,t),9)})}for(let e=0;e<=O;e++){let t=D+e*k;c.fin&&e%4==0?o(f,c.fin,t,h/2-.15,.32,h+.3,a-.2,a+p):n(c.wall,f(t-.07,.05),f(t+.07,.05),a,s)}}}return d.part=`plain`,w(e,_,c),_}function C(e,t,r,i){let a=Math.floor(t/4.6),o=t/Math.max(1,a);for(let c=0;c<a;c++){let a=(c+.5)*o,l=Math.max(f(...e(a-1.5,-.5)),f(...e(a+1.5,-.5)));for(let t=r-3.3;t>l-.5;t-=3.3){n(i,e(a-1.7,-.05),e(a+1.7,-.05),t,t+2.75),n(`#1d2c33 glass`,e(a-1.45,-.09),e(a+1.45,-.09),t,t+2.1);for(let n=0;n<6;n++){let r=Math.PI*n/6,i=Math.PI*(n+1)/6;s(`#1d2c33 glass`,y(e(a,-.09),t+2.1),y(e(a+1.45*Math.cos(r),-.09),t+2.1+.5*Math.sin(r)),y(e(a+1.45*Math.cos(i),-.09),t+2.1+.5*Math.sin(i)))}}_k(a,t)>.25&&v(()=>T(e(a,-1),l-.2,.7+.6*_k(a,r),1+.7*_k(t,a),34))}}function w(e,i,{parapet:a=Ck,roof:o=Dk}){g(`cast`,()=>r(o,e,i+.05));for(let r=0;r<e.length;r++){let{at:o,length:s}=u(e[r],e[(r+1)%e.length]);n(a,o(0,0),o(s,0),i,i+.85),n(a,o(.3,.35),o(s-.3,.35),i,i+.85),t(a,y(o(0,0),i+.85),y(o(.3,.35),i+.85),y(o(s-.3,.35),i+.85),y(o(s,0),i+.85))}}function T([e,n],r,i,a,o){let s=_k(e,n)>.8?[`#b03a78 leaf`,`#c9508c leaf`]:null;for(let c=0;c<o;c++){let l=(c+.5)/o,u=c*2.39996+e,d=i*Math.sqrt(1-(l*1.7-.7)**2*.96)*(.75+.4*_k(e,c,n)),f=Math.min(.33,i*.5)*(.8+.5*_k(c,n)),p=[e+Math.cos(u)*d,r+a*l,n+Math.sin(u)*d],m=u+1.2*(_k(n,c)-.5),h=Math.cos(m),g=Math.sin(m),_=.15+.9*_k(c,e),v=[p[0]+h*f,p[1]+_*f,p[2]+g*f],y=[p[0]-g*f*.42,p[1]+f*.22,p[2]+h*f*.42],b=[p[0]+g*f*.42,p[1]+f*.18,p[2]-h*f*.42],x=[p[0]-h*f*.6,p[1]-.25*f,p[2]-g*f*.6],S=s&&l>.45&&c%3?s[c%2]:l<.3?`#2f4a22 leaf`:[`#3d5f2b leaf`,`#4c7434 leaf`,`#5b8440 leaf`][c%3];t(S,x,b,v,y)}}let E=(e,t,n)=>{let r=e.map(e=>e[0]),i=e.map(e=>e[1]),a=u([0,0],[1,0]).at;for(let s=0,c=0;s<n*9&&c<n;s++){let l=Math.min(...r)+_k(s,n)*(Math.max(...r)-Math.min(...r)),u=Math.min(...i)+_k(n,s,3)*(Math.max(...i)-Math.min(...i));[[-2,-2],[2,-2],[2,2],[-2,2]].some(([t,n])=>!gk(e,l+t,u+n))||(c++,o((e,t)=>a(l+e,u+t),c%5?`#c4c8c8`:Sk,0,0,c%5?1.5:3.6,c%5?1.1:3,t,t+(c%5?1:2.6),c%5?`#8f9696`:Dk))}};function D(e,n){let[r,i,,a]=e,o=u(r,i),s=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.sign((a[0]-r[0])*-(i[1]-r[1])+(a[1]-r[1])*(i[0]-r[0]));for(let e=0;e+1.7<s;e+=2.2)for(let r=0;r+5.8<o.length;r+=6){let i=(e,t,r)=>y(o.at(e,c*t),n+r);t(`#16233a glass`,i(r,e,.3),i(r+5.7,e,.3),i(r+5.7,e+1.7,.75),i(r,e+1.7,.75)),t(`#5d7190`,i(r,e+.82,.54),i(r+5.7,e+.82,.54),i(r+5.7,e+.88,.56),i(r,e+.88,.56))}}let O=e=>{for(let t=0;t<2;t++)e=e.flatMap((t,n)=>{let r=e[(n+1)%e.length];return[[t[0]*.75+r[0]*.25,t[1]*.75+r[1]*.25],[t[0]*.25+r[0]*.75,t[1]*.25+r[1]*.75]]});return e},k=e=>J.area(e.map(([e,t])=>({x:e,y:t})));function A(e,i){e=O(k(e)>0?e:[...e].reverse());let a=$O(e,-.5),o=$O(e,-1.3),s=e.length,c=i+.15,l=i+.04,d=$O(e,1.5);k(d)>.3*k(e)||(d=$O(e,.4));for(let r=0;r<s;r++){let u=(r+1)%s;t(`#e9e2d3 coping`,y(e[r],c),y(e[u],c),y(a[u],c),y(a[r],c)),n(`#d9d0bf`,a[r],a[u],i-.1,c),n(`#2f86a8 mosaic`,e[r],e[u],l-.05,c);let f=y(a[r],i+.02),p=y(a[u],i+.02),[m,g]=[o[r],o[u]].map(e=>y(e,i+.02));for(let[e,t]of[[f,.6],[m,0],[g,0],[f,.6],[g,0],[p,.6]])h.at.push(...e),h.dark.push(t);t(`#7ccfd2 water`,y(e[r],l),y(e[u],l),y(d[u],l),y(d[r],l),1,1,.55,.55)}r(`#7ccfd2 water`,d,l,.55),v(()=>{for(let n of[Math.floor(s*.2),Math.floor(s*.7)]){let{at:r}=u(e[n],e[(n+1)%s]);for(let e of[-.25,.25])for(let[n,i,a,o]of[[-.45,0,-.45,.75],[-.45,.75,-.2,.95],[-.2,.95,.12,.75],[.12,.75,.12,-.3]])for(let s of[-.022,.022])t(`#c3cace`,y(r(e-.022,n+s),c+i),y(r(e+.022,n+s),c+i),y(r(e+.022,a+s),c+o),y(r(e-.022,a+s),c+o))}}),m.pools.push([e,i])}function j(e,t,n,r,i){let a=(i,a)=>{let o=i*Math.PI/4;return y(e(Math.cos(o)*t*a,Math.sin(o)*n*a),r+.02)},o=(e,t)=>{h.at.push(...e),h.dark.push(t)};for(let e=0;e<8;e++){let t=a(e,.55),n=a(e+1,.55),r=a(e,1),s=a(e+1,1);for(let[e,c]of[[a(0,0),i],[t,i*.8],[n,i*.8],[t,i*.8],[r,0],[s,0],[t,i*.8],[s,0],[n,i*.8]])o(e,c)}}function M(e,n,r,i,o){let l=.86+.16*o,u=1.5,d=n+2.82,f=n+2.2,p=(t,n,r)=>y(e(n*Math.cos(t),n*Math.sin(t)),r);if(v(()=>{a(`#d9d2c4`,c(e,0,0,.021,5),n,d+.12),a(`#8f8a80`,c(e,0,0,.34,8),n,n+.09)}),o>.9)for(let e=0;e<6;e++){let t=e*Math.PI/3,a=t+Math.PI/3;s(e%2?r:i,p(t,.17,n+1.15),p(a,.17,n+1.15),p(t,.03,d)),s(e%2?r:i,p(a,.17,n+1.15),p(a,.03,d),p(t,.03,d))}else{for(let e=0;e<8;e++){let a=e*Math.PI/4,o=a+Math.PI/8,c=a+Math.PI/4,m=e%2?r:i,h=p(a,.001,d),_=d-.36,y=p(a,u*.55,_),b=p(o,u*.5,_-.06),x=p(c,u*.55,_),S=p(a,u,f),C=p(o,u*.915,f+.055),w=p(c,u,f),T=l,E=l*.9;g(`cast`,()=>{s(m,h,y,b,T,T,E),s(m,h,b,x,T,E,T),t(m,y,S,C,b,T,T,E,E),t(m,b,C,w,x,E,E,T,T)}),v(()=>{let e=(e,t,n,r)=>p(e,t*1.004,n-r);t(m,S,e(a,u,f,.17),e(o,u*.915,f+.055,.2),C,T,.9,.9,E),t(m,C,e(o,u*.915,f+.055,.2),e(c,u,f,.17),w,E,.9,.9,T);let r=.012;t(`#cfc8ba`,p(a-r,.05,n+1.75),p(a+r,.05,n+1.75),p(a+r/2,u*.55,_-.03),p(a-r/2,u*.55,_-.03)),t(`#cfc8ba`,p(a-.02,.2,d-.15),p(a+.02,.2,d-.15),p(a+.008,u,f-.005),p(a-.008,u,f-.005))})}s(r,p(0,.22,d+.02),p(2.09,.22,d+.02),p(1,.001,d+.16)),s(r,p(2.09,.22,d+.02),p(4.19,.22,d+.02),p(1,.001,d+.16)),s(r,p(4.19,.22,d+.02),p(6.28,.22,d+.02),p(1,.001,d+.16))}}function ee(e,r,i){let a=[.12,.5,.72,.95][Math.floor(i*4)],s=Nk[Math.floor(i*37)%4],c=`#8b6a4b wood`,l=Math.cos(a),u=Math.sin(a),d=(e,t)=>[.32+e*l-t*u,r+.34+e*u+t*l];v(()=>{for(let t of[-.32,.32]){o(e,c,t,-.12,.05,1.95,r+.24,r+.31);for(let n of[-.98,.74])o(e,c,t,n,.055,.055,r,r+.24)}if(o(e,c,0,-1.08,.64,.05,r+.24,r+.31),o(e,c,0,.84,.64,.05,r+.24,r+.31),i>.55){let a=Mk[Math.floor(i*91)%5];t(a,y(e(-.33,-1.05),r+.435),y(e(.33,-1.05),r+.435),y(e(.33,.1),r+.435),y(e(-.33,.1),r+.435));for(let t of[-.335,.335])n(a,e(t,-1.05),e(t,.1),r+.3,r+.435)}}),o(e,s,0,-.76,.6,.63,r+.31,r+.42),o(e,s,0,-.1,.6,.65,r+.31,r+.42);let f=(t,n,r)=>{let[i,a]=d(n,r);return y(e(t,i),a)};for(let[e,n,r,i]of[[-.05,.68,.1,.3],[.46,.66,.17,.24]]){t(s,f(-i,e,r),f(i,e,r),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,n,-.01),f(-i,n,-.01),.6,.6,.6,.6),t(s,f(-i,n,-.01),f(i,n,-.01),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,e,r),f(-i,e,r));for(let a of[-i,i])t(s,f(a,e,-.01),f(a,n,-.01),f(a,n,r),f(a,e,r),.9,.9,.9,.9)}}function N(e,t,n,r,i=`#efebe0 cloth`,o=4.2,s=t===void 0?null:Tk){let l=e.map(e=>e[0]),u=e.map(e=>e[1]);for(let s=Math.min(...l)+1.5,d=0;s<Math.max(...l);s+=o,d++)for(let l=Math.min(...u)+1.5,p=0;l<Math.max(...u);l+=o,p++){let o=s+_k(d,p)*.9,u=l+_k(p,d,5)*.9,m=(t,r)=>gk(e,t,r)&&!n.some(e=>gk(e,t,r)),h=_k(d,p,11);if(![[-1.75,-1.75],[1.75,-1.75],[1.75,1.75],[-1.75,1.75]].every(([e,t])=>m(o+e,u+t)))continue;let g=t??f(o,u)+.03,_=(e,t,n)=>{let i=Math.cos(e),a=Math.sin(e),s=o+t*Math.cos(r)-n*Math.sin(r),c=u+t*Math.sin(r)+n*Math.cos(r);return(e,t)=>[s+e*i-t*a,c+e*a+t*i]};h>.08&&j(_(0,0,.1),2.4,2.4,g,.38),h>.08&&M(_(r+h*6,0,.1),g,i,i.startsWith(`#efebe0`)?`#e6e0d1 cloth`:`#efebe0 cloth`,_k(p,d,3));for(let e of[-.92,.92]){let t=_k(d,p,e),n=_(r+(t-.5)*.34,e,(_k(p,e,d)-.5)*.35);t>.93||(j(n,.85,1.45,g,.6),ee(n,g,_k(e,d,p)))}h>.35&&v(()=>{let e=_(r,0,-.45);a(`#d8cfbd wood`,c(e,0,0,.23,7),g+.4,g+.44),a(`#8b6a4b wood`,c(e,0,0,.04,4),g,g+.4),h>.6&&a(h>.8?`#e2742f`:`#bfe0dc`,c(e,.07,.05,.035,5),g+.44,g+.58)})}}function P(e,t,r=3.4){let i=e.map(e=>e[0]),a=e.map(e=>e[1]);v(()=>{for(let s=Math.min(...i)+1.6,c=0;s<Math.max(...i);s+=r,c++)for(let i=Math.min(...a)+1.6,l=0;i<Math.max(...a);i+=r,l++){if(![[-1.2,0],[1.2,0],[0,1.2],[0,-1.2]].every(([t,n])=>gk(e,s+t,i+n)))continue;let r=_k(c,l)*3,a=(e,t)=>[s+e*Math.cos(r)-t*Math.sin(r),i+e*Math.sin(r)+t*Math.cos(r)];o(a,`#8b6a4b wood`,0,0,.85,.85,t+.7,t+.75),o(a,`#4d4a45`,0,0,.08,.08,t,t+.7);for(let e=0;e<4;e++){let r=e*Math.PI/2+.3*(_k(e,c,l)-.5),i=(e,t)=>a(Math.cos(r)*(.78+t)-Math.sin(r)*e,Math.sin(r)*(.78+t)+Math.cos(r)*e);o(i,`#e6ddca`,0,0,.44,.44,t+.42,t+.47),n(`#e6ddca`,i(-.22,.22),i(.22,.22),t,t+.92);for(let e of[-.2,.2])n(`#e6ddca`,i(e,-.2),i(e,-.16),t,t+.42)}}})}function te(e,n,r,i){let{at:a,length:s}=u(e,n),c=Math.max(1,Math.round(s/2.2)),l=e=>r+(i-r)*e/s;for(let e=0;e<c;e++){let n=e*s/c,r=(e+1)*s/c,i=(e,i,o=.07)=>t(Sk,y(a(n,0),l(n)+e),y(a(n,0),l(n)+e+o),y(a(r,0),l(r)+i+o),y(a(r,0),l(r)+i));o(a,Sk,n,0,.12,.12,l(n),l(n)+1.1),i(1,1,.09),i(.12,.95),i(.95,.12)}}let ne=(e,t,n=Tk)=>g(`cast`,()=>a(Ek,e,x(e)-1.5,t,n)),[re,ie,F,I,ae,oe]=It.hotels,se=(e,t)=>n=>n.reduce((n,r)=>Math.hypot(r[0]-e,r[1]-t)<Math.hypot(n[0]-e,n[1]-t)?r:n),ce=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(se(e[n],e[n+1])(re));return J.area(t.map(([e,t])=>({x:e,y:t})))>0==J.area(re.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},L=ce(-1335.1,-97.6,-1334.8,-100.4,-1287.7,-114.3,-1291.3,-130.6,-1268.4,-136.4,-1247.8,-56.3,-1275.4,-51.9,-1285.5,-92.2,-1339,-79.6),R=ce(-1375.7,-82.7,-1335.1,-97.6,-1339,-79.6,-1340.9,-86,-1377,-74.4,-1410.5,-47,-1416.7,-54.6),z=S(L,b(L)+.35,0,10,{wall:Ck,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#a9d2d4`,foot:wk},x(L)-1);E(L,z+.05,22);for(let[e,t,n,r]of[[1125,455,34,40],[935,545,36,34],[995,525,34,34],[1150,550,32,34]])o((n,r)=>[-1560+e/4+n,-220+t/4+r],Ck,0,0,n/4,r/4,z,z+3.2,Dk);let le=b(R)+.3;g(`cast`,()=>a(wk,R,x(R)-1,le+6.8,Tk));for(let e=0;e<R.length;e++){let{at:t,length:r}=u(R[e],R[(e+1)%R.length]),i=Math.max(1,Math.round(r/4.4)),a=r/i,o=le;if(C(t,r,o,`#d99a5b plaster`),n(Sk,t(0,-.12),t(r,-.12),o+6.5,o+6.95),n(Sk,t(0,-.12),t(r,-.12),o+3.2,o+3.5),r>3)for(let r=0;r<i;r++)for(let i of[0,3.4]){let c=(r+.5)*a,l=Math.min(1.6,a/2-.4),u=o+i+1.55,d=(e,r,i,a)=>{n(e,t(c-r,i),t(c+r,i),a,u);for(let n=0;n<8;n++){let a=Math.PI*n/8,o=Math.PI*(n+1)/8;s(e,y(t(c,i),u),y(t(c+r*Math.cos(a),i),u+r*.85*Math.sin(a)),y(t(c+r*Math.cos(o),i),u+r*.85*Math.sin(o)))}};d(`#e08a45 plaster`,l,-.06,o+i+.05),d(kk[(r+e)%4],l-.28,-.1,o+i+.05),i&&(n(`#b9d3bd`,t(c-l,-.2),t(c+l,-.2),o+i+.1,o+i+.95),n(Sk,t(c-l,-.22),t(c+l,-.22),o+i+.95,o+i+1.05)),m.push([t(c-l+.4,-.13),t(c+l-.4,-.13),o+i+.1,u])}n(`#b9d3bd`,t(0,.15),t(r,.15),o+6.8,o+7.75),n(Sk,t(0,.13),t(r,.13),o+7.75,o+7.88)}E(ie,S(ie,b(ie)+.35,0,5,{wall:Ck,slab:`#fbfaf6 plaster`,rail:`solid`,tint:`#fbfaf5 plaster`,plants:!0,roof:`#8d948f roof`,foot:Ck,depth:1.9},x(ie)-1)+.05,26);let B=b(F)+.3,V=B+5;g(`cast`,()=>a(wk,F,x(F)-1,V,`#66793f leaf`));for(let e=0;e<F.length;e++){let{at:r,length:i}=u(F[e],F[(e+1)%F.length]);for(let a=.6;a+3.4<i;a+=4)n(kk[Math.floor(a)%4],r(a,-.06),r(a+3.2,-.06),B+.2,B+3.2),n([`#c9502f cloth`,`#2f8a86 cloth`,`#e2a32c cloth`][Math.floor(_k(e,a)*3)],r(a-.1,-.9),r(a+3.3,-.9),B+3.2,B+3.75),t(Sk,y(r(a-.1,0),B+3.9),y(r(a-.1,-.9),B+3.75),y(r(a+3.3,-.9),B+3.75),y(r(a+3.3,0),B+3.9));n(Sk,r(0,0),r(i,0),V,V+.5),i>3&&te(r(0,.1),r(i,.1),V+.3,V+.3)}E(ae,S(ae,b(ae)+.35,0,6,{wall:Ck,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#7fc0dd`,fin:`#d8552e plaster`,roof:`#6b7177 roof`,foot:Ck},x(ae)-1)+.05,12);let ue=It.pools[2],de=vk.roof;a(Sk,de,V,V+.28,Tk),A(ue,V+.28),N(de,V+.28,[$O(ue,k(ue)>0?-.6:.6)],.4,void 0,3.8),a(`#8a6a4c`,mk(1455,828,1478,818,1520,842,1566,902,1535,942,1498,902,1468,868),V,V+.5,Ok);{let[e,t]=hk(1686,985)[0],r=c((n,r)=>[e+n,t+r],0,0,4.2,12);for(let n=0;n<12;n++)s(n%2?`#a8392f seam`:`#b9483c seam`,y(r[n],V+3),y(r[(n+1)%12],V+3),y([e,t],V+4.6));for(let e=0;e<12;e+=2)n(Sk,r[e],[r[e][0]+.15,r[e][1]+.15],V,V+3)}let H=b(I)+.3;g(`cast`,()=>a(`#d9ccb4 plaster`,I,x(I)-1,H+7,`#e3e1da roof`));for(let e=0;e<I.length;e++){let{at:r,length:i}=u(I[e],I[(e+1)%I.length]);for(let e=0;e<i;e+=10)l(r(e,3),14,H+9);n(Sk,r(0,-.1),r(i,-.1),H+6.5,H+7.4);for(let e=1;e+4<i;e+=5)n(kk[Math.floor(e/5)%4],r(e,-.05),r(e+3.6,-.05),H+.2,H+3),n(`#a8332b cloth`,r(e-.2,-1.2),r(e+3.8,-1.2),H+3,H+3.7),t(`#c14a3d cloth`,y(r(e-.2,0),H+4.1),y(r(e-.2,-1.2),H+3.7),y(r(e+3.8,-1.2),H+3.7),y(r(e+3.8,0),H+4.1))}let fe=u(I[0],I[1]);o(fe.at,`#7c2c2c`,fe.length/2,-3,24,7,H+4.8,H+5.6,`#f6bf44`);for(let e of[-10,-6,6,10])o(fe.at,Sk,fe.length/2+e,-5.6,.65,.65,H-1,H+4.8);let U=b(oe)+.35,pe={wall:wk,slab:`#f4efe3 plaster`,rail:`glass`,tint:`#9cc9cb`,foot:Ek,floor:3.4},me=S(oe,U,0,4,pe,x(oe)-1),W=mk(430,754,560,667,613,745,601,753,617,776,670,742,680,735,711,781,646,824,664,849,528,939),he=S(W,U,4,6,pe,me);E(W,he+.05,9),D(mk(496,800,602,736,624,772,518,836),he+.05),D(mk(196,975,262,934,290,975,222,1018),me+.05),D(mk(302,905,384,856,400,880,318,930),me+.05);let ge=It.pools[0],_e=mk(722,630,745,605,790,600,798,622,770,645,735,652),ve=mk(952,604,985,600,1e3,622,994,650,965,657,950,640),ye=vk.swim,be=vk.sonesta,G=Math.max(b(be),b(ge))+.15;ne(be,G);for(let e of[ge,_e,ve])A(e,G);N(be,G,[ge,_e,ve].map(e=>$O(e,k(e)>0?-.6:.6)),.9),o(((e,t)=>(e,t)=>[-1356.25+e,-81.25+t])(815,555),`#d9d2c2`,0,0,4,4,G,G+5.5,`#2b8fb0`);for(let[e,n,r,i,o,s]of[[`#e2572f`,805,560,765,612,1.6],[`#f0b323`,825,565,782,618,-1.4],[`#2aa39b`,830,545,850,592,1.9]]){let[l,f]=hk(n,r,i,o),p=u(l,f),m=.62,h=e=>{let t=e/22;return y(p.at(t*p.length,s*Math.sin(t*Math.PI*2)*(1-t*.5)),G+1.15+4.9*(1-t)**1.4)},_=Array.from({length:23},(e,t)=>{let n=h(t),r=h(t+.01),i=r[0]-n[0],a=r[2]-n[2],o=Math.hypot(i,a),s=-a/o,c=i/o;return Array.from({length:11},(e,t)=>{let r=t/10*Math.PI*2,i=[s*Math.sin(r),-Math.cos(r),c*Math.sin(r)];return{n:i,at:e=>[n[0]+i[0]*e,n[1]+i[1]*e,n[2]+i[2]*e]}})});g(`cast`,()=>{for(let n=0;n<22;n++)for(let r=0;r<10;r++){if(n>17&&r>2&&r<7)continue;let[i,a,o,s]=[_[n][r],_[n][r+1],_[n+1][r+1],_[n+1][r]];if(t(e,i.at(m),a.at(m),o.at(m),s.at(m)),d.bend(i.n,a.n,o.n,s.n),n%4==0&&n)for(let[e,n]of[[m,0],[.71,1]]){let r=t=>[t[0]+(s.at(e)[0]-i.at(e)[0])*.12,t[1]+(s.at(e)[1]-i.at(e)[1])*.12,t[2]+(s.at(e)[2]-i.at(e)[2])*.12];n?t(`#e9e6dc`,i.at(e),a.at(e),r(a.at(e)),r(i.at(e))):t(`#e9e6dc`,i.at(m),a.at(m),a.at(.71),i.at(.71))}}});for(let e of[4,9,14]){let[t,n,r]=h(e);a(`#cfd3d2`,c((e,n)=>[t+e,r+n],0,0,.09,6),G,n-m)}}A(ye,b(ye)+.3);let xe=It.pools[1],K=vk.plage,Se=b(K)+.15;ne(K,Se),A(xe,Se),N(K,Se,[$O(xe,k(xe)>0?-.6:.6)],1.2,`#3f74a8 cloth`,3.6);let Ce=mk(418,1005,440,985,468,982,485,998,480,1022,455,1040,428,1040,418,1025),q=vk.point,we=b(q)+.15;ne(q,we),A(Ce,we),N(q,we,[$O(Ce,k(Ce)>0?-.6:.6)],.3,void 0,3.8);let{edge:Te,sun:Y}=vk,Ee=Math.max(b(Te),b(Y))+.15;ne(Y,Ee,`#dccfb2 paving`),ne(Te,Ee),A(Te,Ee),N(Y,Ee,[],.2,void 0,3.6,`#dccfb2 paving`);for(let e of[vk.tents,vk.bar,mk(385,1085,470,1055,530,1045,525,1068,400,1102)]){let t=b(e)+.3;g(`cast`,()=>a(Sk,e,t+4,t+4.5,`#e9e7e0 roof`)),r(Ok,e,t+3.98);for(let n of e)l(n,10,t+6);for(let n=0;n<e.length;n++){let{at:r,length:i}=u(e[n],e[(n+1)%e.length]);for(let e=.4;e<i;e+=5)o(r,Sk,e,.5,.3,.3,t-2,t+4);i>9&&te(r(.3,.2),r(i-.3,.2),t,t)}ne(e,t,Ok),P(e,t)}for(let e of It.maho){let t=b(e)+.3,r=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length],[0,0]);g(`cast`,()=>i(wk,e,x(e)-1,t+4.2));for(let i=0;i<e.length;i++){let a=e[i],c=e[(i+1)%e.length],{at:l,length:d}=u(a,c),f=e=>y([r[0]+(e[0]-r[0])*1.08,r[1]+(e[1]-r[1])*1.08],t+4.1);s(i%2?`#6f9a7e seam`:`#74a083 seam`,f(a),f(c),y(r,t+8.6));for(let e=.8;e+2.4<d;e+=3.2){n(Sk,l(e-.1,-.05),l(e+2.2,-.05),t+.1,t+3),n(kk[i%4],l(e,-.09),l(e+2.1,-.09),t+.2,t+2.9);for(let r of[.7,1.4])n(Sk,l(e+r-.03,-.11),l(e+r+.03,-.11),t+.2,t+2.9);o(l,Sk,e+1.05,-.12,2.5,.24,t+.02,t+.1)}}l(r,14,t+10)}let De=hk(135,1098,200,1128,236,1160,300,1146,385,1108,500,1096,548,1098,600,1056,640,998,700,982,800,982,880,964,945,958),X=De.map(e=>Math.max(f(...e)+.8,3));for(let e=1;e<De.length;e++){let n=De[e-1],r=De[e],{at:i,length:a}=u(n,r),o=Math.ceil(a/3),s=t=>X[e-1]+(X[e]-X[e-1])*t/a;for(let e=0;e<o;e++){let n=e*a/o,r=(e+1)*a/o;t(Ek,y(i(n,0),-.5),y(i(n,0),s(n)),y(i(r,0),s(r)),y(i(r,0),-.5))}for(let n of[-.3,.3])t(`#e0d6c2`,y(i(0,n),X[e-1]+.12),y(i(0,n-.25*n),X[e-1]),y(i(a,n-.25*n),X[e]),y(i(a,n),X[e]+.12));t(`#e0d6c2 coping`,y(i(0,-.3),X[e-1]+.12),y(i(0,.3),X[e-1]+.12),y(i(a,.3),X[e]+.12),y(i(a,-.3),X[e]+.12)),te(n,r,X[e-1]+.1,X[e]+.1)}function Oe(e,n,r,i){for(let a=1;a<e.length;a++){let{at:o,length:s}=u(e[a-1],e[a]),c=Math.ceil(s/2.5),l=e=>Math.max(f(...o(e,-n/2)),f(...o(e,0)),f(...o(e,n/2)))+.12;for(let e=0;e<c;e++){let u=e*s/c-(e?0:n*.2),d=(e+1)*s/c+(e===c-1?n*.2:0),f=r[Math.floor(_k(a,e,n)*r.length)];t(f,y(o(u,-n/2),l(u)),y(o(u,n/2),l(u)),y(o(d,n/2),l(d)),y(o(d,-n/2),l(d)));for(let e of[-1,1])t(i,y(o(u,e*n/2),l(u)-.3),y(o(u,e*n/2),l(u)+.1),y(o(d,e*n/2),l(d)+.1),y(o(d,e*n/2),l(d)-.3))}}}let ke=[`#a67c68 brick`],Ae=[`#b5ad9f paving`];return Oe(hk(842,752,905,746,945,736,980,726,1020,716,1080,706,1155,693,1185,690),4.4,ke,`#d9cdb9`),Oe([...Array(13)].map((e,t)=>hk(725+74*Math.cos(t*Math.PI/6),776+66*Math.sin(t*Math.PI/6))[0]),5,Ae,`#ddd6c8`),Oe(hk(797,762,842,752),5,Ae,`#ddd6c8`),Oe(hk(692,882,730,858,768,832,806,800,836,764),2,Ae,`#ddd6c8`),Oe(hk(960,905,1020,922,1060,930,1098,924,1115,960),1.8,Ae,`#ddd6c8`),N(mk(757,905,830,896,880,912,880,950,830,962,772,972),void 0,[],.3,void 0,4.4),N(mk(1010,942,1052,934,1100,975,1104,1060,1060,1062,1022,1e3),void 0,[],-.7,`#6f86bd cloth`,4.6),p(`Maho resorts`,3200),m}var Fk=e=>new URL(Object.assign({"./tex/bark-n.webp":$a,"./tex/bark.webp":eo,"./tex/canopy.webp":to,"./tex/cumulus.webp":no,"./tex/detail.webp":ro,"./tex/env.webp":io,"./tex/facade-m.webp":ao,"./tex/facade-n.webp":oo,"./tex/facade.webp":so,"./tex/sand.webp":co,"./tex/sky.webp":lo,"./tex/veg.webp":uo,"./tex/water.webp":fo,"./tex/waves.webp":po})[`./tex/${e}.webp`],import.meta.url).href,[Ik,Lk]=GD.size,Rk=[[50,230,1500],[60,220,700],[75,330,1700],[75,330,1700],[50,180,600],[60,220,900]],zk=[6,4,7.5,9,2.5,4.5],Bk=2200,Vk=e=>e.toFixed(1),Hk={KINDS:KD.length,SIZE:`vec2(${Vk(Ik)}, ${Vk(Lk)})`,FROM:Vk(GD.from),SIDE:Vk(GD.side),ABOVE:Vk(GD.above),WOODS:Vk(Bk)},Uk=-.1,Wk=.006,Gk=`
  #ifdef PATCH
  ${Tn} varying float vSun;
  #endif
  attribute vec4 iA, iB;                // x, y, z, scale; yaw, species, seed, fade (negative = the incoming half of a dissolve)
  attribute float part, along, tip, shade; attribute vec3 mid;
  uniform float clock; uniform vec3 eye, sunDir; uniform vec4 shape[KINDS], board[KINDS], cellA[KINDS];
  #ifdef DEPTH
  uniform vec4 window;                  // the shadow window: x, z of its centre and the radius that holds it
  #endif
  uniform vec2 span;                    // Fly mode's patches: metres where cards give way to billboards, and where trees end
  varying vec2 vUv; varying vec3 vN, vWorld, vTint; varying float vPart, vFade, vShade, vSeed, vSp, vBehind; varying float vFogDepth;
  float luck(float k){ return fract(iB.z * k + iA.x * .37); }
  void main(){
    float seed = iB.z, sc = iA.w * mix(.86, 1.18, fract(seed * 5.7)), phase = seed * 6.2832, sunk = iB.w;
    int sp = int(iB.y + .5);
    vSp = iB.y; vSeed = seed; vFade = iB.w; vPart = part; vShade = shade; vUv = uv;
    #ifdef PATCH
    // A patch is planted once and never touched again: its level of detail is decided here, not on the processor.
    float away = distance(iA.xyz, eye), left = clamp((span.x * (.9 + .1 * luck(3.3)) + .5 - away), 0., 1.);
    bool gone;
    if (part > 2.5) { vFade = left > 0. ? -left : 1.; float last = span.y * (.62 + .38 * fract(seed * 7.31)); sc *= 1. - smoothstep(last * .92, last, away); gone = left >= 1. || away > last; }  // the forest thins out, no hard line
    else { vFade = left; gone = left <= 0.; }
    if (gone) { gl_Position = vec4(2., 2., 2., 1.); return; }
    #endif
    // The gust reaches neighbouring trunks in sequence. Individual fronds answer faster.
    float gust = .68 + .32 * sin(clock * .62 + iA.x * .074 + iA.z * .046);
    float sway = (sin(clock * 1.15 + phase) * .6 + sin(clock * 1.93 + phase * 1.7) * .4) * gust;
    vec2 wind = vec2(-.85, -.53);        // the trades blow from the east north east
    mat2 R = mat2(cos(iB.x), sin(iB.x), -sin(iB.x), cos(iB.x));
    vec3 local, n = normal, world;
    // The measure of this tree, the same for the model and for its picture.
    vec4 sh = shape[sp]; float age = fract(seed * 7.13); vec2 lean = vec2(0.);
    bool frond = sp == 0 || sp == 6;
    if (frond) {
      sc = min(sc, 1.);
      sh.z = sp == 6 ? 7.4 + 1.4 * age : 7.2 * mix(.7, 1.18, age);
      lean = sp == 6 ? vec2(.12, 0.) : (seed < .333 ? vec2(.9, 0.) : seed < .667 ? vec2(2.5, 0.) : vec2(1.5, -.48)) * (.55 + .9 * fract(seed * 3.7));
    } else {
      // Sea grape and buttonwood-like scrub branch low.
      if (sp == 1 || sp == 4) sh.yz *= vec2(.72 + .53 * age, .43 + .55 * age);
      if (sp == 2 || sp == 10) sh.z *= .6 + .7 * age;
      // Few trunks stand plumb. The crown goes with its trunk, on the model and on its picture.
      if (sp != 9) lean = vec2(sin(seed * 29.), cos(seed * 29.)) * fract(seed * 3.1) * .14 * (sh.z + sh.y);
    }
    #ifdef PATCH
    float close = 1. + .35 * smoothstep(.3, 1., sunk);  // in the forest the crowns reach into each other
    // One crown is broad and flat, the next narrow and tall: full round ones everywhere look stamped.
    bool free = sp == 2 || sp == 3 || sp == 7 || sp == 10;
    vec2 form = free ? vec2(.86 + .4 * luck(29.1), .72 + .62 * luck(61.7)) : vec2(1.);
    if (part < 2.5) sh.xy *= form;
    #else
    float close = 1.;
    #endif
    if (part > 2.5) {
      vec4 b = board[sp];                 // its first picture, how many shapes, metres across, metres up to the middle of the crown
      float s = b.z * sc, y = position.y, wide = (.88 + .24 * luck(29.1)) * close, high = sp == 1 || sp == 4 ? .72 + .53 * age : frond ? 1. : .9 + .2 * luck(61.7);
      vec3 base = iA.xyz + vec3(0., -.15, 0.);
      #ifdef PATCH
      if (free) { wide = form.x * close; high = form.y; }
      #endif
      #ifndef PATCH
      float reach = iB.x > 50. ? WOODS * .45 : WOODS;  // a tree that stands alone is a dark speck on the slope long before a wood is
      s *= 1. - smoothstep(reach * .8, reach, distance(base, eye));
      #endif
      #ifdef PATCH
      if (!frond) base.y -= sh.z * .8 * sunk * sc;
      #endif
      float middle = (frond ? sh.z : sh.z + shape[sp].y * .8 * high) * sc;
      vec3 crown = base + vec3(R[0].x * lean.x + R[1].x * lean.y, middle / sc, R[0].y * lean.x + R[1].y * lean.y) * sc;
      vec2 f = normalize(eye.xz - base.xz + 1e-4); vec3 right = vec3(f.y, 0., -f.x), to = normalize(eye - crown);
      bool above = to.y > .32 + .1 * luck(11.9);
      if (above) {
        vec3 up = normalize(vec3(0., 1., 0.) - to * to.y);
        world = crown + right * position.x * s * wide + up * (y - .5) * s * high * mix(1., close, .7);
        n = normalize(to * .45 + right * position.x * 1.5 + up * (y - .5) * 1.5 + vec3(0., .35, 0.));
        vShade = mix(.5, .94, smoothstep(.05, .8, y));
      } else {
        // Its foot on the ground, its crown where the model has it. Seen from somewhat above, the depth of a wide crown adds to its height.
        #ifdef PATCH
        if (!frond && to.y > 0.) high *= mix(1., close, .5) * (sqrt(1. - to.y * to.y) + to.y * min(shape[sp].x / shape[sp].y, 2.2));
        #endif
        world = (y > 0. ? crown + vec3(0., (y * b.z - b.w) * high * sc, 0.) : base) + right * position.x * s * wide;
        float up = y * b.z / b.w - 1.;
        n = normalize(vec3(f.x, .12, f.y) * .55 + right * position.x * 1.5 + vec3(0., up * 1.4, 0.));
        vShade = mix(.5, 1., smoothstep(-.6, .5, up));
      }
      world.xz += wind * sway * .05 * y * s * .2;
      float cell = b.x + floor(luck(43.7) * b.y) + (above ? ABOVE : 0.);
      vUv = vec2(luck(17.3) < .5 ? uv.x : 1. - uv.x, uv.y);
      vUv = (vec2(mod(cell, 8.), floor(cell / 8.)) * SIDE + vec2(0., FROM) + mix(vec2(1.), vec2(SIDE - 1.), vUv)) / SIZE;
    } else {
    #ifdef PALM
      float Hs = sh.z; int v = sp == 6 ? 3 : int(floor(seed * 3.));
      float curve = v == 0 ? 1.8 : v == 2 ? 2.2 : 1.5;
      float t = part < .5 ? along : 1.;
      // No two heads alike: one stands up, the next hangs, and each is longer one way than the other.
      vec3 head = position * (sp == 6 ? vec3(.86, .74, .86) : vec3(.86 + .28 * fract(seed * 11.), 1., 1.14 - .28 * fract(seed * 19.)));
      head.y += (fract(seed * 29.) - .6) * .24 * length(head.xz);
      local = part < .5 ? vec3(position.x, along * Hs, position.z) : head + vec3(0., Hs, 0.);
      local.x += lean.x * pow(t, curve); local.z -= lean.y / .959 * sin(t * 5.) * t;  // at the head: lean, as on the picture
      float flutter = tip * tip;
      local += vec3(sin(clock * 3.1 + phase + position.x * 1.7) * .1, sin(clock * 2.3 + phase * 2. + position.z * 1.3) * .18, sin(clock * 2.7 + phase + position.y) * .1) * flutter * gust;
      world = vec3((R * local.xz).x, local.y, (R * local.xz).y);
      n = vec3((R * n.xz).x, n.y, (R * n.xz).y);
      world.xz += wind * sway * (.28 * t * t * Hs / 7.2 + .12 * flutter);
      world = iA.xyz + vec3(0., -.15, 0.) + world * sc;
    #else
      // A trunk bends to one side on its way up and is back under the crown, which may lean.
      vec2 bend = vec2(sin(seed * 41.), cos(seed * 41.)) * (.05 + .06 * age) * (sh.z + sh.y);
      if (part < .5) {
        float top = sh.z + sh.y * .86, up = along;
        local = vec3(position.x * sh.w, along * top, position.z * sh.w);
        #ifndef PATCH
        if (part < -.5) {  // a limb leaves the trunk where that stands and reaches out into the crown
          local.y = mix(sh.z * .7, sh.z + sh.y, along); up = min(local.y / top, 1.);
          local.xz += vec2(cos(position.y), sin(position.y)) * along * sh.x * .56;
        }
        #endif
        local.xz += bend * sin(up * 3.1416) + lean * up;
        #ifdef PATCH
        if (part < -.5) local = position;  // a rock
        #endif
      }
      else {
        // The crown takes the measure of its kind, its sprays only part of it: on a wide, flat tree they would be drawn out sideways, and every leaf with them.
        float even = pow(sh.y / sh.x, .32);
        // No two crowns alike: in every tree each spray, as a whole, sits somewhere else.
        vec3 stray = sin(mid * vec3(7., 9., 8.) + mid.zxy * 5. + seed * vec3(40., 23., 31.));
        local = (mid + stray * .12) * vec3(sh.x, sh.y, sh.x) + vec3(0., sh.z + sh.y * .8, 0.);
        local.xz *= vec2(.88 + .28 * seed, 1.08 - .21 * seed) * close;
        local += (position - mid) * vec3(sh.x * even, sh.y / even, sh.x * even) * sqrt(close);
        local.y += local.x * (seed - .5) * .45;
        local.xz += lean;
        vShade *= .94 + .1 * stray.y;
        n = normalize(n * vec3(sh.y, sh.x, sh.y));
        #ifdef PATCH
        float stir = .05 * (1. - .85 * smoothstep(8., 35., away));  // pictures that are added up would smear leaves this small
        #else
        const float stir = .05;
        #endif
        local += vec3(sin(clock * 2.9 + phase + position.x * 6.), sin(clock * 2.2 + position.z * 5.), sin(clock * 2.6 + phase + position.y * 4.)) * stir * sh.y * gust;
      }
      world = vec3((R * local.xz).x, local.y, (R * local.xz).y);
      n = vec3((R * n.xz).x, n.y, (R * n.xz).y);
      #ifdef PATCH
      sway *= 1. - .9 * smoothstep(4., 30., away);  // the same for the whole crown
      #endif
      world.xz += wind * sway * .065 * sh.y * (part < .5 ? along * along : 1.);
      world = iA.xyz + vec3(0., -.15, 0.) + world * sc;
      #ifdef PATCH
      world.y -= sh.z * .8 * sunk * sc;
      #endif
    #endif
      #ifdef PATCH
      bool wood = part < .5 && part > -.5;  // -1 is a rock here, elsewhere a limb
      #else
      bool wood = part < .5;
      #endif
      if (wood) vUv = vec2(uv.x + along * (seed - .5) * 1.6, uv.y * (frond ? 1. : .45) + seed * 3.);  // the grain winds round the trunk
      if (part > .5 && part < 1.5) {
        #ifdef PALM
          vUv = uv;
        #else
          vec4 c = cellA[sp]; vUv = c.xy + uv * c.zw;
        #endif
      }
    }
    vN = n; vWorld = world;
    vBehind = pow(max(dot(normalize(world - eye), normalize(sunDir)), 0.), 3.);  // the sun itself behind the leaf, seen from the camera
    float k = fract(seed * 13.7);
    vTint = mix(vec3(.9, .96, .86), vec3(1.1, 1.04, .92), k) * (.84 + .32 * fract(seed * 47.3));  // each tree a little different
    #ifdef PATCH
    // Stands of one green and stands of another (forest.js stands): tall damp ones deep and bluish, low dry ones olive and straw. A tree keeps to its stand, more or less.
    float stand = sin(iA.x * .019 + 2. * sin(iA.z * .013)) + sin(iA.z * .027 - iA.x * .008), grove = sin(iA.x * .057 + 1.7 * sin(iA.z * .041)) * sin(iA.z * .063 - iA.x * .022);
    vTint *= mix(vec3(.86, .9, .62), vec3(1.55, 1.36, 1.02), clamp(.5 + .75 * (fract(seed * 91.3) - .5) - .16 * stand - .12 * grove, 0., 1.));
    vTint *= 1. + vec3(-.1, -.01, .09) * stand + vec3(.1, .02, -.06) * grove;
    #else
    // Russet young leaves above the green canopy of mature sea grapes.
    if (sp == 1) vTint *= mix(vec3(.84, 1.05, .89), vec3(1.7, .76, .54), smoothstep(.69, .98, k * vShade));
    #endif
    #ifdef PATCH
    vSun = cloudShade(iA.xz, clock);
    #endif
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    #ifdef DEPTH
    // Billboards are the far level and a camera-facing card makes a wrong shadow: they cast none, nor does a tree outside the window.
    if (part > 2.5 || length(iA.xz - window.xy) > window.z) gl_Position = vec4(2., 2., 2., 1.);
    #endif
    #include <fog_vertex>
  }`,Kk=`
  attribute vec4 iA, iB; uniform vec4 shape[KINDS]; uniform vec2 span; uniform vec3 eye, keyDir; varying vec2 vAt; varying float vDark;
  void main(){
    int sp = int(iB.y + .5); float sc = iA.w * mix(.86, 1.18, fract(iB.z * 5.7)), away = distance(iA.xyz, eye);
    #ifdef PALM
    sc = min(sc, 1.); float wide = 2.9 * sc, high = 6.6 * sc;
    #else
    vec4 sh = shape[sp]; float wide = sh.x * sc * 1.05, high = (sh.z * (1. - .8 * iB.w) + sh.y * .7) * sc;
    #endif
    vec3 sun = normalize(keyDir); vec2 to = -sun.xz / max(length(sun.xz), .001); float throw_ = min(length(sun.xz) / max(sun.y, .1), 2.6);
    vec2 across = vec2(-to.y, to.x); float slide = min(high * throw_ * .35, wide * .9), reach = wide * 1.1 + slide * .5;  // the part near the trunk: farther out a slope would leave it in the air
    vAt = position.xz; vDark = 1. - smoothstep(span.x * .88, span.x, away);
    vec3 world = iA.xyz + vec3(0., .1, 0.);
    world.xz += to * (slide + position.x * reach) + across * position.z * wide;
    vec4 mv = viewMatrix * vec4(world, 1.);
    mv.xyz *= 1. - min(.1, 4. / max(-mv.z, 1.));  // drawn toward the eye, so a slope does not swallow it
    gl_Position = vDark < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * mv;
  }`,qk=`
  uniform float shade; varying vec2 vAt; varying float vDark;
  void main(){
    float r = length(vAt), rag = .1 * sin(atan(vAt.y, vAt.x) * 7. + vAt.x * 5.) * r;
    float dark = .58 * shade * vDark * (1. - smoothstep(.45, 1., r + rag));
    gl_FragColor = vec4(mix(vec3(1.), vec3(.42, .46, .56), dark * 1.4 > 1. ? 1. : dark * 1.4), 1.);
  }`,Jk=`
  uniform float flick; uniform sampler2D atlas; varying vec2 vUv; varying float vPart, vFade;
  void main(){
    if (vFade < .999) {
      float b = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + .618034 * flick);
      if (vFade > 0. ? b > vFade : b < -vFade) discard;
    }
    if ((vPart > .5 && vPart < 1.5 || vPart > 2.5) && texture2D(atlas, vUv).a < .32) discard;
    gl_FragColor = vec4(1.);
  }`,Yk=`
  uniform float flick;  // counts the pictures: with every one the dots of a dissolve lie elsewhere, and together they are glass, not a sieve
  uniform float added;  // 1 where the pictures are added up over time
  uniform sampler2D atlas, bark, barkN; uniform float canopy; uniform vec3 eye, keyDir, keyCol, ambCol, gndCol, sunDir; uniform float clock;
  uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }
  varying vec2 vUv; varying vec3 vN, vWorld, vTint; varying float vPart, vFade, vShade, vSeed, vSp, vBehind;
  #include <fog_pars_fragment>
  #ifdef PATCH
  varying float vSun;
  #endif
  void main(){
    float dot_ = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + .618034 * flick);
    if (vFade < .999 && (vFade > 0. ? dot_ > vFade : dot_ < -vFade)) discard;
    vec3 N = normalize(vN), albedo; float thin = 1., sits = max(canopy, smoothstep(90., 420., vFogDepth));
    if (vPart < .5) {
      vec3 skin = texture2D(bark, vUv).rgb, slope = texture2D(barkN, vUv).xyz * 2. - 1., T = normalize(vec3(-N.z, 0., N.x + 1e-4));
      #ifdef PALM
      vec2 lie = vec2(0., slope.z); float rough = skin.g;
      #else
      vec2 lie = slope.xy; float rough = skin.r;
      #endif
      N = normalize(N + T * lie.x * .8 + vec3(0., 1., 0.) * lie.y * .8);
      // Grey-brown, darker in the furrows, with pale lichen, and no two trunks the same.
      albedo = mix(vec3(.045, .037, .03), mix(vec3(.23, .2, .165), vec3(.27, .265, .245), smoothstep(.4, .75, skin.b)), rough * rough) * (.75 + .5 * fract(vSeed * 23.1));
      #ifdef PALM
      albedo *= vec3(1.45, 1.6, 1.8);  // palms are paler and greyer
      #endif
      #ifdef PATCH
      if (vPart < -.5) albedo = mix(vec3(.1, .092, .08), vec3(.36, .34, .3), rough * .6 + .4 * skin.g) * mix(vec3(1.), vec3(.95, 1.04, .8), smoothstep(.5, .8, skin.b));  // weathered stone with lichen
      #endif
      #if defined(PALM) && defined(PATCH)
      if (vSp > 5.5) albedo = mix(vec3(.3, .285, .25) * (.7 + .5 * skin.b + .25 * rough), vec3(.1, .17, .045), smoothstep(.88, .9, vShade));  // pale and smooth, with a green shaft under the crown
      #endif
      thin = 0.;
    } else if (vPart < 2.5 && vPart > 1.5) { albedo = vec3(.3, .22, .1); thin = 0.; }
    else {
      vec4 c = texture2D(atlas, vUv);
      vec2 tx = dFdx(vUv) * SIZE, ty = dFdy(vUv) * SIZE;
      float texels = max(dot(tx, tx), dot(ty, ty)), cut = .42;
      #ifndef PALM
      texels = max(min(dot(tx, tx), dot(ty, ty)), texels / 16.);  // four readings side by side: a spray that turns away is not a small one
      #endif
      float small = max(.5 * log2(texels + 1e-6), 0.);  // which size of the texture is read
      #ifndef PALM
      // A spray of leaves seen from its edge is a plank: as it turns away from the eye it goes leaf by leaf, the dark ones last. A frond is feathers on a rib and may stay.
      if (vPart < 1.5 && abs(dot(normalize(cross(dFdx(vWorld), dFdy(vWorld))), normalize(vWorld - eye))) < .16 + .42 * c.g) discard;
      #endif
      // Small on the screen a leaf is less than a pixel, and what the texture holds is how much of the pixel the leaves cover. One cut would make
      // that all or nothing: a frond a blade, a crown a shield. Another cut in every picture lets them add up to the share that is covered.
      if (added > .5) cut = mix(cut, .06 + .88 * fract(dot_ + .5), clamp(small * .8, 0., 1.));
      else cut *= mix(1., .62, clamp(small * .4, 0., 1.));
      if (c.a < cut) discard;
      // Island foliage is olive, not lime. From the air, and far off, it also has to sit in the photographed canopy (sits = 1).
      albedo = mix(c.rgb, vec3(dot(c.rgb, vec3(.35, .55, .1))) * mix(vec3(1.02, 1.06, .74), vec3(.9, 1.1, .7), sits), mix(.3, .42, sits)) * mix(.92, .5, sits);
      float petal = smoothstep(.02, .16, c.r - c.g);  // blossom keeps its own colour
      albedo = mix(albedo, c.rgb * .72, petal);
      #ifdef PALM
      if (vPart > 1.2 && vPart < 1.5) albedo = dot(albedo, vec3(.35, .55, .1)) * vec3(1.7, 1.15, .6);  // the dead frond
      #endif
      albedo *= vTint;
      #ifdef PATCH
      albedo *= mix(1.35, 1.1 - .3 * smoothstep(450., 950., vFogDepth), sits);  // the last trees fade into the photographed forest
      #endif
    }
    vec3 sunlight = keyCol;
    #ifdef PATCH
    sunlight *= vSun;
    #endif
    vec3 L = normalize(keyDir);
    float ndl = dot(N, L);
    float front = max(ndl, 0.) * (1. - .35 * thin) + .35 * thin * (ndl * .5 + .5), back = max(-ndl, 0.) * thin;
    float behind = vBehind * thin;
    vec3 amb = mix(gndCol, ambCol, N.y * .5 + .5);
    float sh = vShade * vShade;
    #ifdef PATCH
    front *= .8 + .45 * smoothstep(.1, .8, ndl);  // the sunny side of a crown against its shaded one
    #endif
    vec3 lit = albedo * (amb * sh + sunlight * .3183 * front * mix(.55, 1., vShade))
             + albedo * vec3(1., .96, .5) * mix(sunlight, vec3(dot(sunlight, vec3(.333))), .5) * .3183 * (back * .6 + behind * mix(.9, .5, sits)) * vShade;
    #ifndef PATCH
    // glints: the odd leaf catching the sun straight back at the camera
    vec3 V = normalize(vWorld - eye);
    vec2 gc = floor(vUv * 40.);
    float spark = step(.93, fract(sin(dot(gc, vec2(12.9898, 78.233)) + vSeed * 9.) * 43758.5453));
    float gl = pow(max(dot(reflect(V, N), normalize(sunDir)), 0.), 28.) * spark * (.55 + .45 * sin(clock * 2.3 + dot(gc, vec2(1.7, 2.9))));
    lit += keyCol * .3183 * gl * thin * 1.3 * (1. - smoothstep(40., 160., vFogDepth));  // further off a leaf is no longer a spark
    // a warm edge where trunks and crowns turn toward the sun
    float rim = pow(1. - max(dot(N, -V), 0.), 2.2) * max(dot(N, normalize(sunDir)) + .25, 0.);
    lit += albedo * vec3(1., .66, .32) * keyCol * .3183 * rim * 1.05 * vShade;
    #endif
    gl_FragColor = vec4(lit, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    ${fn}
  }`,Xk=(e,t)=>Promise.all([nt(`trees_${e}.bin`,t),...[`veg`,`bark`,`bark-n`].map(e=>X(`${e}.webp`,Fk(e),t))]);async function Zk(e,t,n,r,i,a,o,c=Xk(t,o)){let u={value:0},[d,f,p,m]=await c;for(let t of[f,p,m])t.anisotropy=4,e(t);f.colorSpace=pt,p.wrapS=p.wrapT=m.wrapS=m.wrapT=s;let h=d.byteLength/12+12,g=h,_=new Float32Array(g),v=new Float32Array(g),y=new Float32Array(g),b=new Uint8Array(g),x=new Float32Array(g),S=new Float32Array(g),C=new Float32Array(g),w=[],{x0:T,x1:E,z0:D,z1:O}=n.airport.ground,k=new DataView(d);v.fill(-60,0,12);for(let e=12,n=0;e<h;e++,n+=12)_[e]=k.getFloat32(n,!0),y[e]=k.getFloat32(n+4,!0),b[e]=k.getUint8(n+8),S[e]=.8+k.getUint8(n+9)/255*.5,x[e]=k.getUint8(n+10)/255*6.2832,C[e]=k.getUint8(n+11)/255,v[e]=r(_[e],y[e]),b[e]===3&&C[e]>.08&&(b[e]=2),t===`sxm`&&xk(_[e],y[e])?(S[e]=0,v[e]=-60):_[e]>T&&_[e]<E&&y[e]>D&&y[e]<O&&w.push(e);let A=[],j=new Map,M=[];{let e=bn(n.airport.runway),i=En(t,e,vn(n.airport,e,r),3),a=[];for(let e=0;e<=80;e++)i(e/80,a),A.push([a[3],a[4],a[5]])}for(let e=0;e<h;e++){if(e<12||!b[e]||!S[e]||A.some(([t,n,r])=>Math.hypot(_[e]-t,v[e]-n,y[e]-r)<Rk[b[e]][1]*1.05)){M.push(e);continue}let t=Math.floor(_[e]/1200)+`,`+Math.floor(y[e]/1200),n=v[e]>9&&(b[e]===2||b[e]===3);j.has(t)||j.set(t,[]);let i=j.get(t),a=n?1.2:0;if(i.push([_[e],v[e]-a,y[e],S[e]*(n?1.2:1),x[e],b[e],C[e],1]),n)for(let t of[1,2]){let n=x[e]+t*2.3,o=6+5*((C[e]*7.7+t*.37)%1),s=_[e]+Math.cos(n)*o,c=y[e]+Math.sin(n)*o;i.push([s,r(s,c)-a,c,.8+.6*((C[e]*13.1+t*.61)%1),n,t===2&&C[e]>.8?4:2,(C[e]+t*.29)%1,1])}}let P={...rt.clone(Q.fog),...i,atlas:{value:f},bark:{value:p},barkN:{value:m},clock:a,canopy:u,span:{value:new wt(150,800)},eye:{value:new Z},keyDir:{value:new Z(.5,.8,.35)},keyCol:{value:new l(1,.8,.6)},ambCol:{value:new l(.5,.55,.6)},gndCol:i.gndCol??{value:new l(.3,.25,.18)},added:{value:0},shape:{value:qD.map(e=>new je(...e))},board:{value:KD.map(e=>{let[t,n,r,i]=GD.boards[e];return new je(t,n,r,i*r)})},cellA:{value:KD.map(e=>XD([`palm`,`royal`,`rock`].includes(e)?`frond`:e))}},te=t=>e(new xe({uniforms:P,vertexShader:Gk,fragmentShader:Yk,side:2,fog:!0,defines:{...Hk,...t}})),ne=te({PALM:1}),re=te({}),ie={value:new je},F=t=>e(new xe({uniforms:{...P,window:ie},vertexShader:Gk,fragmentShader:Jk,defines:{...Hk,...t,DEPTH:1}})),I=F({PALM:1}),ae=F({}),oe=[],se=(t,n,r,i)=>{let a=new lt;a.index=t.index;for(let e of Object.keys(t.attributes))a.setAttribute(e,t.attributes[e]);let o=new xt(new Float32Array(g*4),4).setUsage(V),s=new xt(new Float32Array(g*4),4).setUsage(V);a.setAttribute(`iA`,o),a.setAttribute(`iB`,s),a.instanceCount=0,e(a);let c=new tt(a,n);c.name=r,c.frustumCulled=!1,c.renderOrder=Uk,i<2&&(c.castShadow=!0,c.customDepthMaterial=n===ne?I:ae);let l={mesh:c,g:a,A:o,B:s,n:0,tris:(t.index?t.index.count:t.attributes.position.count)/3};return oe.push(l),l},L=[rO(0),rO(1),sO()].map((e,t)=>se(e,ne,`palm${t}`,t)),R=[aO(0),aO(1),sO()].map((e,t)=>se(e,re,`tree${t}`,t)),z=new Map,le=e=>Math.floor(e[0]/60)+`,`+Math.floor(e[2]/60);for(let e of j.values())for(let t of e)z.set(le(t),(z.get(le(t))??0)+1);let B=[...j.values()].map(t=>{for(let e of t)z.get(le(e))<14&&(e[4]+=32*Math.PI);let n=e(new lt),r=new Float32Array(t.length*4),i=new Float32Array(t.length*4),a=new at;n.index=R[2].g.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`,`mid`])n.setAttribute(e,R[2].g.attributes[e]);t.sort((e,t)=>e[6]*977%1-t[6]*977%1),t.forEach((e,t)=>{r.set(e.slice(0,4),t*4),i.set(e.slice(4),t*4),a.expandByPoint(new Z(...e))}),n.setAttribute(`iA`,new xt(r,4)),n.setAttribute(`iB`,new xt(i,4)),n.boundingSphere=a.expandByScalar(14).getBoundingSphere(new bt);let o=new tt(n,re);return o.name=`woods`,o.userData.n=t.length,o.renderOrder=Uk,o.matrixAutoUpdate=!1,o}),ue=(e,t)=>{let n=e.r*.2126+e.g*.7152+e.b*.0722;return e.r+=(n-e.r)*t,e.g+=(n-e.g)*t,e.b+=(n-e.b)*t,e},de=new ee,H=new ce;new bt;let fe=P.eye.value,U={total:h,drawn:0};function pe(e,t,{light:n,dir:r,fog:a,focus:o,extent:s}){P.added.value=+(t>0),fe.setFromMatrixPosition(e.matrixWorld),de.setFromProjectionMatrix(H.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),P.keyDir.value.copy(r),ie.value.set(o.x,o.z,s*1.6,0),ue(P.keyCol.value.copy(n.color),.55).multiplyScalar(n.intensity),ue(P.ambCol.value.copy(a),.7).multiplyScalar(.62*(1+3.4*(i.dusk.value-1)));let c=[.62,.85,1][t],l=t?h:Math.floor(h*.6);for(let e of oe)e.n=0;let d=de.planes,f=u.value,p=f?w:M,m=p.length;for(let e=0;e<m;e++){let t=p[e];if(t>=l)break;let n=b[t],r=Rk[n],i=_[t]-fe.x,a=v[t]-fe.y,o=y[t]-fe.z,s=r[2]*c,u=Math.sqrt(i*i+a*a+o*o);if(u>s)continue;let f=zk[n]*S[t],m=!0;for(let e=0;e<6;e++)if(d[e].normal.x*_[t]+d[e].normal.y*(v[t]+f*.5)+d[e].normal.z*y[t]+d[e].constant<-f){m=!1;break}if(!m)continue;let h=n?R:L,g=1-.1*C[t],w=r[0]*c*g,T=r[1]*c*g,E=(e,r)=>{let i=h[e],a=i.n++*4;i.A.array[a]=_[t],i.A.array[a+1]=v[t],i.A.array[a+2]=y[t],i.A.array[a+3]=S[t],i.B.array[a]=x[t],i.B.array[a+1]=n,i.B.array[a+2]=C[t],i.B.array[a+3]=r},D=(e,t,n)=>Math.min(1,Math.max(.001,(e-t)/(n-t))),O=e=>D(e*1.006-u,0,e*2*Wk);u<w*1.006&&E(0,u<w*.994?1:O(w)),u>w*.994&&u<T*1.006&&E(1,u<w*1.006?-O(w):u<T*.994?1:O(T)),u>T*.994&&E(2,u<T*1.006?-O(T):u<s*.88?1:D(s-u,0,s*.12))}U.drawn=0;for(let e of B){let{center:n,radius:r}=e.geometry.boundingSphere;e.visible=!f&&fe.distanceTo(n)-r<Bk,e.geometry.instanceCount=t?e.userData.n:Math.ceil(e.userData.n*.6)}for(let e of oe){e.g.instanceCount=e.n,e.mesh.visible=e.n>0,U.drawn+=e.n*e.tris;for(let t of[e.A,e.B])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}}let me=te({PALM:1,PATCH:1}),W=te({PATCH:1}),he=(t,n,r,i)=>{let a=e(new lt),o=new tt(a,n);a.index=t.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`,`mid`])a.setAttribute(e,t.attributes[e]);for(let e of[`iA`,`iB`]){let t=new xt(new Float32Array(r*4),4);i&&t.setUsage(i),a.setAttribute(e,t)}return o.frustumCulled=o.matrixAutoUpdate=o.visible=!1,o.renderOrder=Uk,o};function ge(e){let t=he(R[2].g,W,e),{iA:n,iB:r}=t.geometry.attributes;return{mesh:t,n:0,A:n.array,B:r.array,fill(i){this.n=t.geometry.instanceCount=Math.min(i.length,e);for(let e=0;e<this.n;e++){let[t,a,o,...s]=i[e];n.array.set([t,a,o,s[0]],e*4),r.array.set(s.slice(1),e*4)}n.needsUpdate=r.needsUpdate=!0}}}let _e=1500,ve=[he(L[1].g,me,_e,V),he(R[1].g,W,_e,V),he(oO(),W,200,V)],ye=ve.map((t,n)=>{let r=new lt,i=new N(2,2).rotateX(-Math.PI/2);r.index=i.index,r.setAttribute(`position`,i.attributes.position);for(let e of[`iA`,`iB`])r.setAttribute(e,t.geometry.attributes[e]);e(r);let a=new tt(r,e(new xe({uniforms:P,vertexShader:Kk,fragmentShader:qk,defines:n?Hk:{...Hk,PALM:1},transparent:!0,depthWrite:!1,blending:4,premultipliedAlpha:!0})));return a.name=`treeshade`,a.frustumCulled=a.matrixAutoUpdate=a.visible=!1,a.renderOrder=1.5,a}),be=new Uint32Array(_e*2),G=new Z(1e9,0,0),K=new Te;for(let e of ve)e.renderOrder=Uk*2;let Se={meshes:[...ve,...ye],update(e,t,n){if(!n&&G.distanceTo(e.position)<8&&Math.abs(K.dot(e.quaternion))>.9995)return;G.copy(e.position),K.copy(e.quaternion);let r=de.setFromProjectionMatrix(H.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,i=P.span.value.x*1.04+8,a=0;t.forEach(({n:e,A:t},n)=>{for(let o=0;o<e;o++){let e=t[o*4],s=t[o*4+1],c=t[o*4+2],l=Math.hypot(e-G.x,s-G.y,c-G.z);if(l>i)continue;let u=17*t[o*4+3]+8+l*.09,d=a<be.length;for(let t=0;t<6&&d;t++)d=r[t].normal.x*e+r[t].normal.y*s+r[t].normal.z*c+r[t].constant>-u;d&&(be[a++]=Math.floor(l*16)*131072+n*1024+o)}});let o=[0,0,0];for(let e of be.subarray(0,a).sort()){let{A:n,B:r}=t[e>>10&127],i=(e&1023)*4,a=r[i+1]===9?2:r[i+1]%6?1:0;if(o[a]===ve[a].geometry.attributes.iA.count)continue;let{iA:s,iB:c}=ve[a].geometry.attributes,l=o[a]++*4;for(let e=0;e<4;e++)s.array[l+e]=n[i+e],c.array[l+e]=r[i+e]}ve.forEach((e,t)=>{if(e.geometry.instanceCount=ye[t].geometry.instanceCount=o[t],e.visible=ye[t].visible=o[t]>0,e.visible)for(let n of[e.geometry.attributes.iA,e.geometry.attributes.iB])n.clearUpdateRanges(),n.addUpdateRange(0,o[t]*4),n.needsUpdate=!0})}},Ce=e=>e.slice(0,12).forEach((e,t)=>{[_[t],v[t],y[t],S[t],x[t],C[t]]=e});return{meshes:[...oe.map(e=>e.mesh),...B],update:pe,stand:Ce,canopy:u,patch:ge,cards:Se,span:P.span.value,stats:()=>({instances:h,trianglesNow:U.drawn,X:_,Y:v,Z:y,SP:b})}}var Qk=`#fff9ed`,$k=`#d7d0c0`,eA=`#275469`,tA=`#2479a9`,nA=`#556776`,rA=`#253244`,iA=`#f6bf44`,aA=`#928371`,oA=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],sA=(e,t,n,r)=>[[e-n/2,t-r/2],[e+n/2,t-r/2],[e+n/2,t+r/2],[e-n/2,t+r/2]];function cA([e,t],[n,r]){let i=Math.hypot(n-e,r-t),a=(n-e)/i,o=(r-t)/i;return{length:i,at:(n,r)=>[e+a*n-o*r,t+o*n+a*r]}}function lA(e,t,n,r,i,o){let s=new Se,c=new Map,l=An(),{tri:u,quad:d}=l,f=e(In(new ae({side:2}),{...o,detail:t.detail},n,{lamps:n.lampsOn}));function p(t,n,r=f){let i=e(l.take()),a=new tt(i,r),o=i.index.count;return a.name=t,a.userData.range=n,a.userData.count=a.userData.all=o,i.userData.casting&&(a.onBeforeShadow=()=>i.setDrawRange(0,i.userData.casting),a.onAfterShadow=()=>i.setDrawRange(0,a.userData.count)),s.add(a),a}let m=(e,t)=>e*65536+t;function h([e,t],n,r){for(let i=Math.floor((e-n)/16);i<=Math.floor((e+n)/16);i++)for(let e=Math.floor((t-n)/16);e<=Math.floor((t+n)/16);e++){let t=m(i,e);c.set(t,Math.max(c.get(t)||0,r))}}let g=([e,t],n)=>[e,n,t];function _(e,t,n,r,i){d(e,g(t,r),g(t,i),g(n,i),g(n,r))}function v(e,t,n,r=1){let i=t.map(([e,t])=>new wt(e,t));for(let[a,o,s]of J.triangulateShape(i,[]))u(e,g(t[a],n),g(t[s],n),g(t[o],n),r,r,r)}function y(e,t,n,r){for(let i=0;i<t.length;i++)_(e,t[i],t[(i+1)%t.length],n,r)}function b(e,t,n,r,i=e){y(e,t,n,r),v(i,t,r)}function x(e,t,n,r,i,a,o,s,c=t){let[l,u,f,p]=sA(n,r,i,a).map(([t,n])=>e(t,n));y(t,[l,u,f,p],o,s),d(c,g(l,s),g(p,s),g(f,s),g(u,s))}function S(e,t,n,r,i=10){return Array.from({length:i},(a,o)=>e(t+r*Math.cos(2*Math.PI*o/i),n+r*Math.sin(2*Math.PI*o/i)))}let C=[];function w(){for(let e of It.piers){b(`#848e91`,e,-1,2.7,`#c8bdab`);for(let t=0;t<e.length;t++){let{at:n,length:r}=cA(e[t],e[(t+1)%e.length]);if(!(r<100))for(let e=7;e<r-5;e+=28)x(n,rA,e,0,2,1,.25,2.8),x(n,iA,e,1.2,1,.8,2.7,3.3),h(n(e,6),15,3.3)}}let[e,t,n,r]=It.piers[0],[i,a,o,s]=It.piers[1];T(cA(oA(t,n),oA(e,r)),.57,-31,1,`#183555`,`#ff8c31`,tA),p(`Philipsburg cruise terminal`,9e3),T(cA(oA(i,a),oA(o,s)),.52,31,.885,`#f4f5f3`,`#f6bf44`,`#b3392c`),p(`Second ship`,9e3)}function T(e,t,n,r,i,a,o){let s=(i,a)=>e.at(e.length*t+i*r,n+a*r),[c,u]=s(0,0),[f,p]=s(1/r,0),m=f-c,_=p-u,v=([e,t,n])=>g(s(e,n),t),y=([e,t,n])=>[e*m-n*_,t,e*_+n*m];Wt({quad:(e,t,n,r,i,...a)=>d(e,v(t),v(n),v(r),v(i),...a),bend:(...e)=>l.bend(...e.map(y))},{hull:i,boats:a,accent:o});for(let e=-124;e<=150;e+=14)h(s(e,0),24,Bt(e))}function E(){let e=[[7817.4,2517.3],[7888.8,2520.4],[7887.6,2574.5],[7817.6,2573.8]],t=[[7826,2524.5],[7886,2526],[7885,2566.5],[7826,2566]],n=(e,t)=>e.forEach((n,i)=>{let{at:a,length:o}=cA(n,e[(i+1)%4]),s=Math.ceil(o/6);for(let e=0;e<s;e++){let n=a(o*e/s,0),i=a(o*(e+1)/s,0);t(n,i,r(...n),r(...i),e)}});n(e,(e,t,n,r)=>{d(`#cfc8ba`,g(e,n-2),g(e,n+5.2),g(t,r+5.2),g(t,r-2)),d(`#a9a294`,g(e,n+5.2),g(e,n+5.6),g(t,r+5.6),g(t,r+5.2));for(let i=0;i<4;i++){let a=oA(e,t),o=i/4,s=e[0]+(t[0]-e[0])*o,c=e[1]+(t[1]-e[1])*o,l=n+(r-n)*o;u(`#b9c0c3`,[s,l+5.6,c],[s+(a[0]-e[0])*.25,l+6.5,c+(a[1]-e[1])*.25],[s+(a[0]-e[0])*.5,l+5.6,c+(a[1]-e[1])*.5])}h(e,6,Math.max(n,r)+6.5)}),n(t,(e,t,n,r,i)=>{i%2==0&&x((t,n)=>[e[0]+t,e[1]+n],nA,0,0,.22,.22,n-.5,n+4.4);for(let i of[1,2.1,3.2,4.2])d(`#98a3a8`,g(e,n+i),g(e,n+i+.09),g(t,r+i+.09),g(t,r+i))});let i=(e,t)=>[e,t];for(let[e,t]of[[7810.5,2511],[7894.5,2583.5]]){let n=r(e,t);x(i,`#d9d3c5`,e,t,4.2,4.2,n-2,n+9),x(i,Qk,e,t,6.4,6.4,n+9,n+9.5),x(i,eA,e,t,5,5,n+9.5,n+11.9),x(i,Qk,e,t,6.6,6.6,n+11.9,n+12.4,`#8d3b30`);for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])x(i,Qk,e+r*2.5,t+a*2.5,.3,.3,n+9.5,n+11.9);h([e,t],5,n+12.5)}for(let[e,t]of[[7819,2546],[7853,2518.5],[7853,2573],[7886,2560]]){let n=r(e,t);x(i,nA,e,t,.35,.35,n,n+13),x(i,`#fff6d8`,e,t,2.6,.5,n+12.6,n+13.4)}let a=r(7887,2549);x(i,`#3e5a66`,7887.8,2549,1.2,8,a-.5,a+4.6),x(i,Qk,7888.6,2549,.4,10,a+4.6,a+6,tA),p(`Point Blanche Prison`,2600)}function D(){let[e,t]=It.fort,n=(n,r)=>[e+n,t+r],i=[[-23,5],[-11,-10],[8,-9],[26,6],[23,22],[9,31],[-9,23],[-21,26]].map(([e,t])=>n(e,t)),a=Math.max(...i.map(e=>r(...e)),r(e,t),r(e+7,t+17))+.5;b(aA,i,Math.min(...i.map(e=>r(...e)))-4,a,`#bbac84`);for(let e=0;e<i.length;e++){let t=cA(i[e],i[(e+1)%i.length]),n=t.length;for(let e=0;e<n;e+=4){let r=Math.min(4,n-e);x(t.at,e%8?`#958669`:`#a5967b`,e+r/2,.6,r,1.25,a,a+(e%12?.85:1.55))}e!==3&&e!==4&&(x(t.at,`#735037`,n/2,2,1.8,3.2,a,a+.8),x(t.at,rA,n/2,1.2,.62,4.6,a+.8,a+1.38))}x(n,Qk,1,5,.24,.24,a,a+15),[`#15317b`,Qk,`#e53340`].forEach((e,t)=>{_(e,n(1+2*t,5+.6*Math.sin(t)),n(3+2*t,5+.6*Math.sin(t+1)),a+11,a+15)}),h(n(0,11),29,a+4),h(n(1,5),6,a+15),p(`Fort Louis`,2500)}function O([e,t,n],i,a,o,s,c){let l=cA(e,t),f=l.length,p=l.at,m=[p(0,-n/2),p(0,n/2),p(f,-n/2),p(f,n/2)],_=Math.max(...m.map(e=>r(...e)))+.4,v=Math.min(...m.map(e=>r(...e)))-1,y=(a-i)/(n/2),b=.45,S=_+i-b*y;x(p,o,f/2,0,f,n,v,_+i);for(let e of[0,f])u(o,g(p(e,-n/2),_+i),g(p(e,n/2),_+i),g(p(e,0),_+a));for(let e of[-1,1]){d(s,g(p(-.45,e*(n/2+b)),S),g(p(f+b,e*(n/2+b)),S),g(p(f+b,0),_+a+.05),g(p(-.45,0),_+a+.05));for(let t of[-.45,f+b])d(c,g(p(t,e*(n/2+b)),S-.3),g(p(t,e*(n/2+b)),S),g(p(t,0),_+a+.05),g(p(t,0),_+a-.25))}return h(p(f/2,0),f/2,_+a),{at:p,L:f,y:_}}function k(e,t,n,r,i,a,o,s,c){x(e,o,t,0,n,n,r,i),x(e,c,t,0,n+.5,n+.5,i-.15,i+.1);let l=sA(t,0,n+.5,n+.5).map(t=>e(...t));for(let n=0;n<4;n++)u(s,g(l[n],i+.1),g(l[(n+1)%4],i+.1),g(e(t,0),a));h(e(t,0),4,a+1)}function A(e,t,n,r,i,a,o,s,c){if(x(e,Qk,t,n,.12,r+.35,i-.15,a+.1),x(e,o,t+.06,n,.12,r,i,a),s)for(let[i,s,c]of[[Qk,.18,.1],[o,0,.13]])u(i,g(e(t+c,n-r/2-s),a),g(e(t+c,n+r/2+s),a),g(e(t+c,n),a+r*.8+s));if(c)for(let o of[-1,1])x(e,c,t+.05,n+o*(r*.78+.2),.1,r*.5,i,a+(s?r*.3:0))}function j(e,t,n,r,i,a,o,s,c=3.6){for(let l of[-1,1])for(let u=2.4;u<t-1.5;u+=c)if(x(e,Qk,u,l*n/2,1.3,.14,r+i-.1,r+a+.1),x(e,o,u,l*n/2,1.05,.22,r+i,r+a),s)for(let t of[-1,1])x(e,s,u+t*.95,l*n/2,.6,.18,r+i,r+a)}let M=`#2b4650`;function ee(){let e=`#2f7a68`,t=10.4,{at:n,L:r,y:i}=O([[6703.7,1882.8],[6696.1,1908.7],t],7.6,11.2,Qk,`#6f6a60`,e);for(let a=0;a<13;a++)for(let o of[-1,1])x(n,e,r-(a%2?.3:.5)+.06,o*(t/2-(a%2?.3:.5)+.06),a%2?.6:1,a%2?.6:1,i+a*.58,i+a*.58+.46);k(n,r-1.75,3.4,i+9,i+13.4,i+15.2,Qk,`#6f6a60`,e);for(let t=0;t<7;t++)for(let a of[-1,1])for(let o of[-1,1])x(n,e,r-1.75+o*1.55,a*1.55,.46,.46,i+9.9+t*.5,i+9.9+t*.5+.34);x(n,e,r,0,.16,1.3,i+11.9,i+13.1);let a=Array.from({length:12},(e,t)=>n(r+.09,.72*Math.cos(t*Math.PI/6))),o=e=>[a[e][0],i+11.1+.72*Math.sin(e*Math.PI/6),a[e][1]];for(let e=0;e<12;e++)u(`#f4f4ee`,g(n(r+.09,0),i+11.1),o(e),o((e+1)%12));for(let[e,t]of[[0,.55],[.3,.12]])x(n,rA,r+.12,e/2,.05,e?.4:.08,i+11.06,i+11.06+t);x(n,`#2f8fc4`,r+.02,0,.12,.9,i+8.1,i+9.1),x(n,`#a83a35`,r+.02,0,.14,2.9,i+7,i+7.45);for(let t of[-1,1]){for(let[a,o]of[[1.2,2.9],[4.7,6.4]])A(n,r,t*3.5,1.1,i+a,i+o,M,!1,e);A(n,r,t*.95,.95,i+4,i+6.4,Qk,!1,e),x(n,Qk,r+.7,t*1.9,.25,.25,i-.5,i+3.4),x(n,Qk,r+2.6,t*5.2,.12,6.4,i+.55,i+.75),x(n,Qk,r+2.6,t*5.2,.12,6.4,i+.1,i+.25);for(let e=0;e<12;e++)x(n,Qk,r+2.6,t*(2.2+e*.55),.08,.2,i-.4,i+1);x(n,Qk,r+2.2,t*6.6,.16,.16,i,i+11)}x(n,e,r,0,.2,2.1,i,i+2.7),x(n,Qk,r+.7,0,1.7,4.4,i+3.3,i+3.6);for(let t=-4;t<=4;t++)x(n,e,r+1.5,t*.52,.07,.07,i+3.6,i+4.4);x(n,e,r+1.5,0,.09,4.4,i+4.4,i+4.5),j(n,r,t,i,1.2,2.9,M,e),j(n,r,t,i,4.7,6.4,M,e);let s=S(n,r-1.75,0,.32,8);b(`#c98d2b`,s,i+15,i+15.7);for(let e=0;e<4;e++)u(`#3f7d3a`,g(s[e*2],i+15.7),g(s[(e*2+3)%8],i+15.7),g(n(r-1.75,0),i+16.4));p(`Philipsburg Courthouse`,2200)}function N(){let e=11.2,{at:t,L:n,y:r}=O([[6509.8,1817.6],[6504.2,1837.6],e],5.6,10.2,`#96694a`,`#837a6e`,Qk);k(t,n-1.3,1.9,r+9,r+12.2,r+15.2,`#e9e4d8`,`#9a7250`,Qk),x(t,rA,n-.32,0,.1,.8,r+10.4,r+11.7),x(t,Qk,n-1.3,0,.1,.1,r+15,r+16.6),x(t,Qk,n-1.3,0,.1,.75,r+15.9,r+16.05);for(let e of[-1,1])A(t,n,e*3.7,1.15,r+3.3,r+5,M,!0,Qk),A(t,n,e*3.7,1.2,r+.9,r+2.3,M,!1,Qk);A(t,n,0,1.6,r+4,r+5.6,M,!0,Qk),x(t,Qk,n+.05,0,.2,2,r,r+2.5),x(t,Qk,n+1.1,0,2.2,3.8,r+2.9,r+3.15);for(let e of[-1,1])x(t,Qk,n+2,e*1.7,.18,.18,r-.5,r+2.9);for(let e=0;e<4;e++)x(t,$k,n+2.3+e*.35,0,.35,3.4,r-1,r-.1-e*.18);for(let e=-13;e<=13;e++)Math.abs(e)>2&&x(t,Qk,n+5,e*.5,.08,.22,r-1.2,r+.5);j(t,n,e,r,1.4,4,M,Qk,3.4),p(`Methodist Church`,2e3)}function P(){let e=`#efe2b2`,t=`#b8534b`,n=`#a04a42`,i=13.3,{at:a,L:o,y:s}=O([[2639.4,-3149.4],[2628.9,-3125.4],i],6.6,10.4,e,t,t);for(let c of[-1,1]){let l=c*i/2,u=c*13.75,f=Math.min(r(...a(7,u)),r(...a(19,u)))-1;for(let t of[7.1,19.2])d(e,g(a(t,l),f),g(a(t,u),f),g(a(t,u),s+4.3),g(a(t,l),s+6));_(e,a(7.1,u),a(19.2,u),f,s+4.3),d(t,g(a(6.7,l),s+6.1),g(a(19.6,l),s+6.1),g(a(19.6,u+c*.4),s+4.3),g(a(6.7,u+c*.4),s+4.3));for(let e of[9.6,13.15,16.7])x(a,Qk,e,u,1.5,.12,s+.9,s+3.3),x(a,n,e,u,1.25,.2,s+1,s+3.2);A(a,o,c*4.2,1.2,s+1.6,s+3.8,n,!0),h(a(13,u),7,s+6)}k(a,13.15,4.6,s+8,s+14,s+15.4,e,t,Qk);for(let e of[-1,1])for(let t of[-.9,.9])x(a,rA,13.15+t,e*2.3,.9,.1,s+11.4,s+13),x(a,rA,13.15+e*2.3,t,.1,.9,s+11.4,s+13);A(a,o,0,2.2,s,s+3.1,`#3a2c28`,!0),x(a,`#59646a`,o+.1,0,.14,5,s+5.6,s+6.2);let c=Array.from({length:12},(e,t)=>[a(o+.12,.7*Math.cos(t*Math.PI/6)),s+7.9+.7*Math.sin(t*Math.PI/6)]);for(let e=0;e<12;e++)u(`#f4f1e6`,g(a(o+.12,0),s+7.9),g(...c[e]),g(...c[(e+1)%12]));x(a,Qk,o,0,.14,.14,s+10.4,s+12),x(a,Qk,o,0,.14,.9,s+11.3,s+11.45);for(let e=0;e<6;e++)x(a,$k,o+.6+e*.4,0,1.2,5.5-e*.1,s-3,s-.05-e*.17);p(`Église Saint-Martin de Tours`,2200)}function te(){for(let{loop:e,floorY:t,Htop:r,obb:i,front:a,ridge:o}of n.hangars?.value||[]){if(o){let{at:e,length:t}=cA(...o.line);for(let n=1;n<t-3;n+=6)x(e,`#98a4ab rib`,n+1.6,0,3.2,1.2,o.y-.15,o.y+.6,`#c9d1d5 seam`)}if(!i){let t=e=>e[0]<-646.8?[-686,-19]:[-604,-32],n=r+.08,i=r+5.6;e.forEach((r,a)=>{let o=e[(a+1)%e.length],s=t(r),c=t(o),l=[[r,o,c,n,n,i]];s[0]!==c[0]&&l.push([r,c,s,n,i,i]);let f=[`#a9b4bc seam`,`#a3aeb6 seam`,`#aeb8bf seam`];for(let[e,t,n,r,i,o]of l)u(f[a%3],g(e,r),g(t,i),g(n,o));let{at:p,length:m}=cA(r,o),h=Math.sign((s[0]-r[0])*(p(0,1)[0]-r[0])+(s[1]-r[1])*(p(0,1)[1]-r[1])),_=([e,t])=>{for(let[n,r,i,a,o,s]of l){let c=(r[1]-i[1])*(n[0]-i[0])+(i[0]-r[0])*(n[1]-i[1]),l=((r[1]-i[1])*(e-i[0])+(i[0]-r[0])*(t-i[1]))/c,u=((i[1]-n[1])*(e-i[0])+(n[0]-i[0])*(t-i[1]))/c;if(l>=0&&u>=0&&l+u<=1)return[e,l*a+u*o+(1-l-u)*s+.09,t]}};for(let e=4.6;e<m-4;e+=9.2)for(let t=3;t<40;t+=7){let n=[_(p(e,h*t)),_(p(e+.92,h*t)),_(p(e+.92,h*(t+3.4))),_(p(e,h*(t+3.4)))];n.every(Boolean)&&d(`#d3dfe0 glass`,...n)}})}e.forEach((n,i)=>{let{at:o,length:s}=cA(n,e[(i+1)%e.length]),c=(e,t,n,r,i,a)=>_(e,o(t,-r),o(t+n,-r),i,a);if(c(`#184257`,0,s,.14,r-1.54,r+.1),c(iA,0,s,.16,r-1.54,r-1.33),c(nA,0,s,.13,t-.5,t+.62),c(Qk,0,s,.3,r-.02,r+.2),c(nA,.25,.22,.28,t-.3,r),s<16||!a[i]){for(let e=3;e<s-4;e+=5)c(Qk,e,2.6,.17,r-3.55,r-2.15),c(eA+` glass`,e+.15,2.3,.2,r-3.4,r-2.3);s>6&&(c(rA,s/2-.6,1.2,.19,t,t+2.3),x(o,tA,s/2,-.55,1.8,.75,t+2.45,t+2.6));return}let l=Math.ceil(s/36),u=s/l;for(let e=0;e<l;e++){let n=e*u,i=(u-3)/6;c(rA,n+1,u-2,.24,t,r-1.6),x(o,nA,n+u/2,-.46,u-1,.9,r-1.95,r-1.58,Qk);for(let e of[n+u*.25,n+u*.75])x(o,rA,e,-1.05,.12,.5,r-2.1,r-1.96),x(o,`#fff1c4`,e,-1.25,.45,.3,r-2.22,r-2.08);for(let e of[n+.72,n+u-.72])x(o,nA,e,-.6,.14,.14,t-.2,r-1.9);for(let e=0;e<6;e++){let a=n+1.5+i*e,s=.33+.09*Math.abs(e-2.5),l=e%2?`#a4b6bc rib`:`#c2ced1 rib`,u=o(a,-s),f=o(a+i-.12,-s);d(l,g(u,t+.12),g(u,t+2.1),g(f,t+2.1),g(f,t+.12),.5,1,1,.5),_(l,u,f,t+2.1,r-2.05),c(eA,a+.12,i-.35,s+.05,r-4.2,r-3.1),c(nA,a,i-.12,s+.05,t+.12,t+.41)}for(let e=0;e<3;e++)c(e===2?iA:Qk,n+1.2+e*.84,.58,.24,r-1.1,r-.22);x(o,`#e6a22b`,n+.75,-.8,.29,.29,t-.2,t+1.35)}})}p(`Airport detail`,1550)}let ne;function re(){for(let[e,t]of C.pools||[])v(`#12586a`,e,t+.05);C.forEach(([e,t,n,r],i)=>{let a=Math.sin(i*12.9898+1)*43758.5453,o=a-Math.floor(a);o<.48||_(o>.93?`#9eaeb9`:o>.77?`#f2cca1`:o>.62?`#d29354`:`#93633f`,e,t,n,r)});let t=e(new a({side:2,transparent:!0,forceSinglePass:!0,blending:2,depthWrite:!1,fog:!1}));t.onBeforeCompile=jn,ne=p(`Maho windows`,2200,t),ne.renderOrder=901}function ie({at:t,dark:n}){let r=e(new Y);r.setAttribute(`position`,new W(t,3)),r.setAttribute(`color`,new W(n.flatMap(e=>[0,0,0,e]),4)),r.computeBoundingSphere();let i=new tt(r,e(new a({vertexColors:!0,transparent:!0,forceSinglePass:!0,side:2,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));i.name=`Maho shade`,i.userData.range=700,i.renderOrder=1,s.add(i)}let F=!1,I=!1,oe=!1,se=e=>{if(!F&&(e||i===`sxm`)&&(C=Pk({quad:d,panel:_,cap:v,sides:y,slab:b,box:x,tri:u,round:S,mark:h,axis:cA,pen:l,height:pn(t.field,r,t.airport.ground),finish:p}),ie(C.shade),F=!0),e&&!I){ce(),w(),E();for(let e of Ht)Kt(l,e,r,(e,t,n,r)=>h([e,t],n,r)),l.part=`far`,Zt(l,e,r),l.part=`plain`,p(e.name,e.range).userData.fine=600;D(),ee(),N(),P(),ce(),zt({quad:d,tri:u,box:x,axis:cA,slab:b,hall:O,windows:j,mark:h,height:pn(t.field,r,t.airport.ground),finish:p}),I=!0}},ce=()=>{l.count()&&p(`Maho details`,260)};function L({x:e,z:t}){let n=C.fine,r=performance.now()+3;if(!(!n?.length||Math.hypot(e+1340,t+20)>420)){for(;n.length&&l.count()<6e4&&performance.now()<r;)n.pop()();(!n.length||l.count()>=6e4)&&ce()}}return s.userData.prepare=se,s.userData.liner=(e,...t)=>{ce();let n=[...c];T({length:0,at:(e,t)=>[e,t]},0,0,e,...t),c.clear();for(let[e,t]of n)c.set(e,t);let r=p(`Sailing ship`,9e3);return s.remove(r),r},s.userData.roofAt=(e,t)=>c.get(m(Math.floor(e/16),Math.floor(t/16)))||0,s.userData.update=(e,t,r,a)=>{(r||a>.1)&&se(r);let o=t>0||!r;o&&!oe&&(F||a>.1)&&(ce(),te(),oe=!0);let c=n.harbour?.value;c&&ne&&ne.material.color.setScalar(n.lampsOn.value),c&&F&&!ne&&(ce(),re());let l=r||t>1;t&&l&&L(e.position);for(let n of s.children){if(n===ne&&!c){n.visible=!1;continue}let a=n.geometry.boundingSphere,u=n.name===`Maho details`?t>0&&l&&(r||i===`sxm`):n.name===`Airport detail`?o:r||i===`sxm`&&n.name.startsWith(`Maho`),d=e.position.distanceTo(a.center)-a.radius,f=t?1:.84;n.receiveShadow=s.receiveShadow&&n!==ne,n.geometry.userData.story&&n.geometry.setDrawRange(0,n.userData.count=r&&d<(n.userData.fine??1/0)*f?n.userData.all:n.geometry.userData.story),n.castShadow=l&&n.receiveShadow&&!!n.geometry.userData.casting,n.visible=u&&d<n.userData.range*f}},s}var uA=JSON.parse(`[["Anguilla",[456,0,-2169,375,0,-2119,433,0,-2073,433,0,-1964,347,0,-1894,175,0,-1834,142,0,-1800,193,0,-1785,159,0,-1706,-237,0,-1663,-279,0,-1633,-309,0,-1565,-403,0,-1531,-494,0,-1443,-567,0,-1439,-578,0,-1404,-678,0,-1319,-641,0,-1314,-577,0,-1352,-556,0,-1337,-523,0,-1369,-434,0,-1327,-368,0,-1373,-346,0,-1333,-276,0,-1429,-196,0,-1410,-59,0,-1508,46,0,-1483,48,0,-1404,175,0,-1447,214,0,-1432,229,0,-1457,332,0,-1489,414,0,-1636,437,0,-1629,418,0,-1578,473,0,-1641,519,0,-1627,531,0,-1653,619,0,-1670,661,0,-1736,775,0,-1745,781,0,-1801,1020,0,-1878,1006,0,-1944,1052,0,-1971,1071,0,-2023,1130,0,-1986,1268,0,-2039,1252,0,-2067,1305,0,-2076,1306,0,-2178,1350,0,-2195,1364,0,-2238,1309,0,-2261,1292,0,-2311,1355,0,-2376,1415,0,-2399,1462,0,-2484,1510,0,-2496,1484,0,-2543,1515,0,-2601,1482,0,-2601,1450,0,-2539,1378,0,-2500,1357,0,-2457,1273,0,-2459,1139,0,-2385,1104,0,-2409,1114,0,-2439,921,0,-2361,858,0,-2397,581,0,-2271,449,72,-1943,225,63,-1838,883,63,-2034,862,0,-2027,624,60,-2125,365,59,-1859,890,1,-2048,281,55,-1726,260,2,-1803,316,61,-1866,-76,51,-1656,533,19,-2027,449,67,-2027,449,11,-1992,904,1,-2020,162,46,-1684,309,13,-1768,330,58,-1740,1219,43,-2377,393,22,-1887,407,63,-1915,442,64,-1845,869,40,-2293,470,55,-1999,680,46,-1859,1107,39,-2286,561,20,-1908,617,37,-1670,183,40,-1824,-48,8,-1677,92,38,-1698,-48,42,-1656,1289,33,-2447,435,42,-2027,253,5,-1747,883,52,-2027,617,0,-1677,1037,10,-2286,981,36,-2181,645,26,-2027,-216,29,-1621,764,54,-2286,232,31,-1852,239,56,-1838,-125,35,-1670,309,56,-1803,323,19,-1775,960,28,-2363,1142,27,-2034,1121,3,-2118,1184,29,-2097,1163,3,-2153,456,21,-1978,477,55,-1964,288,57,-1831,932,26,-1957,890,0,-2020,-384,25,-1474,316,41,-1880,694,31,-2209,680,55,-2125,806,40,-2118,883,1,-2167,792,20,-2181,456,29,-2062,876,49,-2034,869,10,-2041,519,30,-2202,1079,24,-2041,610,3,-1670,442,23,-2153,197,5,-1810,421,41,-1887,792,23,-1838,428,5,-1705,344,51,-1761,603,35,-1838,883,26,-2062,1002,7,-2125,1044,24,-2027,1065,17,-2251,1086,31,-2160,1100,10,-2237,1261,29,-2293,1205,11,-2300,1156,28,-2363,407,58,-1873,540,48,-2090,442,51,-2048,113,20,-1460,323,37,-1824,953,15,-2202,1387,19,-2489,190,28,-1838,421,21,-2090,897,1,-1894,897,22,-1943,134,12,-1558,729,31,-1803,1240,17,-2335,323,48,-1803,1177,6,-2405,-188,6,-1649,-160,34,-1635,358,54,-1873,260,19,-1824,435,0,-1992,491,19,-2090,-216,21,-1656,-174,4,-1663,-97,10,-1677,-139,27,-1670,883,30,-2202,855,4,-2195,1261,26,-2153,1261,4,-2195,1233,27,-2230,-258,24,-1635,953,23,-2139,659,27,-2293,729,25,-2286,-622,17,-1348,827,6,-1873,834,22,-1957,820,4,-2013,792,5,-1964,806,20,-1838,1198,5,-2230,484,31,-2153,-293,18,-1509,1233,21,-2209,337,34,-1803,183,1,-1803,1940,0,-2765,1732,0,-2829,1601,0,-2741,1620,0,-2645,1568,0,-2611,1616,0,-2587,1716,0,-2693,1701,24,-2731,1750,18,-2731,1652,17,-2633,1680,5,-2689,1631,18,-2752,1610,13,-2612,-819,0,-2483,-737,0,-2496,-806,0,-2509,-823,0,-2529,-870,0,-2525,-874,0,-2510,-790,14,-2494,-633,0,-2458,-647,0,-2489,-692,0,-2473,-720,0,-2495,-731,0,-2481,-691,0,-2467,-699,0,-2453,-686,0,-2441,-632,0,-2443,-625,0,-2449],[194,16,17,194,17,18,31,32,170,60,61,62,15,194,18,162,28,29,29,30,31,31,170,29,29,170,162,162,170,27,27,28,162,15,18,20,20,14,15,190,9,10,113,9,190,25,26,113,104,26,27,27,170,104,104,170,103,103,102,104,184,9,182,51,188,187,49,50,187,187,50,51,54,188,51,54,55,156,71,72,192,95,71,114,156,55,172,63,60,62,172,55,56,140,72,0,0,1,143,143,1,167,167,180,143,20,18,19,13,14,20,20,21,13,13,21,22,25,113,202,181,9,113,182,9,181,83,26,104,83,102,183,104,102,83,117,183,184,83,183,117,184,182,176,117,184,176,113,26,176,176,26,83,176,83,117,187,124,123,123,49,187,111,151,154,52,53,54,54,51,52,200,124,203,203,124,187,187,188,203,114,71,193,193,71,192,95,114,186,134,135,186,152,151,87,87,128,152,157,98,200,157,156,172,172,91,157,91,66,174,58,59,60,58,60,63,140,0,201,143,180,201,201,0,143,2,180,167,137,180,2,125,126,96,125,96,86,86,179,125,11,113,190,202,113,11,190,10,11,11,12,202,202,12,130,130,12,13,130,13,22,24,25,202,22,23,24,130,22,24,24,202,130,181,113,175,175,182,181,175,113,176,176,182,175,80,32,33,123,124,122,122,124,154,154,151,122,200,98,155,155,124,200,154,124,155,191,151,111,111,110,164,164,110,120,120,95,164,164,135,191,191,111,164,189,200,203,189,156,157,157,200,189,189,54,156,189,188,54,203,188,189,193,192,132,132,114,193,192,72,132,70,71,95,70,95,120,120,110,68,110,98,68,68,98,67,68,69,120,152,128,44,201,180,160,160,140,201,67,98,158,158,98,157,157,91,158,158,91,174,174,67,158,63,64,165,58,63,165,165,64,65,105,56,65,105,66,91,105,91,172,105,172,56,65,56,57,57,58,165,165,65,57,86,96,85,103,170,88,8,103,88,170,32,88,88,32,80,88,80,107,107,8,88,7,8,107,81,144,7,107,81,7,5,6,101,144,166,101,101,166,5,40,97,149,149,147,38,96,126,84,84,112,160,160,180,84,84,180,137,85,96,84,84,137,85,90,80,33,33,147,90,38,147,36,36,37,38,121,123,122,121,49,123,121,48,49,47,48,121,141,151,152,122,151,141,121,122,141,111,154,153,153,154,155,153,110,111,153,98,110,155,98,153,191,135,150,150,135,134,186,135,185,185,135,164,185,95,186,164,95,185,197,134,133,133,112,197,136,134,186,133,134,136,136,132,133,186,114,136,136,114,132,45,152,44,196,76,197,161,106,85,85,137,161,2,106,161,137,2,161,74,144,81,74,166,144,115,166,74,94,147,149,125,179,3,7,144,205,205,144,101,205,6,7,101,6,205,109,149,38,109,39,40,40,149,109,90,147,148,148,147,94,94,204,148,34,147,33,36,147,34,34,35,36,46,47,121,46,121,141,141,152,46,46,152,45,150,134,139,197,76,139,139,134,197,79,191,150,87,151,79,79,151,191,79,150,139,77,140,160,133,132,77,160,112,77,77,112,133,77,72,140,132,72,77,196,195,168,168,43,44,44,128,168,41,43,168,197,112,198,196,197,198,112,97,198,198,195,196,198,97,146,146,195,198,116,115,74,81,178,116,74,81,116,94,149,99,84,126,99,99,112,84,99,97,112,149,97,99,73,126,125,73,125,3,3,93,73,99,126,73,73,94,99,78,204,94,127,178,81,127,81,118,116,178,127,127,115,116,109,38,142,89,80,90,107,80,89,89,81,107,118,81,89,168,128,169,169,196,168,169,128,87,146,97,171,171,42,146,171,97,40,40,41,171,171,41,42,199,195,146,146,42,199,168,195,199,199,41,168,78,94,159,4,93,3,127,118,163,163,204,78,100,39,109,142,39,100,100,109,142,119,90,148,89,90,119,148,204,119,119,118,89,75,87,79,129,196,169,108,76,129,129,76,196,169,87,129,75,108,129,129,87,75,145,94,73,159,94,145,73,93,145,4,131,177,173,204,163,163,118,173,119,204,173,173,118,119,82,127,163,131,115,82,82,115,127,177,131,82,163,78,82,82,78,177,138,76,108,139,76,138,138,108,75,92,78,159,177,78,92,145,93,92,92,159,145,92,93,4,92,4,177,85,179,86,85,106,179,75,79,138,79,139,138,214,206,207,212,206,214,213,212,214,214,207,213,218,210,211,218,211,215,217,207,208,213,207,217,215,212,216,216,212,213,216,213,217,217,208,216,216,208,209,209,215,216,218,215,209,209,210,218,223,224,222,222,224,219,219,220,225,221,222,219,221,219,225,225,220,221,226,233,234,234,235,226,229,230,228,231,227,228,226,227,231,231,233,226,232,233,231]],["St Barthélemy",[2570,0,1414,2711,0,1512,2756,0,1607,2742,0,1616,2711,0,1574,2709,0,1613,2767,0,1647,2845,0,1781,2881,0,1802,2912,0,1735,2940,0,1726,2978,0,1781,2989,0,1743,3016,0,1754,3020,0,1714,3064,0,1694,3108,0,1715,3130,0,1762,3161,0,1747,3184,0,1653,3311,0,1589,3351,0,1626,3353,0,1547,3385,0,1504,3378,0,1440,3324,0,1501,3301,0,1487,3296,0,1423,3261,0,1468,3233,0,1445,3244,0,1406,3179,0,1446,3187,0,1366,3138,0,1390,3118,0,1344,3047,0,1472,2990,0,1484,2965,0,1455,2915,0,1495,2919,0,1523,2879,0,1527,2837,0,1495,2846,0,1445,2819,0,1449,2799,0,1421,2805,0,1375,2758,0,1371,2741,0,1316,2666,0,1349,2619,0,1317,2599,0,1342,2549,0,1239,2504,0,1260,2549,0,1282,2540,0,1318,2486,0,1327,2527,0,1347,2533,0,1385,3207,259,1575,3081,231,1610,3144,24,1589,3116,217,1533,2850,189,1659,2570,176,1365,2654,168,1435,2941,143,1673,3018,9,1638,2584,141,1379,2969,141,1526,3025,41,1568,3137,134,1729,2752,126,1470,3130,155,1680,2780,124,1575,3144,104,1547,2948,21,1638,3088,70,1561,2668,11,1470,2731,111,1358,2920,124,1596,3102,102,1456,2899,41,1617,3249,43,1533,2885,100,1750,3004,126,1589,2962,18,1582,3333,91,1568,2640,98,1456,3172,126,1484,3186,97,1526,2773,86,1386,2703,48,1393,2682,108,1442,2766,44,1519,3193,36,1617,3228,107,1610,2787,90,1673,3116,52,1610,2990,54,1561,2570,76,1330,2822,48,1603,2794,116,1624,2752,80,1372,2969,71,1743,3347,71,1533,3158,70,1414,2990,27,1603,2969,21,1659,2955,120,1687,3116,156,1554,2738,136,1393,3025,104,1596,2801,14,1547,3235,152,1582,2892,131,1708,2892,183,1652,3046,91,1526,3011,14,1526,3095,132,1575,2759,26,1379,3095,66,1491,3137,55,1470,3221,136,1533,3228,21,1505,2745,39,1372,3004,65,1722,2801,72,1477,3263,16,1610,2948,59,1491,3060,172,1582,3053,34,1554,2990,66,1680,2752,73,1365,2556,129,1344,3067,50,1652,3095,201,1638,2703,37,1463,2703,110,1428,2542,50,1260,2864,76,1778,2654,17,1379,2619,124,1365,2640,17,1358,2640,99,1407,2612,122,1414,3102,59,1379,3095,0,1407,3116,74,1400,2549,49,1260,3158,25,1694,2731,97,1337,2948,64,1561,2857,94,1610,2885,25,1603,2864,14,1582,2556,133,1379,2766,0,1379,2682,79,1386,2703,19,1358,3284,17,1547,3046,103,1603,2773,18,1428,2745,138,1428,2829,45,1463,3361,51,1505,3130,38,1575,2759,40,1386,2927,80,1631,2181,0,941,2162,0,982,2176,0,996,2189,0,992,2194,0,956,2229,0,948,2231,0,915,2157,0,886,2112,0,894,2102,0,912,2104,0,928,2160,0,920,2745,0,1214,2765,0,1192,2775,0,1166,2773,0,1152,2754,0,1157,2743,0,1152,2692,0,1186,2687,0,1213,2692,0,1225,2713,0,1229],[54,55,56,35,80,146,22,23,104,138,51,52,7,8,139,70,17,18,16,17,70,70,18,149,70,72,16,149,72,70,33,105,32,146,80,147,147,80,105,147,105,33,164,23,24,104,23,164,120,80,35,120,35,116,116,61,120,62,96,114,7,139,83,114,96,83,83,96,7,139,8,83,3,4,5,101,96,62,62,100,101,163,41,42,126,41,163,112,41,126,112,100,154,127,95,19,19,72,149,149,18,19,97,72,19,19,60,97,62,114,115,97,60,165,16,72,15,15,72,134,15,134,66,135,72,97,134,72,135,33,34,145,147,33,145,145,146,147,105,80,121,121,80,120,121,61,88,120,61,121,113,95,127,40,41,112,112,154,40,66,111,106,106,107,66,151,39,79,79,39,40,40,154,79,68,39,151,109,61,76,76,61,116,22,104,86,86,21,22,20,21,86,13,125,12,12,125,103,103,11,12,103,125,108,154,100,152,152,100,62,115,81,152,152,62,115,6,96,101,3,5,6,6,2,3,101,2,6,138,52,53,163,42,43,43,126,163,73,100,112,101,100,73,73,2,101,73,4,2,19,95,94,94,60,19,167,81,115,79,81,167,14,125,13,59,134,135,135,97,59,31,105,121,121,88,31,159,127,20,113,127,159,159,20,86,86,104,159,153,81,79,79,154,153,152,81,153,153,154,152,38,39,128,128,39,68,68,36,128,36,37,128,128,37,38,68,151,98,76,116,130,165,109,118,118,109,76,118,97,165,59,97,118,10,103,108,115,114,65,65,114,10,10,108,65,167,115,65,108,107,65,56,57,155,155,57,0,155,0,67,67,63,155,49,142,48,148,51,138,148,138,53,1,4,93,93,4,73,73,112,93,71,1,93,112,126,93,93,126,71,75,79,167,75,107,106,65,107,75,75,167,65,165,60,74,74,109,165,74,61,109,88,61,74,89,88,74,58,60,94,74,60,58,58,89,74,58,95,113,94,95,58,66,107,131,131,125,14,131,15,66,14,15,131,108,125,131,131,107,108,66,134,160,160,134,59,160,111,66,123,88,89,117,68,98,117,36,68,35,36,117,116,35,117,106,111,84,98,151,85,85,151,79,85,106,84,84,98,85,75,106,85,85,79,75,83,8,9,9,114,83,10,114,9,143,64,157,77,64,87,50,142,49,50,63,67,118,76,129,129,76,130,129,59,118,160,59,129,129,111,160,31,88,29,29,88,123,58,113,122,122,89,58,123,89,122,159,104,25,26,159,25,25,104,164,164,24,25,117,98,69,69,98,84,130,116,69,69,116,117,84,111,69,69,111,129,129,130,69,67,0,144,144,0,87,87,64,144,144,64,143,143,157,140,48,142,140,157,48,140,141,142,50,50,67,141,141,67,144,144,143,141,140,142,141,141,143,140,99,63,50,53,54,99,49,53,99,90,44,45,78,91,110,110,91,137,91,157,137,30,31,29,29,123,28,26,27,28,82,123,122,82,159,26,82,113,159,122,113,82,28,123,82,82,26,28,133,63,99,133,56,155,155,63,133,54,56,133,99,54,133,150,47,48,150,78,132,132,47,150,158,157,91,158,91,78,158,48,157,150,48,158,158,78,150,71,126,161,161,126,43,43,44,161,161,44,90,90,166,161,136,1,71,77,1,136,156,166,90,90,45,156,124,78,110,132,78,124,110,166,124,162,110,137,162,166,110,161,166,162,162,71,161,136,71,162,162,137,136,92,77,136,136,137,92,92,64,77,157,64,92,137,157,92,119,166,156,102,132,124,119,156,46,102,119,46,46,132,102,156,45,46,124,166,102,102,166,119,179,174,175,169,170,171,176,177,179,176,179,175,179,177,178,169,171,172,168,169,172,168,174,179,173,174,168,172,173,168,180,185,186,181,185,180,186,187,189,189,180,186,181,182,184,184,185,181,184,182,183,189,187,188]],["Saba",[-1300,0,4356,-1323,0,4363,-1403,0,4323,-1485,0,4383,-1519,0,4377,-1514,0,4433,-1533,0,4446,-1582,0,4590,-1582,0,4658,-1566,0,4678,-1509,0,4707,-1384,0,4723,-1201,0,4664,-1196,0,4625,-1153,0,4563,-1161,0,4536,-1132,0,4530,-1120,0,4500,-1142,0,4462,-1182,0,4469,-1198,0,4449,-1182,0,4426,-1192,0,4406,-1160,0,4404,-1154,0,4383,-1182,0,4357,-1240,0,4374,-1365,846,4498,-1246,475,4603,-1547,361,4596,-1456,324,4547,-1309,420,4547,-1386,523,4589,-1470,464,4512,-1302,177,4624,-1260,345,4638,-1155,200,4505,-1302,55,4666,-1519,232,4568,-1554,318,4582,-1519,322,4631,-1491,187,4624,-1428,305,4666,-1428,520,4428,-1239,471,4568,-1225,178,4533,-1253,121,4470,-1295,309,4400,-1239,168,4393,-1281,406,4449,-1393,269,4624,-1456,361,4631,-1498,138,4407,-1274,367,4505,-1253,259,4540,-1281,276,4477,-1316,140,4365,-1323,123,4365,-1547,115,4540,-1456,142,4666,-1225,438,4582,-1498,152,4645,-1526,199,4659,-1435,468,4512,-1393,811,4491,-1197,167,4575,-1379,548,4554,-1407,608,4533,-1218,97,4386,-1449,268,4589,-1421,393,4610,-1225,223,4505,-1190,97,4505,-1225,247,4631,-1246,176,4659,-1288,20,4680,-1274,426,4610,-1442,566,4491,-1568,168,4575,-1568,126,4568,-1435,452,4456,-1211,254,4554,-1428,177,4687,-1421,597,4491,-1337,30,4358],[6,58,33,33,58,38,79,58,6,6,7,79,33,77,5,5,6,33,43,2,3,63,77,33,33,38,30,30,67,63,63,33,30,40,38,29,7,8,29,29,8,40,50,34,32,31,66,32,32,34,31,32,66,67,37,34,50,50,11,37,37,11,75,47,49,48,26,0,47,47,48,26,43,3,52,3,4,52,52,4,5,31,34,76,44,31,76,76,28,44,67,66,27,55,49,27,27,66,31,27,49,47,47,43,27,27,31,53,27,53,55,55,53,46,46,49,55,48,49,46,46,20,48,48,20,22,24,25,22,22,23,24,10,11,82,59,10,82,42,51,59,42,59,82,42,11,50,82,11,42,62,8,9,40,8,62,9,10,62,41,38,40,79,7,78,45,81,72,44,81,45,72,81,15,15,81,65,65,14,15,41,51,69,69,67,30,32,67,69,30,38,69,69,38,41,84,2,43,44,28,60,60,81,44,65,81,60,27,43,64,64,67,27,22,20,21,26,48,68,68,48,22,68,25,26,22,25,68,61,10,59,62,10,61,59,51,61,61,51,41,61,40,62,41,40,61,29,38,39,39,79,78,38,58,39,39,58,79,39,7,29,78,7,39,54,44,45,53,31,54,54,31,44,45,72,71,71,20,46,46,53,71,19,20,71,71,72,19,71,53,54,54,45,71,16,17,36,15,16,36,36,72,15,36,17,18,36,18,19,19,72,36,69,51,70,70,51,42,42,50,70,70,50,32,70,32,69,57,43,47,84,43,57,35,28,76,76,34,35,35,34,37,37,75,35,35,75,74,13,65,60,13,14,65,64,43,80,5,77,80,52,5,80,80,43,52,47,0,56,57,47,56,1,84,57,56,0,1,1,57,56,35,74,73,73,28,35,60,28,73,13,60,73,74,75,12,73,74,12,12,13,73,75,11,12,80,77,83,83,64,80,83,77,63,63,67,83,83,67,64]],["Sint Eustatius",[1628,0,6346,1662,0,6333,1698,0,6280,1727,0,6174,1714,0,6127,1665,0,6081,1637,0,6082,1584,0,6035,1559,0,6034,1521,0,5984,1452,0,5984,1393,0,5949,1350,0,5900,1374,0,5843,1345,0,5796,1260,0,5811,1267,0,5784,1239,0,5754,1249,0,5731,1232,0,5734,1222,0,5706,1175,0,5700,1147,0,5790,1161,0,5849,1121,0,5921,1185,0,6109,1281,0,6180,1299,0,6230,1279,0,6233,1298,0,6236,1360,0,6337,1404,0,6364,1511,0,6380,1576,577,6253,1184,275,5777,1254,211,6036,1548,325,6246,1562,481,6197,1541,493,6274,1534,162,6141,1520,458,6204,1527,290,6232,1324,167,5854,1296,24,5931,1205,209,5896,1646,153,6218,1506,390,6253,1457,192,6197,1198,195,5728,1254,52,5875,1590,177,6155,1569,412,6225,1590,489,6225,1191,124,5847,1184,146,6064,1226,77,5987,1156,149,5945,1170,19,6001,1254,179,5966,1303,45,6022,1527,152,6323,1569,226,6330,1149,160,5903,1261,37,6085,1457,162,6281,1268,133,5896,1261,55,5931,1226,93,6050,1198,180,6029,1198,100,6099,1611,248,6288,1569,517,6274,1303,114,5980,1275,160,6050,1156,0,6001,1275,90,6008,1597,486,6246,1170,81,6050,1226,111,5896,1191,93,5826,1177,163,5812,1359,108,5840,1240,158,5910,1247,94,5938,1282,106,6057,1317,44,6085,1562,532,6267,1520,319,6295,1170,77,5721,1240,158,5959,1247,77,5784,1310,134,5826,1296,27,5812,1170,111,5861,1513,353,6232,1499,386,6225,1219,15,6120,1170,107,6029,1331,117,5889],[48,20,21,61,32,0,91,14,92,91,42,81,81,14,91,88,21,22,48,21,88,47,10,85,70,1,2,0,1,70,61,0,70,50,7,39,47,40,39,39,10,47,39,40,37,37,50,39,6,7,50,50,4,6,2,3,45,45,3,4,45,4,50,45,76,70,70,2,45,64,32,60,60,32,61,31,32,64,31,64,30,13,14,81,26,47,85,71,61,70,39,7,8,9,10,8,8,10,39,6,4,5,52,50,37,45,50,52,52,76,45,88,22,34,34,48,88,17,48,34,34,90,17,17,90,16,84,73,63,63,85,84,63,96,26,26,85,63,69,25,96,54,25,69,69,96,63,58,72,43,56,44,62,62,24,56,67,68,54,67,54,69,69,63,67,91,92,49,49,42,91,65,42,49,44,83,82,82,65,49,66,43,65,66,83,58,58,43,66,82,83,66,66,65,82,27,47,26,27,64,47,84,85,59,11,72,59,59,73,84,85,10,59,59,10,11,52,37,51,19,48,17,17,18,19,19,20,48,54,68,77,77,68,97,77,25,54,77,24,25,13,81,12,43,72,12,12,72,11,58,83,89,89,55,58,56,55,89,89,83,44,89,44,56,56,24,74,74,24,77,77,97,74,79,90,34,78,44,82,82,49,78,30,64,29,29,64,27,27,28,29,75,72,58,59,72,75,58,55,75,75,73,59,95,40,47,47,64,95,95,64,46,60,61,38,38,61,71,33,76,52,33,52,51,81,42,98,12,81,98,98,43,12,98,42,65,65,43,98,57,55,56,57,56,74,57,68,55,97,68,57,74,97,57,15,90,79,49,92,15,16,90,15,34,22,80,79,34,80,62,44,93,78,49,53,53,49,15,15,79,53,53,44,78,93,44,53,75,55,35,35,73,75,63,73,35,67,63,35,87,60,38,38,46,87,87,64,60,46,64,87,36,46,38,33,51,36,23,79,80,53,79,23,23,93,53,80,22,23,23,24,62,23,62,93,41,46,36,36,51,41,37,40,41,51,37,41,86,71,33,86,33,36,38,71,86,36,38,86,95,46,94,94,46,41,94,40,95,41,40,94,71,70,33,70,76,33,35,68,67,55,68,35]]]`);function dA(){let e=[],t=[];for(let[,n,r]of uA){let i=e.length/3;n.forEach((t,n)=>e.push(n%3==1?t:t*10));for(let e=0;e<r.length;e+=3)t.push(r.slice(e,e+3).map(e=>i+e))}let n=t=>t.reduce((t,n)=>t+Math.hypot(e[3*n],e[3*n+2]),0);return{position:new Float32Array(e),index:new Uint16Array(t.sort((e,t)=>n(t)-n(e)).flat())}}function fA(e,t,n,r){let{position:i,index:a}=dA(),o=e(new Y);o.setAttribute(`position`,new Ve(i,3)),o.setIndex(new Ve(a,1)),o.computeVertexNormals();let s=new tt(o,e(new xe({uniforms:{...r,clear:{value:1}},fog:!1,vertexShader:`varying vec3 vWorld, vN;
      void main(){
        vWorld = position; vN = normal;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
        gl_Position.z = gl_Position.w * .999995;
      }`,fragmentShader:`${t} uniform float clear; varying vec3 vWorld, vN;
      void main(){
        vec3 to = vWorld - cameraPosition; float far = length(to); to /= far;
        vec3 air = min(skyAt(normalize(vec3(to.x, .004, to.z))) * unveil, 1.);
        vec3 land = mix(vec3(.03, .055, .075), vec3(.13, .15, .11), max(dot(normalize(vN), sunDir), 0.) * sunUp);
        gl_FragColor = vec4(mix(air, land, exp(-far / (42000. * clear * clear))), 1.);
        #include <colorspace_fragment>
        ${n}
      }`})));return s.name=`horizon`,s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.renderOrder=2.5,s}var pA=e=>{let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)},mA=[[1250,420],[700,620],[-1330,330],[-1560,330],[-2170,-700],[6350,2060],[5900,2050],[6750,2230],[4750,2520],[2840,1900],[2280,-2900],[2010,-3250],[300,-2330],[3180,-5650],[5150,-6750],[5560,-7080],[7e3,-8250],[9150,-7050],[9480,-5700],[9320,-4720],[10230,-2050],[9700,-210],[900,-700],[1480,-860],[-3150,-900],[-2740,-3380]],hA=[[-2350,640],[-900,1350],[1500,2650],[3450,2700],[5050,4500],[4300,-7750],[2100,-6500],[2700,-8300],[6400,-9300],[10700,-5900],[11300,-3300],[-4300,-900]],gA=`${Gt}
  attribute vec4 ring, beat; attribute float calm; uniform float clock;   // calm: how much of the swell reaches this place
  float hash(float n){ return fract(sin(n * 12.9898 + 4.1) * 43758.5453); }
  // since: seconds after the last leap began. off, land: where that leap leaves the water and where it ends. ahead: the way it goes.
  void leap(float t, out float since, out float lasts, out vec2 off, out vec2 down, out vec2 ahead){
    float turn = floor(t / beat.z + beat.w), now = fract(t / beat.z + beat.w) * beat.z, own = hash(turn * 1.31 + beat.w * 77.);
    lasts = beat.y / 4.905;
    if (ring.z > 40.) {
      float start = .4 + own * (beat.z - 5.6), a0 = ring.w + (t - now + start) * beat.x / ring.z, a1 = a0 + lasts * beat.x / ring.z;
      since = now - start; off = ring.xy + ring.z * vec2(cos(a0), sin(a0)); down = ring.xy + ring.z * vec2(cos(a1), sin(a1)); ahead = normalize(down - off);
    } else {
      // The whole school goes within four seconds; each fish jumps one to three times, on and on the same way.
      float hops = 1. + floor(hash(turn * 2.7 + beat.w * 31.) * 2.99), gap = lasts + .22, start = own * 3.4, k = clamp(floor((now - start) / gap), 0., hops - 1.), a = hash(turn * .71 + beat.w * 13.) * 6.2832, b = hash(floor(t / beat.z + ring.w) + ring.x) * 6.2832 + (own - .5) * .9;
      ahead = vec2(cos(b), sin(b)); off = ring.xy + ring.z * sqrt(own) * vec2(cos(a), sin(a)) + ahead * k * gap * beat.x; down = off + ahead * lasts * beat.x; since = now - start - k * gap;
    }
  }`,_A=`${gA}
  attribute vec3 color; uniform vec3 keyDir; uniform float reach; varying vec3 vN, vTint, vLook; varying float vDeep;
  void main(){
    float since, lasts; vec2 off, down, ahead; leap(clock, since, lasts, off, down, ahead);
    bool pod = ring.z > 40.; float air = step(0., since) * step(since, lasts), k = clamp(since / lasts, 0., 1.), y, pitch, bend = 0.; vec2 here;
    if (pod) {
      float a = ring.w + clock * beat.x / ring.z; here = ring.xy + ring.z * vec2(cos(a), sin(a)); ahead = vec2(-sin(a), cos(a));
      // Between leaps it rolls at the surface to breathe: the back and the fin come up and go down.
      float roll = clock * 1.9 + beat.w * 40., near = smoothstep(0., 1.1, min(abs(since), abs(since - lasts)));
      float swim = mix(-1.1, -.42 + .4 * sin(roll), near), dive = .28 * cos(roll) * near;
      float rise = beat.y * since - 4.905 * since * since;
      y = mix(swim, rise, air); pitch = mix(dive, atan(beat.y - 9.81 * since, beat.x) * .92, air);
      if (air < .5) { float edge = since < 0. ? -since : since - lasts; pitch += (since < 0. ? 1. : -1.) * .9 * (1. - smoothstep(0., .8, edge)); y = max(swim, -beat.y * edge * .9); y = mix(y, swim, smoothstep(.25, 1., edge)); }
      bend = mix(.12 * sin(clock * 7. + beat.w * 9.), mix(-.14, .26, smoothstep(.1, .8, k)), air);
    } else { here = off + ahead * beat.x * since; y = beat.y * since - 4.905 * since * since; pitch = atan(beat.y - 9.81 * since, beat.x); }
    float far = distance(vec3(here.x, 0., here.y), cameraPosition), scale = pod ? 1.3 : 1.5 * (.8 + .4 * beat.w);
    scale *= (pod ? 1. : air) * (1. - smoothstep(reach * .9, reach, far));
    vec3 p = position, n = normal;
    if (pod) { p.y -= bend * p.z * p.z; n.z += 2. * bend * p.z * n.y; p.y += max(0., -p.z - .7) * .5 * sin(clock * 9. + beat.w * 20.) * (1. - air * .6); }
    else { float w = .16 * sin(clock * 38. + beat.w * 50. + p.z * 9.); p.x += w * p.z * abs(p.z) * 6. + .9 * p.z * p.z * sin(since * 9. + beat.w * 6.); }
    float cp = cos(pitch), sp = sin(pitch), tilt = pod ? air * .5 * (beat.w - .5) : (beat.w - .5) * 1.8 * k, ct = cos(tilt), st = sin(tilt);
    p.xy = mat2(ct, st, -st, ct) * p.xy; n.xy = mat2(ct, st, -st, ct) * n.xy;
    p.yz = vec2(p.y * cp + p.z * sp, p.z * cp - p.y * sp); n.yz = vec2(n.y * cp + n.z * sp, n.z * cp - n.y * sp);
    vec2 right = vec2(-ahead.y, ahead.x), q = (ahead * p.z - right * p.x) * scale;
    float sea = waveHeight(here, clock) * calm;
    vec3 world = vec3(here.x + q.x, sea + y + p.y * scale, here.y + q.y);
    vDeep = sea - world.y; vN = vec3(ahead.x * n.z - right.x * n.x, n.y, ahead.y * n.z - right.y * n.x); vTint = color; vLook = cameraPosition - world;
    if (scale <= 0.) world.y = -1e4;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
  }`,vA=`uniform vec3 keyDir; varying vec3 vN, vTint, vLook; varying float vDeep;
  void main(){
    vec3 n = normalize(vN), look = normalize(vLook); if (!gl_FrontFacing) n = -n;
    vec3 lit = vTint * (vec3(.36, .42, .5) * (.65 + .35 * n.y) + vec3(1., .86, .66) * max(dot(n, keyDir), 0.)) + vec3(1., .95, .85) * .75 * pow(max(dot(reflect(-look, n), keyDir), 0.), 26.) + vec3(.55, .68, .8) * .3 * pow(1. - max(dot(n, look), 0.), 3.);   // wet skin
    float sunk = smoothstep(-.02, .06, vDeep);
    gl_FragColor = vec4(mix(lit, mix(lit * vec3(.3, .7, .75), vec3(.02, .17, .22), .55), sunk), mix(1., .75 * exp(-vDeep * 2.1), sunk));
    #include <colorspace_fragment>
  }`,yA=`${gA}
  attribute vec3 bit; uniform float reach; varying vec2 vQ; varying float vKind, vAge, vSeed, vDim;   // bit: kind, seed, 0 leaving 1 landing
  void main(){
    float since, lasts; vec2 off, down, ahead; leap(clock, since, lasts, off, down, ahead);
    bool pod = ring.z > 40.; float age = since - (bit.z > .5 ? lasts : -.03), size = (pod ? 1.5 : .42) * (bit.z > .5 ? 1. : .55), life = bit.x < .5 ? (pod ? 5.5 : 2.6) : pod ? 1.5 : .75, f = age / life;
    vec2 here = bit.z > .5 ? down : off; float far = distance(vec3(here.x, 0., here.y), cameraPosition), a = bit.y * 41.;
    vQ = position.xy; vKind = bit.x; vAge = f; vSeed = bit.y; vDim = 1. - smoothstep(reach * .8, reach, far);
    float sea = waveHeight(here, clock) * calm; vec4 eye;
    if (bit.x < .5) { vec2 q = position.xy * size * (1.1 + 3.4 * sqrt(max(f, 0.))); eye = viewMatrix * vec4(here.x + q.x, sea + .07 + far * .0008, here.y + q.y, 1.); }
    else {
      float up = (bit.x > 1.5 ? 4.6 : 6.4) * (.45 + .75 * hash(bit.y * 7.)) * sqrt(size), out_ = (.5 + 2.1 * hash(bit.y * 13.)) * sqrt(size);
      vec3 p = vec3(cos(a) * (.25 * size + out_ * age), max(up * age - 4.905 * age * age, -.1), sin(a) * (.25 * size + out_ * age)); p.xz += ahead * age * size * 1.6;
      eye = viewMatrix * vec4(here.x + p.x, sea + p.y, here.y + p.z, 1.);
      eye.xy += position.xy * (bit.x > 1.5 ? size * (.22 + .5 * hash(bit.y * 3.)) * (.6 + 1.5 * f) : (.014 + .03 * hash(bit.y * 5.)) * (pod ? 1.4 : .6) + far * .0006);
    }
    if (f < 0. || f > 1. || vDim <= 0.) eye = vec4(0., 0., 1e4, 1.);
    gl_Position = projectionMatrix * eye;
  }`,bA=`uniform sampler2D noiseMap; varying vec2 vQ; varying float vKind, vAge, vSeed, vDim;
  void main(){
    float r = length(vQ), a;
    if (vKind < .5) {
      float grain = texture2D(noiseMap, vQ * .32 + vSeed).r * .65 + texture2D(noiseMap, vQ * .9 - vSeed).r * .35;
      float patch_ = (1. - smoothstep(.1, .95, r)) * smoothstep(.36 + .3 * vAge, .62 + .25 * vAge, grain + .22 * (1. - r)), rings = (1. - smoothstep(0., .09, abs(r - .82))) * .4 + (1. - smoothstep(0., .07, abs(r - .55))) * .3;
      a = (patch_ * 1.1 + rings * (1. - vAge)) * (1. - vAge) * smoothstep(0., .04, vAge);
    } else a = vKind > 1.5 ? (1. - smoothstep(.1, 1., r)) * .75 * (1. - vAge) * (1. - vAge) : (1. - smoothstep(.6, 1., r)) * (1. - vAge * vAge);
    gl_FragColor = vec4(mix(vec3(.8, .9, .94), vec3(1.), .5 + .5 * vQ.y * step(.5, vKind)), min(a, 1.) * vDim);
    #include <colorspace_fragment>
  }`;function xA(e,t,n,r){let i=new Se,{offshore:a,sway:o}=t.far;i.name=`Leapers`;let s={school:[],pod:[]};hA.forEach(([e,t],n)=>{if(a(e,t)<190)return;let r=85+30*pA(n),i=[];for(let a=0;a<9;a++)i.push([e,t,r+(a%3-1)*3.6+pA(n*9+a),a*.062+pA(a+n)*.03+n,5.6,7.6+1.7*pA(n*5+a*3),8+3.4*pA(a*7+n),pA(n*31+a),o(e,t)]);s.pod.push({x:e,z:t,spread:r+10,list:i})}),mA.forEach(([e,t],n)=>{if(a(e,t)<22)return;let r=8+6*pA(n+.4),i=[];for(let a=0;a<14;a++)i.push([e,t,3+5*pA(a+n*3.3),pA(n*7.7),2.5+.8*pA(a),4.4+1.6*pA(a*2.2+n),r,(a+.5)/140+pA(n)*.8,o(e,t)]);s.school.push({x:e,z:t,spread:14,list:i})});let c={clock:n.clock,keyDir:n.keyDir,noiseMap:{value:r}},l=(t,n,r,a,o,s)=>{for(let[e,t]of Object.entries({ring:4,beat:4,calm:1}))n.setAttribute(e,new xt(new Float32Array(o*t),t));n.instanceCount=0,n.boundingSphere=new bt(new Z,1);let l=new tt(e(n),e(new xe({uniforms:{...c,reach:{value:s}},vertexShader:r,fragmentShader:a,side:2,transparent:!0,forceSinglePass:!0,...t===`splashes`?{depthWrite:!1}:Vt})));return l.name=t,l.visible=l.matrixAutoUpdate=!1,i.add(l),l},u={pod:1100,school:300},d=new lt,f=[],p=[];for(let e of[0,1])for(let[t,n]of[[0,1],[2,e?16:7],[1,e?16:7]])for(let r=0;r<n;r++)for(let[n,i]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])f.push(n,i,0),p.push(t,pA(r*3.1+t*17+e*5),e);d.setAttribute(`position`,new W(f,3)),d.setAttribute(`bit`,new W(p,3));let m={school:l(`mullet`,qt(12,!1),_A,vA,42,u.school),pod:l(`dolphin pods`,qt(6,!1),_A,vA,18,u.pod)},h=Object.fromEntries(Object.entries({school:[12,60],pod:[6,220]}).map(([t,[n,r]])=>{let i=m[t].geometry,a=e(qt(n,!0));for(let e of[`ring`,`beat`,`calm`])a.setAttribute(e,i.attributes[e]);return[t,[a,i,r]]})),g=l(`splashes`,d,yA,bA,60,u.pod);g.renderOrder=1;let _=new Z(1e9,0,0),v=(e,t,n)=>{let{ring:r,beat:i,calm:a}=e.attributes;r.setXYZW(t,n[0],n[1],n[2],n[3]),i.setXYZW(t,n[4],n[5],n[6],n[7]),a.setX(t,n[8])};return i.userData.update=(e,t)=>{i.visible=t;let n=e.position;if(!t||_.distanceToSquared(n)<900)return;_.copy(n);let r=0;for(let e of[`pod`,`school`]){let t=s[e].map(e=>[Math.hypot(e.x-n.x,e.z-n.z,n.y)-e.spread,e]).filter(([t])=>t<u[e]).sort((e,t)=>e[0]-t[0]).slice(0,e===`pod`?2:3),[i,a,o]=h[e],c=m[e].geometry=t[0]?.[0]<o?i:a,l=c.boundingSphere??=new bt(new Z,1),f=0;for(let[,e]of t)for(let t of e.list)v(c,f++,t),v(d,r++,t);if(c.instanceCount=f,m[e].visible=f>0,f){l.center.set(t[0][1].x,0,t[0][1].z),l.radius=t.length>1?4e3:t[0][1].spread+12;for(let e of[`ring`,`beat`,`calm`])c.attributes[e].needsUpdate=!0}}d.instanceCount=r,g.visible=r>0,d.boundingSphere.radius=1e5;for(let e of[`ring`,`beat`,`calm`])d.attributes[e].needsUpdate=!0},i}function SA(e,t,n){let r=e(new xe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{noiseMap:{value:t},depth:{value:0},travel:{value:0},aspect:{value:1},ahead:{value:new wt(.5,.5)},fold:{value:new l},lit:{value:new l}},vertexShader:`varying vec2 vUv;
      void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform sampler2D noiseMap; uniform float depth,travel,aspect; uniform vec2 ahead; uniform vec3 fold,lit; varying vec2 vUv;
      void main(){
        vec2 q=(vUv-ahead)*vec2(aspect,1.);
        float r=length(q)+.02;
        // Rags of vapour on a tunnel: they grow as they come, as things do that we fly through.
        vec2 dir=q/r;
        float far=.32/r;
        float n=0.;
        for(int i=0;i<2;i++){
          float k=fract(travel*.5+float(i)*.5), zoom=mix(1.9,.35,k), w=1.-abs(2.*k-1.);
          vec2 p=q*zoom+dir*.05+float(i)*3.7+vec2(.007,-.014)*travel;
          float billow=texture2D(noiseMap,p*.21,1.5).r;
          n+=w*(.58*billow+.42*texture2D(noiseMap,p*.72+billow*.13+.4).r);
        }
        float body=smoothstep(0.,1.,depth*1.9-.62*(1.-n)-.12*min(far,1.));
        float opacity=max(body,smoothstep(.72,1.,depth));
        vec3 c=mix(fold,lit,clamp(.18+.75*n+.35*vUv.y,0.,1.));
        gl_FragColor=vec4(c,opacity);
        #include <colorspace_fragment>
        ${n}
      }`})),i=new tt(e(new N(2,2)),r);return i.frustumCulled=!1,i.renderOrder=910,i}var CA=Math.PI/180,wA=-.48,TA=(e,...t)=>e.roundRect?e.roundRect(...t):e.rect(...t.slice(0,4)),EA=[[-128,.05],[-88,.045],[-50,.036],[0,.026],[50,.036],[88,.045],[128,.05]],DA=(e,t,n,r)=>i=>{let a=i*CA;return[e*Math.sin(a),t-n*(1-Math.cos(a)),-r*Math.cos(a)]},OA=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),kA=e=>t=>{let n=1;for(;n<EA.length-1&&t>EA[n][0];)n++;let r=EA[n-1][0],i=EA[n][0];return OA(e(r),e(i),(t-r)/(i-r))},AA=kA(DA(1.34,-.2,.05,1.5)),jA=kA(DA(1.06,.47,.03,1.02)),MA={sxm:{posts:EA,sill:AA,glass:-.23,bend:.1,tint:{TRIM:`#8d9499`,FRAME:`#565d61`,PAD:`#2f3437`},lip:[[-.225,-1.02],[-.231,-.93],[-.243,-.895],[-.262,-.878],[-.286,-.876],[-.306,-.888],[-.314,-.915]]},sfg:{posts:EA.map(([e,t])=>[e,e?t*1.2:.05]),sill:kA(DA(1.34,-.265,.05,1.5)),glass:-.295,bend:.035,tint:{TRIM:`#a39c8d`,FRAME:`#6a665d`,PAD:`#33302b`},lip:[[-.268,-1.02],[-.27,-.92],[-.274,-.886],[-.283,-.872],[-.297,-.87],[-.308,-.88],[-.314,-.915]]}},NA=`#0a0d0f`,PA=`#ffc72c`,FA=`#58d68d`,IA=`#eef2f3`,LA=`#7b868c`,RA=`#7fdcea`,zA=2048,BA=768,VA=384,HA=(e,t,n=600)=>{e.font=`${n} ${t}px Geist, system-ui, sans-serif`},UA=(e,t,n,...r)=>{e.strokeStyle=t,e.lineWidth=n,e.beginPath();for(let t=0;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()},WA=(e,t,n,r,i,a,o=`center`,s=700)=>{HA(e,a,s),e.fillStyle=i,e.textAlign=o,e.fillText(t,n,r)};function GA(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);t.width=zA,t.height=BA,n.fillStyle=`#363b3e`,n.fillRect(0,0,zA,BA);let r=n.createLinearGradient(0,0,0,430);r.addColorStop(0,`#2c3134`),r.addColorStop(.25,`#4a5054`),r.addColorStop(1,`#3d4346`),n.fillStyle=r,n.fillRect(0,0,zA,430);for(let e of[.5,412,846,1200,1634,2047])UA(n,`#23282a`,3,e,0,e,430);for(let[e,t]of qA){let t=(e+1.02)/2.04*zA;n.fillStyle=`#15181a`,n.beginPath(),TA(n,t-15,40,331.1764705882353,336,20),n.fill(),n.strokeStyle=`#6b7377`,n.lineWidth=2.5,n.stroke();for(let e=0;e<5;e++)n.fillStyle=`#2b3033`,n.fillRect(t+24+e*223.1764705882353/4,382,30,15)}for(let[e,t]of[[424,18],[838,18],[1212,18],[1624,18],[424,412],[1624,412],[18,18],[2030,18]])n.fillStyle=`#1b1f21`,n.beginPath(),n.arc(e,t,7,0,7),n.fill(),UA(n,`#7d868a`,2,e-4,t-4,e+4,t+4);WA(n,`CAPT`,90,416,`#aeb8bc`,17),WA(n,`F/O`,1958,416,`#aeb8bc`,17),WA(n,`GEAR`,1022,408,`#c9d0d3`,18),n.fillStyle=`#23282b`,n.fillRect(0,436,zA,130),n.fillStyle=`#3e4549`,n.beginPath(),TA(n,330,444,1388,112,14),n.fill(),KA[e].forEach(([e],t)=>{let r=380+t*336;WA(n,e,r,468,`#c9d0d3`,19,`left`),n.fillStyle=`#060809`,n.beginPath(),TA(n,r,478,158,62,5),n.fill();for(let e of[0,1])n.fillStyle=`#191d1f`,n.fillRect(r+252,474+e*38,42,30),n.fillStyle=(t+e)%3?`#4d575b`:FA,n.fillRect(r+260,482+e*38,26,4)}),n.fillStyle=`#4a5155`,n.fillRect(0,570,zA,198);for(let e=0;e<3;e++)for(let t=0;t<27;t++){let r=22+t*75,i=588+e*60,a=(e*7+t*5)%11;t%7==6?UA(n,`#2b3033`,5,r+24,i-10,r+24,i+50):a===3?(n.fillStyle=`#14181a`,n.beginPath(),n.arc(r+24,i+22,19,0,7),n.fill(),UA(n,`#e3e8ea`,5,r+24,i+22,r+24+13*Math.sin(t),i+22-13*Math.cos(t))):(n.fillStyle=`#1d2123`,n.fillRect(r+2,i,44,42),n.fillStyle=`#dfe5e7`,n.fillRect(r+8,i-7,32,3),(a===1||a===6)&&(n.fillStyle=a===1?FA:PA,n.fillRect(r+9,i+27,30,6)))}let i=new Mt(t);return i.colorSpace=pt,i.minFilter=Nt,i.anisotropy=8,i}var KA={sxm:[[`SPD`,`140`],[`HDG`,`095`],[`ALT`,`2000`],[`V/S`,`-700`]],sfg:[[`SPD`,`85`],[`HDG`,`120`],[`ALT`,`1500`],[`V/S`,`-500`]]},qA=[[-.86,0],[-.52,1],[-.15,2],[.22,1],[.56,0]],JA=64;function YA(e,t,n){let r=document.createElement(`canvas`),i=r.getContext(`2d`),a=VA;r.width=a*3,r.height=448;let o=e.island.texture,s=document.createElement(`canvas`),c=s.getContext(`2d`);s.width=640,s.height=Math.round(640*(o.z1-o.z0)/(o.x1-o.x0)),c.drawImage(e.satellite.image,0,0,s.width,s.height),c.globalCompositeOperation=`multiply`,c.fillStyle=`#a4c9dc`,c.fillRect(0,0,s.width,s.height);let l=new Mt(r);l.colorSpace=pt,l.minFilter=Tt,l.generateMipmaps=!1;let u=(e,t,n,r,o,s)=>{i.save(),i.beginPath(),i.rect(e,34,t,316),i.clip(),i.fillStyle=`#20272bd9`,i.fillRect(e,34,t,316);let c=Math.floor(n/r)-4;for(let l=0;l<10;l++){let u=(c+l)*r,d=a/2-(u-n)/r*46;u<0||(UA(i,IA,2,o>0?e:e+t-9,d,o>0?e+9:e+t,d),s&&l%2!=0||WA(i,String(u),o>0?e+t-5:e+t-14,d+7,IA,19,`right`,600))}i.restore(),i.fillStyle=NA,i.fillRect(e-2,a/2-21,t+4,42),i.strokeStyle=PA,i.lineWidth=2.5,i.strokeRect(e-2,a/2-21,t+4,42),WA(i,String(Math.round(n/(s?10:1))*(s?10:1)),e+t-5,201,FA,25,`right`)};return l.userData.draw=e=>{let r=a*.47,c=a/2,d=a*.27;i.fillStyle=NA,i.fillRect(0,0,a*3,a),i.save(),i.beginPath(),TA(i,76.79999999999998,c-d*1.18,d*2,d*2.36,26),i.clip(),i.translate(r,c),i.rotate(e.roll),i.translate(0,e.pitch/CA*34/10),i.fillStyle=`#2b86c8`,i.fillRect(-384,-768,a*2,a*2),i.fillStyle=`#84552a`,i.fillRect(-384,0,a*2,a*2),UA(i,IA,3,-384,0,a,0);for(let e=-4;e<=4;e++)if(e){let t=e%2?20:38;UA(i,IA,2,-t,e*34/2*-1,t,e*34/2*-1)}i.restore(),UA(i,PA,7,106.47999999999999,c,150.48,c,150.48,204),UA(i,PA,7,254.48,c,210.48,c,210.48,204),i.fillStyle=PA,i.fillRect(176.48,188,8,8);for(let e of[-45,-30,-20,-10,0,10,20,30,45]){let t=Math.sin(e*CA),n=-Math.cos(e*CA);UA(i,IA,2,r+t*d*1.22,c+n*d*1.22,r+t*d*1.32,c+n*d*1.32)}i.save(),i.translate(r,c),i.rotate(e.roll),i.fillStyle=PA,i.beginPath(),i.moveTo(0,-124.416),i.lineTo(-8,-110.416),i.lineTo(8,-110.416),i.fill(),i.restore(),u(6,62,e.kt,20,-1),u(300,78,e.ft,100,1,!0);let f=(Math.round(e.heading/CA)%360+360)%360;WA(i,String(f).padStart(3,`0`),r,374,FA,25),WA(i,`FD`,r,24,FA,18),i.save(),i.beginPath(),i.rect(a,0,a,a),i.clip(),i.translate(a*1.5,a*.78);let p=a*.66/e.reach,m=s.width/(o.x1-o.x0);i.fillStyle=`#a4c9dc`,i.fillRect(-384,-384,a*2,a*2),i.save(),i.rotate(-e.heading),i.scale(p/m,p/m),i.drawImage(s,-(e.x-o.x0)*m,-(e.z-o.z0)*m),i.restore(),i.fillStyle=`#04121a66`,i.fillRect(-384,-384,a*2,a*2);for(let e of[.33,.66])i.strokeStyle=`#eef2f388`,i.lineWidth=1.5,i.setLineDash([5,7]),i.beginPath(),i.arc(0,0,a*e,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.setLineDash([]);for(let t=0;t<360;t+=10){let n=t*CA-e.heading,r=Math.sin(n),o=-Math.cos(n);o>-.35||(UA(i,IA,t%30?1.5:3,r*a*.66,o*a*.66,r*a*(t%30?.645:.63),o*a*(t%30?.645:.63)),t%30==0&&WA(i,t%90?String(t/10):`NESW`[t/90],r*a*.59,o*a*.59+6,t%90?IA:PA,18))}i.fillStyle=PA,i.beginPath(),i.moveTo(0,-17),i.lineTo(-12,12),i.lineTo(0,6),i.lineTo(12,12),i.fill(),i.restore(),WA(i,`GS ${Math.round(e.kt)}`,396,26,FA,19,`left`),WA(i,`${Math.round(e.reach/1852)} NM`,a*2-12,26,RA,19,`right`);for(let n of[0,1]){let r=a*2+a*(.28+n*.44),o=a*.27,s=a*.145,c=.21+.75*e.power+n*.004,l=Math.PI*(.8+1.3*c);i.strokeStyle=LA,i.lineWidth=4,i.beginPath(),i.arc(r,o,s,Math.PI*.8,Math.PI*2.1),i.stroke(),i.strokeStyle=`#e4573d`,i.beginPath(),i.arc(r,o,s,Math.PI*2.04,Math.PI*2.1),i.stroke(),i.strokeStyle=FA,i.lineWidth=6,i.beginPath(),i.arc(r,o,s,Math.PI*.8,l),i.stroke(),UA(i,IA,4,r,o,r+Math.cos(l)*s,o+Math.sin(l)*s),WA(i,(c*100).toFixed(1),r,183.36,FA,25);let u=380+Math.round(330*e.power+n*4);t&&WA(i,String(Math.round(76+20*e.power+n*.3)),r,a*.565,FA,21),WA(i,String(u),r,a*.66,FA,25),i.fillStyle=`#273036`,i.fillRect(r-50,a*.69,100,9),i.fillStyle=FA,i.fillRect(r-50,a*.69,u/8,9)}WA(i,t?`TRQ`:`N1`,a*2.5,a*.3,IA,19),t&&WA(i,`PROP`,a*2.5,a*.565,IA,19),WA(i,t?`ITT`:`EGT`,a*2.5,a*.66,IA,19),UA(i,`#2d373c`,2,784,a*.77,a*3-16,a*.77);let h=e.gear>.5;for(let[e,t]of[[0,.3],[1,.5],[2,.7]])i.strokeStyle=h?FA:LA,i.lineWidth=3,i.strokeRect(a*(2+t)-27,a*(e===1?.8:.855),54,30),WA(i,h?`DN`:`UP`,a*(2+t),a*(e===1?.8:.855)+23,h?FA:LA,20);let g=e.climb===void 0?n.map(e=>e[1]):[Math.round(e.kt),String(f).padStart(3,`0`),Math.round(e.ft/10)*10,Math.round(e.climb/50)*50];i.fillStyle=`#060809`,i.fillRect(0,a,a*3,JA),g.forEach((e,t)=>WA(i,String(e),a*.75*(t+1)-18,433,`#ffb347`,48,`right`)),l.needsUpdate=!0},l}var XA=`attribute vec3 tone; attribute float open; varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 at; invariant gl_Position;   // the hole below has to land on the very same depth
  void main(){ vP = position + at; vN = normal; vTone = tone; vOpen = open; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,ZA=`varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 sun; uniform float day, fade; uniform sampler2D map;
  float shine(vec3 p, vec3 n){
    float face = dot(n, sun); if (face <= 0.) return 0.;
    vec2 a = p.xz * vec2(1. / 1.24, 1. / 1.3), b = sun.xz * vec2(1. / 1.24, 1. / 1.3);
    float bb = max(dot(b, b), 1e-4), ab = dot(a, b), t = (-ab + sqrt(max(ab * ab - bb * (dot(a, a) - 1.), 0.))) / bb;
    vec3 hit = p + sun * t; float edge = .012 + .03 * t;
    float gap = smoothstep(GLASS - edge, GLASS + edge, hit.y) * (1. - smoothstep(.44 - edge, .44 + edge, hit.y));
    float deg = abs(degrees(atan(hit.x, -hit.z))), post = min(min(deg / MIDDLE, abs(deg - 50.) / 2.4), min(abs(deg - 88.) / 3., max(0., 128. - deg) / 3.));
    return face * gap * smoothstep(1. - edge * 12., 1. + edge * 12., post);
  }
  float hash3(vec3 p){ return fract(sin(dot(p, vec3(12.99, 78.23, 37.72))) * 43758.5); }
  float cloudy(vec3 p){ vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 e = vec2(1., 0.);
    return mix(mix(mix(hash3(i), hash3(i + e.xyy), f.x), mix(hash3(i + e.yxy), hash3(i + e.xxy), f.x), f.y), mix(mix(hash3(i + e.yyx), hash3(i + e.xyx), f.x), mix(hash3(i + e.yxx), hash3(i + e.xxx), f.x), f.y), f.z); }
  void main(){
    vec3 n = normalize(vN), tone = vTone;
    #ifndef GLOW
      // Years of hands: walls and posts are rubbed a little paler in patches. What faces up is padded and keeps one even tone under its dust.
      float up = max(n.y, 0.), worn = cloudy(vP * 17.), rub = cloudy(vP * vec3(46., 90., 46.));
      tone *= 1. + (1. - smoothstep(.2, .6, up)) * (.1 * worn - .05 + .16 * smoothstep(.62, .9, worn * .6 + rub * .45));
      tone += vec3(.02, .019, .016) * up;
    #endif
    #ifdef PRINT
      tone *= texture2D(map, vUv).rgb;
    #endif
    tone = mix(min(tone, vec3(.17)), tone, day);   // pale walls keep to the dark at night
    #ifdef GLOW
      vec3 c = texture2D(map, vUv).rgb * mix(.8, 1., day);
      c += vec3(.55, .6, .62) * (1. - smoothstep(.0, .02, abs(vUv.y * 1.2 + fract(vUv.x * 3.) * .5 - 1.35) - .05)) * .035 * day;   // the window mirrored in the glass
    #else
      float sky = .72 + .75 * max(n.y, 0.) + .3 * max(-n.z, 0.) + .2 * max(n.z, 0.);
      float grain = fract(sin(dot(floor(vP * 900.), vec3(12.99, 78.23, 37.72))) * 43758.5) - .5;
      vec3 c = tone * (vec3(.92, .98, 1.05) * sky * vOpen * day + vec3(2.6, 2.35, 1.95) * shine(vP, n) * day * day + (vec3(.3, .33, .3) + vec3(1., .74, .46) * (1. - smoothstep(-.37, -.31, vP.y)) * smoothstep(-.9, -.4, vP.y) * step(vP.z, -.7)) * (1. - day)) * (1. + grain * .05);
      #ifdef PRINT
        c += tone * (1. - day) * .5;   // the lettering is lit from behind at night
      #endif
    #endif
    gl_FragColor = vec4(c, fade);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function QA(e,t,n){let r=new Se,i={sun:{value:new Z(.4,.5,-.7)},day:{value:1},fade:{value:1}},a=new Z,o=new Z,s=new Z,c=new l,u=MA[n],{sill:d}=u,f=(t,n,r=new Z)=>e(new xe({uniforms:{...i,map:{value:n},at:{value:r}},defines:{...t,GLASS:u.glass.toFixed(3),MIDDLE:(u.posts[3][1]*80).toFixed(2)},vertexShader:XA,fragmentShader:ZA,transparent:!0,side:2,forceSinglePass:!0})),p=(t,n)=>{let i=[],l=[],u=[],d=[],f=[];return{quad(e,t,n,r,p,m=[0,0,0,0],h){s.crossVectors(a.fromArray(r).sub(o.fromArray(t)).clone(),a.fromArray(p).sub(o.fromArray(n))).normalize(),c.set(e);for(let[e,a]of[[t,0],[n,1],[r,2],[t,0],[r,2],[p,3]])i.push(...e),l.push(s.x,s.y,s.z),u.push(c.r,c.g,c.b),d.push(1-.8*m[a]),f.push(...h?h[a]:[0,0])},shape(e,t,n,r,o,p=0,m=0,h=.1){let g=t.index?t.toNonIndexed():t,_=g.attributes.position,v=g.attributes.normal,y=new ce().makeRotationZ(m).multiply(new ce().makeRotationX(p)).setPosition(n,r,o);c.set(e);for(let e=0;e<_.count;e++)a.fromBufferAttribute(_,e).applyMatrix4(y),s.fromBufferAttribute(v,e).transformDirection(y),i.push(a.x,a.y,a.z),l.push(s.x,s.y,s.z),u.push(c.r,c.g,c.b),d.push(1-h),f.push(0,0);t.dispose(),g!==t&&g.dispose()},mesh(a=r){let o=e(new Y);for(let[e,t,n]of[[`position`,i,3],[`normal`,l,3],[`tone`,u,3],[`open`,d,1],[`uv`,f,2]])o.setAttribute(e,new W(t,n));let s=new tt(o,n);return s.renderOrder=t,s.frustumCulled=!1,s.onBeforeRender=e=>e.getContext().depthRange(0,.04),s.onAfterRender=e=>e.getContext().depthRange(0,1),a.add(s),s}}},m=p(2e3,f({})),{TRIM:h,FRAME:g,PAD:_}=u.tint,v=`#101315`,y=e=>u.bend*(e/1.1)**2,b=u.lip,x=b[0][0],S=e=>b.map(([t,n])=>[e,t,n+y(e)]),C=1.09,w=Math.asin(C/1.2)/CA;for(let e=0;e<64;e++){let t=-128+256*e/64,n=-128+256*(e+1)/64,r=e=>{let t=1.2*Math.sin(e*CA),n=(Math.abs(e)-w)/(128-w);return n<0?S(t)[0]:[Math.sign(e)*C,x-.03*Math.min(1,n*4),-1.02+y(C)+1.6*n]},i=e=>{let t=d(e);return[t[0]*1.03,t[1]-.035,t[2]*1.03]};m.quad(_,r(t),r(n),i(n),i(t),[0,0,.55,.55]);let a=(e,t,n)=>{let r=jA(e);return[r[0]*t,r[1]+n,r[2]*t]};m.quad(v,a(t,1.05,-.012),a(n,1.05,-.012),a(n,.985,-.004),a(t,.985,-.004)),m.quad(g,a(t,.985,-.004),a(n,.985,-.004),a(n,.93,.035),a(t,.93,.035),[.1,.1,0,0]),m.quad(h,a(t,.93,.035),a(n,.93,.035),a(n,.74,.1),a(t,.74,.1),[0,0,.35,.35])}for(let[e,t]of u.posts){let n=d(e),r=jA(e),i=[Math.cos(e*CA),0,Math.sin(e*CA)],a=(e,a,o)=>{let s=OA(n,r,e),c=t*(1+.7*Math.max(0,1-e*4)**2+.5*Math.max(0,e*5-4)**2)*a,l=1-o;return[s[0]*l+i[0]*c,s[1],s[2]*l+i[2]*c]};for(let e=0;e<10;e++){let t=-.12+1.16*e/10,n=-.12+1.16*(e+1)/10,r=e=>.6*Math.max(0,1-e*3.5)**2,i=[r(t),r(t),r(n),r(n)],o=(e,r,o,s,c)=>m.quad(e,a(t,r,o),a(t,s,c),a(n,s,c),a(n,r,o),i);o(v,-1.28,-.02,-1,0),o(g,-1,0,-.82,.05),o(h,-.82,.05,-.62,.066),o(g,-.62,.066,.62,.066),o(h,.62,.066,.82,.05),o(g,.82,.05,1,0),o(v,1,0,1.28,-.02)}}for(let e=0;e<32;e++){let t=S(-1.16+2.32*e/32),n=S(-1.16+2.32*(e+1)/32);for(let e=0;e<b.length-1;e++)m.quad(_,t[e+1],n[e+1],n[e],t[e],e>3?[.75,.75,.2,.2]:[0,0,0,0])}for(let e of[-1,1])for(let t=0;t<6;t++){let n=-1+t*.32,r=n+.32;e*C;let i=e=>x-.03*Math.min(1,(e+1)*2),a=(t,i,a,o,s,c)=>e<0?m.quad(t,[-i,a(r),r],[-i,a(n),n],[-o,s(n),n],[-o,s(r),r],c):m.quad(t,[i,a(n),n],[i,a(r),r],[o,s(r),r],[o,s(n),n],c);a(h,C,()=>-.52,C,i,[.3,.3,.1,.1]),a(_,.9900000000000001,()=>-.55,C,()=>-.52,[0,0,.3,.3]),a(g,.9900000000000001,()=>-1.12,.9900000000000001,()=>-.55,[.75,.75,.25,.25])}m.quad(`#1c2022`,[-1.09,-1.12,-.99],[C,-1.12,-.99],[C,x-.06,-.99],[-1.09,x-.06,-.99],[.6,.6,.6,.6]),m.quad(`#2a2e30`,[-1.2,-1.12,.9],[1.2,-1.12,.9],[1.2,-1.1,-.95],[-1.2,-1.1,-.95],[.3,.3,.8,.8]);let T=(e,t,n,r,i,a,o,s=.5)=>{let c=[s,s,0,0];m.quad(e,[t,r,o],[n,r,o],[n,i,o],[t,i,o],c),m.quad(e,[t,i,o],[n,i,o],[n,i,a],[t,i,a],[0,0,.5,.5]),m.quad(e,[t,r,a],[t,r,o],[t,i,o],[t,i,a],c),m.quad(e,[n,r,o],[n,r,a],[n,i,a],[n,i,o],c)};T(`#596064`,-.2,.2,-1.1,-.74,-.93,.1);for(let e of[-1,1]){let t=(t,n,r,i,a,o,s=.15)=>T(t,...e<0?[-1.09,n-C]:[C-n,C],r,i,a,o,s),n=(t,n,r,i,a)=>m.shape(t,new $e(n,n,r,18),e*(C-r/2),i,a,0,Math.PI/2,.05),r=x-.045,i=-.505,a=-.93,o=-.2;for(let e of[r,i])t(g,.012,e-.012,e+.012,a,o);for(let e of[a,o])t(g,.012,i,r,e-.012,e+.012);for(let e of[r,i])for(let r of[a,o])n(`#8f9697`,.0065,.015,e,r),t(`#2a2d2e`,.0158,e-.0012,e+.0012,r-.005,r+.005,0);n(g,.05,.012,-.39,-.83),n(`#15181a`,.04,.02,-.39,-.83),n(`#7d8486`,.015,.03,-.39,-.83);for(let[e,n]of[[-.04,.04],[-.0035,.0035]])t(`#7d8486`,.024,-.39-n,-.39+n,-.83+(n>.01?-.0035:-.04),-.83+(n>.01?.0035:.04),0);t(`#b9b5a8`,.018,-.48,-.335,-.7,-.5),t(`#6f8894`,.028,-.48,-.35,-.66,-.44),t(`#a8945f`,.012,-.48,-.322,-.58,-.41),t(_,.045,-.495,-.4,-.72,-.38,.4),t(g,.049,-.408,-.398,-.725,-.375)}for(let e of[-.085,.085])T(`#0e1112`,e-.012,e+.012,-.745,-.738,-.78,-.5,0);for(let e=0;e<4;e++)for(let t of[-.13,0,.13])T(`#24292b`,t-.055,t+.055,-.742,-.734,-.38+e*.1,-.3+e*.1,0),m.shape(`#c3cacd`,new $e(.012,.014,.02,10),t+.03,-.726,-.34+e*.1);if(n===`sfg`)for(let e of[-.032,.032])m.shape(`#9aa2a6`,new $e(.008,.008,.17,8),e,-.665,-.6,-.35),m.shape(`#a8332b`,new $e(.02,.02,.03,12),e,-.585,-.63,0,Math.PI/2);m.quad(h,[-.8,.57,-.72],[.8,.57,-.72],[.86,.72,.9],[-.86,.72,.9],[.35,.35,.7,.7]);for(let e of[-1,1])m.quad(h,...e<0?[[-.86,.72,.9],[-.8,.57,-.72],[-1.06,.44,.1],[-1.06,.44,.9]]:[[1.06,.44,.9],[1.06,.44,.1],[.8,.57,-.72],[.86,.72,.9]],[.6,.4,.2,.5]);m.quad(`#6d7478`,[1.2,-1.1,.9],[-1.2,-1.1,.9],[-1.06,.72,.9],[1.06,.72,.9],[.8,.8,.6,.6]),KA[n].forEach((e,t)=>{let n=-1.02+(380+t*336+205)/zA*2.04;m.shape(`#1a1e20`,new $e(.021,.024,.034,16),n,-.348,-.862+y(n),Math.PI/2-.25),m.shape(`#c9d0d3`,new $e(.015,.015,.038,12),n,-.348,-.86+y(n),Math.PI/2-.25)}),m.shape(`#1b1f21`,new Ae(.03,.05,5,12),0,.39,-1,0,Math.PI/2),m.shape(`#dfe5e7`,new $e(.021,.021,.012,14),0,.39,-.968,Math.PI/2),m.shape(`#20272a`,new $e(.008,.008,.09,8),.185,-.6,-.87,Math.PI/2-.5),m.shape(`#f0f3f4`,new $e(.03,.03,.018,16),.185,-.578,-.83,0,Math.PI/2);let E=m.mesh(),D=new tt(E.geometry,e(new xe({uniforms:{at:{value:new Z}},vertexShader:XA,fragmentShader:`void main(){ gl_FragColor = vec4(0.); }`,side:E.material.side,colorWrite:!1})));D.renderOrder=-1e4,D.frustumCulled=!1,D.onBeforeRender=E.onBeforeRender,D.onAfterRender=E.onAfterRender,r.add(D);let O=p(2001,f({PRINT:``},e(GA(n)))),k=(e,t)=>{let n=t/430;return[e,-.33-.42*n,-.955+.055*n+y(e)*.6]};for(let e=0;e<24;e++){let t=-1.02+2.04*e/24,n=-1.02+2.04*(e+1)/24,r=e/24,i=(e+1)/24;O.quad(`#ffffff`,k(t,430),k(n,430),k(n,0),k(t,0),[.55,.55,.75,.75],[[r,1-430/BA],[i,1-430/BA],[i,1],[r,1]]);let a=(e,t)=>[e,-.386+t*.078,-.87+y(e)-t*.018];O.quad(`#ffffff`,a(t,0),a(n,0),a(n,1),a(t,1),[.15,.15,.4,.4],[[r,1-564/BA],[i,1-564/BA],[i,1-438/BA],[r,1-438/BA]])}O.quad(`#ffffff`,[-.52,.52,-.86],[.52,.52,-.86],[.52,.6,-.5],[-.52,.6,-.5],[.1,.1,.3,.3],[[0,1-574/BA],[1,1-574/BA],[1,0],[0,0]]),O.mesh();let A=e(YA(t,n===`sfg`,KA[n])),j=JA/448,M=p(2002,f({GLOW:``},A));for(let[e,t]of qA)M.quad(`#ffffff`,...[[e,366],[e+.3,366],[e+.3,50],[e,50]].map(e=>{let t=k(...e);return t[2]+=.006,t}),void 0,[[t/3,j],[(t+1)/3,j],[(t+1)/3,1],[t/3,1]]);KA[n].forEach((e,t)=>{let n=(e,t)=>{let n=-1.02+e/zA*2.04,r=(564-t)/126;return[n,-.386+r*.078,-.866+y(n)-r*.018]},r=383+t*336,i=r+152;M.quad(`#ffffff`,n(r,537),n(i,537),n(i,481),n(r,481),void 0,[[t/4,0],[(t+1)/4,0],[(t+1)/4,j],[t/4,j]])}),M.mesh();let ee=(e,t,n,i)=>{let a=new Se;a.position.set(e,t,n),r.add(a);let o=p(2003,f({},null,new Z(e,t,n)));return i(o),o.mesh(a),a},N=e=>ee(e,-.63,-.62,e=>{let t=`#23282b`;e.shape(t,new Ae(.03,.16,6,14),0,0,0,0,Math.PI/2),e.shape(`#3a4145`,new $e(.052,.052,.036,20),0,0,.012,Math.PI/2),e.shape(`#c9d0d3`,new $e(.018,.018,.042,16),0,0,.012,Math.PI/2);for(let n of[-1,1])e.shape(t,new Ae(.024,.13,6,14),n*.135,.06,0,0,n*-.22),e.shape(t,new Ae(.021,.05,6,12),n*.128,.15,.006,.2,n*.75),e.shape(`#e4573d`,new $e(.008,.008,.012,10),n*.15,.125,.024,Math.PI/2);e.shape(`#30363a`,new $e(.03,.036,.55,14),0,-.28,-.05,.16,0,.5)}),P=[N(wA),N(.48)],te=ee(0,-.9,-.64,e=>{for(let t of[-.085,.085])e.shape(`#9aa2a6`,new $e(.011,.011,.28,10),t,.15,0),e.shape(`#e6e2d6`,new Ae(.024,.07,6,14),t,.3,0,0,Math.PI/2)});r.position.x=.48;let ne=new Se().add(r);return ne.visible=!1,Object.assign(ne.userData,{seat:wA,body:E,fade(e){i.fade.value=e,D.visible=e===1},day(e){i.day.value=e},light(e,t){i.sun.value.copy(e).applyQuaternion(t.clone().invert())},hands(e,t,n){for(let n of P)n.rotation.z=-e*.9,n.position.z=-.62+t*.05;te.rotation.x=.5-n*.95},draw:A.userData.draw}),ne.userData.hands(0,0,.3),ne.userData.draw({kt:0,ft:0,heading:0,pitch:0,roll:0,x:0,z:0,power:0,gear:1,reach:11e3}),ne}var $A=4e3;function ej(e,t=$A){let n=new Map;for(let r=0;r<e.length/3;r++){let i=`${Math.floor(e[r*3]/t)},${Math.floor(e[r*3+2]/t)}`;n.has(i)||n.set(i,[]),n.get(i).push(r)}return[...n.values()].map(t=>{let n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let i of t)for(let t=0;t<3;t++)n[t]=Math.min(n[t],e[i*3+t]),r[t]=Math.max(r[t],e[i*3+t]);let[i,a,o]=n.map((e,t)=>(e+r[t])/2),s=0,c=0;for(let n of t){let t=e[n*3]-i,r=e[n*3+1]-a,l=e[n*3+2]-o;s=Math.max(s,Math.hypot(t,r,l)),c=Math.max(c,Math.hypot(t,l))}return{ids:t,x:i,y:a,z:o,r:s,flat:c}})}function tj(e,t=16){let n=ej(e,900).sort((e,t)=>t.ids.length-e.ids.length).slice(0,t);return n.map(e=>[e.x,e.y+60,e.z,Math.sqrt(e.ids.length/n[0].ids.length)])}var nj=(e,t,n)=>t.flatMap(t=>Array.from({length:n},(r,i)=>e[t*n+i]));function rj(e,t){let n=Math.min(1,Math.max(0,(t/e-.02)/.12)),r=1-n*n*(3-2*n);return Math.min((30+e*.17)*(1+1.4*r),e*.9)+.8+e*.0024}var ij=18.05*Math.PI/180,aj=1.5;function oj(e,t,n=new Z){let r=(aj-e)*Math.PI/12,i=t*Math.PI/180,a=Math.sin(ij)*Math.sin(i)+Math.cos(ij)*Math.cos(i)*Math.cos(r);return n.set(-Math.cos(i)*Math.sin(r),a,-(Math.cos(ij)*Math.sin(i)-Math.sin(ij)*Math.cos(i)*Math.cos(r)))}var sj=oj(12.857,27.13),cj=[6.752,-16.72,-1.46,0,6.399,-52.7,-.74,1,5.278,46,.08,2,5.242,-8.2,.13,0,7.655,5.22,.34,1,5.919,7.41,.5,3,1.629,-57.24,.46,0,4.599,16.51,.86,3,7.755,28.03,1.14,3,7.577,31.89,1.58,0,5.419,6.35,1.64,0,5.438,28.61,1.65,0,5.604,-1.2,1.69,0,5.679,-1.94,1.77,0,5.533,-.3,2.23,0,5.796,-9.67,2.09,0,5.586,-5.91,2.77,0,5.585,9.93,3.33,0,3.405,49.86,1.79,2,6.378,-17.96,1.98,0,6.977,-28.97,1.5,0,7.14,-26.39,1.84,2,6.629,16.4,1.93,0,5.995,44.95,1.9,0,22.961,-29.62,1.16,1,20.69,45.28,1.25,0,19.846,8.87,.77,1,22.137,-46.96,1.74,0,22.711,-46.88,2.1,3,.438,-42.31,2.4,3,.727,-17.99,2.04,2,2.12,23.46,2,3,1.911,20.81,2.64,1,.14,29.09,2.06,0,1.162,35.62,2.05,3,2.065,42.33,2.1,3,.22,15.18,2.83,0,23.079,15.21,2.49,0,23.063,28.08,2.42,3,21.736,9.88,2.4,3,.153,59.15,2.27,1,.675,56.54,2.23,3,.945,60.72,2.47,0,1.43,60.24,2.68,1,1.907,63.67,3.37,0,2.53,89.26,1.98,2,3.136,40.96,2.12,0,3.715,47.79,3,0,3.08,53.51,2.93,2,3.964,40.01,2.89,0,3.902,31.88,2.85,0,3.791,24.11,2.87,0,3.755,24.11,3.7,0,3.763,24.37,3.87,0,3.819,24.05,3.63,0,3.772,23.95,4.1,0,3.747,24.29,4.3,0,4.33,15.63,3.65,2,4.382,17.54,3.76,2,4.477,19.18,3.53,2,4.478,15.87,3.4,1,5.627,21.14,3,0,3.038,4.09,2.53,3,2.722,3.24,3.47,1,2.971,-40.3,2.88,1,5.13,-5.09,2.79,1,3.967,-13.51,2.95,3,5.545,-17.82,2.58,1,5.471,-20.76,2.84,2,5.661,-34.07,2.64,0,5.849,-35.77,3.12,3,21.784,-16.13,2.81,1,21.526,-5.57,2.87,2,22.096,-.32,2.94,2,20.37,40.26,2.2,1,20.77,33.97,2.46,3,19.749,45.13,2.87,0,21.31,62.59,2.44,1,1.859,-61.57,2.86,1,.429,-77.25,2.8,2,.436,-63,2.86,2,2.327,49.23,4.2,1,5.278,2.86,3.2,1,4.949,33.17,2.69,3,5.992,37.21,2.62,0,6.248,22.51,3.28,3,6.383,22.51,2.88,3,6.732,25.13,3,2,1.395,-8.18,3.6,3,1.14,-10.18,3.45,3],lj=[[.76,.86,1],[.95,.97,1],[1,.93,.76],[1,.78,.55]];function uj(e,t){let n=[],r=[],i=[],a=new Z,o=(e,t)=>{if(a.y<.015)return;n.push(a.x*2e4,a.y*2e4,a.z*2e4);let o=Math.min(1,1.25*10**(-.16*e));r.push(...lj[t].map(e=>e*o)),i.push(Math.max(1.9,5.4-.95*e))};for(let e=0;e<cj.length;e+=4)oj(cj[e],cj[e+1],a),o(cj[e+2],cj[e+3]);for(let n=0,r=0;r<e&&n<e*6;n++){let e=t(n+5e3)*6.2832,i=t(n+7e3),s=Math.sqrt(1-i*i);a.set(Math.cos(e)*s,i,Math.sin(e)*s),t(n+3e3)>.22+.78*Math.exp(-7*a.dot(sj)**2)||(r++,o(3.3+2.6*Math.sqrt(t(n+9e3)),[0,1,1,2,3][Math.floor(t(n+4e3)*5)]))}return{at:n,tint:r,size:i}}var dj=`attribute vec3 tint; attribute float size; uniform float scale, lift, lampsOn; varying vec3 vTint; varying float vSoft;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    float far = max(-mv.z, 1.), px = size * scale / far;
    gl_PointSize = clamp(px, 1.6, 30.);
    vSoft = smoothstep(2., 9., gl_PointSize);
    vTint = tint * lampsOn * min(1., .6 + px) * exp(-far * .00007);   // a lamp smaller than a pixel is dimmer, not smaller
    mv.xyz *= 1. - min(.02 * max(1., lift), lift / far);     // off the wall it hangs on
    gl_Position = projectionMatrix * mv;
  }`,fj=`varying vec3 vTint; varying float vSoft;
  void main(){
    float r = length(gl_PointCoord - .5) * 2.;
    float glow = mix(1. - smoothstep(.55, 1., r), exp(-r * r * 9.) + .22 * pow(max(0., 1. - r), 2.), vSoft);
    gl_FragColor = vec4(vTint * glow, 1.);
  }`,pj=`attribute vec4 at; uniform float lampsOn; varying vec2 vAt; varying float vMuch;
  void main(){
    vec4 mv = modelViewMatrix * vec4(at.xyz, 1.);
    float far = max(-mv.z, 1.);
    vAt = position.xy; vMuch = lampsOn * at.w * smoothstep(1500., 4000., far) * exp(-far * .00005);
    mv.xyz *= 1. - min(.3, 450. / far);   // in front of its own roofs
    mv.xy += position.xy * vec2(800., 210.) * (1. - min(.3, 450. / far)) * step(.004, vMuch);
    gl_Position = projectionMatrix * mv;
  }`,mj=`varying vec2 vAt; varying float vMuch;
  void main(){ float in_ = max(0., 1. - dot(vAt, vAt)); gl_FragColor = vec4(vec3(1., .64, .32) * .16 * vMuch * in_ * in_, 1.); }`,hj=`attribute vec3 at, tint; attribute vec2 lean; varying vec2 vP; varying vec3 vTint, vWorld; uniform float clock, reach;
  void main(){
    vec2 to = cameraPosition.xz - at.xz; float far = length(to); to /= max(far, 1.); vP = position.xy * 2.;
    #ifdef STREAK
    float len = min((30. + far * .17) * (1. + 1.4 * (1. - smoothstep(.02, .14, cameraPosition.y / far))), far * .9), wide = .8 + far * .0024;
    vec3 w = vec3(at.x, .5, at.z); w.xz += to * (position.y + .5) * len + vec2(-to.y, to.x) * position.x * 2. * wide;
    vTint = tint * exp(-far * .00016) * smoothstep(12., 60., far) * (1. - .75 * smoothstep(.12, .55, cameraPosition.y / far)) * min(1., 900. / far + .25);
    #elif defined(BEAM)
    vec3 w = (modelMatrix * vec4(position, 1.)).xyz; vTint = tint;
    #else
    vec3 w = at + vec3(position.x, dot(position.xy, lean), position.y) * 34.;   // it lies along the street: a level sheet would cut through trunks and walls on a slope
    vTint = tint * (1. - smoothstep(reach * .5, reach, far)) * mix(1., 1.5, smoothstep(200., 1200., far)); if (far > reach) w = vec3(0., -1e4, 0.);
    #endif
    // Lifted toward the eye so that it lies on the ground: a little when near, where more would lay it over the walls.
    vWorld = w; vec4 mv = viewMatrix * vec4(w, 1.); mv.xyz *= 1. - min(.02, mix(.45, 2., smoothstep(40., 300., -mv.z)) / max(-mv.z, 1.)); gl_Position = projectionMatrix * mv;
  }`,gj=`varying vec2 vP; varying vec3 vTint, vWorld; uniform float clock, lampsOn;
  void main(){
    #ifdef STREAK
    float along = vP.y * .5 + .5, wave = sin(vWorld.x * .9 + vWorld.z * 1.3 + clock * 1.7) + sin(vWorld.x * -.7 + vWorld.z * .53 - clock * 1.1) + .8 * sin(vWorld.z * 2.3 + vWorld.x * .4 + clock * 2.6);
    float a = pow(max(0., 1. - abs(vP.x + wave * .16)), 1.6) * pow(1. - along, 1.7) * smoothstep(0., .12, along) * (.3 + .7 * smoothstep(-1.1, 1.5, wave)) * 1.25;
    #elif defined(BEAM)
    float a = pow(max(0., 1. - dot(vP, vP)), 1.6);
    #else
    float a = pow(max(0., 1. - length(vP)), 1.8) * .7;
    #endif
    gl_FragColor = vec4(vTint * a * lampsOn, 1.);
  }`,_j=`uniform vec3 moon; varying vec3 vWorld; varying vec2 vAt;
  void main(){
    float eye = max(cameraPosition.y, 2.), at = eye * length(moon.xz) / moon.y, d = at * exp(position.y * 5.);
    vec2 dir = normalize(moon.xz); vAt = position.xy * vec2(2., 5.);
    vec3 w = vec3(cameraPosition.x, .6, cameraPosition.z); w.xz += dir * d + vec2(-dir.y, dir.x) * position.x * 2. * (d * .42 + 3.);
    vWorld = w; vec4 mv = viewMatrix * vec4(w, 1.); mv.xyz *= 1. - min(.02, 1.5 / max(-mv.z, 1.)); gl_Position = projectionMatrix * mv;
  }`,vj=`uniform sampler2D noiseMap, coast; uniform vec4 coastRect; uniform float clock, much; varying vec3 vWorld; varying vec2 vAt;
  void main(){
    vec2 p = vWorld.xz; float t = clock, wet = smoothstep(.036, .1, texture2D(coast, (p - coastRect.xy) / coastRect.zw).r);   // on the water only: the map knows the shore to 20 metres
    if (wet <= 0.) discard;
    float a = texture2D(noiseMap, p * .021 + vec2(t * .011, -t * .007)).r, b = texture2D(noiseMap, p * .047 + vec2(-t * .017, t * .013)).r, c = texture2D(noiseMap, p * .0031).r;
    float fine = texture2D(noiseMap, p * .19 + vec2(-t * .05, t * .037)).r, far = length(cameraPosition - vWorld), close = 1. - smoothstep(60., 420., far), near = 1. - smoothstep(25., 160., far);
    fine = mix(fine, texture2D(noiseMap, p * .83 + vec2(t * .11, -t * .08)).r, .55 * near);
    float there = exp(-vAt.x * vAt.x * 3.2) * exp(-(vAt.y - .35) * (vAt.y - .35) * .55) * (1. - smoothstep(.8, 1., abs(vAt.x))), wave = mix(a * .6 + b * .4, .5, .5 * near) + (c - .5) * .3 + (fine - .5) * (.5 * close + .6 * near);
    gl_FragColor = vec4(vec3(.86, .88, .84) * much * wet * there * (.06 + .62 * smoothstep(.52, .9, wave + there * .1)), 1.);
  }`,yj=`attribute float size; attribute vec3 tint; varying vec3 vTint; uniform float ratio, clock, yaw, much; uniform sampler2D skyMap;
  void main(){
    vec3 r = normalize(position), c = texture2D(skyMap, vec2(atan(r.z, r.x) * .15915494 + .5 + yaw, 1. - acos(clamp(r.y, -1., 1.)) * .31830989 / .5298)).rgb;
    float seed = fract(sin(dot(r.xz, vec2(12.99, 78.23))) * 43758.5);
    float blink = 1. - (.12 + .4 * (1. - smoothstep(0., .5, r.y))) * (.5 + .5 * sin(clock * (3. + 5. * seed) + seed * 40.));
    vTint = tint * much * blink * (1. - .9 * smoothstep(.5, .8, c.r / max(c.b, .01))) * smoothstep(.0, .09, r.y);
    gl_PointSize = size * ratio; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,bj=`varying vec3 vTint;
  void main(){ float r = length(gl_PointCoord * 2. - 1.); gl_FragColor = vec4(vTint * 1.7 * (exp(-r * r * 3.6) + .2 * max(0., 1. - r)) * (1. - smoothstep(.8, 1., r)), 1.); }`,xj=`uniform float moonSize; void main(){ gl_PointSize = moonSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Sj=`uniform sampler2D noiseMap; uniform float much;
  float mare(vec2 p, vec2 c, vec2 s, float n){ return 1. - smoothstep(.55, 1.2, length((p - c) / s) + n); }
  void main(){
    vec2 q = (gl_PointCoord * 2. - 1.) * vec2(1., -1.) / .36; float r = length(q);
    vec3 halo = vec3(.34, .38, .48) * .5 * pow(max(0., 1. - r * .36), 3.);
    if (r > 1.03) { gl_FragColor = vec4(halo * much, 1.); return; }
    float z = sqrt(max(0., 1. - r * r)); vec2 p = mat2(.82, .57, -.57, .82) * q, b = p / (.55 + .45 * z);
    float n = texture2D(noiseMap, b * .19 + .3).r - .5, f = texture2D(noiseMap, b * .62).r - .5, k = n * .5 + f * .22;
    float seas = max(max(max(mare(p, vec2(-.3, .5), vec2(.33, .28), k), mare(p, vec2(.28, .44), vec2(.2, .17), k)), max(mare(p, vec2(.42, .13), vec2(.25, .18), k), mare(p, vec2(.75, .29), vec2(.09, .12), k * .5))),
      max(max(mare(p, vec2(.66, -.1), vec2(.13, .2), k), mare(p, vec2(.5, -.29), vec2(.1, .1), k)), max(max(mare(p, vec2(-.2, -.33), vec2(.26, .2), k), mare(p, vec2(-.56, -.4), vec2(.12, .12), k)), mare(p, vec2(-.62, .12), vec2(.26, .42), k))));
    float ray = length(p - vec2(-.1, -.7)), a = atan(p.y + .7, p.x + .1);
    float land = .86 + .3 * f + .16 * exp(-ray * 9.) + .1 * exp(-ray * 2.2) * pow(.5 + .5 * sin(a * 11.), 3.);
    float light = smoothstep(-.12, .45, z * .8 + q.x * .55 + q.y * .12) * (.8 + .2 * z);
    vec3 c = mix(vec3(1., .97, .9) * land, vec3(.6, .6, .59) * (.92 + .5 * f), seas * .85) * light;
    gl_FragColor = vec4(mix(halo, c, 1. - smoothstep(.975, 1.02, r)) * much, 1.);
  }`,Cj=e=>{let t=Math.sin(e*78.233+1.7)*43758.5453;return t-Math.floor(t)},wj=()=>({at:[],tint:[],size:[]}),Tj=(e,t,n,r,i,a)=>{e.at.push(t,n,r),e.tint.push(...i),e.size.push(a)};function Ej(e,t,n,r,i,a){let o=e(new Y);o.setAttribute(`position`,new W(t.at,3)),t.tint&&o.setAttribute(`tint`,new W(t.tint,3)),o.setAttribute(`size`,new W(t.size,1));let s=new M(o,a??e(new xe({uniforms:i,vertexShader:n,fragmentShader:r,blending:2,transparent:!0,depthWrite:!1})));return s.frustumCulled=!1,s.renderOrder=902,s}function Dj({keep:e,moon:t,noiseMap:n,clock:r,skyUniforms:i,coast:a,coastRect:o}){let s=new Se,c={value:0},l={value:1},u={value:60},d={value:new je(1,1,1,1)},f=new tt(e(new N(2,2)),e(new xe({uniforms:{dim:d},vertexShader:`void main(){ gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`uniform vec4 dim; void main(){ gl_FragColor = dim; }`,transparent:!0,depthFunc:6,depthWrite:!1,blending:5,blendSrc:208,blendDst:207})));f.frustumCulled=!1,f.renderOrder=900;let p=Ej(e,uj(1500,Cj),yj,bj,{ratio:l,clock:r,much:c,yaw:i.yaw,skyMap:i.skyMap});p.add(Ej(e,{at:t.toArray().map(e=>e*2e4),size:[1]},xj,Sj,{moonSize:u,much:c,noiseMap:{value:n}}));let m=new tt(e(new N(1,1,8,40)),e(new xe({uniforms:{clock:r,much:c,moon:{value:t},noiseMap:{value:n},coast:{value:a},coastRect:{value:o}},vertexShader:_j,fragmentShader:vj,blending:2,transparent:!0,depthWrite:!1,side:2})));return m.frustumCulled=!1,m.renderOrder=901,s.add(f,p,m),{group:s,set({veilR:e,veilG:t,veilB:n,stars:r}){d.value.set(e,t,n,1),c.value=r,f.visible=n<.999,p.visible=m.visible=r>0},update(e,t){p.position.copy(e.position),l.value=Math.max(1,t/900),u.value=t*3.9/e.fov}}}async function Oj({keep:e,clock:t,wing:n,jet:r,land:i,size:[a],tier:o,height:s,lampsOn:c,signal:l,stands:u=[]}){let{n:d,at:f,kind:p}=Qa(await nt(`lamps.bin`,l)),m=new Se,h={value:1},g=wj(),_=[],v=[],y=[],b=Yt(s);for(let e=0;e<d;e++){let[t,n,r]=f.subarray(e*3,e*3+3),i=Ya[p[e]&7],a=p[e]&8;b(t,r,2)===null&&(p[e]&16&&y.push(g.at.length/3),Tj(g,t,n,r,i,a?6.5:3.4),a&&(_.push(t,n-6.5,r),v.push(...i)))}for(let[e,t,n]of Xt(s))y.push(g.at.length/3),Tj(g,e,t,n,Ya[4],6.5);for(let[e,t,n]of tn(s))Tj(g,e,t+.4,n,[1,.1,.05],6);for(let{x:e,z:t,angle:n}of u)for(let r of[-1,1]){let i=e+Math.cos(n)*r*13,a=t+Math.sin(n)*r*13,o=s(i,a);_.push(i,o+.2,a),v.push(1.5,1.4,1.2),r>0&&Tj(g,e+Math.cos(n)*yO.u,s(e,t)+yO.h,t+Math.sin(n)*yO.u,[1,.95,.84],9)}for(let{runway:e}of Object.values(i.island.airports)){let t=bn(e),n=(e,n,r,i)=>{let[a,,o]=t.world(e,n);Tj(g,a,Math.max(s(a,o),0)+1,o,r,i)};for(let e=20;e<t.length;e+=40)for(let r of[-1,1])n(e,r*(t.width/2+1.5),t.length-e<600?[1,.78,.3]:[1,.97,.88],3.6);for(let e=-t.width/2;e<=t.width/2;e+=3)n(-2,e,[.1,1,.35],3.2),n(t.length+2,e,[1,.12,.06],3.2)}let x=wj(),S=bn(i.island.airports.sxm.runway),C=[];for(let e of[-1,1])for(let t=0;t<4;t++){let[n,,r]=S.world(330,e*(S.width/2+15+(3-t)*9));Tj(x,n,s(n,r)+1,r,[1,.1,.05],9),C.push([2.5,2.83,3.17,3.5][t])}let w={value:2600},T=(n,r,i,a)=>{let o=e(new lt),s=e(i.STREAK?new N(1,1,1,6):new kt(.5412,8));o.setIndex(s.index),o.setAttribute(`position`,s.attributes.position),o.setAttribute(`at`,new xt(new Float32Array(n),3)),o.setAttribute(`tint`,new xt(new Float32Array(r),3));let l=new tt(o,a??e(new xe({uniforms:{clock:t,reach:w,lampsOn:c},defines:i,vertexShader:hj,fragmentShader:gj,blending:2,transparent:!0,depthWrite:!1,side:2})));return l.frustumCulled=!1,l.renderOrder=901,l},E=(e,t,n)=>{let r;return ej(e).map(e=>{let i=t(e.ids,r);return r=i.material,i.frustumCulled=!0,i.geometry.boundingSphere=new bt(new Z(e.x,e.y,e.z),e.r+n),{...e,mesh:i}})},D=nj(g.at,y,3).map((e,t)=>t%3==1?.5:e),O=nj(g.tint,y,3),k=E(D,(e,t)=>T(nj(D,e,3),nj(O,e,3),{STREAK:1},t),1/0),A=[],j=(e,t,n)=>Math.max(-.3,Math.min(.3,(s(_[n*3]+e,_[n*3+2]+t)-s(_[n*3]-e,_[n*3+2]-t))/16));for(let e=0;e<_.length/3;e++)A.push(j(8,0,e),j(0,8,e));let M=E(_,(e,t)=>{let n=T(nj(_,e,3),nj(v,e,3),{},t);return n.geometry.setAttribute(`lean`,new xt(new Float32Array(nj(A,e,2)),2)),n},22),ee={scale:h,lampsOn:c,lift:{value:1.2}},P=E(g.at,(t,n)=>Ej(e,{at:nj(g.at,t,3),tint:nj(g.tint,t,3),size:nj(g.size,t,1)},dj,fj,ee,n),100),te=wj(),ne=wj(),re=wj();Tj(te,-n.x-.4,n.y+.05,n.z,[1,.08,.05],2.2),Tj(te,n.x+.4,n.y+.05,n.z,[.1,1,.3],2.2),Tj(te,0,.8,a,[1,1,1],2);for(let e of[-1,1])Tj(ne,e*(n.x+.1),n.y+.05,n.z+.4,[1,1,1],9);Tj(re,0,-a*.115,0,[1,.1,.05],6),Tj(re,0,a*.125,-a*.1,[1,.1,.05],6);for(let e=a>10?-.5:-.33;e<(a>10?.52:.25);e+=.05)for(let t of[-1,1])Tj(te,t*a*.108,a*.022,e*a,[.6,.44,.24],.26);let ie=Ej(e,te,dj,fj,{scale:h,lampsOn:c,lift:{value:.6}}),F=wj(),I={value:0},ae=Object.values(i.island.airports).map(e=>bn(e.runway)),oe=new Z;for(let[e,t,n]of a>10?[[-2.6,-1,-4.4],[2.6,-1,-4.4],[0,-2.5,-14.6]]:[[-6.6,1.42,-2],[6.6,1.42,-2]])Tj(F,e,t,n,[1,.96,.88],7);let se=Ej(e,F,dj,fj,{scale:h,lampsOn:c,lift:{value:.6}}),ce=T([0,0,0],[.2,.185,.155],{BEAM:1}),L=T([0,0,0],[1,.92,.78],{BEAM:1});Object.assign(L.material,{blending:5,blendSrc:208,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}),ce.material.uniforms.lampsOn=L.material.uniforms.lampsOn=I,ce.rotation.order=`YXZ`,ce.rotation.x=-Math.PI/2,ce.scale.set(20,84,1),ce.add(L);let R=Ej(e,ne,dj,fj,{scale:h,lampsOn:c,lift:{value:2}}),z=Ej(e,re,dj,fj,{scale:h,lampsOn:c,lift:{value:2}}),le=Ej(e,x,dj,fj,{scale:h,lampsOn:c,lift:{value:1.2}}),B=e(new lt),V=e(new N(2,2));B.setIndex(V.index),B.setAttribute(`position`,V.attributes.position),B.setAttribute(`at`,new xt(new Float32Array(tj(g.at).flat()),4));let ue=new tt(B,e(new xe({uniforms:{lampsOn:c},vertexShader:pj,fragmentShader:mj,blending:2,transparent:!0,depthWrite:!1})));ue.frustumCulled=!1,ue.renderOrder=901,m.add(...[...k,...M,...P].map(e=>e.mesh),ue,le,ce);let de=[ie,se,R,z],H=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return r.add(...de),{group:m,counts:{lamps:d,pools:_.length/3,streaks:y.length},update(e,n,i){let s=m.visible=c.value>.02;for(let e of de)e.material.visible=s;if(!s)return;h.value=n/2/Math.tan(e.fov*Math.PI/360),w.value=o()?2600:800;let l=e.position,u=e=>Math.hypot(e.x-l.x,e.z-l.z);for(let e of M)e.mesh.visible=u(e)-e.flat<w.value;for(let e of k)e.mesh.geometry.boundingSphere.radius=e.flat+rj(u(e)+e.flat,l.y);let d=t.value;R.material.visible=H||d%1.3<.06||Math.abs(d%1.3-.19)<.03,z.material.visible=H||d%1.05<.13,se.material.visible=i&&r.position.y<914,oe.set(0,0,-1).applyQuaternion(r.quaternion).setY(0).normalize();let f=r.position.x+oe.x*(a+55),p=r.position.z+oe.z*(a+55);if(I.value=0,o()&&se.material.visible)for(let e of ae){let[t,n,i]=e.local(f,r.position.y,p);t<35||t>e.length||Math.abs(n)>e.width/2||(I.value=c.value*Math.min(1,(t-35)/60)*Math.max(0,1-Math.max(0,i-6)/54),ce.position.set(f,e.elevation+.1,p),ce.rotation.y=Math.atan2(-oe.x,-oe.z))}ce.visible=I.value>0;let[g,_]=S.local(e.position.x,0,e.position.z);if(le.visible=g<300){let t=Math.atan2(e.position.y-5,Math.hypot(330-g,_))*180/Math.PI,n=le.geometry.attributes.tint;C.forEach((e,r)=>n.setXYZ(r,1,t>e?.95:.1,t>e?.85:.05)),n.needsUpdate=!0}}}}var kj=`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,Aj=`float speck(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z) - .5; }`,jj=`float luma(vec3 c){ return dot(c, vec3(.299, .587, .114)); }`,Mj=`uniform float wet, wetTime, wetShape, glass; uniform vec2 wetAhead; uniform highp sampler2D depthMap;
  float roll(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 bead(vec2 p, float pace){
    vec2 id = floor(p); float a = roll(id), b = roll(id + 17.), t = wetTime * pace * (.6 + a) + b * 7., life = fract(t);
    if (roll(id + 5. + floor(t) * .37) > wet * .8) return vec3(0.);
    float r = (.1 + .24 * a * b) * smoothstep(0., .02, life) * (1. - .7 * smoothstep(.4, 1., life));
    if (r < .001) return vec3(0.);   // a bead just born has no size yet
    vec2 d = (fract(p) - .5 - (vec2(b, a) - .5) * .5) * vec2(1., .86);
    float m = (1. - smoothstep(r * .7, r, length(d)));
    return vec3(d / r * m, m);
  }
  vec2 drops(vec2 uv, inout float rim){
    if (glass > 0. && texture2D(depthMap, uv).r < glass) return vec2(0.);
    vec2 q = (uv - wetAhead) * vec2(wetShape, 1.); float far = length(q) + .02;
    vec3 n = bead(uv * vec2(wetShape, 1.) * 24., .16) + .8 * bead(uv * vec2(wetShape, 1.) * 41. + 3.7, .24);
    float lanes = 34., turn = atan(q.y, q.x) * lanes / 6.2831853, lane = floor(turn), a = roll(vec2(lane, 3.)), s = log(far) * 1.25 - wetTime * (.22 + .5 * a) + a * 9., cell = floor(s), k = fract(s);
    if (roll(vec2(lane, cell)) < wet * .75) {
      float side = (fract(turn) - .5) * far * 6.2831853 / lanes + .004 * sin(far * 60. + a * 40.), head = (k - .72) * far * .8, w = .011 * (.6 + .7 * a);
      float m = (1. - smoothstep(w * .6, w, length(vec2(side, head)))), tail = (1. - smoothstep(w * .1, w * .5, abs(side))) * smoothstep(.1, .7, k) * step(k, .72) * .6;
      vec2 out_ = q / far, across = vec2(-out_.y, out_.x);
      n += vec3((across * side / w + out_ * head / w * m) * max(m, tail), max(m, tail));
    }
    float m = min(n.z, 1.);
    vec2 bend = -n.xy * vec2(1. / wetShape, 1.) * .032 * m;
    if (glass > 0. && m > 0. && texture2D(depthMap, uv + bend).r < glass) bend = vec2(0.);   // a drop beside a window post shows the sky, not the dark post
    rim = m * (.16 * n.y - .1 * dot(n.xy, n.xy));
    return bend;
  }`;function Nj(e,t){let n=(t,n,r)=>{let i=e(new u(t,n,{colorSpace:pt,minFilter:Tt,magFilter:Tt,depthBuffer:!1,...r}));return i.isXRRenderTarget=!0,i},r=n(2,2,{depthBuffer:!0,stencilBuffer:!0});r.depthTexture=e(new v(2,2,Be,void 0,void 0,void 0,void 0,void 0,void 0,L));let i=[n(2,2),n(2,2)],a=new he(-1,1,1,-1,0,1),o=new Ce,s=new tt(new N(2,2));s.frustumCulled=!1,o.add(s),e(s.geometry);let c={map:{value:r.texture},glowMap:{value:i[0].texture},texel:{value:new wt},step_:{value:new wt},glow:{value:0},crisp:{value:.75},look:{value:new je(1,1,1,0)},time:{value:0},wet:{value:0},wetTime:{value:0},wetAhead:{value:new wt(.5,.5)},wetShape:{value:1},glass:{value:0},depthMap:{value:r.depthTexture}},l=(t,n={})=>e(new xe({uniforms:c,vertexShader:kj,fragmentShader:t,defines:n,depthTest:!1,depthWrite:!1})),d=l(`uniform sampler2D map; uniform vec2 texel; uniform vec4 look; varying vec2 vUv; ${jj}
    vec3 lit(vec2 o){ vec3 c = texture2D(map, vUv + o * texel).rgb; float l = max(c.r, max(c.g, c.b)), from = mix(.8, .42, look.w); return c * smoothstep(from, from + .3, l); }
    void main(){ gl_FragColor = vec4((lit(vec2(-2.)) + lit(vec2(2., -2.)) + lit(vec2(-2., 2.)) + lit(vec2(2.))) * .25, 1.); }`),f=l(`uniform sampler2D glowMap; uniform vec2 step_; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(glowMap, vUv).rgb * .2;
      c += (texture2D(glowMap, vUv + step_ * 1.4).rgb + texture2D(glowMap, vUv - step_ * 1.4).rgb) * .19;
      c += (texture2D(glowMap, vUv + step_ * 3.4).rgb + texture2D(glowMap, vUv - step_ * 3.4).rgb) * .125;
      c += (texture2D(glowMap, vUv + step_ * 6.2).rgb + texture2D(glowMap, vUv - step_ * 6.2).rgb) * .085;
      gl_FragColor = vec4(c, 1.);
    }`),p=[n(2,2),n(2,2)],m=new ce,h=new ce,g=new ce,_=new ce,y=new ce,b=new ce,x=new Z(1e9,0,0),S=new wt;Object.assign(c,{past:{value:p[1].texture},back:{value:m},toCraft:{value:h},craftPast:{value:g},boxMid:{value:new Z},boxHalf:{value:new Z},shift:{value:S},size:{value:new wt},fresh:{value:1},aboard:{value:0},near:{value:new je},only:{value:0}});let C=l(`uniform sampler2D map, past; uniform highp sampler2D depthMap; uniform mat4 back, toCraft, craftPast; uniform vec3 boxMid, boxHalf; uniform vec4 near; uniform vec2 shift, texel, size; uniform float fresh, aboard, only; varying vec2 vUv; ${jj}
    void main(){
      vec2 at = vUv + shift, px = at * size, mid = (floor(px) + .5) * texel, off = px - floor(px) - .5;
      vec4 m4 = texture2D(map, mid), a4 = texture2D(map, mid + vec2(texel.x, 0.)), b4 = texture2D(map, mid - vec2(texel.x, 0.)), c4 = texture2D(map, mid + vec2(0., texel.y)), d4 = texture2D(map, mid - vec2(0., texel.y));
      vec3 m = m4.rgb, a = a4.rgb, b = b4.rgb, c = c4.rgb, d = d4.rgb;
      float z = texture2D(depthMap, mid).r;
      // Round the aircraft (near: that part of the picture) a pixel beside its edge moves as the aircraft does, or the edge would be cut off in steps again.
      if (all(greaterThan(vUv, near.xy)) && all(lessThan(vUv, near.zw)))
        z = min(min(z, min(texture2D(depthMap, mid + vec2(texel.x, 0.)).r, texture2D(depthMap, mid - vec2(texel.x, 0.)).r)), min(texture2D(depthMap, mid + vec2(0., texel.y)).r, texture2D(depthMap, mid - vec2(0., texel.y)).r));
      vec4 clip = vec4(vUv * 2. - 1., z * 2. - 1., 1.), local = toCraft * clip;
      local /= local.w;
      bool craft = all(lessThan(abs(local.xyz - boxMid), boxHalf));
      vec4 was = craft ? craftPast * local : back * clip;
      vec2 from = was.xy / was.w * .5 + .5;
      float moved = length((from - vUv) * size), gone = max(fresh, step(.5, max(abs(from.x - .5), abs(from.y - .5))));
      vec3 old = texture2D(past, from).rgb;
      // What was there before counts only as far as this picture, or its neighbours, could have shown it: no trails behind moving things.
      vec3 mean = (m + a + b + c + d) * .2, dev = sqrt(max((m * m + a * a + b * b + c * c + d * d) * .2 - mean * mean, 0.));
      float room = mix(2.1, 1.15, smoothstep(.0, 1.5, moved));
      vec3 low = min(mean - dev * room, m), high = max(mean + dev * room, m);
      old = clamp(old, low - .006, high + .006);
      // A sample close to the middle of this screen pixel says more about it than one at its rim.
      float near = exp(-3.2 * dot(off, off)), share = mix(.1, .22, smoothstep(.5, 12., moved)) * near * 1.35;
      // Birds and fish move by themselves and leave .92 in the alpha (wildlife.js): older pictures would break them into dots.
      float least = min(m4.a, min(min(a4.a, b4.a), min(c4.a, d4.a)));
      if (abs(least - .92) < .035) { m = textureLod(map, at, 0.).rgb; share = .8; }
      if (!craft && abs(m4.a - .8) < .03) share = .6;   // the sea close by (scene.js); only its own pixels, so that boats keep their smooth edge
      if (craft) share = max(share, aboard);  // the numbers on the instruments change where they stand

      if (only > .5 && !craft) share = 1.;
      vec3 whole = mix(old, m, clamp(share, 0., 1.));
      if (gone > 0.) whole = mix(whole, textureLod(map, at, 0.).rgb, gone);
      gl_FragColor = vec4(whole, 1.);
    }`),w=l(`uniform sampler2D map; varying vec2 vUv; void main(){ gl_FragColor = texture2D(map, vUv); }`),[T,E]=[{},{GATHERED:1}].map(e=>l(`uniform sampler2D map, glowMap; uniform vec2 texel; uniform float glow, time, crisp; uniform vec4 look; varying vec2 vUv; ${jj} ${Aj} ${Mj}
    void main(){
      vec2 at = vUv; float rim = 0.;
      if (wet > .004) at += drops(vUv, rim);
      vec3 m = texture2D(map, at).rgb;
      #ifdef GATHERED
      // The edges are whole already, so two soft readings beside this pixel tell what is texture. Between them they see seven of its nine.
      vec3 ne = texture2D(map, at + texel * .5).rgb, sw = texture2D(map, at - texel * .5).rgb, soft = (ne + sw - .5 * m) / 1.5;
      float lm = luma(m), a = luma(ne), b = luma(sw), low = min(lm, min(a, b)), range = 1.5 * (max(lm, max(a, b)) - low);
      vec3 col = m;
      #else
      vec3 nw = texture2D(map, at + texel * vec2(-.75, -.75)).rgb, ne = texture2D(map, at + texel * vec2(.75, -.75)).rgb;
      vec3 sw = texture2D(map, at + texel * vec2(-.75, .75)).rgb, se = texture2D(map, at + texel * vec2(.75, .75)).rgb;
      float lm = luma(m), a = luma(nw), b = luma(ne), c = luma(sw), d = luma(se), low = min(lm, min(min(a, b), min(c, d))), high = max(lm, max(max(a, b), max(c, d)));
      vec3 col = m, soft = (nw + ne + sw + se) * .25;
      float range = high - low;
      if (range > max(.035, high * .11)) {
        vec2 dir = vec2(-((a + b) - (c + d)), (a + c) - (b + d));
        float cut = max((a + b + c + d) * .03, .008), k = 1. / (min(abs(dir.x), abs(dir.y)) + cut);
        dir = clamp(dir * k, -7., 7.) * texel;
        vec3 one = .5 * (texture2D(map, at - dir / 6.).rgb + texture2D(map, at + dir / 6.).rgb);
        vec3 fore = texture2D(map, at - dir * .5).rgb, aft = texture2D(map, at + dir * .5).rgb, two = one * .5 + .25 * (fore + aft);
        float l = luma(two), x = luma(fore) - lm, y = luma(aft) - lm;
        col = l < low || l > high ? one : two;
        // Both ends brighter, or both darker: no edge but a small thing, such as a cabin window. Blended along its rim it became a cross.
        if (x * y > 0.) col = mix(col, (m + soft) * .5, min(1., min(abs(x), abs(y)) * 3.3));
        col = max(col, vec3(low * .7));   // the floor of the texture below, or a red thing gets a rim of another red
      } else
      #endif
      // Texture, not an edge: bring back what the smaller picture lost, least where the contrast is already high.
      col = clamp(m + (m - soft) * crisp * (1. - smoothstep(.05, .3, range)), vec3(low * .7), vec3(1.));
      col *= 1. + rim;
      #ifdef GATHERED
      vec3 halo = texture2D(glowMap, at).rgb * glow;
      col = 1. - (1. - col) * (1. - halo);
      #endif
      // Film: a soft shoulder and toe, light a little warm, shade a little cool, and richer colour where there was little.
      float l = luma(col);
      col = mix(col, col * col * (3. - 2. * col), .22 * look.x);
      col += (vec3(.018, .006, -.02) * smoothstep(.35, .95, l) + vec3(-.012, -.001, .014) * (1. - smoothstep(.0, .4, l))) * look.y;
      float most = max(col.r, max(col.g, col.b)), least = min(col.r, min(col.g, col.b));
      col = mix(vec3(luma(col)), col, 1. + .16 * look.z * (1. - (most - least)));
      vec2 r = vUv - .5; col *= 1. - .2 * look.x * smoothstep(.22, .78, dot(r, r) * 1.7) * (1. - .7 * smoothstep(.45, .85, l));  // a bright sky keeps clean corners
      col += speck(gl_FragCoord.xy + fract(time) * 61.) * .011;
      gl_FragColor = vec4(col, 1.);
    }`,e)),D=(e,t)=>{let n=1,r=0;for(;e;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r-.5},O=Array.from({length:16},(e,t)=>[D(t+1,2),D(t+1,3)]),k={value:new wt},A=new je,j=new je,M=new ce;function ee(e,t){let n=c.near.value.set(1e9,1e9,-1e9,-1e9);M.multiplyMatrices(b,e.matrixWorld);for(let e=0;e<8;e++){if(A.set((e&1?t.max:t.min).x,(e&2?t.max:t.min).y,(e&4?t.max:t.min).z,1).applyMatrix4(M),A.w<1)return!1;let r=A.x/A.w*.5+.5,i=A.y/A.w*.5+.5;n.set(Math.min(n.x,r),Math.min(n.y,i),Math.max(n.z,r),Math.max(n.w,i))}let i=3/r.width,a=3/r.height;return n.set(Math.max(0,n.x-i),Math.max(0,n.y-a),Math.min(1,n.z+i),Math.min(1,n.w+a)),n.z>n.x&&n.w>n.y}let P=-1,te=0,ne=0,re=!1,ie=!1,F=0,I=0,ae=(e,n)=>{s.material=e,t.setRenderTarget(n),t.render(o,a)};return{world:r,look:c.look.value,nudge:k,rain(e,t,n,r,i){let a=r.projectionMatrix.elements;c.wet.value=e,c.wetTime.value=t%3600,c.wetAhead.value.copy(n),c.wetShape.value=r.aspect,c.glass.value=i?(-a[10]*i+a[14])/i*.5+.5:0},get turn(){return re?ne:0},aim(e,t,n,i){e.updateMatrixWorld(),t&&t.updateMatrixWorld();let a=e.projectionMatrix.elements;b.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),m.copy(b).invert(),t?(h.copy(t.matrixWorld).invert().multiply(m),g.multiplyMatrices(y,_),_.copy(t.matrixWorld),n.getCenter(c.boxMid.value),n.getSize(c.boxHalf.value).multiplyScalar(.5).addScalar(.4),c.boxHalf.value.y-=.55):c.boxHalf.value.setScalar(-1),m.premultiply(y),y.copy(b);let o=x.distanceTo(e.position);x.copy(e.position),o>80&&(c.fresh.value=1),c.aboard.value=i?.3:0;let s=!!t&&!i&&ee(t,n),l=ie;s||c.near.value.set(1,1,0,0),ie=s&&!re,ie&&!l&&(c.fresh.value=1),ne=(ne+1)%55,[F,I]=O[te=(te+1)%O.length],k.value.set(0,0),ie&&k.value.set(F*2/r.width,I*2/r.height),re&&(S.set(F/r.width,I/r.height),a[8]-=F*2/r.width,a[9]-=I*2/r.height)},settle(e){if(!re)return;let t=e.projectionMatrix.elements;t[8]+=F*2/r.width,t[9]+=I*2/r.height},resize(e,n,a){let{width:o,height:s}=t.domElement;if(e!==r.width||n!==r.height||a!==P||o!==p[0].width||s!==p[0].height){r.setSize(e,n);for(let t of i)t.setSize(Math.max(2,e>>3),Math.max(2,n>>3));c.texel.value.set(1/e,1/n),c.size.value.set(e,n),re=a>0,c.fresh.value=1,c.crisp.value=t.getPixelRatio()<Math.min(1,devicePixelRatio)?1.7:.75;for(let t of p)t.setSize(re?o:e,re?s:n);P=a}},print(e,n){let a=t.autoClear;if(t.autoClear=!1,c.time.value=e/1e3%10,c.look.value.w=n,c.glow.value=.34+.4*n,P&&(ae(d,i[0]),c.glowMap.value=i[0].texture,c.step_.value.set(1/i[0].width,0),ae(f,i[1]),c.glowMap.value=i[1].texture,c.step_.value.set(0,1/i[0].height),ae(f,i[0]),c.glowMap.value=i[0].texture),re)c.past.value=p[1].texture,ae(C,p[0]),p.reverse(),c.fresh.value=0,c.map.value=p[1].texture,c.texel.value.set(1/p[1].width,1/p[1].height),ae(E,null),c.map.value=r.texture,c.texel.value.set(1/r.width,1/r.height);else{if(ie){let{x:e,y:t,z:n,w:i}=c.near.value,{width:a,height:o}=r;j.set(Math.floor(e*a),Math.floor(t*o),0,0),j.z=Math.ceil(n*a)-j.x,j.w=Math.ceil(i*o)-j.y;for(let e of[p[0],r])e.scissor.copy(j),e.scissorTest=!0;S.set(0,0),c.only.value=1,c.past.value=p[1].texture,ae(C,p[0]),p.reverse(),c.fresh.value=c.only.value=0,c.map.value=p[1].texture,ae(w,r),c.map.value=r.texture,p[1].scissorTest=r.scissorTest=!1}ae(T,null)}t.autoClear=a},ahead(e,n,i){t.setRenderTarget(r);for(let r of e)t.compile(r,n,i);t.setRenderTarget(null)},async compile(e,n){for(let e of[T,E])s.material=e,t.compile(o,a);t.setRenderTarget(r),await t.compileAsync(e,n),t.setRenderTarget(null)}}}var Pj=[[1.2,-.91,-4.8,9.1],[4.7,-.74,-3.3,6.2],[6.1,-.66,-2.62,5.15],[11.7,-.18,.11,3.45],[15.8,.2,2.15,2.04],[17.9,.4,3.2,1.35]],Fj={Flaps:[[.775,-.04],[.757,-.012],34],Slats:[[-.062,-.052],[0,-.004],-24]};function Ij(e){let t=0;for(;t<Pj.length-2&&e>Pj[t+1][0];)t++;let[n,r]=[Pj[t],Pj[t+1]],i=_.clamp((e-n[0])/(r[0]-n[0]),0,1);return n.map((e,t)=>e+(r[t]-e)*i)}function Lj(e){let t=Object.keys(Fj).map(t=>e.getObjectByName(t)).filter(Boolean).map(e=>{let{position:t,normal:n}=e.geometry.attributes,r=t.count,i=new Float32Array(r*6),a=new Z;e.updateMatrix();let o=t.clone(),s=n.array.slice();for(let n=0;n<r;n++)o.setXYZ(n,...a.fromBufferAttribute(t,n).applyMatrix4(e.matrix));t.array.set(o.array),e.position.set(0,0,0),e.quaternion.identity(),e.scale.set(1,1,1),e.geometry.computeBoundingSphere();for(let e=0;e<r;e++)i.set([o.getX(e),o.getY(e),o.getZ(e),s[e*3],s[e*3+1],s[e*3+2]],e*6);return{position:t,normal:n,rest:i,wing:Array.from({length:r},(e,t)=>Ij(Math.abs(o.getX(t)))),part:Fj[e.name]}}),n=1;return e=>{if(!(Math.abs(e-n)<.004&&e%1||e===n)){n=e;for(let{position:n,normal:r,rest:i,wing:a,part:[[o,s],[c,l],u]}of t){let t=_.degToRad(u)*(1-e),d=Math.cos(t),f=Math.sin(t),p=_.lerp(c,o,e),m=_.lerp(l,s,e);for(let e=0;e<a.length;e++){let[,t,c,l]=a[e],u=e*6,h=i[u+1]-t-s*l,g=i[u+2]-c-o*l;n.setXYZ(e,i[u],t+m*l+g*f+h*d,c+p*l+g*d-h*f),r.setXYZ(e,i[u+3],i[u+5]*f+i[u+4]*d,i[u+5]*d-i[u+4]*f)}n.needsUpdate=r.needsUpdate=!0}}}}function Rj(e,t,n,r){let i=[`PropL`,`PropR`].map(t=>e.getObjectByName(t)).filter(Boolean);if(!i.length)return i;let a=t(new T(.2,1.34,48,1)),o=t(new xe({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{fill:{value:n},sun:{value:r}},vertexShader:`uniform vec3 sun; varying vec2 vP, vSun; void main(){ vP = position.xy; vSun = (vec4(sun, 0.) * modelMatrix).xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 fill; varying vec2 vP, vSun;
      void main(){
        float r = length(vP), lobe = .5 + .5 * cos(3. * atan(vP.y, vP.x)), tip = smoothstep(1.19, 1.25, r) * .75;
        float glint = pow(abs(dot(vP / r, normalize(vSun + 1e-4))), 9.) * smoothstep(.7, .95, r) * (1. - smoothstep(.98, 1.12, r));
        float a = (.08 + .1 * lobe * lobe + .36 * glint) * smoothstep(.2, .34, r) * (1. - smoothstep(1.25, 1.33, r)) * (1. + .5 * tip);
        gl_FragColor = vec4(mix(mix(vec3(.3, .31, .33), vec3(1.5, 1.45, 1.35), glint), vec3(.7, .12, .06), tip) * fill, a);
        #include <colorspace_fragment>
      }`}));for(let e of i)e.add(new tt(a,o));return i}Vn.lights_fragment_begin=Vn.lights_fragment_begin.replace(`directionalLightShadow.shadowIntensity,`,`directionalLightShadow.shadowIntensity * smoothstep( .01, .12, .5 - max( abs( vDirectionalShadowCoord[ i ].x - .5 ), abs( vDirectionalShadowCoord[ i ].y - .5 ) ) ),`);var zj=new Z(0,1,0),Bj=[{size:0,extent:0},{size:1024,extent:300},{size:2048,extent:400}];function Vj(e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=1,t.castShadow=!0;let r=t.shadow,i=r.camera;r.bias=-6e-5,r.normalBias=.5,r.radius=1.6,r.autoUpdate=!1,n.add(t.target);let a=[],o=-1,s=1,c=1,l=1,u=!1,d=new Z,f=new Z,p=new Z,m=new Z,h=new Z,g=9;return{receive(...e){a.push(...e)},tier(e){let t=Bj[e];t.size!==o&&(o=t.size,r.mapSize.set(o||1,o||1),r.map?.dispose(),r.map=null),s=t.extent,c=0},follow(e,n,_,v=0){let y=s+(Math.min(s,62)-s)*v;y!==c&&(c=y,g=9,l=c*1.5+420,Object.assign(i,{left:-c,right:c,top:c,bottom:-c,near:8,far:l+c*1.4+160}),i.updateProjectionMatrix(),r.normalBias=.5-.42*v);let b=o?2*c/o:1;d.crossVectors(zj,n).normalize(),f.crossVectors(n,d);let x=e.dot(d),S=e.dot(f);if(p.copy(e).addScaledVector(d,Math.round(x/b)*b-x).addScaledVector(f,Math.round(S/b)*b-S),t.target.position.copy(p),t.position.copy(p).addScaledVector(n,l),u||(g=9),u=!!o&&_,u&&(++g>3||v>0||p.distanceTo(m)>c*.04||!n.equals(h))&&(r.needsUpdate=!0,g=0,m.copy(p),h.copy(n)),u!==a[0]?.receiveShadow)for(let e of a)e.receiveShadow=u},get active(){return u},extent:()=>c}}function Hj(e,t,n){let r=Math.sqrt((e?32e5:36e5)/n),i=t<1.2&&n>6e5&&n<3e6?.85:1,a=e?[[.72,0,1.5],[.72,1,1.5],[.72,1,2],[1,1,2],[1.25,1,2],[1.5,1,2.5],[2,1,3],[2.5,1,3],[3,1,3]]:[...n>6e5?[[.58,0,i],[.5,1,i],[.58,1,i],[.65,1,i]]:[[.72,0]],[.72,1,i],[.85,1],[1,1],[1.25,2],[1.5,2]],o=[];for(let[e,i,s=1]of a){let a=Math.min(e,t,Math.max(r,.58)),c=o.at(-1),l=Math.max(a,Math.min(s,t,Math.sqrt(36e5/n)));c&&c.ratio===a&&c.tier===i&&c.screen===l||o.push({ratio:a,tier:i,screen:l})}return o}var Uj=(e,t)=>!!e&&!!t&&e.tier<=t.tier&&e.ratio<=t.ratio&&e.screen<=t.screen;function Wj(e,t){let n=t,r=16.7,i=0,a=-1e9,o=e-1,s=0,c=3e4,l=0,u=0,d=0,f=0;return{get level(){return n},get avg(){return r},fresh(p,m,h=e-1,g=3e4){t=n=Math.min(m,e-1),o=h,r=16.7,i=p+2500,a=-1e9,s=h<e-1?p+6e4:0,l=u=d=f=0,c=g},settle(e,t=3e3){i=Math.max(i,e+t),r=16.7,f=0},frame(p,m,h=!0,g=1,_=1e3/60){if(r+=(Math.min(m,40)-r)*.05,p<i)return!1;let v=Math.max(1,_*.06),y=Math.max(22*v,d*1.3);if(f=r>Math.max(16.95*v,d*1.1)&&g>(r/(16.7*v)-1)/2?f+m:Math.max(0,f-m),n>0&&(r>y&&g>.1||f>(p-a<1e4?1500:4e3)))return p-a<1e4&&(c*=2),o=n-1,s=p+c,u||=r,n--,l=f=0,i=p+1500,!0;if(u&&n===0){let e=r>u*.9&&r>17.7*v&&r<40;if(d=e?r:0,u=0,e&&t>0)return n=t,o=Math.max(o,t),i=p+1500,!0}return r<=y&&n>0&&(u=0),p>s&&(o=e-1),l=r<18.5*v?l+m:0,l>2500&&n<o&&h?(n++,a=p,l=0,i=p+1e3,!0):!1}}}function Gj(){let e=[],t=1e3/60,n=0,r=0,i=0;return{get beat(){return t},hear(a){if(!(a>3&&a<60)||(e[n++%48]=a,n%16))return;let o=[...e].sort((e,t)=>e-t)[e.length>>2],s=e.filter(e=>Math.abs(e-o)<o*.45),c=t,l=s.reduce((e,t)=>e+t,0)/s.length,u=o/t;l>t*1.4&&Math.abs(u-Math.round(u))<.15&&++i<15||(i=0,t=l,Math.abs(t-c)>1&&(r=0))},even(e){if(e>250)return r=0,e;let n=Math.max(1,Math.round(e/t))*t;r+=e-n;let i=Math.max(-.1,Math.min(.1,r/n*.05))*n;return r-=i,n+i}}}var Kj=new N(2,2),qj=new l(1,1,1),Jj=[1,.78,.46],Yj=[1,.62,.3],Xj=[[1,.8,.8,0,...Jj,0,0],[1,.26,.26,0,1,.86,.6,0,0],[1,1.7,.022,2,1,.7,.38,0,0],[.55,.1,.1,1,1,.6,.28,0,0],[.2,.17,.17,1,.9,.75,.35,0,0],[-.3,.075,.075,1,1,.8,.45,0,0],[-.62,.24,.24,1,.85,.6,.3,0,0],[-1.05,.13,.13,1,.95,.7,.38,0,0],...[-.5,-.2,.1,.34,.6].map((e,t)=>[1,1.5,.07+t*.012,3,...Yj,e+.3,t*1.9])],Zj=Xj.length-5;function Qj(e,t,{clouds:n,cloudMat:r}){let i=new he(-1,1,1,-1,0,1),a=new Ce,o=e(new xe({transparent:!0,depthWrite:!1,uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{MASK:1}})),s=new Ye(n.geometry,o,n.count);s.instanceMatrix=n.instanceMatrix,s.frustumCulled=!1,a.add(s);let c=e(new u(2,2,{depthBuffer:!1,minFilter:Tt,magFilter:Tt})),d=e(new u(2,2,{depthBuffer:!1,minFilter:Tt,magFilter:Tt})),f={maskMap:{value:c.texture},shaftMap:{value:d.texture},sun:{value:new wt},aspect:{value:1},horizon:{value:new Z},power:{value:0},rays:{value:0},vis:{value:1},time:{value:0},haveMask:{value:0},hue:{value:new l}},p=new Ce;p.add(new tt(Kj,e(new xe({uniforms:f,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D maskMap; uniform vec2 sun; uniform float aspect; uniform vec3 horizon; varying vec2 vUv;
      #define TAPS 24
      void main(){
        vec2 d = sun - vUv, step = d / float(TAPS);
        float acc = 0., w = 1., sum = 0., cloud = 0.;
        vec2 p = vUv + step * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);  // jitter hides the tap rows
        for (int i = 0; i < TAPS; i++) {
          vec2 n = p * 2. - 1.;
          float c = texture2D(maskMap, p).a;
          float open = (1. - c) * smoothstep(-.015, .035, horizon.x * n.x + horizon.y * n.y + horizon.z);
          acc += open * w; cloud += c * w; sum += w; w *= .955; p += step;
        }
        float dist = length(d * vec2(aspect, 1.));
        // shafts need something to cut them: with no cloud on the way to the sun there is only the glow, which the glare draws
        gl_FragColor = vec4(vec3(acc / sum * exp(-dist * 2.1) * smoothstep(.02, .2, cloud / sum)), 1.);
      }`})))),p.children[0].frustumCulled=!1;let m=new Ce,h={transparent:!0,blending:2,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},g=new tt(Kj,e(new xe({...h,uniforms:f,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D shaftMap; uniform float rays, vis; uniform vec3 hue; varying vec2 vUv;
      void main(){
        float s = texture2D(shaftMap, vUv).r * rays * vis * .55; s /= 1. + 2. * s;  // never enough to burn the picture white
        float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor = vec4(vec3(1., .82, .6) * hue * s + n * .0035 * step(.0004, s), 0.);
      }`})));g.frustumCulled=!1;let v=e(Kj.clone()),y=new xt(new Float32Array(Xj.flatMap(e=>e.slice(0,4))),4);v.setAttribute(`slot`,y),v.setAttribute(`tint`,new xt(new Float32Array(Xj.flatMap(e=>e.slice(4,7))),3)),v.setAttribute(`spin`,new xt(new Float32Array(Xj.flatMap(e=>e.slice(7,9))),2));let b=new Ye(v,e(new xe({...h,uniforms:f,vertexShader:`attribute vec4 slot; attribute vec3 tint; attribute vec2 spin; uniform vec2 sun; uniform float aspect, time;
      varying vec2 vP; varying vec3 vTint; varying float vKind, vLife;
      void main(){
        vP = position.xy; vTint = tint; vKind = slot.w; vLife = 1.;
        // on a tall phone screen the parts shrink with the width, so the glow does not bleach the whole view
        vec2 p = position.xy * slot.yz * clamp(aspect * 1.5, .5, 1.), c = sun * 2. - 1.;
        if (slot.w > 2.5) {                      // a shaft card: its root at the sun, turning slowly
          float a = spin.x + .05 * sin(time * .11 + spin.y);
          p.x += slot.y;
          p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;
          vLife = .55 + .45 * sin(time * .17 + spin.y * 2.3);
        } else c *= slot.x;
        gl_Position = vec4(c + p * vec2(1. / aspect, 1.), 0., 1.);
      }`,fragmentShader:`uniform sampler2D maskMap; uniform vec2 sun; uniform float power, rays, vis, haveMask; uniform vec3 hue;
      varying vec2 vP; varying vec3 vTint; varying float vKind, vLife;
      void main(){
        float r = length(vP), a, seen = 1.;
        if (haveMask > .5 && vKind < 2.5) {      // the cloud over the sun, a few taps so its edge is soft
          float c = texture2D(maskMap, sun).a * .4 + (texture2D(maskMap, sun + vec2(.03, 0.)).a + texture2D(maskMap, sun - vec2(.03, 0.)).a
            + texture2D(maskMap, sun + vec2(0., .03)).a + texture2D(maskMap, sun - vec2(0., .03)).a) * .15;
          seen = 1. - smoothstep(.1, .8, c);
        }
        if (vKind < .5) a = pow(max(1. - r, 0.), 2.8) * .5;
        else if (vKind < 1.5) a = (1. - smoothstep(.7, 1., r)) * (.5 + .5 * smoothstep(.4, .94, r)) * .05;
        else if (vKind < 2.5) a = pow(max(1. - abs(vP.x), 0.), 2.2) * exp(-abs(vP.y) * 7.) * .8;
        else a = pow(max(1. - (vP.x * .5 + .5), 0.), 1.7) * pow(max(1. - abs(vP.y), 0.), 2.) * .11 * vLife * rays * step(2.5, vKind);
        gl_FragColor = vec4(vTint * hue * a * (vKind > 2.5 ? vis : power * vis * seen), 0.);
      }`})),Xj.length);b.frustumCulled=!1,m.add(g,b);let x=new Z,S=new Z,C=(e,t,n)=>S.set(t,n,.5).unproject(e).y-e.position.y,w=1,T=-9;return{mask:c,resize(e,t,n){let r=n>1?3:5;c.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r))),d.setSize(c.width,c.height),f.aspect.value=e/t},draw(e,r,o,{tier:l,cloudsOn:u,time:h,frame:v,colour:y,strength:E=1,shafts:D=!0}){let O=e.position;if(x.copy(r).multiplyScalar(8e3).add(O).applyMatrix4(e.matrixWorldInverse),x.z>=0)return;x.applyMatrix4(e.projectionMatrix);let k=_.clamp(1.7-Math.max(Math.abs(x.x),Math.abs(x.y)),0,.7)/.7;if(k<=0||E<=0)return;if(v-T>=4){T=v;let e=Math.hypot(r.x,r.z)||1,t=r.x/e,n=r.z/e,i=-1;for(let e=25;e<9e3;e+=Math.max(25,e*.06))i=Math.max(i,(o(O.x+t*e,O.z+n*e)-O.y)/e);w+=(_.smoothstep(r.y/e-i,-.004,.014)-w)*.5}f.sun.value.set(x.x*.5+.5,x.y*.5+.5),f.vis.value=w*k,f.time.value=h/1e3,f.power.value=E,f.rays.value=E*(l?1:.8),f.hue.value.copy(y).lerp(qj,.35);let A=C(e,0,0),j=S.distanceTo(O)||1;f.horizon.value.set((C(e,1,0)-A)/j,(C(e,0,1)-A)/j,A/j);let M=t.autoClear,ee=t.getRenderTarget();if(t.autoClear=!1,l&&u){let n=t.getClearAlpha();t.setClearAlpha(0),t.setRenderTarget(c),t.clear(),t.setClearAlpha(n),t.render(a,e),D&&(t.setRenderTarget(d),t.render(p,i))}return t.setRenderTarget(ee),f.haveMask.value=l&&u?1:0,g.visible=!!(l&&u&&D),b.count=l||!D?Zj:Xj.length,s.count=n.count,t.render(m,i),t.autoClear=M,{vis:f.vis.value,blocked:w,edge:k,sun:[x.x,x.y]}}}}var $j=44,eM=20;function tM(e,t,n,r,i){let a=new Se,o=e(new Y),s=[],c=[];for(let e of[-1,1])for(let t=0;t<=eM;t++)for(let n of[-1,1])s.push(e,t/eM,n);for(let e=0;e<2;e++)for(let t=0;t<eM;t++){let n=(e*21+t)*2;c.push(n,n+1,n+2,n+1,n+3,n+2)}o.setAttribute(`position`,new Ve(new Float32Array(s),3)),o.setIndex(c);let l=new tt(o,e(new xe({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{tip:{value:t},reach:{value:n},show:{value:0},clock:i,grain:{value:r}},vertexShader:`uniform vec3 tip; uniform float reach, clock; varying vec2 way;
      vec3 at(float s, float k){  // the pair sinks behind the aircraft and winds around itself
        float far = k * reach, turn = far * .11 - clock * 1.6;
        return vec3(s * (tip.x - .035 * far) + sin(turn) * .5 * k, tip.y + .06 * far + cos(turn) * .5 * k, tip.z + far);
      }
      void main(){
        vec4 a = modelViewMatrix * vec4(at(position.x, position.y), 1.), b = modelViewMatrix * vec4(at(position.x, position.y + .02), 1.);
        vec2 along = normalize(b.xy / -b.z - a.xy / -a.z + 1e-6);
        a.xy += vec2(-along.y, along.x) * position.z * (.09 + .85 * position.y);
        way = vec2(position.y, position.z);
        gl_Position = projectionMatrix * a;
      }`,fragmentShader:`uniform float show, clock; uniform sampler2D grain; varying vec2 way;
      void main(){
        float n = texture2D(grain, vec2(way.x * 1.7 - clock * .5, .37)).r;
        float a = (1. - way.y * way.y) * smoothstep(0., .03, way.x) * pow(1. - way.x, 1.6) * (.45 + .9 * n) * show;
        gl_FragColor = vec4(1., .99, .97, a * .5);
        #include <colorspace_fragment>
      }`})));l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=4;let u=new N(1,1),d=e(new lt),f=new Float32Array(176);d.index=u.index,d.setAttribute(`position`,u.attributes.position);for(let e=0;e<$j;e++)f.set([e%2?1:-1,Math.random(),Math.random(),Math.random()],e*4);d.setAttribute(`seed`,new xt(f,4));let p=new tt(d,e(new xe({transparent:!0,depthWrite:!1,uniforms:{age:{value:9},lit:{value:1},wheel:{value:t.x*.19},size:{value:t.x/17},grain:{value:r}},vertexShader:`attribute vec4 seed; uniform float age, wheel, size; varying vec2 uvPuff; varying float life, own;
      void main(){
        float t = age - .22 * seed.y;  // the tyres skid for a moment
        life = t / (2. + 1.6 * seed.z); own = seed.w; uvPuff = position.xy * 2.;
        if (t < 0. || life > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float drag = (1. - exp(-1.6 * t)) / 1.6, w = size * (1.1 + 6.4 * sqrt(life)) * (.7 + .6 * seed.w), turn = seed.w * 6.28 + (seed.z - .5) * t;
        vec3 centre = vec3(seed.x * (wheel + (.4 + 1.6 * seed.z) * drag * size) , (.3 + (.5 + 1.7 * seed.y) * drag) * size + w * .22, -(16. * seed.y) * drag * size - 60. * .22 * seed.y * size);
        vec4 mv = modelViewMatrix * vec4(centre, 1.);
        mv.xy += mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * position.xy * w;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform sampler2D grain; uniform float lit; varying vec2 uvPuff; varying float life, own;
      void main(){
        float r = length(uvPuff), n = texture2D(grain, uvPuff * .12 + own * 7.).r;
        float a = (1. - smoothstep(.2, .98, r + (.5 - n) * 1.1)) * smoothstep(0., .03, life) * pow(1. - life, 1.3);
        gl_FragColor = vec4(vec3(.93, .92, .91) * lit * (.84 + .3 * uvPuff.y * (1. - r)), a * .95);
        #include <colorspace_fragment>
      }`})));p.frustumCulled=!1,p.visible=!1,p.renderOrder=5;let m=e(new N(1,1)),h=t.x*2.4,g=new tt(m,e(new xe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{run:{value:0},wheel:{value:t.x*.19},grain:{value:r}},vertexShader:`uniform float wheel; varying vec2 on;
      void main(){ on = vec2(position.x * 2. * (wheel + 1.2), position.y + .5); gl_Position = projectionMatrix * modelViewMatrix * vec4(on.x, .07, -on.y * ${h.toFixed(1)}, 1.); }`,fragmentShader:`uniform float run, wheel; uniform sampler2D grain; varying vec2 on;
      void main(){
        float off = abs(abs(on.x) - wheel), n = texture2D(grain, vec2(on.x * .9, on.y * 5.)).r;
        float a = (1. - smoothstep(.16, .42, off)) * smoothstep(0., .04, on.y) * pow(1. - on.y, .7) * step(on.y, run) * (.45 + .7 * n);
        gl_FragColor = vec4(.035, .035, .04, a * .8);
        #include <colorspace_fragment>
      }`,side:2})));g.frustumCulled=!1,g.visible=!1,g.renderOrder=3;let _=e(new lt),v=new Float32Array(120).map(Math.random);_.index=u.index,_.setAttribute(`position`,u.attributes.position),_.setAttribute(`seed`,new xt(v,4));let y=new tt(_,e(new xe({transparent:!0,depthWrite:!1,uniforms:{show:{value:0},move:{value:new Z},clock:i,grain:{value:r}},vertexShader:`attribute vec4 seed; uniform vec3 move; uniform float clock; varying vec2 uvBit; varying float near, own;
      const float BOX = 130.;
      void main(){
        vec3 at = mod(seed.xyz * BOX - cameraPosition + vec3(clock * 2.2, 0., clock * .7), BOX) - BOX * .5;
        vec4 mv = viewMatrix * vec4(at + cameraPosition, 1.), was = viewMatrix * vec4(at + cameraPosition + move, 1.);
        float d = -mv.z, w = 1.6 + 5. * seed.w; near = smoothstep(7., 20., d) * (1. - smoothstep(38., 62., length(at)));
        own = seed.w; uvBit = position.xy * 2.;
        if (near <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vec2 way = mv.xy / d - was.xy / max(1., -was.z); float reach = min(length(way) * d, 26.);
        way = reach > .01 ? normalize(way) : vec2(1., 0.);
        mv.xy += way * position.x * (w * 1.5 + reach) + vec2(-way.y, way.x) * position.y * w;
        near *= w / (w + reach * .35) * smoothstep(.5, 4., reach);   // only while they stream: one that hangs still looks like a smudge on the lens
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform float show; uniform sampler2D grain; varying vec2 uvBit; varying float near, own;
      void main(){
        float n = texture2D(grain, uvBit * vec2(.16, .1) + own * 5.).r, a = 1. - smoothstep(.1, 1., length(uvBit) + (.5 - n) * 1.3);
        gl_FragColor = vec4(1., .985, .96, a * near * show * .34);
        #include <colorspace_fragment>
      }`})));y.frustumCulled=!1,y.visible=!1,y.renderOrder=6;let b=new Z;a.add(l,p,g,y);let x=9,S=new Z;return{group:a,touch(e,t,n,r,i){x=0,S.set(e[0],r,e[2]),p.position.set(e[0]+i*Math.sin(n),r,e[2]+i*Math.cos(n)),p.quaternion.copy(t),g.position.copy(p.position),g.rotation.set(0,n,0),g.visible=!0},since:()=>x,stream(e,t,n){let{move:r}=y.material.uniforms;r.value.subVectors(e.position,b).multiplyScalar(n?.03/n:0).clampLength(0,40),b.copy(e.position),y.visible=t>.01,y.material.uniforms.show.value=t},update(e,t,n,r,i){i||(g.visible=!1),g.visible&&(g.material.uniforms.run.value=Math.hypot(e.position.x-S.x,e.position.z-S.z)/h),p.material.uniforms.lit.value=r,l.visible=t>.01,l.visible&&(l.material.uniforms.show.value=t,l.matrix.compose(e.position,e.quaternion,e.scale)),x=Math.min(9,x+n),p.visible=x<4,p.material.uniforms.age.value=x}}}var nM=e({LOOKS:()=>rM,start:()=>gM}),rM={a:{sand:`#9cdecb`,shallow:`#19bdbb`,teal:`#067d95`,deep:`#07385f`}},iM={sxm:-3.02,sfg:3.05},aM=e=>.6056-.5-e/(2*Math.PI),oM=`uniform sampler2D skyMap; uniform float yaw, night, sunUp, cover, flash; uniform vec3 sunDir, moonDir, galaxy, zenith, horizon, glow, cloudLight, cloudMid, cloudShade, unveil;
  float dust(vec3 r){ return .5 + .25 * sin(r.x * 9.1 + 2.3 * sin(r.y * 7.3)) + .15 * sin(r.z * 19.7 + 3.1 * sin(r.x * 13.9)) + .1 * sin((r.x + r.y) * 41. + 2. * sin(r.z * 37.)); }
  vec3 clearSky(vec3 r){
    float h = max(0., r.y), low = sqrt(h), flatSun = max(1e-3, length(sunDir.xz));
    float side = max(0., dot(r.xz, sunDir.xz) / (flatSun * max(1e-3, length(r.xz))) * .5 + .5);   // 1 under the sun, 0 opposite, never a hair below: a phone's pow() then gives no number, seen as a line of black dots
    vec3 c = mix(horizon, zenith, smoothstep(-.06, .74, low));
    c = mix(c, glow, pow(side, 2.6) * exp(-h * 5.2) * (.82 - .56 * smoothstep(.26, .55, sunDir.y)));   // a high sun leaves the horizon under it pale blue, not cream
    float toward = max(0., dot(r, sunDir));
    return c + glow * sunUp * (.2 * pow(toward, 10.) + .4 * pow(toward, 220.));
  }
  vec3 nightAt(vec3 r, float cloud){
    cloud = max(cloud, cover);
    float open = 1. - cover, h = max(0., r.y), moon = max(0., dot(r, moonDir));
    vec3 c = mix(vec3(.42, .43, .5), vec3(.055, .075, .17), smoothstep(-.04, .62, sqrt(h)));
    float d = dot(r, galaxy);
    // Outside its band the Milky Way is fainter than one step of the screen.
    if (d * d < .21) c += vec3(.3, .31, .4) * exp(-d * d * 26.) * dust(r * 1.7) * (1. - .75 * exp(-d * d * 420.) * smoothstep(.4, .7, dust(r.zxy * 2.6))) * smoothstep(.02, .3, h) * open;
    c += vec3(.62, .66, .78) * (.35 * pow(moon, 28.) + .5 * pow(moon, 220.)) * open;
    return mix(c, vec3(.13, .14, .19) + vec3(.7, .72, .8) * pow(moon, 9.) * .6 * open, cloud * .8) * vec3(.062, .075, .14);
  }
  vec3 skyAt(vec3 r){
    float u = atan(r.z, r.x) * .15915494 + .5 + yaw, t = min(acos(clamp(r.y, -1., 1.)) * .31830989, .5297);
    vec3 photo = textureLod(skyMap, vec2(u, 1. - t / .5298), 0.).rgb;
    float h = max(0., r.y), toward = max(0., dot(r, sunDir));
    // A cloud is where the photograph is less blue than its own clear sky. The photograph's low sun is left out.
    float oldDisc = (1. - smoothstep(.02, .12, abs(fract(u) - .6056))) * (1. - smoothstep(.1, .3, h));
    // Its rims are hard and full of crumbs. The same picture, blurred, says where a cloud really is and softens where it ends.
    vec3 wide = textureLod(skyMap, vec2(u, 1. - t / .5298), 4.).rgb;
    float soft = wide.r / max(wide.b, .01), white = photo.r / max(photo.b, .01);
    float cloud = smoothstep(.5, .98, mix(white, soft, .5)) * smoothstep(.5, .84, soft) * smoothstep(.0, .05, r.y) * (1. - oldDisc);
    if (night >= 1.) return nightAt(r, cloud);   // the day under a full night is not seen
    float bright = smoothstep(.12, .78, dot(mix(photo, wide, .35), vec3(.3, .5, .2)));
    vec3 c = clearSky(r);
    vec3 lit = mix(mix(cloudShade, cloudMid, smoothstep(.0, .55, bright)), cloudLight, smoothstep(.45, 1., bright));
    lit = mix(lit, glow, .55 * pow(toward, 4.) * sunUp * exp(-h * 2.));       // toward the sun their edges burn
    c = mix(c, mix(lit, c, .42 * exp(-h * 9.)), cloud * .86);
    c += (vec3(1., .93, .8) * smoothstep(.99992, .99997, toward) * 1.4 + glow * .4 * pow(toward, 900.)) * step(.001, sunUp) * smoothstep(-.012, .004, r.y) * (1. - .8 * cloud);
    if (night > 0.) c = mix(c, nightAt(r, cloud), night);
    return c;
  }`,sM={Porcelain:[`#e6e9ee`,.26,.08],Apricot:[`#e0512b`,.3,.1],Cinder:[`#9c2118`,.34,.1],Espresso:[`#2f3338`,.45,.2],Tint:[`#0c1218`,.05,.7],Machined:[`#bcc1c8`,.3,.9],Turbine:[`#3b3e44`,.34,.85],Tyre:[`#121212`,.92,0],Lagoon:[`#0f7f8c`,.3,.12],LampRed:[`#ff2a1a`,.3,0,1.6],LampGreen:[`#19ff6a`,.3,0,1.6],LampWhite:[`#fff1d0`,.3,0,1.2]},cM=[`Pin`,`Seam`,`Hatch`],lM=[`Tint`,`Rim`],uM=new l(`#2a3640`),dM=`gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .005;`,fM=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`,pM=[[0,0,3,0,34,.36,.38],[.12,-1,7,0,38,.14,.14],[.24,-4,4,0,42,.08,.06],[.35,-3,-2,0,46,.05,.08],[.49,0,0,1,55,.03,.12],[.6,2,0,1,44,.12,.14],[.71,3,0,1,42,.12,.14],[.8,4,0,1,43,.12,.15],[.89,0,0,1,40,.06,.12],[.94,0,0,1,32,.12,.1],[1,0,0,1,46,0,.25]],mM=.62,hM=[.95,.84,.77,.7,.6,.45,.35,.25,.18];async function gM(e,t,n,r,i,{free:o=!1,tell:c=()=>{}}={}){let u=new URLSearchParams(location.search),d=/^(localhost|127\.|192\.168\.)/.test(location.hostname),f=d&&u.has(`still`),p=d&&location.hash===`#debug`,m=document.documentElement.hasAttribute(`data-cloud`),h=p?u.get(`sky`):null,g=matchMedia(`(prefers-reduced-motion: reduce)`),v=eg(m,h,r),y={...rM.a},b=(navigator.hardwareConcurrency||4)>=8&&(navigator.deviceMemory||8)>=8&&!_t?2:1,C=p&&u.has(`tier`);C&&(b=+u.get(`tier`));let w=[],T=e=>(w.push(e),e),E=e.dataset.airport===`sfg`?`sfg`:`sxm`,O=iM[E],k=E===`sfg`,A=new Ja({canvas:t,context:n});t.parentElement?.clientWidth&&A.setSize(t.parentElement.clientWidth,t.parentElement.clientHeight,!1),A.outputColorSpace=pt,A.debug.checkShaderErrors=p,A.toneMapping=7;let j=async e=>{for(let t of e){if(r.aborted)return;A.initTexture(t),await new Promise(e=>setTimeout(e))}},M=new go,ee=0,P=null,te=null,re=null,ie=e=>{let{runway:t}=e.airports[E],{a:n}=t,i=vn(e.airports[E],bn(t),()=>0),a=matchMedia(`(pointer: coarse)`).matches||!b,o=LD(r),s=RD(T,A,e.texture,r,o,a?4:8),c=RD(T,A,e.texture,r,o,4,`close`);return{sharp:s,close:c,sharpen:()=>Promise.all([s.fill({x:(n[0]+i.x)/2,z:(n[1]+i.z)/2},1250),c.fill({x:i.x*.7+n[0]*.3,z:i.z*.7+n[1]*.3})])}},[F,I,ae,oe,se,L,R,z,le,B,V,de]=await(e=>Promise.all(e.map(t=>t.then(t=>(c(.1+.32*++ee/e.length),t)))))([nt(k?`turbo.glb`:`plane.glb`,r).then(e=>M.parseAsync(e,``)),yn(E,r,{map:e=>{re=e,te=ie(e)},chart:e=>{P=QA(T,{island:re,satellite:e},E)},picture:e=>{j([e])}}),uk(E,r),Xk(E,r),X(k?`shadow-turbo.webp`:`shadow.webp`,k?new URL(new URL(`shadow-turbo-C5A8vyy9.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`shadow-B8mQjT70.webp`,import.meta.url).href,``+import.meta.url).href,r,!0),...[`sky`,`env`,`water`,`sand`,`cumulus`].map(e=>X(e+`.webp`,new URL(Object.assign({"./tex/bark-n.webp":$a,"./tex/bark.webp":eo,"./tex/canopy.webp":to,"./tex/cumulus.webp":no,"./tex/detail.webp":ro,"./tex/env.webp":io,"./tex/facade-m.webp":ao,"./tex/facade-n.webp":oo,"./tex/facade.webp":so,"./tex/sand.webp":co,"./tex/sky.webp":lo,"./tex/veg.webp":uo,"./tex/water.webp":fo,"./tex/waves.webp":po})[`./tex/${e}.webp`],import.meta.url).href,r,e!==`env`).then(t=>(e===`sky`&&(t.colorSpace=pt,t.wrapS=s,t.minFilter=Nt),(e===`water`||e===`sand`)&&(t.wrapS=t.wrapT=s,t.anisotropy=4),(e===`sky`||e===`water`||e===`sand`)&&j([t]),t))),X(`waves.webp`,new URL(new URL(`waves-BmuSg3mA.webp`,import.meta.url).href,``+import.meta.url).href,r).then(e=>{let t=un(e.image);return e.dispose(),j([t]),t}),...k?[]:[nt(`turbo.glb`,r).then(e=>M.parseAsync(e,``))]]);if(r.aborted){A.dispose();return}for(let e of[L,R,z,le,B,V])T(e);let H=new Ce,fe=_n(p&&u.get(`time`)),U=Cn(),pe=new Z,me=new Z;U.set(nn(fe.now(),pe).height);let he=document.createElement(`canvas`);he.width=512,he.height=256;let ge=Math.round(_.euclideanModulo(aM(0),1)*512);for(let e of[-ge,512-ge])he.getContext(`2d`).drawImage(R.image,e,0);let _e=T(new Mt(he));_e.mapping=303,_e.colorSpace=pt,H.environment=_e;let ye=new Z(Math.cos(.24)*Math.cos(O),Math.sin(.24),Math.cos(.24)*Math.sin(O)),G=new Z(Math.cos(.54)*Math.cos(O),Math.sin(.54),Math.cos(.54)*Math.sin(O)),K=new be(40,1,1,6e4),q=1,J=1,Ee={sunPx:{value:new Z(0,0,1)},sunHaze:{value:new l}},De={sunDir:{value:pe},skyMap:{value:L},yaw:{value:0},night:{value:0},sunUp:{value:1},cover:{value:0},flash:{value:0},moonDir:{value:ye},galaxy:{value:sj},zenith:{value:U.zenith},horizon:{value:U.horizon},glow:{value:U.glow},cloudLight:{value:U.light},cloudMid:{value:U.mid},cloudShade:{value:U.shade},unveil:{value:U.unveil}},Oe=new tt(T(new ct(3e4,32,16)),T(new xe({side:1,depthWrite:!1,fog:!1,uniforms:De,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = (projectionMatrix * modelViewMatrix * vec4(position,1.)).xyww; }`,fragmentShader:`${oM} varying vec3 vDir;
      void main(){
        gl_FragColor = vec4(skyAt(normalize(vDir)) + flash * vec3(.07, .08, .1), 1.);
        #include <colorspace_fragment>
        ${dM}
      }`})));Oe.name=`sky`,Oe.renderOrder=3,H.add(Oe);let ke=fA(T,oM,dM,De);H.add(ke),H.fog=new S(`#a4c7de`,400,4e3);let Ae=(()=>{let e=Float32Array.from({length:256},(e,t)=>Math.abs(Math.sin(t*12.9898+4.1)*43758.5453%1)),t=new Uint8Array(65536),n=(t,n)=>e[n%16*16+t%16];for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=r*16/256,a=e*16/256,o=i|0,s=a|0,c=i-o,l=a-s;c*=c*(3-2*c),l*=l*(3-2*l);let u=n(o,s)+(n(o+1,s)-n(o,s))*c,d=n(o,s+1)+(n(o+1,s+1)-n(o,s+1))*c;t[e*256+r]=255*(u+(d-u)*l)}let r=T(new ne(t,256,256,ue));return r.wrapS=r.wrapT=s,r.minFilter=Nt,r.magFilter=Tt,r.generateMipmaps=!0,r.needsUpdate=!0,r})(),Me=e=>[e.x0,e.z0,e.x1-e.x0,e.z1-e.z0],Ne=[],Pe=()=>Ne[b]??=T(dn(b)),Fe={value:[new je,new je]},Ie={value:0},Le=new tt(Pe(),T(new xe({uniforms:{...De,sandy:{value:new l},shallow:{value:new l},deep:{value:new l},teal:{value:new l},air:{value:new l},time:{value:0},glintCol:{value:new l},foamLight:{value:1},wetLight:{value:new l},noiseMap:{value:Ae},waterMap:{value:z},waveMap:{value:V},farMap:{value:I.far.texture},nearMap:{value:I.near.texture},bedMap:{value:I.seabed},rings:Fe,farRect:{value:Me(I.far.rect)},nearRect:{value:Me(I.near.rect)},fogN:{value:600},fogF:{value:9e3},clock:Ie,...Ee},vertexShader:`${Gt}
      varying vec3 vPos;
      uniform sampler2D farMap;
      uniform vec4 farRect;
      uniform float time;
      void main() {
        vPos = (modelMatrix * vec4(position,1.)).xyz;
        vec2 coast = texture2D(farMap, (vPos.xz - farRect.xy) / farRect.zw).rg;
        float strength = (1. - .92 * coast.g) * smoothstep(.025,.27,coast.r);
        float meshFade = 1. - smoothstep(110.,280.,length(position.xy));
        vPos.y += waveHeight(vPos.xz, time * 1.6) * meshFade * strength;
        gl_Position = projectionMatrix * viewMatrix * vec4(vPos,1.);
        gl_Position.z = gl_Position.w * .999998;  // behind every solid thing, just before the sky
      }`,fragmentShader:`${oM} ${Gt} uniform vec3 sandy, shallow, deep, teal, air, glintCol, wetLight; uniform float time, foamLight; varying vec3 vPos;
      ${fM}
      ${Tn.replace(`cloudShade(`,`cloudShadow(`)}   // the sky above has a colour called cloudShade
      uniform sampler2D noiseMap, waterMap, waveMap, farMap, nearMap, bedMap; uniform vec4 farRect, nearRect, rings[2]; uniform float fogN, fogF, clock;
      float noise(vec2 p){ return texture2D(noiseMap, p / 16.).r; }
      // What the waves mirror: a soft sky. The sharp photograph drew the outline of its clouds in every ripple, like rings of oil.
      vec3 softSky(vec3 r){
        float cloud = .5 * smoothstep(0., .25, r.y);   // their average: drawn one by one they left patches with hard edges
        vec3 c = night >= 1. ? vec3(0.) : clearSky(r);
        c = mix(c, mix(cloudMid, cloudLight, .4), .36 * cloud);
        if (night > 0.) c = mix(c, nightAt(r, 0.), night);
        return min((c + flash * vec3(.07, .08, .1)) * unveil, 1.4);
      }
      void main(){
        vec2 uv = vPos.xz;
        vec3 toCam = cameraPosition - vPos;
        float dist = length(toCam);
        vec3 v = toCam / dist;
        vec2 uvN = (uv - nearRect.xy) / nearRect.zw, e = min(uvN, 1. - uvN) * nearRect.zw;
        float fine = smoothstep(0., 80., min(e.x, e.y));
        vec2 shore = texture2D(farMap, (uv - farRect.xy) / farRect.zw).rg;
        float vf = shore.r, vn = fine > 0. ? texture2D(nearMap, uvN).r : 0., openSea = 1. - shore.g;
        float off = 600. * mix(vf * vf, vn * vn, fine);  // metres offshore
        if (vf < .001 && abs(shore.g - .5) < .02 && vn * fine < .001) {
          // Under the island. Far off, the simplified shore dips below the sea here and there: what shows through is wet shore.
          gl_FragColor = vec4(mix(vec3(.17, .165, .12), mix(air, sunHaze, hazeK()), .88 * smoothstep(fogN + 300., fogF, dist)), 1.);
          #include <colorspace_fragment>
          return;
        }
        // Long wind streaks bend the shorter waves. Rotate the sampled slopes back to world axes.
        mat2 crossWind = mat2(.6,-.8,.8,.6);
        float wind = exposure(uv);
        // Two turned layers of different size, thinner toward the horizon: one alone lay in straight rows from the air.
        vec2 c2 = texture2D(waterMap, uv / 263. + vec2(.021, -.008) * time).xy * 2. - 1.;
        c2 = .72 * (c2 + (texture2D(waterMap, crossWind * uv / 157. + vec2(.006, -.028) * time).xy * 2. - 1.) * crossWind);
        float near = 1. / (1. + dist / 500.);
        // lane: metres down the wind and across it. Gusts lie in long streaks across the water: round patches would show as blots from the air.
        mat2 down = mat2(-.91,-.41, .41,-.91);
        vec2 lane = down * uv;
        // Broad and slow, it bends the rows of the pattern below: straight ones showed as a quilt from the air.
        float breeze = noise(lane * vec2(.0021,.0047) + vec2(time * .012, 0.));
        // The wind sea in three sizes, each running down the wind at the speed of its waves: 20 metres down to a hand's breadth.
        vec3 a = texture2D(waveMap, (lane + 2.*c2 + vec2(70., 110.) * breeze) / 71. - vec2(.062, 0.) * time).xyz * 2. - 1., b = vec3(0.), tiny_ = vec3(0.);
        const mat2 left = mat2(.88,.47,-.47,.88), right = mat2(.93,-.36,.36,.93), turned = mat2(.57,.82,-.82,.57);
        float bEnd = mix(700., 480., openSea);
        if (dist < bEnd) b = (texture2D(waveMap, left * lane / 19. - vec2(.115, .01) * time).xyz * 2. - 1.) * (1. - smoothstep(mix(350., 140., openSea), bEnd, dist));
        if (dist < 90.) tiny_ = (texture2D(waveMap, right * lane / 4.7 - vec2(.21, -.02) * time).xyz * 2. - 1.) * (1. - smoothstep(30., 90., dist));
        if (dist < 45.) tiny_ += (texture2D(waveMap, left * right * lane.yx / 1.45 + vec2(.05, -.31) * time).xyz * 2. - 1.) * .8 * (1. - smoothstep(12., 45., dist));
        // Farther out one pattern lay in rows. A second one, turned and of another size, crosses it; the breeze leaves calm lanes, and with distance single waves melt into an even sea.
        float wide = smoothstep(60., 360., dist) * openSea;
        if (wide > 0.) {
          vec3 cross_ = texture2D(waveMap, (turned * lane - 3. * c2 + vec2(-90., 60.) * breeze) / 113. - vec2(.03, .03) * time).xyz * 2. - 1.;
          a = mix(a, .62 * a + .62 * vec3(cross_.xy * turned, cross_.z), wide) * mix(1., (.55 + .7 * breeze) * (1. - .6 * smoothstep(300., 1500., dist)), wide);
        }
        float gust = smoothstep(.34,.76, .62 * breeze + .38 * noise(lane * vec2(.0083,.017) + .02 * c2 - vec2(time * .02, 3.)));
        // Crests are sharper than troughs, and carry the smaller waves.
        vec2 chopSlope = a.xy * (1. + .5 * a.z) * mix(.26, .42, smoothstep(60., 260., dist)) * (.45 + .55 * near) * (1. + 1.2 * smoothstep(500., 1400., dist)) + (b.xy * left) * (1. + .5 * a.z) * (.17 + .1 * gust) + (tiny_.xy * right) * (.1 + .1 * gust);
        vec2 slope = ((chopSlope * down) * (.5 + .5 * wind) + c2 * .09 * (1. - .8 * smoothstep(900., 3200., dist)) * (1. - .55 * wide)) * (.35 + .65 * smoothstep(0., 40., off));
        // The derivative of the displaced waves drives reflections even beyond the grid's last fine ring.
        vec4 phase = phases(uv, time * 1.6), resolved = 1. - smoothstep(vec4(.55), vec4(3.), fwidth(phase)), peaks = vec4(0.), swell = vec4(0.);
        if (resolved.x + resolved.y + resolved.z + resolved.w > 0.) {
          peaks = sin(phase) * resolved;
          swell = amplitude * wind * cos(phase) * resolved * (1. + .32 * peaks);
        }
        float crest = dot(peaks, vec4(.42,.21,.25,.12));
        // Fade individual wave faces once only the wind patches can be resolved.
        slope += vec2(dot(kx,swell),dot(kz,swell)) * smoothstep(0.,22.,off) * (1.-.94*smoothstep(110.,mix(520., 360., openSea),dist));
        slope *= .28 + .72 * openSea;
        float stir = 0.;
        for (int i = 0; i < 2; i++) if (rings[i].w > .001) {
          vec2 from = uv - rings[i].xy; float r = length(from), age = rings[i].z, front = age < 0. ? 46. : 9. + 12. * age;
          float wave = (1. - smoothstep(front * .75, front, r)) * smoothstep(0., 3., r) * rings[i].w / (1. + r * .035) * (age < 0. ? 1. : exp(-age * .28));
          slope += from / max(r, .01) * sin(r * (age < 0. ? 1.9 : 1.15) - time * 9.) * .34 * wave;
          stir += wave * (age < 0. ? .2 * smoothstep(.42, .8, .5 * noise(uv * 1.7 + time) + .5 * noise(mat2(.8, .6, -.6, .8) * uv * .63 - time * .7)) : (smoothstep(.36, .74, .5 * noise(uv * .7 - time * .2) + .5 * noise(uv * 2.1 + time * .3)) * exp(-age * .16) * 1.5 + .9 * exp(-abs(r - front * .8) * .5) * exp(-age * .5)));
        }
        vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
        vec3 r = reflect(-v, n);
        r.y = .5 * (r.y + sqrt(r.y * r.y + .01)) + .02;
        // Waves too small to see still tilt the mirror: the farther off, the more of them, and the less it shines at a flat angle.
        float rough = mix(.08, .13, smoothstep(5., 500., dist)), facing = dot(n, v); facing = .5 * (facing + sqrt(facing * facing + .012));
        float fresnel = .02 + .98 * pow(max(1. - facing, 0.), 5. * exp(-2.69 * rough)) / (1. + 22.7 * pow(rough, 1.5));
        vec2 bed = uv + 2.6 * slope;
        // Reefs and the uneven edge of the shallows end 460 metres out: open water, most of the picture, does not pay for them.
        float reef = .5, d = off * 1.115;
        if (off < 460.) {
          float shoal = 1. - smoothstep(330., 460., off);
          reef = mix(.5, noise(bed * .006 + .2*c2), shoal);
          d = off * (.68 + .87 * reef) + 16. * (noise(uv * .016) - .5) * shoal;
        }
        vec3 body = mix(sandy, shallow, smoothstep(1., 18., d));
        body = mix(body, teal, smoothstep(18., 92., d));
        body = mix(body, deep, smoothstep(80., 325., d));
        vec3 lagoon = mix(vec3(.095,.36,.28), vec3(.013,.105,.115), smoothstep(0.,150.,d));
        body = mix(lagoon, body, openSea) * (.82 + .34 * mix(reef, .5, smoothstep(180., 460., off)) + .17 * slope.x);  // a reef shows in the shallows only
        // The photographed bottom: reefs, sand and seagrass where they really are, fading into open water.
        vec2 bedUv = (bed - farRect.xy) / farRect.zw, rim = min(bedUv, 1. - bedUv);
        vec3 floorCol = texture2D(bedMap, bedUv).rgb;
        body = mix(body, floorCol * (.7 + .2 * reef + .4 * noise(bed * .064)), .8 * smoothstep(0., .04, min(rim.x, rim.y)) * (1. - smoothstep(.5, .72, floorCol.r)));  // white is a cloud on the satellite picture
        // Ponds and the lagoon's edge: brown-green water over mud, too murky to see the bottom.
        body = mix(mix(vec3(.085,.08,.035), vec3(.04,.07,.045), smoothstep(0.,26.,d)), body, max(openSea, smoothstep(10.,70.,d)));
        // The sea feels the bottom: long swells bend round the headlands, close up and stand taller as they come in to the beach.
        if (off < 330. && openSea > .5) {
          float run = sqrt(off + 6.) * 5.2 + time * 1.15 + 2.4 * c2.x + 3. * noise(uv * .011);
          float sets = (.35 + .65 * smoothstep(.35, .65, noise(uv * .0042 + vec2(time * .012, 0.)))) * smoothstep(4., 30., off) * (1. - smoothstep(170., 330., off)) * (.4 + .6 * wind);
          float back = pow(.5 + .5 * sin(run), 3.);  // round troughs, narrow crests
          body *= 1. + sets * (.34 * back - .13);
          slope += sets * .05 * cos(run) * normalize(slope + .001);
        }
        // The grid is far too coarse out here to reckon the clouds' shadows at its corners, as the land does.
        float cloud = cloudShadow(uv, clock);
        body *= wetLight * (.96 + .15*swell.x + .29*slope.y) * (.4 + .6 * cloud);  // no colour of its own: it gives back the light of the hour
        vec3 c = mix(body, softSky(r) * vec3(.82, .94, 1.), fresnel);
        if (sunUp > 0.) {   // without a sun there is no glitter
        float shine = max(dot(r, sunDir), 0.);
        float glint = .3 * pow(shine, 90.) + 1.7 * pow(shine, 700.);
        glint += .3 * smoothstep(.42,.75,length(slope)) * max(0.,dot(normalize(sunDir.xz),-v.xz));
        // From high up single sparkles are smaller than a pixel: they melt into one broad, softly broken path of light.
        float high = smoothstep(300., 1300., dist);
        if (high > 0.) glint = mix(glint, (.16 * pow(max(dot(reflect(-v, normalize(vec3(-.35 * slope.x, 1., -.35 * slope.y))), sunDir), 0.), 22.) + .3 * pow(shine, 60.)) * (.55 + .9 * noise(uv * .045 + time * .1)), high);
        glint *= cloud * cloud;
        c += glintCol * glint / (1. + 1.5 * glint);   // sparkles run together into light, not into a white sheet
        }
        // Three waves on their way in: each breaks in a thin lip, slows down, and leaves a net of lace behind it that dissolves.
        float foam = 0.;
        vec2 netAt = uv + .8 * a.xy;
        if (off < 48.) {
          // Bubbles of two sizes; seen from too far to tell them apart they melt into an even veil.
          float veil = smoothstep(.25, 1.1, fwidth(netAt.x) + fwidth(netAt.y)), torn = noise(uv * .37 + time * .09);
          float net = 1. - 4.6 * abs(noise(netAt * 1.3 + time * .13) - noise(netAt.yx * 1.65 - time * .11)), froth = 1. - 4.2 * abs(noise(netAt * 3.7 - time * .1) - noise(netAt.yx * 4.3 + time * .12));
          net = mix(max(net * (.55 + .6 * torn), .8 * froth), .42, veil); float soft = .3 + .5 * veil;
          float o = off + 5. * (noise(uv * .055) - .5) + 1.6 * (torn - .5), cover = .5 * (1. - smoothstep(.2, 2., o + 1.2 * sin(time * .7 + 9. * noise(uv * .02))));
          // Shores that face the trade wind take the sea head on, behind a headland it comes in lower. Along any beach the breakers stand in stretches.
          vec2 here = (uv - farRect.xy) / farRect.zw, px = 50. / farRect.zw;
          vec2 seaward = vec2(texture2D(farMap, here + vec2(px.x, 0.)).r - texture2D(farMap, here - vec2(px.x, 0.)).r, texture2D(farMap, here + vec2(0., px.y)).r - texture2D(farMap, here - vec2(0., px.y)).r);
          float open = smoothstep(-.9, .7, dot(seaward, vec2(.91, -.41)) / max(length(seaward), .001)), surf = mix(.8, 1., open) * mix(.3 + .3 * open, 1., smoothstep(.34, .58, .65 * noise(uv * .021 + time * .011) + .35 * noise(uv * .06)));
          for (int i = 0; i < 3; i++) {
            float t = fract(time * .075 + float(i) * .3333 + .55 * noise(uv * .013 + float(i) * 5.3)), at = 34. * (1. - t) * (1. - t), behind = o - at, thick = smoothstep(.05, .35, t) * (1. - smoothstep(.78, 1., t)) * smoothstep(.24, .5, torn + .35 * t) * surf;
            cover = max(cover, thick * max(.95 * smoothstep(-.5, .1, behind) * (1. - smoothstep(.3, 1.5 + 2. * t, behind)), .4 * smoothstep(0., .8, behind) * (1. - smoothstep(1., 4. + 6. * t, behind))));
          }
          foam = .85 * smoothstep(1. - cover - soft, 1. - cover + soft, net) * smoothstep(0., .12, cover) * mix(.7, 1., fine) * (.55 + .45 * wind);
        }
        // Sunlight gathered by the ripples dances on a shallow bottom.
        if (off < 80. && dist < 170.) {
          float web = 1. - 5. * abs(noise(bed * .62 + time * .5) - noise(bed.yx * .73 - time * .43));
          c += vec3(.55,.62,.5) * pow(max(web, 0.), 2.) * noise(bed * .13 + 7.) * smoothstep(1.,7.,off) * (1. - smoothstep(20.,80.,off)) * (1. - smoothstep(25.,170.,dist)) * .11 * openSea * wetLight.r;  // ponds and marinas are murky
        }
        // Whitecaps: short torn streaks lying across the wind, in patches where a gust passes. Noise places them, so no
        // pattern shows from the air; where they grow smaller than a pixel they fade into a paler sea.
        vec2 wq = lane + 2.5 * c2;
        float tiny = smoothstep(.6, 3.5, fwidth(wq.x) * 1.5), caps = gust * smoothstep(70.,280.,off) * .7;  // open water only: the bays lie sheltered
        if (caps * (1. - tiny) > .001) {
        float cap = .62 * noise(wq * vec2(.62,.21) - vec2(time * .42,0.)) + .38 * noise(wq * vec2(1.5,.55) - vec2(time * .7,0.));  // a few metres long, as at sea
        // Each cap is thick at its heart and dissolves into lace at the rim: the finer noise eats away what is thin.
        float thick = smoothstep(.66,1.02,cap + .3 * crest * near) * smoothstep(.55, 1., wind);  // they break on the crests, and hardly in the lee
        float lace = .6 * noise(uv * 2.3 - time * .1) + .4 * noise(uv.yx * 5.3);
        foam += mix(smoothstep(1. - thick, 1.9 - thick, lace) * (.3 + .7 * thick), .016, tiny) * caps;
        } else foam += .016 * caps;
        foam = foam * openSea + stir;
        c = mix(c, vec3(.82, .87, .86) * foamLight, clamp(foam, 0., 1.));
        c = mix(c, mix(air, sunHaze, hazeK()), .88 * smoothstep(fogN + 300., fogF, dist));
        if (dist > fogF * .7) c = mix(c, min(skyAt(normalize(vec3(-v.x, .004, -v.z))) * unveil, 1.), smoothstep(fogF * .7, fogF * 1.5, dist));
        gl_FragColor = vec4(c, dist < 90. && unveil.b < 1.002 ? .8 : 1.);   // by day only: the evening's veil weighs by this number too. Close by the ripples run: older pictures would comb them into streaks (film.js)
        #include <colorspace_fragment>
        ${dM}
      }`})));Le.rotation.x=-Math.PI/2,Le.name=`sea`,Le.renderOrder=2,Le.frustumCulled=!1,H.add(Le),T(I.far.texture),T(I.near.texture),T(I.seabed);let Re=I.airport,ze=bn(Re.runway),Be=hn(I.field,Object.values(I.island.airports).map(e=>bn(e.runway)),rn(I.far,I.near)),Ve=pn(I.field,Be,Re.ground),He=7,Ue=()=>(He=He*16807%0x7fffffff)/0x7fffffff,We=[],Ge=new Y;{let e=Object.assign(document.createElement(`canvas`),{width:104,height:416}).getContext(`2d`,{willReadFrequently:!0});e.drawImage(B.image,0,0,104,416);let t=e.getImageData(0,0,104,416).data;for(let e=0;e<8;e++){let n=1,r=0,i=1,a=0,o=2,s=0,c=1,l=-1;for(let u=0;u<52;u++)for(let d=0;d<104;d++)if(t[((e*52+u)*104+d)*4+2]>18){let e=(d+.5)/104,t=(u+.5)/52;n=Math.min(n,e),r=Math.max(r,e),i=Math.min(i,t),a=Math.max(a,t),o=Math.min(o,e+t),s=Math.max(s,e+t),c=Math.min(c,e-t),l=Math.max(l,e-t)}let u=.04,d=.06,f=.1;n=Math.max(0,n-u),r=Math.min(1,r+u),i=Math.max(0,i-d),a=Math.min(1,a+d),o-=f,s+=f,c-=f,l+=f;for(let[e,t]of[[r,r-l],[r,s-r],[s-a,a],[a+c,a],[n,n-c],[n,o-n],[o-i,i],[l+i,i]])We.push(new wt(_.clamp(e,0,1),_.clamp(t,0,1)))}Ge.setAttribute(`position`,new W([0,1,2,3,4,5,6,7].flatMap(e=>[e,0,0]),3)),Ge.setIndex([1,2,3,4,5,6].flatMap(e=>[0,e,e+1]))}let Ke=T(new xe({transparent:!0,depthWrite:!1,uniforms:{drift:{value:0},seconds:{value:0},sunDir:{value:pe},noiseMap:{value:Ae},map:{value:B},light:{value:U.light},mid:{value:U.mid},shade:{value:U.shade},haze:{value:U.fog},fade:{value:1},hulls:{value:We},cover:De.cover,sunPx:Ee.sunPx,sunHaze:{value:U.sunHaze}},vertexShader:`attribute float row, close; uniform float drift, fade, cover; uniform vec3 sunDir; uniform vec2 hulls[64]; varying vec2 vUv; varying float vDist, vRim, vLight, vSeed, vFade;
      void main(){
        vSeed = fract(dot(instanceMatrix[3].xz,vec2(.031,.067)));
        vec3 sun = mat3(viewMatrix) * sunDir;
        // row: which of the eight painted clouds; a half on top mirrors it, and its lit side with it.
        float mirror = step(.25, fract(row));
        // The card is cut to the painted cloud: its corner number (position.x) looks up one of eight corners, taken the other way round for a mirrored one.
        vec2 corner = hulls[int(floor(row) * 8. + mix(position.x, 7. - position.x, mirror) + .5)];
        vUv = vec2(corner.x, (corner.y + floor(row)) / 8.);
        corner.x = mix(corner.x, 1. - corner.x, mirror);
        vRim = max(0., -sun.z);
        vLight = sun.x * mix(.5, -.5, mirror) + .5;
        // The trade wind carries them west for ever: one that leaves the sky behind comes up again on the other side, both out of sight.
        vec3 place = instanceMatrix[3].xyz;
        if (close < .5) place.x = cameraPosition.x + mod(place.x - drift * (.8 + .4 * vSeed) - cameraPosition.x + 11500., 23000.) - 11500.;
        float rim = close < .5 ? 1. - smoothstep(9000., 11300., abs(place.x - cameraPosition.x)) : 1.;
        vec4 centre = viewMatrix * vec4(place, 1.);
        centre.xy += (corner - .5) * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        vDist = -centre.z;
        float nigh = smoothstep(mix(130.,45.,close),mix(620.,190.,close),vDist);
        // Far off, small cards are crumbs in front of the photographed sky: they go.
        vFade = nigh * nigh * mix(smoothstep(.07, .15, length(instanceMatrix[0].xyz) / max(vDist, 1.)), 1., close) * (1.-smoothstep(8200.,11200.,vDist)) * rim * (1. - .6 * cover * (1. - close)) * mix(1., fade, 1. - smoothstep(2600., 4200., vDist)) * .89;
        gl_Position = vFade < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * centre;  // too near, too far or faded out: no pixels at all
      }`,fragmentShader:`uniform sampler2D map, noiseMap; uniform vec3 light, mid, shade, haze; uniform float seconds; varying vec2 vUv; varying float vDist, vRim, vLight, vSeed, vFade;
      ${fM}
      void main(){
        // Two octaves of noise bend the lookup and eat the edges, so the painted shapes read as vapour.
        vec2 p = vUv * vec2(1.,8.) + vec2(vSeed, vSeed*2.3);
        vec2 wind = vec2(.0035,-.0021)*seconds;
        float broad = texture2D(noiseMap,p*.35+wind,1.).r;
        float tuft = texture2D(noiseMap,p*1.37+wind*2.6+.11*broad,.45).r;
        float n = .65*broad + .35*tuft;
        float edge = texture2D(noiseMap,p*.55+wind.yx+.5,1.).r;
        // With distance they lose their crisp rim and their contrast, as the clouds of the photograph behind them have.
        float away = smoothstep(1800., 6500., vDist);
        vec4 t = texture2D(map,vUv + (vec2(n,edge)-.5)*vec2(.036,.007),mix(-.3, 1.6, away));
        // The painted ones all end below in one straight cut, a fifth up the card: there they melt away unevenly.
        float foot = smoothstep(.13, .48, fract(vUv.y * 8.) + .2 * (broad - .5) + .24 * (tuft - .5));
        float alpha = smoothstep(.04, 1., t.b * (.8 + .4 * n)) * foot * vFade; alpha *= mix(1., .4 + .45 * alpha, away);
        if (alpha < .01) discard;
        #ifdef MASK
        gl_FragColor = vec4(1., 1., 1., alpha); return;
        #endif
        float lit = clamp(mix(t.r,t.g,vLight) + (n-.5)*.1 + (tuft-edge)*.05 + vRim*(.84-t.b)*.54,0.,1.);
        vec3 c = mix(mix(shade, mid, smoothstep(.26, .63, lit)), light, smoothstep(.57, .88, lit));
        c = mix(c, mix(mid, light, .6), .4 * away);
        c = mix(c, mix(haze, sunHaze, hazeK()), smoothstep(1500., 10500., vDist) * .4);
        gl_FragColor = vec4(c, alpha);
        #include <colorspace_fragment>
        ${dM}
      }`})),qe=E===`sxm`?520:400,Je=T(new Ye(T(Ge),Ke,138));Je.name=`clouds`,Je.frustumCulled=!1,Je.renderOrder=905;let Xe=new ve;for(let e=0;e<138;e++){let t=e%4==0,n=t?330+Ue()*500:560+Ue()*1310;if(t){let e=(Ue()<.5?-1:1)*(730+Ue()*2300);Xe.position.fromArray(ze.world(-1450-Ue()*4800,e,qe-90+Ue()*650))}else Xe.position.set(-5500+Ue()*22300,930+Ue()*1850,-11400+Ue()*16900);Xe.scale.set(n,n*(.31+Ue()*.42),1),Xe.updateMatrix(),Je.setMatrixAt(e,Xe.matrix)}let Ze=new Z,Qe=new Z(E===`sxm`?250:200,120,330);function et(e){Ze.copy(e);let{d:t,r:n}=ze;for(let r=0;r<16;r++){let i=r*2.4,a=Math.sqrt((r+.5)/16),o=Math.cos(i)*a*.8*Qe.x,s=Math.sin(i)*a*.9*Qe.z,c=330-120*a+r%3*60;Xe.position.set(e.x+t[0]*o+n[0]*s,e.y+(.5-a)*80+26*Math.sin(r*1.7),e.z+t[1]*o+n[1]*s),Xe.rotation.set(0,0,0),Xe.scale.set(c,c*.62,1),Xe.updateMatrix(),Je.setMatrixAt(r,Xe.matrix)}Je.instanceMatrix.needsUpdate=!0}Je.geometry.setAttribute(`close`,new xt(Float32Array.from({length:138},(e,t)=>+(t<16)),1));function rt(e){let t=e.x-Ze.x,n=e.z-Ze.z,{d:r,r:i}=ze;return 1-Wr(.55,1.02,Math.hypot((t*r[0]+n*r[1])/Qe.x,(t*i[0]+n*i[1])/Qe.z,(e.y-Ze.y)/Qe.y))}Je.geometry.setAttribute(`row`,new xt(Float32Array.from({length:138},(e,t)=>t<16?t%3:[0,7,2,1,6,5,3,4][t*5%8]+(t*7%5<2?.5:0)),1));let it=Array.from({length:122},(e,t)=>{let n=Je.instanceMatrix.array,r=(t+16)*16,i=n[r+12],a=n[r+14],o=i*.031+a*.067;return{x:i,y:n[r+13],z:a,w:n[r],h:n[r+5],pace:.8+.4*(o-Math.floor(o))}});function ot(e,t){let n=0;for(let r of it){let i=Math.abs(e.y-r.y)/(r.h*.36),a=Math.abs(e.z-r.z)/(r.w*.36);if(i>1||a>1)continue;let o=_.euclideanModulo(r.x-t*r.pace-e.x+11500,23e3)-11500;n=Math.max(n,1-Wr(.45,1,Math.hypot(o/(r.w*.36),i,a)))}return n}let st=lg(T);H.add(Je,st);let lt=SA(T,Ae,dM);A.info.autoReset=!1;let ut=Qj(T,A,{clouds:Je,cloudMat:Ke}),dt=Nj(T,A);H.add(lt);let ft=new D(`#ffcf98`,2.4),mt=E===`sfg`?-1:1,gt=new Z,vt=new we(`#d6edff`,`#ffe0bd`,1.16);H.add(ft,vt);let yt=Vj(A,ft,H),bt=2*Math.floor(ze.length/40),St=new Ye(T(new $e(.07,.1,.34,8)),T(new a({color:`#ffb347`,fog:!1})),bt);St.frustumCulled=!1,St.visible=!1,H.add(St),r.addEventListener(`abort`,()=>{for(let e of w)e.dispose();St.dispose(),Je.dispose(),A.dispose()},{once:!0});let Ct=(e,{nudge:t={value:new wt},rim:n={value:new l(0)}}={})=>{Object.assign(e.uniforms,Ee,{nudge:t,rim:n}),e.vertexShader=`attribute vec3 surf; varying vec3 vSurf; uniform vec2 nudge;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vSurf = surf; gl_Position.xy += nudge * gl_Position.w;`),e.fragmentShader=fM+`
varying vec3 vSurf; uniform vec3 rim;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`float turned = 1. - saturate(dot(normal, normalize(vViewPosition)));
        vec3 hue = diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), max(diffuseColor.b, .05));   // white paint takes the blue of the sky, red paint stays red
        outgoingLight += rim * (diffuseColor.rgb * .3 + .7 * turned * turned * turned * mix(vec3(1.), hue, .7)) * (.3 + .7 * smoothstep(-.5, .7, dot(normal, viewMatrix[1].xyz)));
        #include <opaque_fragment>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vSurf.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vSurf.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * vSurf.z;`).replace(`#include <fog_fragment>`,Vn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`)).replace(`#include <dithering_fragment>`,dM)},Et={value:new l(0)},Dt=e=>{let t=T(new x({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.85}));return t.onBeforeCompile=t=>Ct(t,{nudge:e,rim:Et}),t},Ot=Dt(),kt={value:0},At={value:!1},jt={get value(){return At.value&&b>0}},Pt=new Z,Ft=new ce;function It(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=[],r=[],i=[];e.traverse(e=>{e.isMesh&&r.push(e)}),r.sort((e,t)=>cM.indexOf(e.material.name)-cM.indexOf(t.material.name));let a=0,o=0;for(let e of r){Ft.multiplyMatrices(t,e.matrixWorld);let{position:r,normal:s}=e.geometry.attributes,c=r.count,u=new Float32Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c*3),p=new Float32Array(c*3),m=sM[e.material.name],h=m?new l(m[0]):e.material.color,g=m?[m[1],m[2],m[3]||0]:[e.material.roughness,e.material.metalness,0];for(let e=0;e<c;e++)Pt.fromBufferAttribute(r,e).applyMatrix4(Ft).toArray(u,e*3),Pt.fromBufferAttribute(s,e).transformDirection(Ft).toArray(d,e*3),h.toArray(f,e*3),p.set(g,e*3);let _=new Y().setIndex(e.geometry.index);_.setAttribute(`position`,new W(u,3)),_.setAttribute(`normal`,new W(d,3)),_.setAttribute(`color`,new W(f,3)),_.setAttribute(`surf`,new W(p,3)),n.push(_),lM.includes(e.material.name)&&i.push([a,a+c,h]),a+=c,cM.includes(e.material.name)||(o+=_.index.count),e.geometry.dispose(),e.material.dispose()}let s=new tt(T(Sn(n)),Ot);s.userData={glass:i,bare:o};for(let e of n)e.dispose();return s.name=e.name,s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.scale.copy(e.scale),s}let Rt=new Se().add(...F.scene.children.slice().map(e=>It(e)));Rt.rotation.order=`YXZ`;let zt=de?new Se().add(...de.scene.children.slice().map(e=>It(e))):Rt,Bt=Rt.getObjectByName(`Gear`)||new Se,Vt=Rt.getObjectByName(`Airframe`),Ht=k?.022:.036,Wt=Lj(Rt),Kt=Rj(Rt,T,U.fill,me);Rt.updateMatrixWorld(!0);let qt=new at().setFromObject(Rt),Yt=-qt.min.y,Xt={...Ee,clock:Ie,treesEnd:{value:1e5},keyDir:{value:me},sunDir:{value:me},keyCol:{value:ft.color},lampsOn:kt,flick:{value:0},shade:{value:1},dusk:{value:1},night:{value:0},harbour:jt},Zt=vn(Re,ze,Ve),en=En(E,ze,Zt,Yt),tn=.7,sn=Array(9);for(;tn<.9&&en(tn,sn)[1]-Yt-ze.elevation>.08;)tn+=.002;let ln=[],fn=Array(9);en(.2,fn),et(new Z().fromArray(fn));let wn=P.userData.seat,On=k?new Z(wn*.82,.74,-4.1):new Z(wn,1.22,-16.7);P.position.copy(On),k&&P.scale.setScalar(.82);for(let e=0;e<=100;e++)ln.push(...en(e/100,fn).slice(3,6));let{sharp:An,close:jn,sharpen:In}=te;Object.assign(Xt,An.uniforms,jn.uniforms);let zn=0,Bn=()=>new Promise(e=>setTimeout(()=>{!f&&!r.aborted&&zn<H.children.length&&(dt.ahead(H.children.slice(zn),K,H),zn=H.children.length),e()}));await Bn();let Q=mn(T,I,Xt,Ae,ln),Hn=await pk(T,E,ae,XO(I.field,Be),Xt,kt,sk(en),I.near.inland,Zt);c(.55);let Un=zD(T,{jet:Rt,prop:zt},Hn.userData.fleet,[`Apricot`,`Cinder`,`Lagoon`].map(e=>new l(sM[e][0])));Hn.add(Un);let Wn=Dt(dt.nudge);Wn.color=Ot.color,Rt.traverse(e=>{e.material===Ot&&(e.material=Wn)});for(let e of Kt){let{index:t,attributes:{position:n}}=e.geometry,r=[];for(let e=0;e<t.count;e+=3){let i=[0,1,2].map(n=>t.getX(e+n));i.every(e=>Math.hypot(n.getX(e),n.getY(e))<.25)&&r.push(...i)}e.geometry=T(e.geometry.clone()).setIndex(r)}await Bn();let Gn=on(T,E,I,ze,Ve),Kn=await Zk(T,E,I,Ve,Xt,Ie,r,oe);if(c(.62),await Bn(),r.aborted){for(let e of w)e.dispose();return}Rt.add(P);let qn=new Z,Jn=new Z;Rt.updateMatrixWorld(!0);for(let e of Rt.children)if(e.isMesh)for(let t=0,n=e.geometry.attributes.position;t<n.count;t++)Jn.fromBufferAttribute(n,t).applyMatrix4(e.matrix).x>qn.x&&qn.copy(Jn);let Yn=tM(T,qn,k?22:40,Ae,Ie);H.add(Yn.group);let Xn=await Q;if(r.aborted){for(let e of w)e.dispose();return}H.add(Xn,Hn,...Gn,...Kn.meshes,Rt);let Zn=Hn.getObjectByName(`buildings`);Zn.castShadow=!0,yt.receive(Xn,...Hn.children.filter(e=>e.isMesh&&e.name!==`contact`),...Un.children,...Rt.children.filter(e=>e!==P));let Qn=Bt.position.y,$n=Bt.scale.y,er=-.956;await Bn();let tr=lA(T,I,Xt,Ve,E,{light:U,water:z,noise:Ae}),nr=Jt(T,Ve,Xt.dusk);H.add(tr,nr),Hn.userData.masts.push(...Dn(Ve)),!f&&!o&&tr.userData.prepare(!1);let rr=Hn.userData.roofs,ir=(e,t)=>Math.max(tr.userData.roofAt(e,t)+3,Ve(e,t)+3,Ve(e+12,t)+2,Ve(e-12,t)+2,Ve(e,t+12)+2,Ve(e,t-12)+2,(rr.get(Math.floor(e/16)+`,`+Math.floor(t/16))||0)+3);await Bn();let ar=Ut(T,I,Xt,ze,E),or=xA(T,I,Xt,Ae);H.add(ar,or);let sr=xn(T,I.berths,Xt,Ie,I.far.sway,Ae),cr=gn(T,Xt,Ae);H.add(sr,cr);let lr=T(cn()),ur=I.island.places.find(e=>e.name===(E===`sxm`?`Maho Beach`:`Grand Case`)),dr=[];for(let e=90;e<900&&dr.length<7;e+=55)for(let t=e;t<e+6.28&&dr.length<7;t+=1.3){let n=ur.x+Math.cos(t)*e,r=ur.z+Math.sin(t)*e,i=I.near.offshore(n,r);i>45&&i<300&&dr.every(e=>Math.hypot(e[0]-n,e[1]-r)>90)&&dr.push([n,r,t*2.4])}let fr=T(new Ye(lr,Ot,dr.length));fr.frustumCulled=!1,H.add(fr);let pr=WD(T,ze,I,Ie);H.add(pr);let mr=new tt(T(new N(k?24:44,k?24:44)),T(new a({color:`#10141c`,map:T(se),transparent:!0,depthWrite:!1})));mr.rotation.x=-Math.PI/2,H.add(mr),await Bn();let hr=Math.max(40,Math.min(190,Zt.wall)),gr=Fn(Zt,hr,Ve,pn(I.field,Ve,I.airport.ground)),_r=Nn(T,dM,{...Ee,glsl:fM},hr,E,document.documentElement.lang,Ct,U,{noiseMap:Ae,lampsOn:kt,floor:gr,wall:Zt}),vr=_r.userData.front;_r.position.set(Zt.x,Zt.y,Zt.z),_r.rotation.y=Math.atan2(-Zt.n[1],Zt.n[0]),vr.position.copy(_r.position),vr.rotation.copy(_r.rotation);let yr=kn(T,Zt,hr,E===`sfg`,{light:U,water:z,noise:Ae,detail:I.detail},Xt,gr);Kn.stand(yr.userData.palms),H.add(_r,vr,yr),yt.receive(vr,tr,...yr.children);let br=new Float32Array(9),xr=new Z;function Sr(e){return e.project(K),{x:(e.x+1)*q/2,y:(1-e.y)*J/2,visible:Math.abs(e.x)<1&&Math.abs(e.y)<1&&Math.abs(e.z)<1}}function Cr(e){return(e===`jet`||e===`tail`)&&!Kr?Sr((e===`jet`?xr.set(0,0,k?-7:-19):xr.set(0,k?3:7.6,k?8:18)).applyQuaternion(Rt.quaternion).add(Rt.position)):e===`board`?[1,-1].map(e=>Sr(_r.localToWorld(xr.set(0,Pn.y+e*Pn.h/2,e*Pn.w/2)))):null}let wr=0,Tr=-1,Er=0,Dr=p?(()=>{let e=A.getContext(),t=e.getExtension(`EXT_disjoint_timer_query_webgl2`),n=[];return(r,i)=>{if(!t)return i();let a=e.createQuery();for(e.beginQuery(t.TIME_ELAPSED_EXT,a),i(),e.endQuery(t.TIME_ELAPSED_EXT),n.push([r+`|`+jr.off,a]);n.length&&e.getQueryParameter(n[0][1],e.QUERY_RESULT_AVAILABLE);){let[r,i]=n.shift(),a=(jr.gpu||={})[r]||=[];e.getParameter(t.GPU_DISJOINT_EXT)||(a.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e6),a.length>600&&a.shift()),e.deleteQuery(i)}}})():(e,t)=>t();if(p){let e=A.shadowMap.render.bind(A.shadowMap);A.shadowMap.render=(...t)=>ft.shadow.needsUpdate?Dr(`shadow`,()=>e(...t)):e(...t)}let Or=new Float32Array(pM[0].length-1),kr=Qt(pM.map(e=>e[0]),pM.map(e=>e.slice(1)));function Ar(e){let t=0;for(;t<pM.length-2&&e>pM[t+1][0];)t++;return wr=t,kr(e,Or)}let jr={sunDir:pe.toArray(),p:0,glow:1,off:``},Mr=0,Nr=0,Pr=0,Fr=0,Ir=null,$=0,Lr=0,Rr=0,zr=0,Br=new Z,Vr=new Z;new l;let Hr=new wt(1,1),Ur=_.clamp,Wr=(e,t,n)=>{let r=Ur((n-e)/(t-e),0,1);return r*r*(3-2*r)},Gr=null,Kr=!1,qr=Dj({keep:T,moon:ye,noiseMap:Ae,clock:Ie,skyUniforms:De,coast:I.far.texture,coastRect:Me(I.far.rect)});H.add(qr.group);let Jr=new l(1,1,1),Yr=null,Xr=1,Zr=-1,Qr=()=>Yr??=Oj({keep:T,shared:Xt,clock:Ie,wing:qn,jet:Rt,land:I,size:k?[8,9]:[18,16],tier:()=>b,height:Ve,lampsOn:kt,signal:r,stands:Hn.userData.fleet.filter(e=>Math.hypot(e.x-Zt.x,e.z-Zt.z)>yO.clear)}).then(e=>{r.aborted||(H.add(e.group),Yr=e)},e=>{r.aborted||console.warn(`lamps: ${e.message}`)}),$r=null,ei=``,ti=``,ni=null,ri=!1,ii=-1,ai=new l,oi=!1,si=null,ci=1;function li(){ti&&Zr===-1&&ki(ia()),Si=!1,oi=!0}v.then(e=>{r.aborted||(p&&(jr.sky=e),ei=e,Zr=-1,e&&e!==`clear`&&!g.matches&&(oi&&(si=performance.now()),ti=e))});function ui(){fe.step();let e=fe.now().getTime();if(si===null&&Math.abs(e-Zr)<1e3)return;Zr=e;let t=nn(fe.now(),pe).height;U.set(t),si!==null&&(ci=Wr(0,3e3,performance.now()-si),ci===1&&(si=null));let n=Gr?ng(ei,ni):ti;if($r=n?ag(U,n,ci):null,ri=n===`storm`,ri&&ai.copy(U.light),dt.look.set(...$t(t,$r?.rain??0),dt.look.w),Ln.rain=$r?.rain??0,De.cover.value=$r?.cover??0,U.night<.3){let e=Math.hypot(pe.x,pe.z)||1,t=Math.max(pe.y,.12),n=Math.sqrt(1-t*t)/e;me.set(pe.x*n,t,pe.z*n)}else me.copy(G);let r=Math.min(1,U.power/2.4);Xr=r*(1-.7*U.night),Xt.shade.value=Xr,Xt.dusk.value=Math.max(1,U.soft/1.16),kt.value=U.lamps,At.value=U.lamps>.02,Xt.night.value=U.night,Zn.material.color.setScalar(1-.45*U.night),nr.userData.night(U.night),Ot.color.setScalar(1-.5*U.night),Et.value.copy(U.fill).multiplyScalar(.12+.9*U.night),U.lamps>0&&Qr();let i=Math.atan2(pe.z,pe.x);De.yaw.value=aM(i),H.environmentRotation.y=-i,De.night.value=U.night,De.sunUp.value=Wr(-.03,.02,pe.y),$r&&(De.sunUp.value*=1-ci),ft.color.copy(U.key),vt.color.copy(U.fill),vt.groundColor.copy(U.ground),vt.intensity=U.soft;let a=(e,t)=>e.copy(t).multiply(U.unveil).setRGB(Math.min(e.r,1),Math.min(e.g,1),Math.min(e.b,1));a(H.fog.color,U.fog),a(Ee.sunHaze.value,U.sunHaze);let o=Le.material.uniforms;o.glintCol.value.copy(U.key).multiplyScalar(1.7*De.sunUp.value),o.wetLight.value.copy(U.fill).multiplyScalar(.42).lerp(Jr,Wr(.25,1,r)*(.42+.58*Wr(.02,.42,pe.y))),o.foamLight.value=.55+.45*Math.min(1,U.power/3),lt.material.uniforms.fold.value.copy(U.mid).multiplyScalar(.72),lt.material.uniforms.lit.value.copy(U.light),qr.set(U)}let di=new Z,fi=new Te().setFromAxisAngle(new Z(1,0,0),-Math.PI/2),pi=new Te,mi=new Z(0,1,0),hi=new Z;function gi(e,t,n,r=1,i=1){let{x:a,y:o,z:s}=Rt.position,c=0,l=a,u=s;for(let e=0;e<3;e++)l=a-(o-c)*me.x/me.y,u=s-(o-c)*me.z/me.y,c=Math.max(0,Ve(l,u));let d=o-c-Yt;mr.visible=d<t,mr.visible&&(hi.set(Math.max(0,Ve(l-9,u))-Math.max(0,Ve(l+9,u)),18,Math.max(0,Ve(l,u-9))-Math.max(0,Ve(l,u+9))).normalize(),mr.position.set(l,c+.45,u),mr.quaternion.setFromAxisAngle(mi,e).multiply(fi).premultiply(pi.setFromUnitVectors(mi,hi)),mr.scale.set(r,i,1).multiplyScalar(1+Math.max(0,d)*.001),mr.material.opacity=.56*(1-Wr(8,t,d))*n)}let _i=k?[9,2.4,-7]:[21,4.5,-27],vi=new Z,yi=new ve,bi=new Te,xi=1,Si=!1;function Ci(){jr.glide===void 0&&!Si&&(xi=Math.min(1,xi+Nr/3.4*(1+60*$)));let e=jr.glide??xi;if(e>=1)return;let t=1-e*e*e*(e*(6*e-15)+10);Rt.updateMatrixWorld();let n=Math.sign(xr.copy(K.position).applyMatrix4(yi.matrix.copy(Rt.matrixWorld).invert()).x)||1;vi.set(_i[0]*n,_i[1],_i[2]).applyMatrix4(Rt.matrixWorld),bi.copy(K.quaternion),yi.position.copy(K.position).lerp(vi,t),K.position.copy(yi.position),K.lookAt(xr.set(0,k?.6:1,k?-2:-6).applyMatrix4(Rt.matrixWorld)),K.quaternion.slerp(bi,1-Wr(0,.55,t))}let wi=-1,Ti=0,Ei=new Z,Di=new wt;function Oi(){en($,br);let[e,t,n,r,i,a]=Ar($);Rt.position.fromArray(br),Rt.rotation.set(e*Math.PI/180,ze.yaw,t*mt*Math.PI/180);let o=Ie.value,s=1+1.2*Math.max(0,Math.sin(o*.37)*Math.sin(o*.13+1))+.8*Wr(.18,.26,$)*(1-Wr(.34,.42,$)),c=f?0:(1-Wr(.7,.785,$))*s;Rt.position.y+=.19*c*(Math.sin(o*.83)+.5*Math.sin(o*2.1+1)),Rt.rotation.x+=.0035*c*Math.sin(o*1.07+2),Rt.rotation.z+=.012*c*(Math.sin(o*.71)+.4*Math.sin(o*1.9));let l=k?1:n;Wt(Wr(.14,.42,$)),Bt.visible=l>.02,Bt.scale.y=$n*l,Bt.position.y=er+(Qn-er)*l,Br.fromArray(br,3),Vr.fromArray(br,6);let u=Wr(.6,.67,$)*(1-Wr(.73,.79,$));Br.sub(Rt.position).multiply(xr.set(1+1.8*u,1,1+1.8*u)).add(Rt.position);let d=Wr(.605,.66,$)*(1-Wr(.74,.8,$)),m=Wr(.17,.2,$)*(1-Wr(.3,.36,$)),h=_.lerp(r+(58-r)*m,2*Math.atan((k?14:24)/Br.distanceTo(Rt.position))*180/Math.PI,d);Fr+=(Wr(.06,.5,Math.abs(Mr))*(1-d)*(1-Wr(.8,.88,$))-Fr)*(1-Math.exp(-Nr/.22));let g=q/J,v=$>.197&&$<.34?1-Wr(.292,.325,$):0;Kr=$>.197&&$<.297,P.visible=Kr;for(let e of Rt.children)e!==P&&e!==Bt&&(e.visible=!Kr);if(Kr&&(Bt.visible=!1),K.up.set(0,1,0),v){let e=4.5*Wr(.272,.3,$),r=.004*lt.material.uniforms.depth.value+8e-4;Rt.updateMatrixWorld(),di.copy(On),di.z-=e,di.x+=r*Math.sin(Ie.value*23),di.y+=.3*Wr(.268,.285,$)+r*Math.sin(Ie.value*31+1),Br.lerp(di.applyMatrix4(Rt.matrixWorld),v),Vr.lerp(di.copy(On).setZ(On.z-400).setY(On.y-34).applyMatrix4(Rt.matrixWorld),v),K.up.applyQuaternion(Rt.quaternion).lerp(mi,1-v).normalize(),P.userData.fade(Wr(.197,.207,$)*(1-Wr(.284,.296,$))),P.userData.light(pe,Rt.quaternion),P.userData.day(1-.9*U.lamps),P.userData.hands(Math.sin(Ie.value*.9)*.05-t*Math.PI/180*.6,0,.32),Ie.value-wi>.12&&(wi=Ie.value,P.userData.draw({kt:k?118-26*Wr(.2,.3,$):262-70*Wr(.2,.3,$),ft:jr.ft??Rt.position.y*3.281,heading:-ze.yaw,pitch:Rt.rotation.x,roll:Rt.rotation.z,x:Rt.position.x,z:Rt.position.z,power:.32,gear:n,reach:15e3,climb:k?-500:-700}))}let y=Wr(.36,.46,$)*(1-Wr(.51,.6,$)),b=1-Wr(.58,1,g),x=b*(1-Wr(.06,.16,$)),S=k?0:Wr(.95,1.25,g)*(1-Wr(0,.12,$));if(S&&Br.sub(Vr).multiplyScalar(1+S*Math.max(.08,1.96/g-1)).add(Vr),x&&Br.sub(Vr).multiplyScalar(1+.22*x).add(Vr),b&&y&&Br.sub(Vr).multiplyScalar(1+(k?.34:.24)*y*b).add(Vr),k&&b&&(Br.y+=7*b*Wr(.302,.325,$)*(1-Wr(.34,.385,$))),Br.y=Math.max(Br.y,ir(Br.x,Br.z)),p&&jr.view&&(Br.fromArray(jr.view,0),Vr.fromArray(jr.view,3)),K.fov=Math.max(h,2*Math.atan(Math.tan(h*.45*Math.PI/180)/g)*180/Math.PI),Fr>.002){let e=Br.distanceTo(Rt.position)/(k?26:46),t=1+Math.min(.5,Math.max(.14,e-1))*Fr;K.fov=Math.min(100,2*Math.atan(Math.tan(K.fov*Math.PI/360)*t)*180/Math.PI),!v&&e>1.14&&(xr.copy(Br),Br.sub(Rt.position).divideScalar(t).add(Rt.position),Br.y=Math.max(Br.y,ir(Br.x,Br.z)),Vr.add(Br).sub(xr))}if($>.9){let e=2*Math.tan(K.fov*Math.PI/360),t=Math.max(Pn.w/(.94*g*e),Pn.h/(.52*e)),n=Br.distanceTo(Vr);n<t&&Br.sub(Vr).multiplyScalar(_.lerp(1,t/n,Wr(.9,.96,$))).add(Vr)}K.position.copy(Br),K.near=v?.32:Ur(Br.distanceTo(Rt.position)*.03,.8,3),K.lookAt(Vr);let C=Math.atan2(Vr.x-Br.x,Vr.z-Br.z);if(Nr&&Ir!==null){let e=Math.atan2(Math.sin(C-Ir),Math.cos(C-Ir))/Nr;Pr+=(Ur(-e*.16,-.07,.07)*(1-v)*(1-Wr(.86,.93,$))-Pr)*(1-Math.exp(-Nr/.28))}Ir=C,K.rotateZ(Pr);let w=Yn.since();w<1.2&&(K.position.y+=.065*Math.exp(-5*w)*Math.sin(w*18),K.rotateX(.0016*Math.exp(-5*w)*Math.sin(w*20))),gi(ze.yaw,100,Xr);let T=Wr(.03,.2,$)*(1-Wr(.82,.94,$));K.rotateY(Lr*.018*T),K.rotateX(Rr*.012*T);let E=Math.min(1,g)**2,D=g>1?.092*Wr(.9,.96,$):0;Ci(),K.setViewOffset(q,J,-i*E*q/2,(a/2+D)*J,q,J)}function ki(t=0){ui();for(let e of Kt)e.rotation.z=t*.009;if(Gr||Oi(),Yn.group.visible=!Gr,Gr||Yn.update(Rt,Kr?0:Wr(.34,.4,$)*(1-Wr(.74,.79,$))*(1-.85*U.night),Nr,1-.72*U.night,$>=tn),Gr||Yn.stream(K,Kr?0:Wr(.02,.07,$)*(1-Wr(.5,.6,$)),Nr),Gr){let{x:e,y:t,z:n}=Rt.rotation;Rt.visible?gi(t,420,Xr,Math.max(.15,Math.sqrt(1-(Math.sin(n)*Math.cos(e))**2)),Math.max(.15,Math.cos(e))):mr.visible=!1}K.updateMatrixWorld(),Oe.position.copy(K.position),Le.position.set(K.position.x,0,K.position.z),xr.copy(pe.y>-.05?pe:ye).multiplyScalar(8e3).add(K.position).applyMatrix4(K.matrixWorldInverse),xr.z<0?(xr.applyMatrix4(K.projectionMatrix),Ee.sunPx.value.set((xr.x+1)*Hr.x/2,(xr.y+1)*Hr.y/2,Hr.y)):Ee.sunPx.value.set(-1e5,-1e5,Hr.y);let n=t%13e3,r=!ri||f||g.matches?0:ci*(1-Wr(0,800,Math.abs(n-2400)));ri&&U.light.copy(ai).multiplyScalar(1+.22*r),De.flash.value=r;let i=Math.floor(t/13e3);ri&&!f&&i!==ii&&Math.abs(n-2400)<800&&(ii=i,Ln.playing&&(Gr||$>.01&&$<.95)&&ht(`thunder`,1,2.8+4*Math.random())),H.fog.far=(11e3+16*K.position.y)*($r?.visibility??1),H.fog.near=500+2*K.position.y,ke.material.uniforms.clear.value=$r?.visibility??1;let a=Le.material.uniforms;a.fogN.value=H.fog.near,a.fogF.value=H.fog.far,a.air.value.copy(H.fog.color),a.sandy.value.set(y.sand),a.shallow.value.set(y.shallow),a.deep.value.set(y.deep),a.teal.value.set(y.teal),a.time.value=t/1600,Ie.value=t/1e3,tr.userData.update(K,b,!!Gr,$),ar.userData.update(K,b,!!Gr,$,Gr&&ua.flight?.land),or.userData.update(K,b>0&&(!!Gr||$>.22&&$<.81)),cr.userData.update(K),sr.visible=!Gr&&$>.12&&$<.92,sr.visible&&sr.userData.update(K),fr.visible=!!Gr||$>.3&&$<.8,fr.visible&&(dr.forEach(([e,n,r],i)=>{Xe.position.set(e,Lt(e,n,Ie.value)*.76,n),Xe.rotation.set(.05*Math.sin(t/900+i*2),r,0),Xe.scale.setScalar(1),Xe.updateMatrix(),fr.setMatrixAt(i,Xe.matrix)}),fr.instanceMatrix.needsUpdate=!0);let o=Gr?0:Wr(.24,.5,$)*(1-Wr(.74,.89,$));if(ft.intensity=jr.off.includes(`key`)?2.4:U.power+.2*o,Gr?gt.copy(Rt.visible?Rt.position:K.position):gt.copy(Rt.position).lerp(Vr,Wr(.86,.95,$)),yt.follow(gt,me,(Gr||$>.5)&&!jr.off.includes(`shadow`),Gr?0:Wr(.84,.92,$)),H.environmentIntensity=U.probe-.06*o,Je.visible=!!Gr||$<.93,Je.visible){let e=Ke.uniforms;e.drift.value=Ie.value*7,e.seconds.value=Ie.value,e.fade.value=Gr?1:1-Wr(.33,.4,$)}let s=Gr?.62*(ua.cloudy=ot(K.position,Ie.value*7)):$>.4?0:rt(K.position),c=Gr&&g.matches,l=c?0:s>.12?1:_t||Gr&&!P.visible?0:$r?.rain??0;Ti+=(l-Ti)*(1-Math.exp(-Nr/(s>.12?.7:2.2))),Ei.set(0,0,-400).applyMatrix4(Rt.matrixWorld).project(K),c&&(Ti=0),dt.rain(f||Ti<.01?0:Ti*(P.visible?1:.55),Ie.value,Ei.z<1?Di.set(_.clamp(Ei.x*.5+.5,-.5,1.5),_.clamp(Ei.y*.5+.5,-.5,1.5)):Di.set(.5,.4),K,P.visible?5:0),Gr?lt.material.uniforms.ahead.value.copy(Di):lt.material.uniforms.ahead.value.set(.5,.5),lt.visible=s>0,lt.material.uniforms.depth.value=s,lt.material.uniforms.travel.value=Gr?Ie.value*.9:$*90+t*22e-5,lt.material.uniforms.aspect.value=q/J,st.userData.update(K,Ie.value,f||g.matches?0:($r?.rain??0)*(1-Wr(350,600,K.position.y)),P.visible?6:1,_t||!b?700:cg,H.fog.color,Hr.y);let u=_r.material.uniforms;u.lit.value=Math.max(.4*Wr(.55,.62,$),Wr(.78,.9,$)),u.flip.value=1-Wr(.86,.895,$)+Wr(.9,.985,$),_r.visible=!Gr&&u.lit.value>0,_r.renderOrder=903,!Gr&&$>.3&&(f||e.classList.contains(`live`))&&yr.userData.grow($>.8),vr.visible=!Gr&&$>.5,yr.visible=!Gr&&$>.66,pr.visible=!Gr&&b>0&&$>.66&&$<.92,St.visible=At.value;let d=1+5*Wr(.84,.95,$)*(1-Wr(.95,1,$));if(St.visible&&d!==zr){zr=d,Xe.rotation.set(0,ze.yaw,0),Xe.scale.set(1,1,d);for(let e=0;e<bt/2;e++)for(let t of[-1,1])Xe.position.fromArray(ze.world((e+.5)*40,t*(ze.width/2+1.5),.6)),Xe.updateMatrix(),St.setMatrixAt(e*2+(t>0),Xe.matrix);St.instanceMatrix.needsUpdate=!0}if(St.material.color.set(`#fff0d6`).multiplyScalar(.4+1.2*U.lamps),Xn.userData.update(K,b,!!Gr),Un.visible=Hn.userData.update(K),Kn.update(K,b,{light:ft,dir:me,sun:pe,fog:H.fog.color,focus:gt,extent:yt.extent()}),p&&(jr.sun=[Ee.sunPx.value.x/Hr.x,1-Ee.sunPx.value.y/Hr.y],pe.toArray(jr.sunDir)),Vt.geometry.setDrawRange(0,!b&&2*K.position.distanceTo(Rt.position)*Math.tan(K.fov*Math.PI/360)/Hr.y>Ht*1.4?Vt.userData.bare:1/0),qr.update(K,Hr.y),Yr?.update?.(K,Hr.y,!!Gr||$<.95),A.info.reset(),A.setRenderTarget(dt.world),dt.aim(K,Rt.visible?Rt:null,qt,P.visible),Xt.flick.value=dt.turn,A.render(H,K),dt.settle(K),U.glare>0&&pe.y>-.03&&!jr.off.includes(`flare`)&&Dr(`fx`,()=>{let e=ut.draw(K,pe,ir,{tier:b,cloudsOn:Je.visible,time:t,frame:Er++,strength:U.glare,colour:U.glow,shafts:!jr.off.includes(`rays`)});p&&(jr.fx=e)}),dt.print(t,U.lamps),!Gr&&!f&&(Tr!==$||$>.89||$>.2&&$<.62)){Tr=$;let t=($-pM[wr][0])/(pM[wr+1][0]-pM[wr][0]),n={p:$,beat:wr,t,anchor:Cr};e.dispatchEvent(new CustomEvent(`hero:progress`,{detail:n})),jr.ft=n.ft}}let Ai=[],ji,Mi=``,Ni=-1,Pi=0;function Fi(e,t){if(Mi!==`${e}x${t}@${devicePixelRatio}`){Mi=`${e}x${t}@${devicePixelRatio}`,Ai=Hj(_t,devicePixelRatio,e*t);let n=ji?ji.level:_t?Ai.findIndex(e=>e.ratio>=Math.min(1.5,Ai.at(-1).ratio)):Ai.findLastIndex(e=>e.tier<=b);ji=Wj(Ai.length,Math.min(Math.max(n,0),Ai.length-1))}let n=Ai[ji.level];return b=n.tier,n.ratio}function Ii(){let e=t.parentElement;if(!e?.clientWidth||!e.clientHeight)return;let n=e.clientWidth,r=e.clientHeight,i=C?Math.min(devicePixelRatio,+u.get(`ratio`)||[.72,1,1.5][b]):Fi(n,r),a=C?Math.min(devicePixelRatio,Math.max(i,+u.get(`screen`)||1)):Ai[ji.level].screen;if(n!==q||r!==J||i!==Pi||b!==Ni||a!==A.getPixelRatio()){if(!b!=!Ni){let{color:e}=Vt.geometry.attributes;for(let[t,n,r]of Vt.userData.glass)for(let i=t;i<n;i++)(b?r:uM).toArray(e.array,i*3);e.needsUpdate=!0}q=n,J=r,Ni=b,Pi=i,a!==A.getPixelRatio()&&A.setPixelRatio(a),Le.geometry=Pe(),Je.count=b?138:90,yt.tier(b),(A.getSize(Hr).x!==q||Hr.y!==J)&&A.setSize(q,J,!1),Hr.set(Math.round(q*i),Math.round(J*i)),dt.resize(Hr.x,Hr.y,b),ut.resize(Hr.x,Hr.y,b),K.aspect=q/J,K.updateProjectionMatrix()}}let Li=13.3,Ri=!1,zi={},Bi=async()=>{let e=1e3;for(let t=0,n=0;t<24&&!r.aborted;t++){let r=await new Promise(requestAnimationFrame);t&&r-n>3&&(e=Math.min(e,r-n)),n=r}return e},Vi=null;async function Hi(e,t){if(C)return;Li=await(Vi??=Bi())>15?16.2:13.3;let n=A.getContext(),i=new Uint8Array(4),a=()=>n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,i),o=`sxmjobs.sharp.${E}${e}.${q}x${J}`,s=Ai.length-1,c=async i=>{ji.fresh(0,i,i),Ii();let o=1e3;t(),a();for(let e=0;e<3;e++){let i=performance.now();for(let e=0;e<5;e++)t(),n.flush();if(a(),o=Math.min(o,(performance.now()-i)/5),await new Promise(requestAnimationFrame),o<Li||o>Li*(e?1.3:2)||r.aborted)break}return p&&(jr.costs??=[]).push([e+i,+o.toFixed(1)]),o},l=ji.level,u=null;try{u=sessionStorage.getItem(o)}catch{}if(u!==null&&+u<=s)l=+u;else{Ri=!0,!_t&&b===1&&(l=Math.max(0,Ai.findIndex(e=>e.tier===1)));let e=l,t=await c(e),n=e=>e.ratio**2+(_t?.15*e.screen**2:0),r=_t?.1:.5,i=i=>t*(r+(1-r)*n(Ai[i])/n(Ai[e]))*1.4**(Ai[i].tier-Ai[e].tier);for(;l>0&&i(l)>Li;)l--;for(;l<s&&i(l+1)<=Li;)l++;if(l>e)for(t=await c(l),e=l;l>0&&i(l)>Li;)l--;Ri=!1;try{sessionStorage.setItem(o,l)}catch{}}zi[e]=Ai[l],ji.fresh(0,l,l),Ii()}if(Ii(),!f){c(.68),ui(),await Yr;let e=dt.compile(H,K);c(.72),Ln.on&&Mn(),Vi??=Bi();let t=new Set;H.traverse(e=>{for(let n of[e.material].flat())if(n)for(let e of[...Object.values(n),...Object.values(n.uniforms||{}).map(e=>e?.value)])e?.isTexture&&!e.isRenderTargetTexture&&t.add(e)});for(let e of t){if(r.aborted)return;A.initTexture(e),await Bn()}if(await e,c(.8),!o)for(let e of hM){if(r.aborted)return;$=e,ki(),A.getContext().flush(),await new Promise(requestAnimationFrame)}if(c(.9),o||await Hi(``,()=>{$=mM,ki()}),$=0,r.aborted)return;c(.97)}let Ui={signal:r,passive:!0},Wi=e.offsetHeight;if(addEventListener(`resize`,()=>{let t=Wi,n=jr.p;Wi=e.offsetHeight,t!==Wi&&!Gr&&n>0&&n<1&&scrollTo({top:e.offsetTop+n*(Wi-innerHeight),behavior:`instant`}),Ii()},Ui),Ii(),f&&!o){$=jr.p,ki(),e.classList.add(`live`),document.title=`still-ready`;return}let Gi;o||(e.classList.add(`cine-on`),Tf.registerPlugin(Wh),Gi=Wh.create({trigger:e,start:`top top`,end:`bottom bottom`,onUpdate:e=>{jr.p=e.progress}}),$=jr.p=Gi.progress,$<.02&&(xi=0,Si=!0),ki(),e.classList.add(`live`),addEventListener(`pointermove`,e=>{Gr||e.pointerType!==`mouse`||(Lr=1-2*e.clientX/innerWidth,Rr=1-2*e.clientY/innerHeight)},Ui));let Ki=!0,qi=0,Ji=16,Yi=0,Xi=0,Zi=0,Qi=!1,$i=0,ea=0,ta=15e3,na=0,ra=Gj(),ia=()=>document.timeline?.currentTime??Tf.ticker.time*1e3;ji?.fresh(ia(),ji.level,ji.level);let aa=new IntersectionObserver(([e])=>{e.isIntersecting&&!Ki&&!Gr&&($=jr.p,Mr=0),Ki=e.isIntersecting,qi=0});aa.observe(e);let oa=A.getContext(),sa=[];function ca(e){let t=ia();if(Zi&&ra.hear(t-Zi),Zi=t,Ri||Qi&&ra.beat<20&&t-qi<ra.beat*1.5)return;if(document.hidden){qi=0;return}if(!Gr&&(!Gi||!Ki||document.documentElement.classList.contains(`flying`)))return;if(sa.length>1){let t=oa.getSyncParameter(sa[0],oa.SYNC_STATUS)!==oa.SIGNALED&&e-sa.since<.5;if(Xi+=(t-Xi)*.05,t)return;oa.deleteSync(sa.shift())}if(t===qi)return;let n=qi?ra.even(t-qi):16;if(qi=t,Ji+=(Math.min(n,50)-Ji)*.05,$i=!Qi&&t>na&&ra.beat<20&&(C||ji?.level===0)&&Ji>ra.beat*1.3?$i+n:0,$i>3e3&&(Qi=!0,$i=ea=0),Qi&&(ea+=n)>ta&&(Qi=!1,Ji=ra.beat,ta=Math.min(ta*2,24e4)),!C&&ji?.frame(t,n,Uj(Ai[ji.level+1],zi[Gr?`fly`:``])&&(Gr||Math.abs(jr.p-$)<4e-4),Xi,ra.beat)&&Ii(),Yi=(C?b:ji?.level)===0&&Ji>45?Yi+n:0,Yi>4e3&&!p&&!Gr)return i();if(p&&Object.assign(jr,{frame:Li,tier:b,ratio:Pi,ms:Ji,late:Xi}),!Gr){let e=Math.min(n,100)/1e3,t=$;jr.quick?$=jr.p:oi&&([$,Mr]=an($,Mr,jr.p,e)),t<tn&&$>=tn&&$-t<.2&&Yn.touch(sn,Rt.quaternion,ze.yaw,ze.elevation,k?-.25:1.97),Nr=e}try{Gr&&$r&&(Nr=Math.min(n,100)/1e3),Gr&&Gr(Math.min(n,100)/1e3,t),ki(t),sa.push(oa.fenceSync(oa.SYNC_GPU_COMMANDS_COMPLETE,0)),sa.since=e,oa.flush()}catch(e){i(),p&&console.error(e)}}function la(e){if(r.aborted||Gr===e)return;if(Gr=e,Yi=qi=0,Zr=-1,Gr||(ni=null,Ln.rain=0),Gr){mr.visible=!1,K.view=null,Kr=P.visible=!1,K.up.set(0,1,0);for(let e of Rt.children)e!==P&&(e.visible=!0)}else Gi&&(Rt.visible=!0,Rt.scale.setScalar(1),P.scale.setScalar(k?.82:1),Rt.rotation.order=`YXZ`,$=jr.p=Gi.progress,Mr=Pr=Fr=0,Ir=null,Lr=Rr=0,Tr=-1);Ii(),Qi=!1,$i=0,ta=15e3;let t=!Gr&&ji&&zi[``]?Math.max(0,Ai.findLastIndex(e=>Uj(e,zi[``]))):ji?.level;ji?.fresh(ia(),t,t,Gr?6e4:3e4),Gr||Ii()}let ua={raining:()=>tg(ng(ei,ni)),flipRain:()=>{ni=rg(ei,ni),Zr=-1},hours:fe,light:U,lampsOn:kt,scene:H,camera:K,renderer:A,print:dt,height:Ve,floorAt:ir,landmarks:()=>tr.userData.prepare(!0),land:Xn,shared:Xt,sunLight:ft,geo:I,keep:T,jet:Rt,key:E,noiseMap:Ae,veg:Kn,dark:At,sun:pe,moon:ye,wing:qn,skyUniforms:De,tier:()=>b,setFree:la,resize:Ii,frame:ki,tune:async(e,t)=>{await Hi(e,t),ji?.fresh(ia(),ji.level,ji.level,6e4),qi=0},settle:(e=3e3)=>{na=Math.max(na,ia()+e+1e3),ji?.settle(ia(),e)},stop:i,signal:r,rings:Fe.value,liner:tr.userData.liner,roofAt:(e,t)=>Math.max(tr.userData.roofAt(e,t),ua.flight?.port.roofAt(e,t)??0,SO(Hn.userData.masts,e,t)),masts:Hn.userData.masts,seat:On,deck:P,wheels(e){Wt(e),Bt.visible=e>.02&&!P.visible,Bt.scale.y=$n*e,Bt.position.y=er+(Qn-er)*e},gearDrop:Yt,touch:tn,sharp:An,close:jn,sharpen:In,announce:()=>{Tr=-1},open:li};return Tf.ticker.add(ca),o||setTimeout(()=>{!Gr&&!r.aborted&&(ua.sharpened=In())},1200),r.addEventListener(`abort`,()=>{Ln.rain=0,aa.disconnect(),Gi?.kill(),Tf.ticker.remove(ca),p&&(delete self.heroState,delete self.heroScene,delete self.heroRenderer,delete self.heroStats)},{once:!0}),p&&(jr.handle=ua,self.heroState=jr,jr.mask=ut.mask,jr.print=dt,self.heroScene=H,self.heroRenderer=A,self.heroStats=()=>({terrain:Xn.userData.stats(),trees:Kn.stats()}),Rn(()=>import(`./debug-B3U5f_mE.js`).then(e=>{r.aborted||(e.panel({state:jr,look:y,signal:r}),jr.lamps=()=>e.placeLamps(ua,ua.flight.land.places))}),__vite__mapDeps([3,4]),import.meta.url)),ua}export{rM as LOOKS,Za as n,gM as start,nM as t};