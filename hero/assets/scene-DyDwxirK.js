const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./engine-sound-C7vlEKGP.js","./rolldown-runtime-P3Pd_6ND.js","./debug-D0J4-t4b.js","./debug-D1olFxJD.css"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,$n as n,A as r,Ar as i,At as a,B as o,Bt as s,C as c,Cr as l,Ct as u,D as d,Dr as f,Dt as p,E as m,Er as h,Et as g,F as _,Fn as v,Ft as y,Gn as b,Gt as x,H as S,Ht as C,In as w,It as T,J as E,Jt as D,K as O,Kn as k,Kt as A,L as j,Ln as M,Lt as ee,M as N,Mn as P,Mt as te,N as ne,Nn as re,Nt as ie,O as ae,Or as F,Ot as oe,Pn as I,Pt as se,Q as L,Qn as ce,R,Rn as z,Rt as le,Sr as B,St as ue,T as de,Tr as fe,Tt as V,U as H,Un as pe,Ut as me,V as U,Vt as he,W,Wn as ge,Wt as _e,X as ve,Xn as ye,Xt as be,Y as xe,Yn as G,Zn as K,_ as Se,_r as Ce,_t as we,a as q,ar as Te,at as Ee,b as J,br as Y,bt as X,c as De,ct as Oe,d as ke,dr as Ae,dt as je,en as Me,er as Ne,f as Pe,fr as Fe,ft as Ie,g as Le,gr as Re,gt as ze,hr as Be,ht as Ve,ir as He,it as Ue,j as We,jn as Ge,jr as Ke,jt as qe,k as Je,kr as Ye,kt as Xe,l as Ze,lr as Qe,lt as $e,m as et,mr as Z,mt as tt,nr as nt,o as rt,ot as it,p as at,pr as ot,pt as st,q as ct,qn as lt,qt as ut,r as dt,rr as ft,sr as pt,st as mt,tn as ht,tr as gt,tt as _t,u as vt,ur as yt,ut as bt,vr as xt,vt as St,w as Ct,wr as wt,wt as Tt,x as Et,xr as Dt,xt as Ot,y as kt,yr as At,yt as jt,z as Mt,zt as Nt}from"./engine-sound-C7vlEKGP.js";import{B as Pt,C as Ft,G as It,H as Lt,J as Rt,K as zt,L as Bt,S as Vt,T as Ht,V as Ut,W as Wt,X as Gt,Y as Kt,a as qt,b as Jt,c as Yt,d as Xt,f as Zt,g as Qt,i as $t,l as en,n as tn,o as nn,p as rn,r as an,s as on,v as sn,w as cn,x as ln,y as un,z as dn}from"./boats-B9Sfguug.js";import{c as fn,d as pn,l as mn,n as hn,o as gn,r as _n,s as vn,u as yn}from"./shore-sound-B4OA1qBU.js";import{n as bn,t as xn}from"./main-BvtOqn2i.js";function Sn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var wn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Q={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new u},alphaMap:{value:null},alphaMapTransform:{value:new u},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u}},envmap:{envMap:{value:null},envMapRotation:{value:new u},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u},alphaTest:{value:0},uvTransform:{value:new u}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u},alphaMap:{value:null},alphaMapTransform:{value:new u},alphaTest:{value:0}}},Tn={basic:{uniforms:F([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:wn.meshbasic_vert,fragmentShader:wn.meshbasic_frag},lambert:{uniforms:F([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:wn.meshlambert_vert,fragmentShader:wn.meshlambert_frag},phong:{uniforms:F([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wn.meshphong_vert,fragmentShader:wn.meshphong_frag},standard:{uniforms:F([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag},toon:{uniforms:F([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new J(0)}}]),vertexShader:wn.meshtoon_vert,fragmentShader:wn.meshtoon_frag},matcap:{uniforms:F([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:wn.meshmatcap_vert,fragmentShader:wn.meshmatcap_frag},points:{uniforms:F([Q.points,Q.fog]),vertexShader:wn.points_vert,fragmentShader:wn.points_frag},dashed:{uniforms:F([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wn.linedashed_vert,fragmentShader:wn.linedashed_frag},depth:{uniforms:F([Q.common,Q.displacementmap]),vertexShader:wn.depth_vert,fragmentShader:wn.depth_frag},normal:{uniforms:F([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:wn.meshnormal_vert,fragmentShader:wn.meshnormal_frag},sprite:{uniforms:F([Q.sprite,Q.fog]),vertexShader:wn.sprite_vert,fragmentShader:wn.sprite_frag},background:{uniforms:{uvTransform:{value:new u},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wn.background_vert,fragmentShader:wn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u}},vertexShader:wn.backgroundCube_vert,fragmentShader:wn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wn.cube_vert,fragmentShader:wn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wn.equirect_vert,fragmentShader:wn.equirect_frag},distance:{uniforms:F([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wn.distance_vert,fragmentShader:wn.distance_frag},shadow:{uniforms:F([Q.lights,Q.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:wn.shadow_vert,fragmentShader:wn.shadow_frag}};Tn.physical={uniforms:F([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new u},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag};var En={r:0,b:0,g:0},Dn=new Tt,On=new u;On.set(-1,0,0,0,1,0,0,0,1);function kn(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new Pe(1,1,1),new k({name:`BackgroundCubeMaterial`,uniforms:Y(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(On),l.material.toneMapped=Et.getTransfer(i.colorSpace)!==ge,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new C(2,2),new k({name:`BackgroundMaterial`,uniforms:Y(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Et.getTransfer(i.colorSpace)!==ge,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(En,h(e)),n.buffers.color.setClear(En.r,En.g,En.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:m,addToRenderList:g,dispose:v}}function An(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function jn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Mn(e,t,n,r){let a;function o(){if(a!==void 0)return a;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);a=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=n.precision===void 0?`highp`:n.precision,d=l(u);d!==u&&(i(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&i(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&f===!0&&i(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function Nn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new he,s=new u,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=d(e,t,0)},this.setState=function(t,o,s){let u=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||u===null||u.length===0||a&&!p)a?d(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=d(u,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Pn=class extends xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new de(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pe(5,5,5),i=new k({name:`CubemapFromEquirect`,uniforms:Y(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=tt),new c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Fn=256,In=3,Ln=20,Rn=256,zn=16,Bn=3,Vn=new Z,Hn=new J,Un=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new c(1,10,null),this._boxMesh=new V(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Vn}=i,s=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=s.autoClear,f=s.autoClearColor,p=s.autoClearDepth,m=s.autoClearStencil,h=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,h===null&&(e.background=s.getClearColor(Hn));let g=new c(n,r,u);return g.position.copy(o),g.update(s,e),s.autoClear=d,s.autoClearColor=f,s.autoClearDepth=p,s.autoClearStencil=m,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fn,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Fn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wn(e,!1,!1),n=Math.log2(e)-In;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kn(),this._integrationMaterial=qn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/zn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Bn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Rn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Wn(e,t,n){return new Pn(e,{minFilter:Ve,generateMipmaps:t,type:ct,colorSpace:we,depthBuffer:n})}function Gn(e,t,n){return new k({name:e,uniforms:t,vertexShader:wn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Kn(){return Gn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rn}u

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
	`)}function qn(){return Gn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zn}},`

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
	`)}function Jn(){return Gn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ln}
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
	`)}function Yn(){return Gn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Xn(){return Gn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Pn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Un(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Un(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Qn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ke(`WebGLRenderer: `+e+` extension not supported.`),t}}}function $n(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ft:nt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function er(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function tr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:l(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function nr(e,t,n){let r=new WeakMap,i=new Be;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ae(h,p,m,u);g.type=U,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new ot(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function rr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ir={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ar(e,t,n,r,i,a){let s=new xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new et;d.setAttribute(`position`,new o([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new o([0,2,0,0,2,0],2));let f=new re({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new V(d,f),m=new Nt(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=s.width,n=s.height;b.length>0&&c===null&&(c=new xt(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}),l=new xt(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new N(t,n),a===!0&&(u.format=We,u.type=pt)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=s,r=c;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},Et.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ir[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var or=new Ne,sr=new N(1,1),cr=new Ct(1),lr=new ae,ur=new d,dr=new de,fr=[],pr=[],mr=new Float32Array(16),hr=new Float32Array(9),gr=new Float32Array(4);function _r(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fr[i];if(a===void 0&&(a=new Float32Array(i),fr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function $(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yr(e,t){let n=pr[t];n===void 0&&(n=new Int32Array(t),pr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function br(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($(n,t))return;e.uniform2fv(this.addr,t),vr(n,t)}}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($(n,t))return;e.uniform3fv(this.addr,t),vr(n,t)}}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($(n,t))return;e.uniform4fv(this.addr,t),vr(n,t)}}function wr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vr(n,t)}else{if($(n,r))return;gr.set(r),e.uniformMatrix2fv(this.addr,!1,gr),vr(n,r)}}function Tr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vr(n,t)}else{if($(n,r))return;hr.set(r),e.uniformMatrix3fv(this.addr,!1,hr),vr(n,r)}}function Er(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vr(n,t)}else{if($(n,r))return;mr.set(r),e.uniformMatrix4fv(this.addr,!1,mr),vr(n,r)}}function Dr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($(n,t))return;e.uniform2iv(this.addr,t),vr(n,t)}}function kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($(n,t))return;e.uniform3iv(this.addr,t),vr(n,t)}}function Ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($(n,t))return;e.uniform4iv(this.addr,t),vr(n,t)}}function jr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($(n,t))return;e.uniform2uiv(this.addr,t),vr(n,t)}}function Nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($(n,t))return;e.uniform3uiv(this.addr,t),vr(n,t)}}function Pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($(n,t))return;e.uniform4uiv(this.addr,t),vr(n,t)}}function Fr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Fr(sr):or,n.setTexture2D(t||a,i)}function Lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ur,i)}function Rr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Fr(cr):dr,n.setTextureCube(t||a,i)}function zr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lr,i)}function Br(e){switch(e){case 5126:return br;case 35664:return xr;case 35665:return Sr;case 35666:return Cr;case 35674:return wr;case 35675:return Tr;case 35676:return Er;case 5124:case 35670:return Dr;case 35667:case 35671:return Or;case 35668:case 35672:return kr;case 35669:case 35673:return Ar;case 5125:return jr;case 36294:return Mr;case 36295:return Nr;case 36296:return Pr;case 35678:case 36198:case 36298:case 36306:case 35682:return Ir;case 35679:case 36299:case 36307:return Lr;case 35680:case 36300:case 36308:case 36293:return Rr;case 36289:case 36303:case 36311:case 36292:return zr}}function Vr(e,t){e.uniform1fv(this.addr,t)}function Hr(e,t){let n=_r(t,this.size,2);e.uniform2fv(this.addr,n)}function Ur(e,t){let n=_r(t,this.size,3);e.uniform3fv(this.addr,n)}function Wr(e,t){let n=_r(t,this.size,4);e.uniform4fv(this.addr,n)}function Gr(e,t){let n=_r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Kr(e,t){let n=_r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qr(e,t){let n=_r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Jr(e,t){e.uniform1iv(this.addr,t)}function Yr(e,t){e.uniform2iv(this.addr,t)}function Xr(e,t){e.uniform3iv(this.addr,t)}function Zr(e,t){e.uniform4iv(this.addr,t)}function Qr(e,t){e.uniform1uiv(this.addr,t)}function $r(e,t){e.uniform2uiv(this.addr,t)}function ei(e,t){e.uniform3uiv(this.addr,t)}function ti(e,t){e.uniform4uiv(this.addr,t)}function ni(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);$(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Fr(sr):or;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ri(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);$(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ur,a[e])}function ii(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);$(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Fr(cr):dr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ai(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);$(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lr,a[e])}function oi(e){switch(e){case 5126:return Vr;case 35664:return Hr;case 35665:return Ur;case 35666:return Wr;case 35674:return Gr;case 35675:return Kr;case 35676:return qr;case 5124:case 35670:return Jr;case 35667:case 35671:return Yr;case 35668:case 35672:return Xr;case 35669:case 35673:return Zr;case 5125:return Qr;case 36294:return $r;case 36295:return ei;case 36296:return ti;case 35678:case 36198:case 36298:case 36306:case 35682:return ni;case 35679:case 36299:case 36307:return ri;case 35680:case 36300:case 36308:case 36293:return ii;case 36289:case 36303:case 36311:case 36292:return ai}}var si=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Br(t.type)}},ci=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oi(t.type)}},li=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ui=/(\w+)(\])?(\[|\.)?/g;function di(e,t){e.seq.push(t),e.map[t.id]=t}function fi(e,t,n){let r=e.name,i=r.length;for(ui.lastIndex=0;;){let a=ui.exec(r),o=ui.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){di(n,l===void 0?new si(s,e,t):new ci(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new li(s),di(n,e)),n=e}}}var pi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fi(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hi=37297,gi=0;function _i(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vi=new u;function yi(e){Et._getMatrix(vi,Et.workingColorSpace,e);let t=`mat3( ${vi.elements.map(e=>e.toFixed(4))} )`;switch(Et.getTransfer(e)){case St:return[t,`LinearTransferOETF`];case ge:return[t,`sRGBTransferOETF`];default:return i(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_i(e.getShaderSource(t),r)}return i}function xi(e,t){let n=yi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Si={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ci(e,t){let n=Si[t];return n===void 0?(i(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wi=new Z;function Ti(){return Et.getLuminanceCoefficients(wi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wi.x.toFixed(4)}, ${wi.y.toFixed(4)}, ${wi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ei(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ki).join(`
`)}function Di(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Oi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ki(e){return e!==``}function Ai(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ji(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ni(e){return e.replace(Mi,Pi)}function Pi(e,t){let n=wn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ni(n)}var Fi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ii(e){return e.replace(Fi,Li)}function Li(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ri(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var zi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Bi(e){return zi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Vi={302:`ENVMAP_MODE_REFRACTION`};function Hi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Vi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ui={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Wi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ui[e.combine]||`ENVMAP_BLENDING_NONE`}function Gi(e,t,n,r){let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,u=Bi(n),d=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,f=Hi(n),p=Wi(n),m=Ei(n),h=Di(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ki).join(`
`),_.length>0&&(_+=`
`),v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ki).join(`
`),v.length>0&&(v+=`
`)):(_=[Ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ki).join(`
`),v=[Ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+p:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wn.tonemapping_pars_fragment,n.toneMapping===0?``:Ci(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wn.colorspace_pars_fragment,xi(`linearToOutputTexel`,n.outputColorSpace),Ti(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ki).join(`
`)),s=Ni(s),s=Ai(s,n),s=ji(s,n),c=Ni(c),c=Ai(c,n),c=ji(c,n),s=Ii(s),c=Ii(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=mi(a,a.VERTEX_SHADER,b),C=mi(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,o=a.getShaderInfoLog(C)||``,s=n.trim(),c=r.trim(),u=o.trim(),d=!0,f=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(d=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=bi(a,S,`vertex`),n=bi(a,C,`fragment`);l(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||u===``)&&(f=!1):i(`WebGLProgram: Program Info Log:`,s);f&&(t.diagnostics={runnable:d,programLog:s,vertexShader:{log:c,prefix:_},fragmentShader:{log:u,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new pi(a,g),E=Oi(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,hi)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gi++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var Ki=0,qi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ji(e),t.set(e,n)),n}},Ji=class{constructor(e){this.id=Ki++,this.code=e,this.usedTimes=0}};function Yi(e){return e===1030||e===37490||e===36285}function Xi(e,t,n,r,a,o){let s=new $e,c=new qi,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(a,s,u,d,h,g){let _=d.fog,v=h.geometry,y=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,x=t.get(a.envMap||y,b),S=p[a.type],C=r.precision;a.precision!==null&&(C=r.getMaxPrecision(a.precision),C!==a.precision&&i(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=Tn[S];D=e.vertexShader,O=e.fragmentShader}else{D=a.vertexShader,O=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,P=!!a.map,te=!!a.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!a.aoMap,ae=!!a.lightMap,F=!!a.bumpMap&&a.wireframe===!1,oe=!!a.normalMap,I=!!a.displacementMap,se=!!a.emissiveMap,L=!!a.metalnessMap,ce=!!a.roughnessMap,R=a.anisotropy>0,z=a.clearcoat>0,le=a.diffuseRoughness>0,B=a.dispersion>0,ue=a.retroreflectivity>0,de=a.iridescence>0,fe=a.sheen>0,V=a.transmission>0,H=R&&!!a.anisotropyMap,pe=z&&!!a.clearcoatMap,me=z&&!!a.clearcoatNormalMap,U=z&&!!a.clearcoatRoughnessMap,he=le&&!!a.diffuseRoughnessMap,W=de&&!!a.iridescenceMap,ge=de&&!!a.iridescenceThicknessMap,_e=fe&&!!a.sheenColorMap,ve=fe&&!!a.sheenRoughnessMap,ye=!!a.specularMap,be=!!a.specularColorMap,xe=!!a.specularIntensityMap,G=V&&!!a.transmissionMap,K=V&&!!a.thicknessMap,Se=!!a.gradientMap,Ce=!!a.alphaMap,we=a.alphaTest>0,q=!!a.alphaHash,Te=!!a.extensions,Ee=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let J=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Y={shaderID:S,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:C,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?J.length-1:null,envMapSize:re?J[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:I,emissiveMap:se,normalMapObjectSpace:oe&&a.normalMapType===1,normalMapTangentSpace:oe&&a.normalMapType===0,packedNormalMap:oe&&a.normalMapType===0&&Yi(a.normalMap.format),metalnessMap:L,roughnessMap:ce,anisotropy:R,anisotropyMap:H,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:U,diffuseRoughness:le,diffuseRoughnessMap:he,dispersion:B,retroreflection:ue,iridescence:de,iridescenceMap:W,iridescenceThicknessMap:ge,sheen:fe,sheenColorMap:_e,sheenRoughnessMap:ve,specularMap:ye,specularColorMap:be,specularIntensityMap:xe,transmission:V,transmissionMap:G,thicknessMap:K,gradientMap:Se,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ce,alphaTest:we,alphaHash:q,combine:a.combine,mapUv:P&&m(a.map.channel),aoMapUv:ie&&m(a.aoMap.channel),lightMapUv:ae&&m(a.lightMap.channel),bumpMapUv:F&&m(a.bumpMap.channel),normalMapUv:oe&&m(a.normalMap.channel),displacementMapUv:I&&m(a.displacementMap.channel),emissiveMapUv:se&&m(a.emissiveMap.channel),metalnessMapUv:L&&m(a.metalnessMap.channel),roughnessMapUv:ce&&m(a.roughnessMap.channel),anisotropyMapUv:H&&m(a.anisotropyMap.channel),clearcoatMapUv:pe&&m(a.clearcoatMap.channel),clearcoatNormalMapUv:me&&m(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&m(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&m(a.diffuseRoughnessMap.channel),iridescenceMapUv:W&&m(a.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&m(a.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(a.sheenColorMap.channel),sheenRoughnessMapUv:ve&&m(a.sheenRoughnessMap.channel),specularMapUv:ye&&m(a.specularMap.channel),specularColorMapUv:be&&m(a.specularColorMap.channel),specularIntensityMapUv:xe&&m(a.specularIntensityMap.channel),transmissionMapUv:G&&m(a.transmissionMap.channel),thicknessMapUv:K&&m(a.thicknessMap.channel),alphaMapUv:Ce&&m(a.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||R),vertexNormals:!!v.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(P||Ce),fog:!!_,useFog:a.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:P&&a.map.isVideoTexture===!0&&Et.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&a.emissiveMap.isVideoTexture===!0&&Et.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Te&&a.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&a.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Y.vertexUv1s=l.has(1),Y.vertexUv2s=l.has(2),Y.vertexUv3s=l.has(3),l.clear(),Y}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=Tn[t];n=He.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new Gi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Zi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Qi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $i(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ea(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Qi),r.length>1&&r.sort(t||$i),i.length>1&&i.sort(t||$i)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ta(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ea,e.set(t,[i])):n>=r.length?(i=new ea,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function na(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new J};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function ra(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ia=0;function aa(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function oa(e){let t=new na,n=ra(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new Tt,o=new Tt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(aa);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ia++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function sa(e){let t=new oa(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ca(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new sa(e),t.set(n,[a])):r>=i.length?(a=new sa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var la=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ua=`uniform sampler2D shadow_pass;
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
}`,da=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],fa=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],pa=new Tt,ma=new Z,ha=new Z;function ga(e,t,n){let a=new H,o=new ot,s=new ot,c=new Be,l=new p,u=new oe,d={},f=n.maxTextureSize,m={0:1,1:0,2:2},h=new k({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:la,fragmentShader:ua}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new et;_.setAttribute(`position`,new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new V(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,l){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(i(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){i(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;o.copy(p.mapSize);let g=p.getFrameExtents();o.multiply(g),s.copy(p.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(s.x=Math.floor(f/g.x),o.x=s.x*g.x,p.mapSize.x=s.x),o.y>f&&(s.y=Math.floor(f/g.y),o.y=s.y*g.y,p.mapSize.y=s.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){i(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new xt(o.x,o.y,{format:Ge,type:ct,minFilter:tt,magFilter:tt,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new N(o.x,o.y,U),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=r,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=ie,p.map.depthTexture.magFilter=ie}else d.isPointLight?(p.map=new Pn(o.x),p.map.depthTexture=new Ct(o.x,Qe)):(p.map=new xt(o.x,o.y),p.map.depthTexture=new N(o.x,o.y,Qe)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=r,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=tt,p.map.depthTexture.magFilter=tt):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=ie,p.map.depthTexture.magFilter=ie);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==o.x||p.map.height!==o.y)&&p.map.setSize(o.x,o.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let y=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<v;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ma.setFromMatrixPosition(d.matrixWorld),e.position.copy(ma),ha.copy(e.position),ha.add(da[t]),e.up.copy(fa[t]),e.lookAt(ha),e.updateMatrixWorld(),n.makeTranslation(-ma.x,-ma.y,-ma.z),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(pa,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}a=p.getFrustum(t),C(n,l,r,d,y,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,l),p.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(u,d,p)};function x(n,r){let i=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new xt(o.x,o.y,{format:Ge,type:ct}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,r,i,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(a))){n.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,n.matrixWorld);let a=t.update(n),s=n.material;if(Array.isArray(s)){let t=a.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,r,i,a,t,u),e.renderBufferDirect(i,null,a,t,n,u),n.onAfterShadow(e,n,r,i,a,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,r,i,a,t,null),e.renderBufferDirect(i,null,a,t,n,null),n.onAfterShadow(e,n,r,i,a,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],r,i,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _a(e,t){function n(){let t=!1,n=new Be,r=null,i=new Be(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=M[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,ee=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),P=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),P=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),oe=new Be().fromArray(ae),I=new Be().fromArray(F);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),H(!1),pe(1),ce(e.CULL_FACE),fe(0);function ce(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function R(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function z(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function B(t){return g!==t&&(e.useProgram(t),g=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,u,d){if(t===0)_===!0&&(R(e.BLEND),_=!1);else if(_===!1&&(ce(e.BLEND),_=!0),t!==5){if(t!==v||d!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:l(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:l(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:l(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:l(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=d}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(ue[n],ue[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||u!==E)&&(e.blendColor(c.r,c.g,c.b,u),T.copy(c),E=u),v=t,D=!1}function V(t,n){t.side===2?R(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),H(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),U(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function H(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function pe(t){t===0?R(e.CULL_FACE):(ce(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function me(t){t!==A&&(P&&e.lineWidth(t),A=t)}function U(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(j!==n||ee!==r)&&(j=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function he(t){t?ce(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function W(t){t===void 0&&(t=e.TEXTURE0+N-1),re!==t&&(e.activeTexture(t),re=t)}function ge(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+N-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)}function _e(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ve(){try{e.compressedTexImage2D(...arguments)}catch(e){l(`WebGLState:`,e)}}function ye(){try{e.compressedTexImage3D(...arguments)}catch(e){l(`WebGLState:`,e)}}function be(){try{e.texSubImage2D(...arguments)}catch(e){l(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){l(`WebGLState:`,e)}}function G(){try{e.compressedTexSubImage2D(...arguments)}catch(e){l(`WebGLState:`,e)}}function K(){try{e.compressedTexSubImage3D(...arguments)}catch(e){l(`WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){l(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){l(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){l(`WebGLState:`,e)}}function q(){try{e.texImage3D(...arguments)}catch(e){l(`WebGLState:`,e)}}function Te(t){return f[t]===void 0?e.getParameter(t):f[t]}function Ee(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Y(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function X(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function De(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Oe(t,n,r){let i=u.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},re=null,ie={},p={},c={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:R,bindFramebuffer:z,drawBuffers:le,useProgram:B,setBlending:fe,setMaterial:V,setFlipSided:H,setCullFace:pe,setLineWidth:me,setPolygonOffset:U,setScissorTest:he,activeTexture:W,bindTexture:ge,unbindTexture:_e,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:we,texImage3D:q,pixelStorei:Ee,getParameter:Te,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:be,texSubImage3D:xe,compressedTexSubImage2D:G,compressedTexSubImage3D:K,scissor:Y,viewport:X,reset:ke}}function va(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ot,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return v?new OffscreenCanvas(e,t):B(`canvas`)}function x(e,t,n){let r=1,a=be(e);if((a.width>n||a.height>n)&&(r=n/Math.max(a.width,a.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*a.width),o=Math.floor(r*a.height);m===void 0&&(m=b(n,o));let s=t?b(n,o):m;return s.width=n,s.height=o,s.getContext(`2d`).drawImage(e,0,0,n,o),i(`WebGLRenderer: Texture has been resized from (`+a.width+`x`+a.height+`) to (`+n+`x`+o+`).`),s}return`data`in e&&i(`WebGLRenderer: Image in DataTexture is too big (`+a.width+`x`+a.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,a,o,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];i(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;o&&(l=t.get(`EXT_texture_norm16`),l||i(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),r===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?St:Et.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,i(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function j(e){ee(e.target)}function M(e){N(e.target)}function ee(e){e.removeEventListener(`dispose`,j),A(e),P(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function N(e){e.removeEventListener(`dispose`,M),A(e),re(e)}function P(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,a){let o=r.get(t);if(t.isVideoTexture&&ve(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&o.__version!==t.version){let e=t.image;if(e===null)i(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)i(`WebGLRenderer: Texture marked for update but image is incomplete`);else{V(o,t,a);return}}else t.isExternalTexture&&(o.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,o.__webglTexture,e.TEXTURE0+a)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?H(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[w]:e.REPEAT,[kt]:e.CLAMP_TO_EDGE,[te]:e.MIRRORED_REPEAT},ce={[ie]:e.NEAREST,[y]:e.NEAREST_MIPMAP_NEAREST,[se]:e.NEAREST_MIPMAP_LINEAR,[tt]:e.LINEAR,[ze]:e.LINEAR_MIPMAP_NEAREST,[Ve]:e.LINEAR_MIPMAP_LINEAR},R={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,o){if(o.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(o.magFilter===1006||o.magFilter===1007||o.magFilter===1005||o.magFilter===1008||o.minFilter===1006||o.minFilter===1007||o.minFilter===1005||o.minFilter===1008)&&i(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,L[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[o.minFilter]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,R[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,a.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),k(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=F(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function V(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=le(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=Et.getPrimaries(Et.workingColorSpace),r=s.colorSpace===``?null:Et.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=x(s.image,!1,a.maxTextureSize);t=ye(s,t);let r=o.convert(s.format,s.colorSpace),m=o.convert(s.type),h=E(s.internalFormat,r,m,s.normalized,s.colorSpace,s.isVideoTexture);z(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,w=O(s,t);if(s.isDepthTexture)h=D(s.format===We,s.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(s.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);s.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&de(s,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],s.format!==1023){if(r!==null){if(v){if(b){if(s.layerUpdates.size>0){let t=fe(g.width,g.height,s.format,s.type);for(let i of s.layerUpdates){let o=g.data.subarray(i*t/g.data.BYTES_PER_ELEMENT,(i+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,i,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,g.data,0,0)}else i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,r,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,a=_.length;t<a;t++)g=_[t],s.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(s.layerUpdates.size>0){let i=fe(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(s.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(s.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=be(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);s.generateMipmaps=!1}else if(v){if(y){let r=be(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);S(s)&&s.mipmapsAutoUpdate===!0&&C(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function H(t,s,c){if(s.image.length!==6)return;let l=le(t,s),u=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=Et.getPrimaries(Et.workingColorSpace),r=s.colorSpace===``?null:Et.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(s.image[e],!0,a.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=ye(s,h[e]);let g=h[0],_=o.convert(s.format,s.colorSpace),v=o.convert(s.type),y=E(s.internalFormat,_,v,s.normalized,s.colorSpace),b=s.isVideoTexture!==!0,w=d.__version===void 0||l===!0,T=u.dataReady,k=O(s,g);z(e.TEXTURE_CUBE_MAP,s);let A;if(s.isDepthTexture){if(y=D(s.format===We,s.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let a=A[r];s.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(A=s.mipmaps,b&&w){A.length>0&&k++;let t=be(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(s)&&s.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function pe(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);_e(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function U(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):oe(i.depthTexture,0);let u=s.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)U(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?U(i.__webglFramebuffer[0],t,0):U(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let W=[];function ge(e){return Math.min(a.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function ye(e,t){let n=e.colorSpace,r=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Et.getTransfer(n)===`srgb`?(r!==1023||a!==1009)&&i(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):l(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=ae;return e>=a.maxTextures&&i(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?V(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?V(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,M),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&_e(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),z(c,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),S(o)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(W.length=0,W.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&W.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,W))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):ee(t))}g.clear(),p.clear()}}function ya(e,t){function n(n,r=``){let i,a=Et.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ba=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xa=`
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

}`,Sa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new R(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new k({vertexShader:ba,fragmentShader:xa,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new C(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ca=class extends j{constructor(e,t){super();let n=this,a=null,o=1,c=null,l=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new Sa,y={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new ot,E=null,D=null,O=new s;O.viewport=new Be;let k=new s;k.viewport=new Be;let A=[O,k],j=new Ze,M=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new At,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new At,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new At,C[e]=t),t.getHandSpace()};function P(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||c),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){a.removeEventListener(`select`,P),a.removeEventListener(`selectstart`,P),a.removeEventListener(`selectend`,P),a.removeEventListener(`squeeze`,P),a.removeEventListener(`squeezestart`,P),a.removeEventListener(`squeezeend`,P),a.removeEventListener(`end`,te),a.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}M=null,ee=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),h=null,m=null,p=null,a=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&i(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,n.isPresenting===!0&&i(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(a,t)),p},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(i){if(a=i,a!==null){if(x=e.getRenderTarget(),a.addEventListener(`select`,P),a.addEventListener(`selectstart`,P),a.addEventListener(`selectend`,P),a.addEventListener(`squeeze`,P),a.addEventListener(`squeezestart`,P),a.addEventListener(`squeezeend`,P),a.addEventListener(`end`,te),a.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,i=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?We:r,i=b.stencil?pt:Qe);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:o};p=this.getBinding(),m=p.createProjectionLayer(c),a.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new xt(m.textureWidth,m.textureHeight,{format:Me,type:Te,depthTexture:new N(m.textureWidth,m.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(a,t,n),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new xt(h.framebufferWidth,h.framebufferHeight,{format:Me,type:Te,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),d=null,c=await a.requestReferenceSpace(l),oe.setContext(a),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(M!==j.near||ee!==j.far)&&(a.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,ee=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let r=e.parent,i=j.cameras;re(j,r);for(let e=0;e<i.length;e++)re(i[e],r);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,j,r)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=be*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(j)},this.getCameraTexture=function(e){return y[e]};let ae=null;function F(t,r){if(f=r.getViewerPose(d||c),g=r,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let r=!1;t.length!==j.cameras.length&&(j.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new s,o.layers.enable(n),o.viewport=new Be,A[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),r===!0&&j.cameras.push(o)}let i=a.enabledFeatures;if(i&&i.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,a.renderState)}if(i&&i.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new R,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,r,d||c)}ae&&ae(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),g=null}let oe=new Sn;oe.setAnimationLoop(F),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},wa=new Tt,Ta=new u;Ta.set(-1,0,0,0,1,0,0,0,1);function Ea(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,h(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),g(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(wa.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ta),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Da(e,t,n,r){let a={},o={};function s(e,t){let n=t.program;r.uniformBlockBinding(e,n,a[e.id])}function c(e,n){let i=a[e.id];i===void 0&&(h(e),i=l(e),a[e.id]=i,e.addEventListener(`dispose`,_));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;o[e.id]!==c&&(u(e),o[e.id]=c)}function l(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function u(t){let n=a[t.id],r=t.uniforms,i=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,i);else d(t,e,0,i)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);f(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)m(i[n],e,n)===!0&&(t=!0);return t}return m(i,r,a)}function m(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function h(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=g(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?i(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):i(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(a[n.id]),delete a[n.id],delete o[n.id]}function v(){for(let t in a)e.deleteBuffer(a[t]);a={},o={}}return{bind:s,update:c,dispose:v}}var Oa=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ka=null;function Aa(){return ka===null&&(ka=new Je(Oa,16,16,Ge,ct),ka.name=`DFG_LUT`,ka.minFilter=tt,ka.magFilter=tt,ka.wrapS=kt,ka.wrapT=kt,ka.generateMipmaps=!1,ka.needsUpdate=!0),ka}var ja=class{constructor(e={}){let{canvas:t=Dt(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=Te}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=o;let _=h,y=new Set([ht,P,v]),b=new Set([Te,Qe,Fe,pt,yt,Ae]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,j=null,M=null,ee=null,N=null;this._outputColorSpace=pe;let te=0,ne=0,re=null,ie=-1,ae=null,F=new Be,oe=new Be,I=null,se=new J(0),L=0,ce=t.width,R=t.height,z=1,le=null,B=null,ue=new Be(0,0,ce,R),de=new Be(0,0,ce,R),fe=!1,V=new H,me=new W,U=!1,he=!1,ge=new Tt,_e=new Z,ve=new Be,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return re===null?z:1}let G=n;function K(e,n){return t.getContext(e,n)}let Se,we,q,Ee,Y,X,De,Oe,ke,je,Me,Ne,Pe,Ie,Le,Re,ze,He,Ue,We,Ge,Ke,qe;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ze,!1),t.addEventListener(`webglcontextrestored`,$e,!1),t.addEventListener(`webglcontextcreationerror`,et,!1),G===null){let t=`webgl2`;if(G=K(t,e),G===null)throw K(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Je()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ze,!1),t.removeEventListener(`webglcontextrestored`,$e,!1),t.removeEventListener(`webglcontextcreationerror`,et,!1),l(`WebGLRenderer: `+e.message),e}function Je(){Se=new Qn(G),Se.init(),Ge=new ya(G,Se),we=new Mn(G,Se,e,Ge),q=new _a(G,Se),we.reversedDepthBuffer&&m&&q.buffers.depth.setReversed(!0),M=G.createFramebuffer(),ee=G.createFramebuffer(),N=G.createFramebuffer(),Ee=new tr(G),Y=new Zi,X=new va(G,Se,q,Y,we,Ge,Ee),De=new Zn(k),Oe=new Cn(G),Ke=new An(G,Oe),ke=new $n(G,Oe,Ee,Ke),je=new rr(G,ke,Oe,Ke,Ee),He=new nr(G,we,X),Le=new Nn(Y),Me=new Xi(k,De,Se,we,Ke,Le),Ne=new Ea(k,Y),Pe=new ta,Ie=new ca(Se),ze=new kn(k,De,q,je,g,c),Re=new ga(k,je,we),qe=new Da(G,Ee,we,q),Ue=new jn(G,Se,Ee),We=new er(G,Se,Ee),Ee.programs=Me.programs,k.capabilities=we,k.extensions=Se,k.properties=Y,k.renderLists=Pe,k.shadowMap=Re,k.state=q,k.info=Ee}_!==1009&&(O=new ar(_,t.width,t.height,s,r,a));let Xe=new Ca(k,G);this.xr=Xe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(e){e!==void 0&&(z=e,this.setSize(ce,R,!1))},this.getSize=function(e){return e.set(ce,R)},this.setSize=function(e,n,r=!0){Xe.isPresenting?i(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,R=n,t.width=Math.floor(e*z),t.height=Math.floor(n*z),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*z,R*z).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,R=n,z=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)l(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){i(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),q.viewport(F.copy(ue).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),q.scissor(oe.copy(de).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){q.setScissorTest(fe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){B=e},this.getClearColor=function(e){return e.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(re!==null){let t=re.texture.format;e=y.has(t)}if(e){let e=re.texture.type,t=b.has(e),n=ze.getClearColor(),r=ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,G.clearBufferiv(G.COLOR,0,S))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ze,!1),t.removeEventListener(`webglcontextrestored`,$e,!1),t.removeEventListener(`webglcontextcreationerror`,et,!1),ze.dispose(),Pe.dispose(),Ie.dispose(),X.dispose(),Y.dispose(),De.dispose(),je.dispose(),ke.dispose(),Ke.dispose(),qe.dispose(),Me.dispose(),Xe.dispose(),Xe.removeEventListener(`sessionstart`,st),Xe.removeEventListener(`sessionend`,lt),ut.stop()};function Ze(e){e.preventDefault(),f(`WebGLRenderer: Context Lost.`),A=!0}function $e(){f(`WebGLRenderer: Context Restored.`),A=!1;let e=Ee.autoReset,t=Re.enabled,n=Re.autoUpdate,r=Re.needsUpdate,i=Re.type;Je(),Ee.autoReset=e,Re.enabled=t,Re.autoUpdate=n,Re.needsUpdate=r,Re.type=i}function et(e){l(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function tt(e){let t=e.target;t.removeEventListener(`dispose`,tt),nt(t)}function nt(e){rt(e),Y.remove(e)}function rt(e){let t=Y.get(e).programs;t!==void 0&&(t.forEach(function(e){Me.releaseProgram(e)}),e.isShaderMaterial&&Me.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);q.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ke.setup(i,r,s,n,c);let h,g=Ue;if(c!==null&&(h=Oe.get(c),g=We,g.setIndex(h)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*xe()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=Y.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function it(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),U===!0&&Le.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),T=Ie.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),j!==null&&j.updateLights(T.state.lightsArray),he=this.localClippingEnabled,U=Le.init(this.clippingPlanes,he),U===!0&&Le.setGlobalState(this.clippingPlanes,t),j!==null&&Re.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];it(o,n,t,e),r.add(o)}else it(i,n,t,e),r.add(i)}}),T=D.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Y.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let at=null;function ot(e){at&&at(e)}function st(){ut.stop()}function lt(){ut.start()}let ut=new Sn;ut.setAnimationLoop(ot),typeof self<`u`&&ut.setContext(self),this.setAnimationLoop=function(e){at=e,Xe.setAnimationLoop(e),e===null?ut.stop():ut.start()},Xe.addEventListener(`sessionstart`,st),Xe.addEventListener(`sessionend`,lt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){l(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=Xe.enabled===!0&&Xe.isPresenting===!0,r=O!==null&&(re===null||n)&&O.begin(k,re);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(t),t=Xe.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,re),T=Ie.get(e,D.length),T.init(t),T.state.textureUnits=X.getTextureUnits(),D.push(T),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):V.setFromProjectionMatrix(ge,Ce,t.reversedDepth),he=this.localClippingEnabled,U=Le.init(this.clippingPlanes,he),w=Pe.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&dt(e,t,-1/0,k.sortObjects)}dt(e,t,0,k.sortObjects),w.finish(),j!==null&&j.updateLights(T.state.lightsArray),k.sortObjects===!0&&w.sort(le,B),be=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,be&&ze.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),U===!0&&Le.beginShadows();let i=T.state.shadowsArray;if(Re.render(i,e,t),U===!0&&Le.endShadows(),(r&&O.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mt(n,r,e,i[t]);be&&ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ft(w,e,n,n.viewport)}}else r.length>0&&mt(n,r,e,t),be&&ze.render(e),ft(w,e,t)}re!==null&&ne===0&&(X.updateMultisampleRenderTarget(re),X.updateRenderTargetMipmap(re)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),Ke.resetDefaultState(),ie=-1,ae=null,D.pop(),D.length>0?(T=D[D.length-1],X.setTextureUnits(T.state.textureUnits),U===!0&&Le.setGlobalState(k.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,j!==null&&j.renderEnd()};function dt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:V;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=je.update(e),a=e.material;a.visible&&w.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:V;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=je.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,ve.z,s,t)}}else a.visible&&w.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dt(i[e],t,n,r)}function ft(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),U===!0&&Le.setGlobalState(k.clippingPlanes,n),r&&q.viewport(F.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function mt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new xt(1,1,{generateMipmaps:!0,type:e?ct:Te,minFilter:Ve,samples:Math.max(4,we.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let i=T.state.transmissionRenderTarget[r.id],o=r.viewport||F;i.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(i),k.getClearColor(se),L=k.getClearAlpha(),L<1&&k.setClearColor(0xffffff,.5),k.clear(),be&&ze.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),U===!0&&Le.setGlobalState(k.clippingPlanes,r),gt(e,n,r),X.updateMultisampleRenderTarget(i),X.updateRenderTargetMipmap(i),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(X.updateMultisampleRenderTarget(i),X.updateRenderTargetMipmap(i))}k.setRenderTarget(s,c,l),k.setClearColor(se,L),d!==void 0&&(r.viewport=d),k.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function vt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bt(e,t,n){t.isScene!==!0&&(t=ye);let r=Y.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Me.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Me.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=De.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Me.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,k),d=Me.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Le.uniform),wt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vt(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=Y.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=Y.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=ye),X.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=re===null?k.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Et.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=De.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Y.get(r),y=T.state.lights;if(U===!0&&(he===!0||e!==ae)){let t=e===ae&&r.id===ie;Le.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Le.numPlanes||v.numIntersection!==Le.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vt(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?St(r,t,i,s,h):bt(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,S,v));let w=!1,E=!1,D=!1,O=S.getUniforms(),A=v.uniforms;if(q.useProgram(S.program)&&(w=!0,E=!0,D=!0),r.id!==ie&&(ie=r.id,E=!0),w||ae!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(G,`projectionMatrix`,e.projectionMatrix),O.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(G,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&O.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(G,`sunShadowMap`,y.state.sunShadowMap,X),y.state.directionalShadowMap.length>0&&O.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,X),y.state.spotShadowMap.length>0&&O.setValue(G,`spotShadowMap`,y.state.spotShadowMap,X),y.state.pointShadowMap.length>0&&O.setValue(G,`pointShadowMap`,y.state.pointShadowMap,X)),i.isSkinnedMesh){O.setOptional(G,i,`bindMatrix`),O.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(G,`boneTexture`,e.boneTexture,X))}i.isBatchedMesh&&(O.setOptional(G,i,`batchingTexture`),O.setValue(G,`batchingTexture`,i._matricesTexture,X),O.setOptional(G,i,`batchingIdTexture`),O.setValue(G,`batchingIdTexture`,i._indirectTexture,X),O.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(G,`batchingColorTexture`,i._colorsTexture,X));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&He.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=Aa()),E){if(O.setValue(G,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&kt(A,D),a&&r.fog===!0&&Ne.refreshFogUniforms(A,a),Ne.refreshMaterialUniforms(A,r,z,R,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}pi.upload(G,Ct(v),A,X)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pi.upload(G,Ct(v),A,X),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(G,`center`,i.center),O.setValue(G,`modelViewMatrix`,i.modelViewMatrix),O.setValue(G,`normalMatrix`,i.normalMatrix),O.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];qe.update(n,S),qe.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(e,t,n){let r=Y.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Y.get(e.texture).__webglTexture=t,Y.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Y.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){re=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=Y.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),oe.copy(e.scissor),I=e.scissorTest,q.viewport(F),q.scissor(oe),q.setScissorTest(I),ie=-1;return}if(o.__webglFramebuffer===void 0)X.setupRenderTarget(e);else if(o.__hasExternalTextures)X.rebindTextures(e,Y.get(e.texture).__webglTexture,Y.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Y.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);X.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Y.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&X.useMultisampledRTT(e)===!1?Y.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),oe.copy(e.scissor),I=e.scissorTest}else F.copy(ue).multiplyScalar(z).floor(),oe.copy(de).multiplyScalar(z).floor(),I=fe;if(n!==0&&(r=M),q.bindFramebuffer(G.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(F),q.scissor(oe),q.setScissorTest(I),i){let r=Y.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Y.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Y.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function jt(e){let t=Y.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){l(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(G.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1){l(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){l(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,Ge.convert(c),Ge.convert(u),a)}finally{let e=re===null?null:Y.get(re).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,Ge.convert(l),Ge.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=re===null?null:Y.get(re).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ye(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;X.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ge.convert(t.format),_=Ge.convert(t.type),v;t.isData3DTexture?(X.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(X.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(X.setTexture2D(t,0),v=G.TEXTURE_2D),q.activeTexture(G.TEXTURE0),q.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(G.UNPACK_ROW_LENGTH),b=q.getParameter(G.UNPACK_IMAGE_HEIGHT),x=q.getParameter(G.UNPACK_SKIP_PIXELS),S=q.getParameter(G.UNPACK_SKIP_ROWS),C=q.getParameter(G.UNPACK_SKIP_IMAGES);q.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(G.UNPACK_SKIP_PIXELS,l),q.pixelStorei(G.UNPACK_SKIP_ROWS,u),q.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Y.get(e),r=Y.get(t),h=Y.get(n.__renderTarget),g=Y.get(r.__renderTarget);q.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Y.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Y.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Y.has(e)){let n=Y.get(e),r=Y.get(t);q.bindFramebuffer(G.READ_FRAMEBUFFER,ee),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(G.UNPACK_ROW_LENGTH,y),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(G.UNPACK_SKIP_PIXELS,x),q.pixelStorei(G.UNPACK_SKIP_ROWS,S),q.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){Y.get(e).__webglFramebuffer===void 0&&X.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?X.setTextureCube(e,0):e.isData3DTexture?X.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?X.setTexture2DArray(e,0):X.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){te=0,ne=0,re=null,q.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ce}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}},Ma=[[1,.66,.3],[1,.86,.62],[.78,.88,1],[1,.66,.3],[1,.9,.74],[1,.82,.58]],Na=e=>{let t=Math.sin(e*78.233+1.7)*43758.5453;return t-Math.floor(t)};function Pa({geo:e,height:t},{boxes:n,streets:r,walk:i}){let a=[],o=(e,t,n,r)=>a.push([e,t,n,r]);for(let e=0,r=0;e<n.length;e+=7,r++){if(Na(r)>.62)continue;let[i,a,s,c,l,u]=n.slice(e,e+6),d=Na(r+.3)>.5?1:-1,f=(Na(r+.6)-.5)*l,p=i+s*f-c*d*(u+.5),m=a+c*f+s*d*(u+.5);o(p,Math.max(t(p,m),0)+2.5,m,Na(r+.9)>.8?2:Na(r+.9)>.4?0:1)}Bt(r,(n,r,i)=>{let a=Gt(e.island.border,n,r);o(n,Math.max(t(n,r),0)+7,r,(Na(i+.7)<(a?.5:.45)?3:a?5:4)|8)});for(let{x:e,z:n}of Ht(i))o(e,Math.max(t(e,n),0)+3.8,n,12);let s=e.near,c=(e,t)=>e>s.rect.x0+20&&e<s.rect.x1-20&&t>s.rect.z0+20&&t<s.rect.z1-20;a.forEach((n,r)=>{let[i,,a]=n;if(!(t(i,a)>22||Na(r+.2)>.5))for(let t=0;t<6.28;t+=.785){let r=i+Math.cos(t)*130,o=a+Math.sin(t)*130;if((c(r,o)?s.offshore(r,o):e.far.offshore(r,o))>0){n[3]|=16;return}}}),a.sort((e,t)=>e[0]-t[0]);let l=a.map(e=>Math.round(e[0]*1.5));return Int16Array.from([...l.map((e,t)=>t?e-l[t-1]:e),...a.map(e=>Math.round(e[1]*10)),...a.map(e=>Math.round(e[2]*1.5)),...a.map(e=>e[3])])}function Fa(e){let t=new Int16Array(e),n=t.length/4,r=new Float32Array(n*3);for(let e=0,i=0;e<n;e++)i+=t[e],r[e*3]=i/1.5,r[e*3+1]=t[n+e]/10,r[e*3+2]=t[2*n+e]/1.5;return{n,at:r,kind:t.subarray(3*n)}}var Ia=new URL(`bark-n-DigkTiEe.webp`,import.meta.url).href,La=new URL(`bark-CHC6a7nC.webp`,import.meta.url).href,Ra=new URL(`canopy-DMUJFZs0.webp`,import.meta.url).href,za=new URL(`cumulus-B3dfSHaR.webp`,import.meta.url).href,Ba=new URL(`detail-DdmRSdVz.webp`,import.meta.url).href,Va=new URL(`env-CwgK2B60.webp`,import.meta.url).href,Ha=new URL(`facade-m-DL5udF8y.webp`,import.meta.url).href,Ua=new URL(`facade-n-QIzLe2I7.webp`,import.meta.url).href,Wa=new URL(`facade-CXHsM0NO.webp`,import.meta.url).href,Ga=new URL(`sand-DmWvCWXB.webp`,import.meta.url).href,Ka=new URL(`sky-DT482un8.webp`,import.meta.url).href,qa=new URL(`veg-MW5Bo0XL.webp`,import.meta.url).href,Ja=new URL(`water-BthntCWC.webp`,import.meta.url).href,Ya=new URL(`waves-BmuSg3mA.webp`,import.meta.url).href;function Xa(e){let t=new Map,n=new Map,r=e.clone();return Za(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Za(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Za(e.children[r],t.children[r],n)}var Qa=class extends jt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ao(e)}),this.register(function(e){return new oo(e)}),this.register(function(e){return new so(e)}),this.register(function(e){return new _o(e)}),this.register(function(e){return new vo(e)}),this.register(function(e){return new yo(e)}),this.register(function(e){return new lo(e)}),this.register(function(e){return new uo(e)}),this.register(function(e){return new fo(e)}),this.register(function(e){return new po(e)}),this.register(function(e){return new io(e)}),this.register(function(e){return new mo(e)}),this.register(function(e){return new co(e)}),this.register(function(e){return new go(e)}),this.register(function(e){return new ho(e)}),this.register(function(e){return new no(e)}),this.register(function(e){return new bo(e,to.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new bo(e,to.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new xo(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=X.extractUrlBase(e);a=X.resolveURL(t,this.path)}else a=X.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Mt(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===So){try{a[to.KHR_BINARY_GLTF]=new To(e)}catch(e){r&&r(e);return}i=JSON.parse(a[to.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Zo(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case to.KHR_MATERIALS_UNLIT:a[t]=new ro;break;case to.KHR_DRACO_MESH_COMPRESSION:a[t]=new Eo(i,this.dracoLoader);break;case to.KHR_TEXTURE_TRANSFORM:a[t]=new Do;break;case to.KHR_MESH_QUANTIZATION:a[t]=new Oo;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function $a(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function eo(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var to={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},no=class{constructor(e){this.parser=e,this.name=to.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,r=`light:`+e,i=t.cache.get(r);if(i)return i;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],s,c=new J(0xffffff);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],we);let l=o.range===void 0?0:o.range;switch(o.type){case`directional`:s=new ne(c),s.target.position.set(0,0,-1),s.add(s.target);break;case`point`:s=new me(c),s.distance=l;break;case`spot`:s=new n(c),s.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,s.angle=o.spot.outerConeAngle,s.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return s.position.set(0,0,0),Uo(s,o),o.intensity!==void 0&&(s.intensity=o.intensity),s.name=t.createUniqueName(o.name||`light_`+e),i=Promise.resolve(s),t.cache.add(r,i),i}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ro=class{constructor(){this.name=to.KHR_MATERIALS_UNLIT}getMaterialType(){return g}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],we),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,pe))}return Promise.all(r)}},io=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ao=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ot(e,e)}return Promise.all(r)}},oo=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},so=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_DISPERSION}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},co=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},lo=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_SHEEN}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],we)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,pe)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},uo=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},fo=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_VOLUME}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],we),Promise.all(r)}},po=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_IOR}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},mo=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_SPECULAR}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],we),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,pe)),Promise.all(r)}},ho=class{constructor(e){this.parser=e,this.name=to.EXT_MATERIALS_BUMP}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},go=class{constructor(e){this.parser=e,this.name=to.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return eo(this.parser,e,this.name)===null?null:a}extendMaterialParams(e,t){let n=eo(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},_o=class{constructor(e){this.parser=e,this.name=to.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},vo=class{constructor(e){this.parser=e,this.name=to.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},yo=class{constructor(e){this.parser=e,this.name=to.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},bo=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},xo=class{constructor(e){this.name=to.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Mo.TRIANGLES&&e.mode!==Mo.TRIANGLE_STRIP&&e.mode!==Mo.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Tt,n=new Z,a=new ut,s=new Z(1,1,1),c=new _t(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new L(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new et,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new L(t.array,t.itemSize,t.normalized))}ee.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},So=`glTF`,Co=12,wo={JSON:0x4e4f534a,BIN:5130562},To=class{constructor(e){this.name=to.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==So)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Co,i=new DataView(e,Co),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===wo.JSON){let r=new Uint8Array(e,Co+a,t);this.content=n.decode(r)}else if(r===wo.BIN){let n=Co+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Eo=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=to.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Lo[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Lo[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=No[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,we,n)})})}},Do=class{constructor(){this.name=to.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Oo=class{constructor(){this.name=to.KHR_MESH_QUANTIZATION}},ko=class extends it{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Ao=new ut,jo=class extends ko{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Ao.fromArray(i).normalize().toArray(i),i}},Mo={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},No={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Po={9728:ie,9729:tt,9984:y,9985:ze,9986:se,9987:Ve},Fo={33071:kt,33648:te,10497:w},Io={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lo={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Ro={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},zo={CUBICSPLINE:void 0,LINEAR:Oe,STEP:mt},Bo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Vo(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new qe({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Ho(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Uo(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Wo(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Go(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Ko(e){let t,n=e.extensions&&e.extensions[to.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+qo(n.attributes):e.indices+`:`+qo(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+qo(e.targets[n]);return t}function qo(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Jo(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Yo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Xo=new Tt,Zo=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $a,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new gt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ve(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mt(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Ho(i,a,r),Uo(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[to.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(X.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Io[r.type],t=No[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new at(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Io[r.type],o=No[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ue(f,u/s),t.cache.add(n,c)),p=new Ee(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new at(f,a,d);if(r.sparse!==void 0){let t=Io.SCALAR,n=No[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new at(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Po[n.magFilter]||1006,t.minFilter=Po[n.minFilter]||1008,t.wrapS=Fo[n.wrapS]||1e3,t.wrapT=Fo[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Ne(e);t.needsUpdate=!0,n(t)}),t.load(X.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Uo(e,a),e.userData.mimeType=a.mimeType||Yo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[to.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[to.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[to.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new x,Ot.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new je,Ot.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return qe}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[to.KHR_MATERIALS_UNLIT]){let e=r[to.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],we),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,pe)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Bo.OPAQUE;if(l===Bo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Bo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==g&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new ot(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==g&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==g){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],we)}return i.emissiveTexture!==void 0&&a!==g&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,pe)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Uo(n,i),t.associations.set(n,{materials:e}),i.extensions&&Ho(r,n,i),n})}createUniqueName(e){let t=A.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[to.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return $o(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Ko(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[to.KHR_DRACO_MESH_COMPRESSION]?i(o):$o(new et,o,t),o.mode===Mo.TRIANGLE_STRIP?e=e.then(e=>Ut(e,1)):o.mode===Mo.TRIANGLE_FAN&&(e=e.then(e=>Ut(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Vo(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Mo.TRIANGLES||u.mode===Mo.TRIANGLE_STRIP||u.mode===Mo.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ye(l,f):new V(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Mo.LINES)d=new st(l,f);else if(u.mode===Mo.LINE_STRIP)d=new bt(l,f);else if(u.mode===Mo.LINE_LOOP)d=new Ie(l,f);else if(u.mode===Mo.POINTS)d=new _e(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Go(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Uo(d,i),u.extensions&&Ho(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Ho(r,c[0],i),c[0];let l=new O;i.extensions&&Ho(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new s(ue.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Nt(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Uo(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Tt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new G(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new De(i,void 0,l);return Uo(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Xo)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new Z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new vt:t.length>1?new O:t.length===1?t[0]:new ee,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Uo(o,i),i.extensions&&Ho(n,o,i),i.matrix!==void 0){let e=new Tt;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new O;n.name&&(i.name=r.createUniqueName(n.name)),Uo(i,n),n.extensions&&Ho(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Xa(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Ot||e instanceof Ne)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Ro[i.path]===Ro.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Ro[i.path]){case Ro.weights:l=T;break;case Ro.rotation:l=D;break;case Ro.translation:case Ro.scale:l=Re;break;default:l=n.itemSize===1?T:Re}let u=r.interpolation===void 0?Oe:zo[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Ro[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Jo(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof D?jo:ko)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qo(e,t,n){let r=t.attributes,i=new ke;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new Z(t[0],t[1],t[2]),new Z(a[0],a[1],a[2])),e.normalized){let t=Jo(No[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new Z,t=new Z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Jo(No[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new K;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function $o(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Lo[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Et.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Uo(e,t),Qo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Wo(e,t.targets,n)})}function es(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function ts(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var ns={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},rs={duration:.5,overwrite:!1,delay:0},is,as,os,ss=1e8,cs=1/ss,ls=Math.PI*2,us=ls/4,ds=0,fs=Math.sqrt,ps=Math.cos,ms=Math.sin,hs=function(e){return typeof e==`string`},gs=function(e){return typeof e==`function`},_s=function(e){return typeof e==`number`},vs=function(e){return e===void 0},ys=function(e){return typeof e==`object`},bs=function(e){return e!==!1},xs=function(){return typeof window<`u`},Ss=function(e){return gs(e)||hs(e)},Cs=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},ws=Array.isArray,Ts=/random\([^)]+\)/g,Es=/,\s*/g,Ds=/(?:-?\.?\d|\.)+/gi,Os=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,As=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,js=/[+-]=-?[.\d]+/,Ms=/[^,'"\[\]\s]+/gi,Ns=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ps,Fs,Is,Ls,Rs={},zs={},Bs,Vs=function(e){return(zs=yc(e,Rs))&&Ru},Hs=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},Us=function(e,t){return!t&&console.warn(e)},Ws=function(e,t){return e&&(Rs[e]=t)&&zs&&(zs[e]=t)||Rs},Gs=function(){return 0},Ks={suppressEvents:!0,isStart:!0,kill:!1},qs={suppressEvents:!0,kill:!1},Js={suppressEvents:!0},Ys={},Xs=[],Zs={},Qs,$s={},ec={},tc=30,nc=[],rc=``,ic=function(e){var t=e[0],n,r;if(ys(t)||gs(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=nc.length;r--&&!nc[r].targetTest(t););n=nc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Jl(e[r],n)))||e.splice(r,1);return e},ac=function(e){return e._gsap||ic(nl(e))[0]._gsap},oc=function(e,t,n){return(n=e[t])&&gs(n)?e[t]():vs(n)&&e.getAttribute&&e.getAttribute(t)||n},sc=function(e,t){return(e=e.split(`,`)).forEach(t)||e},cc=function(e){return Math.round(e*1e5)/1e5||0},lc=function(e){return Math.round(e*1e7)/1e7||0},uc=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},dc=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},fc=function(){var e=Xs.length,t=Xs.slice(0),n,r;for(Zs={},Xs.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},pc=function(e){return!!(e._initted||e._startAt||e.add)},mc=function(e,t,n,r){Xs.length&&!as&&fc(),e.render(t,n,r||!!(as&&t<0&&pc(e))),Xs.length&&!as&&fc()},hc=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(Ms).length<2?t:hs(e)?e.trim():e},gc=function(e){return e},_c=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},vc=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},yc=function(e,t){for(var n in t)e[n]=t[n];return e},bc=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=ys(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},xc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Sc=function(e){var t=e.parent||Ps,n=e.keyframes?vc(ws(e.keyframes)):_c;if(bs(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Cc=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},wc=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Tc=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Ec=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Dc=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Oc=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},kc=function(e,t,n,r){return e._startAt&&(as?e._startAt.revert(qs):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Ac=function e(t){return!t||t._ts&&e(t.parent)},jc=function(e){return e._repeat?Mc(e._tTime,e=e.duration()+e._rDelay)*e:0},Mc=function(e,t){var n=Math.floor(e=lc(e/t));return e&&n===e?n-1:n},Nc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Pc=function(e){return e._end=lc(e._start+(e._tDur/Math.abs(e._ts||e._rts||cs)||0))},Fc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=lc(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Pc(e),n._dirty||Dc(n,e)),e},Ic=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Nc(e.rawTime(),t),(!t._dur||Xc(0,t.totalDuration(),n)-t._tTime>cs)&&t.render(n,!0)),Dc(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-cs}},Lc=function(e,t,n,r){return t.parent&&Ec(t),t._start=lc((_s(n)?n:!n&&Vc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ps?qc(e,n,t):e._time)+t._delay),t._end=lc(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),wc(e,t,`_first`,`_last`,e._sort?`_start`:0),Vc(t)||(e._recent=t),r||Ic(e,t),e._ts<0&&Fc(e,e._tTime),e},Rc=function(e,t){return(Rs.ScrollTrigger||Hs(`scrollTrigger`,t))&&Rs.ScrollTrigger.create(t,e)},zc=function(e,t,n,r,i){if(ru(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!as&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Qs!==Pl.frame)return Xs.push(e),e._lazy=[i,r],1},Bc=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Vc=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Hc=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Bc(e)&&(e._initted||!Vc(e))||(e._ts<0||e._dp._ts<0)&&!Vc(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=Xc(0,e._tDur,t),l=Mc(s,o),e._yoyo&&l&1&&(a=1-a),l!==Mc(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||as||r||e._zTime===cs||!t&&e._zTime){if(!e._initted&&zc(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?cs:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&kc(e,t,n,!0),e._onUpdate&&!n&&yl(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&yl(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Ec(e,1),!n&&!as&&(yl(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Uc=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Wc=function(e,t,n,r){var i=e._repeat,a=lc(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:lc(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Fc(e,e._tTime=e._tDur*o),e.parent&&Pc(e),n||Dc(e.parent,e),e},Gc=function(e){return e instanceof Xl?Dc(e):Wc(e,e._dur)},Kc={_start:0,endTime:Gs,totalDuration:Gs},qc=function e(t,n,r){var i=t.labels,a=t._recent||Kc,o=t.duration()>=ss?a.endTime(!1):t._dur,s,c,l;return hs(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(ws(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Jc=function(e,t,n){var r=_s(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=bs(s.vars.inherit)&&s.parent;a.immediateRender=bs(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new uu(t[0],a,t[i+1])},Yc=function(e,t){return e||e===0?t(e):t},Xc=function(e,t,n){return n<e?e:n>t?t:n},Zc=function(e,t){return!hs(e)||!(t=Ns.exec(e))?``:t[1]},Qc=function(e,t,n){return Yc(n,function(n){return Xc(e,t,n)})},$c=[].slice,el=function(e,t){return e&&ys(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&ys(e[0]))&&!e.nodeType&&e!==Fs},tl=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return hs(e)&&!t||el(e,1)?(r=n).push.apply(r,nl(e)):n.push(e)})||n},nl=function(e,t,n){return os&&!t&&os.selector?os.selector(e):hs(e)&&!n&&(Is||!Fl())?$c.call((t||Ls).querySelectorAll(e),0):ws(e)?tl(e,n):el(e)?$c.call(e,0):e?[e]:[]},rl=function(e){return e=nl(e)[0]||Us(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return nl(t,n.querySelectorAll?n:n===e?Us(`Invalid scope`)||Ls.createElement(`div`):e)}},il=function(e){return e.sort(function(){return .5-Math.random()})},al=function(e){if(gs(e))return e;var t=ys(e)?e:{each:e},n=Ul(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return hs(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,ss])[1],!S){for(b=-ss;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===ss?0:s?f*u/S-.5:r/S|0,b=0,x=ss,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):fs(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&il(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=Zc(t.amount||t.each)||0,n=n&&f<0?Hl(n):n}return f=(p[e]-p.min)/p.max||0,lc(p.b+(n?n(f):f)*p.v)+p.u}},ol=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=lc(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(_s(n)?0:Zc(n))}},sl=function(e,t){var n=ws(e),r,i;return!n&&ys(e)&&(r=n=e.radius||ss,e.values?(e=nl(e.values),(i=!_s(e[0]))&&(r*=r)):e=ol(e.increment)),Yc(t,n?gs(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=ss,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||_s(t)?s:s+Zc(t)}:ol(e))},cl=function(e,t,n,r){return Yc(ws(e)?!t:n===!0?!!(n=0):!r,function(){return ws(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},ll=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},ul=function(e,t){return function(n){return e(parseFloat(n))+(t||Zc(n))}},dl=function(e,t,n){return gl(e,t,0,1,n)},fl=function(e,t,n){return Yc(n,function(n){return e[~~t(n)]})},pl=function e(t,n,r){var i=n-t;return ws(t)?fl(t,e(0,t.length),n):Yc(r,function(e){return(i+(e-t)%i)%i+t})},ml=function e(t,n,r){var i=n-t,a=i*2;return ws(t)?fl(t,e(0,t.length-1),n):Yc(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},hl=function(e){return e.replace(Ts,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Es);return cl(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},gl=function(e,t,n,r,i){var a=t-e,o=r-n;return Yc(i,function(t){return n+((t-e)/a*o||0)})},_l=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=hs(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(ws(t)&&!ws(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=yc(ws(t)?[]:{},t));if(!u){for(c in n)Ql.call(s,t,c,`get`,n[c]);a=function(e){return yu(e,s)||(o?t.p:t)}}}return Yc(r,a)},vl=function(e,t,n){var r=e.labels,i=ss,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},yl=function(e,t,n){var r=e.vars,i=r[t],a=os,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&Xs.length&&fc(),o&&(os=o),l=s?i.apply(c,s):i.call(c),os=a,l},bl=function(e){return Ec(e),e.scrollTrigger&&e.scrollTrigger.kill(!!as),e.progress()<1&&yl(e,`onInterrupt`),e},xl,Sl=[],Cl=function(e){if(e){if(e=!e.name&&e.default||e,xs()||e.headless){var t=e.name,n=gs(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Gs,render:yu,add:Ql,kill:xu,modifier:bu,rawVars:0},a={targetTest:0,get:0,getSetter:hu,aliases:{},register:0};if(Fl(),e!==r){if($s[t])return;_c(r,_c(xc(e,i),a)),yc(r.prototype,yc(i,xc(e,a))),$s[r.prop=t]=r,e.targetTest&&(nc.push(r),Ys[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Ws(t,r),e.register&&e.register(Ru,r,wu)}else Sl.push(e)}},wl=255,Tl={aqua:[0,wl,wl],lime:[0,wl,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,wl],navy:[0,0,128],white:[wl,wl,wl],olive:[128,128,0],yellow:[wl,wl,0],orange:[wl,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[wl,0,0],pink:[wl,192,203],cyan:[0,wl,wl],transparent:[wl,wl,wl,0]},El=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*wl+.5|0},Dl=function(e,t,n){var r=e?_s(e)?[e>>16,e>>8&wl,e&wl]:0:Tl.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Tl[e])r=Tl[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&wl,r&wl,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&wl,e&wl]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Ds),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=El(s+1/3,i,a),r[1]=El(s,i,a),r[2]=El(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Os),n&&r.length<4&&(r[3]=1),r}else r=e.match(Ds)||Tl.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/wl,a=r[1]/wl,o=r[2]/wl,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Ol=function(e){var t=[],n=[],r=-1;return e.split(Al).forEach(function(e){var i=e.match(ks)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},kl=function(e,t,n){var r=``,i=(e+r).match(Al),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Dl(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Ol(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Al,`1`).split(ks),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Al),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Al=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Tl)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),jl=/hsl[a]?\(/,Ml=function(e){var t=e.join(` `),n;if(Al.lastIndex=0,Al.test(t))return n=jl.test(t),e[1]=kl(e[1],n),e[0]=kl(e[0],n,Ol(e[1])),!0},Nl,Pl=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){Bs&&(!Is&&xs()&&(Fs=Is=window,Ls=Fs.document||{},Rs.gsap=Ru,(Fs.gsapVersions||(Fs.gsapVersions=[])).push(Ru.version),Vs(zs||Fs.GreenSockGlobals||!Fs.gsap&&Fs||{}),Sl.forEach(Cl)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Nl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Nl=0,l=Gs},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Fl(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),Fl=function(){return!Nl&&Pl.wake()},Il={},Ll=/^[\d.\-M][\d.\-,\s]/,Rl=/["']/g,zl=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Rl,``).trim():+c,r=s.substr(o+1).trim();return t},Bl=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Vl=function(e){var t=(e+``).split(`(`),n=Il[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[zl(t[1])]:Bl(e).split(`,`).map(hc)):Il._CE&&Ll.test(e)?Il._CE(``,e):n},Hl=function(e){return function(t){return 1-e(1-t)}},Ul=function(e,t){return e&&(gs(e)?e:Il[e]||Vl(e))||t},Wl=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return sc(e,function(e){for(var t in Il[e]=Rs[e]=i,Il[a=e.toLowerCase()]=n,i)Il[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=Il[e+`.`+t]=i[t]}),i},Gl=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Kl=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/ls*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*ms((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Gl(s);return a=ls/a,c.config=function(n,r){return e(t,n,r)},c},ql=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Gl(r);return i.config=function(n){return e(t,n)},i};sc(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Wl(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),Il.Linear.easeNone=Il.none=Il.Linear.easeIn,Wl(`Elastic`,Kl(`in`),Kl(`out`),Kl()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Wl(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Wl(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Wl(`Circ`,function(e){return-(fs(1-e*e)-1)}),Wl(`Sine`,function(e){return e===1?1:-ps(e*us)+1}),Wl(`Back`,ql(`in`),ql(`out`),ql()),Il.SteppedEase=Il.steps=Rs.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-cs;return function(e){return((r*Xc(0,a,e)|0)+i)*n}}},rs.ease=Il[`quad.out`],sc(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return rc+=e+`,`+e+`Params,`});var Jl=function(e,t){this.id=ds++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:oc,this.set=t?t.getSetter:hu},Yl=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Wc(this,+e.duration,1,1),this.data=e.data,os&&(this._ctx=os,os.data.push(this)),Nl||Pl.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Wc(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Fl(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Fc(this,e),!n._dp||n.parent||Ic(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Lc(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===cs||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),mc(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+jc(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+jc(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Mc(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-cs?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Nc(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-cs?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(Xc(-Math.abs(this._delay),i,n),t!==!1),Pc(this),Oc(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Fl(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==cs,r;if(n)for(this._tTime-=cs,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+cs){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=lc(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Lc(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(bs(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Nc(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=Js);var t=as;return as=e,pc(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),as=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Gc(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Gc(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(qc(this,e),bs(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,bs(t)),this._dur||(this._zTime=-cs),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-cs:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-cs,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-cs)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=gs(e)?e:gc,a=function(){var e=t.then;t.then=null,n&&n(),gs(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){bl(this)},e}();_c(Yl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-cs,_prom:0,_ps:!1,_rts:1});var Xl=function(e){ts(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=bs(t.sortChildren),Ps&&Lc(t.parent||Ps,es(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Rc(es(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Jc(0,arguments,this),this},n.from=function(e,t,n){return Jc(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Jc(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Sc(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new uu(e,t,qc(this,n),1),this},n.call=function(e,t,n){return Lc(this,uu.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new uu(e,n,qc(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Sc(n).immediateRender=bs(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Sc(r).immediateRender=bs(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:lc(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Ps&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=lc(o%f),o===i?(d=this._repeat,c=a):(_=lc(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Mc(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:lc(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&yl(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Uc(this,lc(r),lc(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(yl(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-cs);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||as&&pc(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-cs:cs);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-cs)._zTime=c>=r?1:-1,this._ts))return this._start=g,Pc(this),this.render(e,t,n);this._onUpdate&&!t&&yl(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Ec(this,1),t||e<0&&!r||!o&&!r&&i||(yl(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(_s(t)||(t=qc(this,t,e)),!(e instanceof Yl)){if(ws(e))return e.forEach(function(e){return n.add(e,t)}),this;if(hs(e))return this.addLabel(e,t);if(gs(e))e=uu.delayedCall(0,e);else return this}return this===e?this:Lc(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-ss);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof uu?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return hs(e)?this.removeLabel(e):gs(e)?this.killTweensOf(e):(e.parent===this&&Tc(this,e),e===this._recent&&(this._recent=this._last),Dc(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=lc(Pl.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=qc(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=uu.delayedCall(0,t||Gs,n);return r.data=`isPause`,this._hasPause=1,Lc(this,r,qc(this,e))},n.removePause=function(e){var t=this._first;for(e=qc(this,e);t;)t._start===e&&t.data===`isPause`&&Ec(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)tu!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=nl(e),i=this._first,a=_s(t),o;i;)i instanceof uu?dc(i._targets,r)&&(a?(!tu||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=qc(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=uu.to(n,_c({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||cs,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&Wc(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,_c({startAt:{time:qc(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),vl(this,qc(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),vl(this,qc(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+cs)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=lc(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Dc(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Dc(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=ss,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Lc(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=lc(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Wc(n,n===Ps&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Ps._ts&&(mc(Ps,Nc(e,Ps)),Qs=Pl.frame),Pl.frame>=tc){tc+=ns.autoSleep||120;var t=Ps._first;if((!t||!t._ts)&&ns.autoSleep&&Pl._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Pl.sleep()}}},t}(Yl);_c(Xl.prototype,{_lock:0,_hasPause:0,_forcing:0});var Zl=function(e,t,n,r,i,a,o){var s=new wu(this._pt,e,t,0,1,vu,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=hl(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(As)||[];u=As.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?uc(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=As.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(js.test(r)||g)&&(s.e=0),this._pt=s,s},Ql=function(e,t,n,r,i,a,o,s,c,l){gs(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?gs(u)?c?e[t.indexOf(`set`)||!gs(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=gs(u)?c?pu:fu:du,p;if(hs(r)&&(~r.indexOf(`random(`)&&(r=hl(r)),r.charAt(1)===`=`&&(p=uc(d,r)+(Zc(d)||0),(p||p===0)&&(r=p))),!l||d!==r||nu)return!isNaN(d*r)&&r!==``?(p=new wu(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?_u:gu,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Hs(t,r),Zl.call(this,e,t,d,r,f,s||ns.stringFilter,c))},$l=function(e,t,n,r,i){if(gs(e)&&(e=su(e,i,t,n,r)),!ys(e)||e.style&&e.nodeType||ws(e)||Cs(e))return hs(e)?su(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=su(e[o],i,t,n,r);return a},eu=function(e,t,n,r,i,a){var o,s,c,l;if($s[e]&&(o=new $s[e]).init(i,o.rawVars?t[e]:$l(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new wu(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==xl))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},tu,nu,ru=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!is,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,ee,N;if(!b||f&&a||(a=`none`),t._ease=Ul(a,rs.ease),t._rEase=x&&(Ul(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?ac(g[0]).harness:0,ee=k&&i[k.prop],S=xc(i,Ys),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?qs:Ks),h._lazy=0),o){if(Ec(t._startAt=uu.set(g,_c({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&bs(c),startAt:null,delay:0,onUpdate:l&&function(){return yl(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(as||!s&&!p)&&t._startAt.revert(qs),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=_c({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&bs(c),immediateRender:s,stagger:0,parent:_},S),ee&&(w[k.prop]=ee),Ec(t._startAt=uu.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(as?t._startAt.revert(qs):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,cs,cs);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&bs(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||ic(g)[C]._gsap,t._ptLookup[C]=j={},Zs[O.id]&&Xs.length&&fc(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,ee||S,t,M,v)!==!1&&(t._pt=T=new wu(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||ee)for(w in S)$s[w]&&(A=eu(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=Ql.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(tu=t,Ps.killTweensOf(E,j,t.globalTime(n)),N=!t.parent,tu=0),t._pt&&c&&(Zs[O.id]=1)}D&&Cu(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!N,f&&n<=0&&b.render(ss,!0,!0)},iu=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return nu=1,e.vars[t]=`+=0`,ru(e,o),nu=0,s?Us(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=cc(n)+Zc(u.e)),u.b&&(u.b=l.s+Zc(u.b))},au=function(e,t){var n=e[0]?ac(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=yc({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},ou=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(ws(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},su=function(e,t,n,r,i){return gs(e)?e.call(t,n,r,i):hs(e)&&~e.indexOf(`random(`)?hl(e):e},cu=rc+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,lu={};sc(cu+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return lu[e]=1}),cu=cu.split(`,`);var uu=function(e){ts(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Sc(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Ps,g=(ws(t)||Cs(t)?_s(t[0]):`length`in n)?[t]:nl(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?ic(g):Us(`GSAP target `+t+` not found. https://gsap.com`,!ns.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Ss(s)||Ss(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Xl({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=es(a),_._start=0,u||Ss(s)||Ss(c)){if(b=g.length,C=u&&al(u),ys(u))for(x in u)~cu.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=xc(n,lu),y.stagger=0,T&&(y.easeReverse=T),w&&yc(y,w),S=g[v],y.duration=+su(s,es(a),v,S,g),y.delay=(+su(c,es(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=Il.none;_.duration()?s=c=0:a.timeline=0}else if(f){Sc(_c(_.vars.defaults,{ease:`none`})),_._ease=Ul(f.ease||n.ease||`none`);var E=0,D,O,k;if(ws(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||ou(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!is&&(tu=es(a),Ps.killTweensOf(g),tu=0),Lc(h,es(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===lc(h._time)&&bs(l)&&Ac(es(a))&&h.data!==`nested`)&&(a._tTime=-cs,a.render(Math.max(0,-c)||0)),m&&Rc(es(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-cs&&!o?i:e<cs?0:e,c,l,u,d,f,p,m,h;if(!a)Hc(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=lc(s%d),s===i?(u=this._repeat,c=a):(f=lc(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Mc(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(lc(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(zc(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(yl(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&kc(this,e,t,n),yl(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&yl(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&kc(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Ec(this,1),!t&&(!o||r)&&(s||r||p)&&(yl(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Nl||Pl.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||ru(this,a),o=this._ease(a/this._dur),iu(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Fc(this,0),this.parent||wc(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?bl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!as),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,tu&&tu.vars.overwrite!==!0)._first||bl(this),this.parent&&n!==this.timeline.totalDuration()&&Wc(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?nl(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Cc(r,i))return t===`all`&&(this._pt=0),bl(this);for(s=this._op=this._op||[],t!==`all`&&(hs(t)&&(d={},sc(t,function(e){return d[e]=1}),t=d),t=au(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||Tc(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&bl(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Jc(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Jc(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Ps.killTweensOf(e,t,n)},t}(Yl);_c(uu.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),sc(`staggerTo,staggerFrom,staggerFromTo`,function(e){uu[e]=function(){var t=new Xl,n=$c.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var du=function(e,t,n){return e[t]=n},fu=function(e,t,n){return e[t](n)},pu=function(e,t,n,r){return e[t](r.fp,n)},mu=function(e,t,n){return e.setAttribute(t,n)},hu=function(e,t){return gs(e[t])?fu:vs(e[t])&&e.setAttribute?mu:du},gu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},_u=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},vu=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},yu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},bu=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},xu=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Tc(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Su=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Cu=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},wu=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||gu,this.d=o||this,this.set=s||du,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Su,this.m=e,this.mt=n,this.tween=t},e}();sc(rc+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return Ys[e]=1}),Rs.TweenMax=Rs.TweenLite=uu,Rs.TimelineLite=Rs.TimelineMax=Xl,Ps=new Xl({sortChildren:!1,defaults:rs,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),ns.stringFilter=Ml;var Tu=[],Eu={},Du=[],Ou=0,ku=0,Au=function(e){return(Eu[e]||Du).map(function(e){return e()})},ju=function(){var e=Date.now(),t=[];e-Ou>2&&(Au(`matchMediaInit`),Tu.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Fs.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Au(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ou=e,Au(`matchMedia`))},Mu=function(){function e(e,t){this.selector=t&&rl(t),this.data=[],this._r=[],this.isReverted=!1,this.id=ku++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){gs(e)&&(n=t,t=e,e=gs);var r=this,i=function(){var e=os,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=rl(n)),os=r,a=t.apply(r,arguments),gs(a)&&r._r.push(a),os=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===gs?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=os;os=null,e(this),os=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof uu&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Xl?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof uu)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Tu.length;r--;)Tu[r].id===this.id&&Tu.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(ju):e.removeEventListener(`change`,ju)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),Nu=function(){function e(e){this.contexts=[],this.scope=e,os&&os.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){ys(e)||(e={matches:e});var r=new Mu(0,n||this.scope),i=r.conditions={},a,o,s;for(o in os&&!r.selector&&(r.selector=os.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Fs.matchMedia(e[o]),a&&(Tu.indexOf(r)<0&&Tu.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(ju):a.addEventListener(`change`,ju),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Pu={registerPlugin:function(){[...arguments].forEach(function(e){return Cl(e)})},timeline:function(e){return new Xl(e)},getTweensOf:function(e,t){return Ps.getTweensOf(e,t)},getProperty:function(e,t,n,r){hs(e)&&(e=nl(e)[0]);var i=ac(e||{}).get,a=n?gc:hc;return n===`native`&&(n=``),e&&(t?a(($s[t]&&$s[t].get||i)(e,t,n,r)):function(t,n,r){return a(($s[t]&&$s[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=nl(e),e.length>1){var r=e.map(function(e){return Ru.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=$s[t],o=ac(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;xl._pt=0,r.init(e,n?t+n:t,xl,0,[e]),r.render(1,r),xl._pt&&yu(1,xl)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Ru.to(e,_c((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Ps.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ul(e.ease,rs.ease)),bc(rs,e||{})},config:function(e){return bc(ns,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!$s[e]&&!Rs[e]&&Us(t+` effect requires `+e+` plugin.`)}),ec[t]=function(e,t,r){return n(nl(e),_c(t||{},i),r)},a&&(Xl.prototype[t]=function(e,n,r){return this.add(ec[t](e,ys(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){Il[e]=Ul(t)},parseEase:function(e,t){return arguments.length?Ul(e,t):Il},getById:function(e){return Ps.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Xl(e),r,i;for(n.smoothChildTiming=bs(e.smoothChildTiming),Ps.remove(n),n._dp=0,n._time=n._tTime=Ps._time,r=Ps._first;r;)i=r._next,(t||!(!r._dur&&r instanceof uu&&r.vars.onComplete===r._targets[0]))&&Lc(n,r,r._start-r._delay),r=i;return Lc(Ps,n,0),n},context:function(e,t){return e?new Mu(e,t):os},matchMedia:function(e){return new Nu(e)},matchMediaRefresh:function(){return Tu.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ju()},addEventListener:function(e,t){var n=Eu[e]||(Eu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Eu[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:pl,wrapYoyo:ml,distribute:al,random:cl,snap:sl,normalize:dl,getUnit:Zc,clamp:Qc,splitColor:Dl,toArray:nl,selector:rl,mapRange:gl,pipe:ll,unitize:ul,interpolate:_l,shuffle:il},install:Vs,effects:ec,ticker:Pl,updateRoot:Xl.updateRoot,plugins:$s,globalTimeline:Ps,core:{PropTween:wu,globals:Ws,Tween:uu,Timeline:Xl,Animation:Yl,getCache:ac,_removeLinkedListItem:Tc,reverting:function(){return as},context:function(e){return e&&os&&(os.data.push(e),e._ctx=os),os},suppressOverwrites:function(e){return is=e}}};sc(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Pu[e]=uu[e]}),Pl.add(Xl.updateRoot),xl=Pu.to({},{duration:0});var Fu=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Iu=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Fu(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Lu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(hs(n)&&(r={},sc(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Iu(e,n)}}}},Ru=Pu.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)as?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Lu(`roundProps`,ol),Lu(`modifiers`),Lu(`snap`,sl))||Pu;uu.version=Xl.version=Ru.version=`3.15.1`,Bs=1,xs()&&Fl(),Il.Power0,Il.Power1,Il.Power2,Il.Power3,Il.Power4,Il.Linear,Il.Quad,Il.Cubic,Il.Quart,Il.Quint,Il.Strong,Il.Elastic,Il.Back,Il.SteppedEase,Il.Bounce,Il.Sine,Il.Expo,Il.Circ;var zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku=function(){return typeof window<`u`},qu={},Ju=180/Math.PI,Yu=Math.PI/180,Xu=Math.atan2,Zu=1e8,Qu=/([A-Z])/g,$u=/(left|right|width|margin|padding|x)/i,ed=/[\s,\(]\S/,td={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},nd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},rd=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},id=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ad=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},od=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},sd=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},cd=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},ld=function(e,t,n){return e.style[t]=n},ud=function(e,t,n){return e.style.setProperty(t,n)},dd=function(e,t,n){return e._gsap[t]=n},fd=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},pd=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},md=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},hd=`transform`,gd=hd+`Origin`,_d=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in qu&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=td[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Id(i,e)}):this.tfm[t]=o.x?o[t]:Id(i,t),t===gd&&(this.tfm.zOrigin=o.zOrigin);else return td.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(hd)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(gd,n,``)),t=hd}(a||n)&&this.props.push(t,n,a[t])},vd=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},yd=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Qu,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Gu(),i&&i.isStart||n[hd]||(vd(n),r.zOrigin&&n[gd]&&(n[gd]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},bd=function(e,t){var n={target:e,props:[],revert:yd,save:_d};return e._gsap||Ru.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},xd,Sd=function(e,t){var n=Bu.createElementNS?Bu.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Bu.createElement(e);return n&&n.style?n:Bu.createElement(e)},Cd=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Qu,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Td(n)||n,1)||``},wd=`O,Moz,ms,Ms,Webkit`.split(`,`),Td=function(e,t,n){var r=(t||Uu).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(wd[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?wd[i]:``)+e},Ed=function(){Ku()&&window.document&&(zu=window,Bu=zu.document,Vu=Bu.documentElement,Uu=Sd(`div`)||{style:{}},Sd(`div`),hd=Td(hd),gd=hd+`Origin`,Uu.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,xd=!!Td(`perspective`),Gu=Ru.core.reverting,Hu=1)},Dd=function(e){var t=e.ownerSVGElement,n=Sd(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Vu.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Vu.removeChild(n),i},Od=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},kd=function(e){var t,n;try{t=e.getBBox()}catch{t=Dd(e),n=1}return t&&(t.width||t.height)||n||(t=Dd(e)),t&&!t.width&&!t.x&&!t.y?{x:+Od(e,[`x`,`cx`,`x1`])||0,y:+Od(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Ad=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!kd(e))},jd=function(e,t){if(t){var n=e.style,r;t in qu&&t!==gd&&(t=hd),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Qu,`-$1`).toLowerCase())):n.removeAttribute(t)}},Md=function(e,t,n,r,i,a){var o=new wu(e._pt,t,n,0,1,a?cd:sd);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Nd={deg:1,rad:1,turn:1},Pd={grid:1,flex:1},Fd=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Uu.style,c=$u.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Nd[i]||Nd[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Ad(t),(p||o===`%`)&&(qu[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],cc(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==Bu&&h.appendChild||(h=Bu.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Pl.time&&!g.uncache)return cc(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:jd(t,n)}else(p||o===`%`)&&!Pd[Cd(h,`display`)]&&(s.position=Cd(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Uu),m=Uu[u],h.removeChild(Uu),s.position=`absolute`;return c&&p&&(g=ac(h),g.time=Pl.time,g.width=h[u]),cc(f?m*a/d:m&&a?d/m*a:0)},Id=function(e,t,n,r){var i;return Hu||Ed(),t in td&&t!==`transform`&&(t=td[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),qu[t]&&t!==`transform`?(i=Jd(e,r),i=t===`transformOrigin`?i.svg?i.origin:Yd(Cd(e,gd))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Vd[t]&&Vd[t](e,t,n)||Cd(e,t)||oc(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Fd(e,t,i,n)+n:i},Ld=function(e,t,n,r){if(!n||n===`none`){var i=Td(t,e,1),a=i&&Cd(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Cd(e,`borderTopColor`))}var o=new wu(this._pt,e.style,t,0,1,vu),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Cd(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Cd(e,t)||r,m?e.style[t]=m:jd(e,t)),l=[n,r],Ml(l),n=l[0],r=l[1],d=n.match(ks)||[],b=r.match(ks)||[],b.length){for(;u=ks.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=uc(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=ks.lastIndex-v.length,v||(v=v||ns.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Fd(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?cd:sd;return js.test(r)&&(o.e=0),this._pt=o,o},Rd={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},zd=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Rd[n]||n,t[1]=Rd[r]||r,t.join(` `)},Bd=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],qu[o]&&(s=1,o=o===`transformOrigin`?gd:hd),jd(n,o);s&&(jd(n,hd),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,Jd(n,1),a.uncache=1,vd(r)))}},Vd={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new wu(e._pt,t,n,0,0,Bd);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Hd=[1,0,0,1,0,0],Ud={},Wd=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Gd=function(e){var t=Cd(e,hd);return Wd(t)?Hd:t.substr(7).match(Os).map(cc)},Kd=function(e,t){var n=e._gsap||ac(e),r=e.style,i=Gd(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Hd:i):(i===Hd&&!e.offsetParent&&e!==Vu&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,Vu.appendChild(e)),i=Gd(e),s?r.display=s:jd(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Vu.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},qd=function(e,t,n,r,i,a){var o=e._gsap,s=i||Kd(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Hd&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=kd(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[gd]=`0px 0px`,a&&(Md(a,o,`xOrigin`,c,y),Md(a,o,`yOrigin`,l,b),Md(a,o,`xOffset`,u,o.xOffset),Md(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},Jd=function(e,t){var n=e._gsap||new Jl(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Cd(e,gd)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,ee,N,P,te,ne,re,ie,ae;return n.svg=!!(e.getCTM&&Ad(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[hd]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[hd]===`none`?``:s[hd])),r.scale=r.rotate=r.translate=`none`),S=Kd(e,n.svg),n.svg&&(n.uncache?(ee=e.getBBox(),c=n.xOrigin-ee.x+`px `+(n.yOrigin-ee.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),qd(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Hd&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?Xu(D,E)*Ju:0,_=O||k?Xu(O,k)*Ju+m:0,_&&(p*=Math.abs(Math.cos(_*Yu))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(ae=S[6],re=S[7],P=S[8],te=S[9],ne=S[10],ie=S[11],l=S[12],u=S[13],d=S[14],C=Xu(ae,ne),h=C*Ju,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+P*T,ee=j*w+te*T,N=ae*w+ne*T,P=A*-T+P*w,te=j*-T+te*w,ne=ae*-T+ne*w,ie=re*-T+ie*w,A=M,j=ee,ae=N),C=Xu(-O,ne),g=C*Ju,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-P*T,ee=D*w-te*T,N=O*w-ne*T,ie=k*T+ie*w,E=M,D=ee,O=N),C=Xu(D,E),m=C*Ju,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,ee=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=ee),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=cc(Math.sqrt(E*E+D*D+O*O)),p=cc(Math.sqrt(j*j+ae*ae)),C=Xu(A,j),_=Math.abs(C)>2e-4?C*Ju:0,y=ie?1/(ie<0?-ie:ie):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Wd(Cd(e,hd)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=cc(f),n.scaleY=cc(p),n.rotation=cc(m)+o,n.rotationX=cc(h)+o,n.rotationY=cc(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[gd]=Yd(c)),n.xOffset=n.yOffset=0,n.force3D=ns.force3D,n.renderTransform=n.svg?nf:xd?tf:Zd,n.uncache=0,n},Yd=function(e){return(e=e.split(` `))[0]+` `+e[1]},Xd=function(e,t,n){var r=Zc(t);return cc(parseFloat(t)+parseFloat(Fd(e,`x`,n+`px`,r)))+r},Zd=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,tf(e,t)},Qd=`0deg`,$d=`0px`,ef=`) `,tf=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Qd||l!==Qd)){var x=parseFloat(l)*Yu,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Yu,w=Math.cos(x),a=Xd(_,a,S*w*-v),o=Xd(_,o,-Math.sin(x)*-v),s=Xd(_,s,C*w*-v+v)}h!==$d&&(y+=`perspective(`+h+ef),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==$d||o!==$d||s!==$d)&&(y+=s!==$d||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+ef),c!==Qd&&(y+=`rotate(`+c+ef),l!==Qd&&(y+=`rotateY(`+l+ef),u!==Qd&&(y+=`rotateX(`+u+ef),(d!==Qd||f!==Qd)&&(y+=`skew(`+d+`, `+f+ef),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+ef),_.style[hd]=y||`translate(0, 0)`},nf=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Yu,c*=Yu,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Yu,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=cc(b),x=cc(x),S=cc(S),C=cc(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Fd(f,`x`,a,`px`),y=Fd(f,`y`,o,`px`)),(p||m||h||g)&&(v=cc(v+p-(p*b+m*S)+h),y=cc(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=cc(v+r/100*w.width),y=cc(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[hd]=w)},rf=function(e,t,n,r,i){var a=360,o=hs(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?Ju:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Zu)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Zu)%a-~~(s/a)*a)),e._pt=u=new wu(e._pt,t,n,r,s,rd),u.e=c,u.u=`deg`,e._props.push(n),u},af=function(e,t){for(var n in t)e[n]=t[n];return e},of=function(e,t,n){var r=af({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[hd]=t,o=Jd(n,1),jd(n,hd),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[hd],a[hd]=t,o=Jd(n,1),a[hd]=c),qu)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=Zc(c),p=Zc(l),u=f===p?parseFloat(c):Fd(n,s,c,p),d=parseFloat(l),e._pt=new wu(e._pt,o,s,u,d-u,nd),e._pt.u=p||0,e._props.push(s));af(o,r)};sc(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Vd[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Id(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var sf={name:`css`,register:Ed,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Hu||Ed(),this.styles=this.styles||bd(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!($s[m]&&eu(m,t,n,r,e,i)))){if(f=typeof l,p=Vd[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=hl(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Al.lastIndex=0,Al.test(c)||(h=Zc(c),g=Zc(l),g?h!==g&&(c=Fd(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],hs(c)&&~c.indexOf(`random(`)&&(c=hl(c)),Zc(c+``)||c===`auto`||(c+=ns.units[m]||Zc(Id(e,m))||``),(c+``).charAt(1)===`=`&&(c=Id(e,m))):c=Id(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in td&&(m===`autoAlpha`&&(d===1&&Id(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Md(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=td[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in qu){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Cd(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Cd(e,`perspective`),T?e.style.perspective=T:jd(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Jd(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new wu(this._pt,o,hd,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new wu(this._pt,b,`scaleY`,b.scaleY,(_?uc(b.scaleY,_+u):u)-b.scaleY||0,nd),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(gd,0,o[gd]),l=zd(l),b.svg?qd(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Md(this,b,`zOrigin`,b.zOrigin,g),Md(this,o,m,Yd(c),Yd(l)));continue}else if(m===`svgOrigin`){qd(e,l,1,x,0,this);continue}else if(m in Ud){rf(this,b,m,d,_?uc(d,_+l):l);continue}else if(m===`smoothOrigin`){Md(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){of(this,l,e);continue}}else m in o||(m=Td(m)||m);if(v||(u||u===0)&&(d||d===0)&&!ed.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=Zc(l)||(m in ns.units?ns.units[m]:h),h!==g&&(d=Fd(e,m,c,g)),this._pt=new wu(this._pt,v?b:o,m,d,(_?uc(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?od:nd),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=ad):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=id);else if(m in o)Ld.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Hs(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Cu(this)},render:function(e,t){if(t.tween._time||!Gu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Id,aliases:td,getSetter:function(e,t,n){var r=td[t];return r&&r.indexOf(`,`)<0&&(t=r),t in qu&&t!==gd&&(e._gsap.x||Id(e,`x`))?n&&Wu===n?t===`scale`?fd:dd:(Wu=n||{})&&(t===`scale`?pd:md):e.style&&!vs(e.style[t])?ld:~t.indexOf(`-`)?ud:hu(e,t)},core:{_removeProperty:jd,_getMatrix:Kd}};Ru.utils.checkPrefix=Td,Ru.core.getStyleSaver=bd,(function(e,t,n,r){var i=sc(e+`,`+t+`,`+n,function(e){qu[e]=1});sc(t,function(e){ns.units[e]=`deg`,Ud[e]=1}),td[i[13]]=e+`,`+t,sc(r,function(e){var t=e.split(`:`);td[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),sc(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){ns.units[e]=`px`}),Ru.registerPlugin(sf);var cf=Ru.registerPlugin(sf)||Ru;cf.core.Tween;function lf(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function uf(e,t,n){return t&&lf(e.prototype,t),n&&lf(e,n),e}var df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf=function(){return df||typeof window<`u`&&(df=window.gsap)&&df.registerPlugin&&df},Tf=1,Ef=[],Df=[],Of=[],kf=Date.now,Af=function(e,t){return t},jf=function(){var e=yf.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Df),r.push.apply(r,Of),Df=n,Of=r,Af=function(e,n){return t[e](n)}},Mf=function(e,t){return~Of.indexOf(e)&&Of[Of.indexOf(e)+1][t]},Nf=function(e){return!!~bf.indexOf(e)},Pf=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},Ff=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},If=`scrollLeft`,Lf=`scrollTop`,Rf=function(){return xf&&xf.isPressed||Df.cache++},zf=function(e,t){var n=function n(r){if(r||r===0){Tf&&pf.history.scrollRestoration!==`manual`&&(pf.history.scrollRestoration=`manual`);var i=xf&&xf.isPressed;r=n.v=Math.round(r)||(xf&&xf.iOS?1:0),e(r),n.cacheID=Df.cache,i&&Af(`ss`,r)}else(t||Df.cache!==n.cacheID||Af(`ref`))&&(n.cacheID=Df.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},Bf={s:If,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:zf(function(e){return arguments.length?pf.scrollTo(e,Vf.sc()):pf.pageXOffset||mf[If]||hf[If]||gf[If]||0})},Vf={s:Lf,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:Bf,sc:zf(function(e){return arguments.length?pf.scrollTo(Bf.sc(),e):pf.pageYOffset||mf[Lf]||hf[Lf]||gf[Lf]||0})},Hf=function(e,t){return(t&&t._ctx&&t._ctx.selector||df.utils.toArray)(e)[0]||(typeof e==`string`&&df.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},Uf=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Wf=function(e,t){var n=t.s,r=t.sc;Nf(e)&&(e=mf.scrollingElement||hf);var i=Df.indexOf(e),a=r===Vf.sc?1:2;!~i&&(i=Df.push(e)-1),Df[i+a]||Pf(e,`scroll`,Rf);var o=Df[i+a],s=o||(Df[i+a]=zf(Mf(e,n),!0)||(Nf(e)?r:zf(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=df.getProperty(e,`scrollBehavior`)===`smooth`),s},Gf=function(e,t,n){var r=e,i=e,a=kf(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=kf();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=kf();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},Kf=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},qf=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Jf=function(){yf=df.core.globals().ScrollTrigger,yf&&yf.core&&jf()},Yf=function(e){return df=e||wf(),!ff&&df&&typeof document<`u`&&document.body&&(pf=window,mf=document,hf=mf.documentElement,gf=mf.body,bf=[pf,mf,hf,gf],df.utils.clamp,Cf=df.core.context||function(){},vf=`onpointerenter`in gf?`pointer`:`mouse`,_f=Xf.isTouch=pf.matchMedia&&pf.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in pf||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Sf=Xf.eventTypes=(`ontouchstart`in hf?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in hf?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Tf=0},500),ff=1),yf||Jf(),ff};Bf.op=Vf,Df.cache=0;var Xf=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){ff||Yf(df)||console.warn(`Please gsap.registerPlugin(Observer)`),yf||Jf();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,ee=e.onGestureEnd,N=e.onWheel,P=e.onEnable,te=e.onDisable,ne=e.onClick,re=e.scrollSpeed,ie=e.capture,ae=e.allowClicks,F=e.lockAxis,oe=e.onLockAxis;this.target=i=Hf(i)||hf,this.vars=e,u&&=df.utils.toArray(u),t||=1e-9,n||=0,d||=1,re||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(pf.getComputedStyle(gf).lineHeight)||22;var I,se,L,ce,R,z,le,B=this,ue=0,de=0,fe=e.passive||!s&&e.passive!==!1,V=Wf(i,Bf),H=Wf(i,Vf),pe=V(),me=H(),U=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&Sf[0]===`pointerdown`,he=Nf(i),W=i.ownerDocument||mf,ge=[0,0,0],_e=[0,0,0],ve=0,ye=function(){return ve=kf()},be=function(e,t){return(B.event=e)&&u&&Uf(e.target,u)||t&&U&&e.pointerType!==`touch`||A&&A(e,t)},xe=function(){B._vx.reset(),B._vy.reset(),se.pause(),c&&c(B)},G=function(){var e=B.deltaX=qf(ge),n=B.deltaY=qf(_e),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(B,e,n,ge,_e),r&&(v&&B.deltaX>0&&v(B),y&&B.deltaX<0&&y(B),S&&S(B),T&&B.deltaX<0!=ue<0&&T(B),ue=B.deltaX,ge[0]=ge[1]=ge[2]=0),i&&(x&&B.deltaY>0&&x(B),b&&B.deltaY<0&&b(B),C&&C(B),E&&B.deltaY<0!=de<0&&E(B),de=B.deltaY,_e[0]=_e[1]=_e[2]=0),(ce||L)&&(k&&k(B),L&&=(p&&L===1&&p(B),h&&h(B),0),ce=!1),z&&!(z=!1)&&oe&&oe(B),R&&=(N(B),!1),I=0},K=function(e,t,n){ge[n]+=e,_e[n]+=t,B._vx.update(e),B._vy.update(t),o?I||=requestAnimationFrame(G):G()},Se=function(e,t){F&&!le&&(B.axis=le=Math.abs(e)>Math.abs(t)?`x`:`y`,z=!0),le!==`y`&&(ge[2]+=e,B._vx.update(e,!0)),le!==`x`&&(_e[2]+=t,B._vy.update(t,!0)),o?I||=requestAnimationFrame(G):G()},Ce=function(e){if(!be(e,1)){e=Kf(e,s);var t=e.clientX,r=e.clientY,i=t-B.x,a=r-B.y,o=B.isDragging;B.x=t,B.y=r,(o||(i||a)&&(Math.abs(B.startX-t)>=n||Math.abs(B.startY-r)>=n))&&(L||=o?2:1,o||(B.isDragging=!0),Se(i,a))}},we=B.onPress=function(e){be(e,1)||e&&e.button||(B.axis=le=null,se.pause(),B.isPressed=!0,e=Kf(e),ue=de=0,B.startX=B.x=e.clientX,B.startY=B.y=e.clientY,B._vx.reset(),B._vy.reset(),Pf(j?i:W,Sf[1],Ce,fe,!0),B.deltaX=B.deltaY=0,g&&g(B))},q=B.onRelease=function(e){if(!be(e,1)){Ff(j?i:W,Sf[1],Ce,!0);var t=!isNaN(B.y-B.startY),n=B.isDragging,r=n&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),a=Kf(e);!r&&t&&(B._vx.reset(),B._vy.reset(),s&&ae&&df.delayedCall(.08,function(){if(kf()-ve>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(W.createEvent){var t=W.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,pf,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,c&&n&&!j&&se.restart(!0),L&&G(),m&&n&&m(B),_&&_(B,r)}},Te=function(e){return e.touches&&e.touches.length>1&&(B.isGesturing=!0)&&M(e,B.isDragging)},Ee=function(){return(B.isGesturing=!1)||ee(B)},J=function(e){if(!be(e)){var t=V(),n=H();K((t-pe)*re,(n-me)*re,1),pe=t,me=n,c&&se.restart(!0)}},Y=function(e){if(!be(e)){e=Kf(e,s),N&&(R=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?pf.innerHeight:1)*d;K(e.deltaX*t,e.deltaY*t,0),c&&!j&&se.restart(!0)}},X=function(e){if(!be(e)){var t=e.clientX,n=e.clientY,r=t-B.x,i=n-B.y;B.x=t,B.y=n,ce=!0,c&&se.restart(!0),(r||i)&&Se(r,i)}},De=function(e){B.event=e,D(B)},Oe=function(e){B.event=e,O(B)},ke=function(e){return be(e)||Kf(e,s)&&ne(B)};se=B._dc=df.delayedCall(l||.25,xe).pause(),B.deltaX=B.deltaY=0,B._vx=Gf(0,50,!0),B._vy=Gf(0,50,!0),B.scrollX=V,B.scrollY=H,B.isDragging=B.isGesturing=B.isPressed=!1,Cf(this),B.enable=function(e){return B.isEnabled||(Pf(he?W:i,`scroll`,Rf),r.indexOf(`scroll`)>=0&&Pf(he?W:i,`scroll`,J,fe,ie),r.indexOf(`wheel`)>=0&&Pf(i,`wheel`,Y,fe,ie),(r.indexOf(`touch`)>=0&&_f||r.indexOf(`pointer`)>=0)&&(Pf(i,Sf[0],we,fe,ie),Pf(W,Sf[2],q),Pf(W,Sf[3],q),ae&&Pf(i,`click`,ye,!0,!0),ne&&Pf(i,`click`,ke),M&&Pf(W,`gesturestart`,Te),ee&&Pf(W,`gestureend`,Ee),D&&Pf(i,vf+`enter`,De),O&&Pf(i,vf+`leave`,Oe),k&&Pf(i,vf+`move`,X)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=ce=L=!1,B._vx.reset(),B._vy.reset(),pe=V(),me=H(),e&&e.type&&we(e),P&&P(B)),B},B.disable=function(){B.isEnabled&&(Ef.filter(function(e){return e!==B&&Nf(e.target)}).length||Ff(he?W:i,`scroll`,Rf),B.isPressed&&(B._vx.reset(),B._vy.reset(),Ff(j?i:W,Sf[1],Ce,!0)),Ff(he?W:i,`scroll`,J,ie),Ff(i,`wheel`,Y,ie),Ff(i,Sf[0],we,ie),Ff(W,Sf[2],q),Ff(W,Sf[3],q),Ff(i,`click`,ye,!0),Ff(i,`click`,ke),Ff(W,`gesturestart`,Te),Ff(W,`gestureend`,Ee),Ff(i,vf+`enter`,De),Ff(i,vf+`leave`,Oe),Ff(i,vf+`move`,X),B.isEnabled=B.isPressed=B.isDragging=!1,te&&te(B))},B.kill=B.revert=function(){B.disable();var e=Ef.indexOf(B);e>=0&&Ef.splice(e,1),xf===B&&(xf=0)},Ef.push(B),j&&Nf(i)&&(xf=B),B.enable(f)},uf(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();Xf.version=`3.15.1`,Xf.create=function(e){return new Xf(e)},Xf.register=Yf,Xf.getAll=function(){return Ef.slice()},Xf.getById=function(e){return Ef.filter(function(t){return t.vars.id===e})[0]},wf()&&df.registerPlugin(Xf);var Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap,jp=1,Mp=Date.now,Np=Mp(),Pp=0,Fp=0,Ip=function(e,t,n){var r=Qp(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},Lp=function(e,t){return t&&(!Qp(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},Rp=function e(){return Fp&&requestAnimationFrame(e)},zp=function(){return up=1},Bp=function(){return up=0},Vp=function(e){return e},Hp=function(e){return Math.round(e*1e5)/1e5||0},Up=function(){return typeof window<`u`},Wp=function(){return Zf||Up()&&(Zf=window.gsap)&&Zf.registerPlugin&&Zf},Gp=function(e){return!!~rp.indexOf(e)},Kp=function(e){return(e===`Height`?Dp:$f[`inner`+e])||tp[`client`+e]||np[`client`+e]},qp=function(e){return Mf(e,`getBoundingClientRect`)||(Gp(e)?function(){return bh.width=$f.innerWidth,bh.height=Dp,bh}:function(){return Cm(e)})},Jp=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=Mf(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?Kp(i):e[`client`+i])||0}},Yp=function(e,t){return!t||~Of.indexOf(e)?qp(e):function(){return bh}},Xp=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=Mf(e,n))?a()-qp(e)()[i]:Gp(e)?(tp[n]||np[n])-Kp(r):e[n]-e[`offset`+r])},Zp=function(e,t){for(var n=0;n<hp.length;n+=3)(!t||~t.indexOf(hp[n+1]))&&e(hp[n],hp[n+1],hp[n+2])},Qp=function(e){return typeof e==`string`},$p=function(e){return typeof e==`function`},em=function(e){return typeof e==`number`},tm=function(e){return typeof e==`object`},nm=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},rm=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},im=Math.abs,am=`left`,om=`top`,sm=`right`,cm=`bottom`,lm=`width`,um=`height`,dm=`Right`,fm=`Left`,pm=`Top`,mm=`Bottom`,hm=`padding`,gm=`margin`,_m=`Width`,vm=`Height`,ym=`px`,bm=function(e){return $f.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},xm=function(e){var t=bm(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},Sm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Cm=function(e,t){var n=t&&bm(e)[dp]!==`matrix(1, 0, 0, 1, 0, 0)`&&Zf.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},wm=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Tm=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Em=function(e){return function(t){return Zf.utils.snap(Tm(e),t)}},Dm=function(e){var t=Zf.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},Om=function(e){return function(t,n){return Dm(Tm(e))(t,n.direction)}},km=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},Am=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},jm=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Mm=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},Nm={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},Pm={toggleActions:`play`,anticipatePin:0},Fm={top:0,left:0,center:.5,bottom:1,right:1},Im=function(e,t){if(Qp(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Fm?Fm[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Lm=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=ep.createElement(`div`),m=Gp(n)||Mf(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?np:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===Vf?sm:cm)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],Rm(p,0,r,_),p},Rm=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+_m]=1,i[`border`+o+_m]=0,i[n.p]=t+`px`,Zf.set(e,i)},zm=[],Bm={},Vm,Hm=function(){return Mp()-Pp>34&&(Vm||=requestAnimationFrame(dh))},Um=function(){(!yp||!yp.isPressed||yp.startX>np.clientWidth)&&(Df.cache++,yp?Vm||=requestAnimationFrame(dh):dh(),Pp||Ym(`scrollStart`),Pp=Mp())},Wm=function(){Sp=$f.innerWidth,xp=$f.innerHeight},Gm=function(e){Df.cache++,(e===!0||!lp&&!vp&&!ep.fullscreenElement&&!ep.webkitFullscreenElement&&(!bp||Sp!==$f.innerWidth||Math.abs($f.innerHeight-xp)>$f.innerHeight*.25))&&ip.restart(!0)},Km={},qm=[],Jm=function e(){return jm(Dh,`scrollEnd`,e)||sh(!0)},Ym=function(e){return Km[e]&&Km[e].map(function(e){return e()})||qm},Xm=[],Zm=function(e){for(var t=0;t<Xm.length;t+=5)(!e||Xm[t+4]&&Xm[t+4].query===e)&&(Xm[t].style.cssText=Xm[t+1],Xm[t].getBBox&&Xm[t].setAttribute(`transform`,Xm[t+2]||``),Xm[t+3].uncache=1)},Qm=function(){Df.cache++,Df.forEach(function(e){return $p(e)&&(e.rec=e())})},$m=function(e,t){var n;for(fp=0;fp<zm.length;fp++)n=zm[fp],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Op=!0,t&&Zm(t),t||Ym(`revert`)},eh=function(e,t){Df.cache++,(t||!th)&&Df.forEach(function(e){return $p(e)&&e.cacheID++&&(e.rec=0)}),Qp(e)&&(Tp=e,$f.history.scrollRestoration!==e&&($f.history.scrollRestoration=e))},th,nh=0,rh,ih=function(){if(rh!==nh){var e=rh=nh;requestAnimationFrame(function(){return e===nh&&sh(!0)})}},ah=function(){np.appendChild(Ep),Dp=!yp&&Ep.offsetHeight||$f.innerHeight,np.removeChild(Ep)},oh=function(e){return ap(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},sh=function(e,t){if(tp=ep.documentElement,np=ep.body,rp=[$f,ep,tp,np],Pp&&!e&&!Op)Am(Dh,`scrollEnd`,Jm);else{ah(),th=Dh.isRefreshing=!0,Op||Qm();var n=Ym(`refreshInit`);gp&&Dh.sort(),t||$m(),Df.forEach(function(e){$p(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),zm.slice(0).forEach(function(e){return e.refresh()}),Op=!1,zm.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),kp=1,oh(!0),zm.forEach(function(e){var t=Xp(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),oh(!1),kp=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),Df.forEach(function(e){$p(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),eh(Tp,1),ip.pause(),nh++,th=2,dh(2),zm.forEach(function(e){return $p(e.vars.onRefresh)&&e.vars.onRefresh(e)}),th=Dh.isRefreshing=!1,Ym(`refresh`)}},ch=0,lh=1,uh,dh=function(e){if(e===2||!th&&!Op){Dh.isUpdating=!0,uh&&uh.update(0);var t=zm.length,n=Mp(),r=n-Np>=50,i=t&&zm[0].scroll();if(lh=ch>i?-1:1,th||(ch=i),r&&(Pp&&!up&&n-Pp>200&&(Pp=0,Ym(`scrollEnd`)),sp=Np,Np=n),lh<0){for(fp=t;fp-->0;)zm[fp]&&zm[fp].update(0,r);lh=1}else for(fp=0;fp<t;fp++)zm[fp]&&zm[fp].update(0,r);Dh.isUpdating=!1}Vm=0},fh=[am,om,cm,sm,gm+mm,gm+dm,gm+pm,gm+fm,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],ph=fh.concat([lm,um,`boxSizing`,`max`+_m,`max`+vm,`position`,gm,hm,hm+pm,hm+dm,hm+mm,hm+fm]),mh=function(e,t,n){_h(n);var r=e._gsap;if(r.spacerIsNative)_h(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},hh=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=fh.length,a=t.style,o=e.style,s;i--;)s=fh[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[cm]=o[sm]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[lm]=wm(e,Bf)+ym,a[um]=wm(e,Vf)+ym,a[hm]=o[gm]=o[om]=o[am]=`0`,_h(r),o[lm]=o[`max`+_m]=n[lm],o[um]=o[`max`+vm]=n[um],o[hm]=n[hm],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},gh=/([A-Z])/g,_h=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||Zf.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(gh,`-$1`).toLowerCase())}},vh=function(e){for(var t=ph.length,n=e.style,r=[],i=0;i<t;i++)r.push(ph[i],n[ph[i]]);return r.t=e,r},yh=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},bh={left:0,top:0},xh=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){$p(e)&&(e=e(s)),Qp(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?Im(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),em(e))f&&(e=Zf.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&Rm(o,n,r,!0);else{$p(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=Hf(t,s)||np,y=Cm(_)||{},y&&(y.left||y.top)||bm(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Cm(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=Im(v[0],y[r.d]),x=Im(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&Rm(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,Rm(a,C,r,w&&C>20||!w&&(u?Math.max(np[h],tp[h]):a.parentNode[h])<=C+1),u&&(c=Cm(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+ym))}return f&&_&&(h=Cm(_),f.seek(d),g=Cm(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},Sh=/(webkit|moz|length|cssText|inset)/i,Ch=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===np){for(a in e._stOrig=i.cssText,o=bm(e))!+a&&!Sh.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;Zf.core.getCache(e).uncache=1,t.appendChild(e)}},wh=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},Th=function(e,t,n){var r={};r[t.p]=`+=`+n,Zf.set(e,r)},Eh=function(e,t){var n=Wf(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=wh(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){Df.cache++,t.tween&&dh()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=Zf.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},Am(e,`wheel`,n.wheelHandler),Dh.isTouch&&Am(e,`touchmove`,n.wheelHandler),i},Dh=function(){function e(t,n){Qf||e.register(Zf)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),wp(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Fp)this.update=this.refresh=this.kill=Vp;else{t=Sm(Qp(t)||em(t)||t.nodeType?{trigger:t}:t,Pm);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?Bf:Vf,T=!l&&l!==0,E=Hf(t.scroller||$f),D=Zf.core.getCache(E),O=Gp(E),k=(`pinType`in t?t.pinType:Mf(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:Pm.markers,ee=O?0:parseFloat(bm(E)[`border`+w.p2+_m])||0,N=this,P=t.onRefreshInit&&function(){return t.onRefreshInit(N)},te=Jp(E,O,w),ne=Yp(E,O),re=0,ie=0,ae=0,F=Wf(E,w),oe,I,se,L,ce,R,z,le,B,ue,de,fe,V,H,pe,me,U,he,W,ge,_e,ve,ye,be,xe,G,K,Se,Ce,we,q,Te,Ee,J,Y,X,De,Oe,ke;if(N._startClamp=N._endClamp=!1,N._dir=w,m*=45,N.scroller=E,N.scroll=x?x.time.bind(x):F,L=F(),Op&&F.rec==null&&(F.rec=L),N.vars=t,n||=t.animation,`refreshPriority`in t&&(gp=1,t.refreshPriority===-9999&&(uh=N)),D.tweenScroll=D.tweenScroll||{top:Eh(E,Vf),left:Eh(E,Bf)},N.tweenTo=oe=D.tweenScroll[w.p],N.scrubDuration=function(e){Ee=em(e)&&e,Ee?Te?Te.duration(e):Te=Zf.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Ee,paused:!0,onComplete:function(){return h&&h(N)}}):(Te&&Te.progress(1).kill(),Te=0)},n&&(n.vars.lazy=!1,n._initted&&!N.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),N.animation=n.pause(),n.scrollTrigger=N,N.scrubDuration(l),we=0,o||=n.vars.id),v&&((!tm(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in np.style&&Zf.set(O?[np,tp]:E,{scrollBehavior:`auto`}),Df.forEach(function(e){return $p(e)&&e.target===(O?ep.scrollingElement||tp:E)&&(e.smooth=!1)}),se=$p(v.snapTo)?v.snapTo:v.snapTo===`labels`?Em(n):v.snapTo===`labelsDirectional`?Om(n):v.directional===!1?Zf.utils.snap(v.snapTo):function(e,t){return Dm(v.snapTo)(e,Mp()-ie<500?0:t.direction)},J=v.duration||{min:.1,max:2},J=tm(J)?op(J.min,J.max):op(J,J),Y=Zf.delayedCall(v.delay||Ee/2||.1,function(){var e=F(),t=Mp()-ie<500,r=oe.tween;if((t||Math.abs(N.getVelocity())<10)&&!r&&!up&&re!==e){var i=(e-R)/H,a=n&&!T?n.totalProgress():i,o=t?0:(a-q)/(Mp()-sp)*1e3||0,s=Zf.utils.clamp(-i,1-i,im(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=se(c,N),em(l)||(l=c),u=Math.max(0,Math.round(R+l*H)),e<=z&&e>=R&&u!==e){if(r&&!r._initted&&r.data<=im(u-e))return;v.inertia===!1&&(s=l-i),oe(u,{duration:J(im(Math.max(im(c-a),im(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:im(u-e),onInterrupt:function(){return Y.restart(!0)&&p&&rm(N,p)},onComplete:function(){N.update(),re=F(),n&&!T&&(Te?Te.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),we=q=n&&!T?n.totalProgress():N.progress,g&&g(N),m&&rm(N,m)}},e,s*H,u-e-s*H),f&&rm(N,f,oe.tween)}}else N.isActive&&re!==e&&Y.restart(!0)}).pause()),o&&(Bm[o]=N),u=N.trigger=Hf(u||d!==!0&&d),ke=u&&u._gsap&&u._gsap.stRevert,ke&&=ke(N),d=d===!0?u:Hf(d),Qp(a)&&(a={targets:u,className:a}),d&&(f===!1||f===gm||(f=!f&&d.parentNode&&d.parentNode.style&&bm(d.parentNode).display===`flex`?!1:hm),N.pin=d,I=Zf.core.getCache(d),I.spacer?pe=I.pinState:(b&&(b=Hf(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),I.spacerIsNative=!!b,b&&(I.spacerState=vh(b))),I.spacer=he=b||ep.createElement(`div`),he.classList.add(`pin-spacer`),o&&he.classList.add(`pin-spacer-`+o),I.pinState=pe=vh(d)),t.force3D!==!1&&Zf.set(d,{force3D:!0}),N.spacer=he=I.spacer,Ce=bm(d),be=Ce[f+w.os2],ge=Zf.getProperty(d),_e=Zf.quickSetter(d,w.a,ym),hh(d,he,Ce),U=vh(d)),M){fe=tm(M)?Sm(M,Nm):Nm,ue=Lm(`scroller-start`,o,E,w,fe,0),de=Lm(`scroller-end`,o,E,w,fe,0,ue),W=ue[`offset`+w.op.d2];var Ae=Hf(Mf(E,`content`)||E);le=this.markerStart=Lm(`start`,o,Ae,w,fe,W,0,x),B=this.markerEnd=Lm(`end`,o,Ae,w,fe,W,0,x),x&&(Oe=Zf.quickSetter([le,B],w.a,ym)),!k&&!(Of.length&&Mf(E,`fixedMarkers`)===!0)&&(xm(O?np:E),Zf.set([ue,de],{force3D:!0}),G=Zf.quickSetter(ue,w.a,ym),Se=Zf.quickSetter(de,w.a,ym))}if(x){var je=x.vars.onUpdate,Me=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){N.update(0,0,1),je&&je.apply(x,Me||[])})}if(N.previous=function(){return zm[zm.indexOf(N)-1]},N.next=function(){return zm[zm.indexOf(N)+1]},N.revert=function(e,t){if(!t)return N.kill(!0);var r=e!==!1||!N.enabled,i=lp;r!==N.isReverted&&(r&&(X=Math.max(F(),N.scroll.rec||0),ae=N.progress,De=n&&n.progress()),le&&[le,B,ue,de].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(lp=N,N.update(r)),!d||y&&N.isActive||(r?mh(d,he,pe):hh(d,he,bm(d),xe)),r||N.update(r),lp=i,N.isReverted=r)},N.refresh=function(r,i,a,o){if(!lp&&N.enabled||i){if(d&&r&&Pp)Am(e,`scrollEnd`,Jm);else{!th&&P&&P(N),lp=N,oe.tween&&!a&&(oe.tween.kill(),oe.tween=0),Te&&Te.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),N.isReverted||N.revert(!0,!0),N._subPinOffset=!1;var s=te(),l=ne(),m=x?x.duration():Xp(E,w),h=H<=.01||!H,g=0,_=o||0,v=tm(a)?a.end:t.end,b=t.endTrigger||u,S=tm(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=N.pinnedContainer=t.pinnedContainer&&Hf(t.pinnedContainer,N),D=u&&Math.max(0,zm.indexOf(N))||0,A=D,j,I,se,fe,W,_e,be,G,Se,Ce,we,q,Ee;for(M&&tm(a)&&(q=Zf.getProperty(ue,w.p),Ee=Zf.getProperty(de,w.p));A-->0;)_e=zm[A],_e.end||_e.refresh(0,1)||(lp=N),be=_e.pin,be&&(be===u||be===d||be===C)&&!_e.isReverted&&(Ce||=[],Ce.unshift(_e),_e.revert(!0,!0)),_e!==zm[A]&&(D--,A--);for($p(S)&&(S=S(N)),S=Ip(S,`start`,N),R=xh(S,u,s,w,F(),le,ue,N,l,ee,k,m,x,N._startClamp&&`_startClamp`)||(d?-.001:0),$p(v)&&(v=v(N)),Qp(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(Qp(S)?S.split(` `)[0]:``)+v:(g=Im(v.substr(2),s),v=Qp(S)?S:(x?Zf.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,R):R)+g,b=u)),v=Ip(v,`end`,N),z=Math.max(R,xh(v||(b?`100% 0`:m),b,s,w,F()+g,B,de,N,l,ee,k,m,x,N._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)_e=zm[A]||{},be=_e.pin,be&&_e.start-_e._pinPush<=R&&!x&&_e.end>0&&(j=_e.end-(N._startClamp?Math.max(0,_e.start):_e.start),(be===u&&_e.start-_e._pinPush<R||be===C)&&isNaN(S)&&(g+=j*(1-_e.progress)),be===d&&(_+=j));if(R+=g,z+=g,N._startClamp&&(N._startClamp+=g),N._endClamp&&!th&&(N._endClamp=z||-.001,z=Math.min(z,Xp(E,w))),H=z-R||(R-=.01)&&.001,h&&(ae=Zf.utils.clamp(0,1,Zf.utils.normalize(R,z,X))),N._pinPush=_,le&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+F()),Zf.set([le,B],j)),d&&!(kp&&N.end>=Xp(E,w)))j=bm(d),fe=w===Vf,se=F(),ve=parseFloat(ge(w.a))+_,!m&&z>1&&(we=(O?ep.scrollingElement||tp:E).style,we={style:we,value:we[`overflow`+w.a.toUpperCase()]},O&&bm(np)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(we.style[`overflow`+w.a.toUpperCase()]=`scroll`)),hh(d,he,j),U=vh(d),I=Cm(d,!0),G=k&&Wf(E,fe?Bf:Vf)(),f?(xe=[f+w.os2,H+_+ym],xe.t=he,A=f===hm?wm(d,w)+H+_:0,A&&(xe.push(w.d,A+ym),he.style.flexBasis!==`auto`&&(he.style.flexBasis=A+ym)),_h(xe),C&&zm.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&F(X)):(A=wm(d,w),A&&he.style.flexBasis!==`auto`&&(he.style.flexBasis=A+ym)),k&&(W={top:I.top+(fe?se-R:G)+ym,left:I.left+(fe?G:se-R)+ym,boxSizing:`border-box`,position:`fixed`},W[lm]=W[`max`+_m]=Math.ceil(I.width)+ym,W[um]=W[`max`+vm]=Math.ceil(I.height)+ym,W[gm]=W[gm+pm]=W[gm+dm]=W[gm+mm]=W[gm+fm]=`0`,W[hm]=j[hm],W[hm+pm]=j[hm+pm],W[hm+dm]=j[hm+dm],W[hm+mm]=j[hm+mm],W[hm+fm]=j[hm+fm],me=yh(pe,W,y),th&&F(0)),n?(Se=n._initted,_p(1),n.render(n.duration(),!0,!0),ye=ge(w.a)-ve+H+_,K=Math.abs(H-ye)>1,k&&K&&me.splice(me.length-2,2),n.render(0,!0,!0),Se||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),_p(0)):ye=H,we&&(we.value?we.style[`overflow`+w.a.toUpperCase()]=we.value:we.style.removeProperty(`overflow-`+w.a));else if(u&&F()&&!x)for(I=u.parentNode;I&&I!==np;)I._pinOffset&&(R-=I._pinOffset,z-=I._pinOffset),I=I.parentNode;Ce&&Ce.forEach(function(e){return e.revert(!1,!0)}),N.start=R,N.end=z,L=ce=th?X:F(),x||th||Op||(L<X&&F(X),N.scroll.rec=0),N.revert(!1,!0),ie=Mp(),Y&&(re=-1,Y.restart(!0)),lp=0,n&&T&&(n._initted||De)&&n.progress()!==De&&n.progress(De||0,!0).render(n.time(),!0,!0),(h||ae!==N.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||ae||n.vars.immediateRender!==!1)&&n.totalProgress(x&&R<-.001&&!ae?Zf.utils.normalize(R,z,0):ae,!0),N.progress=h||(L-R)/H===ae?0:ae),d&&f&&(he._pinOffset=Math.round(N.progress*ye)),Te&&Te.invalidate(),isNaN(q)||(q-=Zf.getProperty(ue,w.p),Ee-=Zf.getProperty(de,w.p),Th(ue,w,q),Th(le,w,q-(o||0)),Th(de,w,Ee),Th(B,w,Ee-(o||0))),h&&!th&&N.update(),c&&!th&&!V&&(V=!0,c(N),V=!1)}}},N.getVelocity=function(){return(F()-ce)/(Mp()-sp)*1e3||0},N.endAnimation=function(){nm(N.callbackAnimation),n&&(Te?Te.progress(1):n.paused()?T||nm(n,N.direction<0,1):nm(n,n.reversed()))},N.labelToScroll=function(e){return n&&n.labels&&(R||N.refresh()||R)+n.labels[e]/n.duration()*H||0},N.getTrailing=function(e){var t=zm.indexOf(N),n=N.direction>0?zm.slice(0,t).reverse():zm.slice(t+1);return(Qp(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return N.direction>0?e.end<=R:e.start>=z})},N.update=function(e,t,r){if(!x||r||e){var o=th===!0?X:N.scroll(),c=e?0:(o-R)/H,u=c<0?0:c>1?1:c||0,p=N.progress,h,g,b,D,O,M,ee,P;if(t&&(ce=L,L=x?F():o,v&&(q=we,we=n&&!T?n.totalProgress():u)),m&&d&&!lp&&!jp&&Pp&&(!u&&R<o+(o-ce)/(Mp()-sp)*m?u=1e-4:u===1&&z>o+(o-ce)/(Mp()-sp)*m&&(u=.9999)),u!==p&&N.enabled){if(h=N.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,N.direction=u>p?1:-1,N.progress=u,O&&!lp&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],P=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||P)&&(P||l||!n)&&($p(C)?C(N):N.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Te&&!lp&&!jp?(Te._dp._time-Te._start!==Te._time&&Te.render(Te._dp._time-Te._start),Te.resetTo?Te.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Te.vars.totalProgress=u,Te.invalidate().restart())):n&&n.totalProgress(u,!!(lp&&(ie||e)))),d){if(e&&f&&(he.style[f+w.os2]=be),!k)_e(Hp(ve+ye*u));else if(O){if(ee=!e&&u>p&&z+1>o&&o+1>=Xp(E,w),y){if(!e&&(h||ee)){var te=Cm(d,!0),ne=o-R;Ch(d,np,te.top+(w===Vf?ne:0)+ym,te.left+(w===Vf?0:ne)+ym)}else Ch(d,he)}_h(h||ee?me:U),K&&u<1&&h||_e(ve+(u===1&&!ee?ye:0))}}v&&!oe.tween&&!lp&&!jp&&Y.restart(!0),a&&(M||_&&u&&(u<1||!Ap))&&ap(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(N),O&&!lp?(T&&(P&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(N)),(M||!Ap)&&(s&&M&&rm(N,s),A[b]&&rm(N,A[b]),_&&(u===1?N.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&rm(N,A[b]))),S&&!h&&Math.abs(N.getVelocity())>(em(S)?S:2500)&&(nm(N.callbackAnimation),Te?Te.progress(1):nm(n,D===`reverse`?1:!u,1))):T&&i&&!lp&&i(N)}if(Se){var re=x?o/x.duration()*(x._caScrollDist||0):o;G(re+ +!!ue._isFlipped),Se(re)}Oe&&Oe(-o/x.duration()*(x._caScrollDist||0))}},N.enable=function(t,n){N.enabled||(N.enabled=!0,Am(E,`resize`,Gm),O||Am(E,`scroll`,Um),P&&Am(e,`refreshInit`,P),t!==!1&&(N.progress=ae=0,L=ce=re=F()),n!==!1&&N.refresh())},N.getTween=function(e){return e&&oe?oe.tween:Te},N.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}N.refresh(!1,!1,{start:Lp(e,n&&!!N._startClamp),end:Lp(t,n&&!!N._endClamp)},r),N.update()},N.adjustPinSpacing=function(e){if(xe&&e){var t=xe.indexOf(w.d)+1;xe[t]=parseFloat(xe[t])+e+ym,xe[1]=parseFloat(xe[1])+e+ym,_h(xe)}},N.disable=function(t,n){if(t!==!1&&N.revert(!0,!0),N.enabled&&(N.enabled=N.isActive=!1,n||Te&&Te.pause(),X=0,I&&(I.uncache=1),P&&jm(e,`refreshInit`,P),Y&&(Y.pause(),oe.tween&&oe.tween.kill()&&(oe.tween=0)),!O)){for(var r=zm.length;r--;)if(zm[r].scroller===E&&zm[r]!==N)return;jm(E,`resize`,Gm),O||jm(E,`scroll`,Um)}},N.kill=function(e,r){N.disable(e,r),Te&&!r&&Te.kill(),o&&delete Bm[o];var i=zm.indexOf(N);i>=0&&zm.splice(i,1),i===fp&&lh>0&&fp--,i=0,zm.forEach(function(e){return e.scroller===N.scroller&&(i=1)}),i||th||Op||(N.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),le&&[le,B,ue,de].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),uh===N&&(uh=0),d&&(I&&(I.uncache=1),i=0,zm.forEach(function(e){return e.pin===d&&i++}),i||(I.spacer=0)),t.onKill&&t.onKill(N)},zm.push(N),N.enable(!1,!1),ke&&ke(N),n&&n.add&&!H){var Ne=N.update;N.update=function(){N.update=Ne,Df.cache++,R||z||N.refresh()},Zf.delayedCall(.01,N.update),H=.01,R=z=0}else N.refresh();d&&ih()}},e.register=function(t){return Qf||=(Zf=t||Wp(),Up()&&window.document&&e.enable(),Fp)},e.defaults=function(e){if(e)for(var t in e)Pm[t]=e[t];return Pm},e.disable=function(e,t){Fp=0,zm.forEach(function(n){return n[t?`kill`:`disable`](e)}),jm($f,`wheel`,Um),jm(ep,`scroll`,Um),clearInterval(cp),jm(ep,`touchcancel`,Vp),jm(np,`touchstart`,Vp),km(jm,ep,`pointerdown,touchstart,mousedown`,zp),km(jm,ep,`pointerup,touchend,mouseup`,Bp),ip.kill(),Zp(jm);for(var n=0;n<Df.length;n+=3)Mm(jm,Df[n],Df[n+1]),Mm(jm,Df[n],Df[n+2])},e.enable=function(){if($f=window,ep=document,tp=ep.documentElement,np=ep.body,Zf){if(ap=Zf.utils.toArray,op=Zf.utils.clamp,wp=Zf.core.context||Vp,_p=Zf.core.suppressOverwrites||Vp,Tp=$f.history.scrollRestoration||`auto`,ch=$f.pageYOffset||0,Zf.core.globals(`ScrollTrigger`,e),np){Fp=1,Ep=document.createElement(`div`),Ep.style.height=`100vh`,Ep.style.position=`absolute`,ah(),Rp(),Xf.register(Zf),e.isTouch=Xf.isTouch,Cp=Xf.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),bp=Xf.isTouch===1,Am($f,`wheel`,Um),rp=[$f,ep,tp,np],Zf.matchMedia?(e.matchMedia=function(e){var t=Zf.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},Zf.addEventListener(`matchMediaInit`,function(){Qm(),$m()}),Zf.addEventListener(`matchMediaRevert`,function(){return Zm()}),Zf.addEventListener(`matchMedia`,function(){sh(0,1),Ym(`matchMedia`)}),Zf.matchMedia().add(`(orientation: portrait)`,function(){return Wm(),Wm})):console.warn(`Requires GSAP 3.11.0 or later`),Wm(),Am(ep,`scroll`,Um);var t=np.hasAttribute(`style`),n=np.style,r=n.borderTopStyle,i=Zf.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Cm(np),Vf.m=Math.round(a.top+Vf.sc())||0,Bf.m=Math.round(a.left+Bf.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(np.setAttribute(`style`,``),np.removeAttribute(`style`)),cp=setInterval(Hm,250),Zf.delayedCall(.5,function(){return jp=0}),Am(ep,`touchcancel`,Vp),Am(np,`touchstart`,Vp),km(Am,ep,`pointerdown,touchstart,mousedown`,zp),km(Am,ep,`pointerup,touchend,mouseup`,Bp),dp=Zf.utils.checkPrefix(`transform`),ph.push(dp),Qf=Mp(),ip=Zf.delayedCall(.2,sh).pause(),hp=[ep,`visibilitychange`,function(){var e=$f.innerWidth,t=$f.innerHeight;ep.hidden?(pp=e,mp=t):(pp!==e||mp!==t)&&Gm()},ep,`DOMContentLoaded`,sh,$f,`load`,sh,$f,`resize`,Gm],Zp(Am),zm.forEach(function(e){return e.enable(0,1)}),o=0;o<Df.length;o+=3)Mm(jm,Df[o],Df[o+1]),Mm(jm,Df[o],Df[o+2])}else ep&&ep.addEventListener(`DOMContentLoaded`,function t(){e.enable(),ep.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(Ap=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(cp)||(cp=n)&&setInterval(Hm,n),`ignoreMobileResize`in t&&(bp=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(Zp(jm)||Zp(Am,t.autoRefreshEvents||`none`),vp=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=Hf(e),r=Df.indexOf(n),i=Gp(n);~r&&Df.splice(r,i?6:2),t&&(i?Of.unshift($f,t,np,t,tp,t):Of.unshift(n,t))},e.clearMatchMedia=function(e){zm.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(Qp(e)?Hf(e):e).getBoundingClientRect(),i=r[n?lm:um]*t||0;return n?r.right-i>0&&r.left+i<$f.innerWidth:r.bottom-i>0&&r.top+i<$f.innerHeight},e.positionInViewport=function(e,t,n){Qp(e)&&(e=Hf(e));var r=e.getBoundingClientRect(),i=r[n?lm:um],a=t==null?i/2:t in Fm?Fm[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/$f.innerWidth:(r.top+a)/$f.innerHeight},e.killAll=function(e){if(zm.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=Km.killAll||[];Km={},t.forEach(function(e){return e()})}},e}();Dh.version=`3.15.1`,Dh.saveStyles=function(e){return e?ap(e).forEach(function(e){if(e&&e.style){var t=Xm.indexOf(e);t>=0&&Xm.splice(t,5),Xm.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),Zf.core.getCache(e),wp())}}):Xm},Dh.revert=function(e,t){return $m(!e,t)},Dh.create=function(e,t){return new Dh(e,t)},Dh.refresh=function(e){return e?Gm(!0):(Qf||Dh.register())&&sh(!0)},Dh.update=function(e){return++Df.cache&&dh(e===!0?2:0)},Dh.clearScrollMemory=eh,Dh.maxScroll=function(e,t){return Xp(e,t?Bf:Vf)},Dh.getScrollFunc=function(e,t){return Wf(Hf(e),t?Bf:Vf)},Dh.getById=function(e){return Bm[e]},Dh.getAll=function(){return zm.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Dh.isScrolling=function(){return!!Pp},Dh.snapDirectional=Dm,Dh.addEventListener=function(e,t){var n=Km[e]||(Km[e]=[]);~n.indexOf(t)||n.push(t)},Dh.removeEventListener=function(e,t){var n=Km[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Dh.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=Zf.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&$p(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return $p(a)&&(a=a(),Am(Dh,`refresh`,function(){return a=t.batchMax()})),ap(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Dh.create(t))}),n};var Oh=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},kh=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(Xf.isTouch?` pinch-zoom`:``):`none`,t===tp&&e(np,n)},Ah={auto:1,scroll:1},jh=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||Zf.core.getCache(i),o=Mp(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==np&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Ah[(s=bm(i)).overflowY]||Ah[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!Gp(i)&&(Ah[(s=bm(i)).overflowY]||Ah[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},Mh=function(e,t,n,r){return Xf.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=jh,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Am(ep,Xf.eventTypes[0],Fh,!1,!0)},onDisable:function(){return jm(ep,Xf.eventTypes[0],Fh,!0)}})},Nh=/(input|label|select|textarea)/i,Ph,Fh=function(e){var t=Nh.test(e.target.tagName);(t||Ph)&&(e._gsapAllow=!0,Ph=t)},Ih=function(e){tm(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=Hf(e.target)||tp,l=Zf.core.globals().ScrollSmoother,u=l&&l.get(),d=Cp&&(e.content&&Hf(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=Wf(c,Vf),p=Wf(c,Bf),m=1,h=(Xf.isTouch&&$f.visualViewport?$f.visualViewport.scale*$f.visualViewport.width:$f.outerWidth)/$f.innerWidth,g=0,_=$p(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=Mh(c,e.type,!0,i),x=function(){return y=!1},S=Vp,C=Vp,w=function(){s=Xp(c,Vf),C=op(+!!Cp,s),n&&(S=op(0,Xp(c,Bf))),v=nh},T=function(){d._gsap.y=Hp(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=Hp(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=Hp((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=Df.cache,dh()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&Zf.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return Cp&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=Hp(($f.visualViewport&&$f.visualViewport.scale||1)/h),D.pause(),e!==m&&kh(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=nh},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{Df.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=Oh(p,i,o,Xp(c,Bf)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=Oh(f,i,o,Xp(c,Vf)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(Cp&&D.vars.scrollY>=s||i>=s-1)&&Zf.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),Mp()-g>1e3&&(v=0,g=Mp())},e.onChange=function(e,t,r,i,a){if(nh!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&dh()},e.onEnable=function(){kh(c,!n&&`x`),Dh.addEventListener(`refresh`,j),Am($f,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){kh(c,!0),jm($f,`resize`,j),Dh.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new Xf(e),o.iOS=Cp,Cp&&!f()&&f(1),Cp&&Zf.ticker.add(Vp),A=o._dc,D=Zf.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:wh(f,f(),function(){return D.pause()})},onUpdate:dh,onComplete:A.vars.onComplete}),o};Dh.sort=function(e){if($p(e))return zm.sort(e);var t=$f.pageYOffset||0;return Dh.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+$f.innerHeight}),zm.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Dh.observe=function(e){return new Xf(e)},Dh.normalizeScroll=function(e){if(e===void 0)return yp;if(e===!0&&yp)return yp.enable();if(e===!1)yp&&yp.kill(),yp=e;else{var t=e instanceof Xf?e:Ih(e);return yp&&yp.target===t.target&&yp.kill(),Gp(t.target)&&(yp=t),t}},Dh.core={_getVelocityProp:Gf,_inputObserver:Mh,_scrollers:Df,_proxies:Of,bridge:{ss:function(){Pp||Ym(`scrollStart`),Pp=Mp()},ref:function(){return lp}}},Wp()&&Zf.registerPlugin(Dh);var Lh=new URL(`10_15-DmNIDlXM.webp`,import.meta.url).href,Rh=new URL(`10_16-BRmlcoCd.webp`,import.meta.url).href,zh=new URL(`10_17-frui6aVe.webp`,import.meta.url).href,Bh=new URL(`10_18-DgPJJ4Bo.webp`,import.meta.url).href,Vh=new URL(`10_19-Dh6yUkv8.webp`,import.meta.url).href,Hh=new URL(`10_20-CE96arxh.webp`,import.meta.url).href,Uh=new URL(`10_21-D4ul5_ah.webp`,import.meta.url).href,Wh=new URL(`10_22-BAszsrbj.webp`,import.meta.url).href,Gh=new URL(`10_23-COyFxGLh.webp`,import.meta.url).href,Kh=new URL(`10_24-DGSgcIdt.webp`,import.meta.url).href,qh=new URL(`10_25-BrmuBRIw.webp`,import.meta.url).href,Jh=new URL(`10_26-Kt55jaI9.webp`,import.meta.url).href,Yh=new URL(`10_27-CZJhiSAr.webp`,import.meta.url).href,Xh=new URL(`10_28-C0BAW3aq.webp`,import.meta.url).href,Zh=new URL(`10_29-Blv7DVY0.webp`,import.meta.url).href,Qh=new URL(`10_30-CDZvOGib.webp`,import.meta.url).href,$h=new URL(`10_31-DtPEieqk.webp`,import.meta.url).href,eg=new URL(`11_16-j748SwuF.webp`,import.meta.url).href,tg=new URL(`11_17-CF0YAbQA.webp`,import.meta.url).href,ng=new URL(`11_18-D4CmWoJV.webp`,import.meta.url).href,rg=new URL(`11_19-ZFWhXUK2.webp`,import.meta.url).href,ig=new URL(`11_20-ZAwpU-Kb.webp`,import.meta.url).href,ag=new URL(`11_21-CZWP-9OP.webp`,import.meta.url).href,og=new URL(`11_22-BKz7FSMf.webp`,import.meta.url).href,sg=new URL(`11_23-DO_q1aql.webp`,import.meta.url).href,cg=new URL(`11_24-Cihys3kP.webp`,import.meta.url).href,lg=new URL(`11_25-ti5fBU4_.webp`,import.meta.url).href,ug=new URL(`11_26-CkznyC_S.webp`,import.meta.url).href,dg=new URL(`11_27-sqbuguKL.webp`,import.meta.url).href,fg=new URL(`11_28-BLi4X3MY.webp`,import.meta.url).href,pg=new URL(`11_29-Bw6Hq7AG.webp`,import.meta.url).href,mg=new URL(`11_30-CS0XGDI1.webp`,import.meta.url).href,hg=new URL(`11_31-pObGqle1.webp`,import.meta.url).href,gg=new URL(`12_10-CzWglmYC.webp`,import.meta.url).href,_g=new URL(`12_16-B6bv1aqB.webp`,import.meta.url).href,vg=new URL(`12_17-L-nZO2hP.webp`,import.meta.url).href,yg=new URL(`12_18-Bsms44uK.webp`,import.meta.url).href,bg=new URL(`12_19-Dm7JOGoE.webp`,import.meta.url).href,xg=new URL(`12_20-BFflu_Hu.webp`,import.meta.url).href,Sg=new URL(`12_21-DAezH8He.webp`,import.meta.url).href,Cg=new URL(`12_22-DZcLHJWn.webp`,import.meta.url).href,wg=new URL(`12_23-C75PIJz6.webp`,import.meta.url).href,Tg=new URL(`12_24-BmBTPFq2.webp`,import.meta.url).href,Eg=new URL(`12_25-CM12VJ9r.webp`,import.meta.url).href,Dg=new URL(`12_26-kKbEV7YF.webp`,import.meta.url).href,Og=new URL(`12_27-BkdSWh44.webp`,import.meta.url).href,kg=new URL(`12_28-CDXOPPfA.webp`,import.meta.url).href,Ag=new URL(`12_29-5dMzAvUz.webp`,import.meta.url).href,jg=new URL(`12_3-D98rRM0Z.webp`,import.meta.url).href,Mg=new URL(`12_30-C3-5zgyn.webp`,import.meta.url).href,Ng=new URL(`12_4-B2P2Pcd7.webp`,import.meta.url).href,Pg=new URL(`12_9-vb_8fSLt.webp`,import.meta.url).href,Fg=new URL(`13_14-B5sSvuGg.webp`,import.meta.url).href,Ig=new URL(`13_15-Bom_UX1F.webp`,import.meta.url).href,Lg=new URL(`13_16-DDHhZdQv.webp`,import.meta.url).href,Rg=new URL(`13_17-CYdFEGu-.webp`,import.meta.url).href,zg=new URL(`13_18-DzA_AqLZ.webp`,import.meta.url).href,Bg=new URL(`13_19-BV0wuVnc.webp`,import.meta.url).href,Vg=new URL(`13_2-DLnqodnv.webp`,import.meta.url).href,Hg=new URL(`13_20-DqiiY1jc.webp`,import.meta.url).href,Ug=new URL(`13_21-Q5bo0PkU.webp`,import.meta.url).href,Wg=new URL(`13_22-BdYVeffj.webp`,import.meta.url).href,Gg=new URL(`13_23-DeazGqWE.webp`,import.meta.url).href,Kg=new URL(`13_24-DGn8Qu7Q.webp`,import.meta.url).href,qg=new URL(`13_25-aSYwNtmQ.webp`,import.meta.url).href,Jg=new URL(`13_26-CXn1Owoa.webp`,import.meta.url).href,Yg=new URL(`13_27-G3IxKzXf.webp`,import.meta.url).href,Xg=new URL(`13_28-52jbcSu_.webp`,import.meta.url).href,Zg=new URL(`13_29-CFYnpnhX.webp`,import.meta.url).href,Qg=new URL(`13_3-CODYs5aT.webp`,import.meta.url).href,$g=new URL(`13_31-BJbPpgfa.webp`,import.meta.url).href,e_=new URL(`13_4-Bduvm3Pr.webp`,import.meta.url).href,t_=new URL(`13_5-CW4EdwX7.webp`,import.meta.url).href,n_=new URL(`13_6-CkXAjLjT.webp`,import.meta.url).href,r_=new URL(`13_7-_sLvIJ66.webp`,import.meta.url).href,i_=new URL(`13_8-DqPeCAw9.webp`,import.meta.url).href,a_=new URL(`13_9-CWbKDjWU.webp`,import.meta.url).href,o_=new URL(`14_14-DG4LNwk4.webp`,import.meta.url).href,s_=new URL(`14_15-Boz6EyL_.webp`,import.meta.url).href,c_=new URL(`14_16-BRDTTSWU.webp`,import.meta.url).href,l_=new URL(`14_17-DJ1Umkvq.webp`,import.meta.url).href,u_=new URL(`14_18-7Kxb6FAo.webp`,import.meta.url).href,d_=new URL(`14_19-CfflkZRG.webp`,import.meta.url).href,f_=new URL(`14_2-IqwkL8rC.webp`,import.meta.url).href,p_=new URL(`14_20-FR4dDoRP.webp`,import.meta.url).href,m_=new URL(`14_21-BbAS0juI.webp`,import.meta.url).href,h_=new URL(`14_22-DX-BNwJA.webp`,import.meta.url).href,g_=new URL(`14_23-CWmcHli7.webp`,import.meta.url).href,__=new URL(`14_24-DNRdfVVk.webp`,import.meta.url).href,v_=new URL(`14_25-DQdW6kwk.webp`,import.meta.url).href,y_=new URL(`14_26-BoX6SpZ5.webp`,import.meta.url).href,b_=new URL(`14_27-d8iVC08c.webp`,import.meta.url).href,x_=new URL(`14_28-CELCWtwY.webp`,import.meta.url).href,S_=new URL(`14_29-tqb766FC.webp`,import.meta.url).href,C_=new URL(`14_3-ECZHedrS.webp`,import.meta.url).href,w_=new URL(`14_30-DPoM_7ZD.webp`,import.meta.url).href,T_=new URL(`14_31-CUwga4lH.webp`,import.meta.url).href,E_=new URL(`14_4-LprWE4wt.webp`,import.meta.url).href,D_=new URL(`14_5-Coz96ljn.webp`,import.meta.url).href,O_=new URL(`14_6-twsFUCIg.webp`,import.meta.url).href,k_=new URL(`14_7-B7y3rZZb.webp`,import.meta.url).href,A_=new URL(`14_8-Dz62wdRC.webp`,import.meta.url).href,j_=new URL(`14_9-BR79Nh6E.webp`,import.meta.url).href,M_=new URL(`15_1-PIu9N86T.webp`,import.meta.url).href,N_=new URL(`15_10-CPVUGTy1.webp`,import.meta.url).href,P_=new URL(`15_11-CDOmPiH0.webp`,import.meta.url).href,F_=new URL(`15_12-DOYlKBAC.webp`,import.meta.url).href,I_=new URL(`15_13-Dyx4FuaI.webp`,import.meta.url).href,L_=new URL(`15_14-BMW1Ca5I.webp`,import.meta.url).href,R_=new URL(`15_15-B_Vivuok.webp`,import.meta.url).href,z_=new URL(`15_16-pFCMGvJ4.webp`,import.meta.url).href,B_=new URL(`15_17-CeSNroqs.webp`,import.meta.url).href,V_=new URL(`15_18-CYNwZcu9.webp`,import.meta.url).href,H_=new URL(`15_19-nyqZvd-N.webp`,import.meta.url).href,U_=new URL(`15_2-Dxorhj2L.webp`,import.meta.url).href,W_=new URL(`15_20-DpSMvCWj.webp`,import.meta.url).href,G_=new URL(`15_21-BhVk2IoL.webp`,import.meta.url).href,K_=new URL(`15_22-q7wzcaWh.webp`,import.meta.url).href,q_=new URL(`15_23-ccycySu1.webp`,import.meta.url).href,J_=new URL(`15_24-Rumnpxb8.webp`,import.meta.url).href,Y_=new URL(`15_25-CILQUO_u.webp`,import.meta.url).href,X_=new URL(`15_26-CzF1lTYB.webp`,import.meta.url).href,Z_=new URL(`15_27-CzIK2bVF.webp`,import.meta.url).href,Q_=new URL(`15_28-DM4bKutg.webp`,import.meta.url).href,$_=new URL(`15_29-BTCOjjME.webp`,import.meta.url).href,e1=new URL(`15_3-C7ykfiXa.webp`,import.meta.url).href,t1=new URL(`15_30-DPkd5BWl.webp`,import.meta.url).href,n1=new URL(`15_4-DpunIEzp.webp`,import.meta.url).href,r1=new URL(`15_5-B6XkLEor.webp`,import.meta.url).href,i1=new URL(`15_6-DtT639Qg.webp`,import.meta.url).href,a1=new URL(`15_7-DrA7eB8x.webp`,import.meta.url).href,o1=new URL(`15_9-ChCCjSRr.webp`,import.meta.url).href,s1=new URL(`16_10-DgIylhzc.webp`,import.meta.url).href,c1=new URL(`16_11-Ca9O6w4S.webp`,import.meta.url).href,l1=new URL(`16_12-CJkkpe1K.webp`,import.meta.url).href,u1=new URL(`16_13-Ci_nCvrL.webp`,import.meta.url).href,d1=new URL(`16_14-Bses_agU.webp`,import.meta.url).href,f1=new URL(`16_15-D9Px8FVV.webp`,import.meta.url).href,p1=new URL(`16_16-CIHytveP.webp`,import.meta.url).href,m1=new URL(`16_17-C8f1KzxT.webp`,import.meta.url).href,h1=new URL(`16_18-qFG-ayO9.webp`,import.meta.url).href,g1=new URL(`16_19-BaOtv-Hp.webp`,import.meta.url).href,_1=new URL(`16_20-Cv_QcbYp.webp`,import.meta.url).href,v1=new URL(`16_21-BJqDtLtk.webp`,import.meta.url).href,y1=new URL(`16_22-BradTtg1.webp`,import.meta.url).href,b1=new URL(`16_23-B5_Wm3um.webp`,import.meta.url).href,x1=new URL(`16_24-DOwIw1Um.webp`,import.meta.url).href,S1=new URL(`16_25-ByYUcpy_.webp`,import.meta.url).href,C1=new URL(`16_26-CjSjlaiV.webp`,import.meta.url).href,w1=new URL(`16_27-Cr3E2EfM.webp`,import.meta.url).href,T1=new URL(`16_28-D2qShimX.webp`,import.meta.url).href,E1=new URL(`16_29-DkFxaPxi.webp`,import.meta.url).href,D1=new URL(`16_3-C2uxcvet.webp`,import.meta.url).href,O1=new URL(`16_30-CLwWAPNM.webp`,import.meta.url).href,k1=new URL(`16_31-Ca2TX7R2.webp`,import.meta.url).href,A1=new URL(`16_4-D5nUFTrw.webp`,import.meta.url).href,j1=new URL(`16_5-DyqV6L5M.webp`,import.meta.url).href,M1=new URL(`16_6-uyzi6x0D.webp`,import.meta.url).href,N1=new URL(`17_10-Dex1CfHe.webp`,import.meta.url).href,P1=new URL(`17_11-_S8UxC5n.webp`,import.meta.url).href,F1=new URL(`17_12-C5-3X0sf.webp`,import.meta.url).href,I1=new URL(`17_13-D_pQ1TGW.webp`,import.meta.url).href,L1=new URL(`17_14-BeCAEyUq.webp`,import.meta.url).href,R1=new URL(`17_15-CtJPFye0.webp`,import.meta.url).href,z1=new URL(`17_16-Diky7o79.webp`,import.meta.url).href,B1=new URL(`17_17-CsY2zpju.webp`,import.meta.url).href,V1=new URL(`17_18-BKJObyE6.webp`,import.meta.url).href,H1=new URL(`17_19-CTLUnEjp.webp`,import.meta.url).href,U1=new URL(`17_20-pynoiZQy.webp`,import.meta.url).href,W1=new URL(`17_21-B2yr1Gms.webp`,import.meta.url).href,G1=new URL(`17_22-yDQ2WQE4.webp`,import.meta.url).href,K1=new URL(`17_23-mIUDQPs3.webp`,import.meta.url).href,q1=new URL(`17_24-RGRIM0OY.webp`,import.meta.url).href,J1=new URL(`17_25-BdOUYf8T.webp`,import.meta.url).href,Y1=new URL(`17_26-B4cJAbVy.webp`,import.meta.url).href,X1=new URL(`17_27-CDyYhpI3.webp`,import.meta.url).href,Z1=new URL(`17_28-COnsstp2.webp`,import.meta.url).href,Q1=new URL(`17_29-Xq-NWkB9.webp`,import.meta.url).href,$1=new URL(`17_30-CTLuYCoQ.webp`,import.meta.url).href,e0=new URL(`17_31-CFVp57Ze.webp`,import.meta.url).href,t0=new URL(`17_4-BW6DAYQp.webp`,import.meta.url).href,n0=new URL(`17_5-Pbiawt1t.webp`,import.meta.url).href,r0=new URL(`17_6-CDDRTwdE.webp`,import.meta.url).href,i0=new URL(`17_7-gXiWuLy3.webp`,import.meta.url).href,a0=new URL(`17_8-DSGGaBvD.webp`,import.meta.url).href,o0=new URL(`17_9-BjN33_Xd.webp`,import.meta.url).href,s0=new URL(`18_10-DgSp0YK_.webp`,import.meta.url).href,c0=new URL(`18_12-CKShon-H.webp`,import.meta.url).href,l0=new URL(`18_13-DeaYZ6uK.webp`,import.meta.url).href,u0=new URL(`18_14-BVxJBcKL.webp`,import.meta.url).href,d0=new URL(`18_15-NAdPSiMl.webp`,import.meta.url).href,f0=new URL(`18_16-cWCa6Xx8.webp`,import.meta.url).href,p0=new URL(`18_17-CSLWB-I7.webp`,import.meta.url).href,m0=new URL(`18_18-Bap4nSQc.webp`,import.meta.url).href,h0=new URL(`18_19-evrAQ44-.webp`,import.meta.url).href,g0=new URL(`18_20-BEjlbdfV.webp`,import.meta.url).href,_0=new URL(`18_21-BYQhx4tx.webp`,import.meta.url).href,v0=new URL(`18_22-BYMYt_LA.webp`,import.meta.url).href,y0=new URL(`18_23-CYkvO4V7.webp`,import.meta.url).href,b0=new URL(`18_24-DN3WM6Os.webp`,import.meta.url).href,x0=new URL(`18_25-8WHgoRCC.webp`,import.meta.url).href,S0=new URL(`18_26-B0KJ0YrT.webp`,import.meta.url).href,C0=new URL(`18_27-B6v9tkCT.webp`,import.meta.url).href,w0=new URL(`18_28-BzxDK_Jh.webp`,import.meta.url).href,T0=new URL(`18_29-BDgQv9f_.webp`,import.meta.url).href,E0=new URL(`18_30-Beor00Nd.webp`,import.meta.url).href,D0=new URL(`18_5-BgP5zjRo.webp`,import.meta.url).href,O0=new URL(`18_6-CziKVP7V.webp`,import.meta.url).href,k0=new URL(`18_7-CdKEwWcO.webp`,import.meta.url).href,A0=new URL(`18_8-D0e1a65A.webp`,import.meta.url).href,j0=new URL(`18_9-QlIgLypq.webp`,import.meta.url).href,M0=new URL(`19_10-BGnexu0e.webp`,import.meta.url).href,N0=new URL(`19_11-CX4fjwl8.webp`,import.meta.url).href,P0=new URL(`19_12-tQlLtsY6.webp`,import.meta.url).href,F0=new URL(`19_13-COxdBOyF.webp`,import.meta.url).href,I0=new URL(`19_14-BdKnyOZB.webp`,import.meta.url).href,L0=new URL(`19_15-DZJvWaDg.webp`,import.meta.url).href,R0=new URL(`19_16-D3GfIK6b.webp`,import.meta.url).href,z0=new URL(`19_17-DqzAt0Lb.webp`,import.meta.url).href,B0=new URL(`19_18-C4fBu0KV.webp`,import.meta.url).href,V0=new URL(`19_19-BWxDPPTm.webp`,import.meta.url).href,H0=new URL(`19_20-C2DCf-SY.webp`,import.meta.url).href,U0=new URL(`19_21-8FcOpYQi.webp`,import.meta.url).href,W0=new URL(`19_22-COjexVgC.webp`,import.meta.url).href,G0=new URL(`19_23-DpKaUkfM.webp`,import.meta.url).href,K0=new URL(`19_24-BQoakyl5.webp`,import.meta.url).href,q0=new URL(`19_25-BZaMn0MW.webp`,import.meta.url).href,J0=new URL(`19_26-j3HtzqXM.webp`,import.meta.url).href,Y0=new URL(`19_27-DsGjmAz0.webp`,import.meta.url).href,X0=new URL(`19_28-CaNsLnDz.webp`,import.meta.url).href,Z0=new URL(`19_29-CFOMujyw.webp`,import.meta.url).href,Q0=new URL(`19_30-4FHgSCwY.webp`,import.meta.url).href,$0=new URL(`19_7-Dh5XnSHM.webp`,import.meta.url).href,ev=new URL(`19_8-DaJwGeZk.webp`,import.meta.url).href,tv=new URL(`19_9-BDwESJcY.webp`,import.meta.url).href,nv=new URL(`1_27-7mosWAyq.webp`,import.meta.url).href,rv=new URL(`1_28-YI7rkBxB.webp`,import.meta.url).href,iv=new URL(`1_37-8xI3rg9Z.webp`,import.meta.url).href,av=new URL(`1_38-BqYp39fO.webp`,import.meta.url).href,ov=new URL(`1_39-BElCer1x.webp`,import.meta.url).href,sv=new URL(`20_10-B8pEw6E3.webp`,import.meta.url).href,cv=new URL(`20_11-BkSH0frj.webp`,import.meta.url).href,lv=new URL(`20_12-KPp1d3UP.webp`,import.meta.url).href,uv=new URL(`20_13-DGEgwg6h.webp`,import.meta.url).href,dv=new URL(`20_14-C0OHALVc.webp`,import.meta.url).href,fv=new URL(`20_15-CwVvLOT7.webp`,import.meta.url).href,pv=new URL(`20_16-XGb-Ir0R.webp`,import.meta.url).href,mv=new URL(`20_17-DJnkPv3N.webp`,import.meta.url).href,hv=new URL(`20_18-CtPk1din.webp`,import.meta.url).href,gv=new URL(`20_19-RztRkV50.webp`,import.meta.url).href,_v=new URL(`20_20-gzQyUOqT.webp`,import.meta.url).href,vv=new URL(`20_21-CYgHGh1f.webp`,import.meta.url).href,yv=new URL(`20_22-Cyxg_JJR.webp`,import.meta.url).href,bv=new URL(`20_23-DhadZpJa.webp`,import.meta.url).href,xv=new URL(`20_24-BRTm4K_0.webp`,import.meta.url).href,Sv=new URL(`20_25-D7I1W3ZT.webp`,import.meta.url).href,Cv=new URL(`20_26-CTAYX6mI.webp`,import.meta.url).href,wv=new URL(`20_27-CVSlJhDc.webp`,import.meta.url).href,Tv=new URL(`20_28-Cg1p9fAX.webp`,import.meta.url).href,Ev=new URL(`20_29-CDOzDf6O.webp`,import.meta.url).href,Dv=new URL(`20_7-Bkf3qP-R.webp`,import.meta.url).href,Ov=new URL(`20_8-BTETfspz.webp`,import.meta.url).href,kv=new URL(`20_9-JM8jq6AM.webp`,import.meta.url).href,Av=new URL(`21_13-D9vmBpcE.webp`,import.meta.url).href,jv=new URL(`21_14-ByQCrKBU.webp`,import.meta.url).href,Mv=new URL(`21_15-B7nM_uxz.webp`,import.meta.url).href,Nv=new URL(`21_16-Cs7SCSXP.webp`,import.meta.url).href,Pv=new URL(`21_17-DYEQIn9O.webp`,import.meta.url).href,Fv=new URL(`21_18-CVDZB6I3.webp`,import.meta.url).href,Iv=new URL(`21_19-CFMqahE9.webp`,import.meta.url).href,Lv=new URL(`21_20-DteaAkk2.webp`,import.meta.url).href,Rv=new URL(`21_21-CCUK_uGb.webp`,import.meta.url).href,zv=new URL(`21_22-Y-FlCSH0.webp`,import.meta.url).href,Bv=new URL(`21_23-DUfLRVeD.webp`,import.meta.url).href,Vv=new URL(`21_24-C9sEry_Y.webp`,import.meta.url).href,Hv=new URL(`21_25-Ct693xe-.webp`,import.meta.url).href,Uv=new URL(`21_26-BqZa5Sn9.webp`,import.meta.url).href,Wv=new URL(`21_27-DFIKgI1t.webp`,import.meta.url).href,Gv=new URL(`21_28-BRsfKDdt.webp`,import.meta.url).href,Kv=new URL(`21_29-DehxhB7C.webp`,import.meta.url).href,qv=new URL(`21_9-Cvu7EY-p.webp`,import.meta.url).href,Jv=new URL(`22_13-DhvlSop-.webp`,import.meta.url).href,Yv=new URL(`22_14-CxNwA-iM.webp`,import.meta.url).href,Xv=new URL(`22_15-DAJwkIeX.webp`,import.meta.url).href,Zv=new URL(`22_16-C3lCYNeY.webp`,import.meta.url).href,Qv=new URL(`22_17-BNlI2dtm.webp`,import.meta.url).href,$v=new URL(`22_18-DBJO_rR2.webp`,import.meta.url).href,ey=new URL(`22_19-CKHdyHNi.webp`,import.meta.url).href,ty=new URL(`22_20-5RtPl8F3.webp`,import.meta.url).href,ny=new URL(`22_21-BoGSDe4x.webp`,import.meta.url).href,ry=new URL(`22_22-DdpCO9fO.webp`,import.meta.url).href,iy=new URL(`22_23--0vaepY6.webp`,import.meta.url).href,ay=new URL(`22_24-Becd3vEV.webp`,import.meta.url).href,oy=new URL(`22_25-Plj7d0EK.webp`,import.meta.url).href,sy=new URL(`22_26-B_ZAX0OV.webp`,import.meta.url).href,cy=new URL(`22_27--JdWG_Cs.webp`,import.meta.url).href,ly=new URL(`22_28-oBg8xXEC.webp`,import.meta.url).href,uy=new URL(`22_29-B4oTiNJd.webp`,import.meta.url).href,dy=new URL(`23_14-Di3hSlU_.webp`,import.meta.url).href,fy=new URL(`23_15-CROMGdAt.webp`,import.meta.url).href,py=new URL(`23_16-CCi9iXg9.webp`,import.meta.url).href,my=new URL(`23_17-Ch8_ldmj.webp`,import.meta.url).href,hy=new URL(`23_18-BBNqOoeB.webp`,import.meta.url).href,gy=new URL(`23_19-D78U2r36.webp`,import.meta.url).href,_y=new URL(`23_20-BiLYKWTn.webp`,import.meta.url).href,vy=new URL(`23_21-1FskgwUY.webp`,import.meta.url).href,yy=new URL(`23_22-DuNXZDzP.webp`,import.meta.url).href,by=new URL(`23_23-Brut14mu.webp`,import.meta.url).href,xy=new URL(`23_24-CkgPbEs0.webp`,import.meta.url).href,Sy=new URL(`23_25-Cmv01GGz.webp`,import.meta.url).href,Cy=new URL(`23_26-BnvMQgo1.webp`,import.meta.url).href,wy=new URL(`23_27-Csqn80lZ.webp`,import.meta.url).href,Ty=new URL(`23_28-BMNP3S2O.webp`,import.meta.url).href,Ey=new URL(`24_16-DcSDun8Z.webp`,import.meta.url).href,Dy=new URL(`24_17-DR3PD4ZF.webp`,import.meta.url).href,Oy=new URL(`24_18-X1Plwz7L.webp`,import.meta.url).href,ky=new URL(`24_19-DVCZgodN.webp`,import.meta.url).href,Ay=new URL(`24_20-B_Y16YZX.webp`,import.meta.url).href,jy=new URL(`24_21-1NAn99Ga.webp`,import.meta.url).href,My=new URL(`24_24-ChYGUAQP.webp`,import.meta.url).href,Ny=new URL(`24_25-8xXuQsz0.webp`,import.meta.url).href,Py=new URL(`24_26-D8Ib5sBr.webp`,import.meta.url).href,Fy=new URL(`24_27-ChVZtJEm.webp`,import.meta.url).href,Iy=new URL(`24_28-BlJ-Gnhn.webp`,import.meta.url).href,Ly=new URL(`24_29-4LJ9dH_S.webp`,import.meta.url).href,Ry=new URL(`24_33-DSWJTc8v.webp`,import.meta.url).href,zy=new URL(`25_18-awydRk5T.webp`,import.meta.url).href,By=new URL(`25_19-D6LzdfwM.webp`,import.meta.url).href,Vy=new URL(`25_20-niNSsBSq.webp`,import.meta.url).href,Hy=new URL(`25_21-flk_LeeW.webp`,import.meta.url).href,Uy=new URL(`25_23-syKqSfdd.webp`,import.meta.url).href,Wy=new URL(`25_24-CL9zX_KO.webp`,import.meta.url).href,Gy=new URL(`25_25-B4rzV1zk.webp`,import.meta.url).href,Ky=new URL(`25_26-Dr0yTMcT.webp`,import.meta.url).href,qy=new URL(`25_27-BH9YrznE.webp`,import.meta.url).href,Jy=new URL(`25_29-DQrLvN0p.webp`,import.meta.url).href,Yy=new URL(`26_21-DFhYzhCt.webp`,import.meta.url).href,Xy=new URL(`26_23-BPbx2Sxa.webp`,import.meta.url).href,Zy=new URL(`26_24-CsF7uTAi.webp`,import.meta.url).href,Qy=new URL(`26_25-Cg3eOC1O.webp`,import.meta.url).href,$y=new URL(`26_26-DayXuHYn.webp`,import.meta.url).href,e2=new URL(`26_31-B2qfW1Fj.webp`,import.meta.url).href,t2=new URL(`26_32-BPZz2Q1e.webp`,import.meta.url).href,n2=new URL(`27_24-BeJwv09a.webp`,import.meta.url).href,r2=new URL(`27_25-Y-vYBs2B.webp`,import.meta.url).href,i2=new URL(`2_24-BSclCpYx.webp`,import.meta.url).href,a2=new URL(`2_25-BP-Z50r3.webp`,import.meta.url).href,o2=new URL(`2_26-COfrHFs_.webp`,import.meta.url).href,s2=new URL(`2_27-BJwoGquU.webp`,import.meta.url).href,c2=new URL(`2_28-mZuxpLJ5.webp`,import.meta.url).href,l2=new URL(`2_29-BianiryY.webp`,import.meta.url).href,u2=new URL(`2_36-CABJcr4h.webp`,import.meta.url).href,d2=new URL(`2_37-DyvJ0EEV.webp`,import.meta.url).href,f2=new URL(`2_38-DLIoSTiw.webp`,import.meta.url).href,p2=new URL(`2_39-Dpi2feCv.webp`,import.meta.url).href,m2=new URL(`3_21-DfYmbFAi.webp`,import.meta.url).href,h2=new URL(`3_22-Cr-pHR_T.webp`,import.meta.url).href,g2=new URL(`3_23-IsPn-qOI.webp`,import.meta.url).href,_2=new URL(`3_24-BahykMK9.webp`,import.meta.url).href,v2=new URL(`3_25-DoWB7bnt.webp`,import.meta.url).href,y2=new URL(`3_26-C4gYMOjZ.webp`,import.meta.url).href,b2=new URL(`3_27-DvrdnINS.webp`,import.meta.url).href,x2=new URL(`3_28-BU5kYhlt.webp`,import.meta.url).href,S2=new URL(`3_29-X_sazk6e.webp`,import.meta.url).href,C2=new URL(`3_35-BoEiJe9y.webp`,import.meta.url).href,w2=new URL(`3_36-CzTcOwcb.webp`,import.meta.url).href,T2=new URL(`3_37-su6BlUkR.webp`,import.meta.url).href,E2=new URL(`3_38-BY46DBU2.webp`,import.meta.url).href,D2=new URL(`3_39-CBPfkDAl.webp`,import.meta.url).href,O2=new URL(`4_22-_iX0-5xB.webp`,import.meta.url).href,k2=new URL(`4_23-DP4WaRbo.webp`,import.meta.url).href,A2=new URL(`4_24-Ds7ympgA.webp`,import.meta.url).href,j2=new URL(`4_25-7r0xJ0Wg.webp`,import.meta.url).href,M2=new URL(`4_26-CHueQ_IT.webp`,import.meta.url).href,N2=new URL(`4_27-BMeQMREl.webp`,import.meta.url).href,P2=new URL(`4_28-IAjLKgZS.webp`,import.meta.url).href,F2=new URL(`4_29-DagE227E.webp`,import.meta.url).href,I2=new URL(`4_35-CVizCUHG.webp`,import.meta.url).href,L2=new URL(`4_36-BzRkZS82.webp`,import.meta.url).href,R2=new URL(`5_22-B5D5HToB.webp`,import.meta.url).href,z2=new URL(`5_23-BvwFKLhl.webp`,import.meta.url).href,B2=new URL(`5_24-Df71wIdu.webp`,import.meta.url).href,V2=new URL(`5_25-BYM9WNvW.webp`,import.meta.url).href,H2=new URL(`5_26-wI5s2Mm8.webp`,import.meta.url).href,U2=new URL(`5_27-BgaVgHCp.webp`,import.meta.url).href,W2=new URL(`5_28-Yznhjwkt.webp`,import.meta.url).href,G2=new URL(`5_29-D5WShLmH.webp`,import.meta.url).href,K2=new URL(`5_30-CasYxCgp.webp`,import.meta.url).href,q2=new URL(`5_31-Ct3FduCI.webp`,import.meta.url).href,J2=new URL(`6_18-BR7_-2-H.webp`,import.meta.url).href,Y2=new URL(`6_19-tOChJQ2A.webp`,import.meta.url).href,X2=new URL(`6_21-D9PzndUs.webp`,import.meta.url).href,Z2=new URL(`6_22-B0Zkth8R.webp`,import.meta.url).href,Q2=new URL(`6_23-CWEX2Aaw.webp`,import.meta.url).href,$2=new URL(`6_24-CPZf0uC-.webp`,import.meta.url).href,e4=new URL(`6_25-CHv0zu7M.webp`,import.meta.url).href,t4=new URL(`6_26-rQn6ggbs.webp`,import.meta.url).href,n4=new URL(`6_27-sA0gHF-e.webp`,import.meta.url).href,r4=new URL(`6_28-CcECASBZ.webp`,import.meta.url).href,i4=new URL(`6_29-BTsOW3wj.webp`,import.meta.url).href,a4=new URL(`6_30-BzfUw0v-.webp`,import.meta.url).href,o4=new URL(`7_17-C54Ex_Zj.webp`,import.meta.url).href,s4=new URL(`7_18-ZmP6MBmf.webp`,import.meta.url).href,c4=new URL(`7_19-Dl4B0LBt.webp`,import.meta.url).href,l4=new URL(`7_20-DNEUnjVx.webp`,import.meta.url).href,u4=new URL(`7_21-CS6_lJhy.webp`,import.meta.url).href,d4=new URL(`7_22-eRwVPqTe.webp`,import.meta.url).href,f4=new URL(`7_23-BFdz21V7.webp`,import.meta.url).href,p4=new URL(`7_24-Cu4OMeMU.webp`,import.meta.url).href,m4=new URL(`7_25-BTc65pxa.webp`,import.meta.url).href,h4=new URL(`7_26-BWiWvu_C.webp`,import.meta.url).href,g4=new URL(`7_27-CPDY-E2G.webp`,import.meta.url).href,_4=new URL(`7_28-DKr4vbAd.webp`,import.meta.url).href,v4=new URL(`8_17-DJ652RO0.webp`,import.meta.url).href,y4=new URL(`8_18-CaPKO5kx.webp`,import.meta.url).href,b4=new URL(`8_19-BXeSQypT.webp`,import.meta.url).href,x4=new URL(`8_20-BYNKArB_.webp`,import.meta.url).href,S4=new URL(`8_21-CqbmynG6.webp`,import.meta.url).href,C4=new URL(`8_22-CchZc2fR.webp`,import.meta.url).href,w4=new URL(`8_23-BisTEwQu.webp`,import.meta.url).href,T4=new URL(`8_24-BLMmMjN1.webp`,import.meta.url).href,E4=new URL(`8_25-BjW6diAY.webp`,import.meta.url).href,D4=new URL(`8_26-CJBJC9VD.webp`,import.meta.url).href,O4=new URL(`8_27-BpMXyWYT.webp`,import.meta.url).href,k4=new URL(`8_28-ixOj-RNq.webp`,import.meta.url).href,A4=new URL(`9_16-BxWjGp97.webp`,import.meta.url).href,j4=new URL(`9_17-BZTMcWgB.webp`,import.meta.url).href,M4=new URL(`9_18-w__HArDb.webp`,import.meta.url).href,N4=new URL(`9_19-BXgxuj1o.webp`,import.meta.url).href,P4=new URL(`9_20-Cm8h87Q3.webp`,import.meta.url).href,F4=new URL(`9_21-Bcojee5s.webp`,import.meta.url).href,I4=new URL(`9_22-s6iPxwqE.webp`,import.meta.url).href,L4=new URL(`9_23-Dv9xN9f1.webp`,import.meta.url).href,R4=new URL(`9_24-jbsEDeJt.webp`,import.meta.url).href,z4=new URL(`9_25-BO2mz5pR.webp`,import.meta.url).href,B4=new URL(`9_26-CmOUOAtP.webp`,import.meta.url).href,V4=new URL(`9_27-B0BVpjI_.webp`,import.meta.url).href,H4=new URL(`9_28-B68buOIe.webp`,import.meta.url).href,U4=new URL(`9_29-BAuBRHxy.webp`,import.meta.url).href,W4=new URL(`9_31-BVlzXe1l.webp`,import.meta.url).href,G4=new URL(`10_44-BZrbfXvL.webp`,import.meta.url).href,K4=new URL(`10_45-DIYcma6b.webp`,import.meta.url).href,q4=new URL(`10_50-B_93DWBo.webp`,import.meta.url).href,J4=new URL(`10_51-B4E_C6o9.webp`,import.meta.url).href,Y4=new URL(`10_55-CSHRaC84.webp`,import.meta.url).href,X4=new URL(`10_56-B99vQ0F3.webp`,import.meta.url).href,Z4=new URL(`10_57-4rFIoVyk.webp`,import.meta.url).href,Q4=new URL(`11_44-DxPM3_Zb.webp`,import.meta.url).href,$4=new URL(`11_45-Ccceg7S1.webp`,import.meta.url).href,e3=new URL(`11_51-ii_X9CtA.webp`,import.meta.url).href,t3=new URL(`11_54-ImuXrv7l.webp`,import.meta.url).href,n3=new URL(`11_55-B8tV1xa9.webp`,import.meta.url).href,r3=new URL(`11_56-DRDJXxKH.webp`,import.meta.url).href,i3=new URL(`11_60-JPblj6cO.webp`,import.meta.url).href,a3=new URL(`12_44-BachJPYd.webp`,import.meta.url).href,o3=new URL(`12_45-B8EIXOTh.webp`,import.meta.url).href,s3=new URL(`12_46-wMn-hFNM.webp`,import.meta.url).href,c3=new URL(`12_47-CL-t2G8f.webp`,import.meta.url).href,l3=new URL(`12_48-N6NfZweo.webp`,import.meta.url).href,u3=new URL(`12_53-CpdO18fD.webp`,import.meta.url).href,d3=new URL(`12_54-CiD7JYnn.webp`,import.meta.url).href,f3=new URL(`12_55-CXUNyTlD.webp`,import.meta.url).href,p3=new URL(`12_56-tezfj0Dy.webp`,import.meta.url).href,m3=new URL(`13_43-ChJyJWII.webp`,import.meta.url).href,h3=new URL(`13_44-sShC4j3h.webp`,import.meta.url).href,g3=new URL(`13_45-DliDjt-i.webp`,import.meta.url).href,_3=new URL(`13_47-B7EtHCtp.webp`,import.meta.url).href,v3=new URL(`13_48-BKb0YMxT.webp`,import.meta.url).href,y3=new URL(`13_49-Hp2_aKGS.webp`,import.meta.url).href,b3=new URL(`13_53-D3Ouhjvu.webp`,import.meta.url).href,x3=new URL(`13_54-DAzEoEJt.webp`,import.meta.url).href,S3=new URL(`13_55-DchBM1tK.webp`,import.meta.url).href,C3=new URL(`13_56-CfrIpsLd.webp`,import.meta.url).href,w3=new URL(`13_57-Chwh7P6P.webp`,import.meta.url).href,T3=new URL(`14_40-fmKW0dRu.webp`,import.meta.url).href,E3=new URL(`14_41-dWWXVfJn.webp`,import.meta.url).href,D3=new URL(`14_42-BaG64v6l.webp`,import.meta.url).href,O3=new URL(`14_43-sD1GNG1n.webp`,import.meta.url).href,k3=new URL(`14_44-Bsr3jIXz.webp`,import.meta.url).href,A3=new URL(`14_46-B4oED0Ic.webp`,import.meta.url).href,j3=new URL(`14_47-Cs7U-FwQ.webp`,import.meta.url).href,M3=new URL(`14_48-BDxZgQtN.webp`,import.meta.url).href,N3=new URL(`14_49-CNsA0sew.webp`,import.meta.url).href,P3=new URL(`14_53-CnTbH1c3.webp`,import.meta.url).href,F3=new URL(`14_54-CN9R-1CW.webp`,import.meta.url).href,I3=new URL(`14_55-Ca-42yHh.webp`,import.meta.url).href,L3=new URL(`14_56-CirN_aqq.webp`,import.meta.url).href,R3=new URL(`14_57-DQHueOgG.webp`,import.meta.url).href,z3=new URL(`15_37-BfViPdFB.webp`,import.meta.url).href,B3=new URL(`15_39-BuKcGH1n.webp`,import.meta.url).href,V3=new URL(`15_40-Ban_WOj9.webp`,import.meta.url).href,H3=new URL(`15_41-CQQO6SAg.webp`,import.meta.url).href,U3=new URL(`15_42-DExBPSj7.webp`,import.meta.url).href,W3=new URL(`15_44-DO-bp3sd.webp`,import.meta.url).href,G3=new URL(`15_45-BlV4XkkL.webp`,import.meta.url).href,K3=new URL(`15_46-B5uGPPOT.webp`,import.meta.url).href,q3=new URL(`15_49-C-4PxLyR.webp`,import.meta.url).href,J3=new URL(`15_50-DD8cOiGv.webp`,import.meta.url).href,Y3=new URL(`15_51-CB-R6VJB.webp`,import.meta.url).href,X3=new URL(`15_52-C7fnr6DH.webp`,import.meta.url).href,Z3=new URL(`15_53-CB7smLx8.webp`,import.meta.url).href,Q3=new URL(`15_54-jERx993F.webp`,import.meta.url).href,$3=new URL(`15_55-Co2VPdHq.webp`,import.meta.url).href,e6=new URL(`15_56-DOHWLcG7.webp`,import.meta.url).href,t6=new URL(`16_36-DzVppr3V.webp`,import.meta.url).href,n6=new URL(`16_37-BXgazODe.webp`,import.meta.url).href,r6=new URL(`16_38-C6g7dCg5.webp`,import.meta.url).href,i6=new URL(`16_39-BHE1N_J4.webp`,import.meta.url).href,a6=new URL(`16_40-BvKn_Njy.webp`,import.meta.url).href,o6=new URL(`16_41-vFIDVuNI.webp`,import.meta.url).href,s6=new URL(`16_49-Dd-dtehT.webp`,import.meta.url).href,c6=new URL(`16_50-CIN42foz.webp`,import.meta.url).href,l6=new URL(`16_51-B6WPUbl2.webp`,import.meta.url).href,u6=new URL(`16_52-BRK-gt5e.webp`,import.meta.url).href,d6=new URL(`16_53-BuOpfKGG.webp`,import.meta.url).href,f6=new URL(`16_56-Du6wapi1.webp`,import.meta.url).href,p6=new URL(`17_35-DlotkMJk.webp`,import.meta.url).href,m6=new URL(`17_36-DHlHTm9X.webp`,import.meta.url).href,h6=new URL(`17_39-BVxF4x3y.webp`,import.meta.url).href,g6=new URL(`17_40-L926atDg.webp`,import.meta.url).href,_6=new URL(`17_49-CBnajd89.webp`,import.meta.url).href,v6=new URL(`17_51-Dr7eVHS6.webp`,import.meta.url).href,y6=new URL(`17_52-B1hQr1da.webp`,import.meta.url).href,b6=new URL(`17_54-BAnuHnpH.webp`,import.meta.url).href,x6=new URL(`17_55-BTL1SBZC.webp`,import.meta.url).href,S6=new URL(`17_57-C6p7DCTT.webp`,import.meta.url).href,C6=new URL(`18_34-H-eS-pAQ.webp`,import.meta.url).href,w6=new URL(`18_35-B2n2Uj90.webp`,import.meta.url).href,T6=new URL(`18_39-BJr5wNnm.webp`,import.meta.url).href,E6=new URL(`18_40-B2gUTg20.webp`,import.meta.url).href,D6=new URL(`18_55-B2ubkEnr.webp`,import.meta.url).href,O6=new URL(`18_56-s00AgV8U.webp`,import.meta.url).href,k6=new URL(`18_57-CyxFETi4.webp`,import.meta.url).href,A6=new URL(`19_34-Byjb23cK.webp`,import.meta.url).href,j6=new URL(`19_35-DahpvSJn.webp`,import.meta.url).href,M6=new URL(`19_38-CtfZIlnj.webp`,import.meta.url).href,N6=new URL(`19_39-BGLgwH2d.webp`,import.meta.url).href,P6=new URL(`19_40-CxNK8HB-.webp`,import.meta.url).href,F6=new URL(`19_41-D1quzTOM.webp`,import.meta.url).href,I6=new URL(`19_48-Dq0FKuhG.webp`,import.meta.url).href,L6=new URL(`19_53-CV7q9FnX.webp`,import.meta.url).href,R6=new URL(`19_54-C4vvdfVn.webp`,import.meta.url).href,z6=new URL(`19_55-Cmi464tT.webp`,import.meta.url).href,B6=new URL(`19_56-eVLlbGnS.webp`,import.meta.url).href,V6=new URL(`19_57-BTbSDSua.webp`,import.meta.url).href,H6=new URL(`19_58-Cz7VXVud.webp`,import.meta.url).href,U6=new URL(`20_34-7yl4qeio.webp`,import.meta.url).href,W6=new URL(`20_35-2gT97te1.webp`,import.meta.url).href,G6=new URL(`20_36-CpZspDgY.webp`,import.meta.url).href,K6=new URL(`20_37-CvHKSEZz.webp`,import.meta.url).href,q6=new URL(`20_38-DfbhgkEG.webp`,import.meta.url).href,J6=new URL(`20_39-KcqLGvV1.webp`,import.meta.url).href,Y6=new URL(`20_40-ISfTMl-J.webp`,import.meta.url).href,X6=new URL(`20_41-BPGiT3RX.webp`,import.meta.url).href,Z6=new URL(`20_54-CK18NXto.webp`,import.meta.url).href,Q6=new URL(`20_55-CHTH8hIR.webp`,import.meta.url).href,$6=new URL(`20_56-Cp-zQBYE.webp`,import.meta.url).href,eb=new URL(`20_57-ByqTNhx3.webp`,import.meta.url).href,tb=new URL(`20_58-CzRngN6Q.webp`,import.meta.url).href,nb=new URL(`20_59-XXE1JQ7-.webp`,import.meta.url).href,rb=new URL(`21_32-Bo8rWYf4.webp`,import.meta.url).href,ib=new URL(`21_33-CEBEyNSv.webp`,import.meta.url).href,ab=new URL(`21_34-Cb0rsfK4.webp`,import.meta.url).href,ob=new URL(`21_35-D2r19HvY.webp`,import.meta.url).href,sb=new URL(`21_36-D_hncu1A.webp`,import.meta.url).href,cb=new URL(`21_37-qeGBY50m.webp`,import.meta.url).href,lb=new URL(`21_38-BXMQDM3A.webp`,import.meta.url).href,ub=new URL(`21_39-BgZ4Yxox.webp`,import.meta.url).href,db=new URL(`21_40-CeeyCGCV.webp`,import.meta.url).href,fb=new URL(`21_54-CACZVeAe.webp`,import.meta.url).href,pb=new URL(`21_56-XA3lamSF.webp`,import.meta.url).href,mb=new URL(`21_57-9OCX6u5O.webp`,import.meta.url).href,hb=new URL(`21_59-BLVUgbQu.webp`,import.meta.url).href,gb=new URL(`21_60-eAXO0_mx.webp`,import.meta.url).href,_b=new URL(`22_35-YRcT0v5w.webp`,import.meta.url).href,vb=new URL(`22_36-Do-ecAMb.webp`,import.meta.url).href,yb=new URL(`22_37-DhkCpxJ-.webp`,import.meta.url).href,bb=new URL(`22_38-CpcWf4wo.webp`,import.meta.url).href,xb=new URL(`22_39-CDUhOp7A.webp`,import.meta.url).href,Sb=new URL(`22_40-BFjw92g_.webp`,import.meta.url).href,Cb=new URL(`22_55-Bn1_iygV.webp`,import.meta.url).href,wb=new URL(`22_60-1gTnfN80.webp`,import.meta.url).href,Tb=new URL(`22_61-BDhteEzy.webp`,import.meta.url).href,Eb=new URL(`23_35-B0ontZQJ.webp`,import.meta.url).href,Db=new URL(`23_37-CZr3PbpJ.webp`,import.meta.url).href,Ob=new URL(`23_38-DmNsbNGW.webp`,import.meta.url).href,kb=new URL(`23_39-DpfzfE4G.webp`,import.meta.url).href,Ab=new URL(`23_41-DBmNe8qP.webp`,import.meta.url).href,jb=new URL(`23_44-DWfyw2Lp.webp`,import.meta.url).href,Mb=new URL(`23_45-BruWHO8B.webp`,import.meta.url).href,Nb=new URL(`23_55-B-aK5Meo.webp`,import.meta.url).href,Pb=new URL(`23_56-CdI2YQoA.webp`,import.meta.url).href,Fb=new URL(`24_33-BTWKPJv_.webp`,import.meta.url).href,Ib=new URL(`24_34-BW7UiuoC.webp`,import.meta.url).href,Lb=new URL(`24_35-CrMEpd5C.webp`,import.meta.url).href,Rb=new URL(`24_37-B3B2pvBb.webp`,import.meta.url).href,zb=new URL(`24_38-CxOPWgtv.webp`,import.meta.url).href,Bb=new URL(`24_46-DIbNTsO2.webp`,import.meta.url).href,Vb=new URL(`24_53-CPfAF8jp.webp`,import.meta.url).href,Hb=new URL(`24_54-Do0C-PWb.webp`,import.meta.url).href,Ub=new URL(`24_55-uU6yDnM8.webp`,import.meta.url).href,Wb=new URL(`24_56-ZnPNPAka.webp`,import.meta.url).href,Gb=new URL(`24_57-D45nkpAG.webp`,import.meta.url).href,Kb=new URL(`25_32-BUQdEDIV.webp`,import.meta.url).href,qb=new URL(`25_33-Bxuw-05A.webp`,import.meta.url).href,Jb=new URL(`25_34-D5N79z3i.webp`,import.meta.url).href,Yb=new URL(`25_35-C6Oye43R.webp`,import.meta.url).href,Xb=new URL(`25_36-B3Q3YOD4.webp`,import.meta.url).href,Zb=new URL(`25_53-eXg38jB5.webp`,import.meta.url).href,Qb=new URL(`25_54-Dg6q44W6.webp`,import.meta.url).href,$b=new URL(`25_55-CQXU8Skk.webp`,import.meta.url).href,e8=new URL(`25_56-IBteI7DR.webp`,import.meta.url).href,t8=new URL(`26_10-D4tLc54q.webp`,import.meta.url).href,n8=new URL(`26_17-h4OgW_om.webp`,import.meta.url).href,r8=new URL(`26_19-DGdYB2lR.webp`,import.meta.url).href,i8=new URL(`26_31-CA00ot2M.webp`,import.meta.url).href,a8=new URL(`26_32-DZFrTvI7.webp`,import.meta.url).href,o8=new URL(`26_33-BU5M6RLp.webp`,import.meta.url).href,s8=new URL(`26_34-CSdl74Ne.webp`,import.meta.url).href,c8=new URL(`26_35-BxiLPsBi.webp`,import.meta.url).href,l8=new URL(`26_37-Bm98Z0aT.webp`,import.meta.url).href,u8=new URL(`26_40-CYTCoKRH.webp`,import.meta.url).href,d8=new URL(`26_41-DBYWjT5L.webp`,import.meta.url).href,f8=new URL(`26_42-CZFmcfOA.webp`,import.meta.url).href,p8=new URL(`26_51-Bs4e8qqi.webp`,import.meta.url).href,m8=new URL(`26_52-Do6EleYI.webp`,import.meta.url).href,h8=new URL(`26_53-C1zYQ_-y.webp`,import.meta.url).href,g8=new URL(`26_54-DyendyJ1.webp`,import.meta.url).href,_8=new URL(`26_55-BTIVKDl1.webp`,import.meta.url).href,v8=new URL(`26_6-C_CQ5gQi.webp`,import.meta.url).href,y8=new URL(`26_7-DVATqjpy.webp`,import.meta.url).href,b8=new URL(`26_8-D8Dz-VAw.webp`,import.meta.url).href,x8=new URL(`26_9-B_qgQMb7.webp`,import.meta.url).href,S8=new URL(`27_10-B4hEVyc5.webp`,import.meta.url).href,C8=new URL(`27_11-DP1UUVku.webp`,import.meta.url).href,w8=new URL(`27_12-BkXOFpFr.webp`,import.meta.url).href,T8=new URL(`27_16-6fd4z-zd.webp`,import.meta.url).href,E8=new URL(`27_17-2gfQIu_2.webp`,import.meta.url).href,D8=new URL(`27_31-BtuAOC2N.webp`,import.meta.url).href,O8=new URL(`27_32-BtnrGCgv.webp`,import.meta.url).href,k8=new URL(`27_33-CXSTup-i.webp`,import.meta.url).href,A8=new URL(`27_34-CKgeLUSc.webp`,import.meta.url).href,j8=new URL(`27_35-QDL_lvUY.webp`,import.meta.url).href,M8=new URL(`27_36-CN7TSRlp.webp`,import.meta.url).href,N8=new URL(`27_37-BlsEykjw.webp`,import.meta.url).href,P8=new URL(`27_41-BE4tyFIH.webp`,import.meta.url).href,F8=new URL(`27_42-txEPTVjI.webp`,import.meta.url).href,I8=new URL(`27_50-Ga-JkfU9.webp`,import.meta.url).href,L8=new URL(`27_51-CE4oafkY.webp`,import.meta.url).href,R8=new URL(`27_52-BKJDgG_3.webp`,import.meta.url).href,z8=new URL(`27_53-DPq_i5lf.webp`,import.meta.url).href,B8=new URL(`27_54-tks_gEs5.webp`,import.meta.url).href,V8=new URL(`27_55-C0E02kkt.webp`,import.meta.url).href,H8=new URL(`27_56-CmAnmL37.webp`,import.meta.url).href,U8=new URL(`27_6-RtvLtxwF.webp`,import.meta.url).href,W8=new URL(`27_7-Z6OMwe4y.webp`,import.meta.url).href,G8=new URL(`27_8-CA9zsX0R.webp`,import.meta.url).href,K8=new URL(`27_9-DeeUMsiI.webp`,import.meta.url).href,q8=new URL(`28_10-CV2XCZqa.webp`,import.meta.url).href,J8=new URL(`28_11-Pum67_HV.webp`,import.meta.url).href,Y8=new URL(`28_12-DE0ICe83.webp`,import.meta.url).href,X8=new URL(`28_13-2AD7qvGE.webp`,import.meta.url).href,Z8=new URL(`28_15-CV1Kmde3.webp`,import.meta.url).href,Q8=new URL(`28_16-CmRYvwM8.webp`,import.meta.url).href,$8=new URL(`28_31-CJkk4bud.webp`,import.meta.url).href,ex=new URL(`28_32-Dg69SyVK.webp`,import.meta.url).href,tx=new URL(`28_33-Cn4QBscz.webp`,import.meta.url).href,nx=new URL(`28_34-Bx87w4GA.webp`,import.meta.url).href,rx=new URL(`28_35-D218bPiT.webp`,import.meta.url).href,ix=new URL(`28_36-BkEofYdf.webp`,import.meta.url).href,ax=new URL(`28_37-Bh1SqLyK.webp`,import.meta.url).href,ox=new URL(`28_50-6HVZHfEw.webp`,import.meta.url).href,sx=new URL(`28_51-DdS-tFMu.webp`,import.meta.url).href,cx=new URL(`28_52-e2CAcVDE.webp`,import.meta.url).href,lx=new URL(`28_53-BP9MFOMN.webp`,import.meta.url).href,ux=new URL(`28_54-CidvcmDD.webp`,import.meta.url).href,dx=new URL(`28_55-DOVmErv3.webp`,import.meta.url).href,fx=new URL(`28_56-D8XTWp5E.webp`,import.meta.url).href,px=new URL(`28_57-BMVywhjP.webp`,import.meta.url).href,mx=new URL(`28_58-Dy4HXtsu.webp`,import.meta.url).href,hx=new URL(`28_6-OaO-Q5r_.webp`,import.meta.url).href,gx=new URL(`28_7-el8nFG9l.webp`,import.meta.url).href,_x=new URL(`28_8-BZCzEfQw.webp`,import.meta.url).href,vx=new URL(`28_9-DzmQmznB.webp`,import.meta.url).href,yx=new URL(`29_10-Dq94KcuD.webp`,import.meta.url).href,bx=new URL(`29_11-BDC9Zt_a.webp`,import.meta.url).href,xx=new URL(`29_12-hDmhn3sX.webp`,import.meta.url).href,Sx=new URL(`29_13-DNugRdSb.webp`,import.meta.url).href,Cx=new URL(`29_14-_csk34IB.webp`,import.meta.url).href,wx=new URL(`29_15-aQYVZ23e.webp`,import.meta.url).href,Tx=new URL(`29_19-ChO3sm-H.webp`,import.meta.url).href,Ex=new URL(`29_30-BkwbGjNn.webp`,import.meta.url).href,Dx=new URL(`29_31-DJjye1cx.webp`,import.meta.url).href,Ox=new URL(`29_32-CNo5fLnA.webp`,import.meta.url).href,kx=new URL(`29_33-BLyCdxNc.webp`,import.meta.url).href,Ax=new URL(`29_34-7ar7Jbrk.webp`,import.meta.url).href,jx=new URL(`29_35-DapQGqJz.webp`,import.meta.url).href,Mx=new URL(`29_36-CEpXElv-.webp`,import.meta.url).href,Nx=new URL(`29_37-BhH657qz.webp`,import.meta.url).href,Px=new URL(`29_4-CQkf6kck.webp`,import.meta.url).href,Fx=new URL(`29_5-BHwuts9S.webp`,import.meta.url).href,Ix=new URL(`29_50-CbpdIDOf.webp`,import.meta.url).href,Lx=new URL(`29_51-CUpuBDsA.webp`,import.meta.url).href,Rx=new URL(`29_52-CVPOdpyd.webp`,import.meta.url).href,zx=new URL(`29_53-9fOWRJGx.webp`,import.meta.url).href,Bx=new URL(`29_54-QslpoOiH.webp`,import.meta.url).href,Vx=new URL(`29_55-C0GkfWie.webp`,import.meta.url).href,Hx=new URL(`29_56-SsuCzFyT.webp`,import.meta.url).href,Ux=new URL(`29_59-DyGjHJSb.webp`,import.meta.url).href,Wx=new URL(`29_7-BwrBmiix.webp`,import.meta.url).href,Gx=new URL(`29_8-BtTvHQeo.webp`,import.meta.url).href,Kx=new URL(`29_9-Dq4ChsW7.webp`,import.meta.url).href,qx=new URL(`30_10-B3mDG30O.webp`,import.meta.url).href,Jx=new URL(`30_11-DTFdk4aK.webp`,import.meta.url).href,Yx=new URL(`30_13-BN40MDfK.webp`,import.meta.url).href,Xx=new URL(`30_19-BvcmXHl9.webp`,import.meta.url).href,Zx=new URL(`30_20-BNSgdCCD.webp`,import.meta.url).href,Qx=new URL(`30_21-DmvnvkXZ.webp`,import.meta.url).href,$x=new URL(`30_27-sJbhK4vh.webp`,import.meta.url).href,e5=new URL(`30_28-BUq_UZS1.webp`,import.meta.url).href,t5=new URL(`30_29-QhGyqKGy.webp`,import.meta.url).href,n5=new URL(`30_30-BzgOE3Mc.webp`,import.meta.url).href,r5=new URL(`30_31-C16N_caE.webp`,import.meta.url).href,i5=new URL(`30_34-PnnhoDYU.webp`,import.meta.url).href,a5=new URL(`30_35-ChLp4S_S.webp`,import.meta.url).href,o5=new URL(`30_36-BcSWM6wl.webp`,import.meta.url).href,s5=new URL(`30_37-Cqr1aQUK.webp`,import.meta.url).href,c5=new URL(`30_4-BOll5_QF.webp`,import.meta.url).href,l5=new URL(`30_49-CMi-Vij4.webp`,import.meta.url).href,u5=new URL(`30_5-FxUVv-J7.webp`,import.meta.url).href,d5=new URL(`30_50-Dzy-eRbs.webp`,import.meta.url).href,f5=new URL(`30_51-DllhABBa.webp`,import.meta.url).href,p5=new URL(`30_52-HirDzaxK.webp`,import.meta.url).href,m5=new URL(`30_54-DhLdiunF.webp`,import.meta.url).href,h5=new URL(`30_6-LdjORFZn.webp`,import.meta.url).href,g5=new URL(`31_10-CpebO6It.webp`,import.meta.url).href,_5=new URL(`31_11-y3HFdH8u.webp`,import.meta.url).href,v5=new URL(`31_12-B1hbZCAz.webp`,import.meta.url).href,y5=new URL(`31_13-DTDSP02Q.webp`,import.meta.url).href,b5=new URL(`31_20-CWMmya_M.webp`,import.meta.url).href,x5=new URL(`31_21-CcpYJxTU.webp`,import.meta.url).href,S5=new URL(`31_22-I7bhs_vT.webp`,import.meta.url).href,C5=new URL(`31_23-8J2FBzWY.webp`,import.meta.url).href,w5=new URL(`31_24-Chw7H-PH.webp`,import.meta.url).href,T5=new URL(`31_25-ConPxVw5.webp`,import.meta.url).href,E5=new URL(`31_26-BCocQIsU.webp`,import.meta.url).href,D5=new URL(`31_27-COKItnCh.webp`,import.meta.url).href,O5=new URL(`31_28-CmcNR5k8.webp`,import.meta.url).href,k5=new URL(`31_30-Dy4zroMH.webp`,import.meta.url).href,A5=new URL(`31_31-CazHDs8u.webp`,import.meta.url).href,j5=new URL(`31_35-qYRJjyZn.webp`,import.meta.url).href,M5=new URL(`31_36-CsbXqz7H.webp`,import.meta.url).href,N5=new URL(`31_37-DnYczpBi.webp`,import.meta.url).href,P5=new URL(`31_41-WHaOH7Ql.webp`,import.meta.url).href,F5=new URL(`31_48-C3vkTOSi.webp`,import.meta.url).href,I5=new URL(`31_49-BkaC_0Wm.webp`,import.meta.url).href,L5=new URL(`31_5-BOxb_KtH.webp`,import.meta.url).href,R5=new URL(`31_50-DEWVk1ff.webp`,import.meta.url).href,z5=new URL(`31_59-DN5WI48I.webp`,import.meta.url).href,B5=new URL(`31_6-CuPnZiyE.webp`,import.meta.url).href,V5=new URL(`31_60-BnXcL6BG.webp`,import.meta.url).href,H5=new URL(`31_61-CqTi0iTO.webp`,import.meta.url).href,U5=new URL(`31_9-D4E5KxTy.webp`,import.meta.url).href,W5=new URL(`32_10-BF2mEdUC.webp`,import.meta.url).href,G5=new URL(`32_11-o_bo3A8u.webp`,import.meta.url).href,K5=new URL(`32_22-CHWZmOaO.webp`,import.meta.url).href,q5=new URL(`32_23-BcWhWg_y.webp`,import.meta.url).href,J5=new URL(`32_24-BBJb7B0W.webp`,import.meta.url).href,Y5=new URL(`32_25-C20DWwDD.webp`,import.meta.url).href,X5=new URL(`32_26-KSE2Rj3H.webp`,import.meta.url).href,Z5=new URL(`32_27-CXzD5WS7.webp`,import.meta.url).href,Q5=new URL(`32_30-C_ubfIV0.webp`,import.meta.url).href,$5=new URL(`32_31-BH-mhfY0.webp`,import.meta.url).href,e7=new URL(`32_39-CzN586kp.webp`,import.meta.url).href,t7=new URL(`32_40-DpjfKV3b.webp`,import.meta.url).href,n7=new URL(`32_41-BQZIx5c4.webp`,import.meta.url).href,r7=new URL(`32_42-BixyrMyg.webp`,import.meta.url).href,i7=new URL(`32_43-Ctx94YHY.webp`,import.meta.url).href,a7=new URL(`32_51-_CxAYjcS.webp`,import.meta.url).href,o7=new URL(`32_59-DrYnWlqc.webp`,import.meta.url).href,s7=new URL(`32_60-Dj8pd6m5.webp`,import.meta.url).href,c7=new URL(`32_61-CFee-56e.webp`,import.meta.url).href,l7=new URL(`32_8-Xxrjv79t.webp`,import.meta.url).href,u7=new URL(`32_9-CAaJTlHh.webp`,import.meta.url).href,d7=new URL(`33_11-OwhaY2Bc.webp`,import.meta.url).href,f7=new URL(`33_25-BT0eOfQ5.webp`,import.meta.url).href,p7=new URL(`33_37-kBZbwE44.webp`,import.meta.url).href,m7=new URL(`33_38-Ckk2IBVR.webp`,import.meta.url).href,h7=new URL(`33_39-D_BW47rM.webp`,import.meta.url).href,g7=new URL(`33_40-B0_AeMit.webp`,import.meta.url).href,_7=new URL(`33_41-DP9esLAN.webp`,import.meta.url).href,v7=new URL(`33_42-DbBJAC92.webp`,import.meta.url).href,y7=new URL(`33_43-DzA5ZlyS.webp`,import.meta.url).href,b7=new URL(`33_44-BsEsYWPN.webp`,import.meta.url).href,x7=new URL(`33_46-D7FY6qiF.webp`,import.meta.url).href,S7=new URL(`33_47-CPTW1ryS.webp`,import.meta.url).href,C7=new URL(`33_50-Bf6nd4v5.webp`,import.meta.url).href,w7=new URL(`33_51-BD3W1gPc.webp`,import.meta.url).href,T7=new URL(`33_52-WDTXHN0G.webp`,import.meta.url).href,E7=new URL(`33_56--Q5lYh_W.webp`,import.meta.url).href,D7=new URL(`33_57-CbKRO92x.webp`,import.meta.url).href,O7=new URL(`33_58-ycSpx76I.webp`,import.meta.url).href,k7=new URL(`33_60-NJ25Ds0e.webp`,import.meta.url).href,A7=new URL(`33_61-BW7JAk_e.webp`,import.meta.url).href,j7=new URL(`33_62-CGL8sIt9.webp`,import.meta.url).href,M7=new URL(`33_9-BY0XNGGE.webp`,import.meta.url).href,N7=new URL(`34_10-B9QcoVHa.webp`,import.meta.url).href,P7=new URL(`34_11-DMUpc0gk.webp`,import.meta.url).href,F7=new URL(`34_13-DQjFDJ8T.webp`,import.meta.url).href,I7=new URL(`34_14-CPb24gqV.webp`,import.meta.url).href,L7=new URL(`34_37-BY8rkDbr.webp`,import.meta.url).href,R7=new URL(`34_38-D4VNe4IL.webp`,import.meta.url).href,z7=new URL(`34_39-Biv0C5bN.webp`,import.meta.url).href,B7=new URL(`34_40-CCJQc5-3.webp`,import.meta.url).href,V7=new URL(`34_41-DJMpwgvX.webp`,import.meta.url).href,H7=new URL(`34_42-DRoZ_nNF.webp`,import.meta.url).href,U7=new URL(`34_46-DyR1QDm3.webp`,import.meta.url).href,W7=new URL(`34_47-DOGh-ewK.webp`,import.meta.url).href,G7=new URL(`34_48-Csx1GGoo.webp`,import.meta.url).href,K7=new URL(`34_49-B1Qe0eBv.webp`,import.meta.url).href,q7=new URL(`34_50-DkYGKVHd.webp`,import.meta.url).href,J7=new URL(`34_51-BZRDqNQc.webp`,import.meta.url).href,Y7=new URL(`34_52-DdWJu2Qa.webp`,import.meta.url).href,X7=new URL(`34_56-pIZ73txl.webp`,import.meta.url).href,Z7=new URL(`34_57-CEZgl60l.webp`,import.meta.url).href,Q7=new URL(`34_58-C8aaVgaL.webp`,import.meta.url).href,$7=new URL(`34_59-VYUSuyQE.webp`,import.meta.url).href,e9=new URL(`34_60-D7gYaX6Y.webp`,import.meta.url).href,t9=new URL(`34_9-1SwwjHH0.webp`,import.meta.url).href,n9=new URL(`35_12-CiCnVFDy.webp`,import.meta.url).href,r9=new URL(`35_13-G-BEuVvf.webp`,import.meta.url).href,i9=new URL(`35_14-DNGu4fs2.webp`,import.meta.url).href,a9=new URL(`35_15-cW-gB_6s.webp`,import.meta.url).href,o9=new URL(`35_16-DirNvJxS.webp`,import.meta.url).href,s9=new URL(`35_17-D-MIbzov.webp`,import.meta.url).href,c9=new URL(`35_18-CAjU2PnL.webp`,import.meta.url).href,l9=new URL(`35_37-D3AuGP3i.webp`,import.meta.url).href,u9=new URL(`35_38-CHiGW2af.webp`,import.meta.url).href,d9=new URL(`35_39-B0uNoopH.webp`,import.meta.url).href,f9=new URL(`35_40-Ix7mNBEx.webp`,import.meta.url).href,p9=new URL(`35_41-DBZ7W171.webp`,import.meta.url).href,m9=new URL(`35_42-BvWQM7aX.webp`,import.meta.url).href,h9=new URL(`35_46-CGhtahPe.webp`,import.meta.url).href,g9=new URL(`35_47-Cz1bNN3v.webp`,import.meta.url).href,_9=new URL(`35_48-Bbelqid2.webp`,import.meta.url).href,v9=new URL(`35_49-BKzpY6Ik.webp`,import.meta.url).href,y9=new URL(`35_50-CEaAzRQh.webp`,import.meta.url).href,b9=new URL(`35_51-CoNmPI_6.webp`,import.meta.url).href,x9=new URL(`35_53-DCKNJYF-.webp`,import.meta.url).href,S9=new URL(`35_54-T3ytc_61.webp`,import.meta.url).href,C9=new URL(`35_55-DK7hNR_J.webp`,import.meta.url).href,w9=new URL(`35_57-D99SvJMc.webp`,import.meta.url).href,T9=new URL(`35_58-CAZdtP5S.webp`,import.meta.url).href,E9=new URL(`35_59-CR31XGtt.webp`,import.meta.url).href,D9=new URL(`36_12-BlJnh7PZ.webp`,import.meta.url).href,O9=new URL(`36_13-DBf0jNbu.webp`,import.meta.url).href,k9=new URL(`36_38-CPH-rG2b.webp`,import.meta.url).href,A9=new URL(`36_39-DfQyvXfy.webp`,import.meta.url).href,j9=new URL(`36_40-CHAWDuYn.webp`,import.meta.url).href,M9=new URL(`36_41-Dbd-QtoT.webp`,import.meta.url).href,N9=new URL(`36_42-B7dTLfYw.webp`,import.meta.url).href,P9=new URL(`36_46-D-boOWYa.webp`,import.meta.url).href,F9=new URL(`36_47-DdKc8xC4.webp`,import.meta.url).href,I9=new URL(`36_48-DG85d2Fv.webp`,import.meta.url).href,L9=new URL(`36_49-QTgUpLIC.webp`,import.meta.url).href,R9=new URL(`36_50-CpEs5l72.webp`,import.meta.url).href,z9=new URL(`36_51-Cy0W2OqV.webp`,import.meta.url).href,B9=new URL(`36_52-RNOUBd-P.webp`,import.meta.url).href,V9=new URL(`36_53-CUEKwYsG.webp`,import.meta.url).href,H9=new URL(`36_58-DmboDahr.webp`,import.meta.url).href,U9=new URL(`36_59-B-AEWwb6.webp`,import.meta.url).href,W9=new URL(`37_35-HcgOL0L9.webp`,import.meta.url).href,G9=new URL(`37_38-C89ApYlc.webp`,import.meta.url).href,K9=new URL(`37_39-BY1vYTY2.webp`,import.meta.url).href,q9=new URL(`37_40-Bo0pu16-.webp`,import.meta.url).href,J9=new URL(`37_41-Jx4TJzPP.webp`,import.meta.url).href,Y9=new URL(`37_42-D-wvblwH.webp`,import.meta.url).href,X9=new URL(`37_43-vakclteX.webp`,import.meta.url).href,Z9=new URL(`37_46-D6gujZ8-.webp`,import.meta.url).href,Q9=new URL(`37_48-BUGnskgj.webp`,import.meta.url).href,$9=new URL(`37_49-CLqeCC25.webp`,import.meta.url).href,eS=new URL(`37_50-aw5hPTQy.webp`,import.meta.url).href,tS=new URL(`37_51-BSe2_JEb.webp`,import.meta.url).href,nS=new URL(`37_52-Cs0bFTJB.webp`,import.meta.url).href,rS=new URL(`37_53-BCuOFKQa.webp`,import.meta.url).href,iS=new URL(`37_54-C91s5T_7.webp`,import.meta.url).href,aS=new URL(`37_57-WcFsJxHH.webp`,import.meta.url).href,oS=new URL(`37_58-DJ1W4DM7.webp`,import.meta.url).href,sS=new URL(`37_59-BuD_NXjf.webp`,import.meta.url).href,cS=new URL(`38_17-BNJLpifM.webp`,import.meta.url).href,lS=new URL(`38_18-v6tWfYfM.webp`,import.meta.url).href,uS=new URL(`38_19-CYrcPbh3.webp`,import.meta.url).href,dS=new URL(`38_24-DctSwh-N.webp`,import.meta.url).href,fS=new URL(`38_32-BTBU9TIc.webp`,import.meta.url).href,pS=new URL(`38_33-C0fKigmL.webp`,import.meta.url).href,mS=new URL(`38_34-g3-KhB0r.webp`,import.meta.url).href,hS=new URL(`38_35-DAtwwAtU.webp`,import.meta.url).href,gS=new URL(`38_38-GbQimj12.webp`,import.meta.url).href,_S=new URL(`38_39-BV-LZzts.webp`,import.meta.url).href,vS=new URL(`38_40-BwaQDJPP.webp`,import.meta.url).href,yS=new URL(`38_41-BI8r7De7.webp`,import.meta.url).href,bS=new URL(`38_42-BSBjCyET.webp`,import.meta.url).href,xS=new URL(`38_45-CT2gBuHh.webp`,import.meta.url).href,SS=new URL(`38_46-Do9q4oJl.webp`,import.meta.url).href,CS=new URL(`38_47-ErdtwBiQ.webp`,import.meta.url).href,wS=new URL(`38_48-DkOlAkZa.webp`,import.meta.url).href,TS=new URL(`38_49-C2UchYVp.webp`,import.meta.url).href,ES=new URL(`38_51-CkZ0ruSq.webp`,import.meta.url).href,DS=new URL(`38_52-CprpWs65.webp`,import.meta.url).href,OS=new URL(`38_53-BE_e3SwU.webp`,import.meta.url).href,kS=new URL(`38_56-DkMlQ9A9.webp`,import.meta.url).href,AS=new URL(`38_57-Rdk9t2Q3.webp`,import.meta.url).href,jS=new URL(`38_58-CSZCXxez.webp`,import.meta.url).href,MS=new URL(`38_59-DhEdNdkZ.webp`,import.meta.url).href,NS=new URL(`39_16-ekPHzU_6.webp`,import.meta.url).href,PS=new URL(`39_17-cmmADV91.webp`,import.meta.url).href,FS=new URL(`39_18-EqdM_t28.webp`,import.meta.url).href,IS=new URL(`39_19-DAEfIjrc.webp`,import.meta.url).href,LS=new URL(`39_21-CSYsIrbD.webp`,import.meta.url).href,RS=new URL(`39_22-CeGSd7LZ.webp`,import.meta.url).href,zS=new URL(`39_23-DvGZk2tI.webp`,import.meta.url).href,BS=new URL(`39_24-80V6f-aO.webp`,import.meta.url).href,VS=new URL(`39_25-v1tgTKlj.webp`,import.meta.url).href,HS=new URL(`39_26-BQQKoRU9.webp`,import.meta.url).href,US=new URL(`39_30-1xA5jkHL.webp`,import.meta.url).href,WS=new URL(`39_32-ZVLVZilw.webp`,import.meta.url).href,GS=new URL(`39_33-NPT6WL3T.webp`,import.meta.url).href,KS=new URL(`39_34-D9c0UTdp.webp`,import.meta.url).href,qS=new URL(`39_39-IfOyTMmY.webp`,import.meta.url).href,JS=new URL(`39_40-D8mBjAPm.webp`,import.meta.url).href,YS=new URL(`39_41-CkMhgNBi.webp`,import.meta.url).href,XS=new URL(`39_42-A7K2J732.webp`,import.meta.url).href,ZS=new URL(`39_46-DnRCYber.webp`,import.meta.url).href,QS=new URL(`39_47-1hST1Cd1.webp`,import.meta.url).href,$S=new URL(`39_49-DxPbNYs7.webp`,import.meta.url).href,eC=new URL(`39_51-DfFQoeJh.webp`,import.meta.url).href,tC=new URL(`39_52-DWcOr3oA.webp`,import.meta.url).href,nC=new URL(`39_55-C1IPlygS.webp`,import.meta.url).href,rC=new URL(`39_56-BOBymNkq.webp`,import.meta.url).href,iC=new URL(`39_57-Deng-maC.webp`,import.meta.url).href,aC=new URL(`39_58-C3rPLdiJ.webp`,import.meta.url).href,oC=new URL(`40_17-_aY5DhnZ.webp`,import.meta.url).href,sC=new URL(`40_18-C8O40Mmi.webp`,import.meta.url).href,cC=new URL(`40_19-DL5Z5mVp.webp`,import.meta.url).href,lC=new URL(`40_20-BFT2rZ6b.webp`,import.meta.url).href,uC=new URL(`40_21-D5_Emv35.webp`,import.meta.url).href,dC=new URL(`40_23-BcOItHpr.webp`,import.meta.url).href,fC=new URL(`40_24-DIESky_B.webp`,import.meta.url).href,pC=new URL(`40_25-Du_8xN1d.webp`,import.meta.url).href,mC=new URL(`40_26-CLbhCVQz.webp`,import.meta.url).href,hC=new URL(`40_27-BUw3gdT2.webp`,import.meta.url).href,gC=new URL(`40_30-CjS4HaCi.webp`,import.meta.url).href,_C=new URL(`40_31-BLy43MZp.webp`,import.meta.url).href,vC=new URL(`40_32-BYtadh6E.webp`,import.meta.url).href,yC=new URL(`40_33-COimAV86.webp`,import.meta.url).href,bC=new URL(`40_34-DhRhB0ch.webp`,import.meta.url).href,xC=new URL(`40_39-DtZvQT6c.webp`,import.meta.url).href,SC=new URL(`40_40-CJvukJ_Z.webp`,import.meta.url).href,CC=new URL(`40_41-BKOgXBnd.webp`,import.meta.url).href,wC=new URL(`40_42-CrF5-GqN.webp`,import.meta.url).href,TC=new URL(`40_45-CLRbnApa.webp`,import.meta.url).href,EC=new URL(`40_46-BT3KHgXj.webp`,import.meta.url).href,DC=new URL(`40_47-DLiq2uH7.webp`,import.meta.url).href,OC=new URL(`40_49-DOo6_1NM.webp`,import.meta.url).href,kC=new URL(`40_50-69tL0iiy.webp`,import.meta.url).href,AC=new URL(`40_51-B1P6-I8u.webp`,import.meta.url).href,jC=new URL(`40_52-yPe-nsMh.webp`,import.meta.url).href,MC=new URL(`41_17-pyAUuRIC.webp`,import.meta.url).href,NC=new URL(`41_18-DBZr7-3j.webp`,import.meta.url).href,PC=new URL(`41_19-DAkVS9lG.webp`,import.meta.url).href,FC=new URL(`41_26-OQ57ahUv.webp`,import.meta.url).href,IC=new URL(`41_27-KgpS6a7_.webp`,import.meta.url).href,LC=new URL(`41_31-fOjp55is.webp`,import.meta.url).href,RC=new URL(`41_32-BXUJukd_.webp`,import.meta.url).href,zC=new URL(`41_33-D3pe8qth.webp`,import.meta.url).href,BC=new URL(`41_34-BFvISonX.webp`,import.meta.url).href,VC=new URL(`41_35-DgPGDC4I.webp`,import.meta.url).href,HC=new URL(`41_39-aQVZFQWP.webp`,import.meta.url).href,UC=new URL(`41_40-BE9xU2EX.webp`,import.meta.url).href,WC=new URL(`41_41-BhdJNFrJ.webp`,import.meta.url).href,GC=new URL(`41_42-BL-dly1X.webp`,import.meta.url).href,KC=new URL(`41_43-DenAUaAo.webp`,import.meta.url).href,qC=new URL(`41_44-ChBl4eMD.webp`,import.meta.url).href,JC=new URL(`41_45-CpUNz9pQ.webp`,import.meta.url).href,YC=new URL(`41_47-4Zar-1ln.webp`,import.meta.url).href,XC=new URL(`41_48-DyX6nomX.webp`,import.meta.url).href,ZC=new URL(`41_49-j_zSeiTF.webp`,import.meta.url).href,QC=new URL(`41_50-B2tVHOj1.webp`,import.meta.url).href,$C=new URL(`41_51-BjibHhCL.webp`,import.meta.url).href,ew=new URL(`41_55-je7AnUFp.webp`,import.meta.url).href,tw=new URL(`41_56-CHlRX6OX.webp`,import.meta.url).href,nw=new URL(`41_57-DEd5oyfJ.webp`,import.meta.url).href,rw=new URL(`42_19-C9VUOcgw.webp`,import.meta.url).href,iw=new URL(`42_28-D4UmFJco.webp`,import.meta.url).href,aw=new URL(`42_29-DRhHe8s3.webp`,import.meta.url).href,ow=new URL(`42_31-B1ONH9FZ.webp`,import.meta.url).href,sw=new URL(`42_32-Cf8n-KvL.webp`,import.meta.url).href,cw=new URL(`42_33-BQbUBDC0.webp`,import.meta.url).href,lw=new URL(`42_34-BZlD8Nkb.webp`,import.meta.url).href,uw=new URL(`42_35-BsyZeTrW.webp`,import.meta.url).href,dw=new URL(`42_37-DcuOubtU.webp`,import.meta.url).href,fw=new URL(`42_38-yR8I8CHD.webp`,import.meta.url).href,pw=new URL(`42_39-zL9OrDEd.webp`,import.meta.url).href,mw=new URL(`42_40-CgUN6e-2.webp`,import.meta.url).href,hw=new URL(`42_41-DfvYjMEQ.webp`,import.meta.url).href,gw=new URL(`42_42-Bd-vtNPN.webp`,import.meta.url).href,_w=new URL(`42_43-DbJJFciG.webp`,import.meta.url).href,vw=new URL(`42_44-CThp3_79.webp`,import.meta.url).href,yw=new URL(`42_48-Cnay8aiv.webp`,import.meta.url).href,bw=new URL(`42_49-DH32x1Jx.webp`,import.meta.url).href,xw=new URL(`42_50-CUhIdoCS.webp`,import.meta.url).href,Sw=new URL(`42_51-BO7kSqEN.webp`,import.meta.url).href,Cw=new URL(`42_52-BVLQf5zP.webp`,import.meta.url).href,ww=new URL(`42_55-CoxlAs7g.webp`,import.meta.url).href,Tw=new URL(`42_56-fLXgPNWW.webp`,import.meta.url).href,Ew=new URL(`43_19-gjd3FvSn.webp`,import.meta.url).href,Dw=new URL(`43_28-Bjr9E0AB.webp`,import.meta.url).href,Ow=new URL(`43_29-BvzKisW1.webp`,import.meta.url).href,kw=new URL(`43_30-B73dmIs1.webp`,import.meta.url).href,Aw=new URL(`43_31-Diisd-8c.webp`,import.meta.url).href,jw=new URL(`43_32-Db_oaUOO.webp`,import.meta.url).href,Mw=new URL(`43_33-CNL67rBv.webp`,import.meta.url).href,Nw=new URL(`43_34-DG_BFzMY.webp`,import.meta.url).href,Pw=new URL(`43_35-BA0Lte33.webp`,import.meta.url).href,Fw=new URL(`43_37-CaOda1l8.webp`,import.meta.url).href,Iw=new URL(`43_38-D874BoOW.webp`,import.meta.url).href,Lw=new URL(`43_39-u61yq4lC.webp`,import.meta.url).href,Rw=new URL(`43_40-CE5ApefY.webp`,import.meta.url).href,zw=new URL(`43_41-WibgOeCp.webp`,import.meta.url).href,Bw=new URL(`43_42-CuVUcrSB.webp`,import.meta.url).href,Vw=new URL(`43_43-DEazEgNm.webp`,import.meta.url).href,Hw=new URL(`43_50-Ht-KGwSj.webp`,import.meta.url).href,Uw=new URL(`43_51-DfjIY-Fa.webp`,import.meta.url).href,Ww=new URL(`43_55-Bj5tcCog.webp`,import.meta.url).href,Gw=new URL(`43_56-DePiDvJ_.webp`,import.meta.url).href,Kw=new URL(`44_27-FE7ctAdm.webp`,import.meta.url).href,qw=new URL(`44_28-DXU_IuAO.webp`,import.meta.url).href,Jw=new URL(`44_29-CUsfJuVR.webp`,import.meta.url).href,Yw=new URL(`44_30-D3mVK8Hf.webp`,import.meta.url).href,Xw=new URL(`44_31-CgfhDef8.webp`,import.meta.url).href,Zw=new URL(`44_32-B0P54kp_.webp`,import.meta.url).href,Qw=new URL(`44_33-34oEF2n7.webp`,import.meta.url).href,$w=new URL(`44_34-D1xnwLl1.webp`,import.meta.url).href,eT=new URL(`44_36-CHuDw1aL.webp`,import.meta.url).href,tT=new URL(`44_37-CyNHBYXy.webp`,import.meta.url).href,nT=new URL(`44_38-wB4UtMpQ.webp`,import.meta.url).href,rT=new URL(`44_39-COXV8Ne-.webp`,import.meta.url).href,iT=new URL(`44_40-DuJ0uUAP.webp`,import.meta.url).href,aT=new URL(`44_41-BT5alYdZ.webp`,import.meta.url).href,oT=new URL(`44_43-SnPz96xu.webp`,import.meta.url).href,sT=new URL(`44_44-RQatmOUB.webp`,import.meta.url).href,cT=new URL(`44_47-DJ-DEKLB.webp`,import.meta.url).href,lT=new URL(`44_48-2ZeQfWPR.webp`,import.meta.url).href,uT=new URL(`44_50-BirEvveY.webp`,import.meta.url).href,dT=new URL(`44_51-BwoSLSPE.webp`,import.meta.url).href,fT=new URL(`44_52-Dirk4lrE.webp`,import.meta.url).href,pT=new URL(`44_53-BCnXGkwq.webp`,import.meta.url).href,mT=new URL(`44_55-CtEnnm-u.webp`,import.meta.url).href,hT=new URL(`44_56-DgT7AQbG.webp`,import.meta.url).href,gT=new URL(`44_57-C_RTEXvo.webp`,import.meta.url).href,_T=new URL(`45_27-ZEKG350j.webp`,import.meta.url).href,vT=new URL(`45_28-CWZeJw27.webp`,import.meta.url).href,yT=new URL(`45_29-WFgTLTpB.webp`,import.meta.url).href,bT=new URL(`45_30-DLztmYxz.webp`,import.meta.url).href,xT=new URL(`45_31-CTZVuLJJ.webp`,import.meta.url).href,ST=new URL(`45_32-BnpB4Lu6.webp`,import.meta.url).href,CT=new URL(`45_33-IYTBRyCK.webp`,import.meta.url).href,wT=new URL(`45_34-HjJtO85C.webp`,import.meta.url).href,TT=new URL(`45_37-B5aN_lah.webp`,import.meta.url).href,ET=new URL(`45_40-CdDqaOAS.webp`,import.meta.url).href,DT=new URL(`45_43-B0FRwaL3.webp`,import.meta.url).href,OT=new URL(`45_44-Cgq-8a2w.webp`,import.meta.url).href,kT=new URL(`45_47-CodjcPjX.webp`,import.meta.url).href,AT=new URL(`45_48-B0DuOM_W.webp`,import.meta.url).href,jT=new URL(`45_50-xpVxWNJ6.webp`,import.meta.url).href,MT=new URL(`45_51-B9_qK9Wu.webp`,import.meta.url).href,NT=new URL(`45_52-DESyChLP.webp`,import.meta.url).href,PT=new URL(`45_53-bMrG4gMr.webp`,import.meta.url).href,FT=new URL(`46_28-DLWhK7bT.webp`,import.meta.url).href,IT=new URL(`46_29-B8DCqEFW.webp`,import.meta.url).href,LT=new URL(`46_31-D7Ru5uef.webp`,import.meta.url).href,RT=new URL(`46_32-DViGbfAT.webp`,import.meta.url).href,zT=new URL(`46_33-BTwjeWcL.webp`,import.meta.url).href,BT=new URL(`46_34-Cpd-NpZQ.webp`,import.meta.url).href,VT=new URL(`46_37-DWWzHUt2.webp`,import.meta.url).href,HT=new URL(`46_38-D_5U6fk7.webp`,import.meta.url).href,UT=new URL(`46_39-hev5LNsc.webp`,import.meta.url).href,WT=new URL(`46_40-CbqleJJS.webp`,import.meta.url).href,GT=new URL(`46_43-D5i11Ikg.webp`,import.meta.url).href,KT=new URL(`46_44-Car7VIjx.webp`,import.meta.url).href,qT=new URL(`46_45-D70kvJxI.webp`,import.meta.url).href,JT=new URL(`46_46-uBHLzHHM.webp`,import.meta.url).href,YT=new URL(`46_47-kcPauA6Y.webp`,import.meta.url).href,XT=new URL(`46_48-CSOFcsJp.webp`,import.meta.url).href,ZT=new URL(`46_49-SzeA0d9l.webp`,import.meta.url).href,QT=new URL(`46_50-CrZGk4Gd.webp`,import.meta.url).href,$T=new URL(`46_51-D0wAbRwz.webp`,import.meta.url).href,eE=new URL(`47_29-Ci01zFOu.webp`,import.meta.url).href,tE=new URL(`47_33-Dt_JYbLm.webp`,import.meta.url).href,nE=new URL(`47_34-CVzSkGmZ.webp`,import.meta.url).href,rE=new URL(`47_35-B1lO7_Y3.webp`,import.meta.url).href,iE=new URL(`47_36-DTPauDzj.webp`,import.meta.url).href,aE=new URL(`47_38-BxNnLxZx.webp`,import.meta.url).href,oE=new URL(`47_40-CKPbHm4T.webp`,import.meta.url).href,sE=new URL(`47_41-CUS69yTi.webp`,import.meta.url).href,cE=new URL(`47_42-BxlelWCM.webp`,import.meta.url).href,lE=new URL(`47_43-Dp8xddSk.webp`,import.meta.url).href,uE=new URL(`47_46-lwdgsz8T.webp`,import.meta.url).href,dE=new URL(`47_47-BzcHX8c3.webp`,import.meta.url).href,fE=new URL(`47_48-XsvmSQ0p.webp`,import.meta.url).href,pE=new URL(`47_49-aeSDvWJi.webp`,import.meta.url).href,mE=new URL(`47_50-CEDCh2se.webp`,import.meta.url).href,hE=new URL(`48_34-DHQkxd1L.webp`,import.meta.url).href,gE=new URL(`48_36-C8KZbjwt.webp`,import.meta.url).href,_E=new URL(`48_38-BIjVk1Iv.webp`,import.meta.url).href,vE=new URL(`48_40-Djmo6OcA.webp`,import.meta.url).href,yE=new URL(`48_41-Biigg5ni.webp`,import.meta.url).href,bE=new URL(`48_42-BgrV2lzK.webp`,import.meta.url).href,xE=new URL(`48_49-Cpon1fW7.webp`,import.meta.url).href,SE=new URL(`48_50-BgdpxYJz.webp`,import.meta.url).href,CE=new URL(`48_51-CE5Vpvyo.webp`,import.meta.url).href,wE=new URL(`49_37-B-drRt9I.webp`,import.meta.url).href,TE=new URL(`49_38-aBsdsWdV.webp`,import.meta.url).href,EE=new URL(`49_41-B-4XTBVU.webp`,import.meta.url).href,DE=new URL(`49_49-RKbL3TTo.webp`,import.meta.url).href,OE=new URL(`49_52-DY8nNsU8.webp`,import.meta.url).href,kE=new URL(`50_42-CJYfO8nZ.webp`,import.meta.url).href,AE=new URL(`50_48-BXaxekuM.webp`,import.meta.url).href,jE=new URL(`50_51-BRMKEICJ.webp`,import.meta.url).href,ME=new URL(`50_52-DbttDGE6.webp`,import.meta.url).href,NE=new URL(`50_53-BUBChAoC.webp`,import.meta.url).href,PE=new URL(`51_48-CdScNPNW.webp`,import.meta.url).href,FE=new URL(`51_49-BGCvpqrK.webp`,import.meta.url).href,IE=new URL(`51_50-B-fAkzxk.webp`,import.meta.url).href,LE=new URL(`51_51-4MwCaAh8.webp`,import.meta.url).href,RE=new URL(`51_52-_suGNwor.webp`,import.meta.url).href,zE=new URL(`51_53-ByzKgvBe.webp`,import.meta.url).href,BE=new URL(`52_49-KjPQY93D.webp`,import.meta.url).href,VE=new URL(`52_50-B2S1yeFH.webp`,import.meta.url).href,HE=new URL(`52_51-BIitME0U.webp`,import.meta.url).href,UE=new URL(`52_52-C_Wgc46W.webp`,import.meta.url).href,WE=new URL(`53_49-DI76aqtB.webp`,import.meta.url).href,GE=new URL(`53_50-C2wl-V2g.webp`,import.meta.url).href,KE=new URL(`6_50-B8iXTJOH.webp`,import.meta.url).href,qE=new URL(`8_49-B__PbyL-.webp`,import.meta.url).href,JE=new URL(`8_50-BRopN7cr.webp`,import.meta.url).href,YE=new URL(`8_51-CSQxK90V.webp`,import.meta.url).href,XE=new URL(`9_45-BwOqDmEl.webp`,import.meta.url).href,ZE=new URL(`9_50-C6SPewcv.webp`,import.meta.url).href,QE=new URL(`9_51-TRYrVOwQ.webp`,import.meta.url).href,$E=new URL(`16_8-Bh-_POy4.webp`,import.meta.url).href,eD=new URL(`17_6-dWmVwfTs.webp`,import.meta.url).href,tD=new URL(`7_19-BYCgievS.webp`,import.meta.url).href,nD=new URL(`9_20-H0mci9R-.webp`,import.meta.url).href,rD={sharp:{metres:512,path:`./geo/tiles/`,files:Object.assign({"./geo/tiles/10_15.webp":Lh,"./geo/tiles/10_16.webp":Rh,"./geo/tiles/10_17.webp":zh,"./geo/tiles/10_18.webp":Bh,"./geo/tiles/10_19.webp":Vh,"./geo/tiles/10_20.webp":Hh,"./geo/tiles/10_21.webp":Uh,"./geo/tiles/10_22.webp":Wh,"./geo/tiles/10_23.webp":Gh,"./geo/tiles/10_24.webp":Kh,"./geo/tiles/10_25.webp":qh,"./geo/tiles/10_26.webp":Jh,"./geo/tiles/10_27.webp":Yh,"./geo/tiles/10_28.webp":Xh,"./geo/tiles/10_29.webp":Zh,"./geo/tiles/10_30.webp":Qh,"./geo/tiles/10_31.webp":$h,"./geo/tiles/11_16.webp":eg,"./geo/tiles/11_17.webp":tg,"./geo/tiles/11_18.webp":ng,"./geo/tiles/11_19.webp":rg,"./geo/tiles/11_20.webp":ig,"./geo/tiles/11_21.webp":ag,"./geo/tiles/11_22.webp":og,"./geo/tiles/11_23.webp":sg,"./geo/tiles/11_24.webp":cg,"./geo/tiles/11_25.webp":lg,"./geo/tiles/11_26.webp":ug,"./geo/tiles/11_27.webp":dg,"./geo/tiles/11_28.webp":fg,"./geo/tiles/11_29.webp":pg,"./geo/tiles/11_30.webp":mg,"./geo/tiles/11_31.webp":hg,"./geo/tiles/12_10.webp":gg,"./geo/tiles/12_16.webp":_g,"./geo/tiles/12_17.webp":vg,"./geo/tiles/12_18.webp":yg,"./geo/tiles/12_19.webp":bg,"./geo/tiles/12_20.webp":xg,"./geo/tiles/12_21.webp":Sg,"./geo/tiles/12_22.webp":Cg,"./geo/tiles/12_23.webp":wg,"./geo/tiles/12_24.webp":Tg,"./geo/tiles/12_25.webp":Eg,"./geo/tiles/12_26.webp":Dg,"./geo/tiles/12_27.webp":Og,"./geo/tiles/12_28.webp":kg,"./geo/tiles/12_29.webp":Ag,"./geo/tiles/12_3.webp":jg,"./geo/tiles/12_30.webp":Mg,"./geo/tiles/12_4.webp":Ng,"./geo/tiles/12_9.webp":Pg,"./geo/tiles/13_14.webp":Fg,"./geo/tiles/13_15.webp":Ig,"./geo/tiles/13_16.webp":Lg,"./geo/tiles/13_17.webp":Rg,"./geo/tiles/13_18.webp":zg,"./geo/tiles/13_19.webp":Bg,"./geo/tiles/13_2.webp":Vg,"./geo/tiles/13_20.webp":Hg,"./geo/tiles/13_21.webp":Ug,"./geo/tiles/13_22.webp":Wg,"./geo/tiles/13_23.webp":Gg,"./geo/tiles/13_24.webp":Kg,"./geo/tiles/13_25.webp":qg,"./geo/tiles/13_26.webp":Jg,"./geo/tiles/13_27.webp":Yg,"./geo/tiles/13_28.webp":Xg,"./geo/tiles/13_29.webp":Zg,"./geo/tiles/13_3.webp":Qg,"./geo/tiles/13_31.webp":$g,"./geo/tiles/13_4.webp":e_,"./geo/tiles/13_5.webp":t_,"./geo/tiles/13_6.webp":n_,"./geo/tiles/13_7.webp":r_,"./geo/tiles/13_8.webp":i_,"./geo/tiles/13_9.webp":a_,"./geo/tiles/14_14.webp":o_,"./geo/tiles/14_15.webp":s_,"./geo/tiles/14_16.webp":c_,"./geo/tiles/14_17.webp":l_,"./geo/tiles/14_18.webp":u_,"./geo/tiles/14_19.webp":d_,"./geo/tiles/14_2.webp":f_,"./geo/tiles/14_20.webp":p_,"./geo/tiles/14_21.webp":m_,"./geo/tiles/14_22.webp":h_,"./geo/tiles/14_23.webp":g_,"./geo/tiles/14_24.webp":__,"./geo/tiles/14_25.webp":v_,"./geo/tiles/14_26.webp":y_,"./geo/tiles/14_27.webp":b_,"./geo/tiles/14_28.webp":x_,"./geo/tiles/14_29.webp":S_,"./geo/tiles/14_3.webp":C_,"./geo/tiles/14_30.webp":w_,"./geo/tiles/14_31.webp":T_,"./geo/tiles/14_4.webp":E_,"./geo/tiles/14_5.webp":D_,"./geo/tiles/14_6.webp":O_,"./geo/tiles/14_7.webp":k_,"./geo/tiles/14_8.webp":A_,"./geo/tiles/14_9.webp":j_,"./geo/tiles/15_1.webp":M_,"./geo/tiles/15_10.webp":N_,"./geo/tiles/15_11.webp":P_,"./geo/tiles/15_12.webp":F_,"./geo/tiles/15_13.webp":I_,"./geo/tiles/15_14.webp":L_,"./geo/tiles/15_15.webp":R_,"./geo/tiles/15_16.webp":z_,"./geo/tiles/15_17.webp":B_,"./geo/tiles/15_18.webp":V_,"./geo/tiles/15_19.webp":H_,"./geo/tiles/15_2.webp":U_,"./geo/tiles/15_20.webp":W_,"./geo/tiles/15_21.webp":G_,"./geo/tiles/15_22.webp":K_,"./geo/tiles/15_23.webp":q_,"./geo/tiles/15_24.webp":J_,"./geo/tiles/15_25.webp":Y_,"./geo/tiles/15_26.webp":X_,"./geo/tiles/15_27.webp":Z_,"./geo/tiles/15_28.webp":Q_,"./geo/tiles/15_29.webp":$_,"./geo/tiles/15_3.webp":e1,"./geo/tiles/15_30.webp":t1,"./geo/tiles/15_4.webp":n1,"./geo/tiles/15_5.webp":r1,"./geo/tiles/15_6.webp":i1,"./geo/tiles/15_7.webp":a1,"./geo/tiles/15_9.webp":o1,"./geo/tiles/16_10.webp":s1,"./geo/tiles/16_11.webp":c1,"./geo/tiles/16_12.webp":l1,"./geo/tiles/16_13.webp":u1,"./geo/tiles/16_14.webp":d1,"./geo/tiles/16_15.webp":f1,"./geo/tiles/16_16.webp":p1,"./geo/tiles/16_17.webp":m1,"./geo/tiles/16_18.webp":h1,"./geo/tiles/16_19.webp":g1,"./geo/tiles/16_20.webp":_1,"./geo/tiles/16_21.webp":v1,"./geo/tiles/16_22.webp":y1,"./geo/tiles/16_23.webp":b1,"./geo/tiles/16_24.webp":x1,"./geo/tiles/16_25.webp":S1,"./geo/tiles/16_26.webp":C1,"./geo/tiles/16_27.webp":w1,"./geo/tiles/16_28.webp":T1,"./geo/tiles/16_29.webp":E1,"./geo/tiles/16_3.webp":D1,"./geo/tiles/16_30.webp":O1,"./geo/tiles/16_31.webp":k1,"./geo/tiles/16_4.webp":A1,"./geo/tiles/16_5.webp":j1,"./geo/tiles/16_6.webp":M1,"./geo/tiles/17_10.webp":N1,"./geo/tiles/17_11.webp":P1,"./geo/tiles/17_12.webp":F1,"./geo/tiles/17_13.webp":I1,"./geo/tiles/17_14.webp":L1,"./geo/tiles/17_15.webp":R1,"./geo/tiles/17_16.webp":z1,"./geo/tiles/17_17.webp":B1,"./geo/tiles/17_18.webp":V1,"./geo/tiles/17_19.webp":H1,"./geo/tiles/17_20.webp":U1,"./geo/tiles/17_21.webp":W1,"./geo/tiles/17_22.webp":G1,"./geo/tiles/17_23.webp":K1,"./geo/tiles/17_24.webp":q1,"./geo/tiles/17_25.webp":J1,"./geo/tiles/17_26.webp":Y1,"./geo/tiles/17_27.webp":X1,"./geo/tiles/17_28.webp":Z1,"./geo/tiles/17_29.webp":Q1,"./geo/tiles/17_30.webp":$1,"./geo/tiles/17_31.webp":e0,"./geo/tiles/17_4.webp":t0,"./geo/tiles/17_5.webp":n0,"./geo/tiles/17_6.webp":r0,"./geo/tiles/17_7.webp":i0,"./geo/tiles/17_8.webp":a0,"./geo/tiles/17_9.webp":o0,"./geo/tiles/18_10.webp":s0,"./geo/tiles/18_12.webp":c0,"./geo/tiles/18_13.webp":l0,"./geo/tiles/18_14.webp":u0,"./geo/tiles/18_15.webp":d0,"./geo/tiles/18_16.webp":f0,"./geo/tiles/18_17.webp":p0,"./geo/tiles/18_18.webp":m0,"./geo/tiles/18_19.webp":h0,"./geo/tiles/18_20.webp":g0,"./geo/tiles/18_21.webp":_0,"./geo/tiles/18_22.webp":v0,"./geo/tiles/18_23.webp":y0,"./geo/tiles/18_24.webp":b0,"./geo/tiles/18_25.webp":x0,"./geo/tiles/18_26.webp":S0,"./geo/tiles/18_27.webp":C0,"./geo/tiles/18_28.webp":w0,"./geo/tiles/18_29.webp":T0,"./geo/tiles/18_30.webp":E0,"./geo/tiles/18_5.webp":D0,"./geo/tiles/18_6.webp":O0,"./geo/tiles/18_7.webp":k0,"./geo/tiles/18_8.webp":A0,"./geo/tiles/18_9.webp":j0,"./geo/tiles/19_10.webp":M0,"./geo/tiles/19_11.webp":N0,"./geo/tiles/19_12.webp":P0,"./geo/tiles/19_13.webp":F0,"./geo/tiles/19_14.webp":I0,"./geo/tiles/19_15.webp":L0,"./geo/tiles/19_16.webp":R0,"./geo/tiles/19_17.webp":z0,"./geo/tiles/19_18.webp":B0,"./geo/tiles/19_19.webp":V0,"./geo/tiles/19_20.webp":H0,"./geo/tiles/19_21.webp":U0,"./geo/tiles/19_22.webp":W0,"./geo/tiles/19_23.webp":G0,"./geo/tiles/19_24.webp":K0,"./geo/tiles/19_25.webp":q0,"./geo/tiles/19_26.webp":J0,"./geo/tiles/19_27.webp":Y0,"./geo/tiles/19_28.webp":X0,"./geo/tiles/19_29.webp":Z0,"./geo/tiles/19_30.webp":Q0,"./geo/tiles/19_7.webp":$0,"./geo/tiles/19_8.webp":ev,"./geo/tiles/19_9.webp":tv,"./geo/tiles/1_27.webp":nv,"./geo/tiles/1_28.webp":rv,"./geo/tiles/1_37.webp":iv,"./geo/tiles/1_38.webp":av,"./geo/tiles/1_39.webp":ov,"./geo/tiles/20_10.webp":sv,"./geo/tiles/20_11.webp":cv,"./geo/tiles/20_12.webp":lv,"./geo/tiles/20_13.webp":uv,"./geo/tiles/20_14.webp":dv,"./geo/tiles/20_15.webp":fv,"./geo/tiles/20_16.webp":pv,"./geo/tiles/20_17.webp":mv,"./geo/tiles/20_18.webp":hv,"./geo/tiles/20_19.webp":gv,"./geo/tiles/20_20.webp":_v,"./geo/tiles/20_21.webp":vv,"./geo/tiles/20_22.webp":yv,"./geo/tiles/20_23.webp":bv,"./geo/tiles/20_24.webp":xv,"./geo/tiles/20_25.webp":Sv,"./geo/tiles/20_26.webp":Cv,"./geo/tiles/20_27.webp":wv,"./geo/tiles/20_28.webp":Tv,"./geo/tiles/20_29.webp":Ev,"./geo/tiles/20_7.webp":Dv,"./geo/tiles/20_8.webp":Ov,"./geo/tiles/20_9.webp":kv,"./geo/tiles/21_13.webp":Av,"./geo/tiles/21_14.webp":jv,"./geo/tiles/21_15.webp":Mv,"./geo/tiles/21_16.webp":Nv,"./geo/tiles/21_17.webp":Pv,"./geo/tiles/21_18.webp":Fv,"./geo/tiles/21_19.webp":Iv,"./geo/tiles/21_20.webp":Lv,"./geo/tiles/21_21.webp":Rv,"./geo/tiles/21_22.webp":zv,"./geo/tiles/21_23.webp":Bv,"./geo/tiles/21_24.webp":Vv,"./geo/tiles/21_25.webp":Hv,"./geo/tiles/21_26.webp":Uv,"./geo/tiles/21_27.webp":Wv,"./geo/tiles/21_28.webp":Gv,"./geo/tiles/21_29.webp":Kv,"./geo/tiles/21_9.webp":qv,"./geo/tiles/22_13.webp":Jv,"./geo/tiles/22_14.webp":Yv,"./geo/tiles/22_15.webp":Xv,"./geo/tiles/22_16.webp":Zv,"./geo/tiles/22_17.webp":Qv,"./geo/tiles/22_18.webp":$v,"./geo/tiles/22_19.webp":ey,"./geo/tiles/22_20.webp":ty,"./geo/tiles/22_21.webp":ny,"./geo/tiles/22_22.webp":ry,"./geo/tiles/22_23.webp":iy,"./geo/tiles/22_24.webp":ay,"./geo/tiles/22_25.webp":oy,"./geo/tiles/22_26.webp":sy,"./geo/tiles/22_27.webp":cy,"./geo/tiles/22_28.webp":ly,"./geo/tiles/22_29.webp":uy,"./geo/tiles/23_14.webp":dy,"./geo/tiles/23_15.webp":fy,"./geo/tiles/23_16.webp":py,"./geo/tiles/23_17.webp":my,"./geo/tiles/23_18.webp":hy,"./geo/tiles/23_19.webp":gy,"./geo/tiles/23_20.webp":_y,"./geo/tiles/23_21.webp":vy,"./geo/tiles/23_22.webp":yy,"./geo/tiles/23_23.webp":by,"./geo/tiles/23_24.webp":xy,"./geo/tiles/23_25.webp":Sy,"./geo/tiles/23_26.webp":Cy,"./geo/tiles/23_27.webp":wy,"./geo/tiles/23_28.webp":Ty,"./geo/tiles/24_16.webp":Ey,"./geo/tiles/24_17.webp":Dy,"./geo/tiles/24_18.webp":Oy,"./geo/tiles/24_19.webp":ky,"./geo/tiles/24_20.webp":Ay,"./geo/tiles/24_21.webp":jy,"./geo/tiles/24_24.webp":My,"./geo/tiles/24_25.webp":Ny,"./geo/tiles/24_26.webp":Py,"./geo/tiles/24_27.webp":Fy,"./geo/tiles/24_28.webp":Iy,"./geo/tiles/24_29.webp":Ly,"./geo/tiles/24_33.webp":Ry,"./geo/tiles/25_18.webp":zy,"./geo/tiles/25_19.webp":By,"./geo/tiles/25_20.webp":Vy,"./geo/tiles/25_21.webp":Hy,"./geo/tiles/25_23.webp":Uy,"./geo/tiles/25_24.webp":Wy,"./geo/tiles/25_25.webp":Gy,"./geo/tiles/25_26.webp":Ky,"./geo/tiles/25_27.webp":qy,"./geo/tiles/25_29.webp":Jy,"./geo/tiles/26_21.webp":Yy,"./geo/tiles/26_23.webp":Xy,"./geo/tiles/26_24.webp":Zy,"./geo/tiles/26_25.webp":Qy,"./geo/tiles/26_26.webp":$y,"./geo/tiles/26_31.webp":e2,"./geo/tiles/26_32.webp":t2,"./geo/tiles/27_24.webp":n2,"./geo/tiles/27_25.webp":r2,"./geo/tiles/2_24.webp":i2,"./geo/tiles/2_25.webp":a2,"./geo/tiles/2_26.webp":o2,"./geo/tiles/2_27.webp":s2,"./geo/tiles/2_28.webp":c2,"./geo/tiles/2_29.webp":l2,"./geo/tiles/2_36.webp":u2,"./geo/tiles/2_37.webp":d2,"./geo/tiles/2_38.webp":f2,"./geo/tiles/2_39.webp":p2,"./geo/tiles/3_21.webp":m2,"./geo/tiles/3_22.webp":h2,"./geo/tiles/3_23.webp":g2,"./geo/tiles/3_24.webp":_2,"./geo/tiles/3_25.webp":v2,"./geo/tiles/3_26.webp":y2,"./geo/tiles/3_27.webp":b2,"./geo/tiles/3_28.webp":x2,"./geo/tiles/3_29.webp":S2,"./geo/tiles/3_35.webp":C2,"./geo/tiles/3_36.webp":w2,"./geo/tiles/3_37.webp":T2,"./geo/tiles/3_38.webp":E2,"./geo/tiles/3_39.webp":D2,"./geo/tiles/4_22.webp":O2,"./geo/tiles/4_23.webp":k2,"./geo/tiles/4_24.webp":A2,"./geo/tiles/4_25.webp":j2,"./geo/tiles/4_26.webp":M2,"./geo/tiles/4_27.webp":N2,"./geo/tiles/4_28.webp":P2,"./geo/tiles/4_29.webp":F2,"./geo/tiles/4_35.webp":I2,"./geo/tiles/4_36.webp":L2,"./geo/tiles/5_22.webp":R2,"./geo/tiles/5_23.webp":z2,"./geo/tiles/5_24.webp":B2,"./geo/tiles/5_25.webp":V2,"./geo/tiles/5_26.webp":H2,"./geo/tiles/5_27.webp":U2,"./geo/tiles/5_28.webp":W2,"./geo/tiles/5_29.webp":G2,"./geo/tiles/5_30.webp":K2,"./geo/tiles/5_31.webp":q2,"./geo/tiles/6_18.webp":J2,"./geo/tiles/6_19.webp":Y2,"./geo/tiles/6_21.webp":X2,"./geo/tiles/6_22.webp":Z2,"./geo/tiles/6_23.webp":Q2,"./geo/tiles/6_24.webp":$2,"./geo/tiles/6_25.webp":e4,"./geo/tiles/6_26.webp":t4,"./geo/tiles/6_27.webp":n4,"./geo/tiles/6_28.webp":r4,"./geo/tiles/6_29.webp":i4,"./geo/tiles/6_30.webp":a4,"./geo/tiles/7_17.webp":o4,"./geo/tiles/7_18.webp":s4,"./geo/tiles/7_19.webp":c4,"./geo/tiles/7_20.webp":l4,"./geo/tiles/7_21.webp":u4,"./geo/tiles/7_22.webp":d4,"./geo/tiles/7_23.webp":f4,"./geo/tiles/7_24.webp":p4,"./geo/tiles/7_25.webp":m4,"./geo/tiles/7_26.webp":h4,"./geo/tiles/7_27.webp":g4,"./geo/tiles/7_28.webp":_4,"./geo/tiles/8_17.webp":v4,"./geo/tiles/8_18.webp":y4,"./geo/tiles/8_19.webp":b4,"./geo/tiles/8_20.webp":x4,"./geo/tiles/8_21.webp":S4,"./geo/tiles/8_22.webp":C4,"./geo/tiles/8_23.webp":w4,"./geo/tiles/8_24.webp":T4,"./geo/tiles/8_25.webp":E4,"./geo/tiles/8_26.webp":D4,"./geo/tiles/8_27.webp":O4,"./geo/tiles/8_28.webp":k4,"./geo/tiles/9_16.webp":A4,"./geo/tiles/9_17.webp":j4,"./geo/tiles/9_18.webp":M4,"./geo/tiles/9_19.webp":N4,"./geo/tiles/9_20.webp":P4,"./geo/tiles/9_21.webp":F4,"./geo/tiles/9_22.webp":I4,"./geo/tiles/9_23.webp":L4,"./geo/tiles/9_24.webp":R4,"./geo/tiles/9_25.webp":z4,"./geo/tiles/9_26.webp":B4,"./geo/tiles/9_27.webp":V4,"./geo/tiles/9_28.webp":H4,"./geo/tiles/9_29.webp":U4,"./geo/tiles/9_31.webp":W4})},close:{metres:256,path:`./geo/close/`,files:Object.assign({"./geo/close/10_44.webp":G4,"./geo/close/10_45.webp":K4,"./geo/close/10_50.webp":q4,"./geo/close/10_51.webp":J4,"./geo/close/10_55.webp":Y4,"./geo/close/10_56.webp":X4,"./geo/close/10_57.webp":Z4,"./geo/close/11_44.webp":Q4,"./geo/close/11_45.webp":$4,"./geo/close/11_51.webp":e3,"./geo/close/11_54.webp":t3,"./geo/close/11_55.webp":n3,"./geo/close/11_56.webp":r3,"./geo/close/11_60.webp":i3,"./geo/close/12_44.webp":a3,"./geo/close/12_45.webp":o3,"./geo/close/12_46.webp":s3,"./geo/close/12_47.webp":c3,"./geo/close/12_48.webp":l3,"./geo/close/12_53.webp":u3,"./geo/close/12_54.webp":d3,"./geo/close/12_55.webp":f3,"./geo/close/12_56.webp":p3,"./geo/close/13_43.webp":m3,"./geo/close/13_44.webp":h3,"./geo/close/13_45.webp":g3,"./geo/close/13_47.webp":_3,"./geo/close/13_48.webp":v3,"./geo/close/13_49.webp":y3,"./geo/close/13_53.webp":b3,"./geo/close/13_54.webp":x3,"./geo/close/13_55.webp":S3,"./geo/close/13_56.webp":C3,"./geo/close/13_57.webp":w3,"./geo/close/14_40.webp":T3,"./geo/close/14_41.webp":E3,"./geo/close/14_42.webp":D3,"./geo/close/14_43.webp":O3,"./geo/close/14_44.webp":k3,"./geo/close/14_46.webp":A3,"./geo/close/14_47.webp":j3,"./geo/close/14_48.webp":M3,"./geo/close/14_49.webp":N3,"./geo/close/14_53.webp":P3,"./geo/close/14_54.webp":F3,"./geo/close/14_55.webp":I3,"./geo/close/14_56.webp":L3,"./geo/close/14_57.webp":R3,"./geo/close/15_37.webp":z3,"./geo/close/15_39.webp":B3,"./geo/close/15_40.webp":V3,"./geo/close/15_41.webp":H3,"./geo/close/15_42.webp":U3,"./geo/close/15_44.webp":W3,"./geo/close/15_45.webp":G3,"./geo/close/15_46.webp":K3,"./geo/close/15_49.webp":q3,"./geo/close/15_50.webp":J3,"./geo/close/15_51.webp":Y3,"./geo/close/15_52.webp":X3,"./geo/close/15_53.webp":Z3,"./geo/close/15_54.webp":Q3,"./geo/close/15_55.webp":$3,"./geo/close/15_56.webp":e6,"./geo/close/16_36.webp":t6,"./geo/close/16_37.webp":n6,"./geo/close/16_38.webp":r6,"./geo/close/16_39.webp":i6,"./geo/close/16_40.webp":a6,"./geo/close/16_41.webp":o6,"./geo/close/16_49.webp":s6,"./geo/close/16_50.webp":c6,"./geo/close/16_51.webp":l6,"./geo/close/16_52.webp":u6,"./geo/close/16_53.webp":d6,"./geo/close/16_56.webp":f6,"./geo/close/17_35.webp":p6,"./geo/close/17_36.webp":m6,"./geo/close/17_39.webp":h6,"./geo/close/17_40.webp":g6,"./geo/close/17_49.webp":_6,"./geo/close/17_51.webp":v6,"./geo/close/17_52.webp":y6,"./geo/close/17_54.webp":b6,"./geo/close/17_55.webp":x6,"./geo/close/17_57.webp":S6,"./geo/close/18_34.webp":C6,"./geo/close/18_35.webp":w6,"./geo/close/18_39.webp":T6,"./geo/close/18_40.webp":E6,"./geo/close/18_55.webp":D6,"./geo/close/18_56.webp":O6,"./geo/close/18_57.webp":k6,"./geo/close/19_34.webp":A6,"./geo/close/19_35.webp":j6,"./geo/close/19_38.webp":M6,"./geo/close/19_39.webp":N6,"./geo/close/19_40.webp":P6,"./geo/close/19_41.webp":F6,"./geo/close/19_48.webp":I6,"./geo/close/19_53.webp":L6,"./geo/close/19_54.webp":R6,"./geo/close/19_55.webp":z6,"./geo/close/19_56.webp":B6,"./geo/close/19_57.webp":V6,"./geo/close/19_58.webp":H6,"./geo/close/20_34.webp":U6,"./geo/close/20_35.webp":W6,"./geo/close/20_36.webp":G6,"./geo/close/20_37.webp":K6,"./geo/close/20_38.webp":q6,"./geo/close/20_39.webp":J6,"./geo/close/20_40.webp":Y6,"./geo/close/20_41.webp":X6,"./geo/close/20_54.webp":Z6,"./geo/close/20_55.webp":Q6,"./geo/close/20_56.webp":$6,"./geo/close/20_57.webp":eb,"./geo/close/20_58.webp":tb,"./geo/close/20_59.webp":nb,"./geo/close/21_32.webp":rb,"./geo/close/21_33.webp":ib,"./geo/close/21_34.webp":ab,"./geo/close/21_35.webp":ob,"./geo/close/21_36.webp":sb,"./geo/close/21_37.webp":cb,"./geo/close/21_38.webp":lb,"./geo/close/21_39.webp":ub,"./geo/close/21_40.webp":db,"./geo/close/21_54.webp":fb,"./geo/close/21_56.webp":pb,"./geo/close/21_57.webp":mb,"./geo/close/21_59.webp":hb,"./geo/close/21_60.webp":gb,"./geo/close/22_35.webp":_b,"./geo/close/22_36.webp":vb,"./geo/close/22_37.webp":yb,"./geo/close/22_38.webp":bb,"./geo/close/22_39.webp":xb,"./geo/close/22_40.webp":Sb,"./geo/close/22_55.webp":Cb,"./geo/close/22_60.webp":wb,"./geo/close/22_61.webp":Tb,"./geo/close/23_35.webp":Eb,"./geo/close/23_37.webp":Db,"./geo/close/23_38.webp":Ob,"./geo/close/23_39.webp":kb,"./geo/close/23_41.webp":Ab,"./geo/close/23_44.webp":jb,"./geo/close/23_45.webp":Mb,"./geo/close/23_55.webp":Nb,"./geo/close/23_56.webp":Pb,"./geo/close/24_33.webp":Fb,"./geo/close/24_34.webp":Ib,"./geo/close/24_35.webp":Lb,"./geo/close/24_37.webp":Rb,"./geo/close/24_38.webp":zb,"./geo/close/24_46.webp":Bb,"./geo/close/24_53.webp":Vb,"./geo/close/24_54.webp":Hb,"./geo/close/24_55.webp":Ub,"./geo/close/24_56.webp":Wb,"./geo/close/24_57.webp":Gb,"./geo/close/25_32.webp":Kb,"./geo/close/25_33.webp":qb,"./geo/close/25_34.webp":Jb,"./geo/close/25_35.webp":Yb,"./geo/close/25_36.webp":Xb,"./geo/close/25_53.webp":Zb,"./geo/close/25_54.webp":Qb,"./geo/close/25_55.webp":$b,"./geo/close/25_56.webp":e8,"./geo/close/26_10.webp":t8,"./geo/close/26_17.webp":n8,"./geo/close/26_19.webp":r8,"./geo/close/26_31.webp":i8,"./geo/close/26_32.webp":a8,"./geo/close/26_33.webp":o8,"./geo/close/26_34.webp":s8,"./geo/close/26_35.webp":c8,"./geo/close/26_37.webp":l8,"./geo/close/26_40.webp":u8,"./geo/close/26_41.webp":d8,"./geo/close/26_42.webp":f8,"./geo/close/26_51.webp":p8,"./geo/close/26_52.webp":m8,"./geo/close/26_53.webp":h8,"./geo/close/26_54.webp":g8,"./geo/close/26_55.webp":_8,"./geo/close/26_6.webp":v8,"./geo/close/26_7.webp":y8,"./geo/close/26_8.webp":b8,"./geo/close/26_9.webp":x8,"./geo/close/27_10.webp":S8,"./geo/close/27_11.webp":C8,"./geo/close/27_12.webp":w8,"./geo/close/27_16.webp":T8,"./geo/close/27_17.webp":E8,"./geo/close/27_31.webp":D8,"./geo/close/27_32.webp":O8,"./geo/close/27_33.webp":k8,"./geo/close/27_34.webp":A8,"./geo/close/27_35.webp":j8,"./geo/close/27_36.webp":M8,"./geo/close/27_37.webp":N8,"./geo/close/27_41.webp":P8,"./geo/close/27_42.webp":F8,"./geo/close/27_50.webp":I8,"./geo/close/27_51.webp":L8,"./geo/close/27_52.webp":R8,"./geo/close/27_53.webp":z8,"./geo/close/27_54.webp":B8,"./geo/close/27_55.webp":V8,"./geo/close/27_56.webp":H8,"./geo/close/27_6.webp":U8,"./geo/close/27_7.webp":W8,"./geo/close/27_8.webp":G8,"./geo/close/27_9.webp":K8,"./geo/close/28_10.webp":q8,"./geo/close/28_11.webp":J8,"./geo/close/28_12.webp":Y8,"./geo/close/28_13.webp":X8,"./geo/close/28_15.webp":Z8,"./geo/close/28_16.webp":Q8,"./geo/close/28_31.webp":$8,"./geo/close/28_32.webp":ex,"./geo/close/28_33.webp":tx,"./geo/close/28_34.webp":nx,"./geo/close/28_35.webp":rx,"./geo/close/28_36.webp":ix,"./geo/close/28_37.webp":ax,"./geo/close/28_50.webp":ox,"./geo/close/28_51.webp":sx,"./geo/close/28_52.webp":cx,"./geo/close/28_53.webp":lx,"./geo/close/28_54.webp":ux,"./geo/close/28_55.webp":dx,"./geo/close/28_56.webp":fx,"./geo/close/28_57.webp":px,"./geo/close/28_58.webp":mx,"./geo/close/28_6.webp":hx,"./geo/close/28_7.webp":gx,"./geo/close/28_8.webp":_x,"./geo/close/28_9.webp":vx,"./geo/close/29_10.webp":yx,"./geo/close/29_11.webp":bx,"./geo/close/29_12.webp":xx,"./geo/close/29_13.webp":Sx,"./geo/close/29_14.webp":Cx,"./geo/close/29_15.webp":wx,"./geo/close/29_19.webp":Tx,"./geo/close/29_30.webp":Ex,"./geo/close/29_31.webp":Dx,"./geo/close/29_32.webp":Ox,"./geo/close/29_33.webp":kx,"./geo/close/29_34.webp":Ax,"./geo/close/29_35.webp":jx,"./geo/close/29_36.webp":Mx,"./geo/close/29_37.webp":Nx,"./geo/close/29_4.webp":Px,"./geo/close/29_5.webp":Fx,"./geo/close/29_50.webp":Ix,"./geo/close/29_51.webp":Lx,"./geo/close/29_52.webp":Rx,"./geo/close/29_53.webp":zx,"./geo/close/29_54.webp":Bx,"./geo/close/29_55.webp":Vx,"./geo/close/29_56.webp":Hx,"./geo/close/29_59.webp":Ux,"./geo/close/29_7.webp":Wx,"./geo/close/29_8.webp":Gx,"./geo/close/29_9.webp":Kx,"./geo/close/30_10.webp":qx,"./geo/close/30_11.webp":Jx,"./geo/close/30_13.webp":Yx,"./geo/close/30_19.webp":Xx,"./geo/close/30_20.webp":Zx,"./geo/close/30_21.webp":Qx,"./geo/close/30_27.webp":$x,"./geo/close/30_28.webp":e5,"./geo/close/30_29.webp":t5,"./geo/close/30_30.webp":n5,"./geo/close/30_31.webp":r5,"./geo/close/30_34.webp":i5,"./geo/close/30_35.webp":a5,"./geo/close/30_36.webp":o5,"./geo/close/30_37.webp":s5,"./geo/close/30_4.webp":c5,"./geo/close/30_49.webp":l5,"./geo/close/30_5.webp":u5,"./geo/close/30_50.webp":d5,"./geo/close/30_51.webp":f5,"./geo/close/30_52.webp":p5,"./geo/close/30_54.webp":m5,"./geo/close/30_6.webp":h5,"./geo/close/31_10.webp":g5,"./geo/close/31_11.webp":_5,"./geo/close/31_12.webp":v5,"./geo/close/31_13.webp":y5,"./geo/close/31_20.webp":b5,"./geo/close/31_21.webp":x5,"./geo/close/31_22.webp":S5,"./geo/close/31_23.webp":C5,"./geo/close/31_24.webp":w5,"./geo/close/31_25.webp":T5,"./geo/close/31_26.webp":E5,"./geo/close/31_27.webp":D5,"./geo/close/31_28.webp":O5,"./geo/close/31_30.webp":k5,"./geo/close/31_31.webp":A5,"./geo/close/31_35.webp":j5,"./geo/close/31_36.webp":M5,"./geo/close/31_37.webp":N5,"./geo/close/31_41.webp":P5,"./geo/close/31_48.webp":F5,"./geo/close/31_49.webp":I5,"./geo/close/31_5.webp":L5,"./geo/close/31_50.webp":R5,"./geo/close/31_59.webp":z5,"./geo/close/31_6.webp":B5,"./geo/close/31_60.webp":V5,"./geo/close/31_61.webp":H5,"./geo/close/31_9.webp":U5,"./geo/close/32_10.webp":W5,"./geo/close/32_11.webp":G5,"./geo/close/32_22.webp":K5,"./geo/close/32_23.webp":q5,"./geo/close/32_24.webp":J5,"./geo/close/32_25.webp":Y5,"./geo/close/32_26.webp":X5,"./geo/close/32_27.webp":Z5,"./geo/close/32_30.webp":Q5,"./geo/close/32_31.webp":$5,"./geo/close/32_39.webp":e7,"./geo/close/32_40.webp":t7,"./geo/close/32_41.webp":n7,"./geo/close/32_42.webp":r7,"./geo/close/32_43.webp":i7,"./geo/close/32_51.webp":a7,"./geo/close/32_59.webp":o7,"./geo/close/32_60.webp":s7,"./geo/close/32_61.webp":c7,"./geo/close/32_8.webp":l7,"./geo/close/32_9.webp":u7,"./geo/close/33_11.webp":d7,"./geo/close/33_25.webp":f7,"./geo/close/33_37.webp":p7,"./geo/close/33_38.webp":m7,"./geo/close/33_39.webp":h7,"./geo/close/33_40.webp":g7,"./geo/close/33_41.webp":_7,"./geo/close/33_42.webp":v7,"./geo/close/33_43.webp":y7,"./geo/close/33_44.webp":b7,"./geo/close/33_46.webp":x7,"./geo/close/33_47.webp":S7,"./geo/close/33_50.webp":C7,"./geo/close/33_51.webp":w7,"./geo/close/33_52.webp":T7,"./geo/close/33_56.webp":E7,"./geo/close/33_57.webp":D7,"./geo/close/33_58.webp":O7,"./geo/close/33_60.webp":k7,"./geo/close/33_61.webp":A7,"./geo/close/33_62.webp":j7,"./geo/close/33_9.webp":M7,"./geo/close/34_10.webp":N7,"./geo/close/34_11.webp":P7,"./geo/close/34_13.webp":F7,"./geo/close/34_14.webp":I7,"./geo/close/34_37.webp":L7,"./geo/close/34_38.webp":R7,"./geo/close/34_39.webp":z7,"./geo/close/34_40.webp":B7,"./geo/close/34_41.webp":V7,"./geo/close/34_42.webp":H7,"./geo/close/34_46.webp":U7,"./geo/close/34_47.webp":W7,"./geo/close/34_48.webp":G7,"./geo/close/34_49.webp":K7,"./geo/close/34_50.webp":q7,"./geo/close/34_51.webp":J7,"./geo/close/34_52.webp":Y7,"./geo/close/34_56.webp":X7,"./geo/close/34_57.webp":Z7,"./geo/close/34_58.webp":Q7,"./geo/close/34_59.webp":$7,"./geo/close/34_60.webp":e9,"./geo/close/34_9.webp":t9,"./geo/close/35_12.webp":n9,"./geo/close/35_13.webp":r9,"./geo/close/35_14.webp":i9,"./geo/close/35_15.webp":a9,"./geo/close/35_16.webp":o9,"./geo/close/35_17.webp":s9,"./geo/close/35_18.webp":c9,"./geo/close/35_37.webp":l9,"./geo/close/35_38.webp":u9,"./geo/close/35_39.webp":d9,"./geo/close/35_40.webp":f9,"./geo/close/35_41.webp":p9,"./geo/close/35_42.webp":m9,"./geo/close/35_46.webp":h9,"./geo/close/35_47.webp":g9,"./geo/close/35_48.webp":_9,"./geo/close/35_49.webp":v9,"./geo/close/35_50.webp":y9,"./geo/close/35_51.webp":b9,"./geo/close/35_53.webp":x9,"./geo/close/35_54.webp":S9,"./geo/close/35_55.webp":C9,"./geo/close/35_57.webp":w9,"./geo/close/35_58.webp":T9,"./geo/close/35_59.webp":E9,"./geo/close/36_12.webp":D9,"./geo/close/36_13.webp":O9,"./geo/close/36_38.webp":k9,"./geo/close/36_39.webp":A9,"./geo/close/36_40.webp":j9,"./geo/close/36_41.webp":M9,"./geo/close/36_42.webp":N9,"./geo/close/36_46.webp":P9,"./geo/close/36_47.webp":F9,"./geo/close/36_48.webp":I9,"./geo/close/36_49.webp":L9,"./geo/close/36_50.webp":R9,"./geo/close/36_51.webp":z9,"./geo/close/36_52.webp":B9,"./geo/close/36_53.webp":V9,"./geo/close/36_58.webp":H9,"./geo/close/36_59.webp":U9,"./geo/close/37_35.webp":W9,"./geo/close/37_38.webp":G9,"./geo/close/37_39.webp":K9,"./geo/close/37_40.webp":q9,"./geo/close/37_41.webp":J9,"./geo/close/37_42.webp":Y9,"./geo/close/37_43.webp":X9,"./geo/close/37_46.webp":Z9,"./geo/close/37_48.webp":Q9,"./geo/close/37_49.webp":$9,"./geo/close/37_50.webp":eS,"./geo/close/37_51.webp":tS,"./geo/close/37_52.webp":nS,"./geo/close/37_53.webp":rS,"./geo/close/37_54.webp":iS,"./geo/close/37_57.webp":aS,"./geo/close/37_58.webp":oS,"./geo/close/37_59.webp":sS,"./geo/close/38_17.webp":cS,"./geo/close/38_18.webp":lS,"./geo/close/38_19.webp":uS,"./geo/close/38_24.webp":dS,"./geo/close/38_32.webp":fS,"./geo/close/38_33.webp":pS,"./geo/close/38_34.webp":mS,"./geo/close/38_35.webp":hS,"./geo/close/38_38.webp":gS,"./geo/close/38_39.webp":_S,"./geo/close/38_40.webp":vS,"./geo/close/38_41.webp":yS,"./geo/close/38_42.webp":bS,"./geo/close/38_45.webp":xS,"./geo/close/38_46.webp":SS,"./geo/close/38_47.webp":CS,"./geo/close/38_48.webp":wS,"./geo/close/38_49.webp":TS,"./geo/close/38_51.webp":ES,"./geo/close/38_52.webp":DS,"./geo/close/38_53.webp":OS,"./geo/close/38_56.webp":kS,"./geo/close/38_57.webp":AS,"./geo/close/38_58.webp":jS,"./geo/close/38_59.webp":MS,"./geo/close/39_16.webp":NS,"./geo/close/39_17.webp":PS,"./geo/close/39_18.webp":FS,"./geo/close/39_19.webp":IS,"./geo/close/39_21.webp":LS,"./geo/close/39_22.webp":RS,"./geo/close/39_23.webp":zS,"./geo/close/39_24.webp":BS,"./geo/close/39_25.webp":VS,"./geo/close/39_26.webp":HS,"./geo/close/39_30.webp":US,"./geo/close/39_32.webp":WS,"./geo/close/39_33.webp":GS,"./geo/close/39_34.webp":KS,"./geo/close/39_39.webp":qS,"./geo/close/39_40.webp":JS,"./geo/close/39_41.webp":YS,"./geo/close/39_42.webp":XS,"./geo/close/39_46.webp":ZS,"./geo/close/39_47.webp":QS,"./geo/close/39_49.webp":$S,"./geo/close/39_51.webp":eC,"./geo/close/39_52.webp":tC,"./geo/close/39_55.webp":nC,"./geo/close/39_56.webp":rC,"./geo/close/39_57.webp":iC,"./geo/close/39_58.webp":aC,"./geo/close/40_17.webp":oC,"./geo/close/40_18.webp":sC,"./geo/close/40_19.webp":cC,"./geo/close/40_20.webp":lC,"./geo/close/40_21.webp":uC,"./geo/close/40_23.webp":dC,"./geo/close/40_24.webp":fC,"./geo/close/40_25.webp":pC,"./geo/close/40_26.webp":mC,"./geo/close/40_27.webp":hC,"./geo/close/40_30.webp":gC,"./geo/close/40_31.webp":_C,"./geo/close/40_32.webp":vC,"./geo/close/40_33.webp":yC,"./geo/close/40_34.webp":bC,"./geo/close/40_39.webp":xC,"./geo/close/40_40.webp":SC,"./geo/close/40_41.webp":CC,"./geo/close/40_42.webp":wC,"./geo/close/40_45.webp":TC,"./geo/close/40_46.webp":EC,"./geo/close/40_47.webp":DC,"./geo/close/40_49.webp":OC,"./geo/close/40_50.webp":kC,"./geo/close/40_51.webp":AC,"./geo/close/40_52.webp":jC,"./geo/close/41_17.webp":MC,"./geo/close/41_18.webp":NC,"./geo/close/41_19.webp":PC,"./geo/close/41_26.webp":FC,"./geo/close/41_27.webp":IC,"./geo/close/41_31.webp":LC,"./geo/close/41_32.webp":RC,"./geo/close/41_33.webp":zC,"./geo/close/41_34.webp":BC,"./geo/close/41_35.webp":VC,"./geo/close/41_39.webp":HC,"./geo/close/41_40.webp":UC,"./geo/close/41_41.webp":WC,"./geo/close/41_42.webp":GC,"./geo/close/41_43.webp":KC,"./geo/close/41_44.webp":qC,"./geo/close/41_45.webp":JC,"./geo/close/41_47.webp":YC,"./geo/close/41_48.webp":XC,"./geo/close/41_49.webp":ZC,"./geo/close/41_50.webp":QC,"./geo/close/41_51.webp":$C,"./geo/close/41_55.webp":ew,"./geo/close/41_56.webp":tw,"./geo/close/41_57.webp":nw,"./geo/close/42_19.webp":rw,"./geo/close/42_28.webp":iw,"./geo/close/42_29.webp":aw,"./geo/close/42_31.webp":ow,"./geo/close/42_32.webp":sw,"./geo/close/42_33.webp":cw,"./geo/close/42_34.webp":lw,"./geo/close/42_35.webp":uw,"./geo/close/42_37.webp":dw,"./geo/close/42_38.webp":fw,"./geo/close/42_39.webp":pw,"./geo/close/42_40.webp":mw,"./geo/close/42_41.webp":hw,"./geo/close/42_42.webp":gw,"./geo/close/42_43.webp":_w,"./geo/close/42_44.webp":vw,"./geo/close/42_48.webp":yw,"./geo/close/42_49.webp":bw,"./geo/close/42_50.webp":xw,"./geo/close/42_51.webp":Sw,"./geo/close/42_52.webp":Cw,"./geo/close/42_55.webp":ww,"./geo/close/42_56.webp":Tw,"./geo/close/43_19.webp":Ew,"./geo/close/43_28.webp":Dw,"./geo/close/43_29.webp":Ow,"./geo/close/43_30.webp":kw,"./geo/close/43_31.webp":Aw,"./geo/close/43_32.webp":jw,"./geo/close/43_33.webp":Mw,"./geo/close/43_34.webp":Nw,"./geo/close/43_35.webp":Pw,"./geo/close/43_37.webp":Fw,"./geo/close/43_38.webp":Iw,"./geo/close/43_39.webp":Lw,"./geo/close/43_40.webp":Rw,"./geo/close/43_41.webp":zw,"./geo/close/43_42.webp":Bw,"./geo/close/43_43.webp":Vw,"./geo/close/43_50.webp":Hw,"./geo/close/43_51.webp":Uw,"./geo/close/43_55.webp":Ww,"./geo/close/43_56.webp":Gw,"./geo/close/44_27.webp":Kw,"./geo/close/44_28.webp":qw,"./geo/close/44_29.webp":Jw,"./geo/close/44_30.webp":Yw,"./geo/close/44_31.webp":Xw,"./geo/close/44_32.webp":Zw,"./geo/close/44_33.webp":Qw,"./geo/close/44_34.webp":$w,"./geo/close/44_36.webp":eT,"./geo/close/44_37.webp":tT,"./geo/close/44_38.webp":nT,"./geo/close/44_39.webp":rT,"./geo/close/44_40.webp":iT,"./geo/close/44_41.webp":aT,"./geo/close/44_43.webp":oT,"./geo/close/44_44.webp":sT,"./geo/close/44_47.webp":cT,"./geo/close/44_48.webp":lT,"./geo/close/44_50.webp":uT,"./geo/close/44_51.webp":dT,"./geo/close/44_52.webp":fT,"./geo/close/44_53.webp":pT,"./geo/close/44_55.webp":mT,"./geo/close/44_56.webp":hT,"./geo/close/44_57.webp":gT,"./geo/close/45_27.webp":_T,"./geo/close/45_28.webp":vT,"./geo/close/45_29.webp":yT,"./geo/close/45_30.webp":bT,"./geo/close/45_31.webp":xT,"./geo/close/45_32.webp":ST,"./geo/close/45_33.webp":CT,"./geo/close/45_34.webp":wT,"./geo/close/45_37.webp":TT,"./geo/close/45_40.webp":ET,"./geo/close/45_43.webp":DT,"./geo/close/45_44.webp":OT,"./geo/close/45_47.webp":kT,"./geo/close/45_48.webp":AT,"./geo/close/45_50.webp":jT,"./geo/close/45_51.webp":MT,"./geo/close/45_52.webp":NT,"./geo/close/45_53.webp":PT,"./geo/close/46_28.webp":FT,"./geo/close/46_29.webp":IT,"./geo/close/46_31.webp":LT,"./geo/close/46_32.webp":RT,"./geo/close/46_33.webp":zT,"./geo/close/46_34.webp":BT,"./geo/close/46_37.webp":VT,"./geo/close/46_38.webp":HT,"./geo/close/46_39.webp":UT,"./geo/close/46_40.webp":WT,"./geo/close/46_43.webp":GT,"./geo/close/46_44.webp":KT,"./geo/close/46_45.webp":qT,"./geo/close/46_46.webp":JT,"./geo/close/46_47.webp":YT,"./geo/close/46_48.webp":XT,"./geo/close/46_49.webp":ZT,"./geo/close/46_50.webp":QT,"./geo/close/46_51.webp":$T,"./geo/close/47_29.webp":eE,"./geo/close/47_33.webp":tE,"./geo/close/47_34.webp":nE,"./geo/close/47_35.webp":rE,"./geo/close/47_36.webp":iE,"./geo/close/47_38.webp":aE,"./geo/close/47_40.webp":oE,"./geo/close/47_41.webp":sE,"./geo/close/47_42.webp":cE,"./geo/close/47_43.webp":lE,"./geo/close/47_46.webp":uE,"./geo/close/47_47.webp":dE,"./geo/close/47_48.webp":fE,"./geo/close/47_49.webp":pE,"./geo/close/47_50.webp":mE,"./geo/close/48_34.webp":hE,"./geo/close/48_36.webp":gE,"./geo/close/48_38.webp":_E,"./geo/close/48_40.webp":vE,"./geo/close/48_41.webp":yE,"./geo/close/48_42.webp":bE,"./geo/close/48_49.webp":xE,"./geo/close/48_50.webp":SE,"./geo/close/48_51.webp":CE,"./geo/close/49_37.webp":wE,"./geo/close/49_38.webp":TE,"./geo/close/49_41.webp":EE,"./geo/close/49_49.webp":DE,"./geo/close/49_52.webp":OE,"./geo/close/50_42.webp":kE,"./geo/close/50_48.webp":AE,"./geo/close/50_51.webp":jE,"./geo/close/50_52.webp":ME,"./geo/close/50_53.webp":NE,"./geo/close/51_48.webp":PE,"./geo/close/51_49.webp":FE,"./geo/close/51_50.webp":IE,"./geo/close/51_51.webp":LE,"./geo/close/51_52.webp":RE,"./geo/close/51_53.webp":zE,"./geo/close/52_49.webp":BE,"./geo/close/52_50.webp":VE,"./geo/close/52_51.webp":HE,"./geo/close/52_52.webp":UE,"./geo/close/53_49.webp":WE,"./geo/close/53_50.webp":GE,"./geo/close/6_50.webp":KE,"./geo/close/8_49.webp":qE,"./geo/close/8_50.webp":JE,"./geo/close/8_51.webp":YE,"./geo/close/9_45.webp":XE,"./geo/close/9_50.webp":ZE,"./geo/close/9_51.webp":QE})}},iD=Object.entries(Object.assign({"./geo/strip/16_8.webp":$E,"./geo/strip/17_6.webp":eD,"./geo/strip/7_19.webp":tD,"./geo/strip/9_20.webp":nD})).map(([e,t])=>({url:t,at:e.match(/(\d+)_(\d+)/).slice(1).map(Number)})),aD=512,oD=4,sD={premultiplyAlpha:`none`,colorSpaceConversion:`none`};async function cD(e){let t=[e];for(let e=aD/2;e>=1;e/=2){let n=t.at(-1),r=await createImageBitmap(n,{...sD,resizeWidth:e,resizeHeight:e,resizeQuality:`medium`}).catch(()=>null);if(r?.width===e){t.push(r);continue}r?.close();let i=document.createElement(`canvas`);i.width=i.height=e,i.getContext(`2d`).drawImage(n,0,0,e,e),t.push(await createImageBitmap(i,sD))}return t}function lD(e,t,n,r,i,a=`sharp`){let{metres:o,path:s,files:c}=rD[a],l=e=>c[`${s}${e}.webp`],u=i*aD,d=(i/2-.5)*o,f=e(new Je(null,u,u,Me));f.colorSpace=pe,f.wrapS=f.wrapT=w,f.magFilter=tt,f.minFilter=Ve,f.generateMipmaps=!0,f.anisotropy=4,f.source.dataReady=!1,f.needsUpdate=!0;let p=e(new Je(new Uint8Array(i*i),i,i,I));p.wrapS=p.wrapT=w,p.magFilter=p.minFilter=ie,p.needsUpdate=!0;let m=t.getContext();function h(e,n,r){t.properties.get(f).__webglTexture||t.initTexture(f),t.state.activeTexture(m.TEXTURE0),t.state.bindTexture(m.TEXTURE_2D,t.properties.get(f).__webglTexture);for(let[e,n]of[[m.UNPACK_FLIP_Y_WEBGL,!1],[m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[m.UNPACK_ALIGNMENT,4],[m.UNPACK_ROW_LENGTH,0],[m.UNPACK_SKIP_PIXELS,0],[m.UNPACK_SKIP_ROWS,0],[m.UNPACK_COLORSPACE_CONVERSION_WEBGL,m.NONE]])t.state.pixelStorei(e,n);m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAX_LEVEL,Math.log2(aD)),e.forEach((e,t)=>{m.texSubImage2D(m.TEXTURE_2D,t,n>>t,r>>t,m.RGBA,m.UNSIGNED_BYTE,e),e.close()})}let g=new Be(0,0,d,i*o),_={[a+`Map`]:{value:f},[a+`Ready`]:{value:p},[a+`View`]:{value:g},sharpFrom:{value:new ot(n.x0,n.z0)}},v=!1,y=Array(i*i).fill(``),b=new Set,x=[],S=new Set,C=e=>(e%i+i)%i,T=1e9,E=1e9,D=(e,t)=>Math.abs(e+.5-T)<i/2&&Math.abs(t+.5-E)<i/2;async function O(e,t,n){b.add(e);try{let i=await fetch(l(e),{signal:r});if(!i.ok)throw Error(i.status);let a=await createImageBitmap(await i.blob(),sD),o=v?[a]:await cD(a);if(r.aborted||!D(t,n))return o.forEach(e=>e.close());x.push({name:e,r:t,c:n,images:o})}catch{r.aborted||S.add(e)}finally{b.delete(e)}}async function k({url:e,at:[t,n]}){let a=[0,1,2,3].map(e=>[t+(e>>1),n+e%2,e]).filter(([e,t])=>D(e,t)&&l(`${e}_${t}`)&&y[C(e)*i+C(t)]!==`${e}_${t}`);if(!a.length)return;let o=await fetch(e,{signal:r});if(!o.ok)return;let s=await createImageBitmap(await o.blob(),sD),c=aD/2;for(let[e,t,n]of a){let r=[n%2*c,(n>>1)*c,c,c],i=await createImageBitmap(s,...r,{...sD,resizeWidth:aD,resizeHeight:aD,resizeQuality:`medium`}).catch(()=>null);if(i?.width!==aD){i?.close();let e=document.createElement(`canvas`);e.width=e.height=aD,e.getContext(`2d`).drawImage(s,...r,0,0,aD,aD),i=await createImageBitmap(e,sD)}x.push({name:`${e}_${t}_`,r:e,c:t,images:[i]})}s.close()}return{uniforms:_,release(){T=E=1e9,y.fill(``);for(let e of x.splice(0))e.images.forEach(e=>e.close());p.image.data.fill(0),p.needsUpdate=!0,f.dispose()},pending:()=>b.size+x.length,async fill(e,n){let i=async t=>{do this.update(e,t,!0,n),await new Promise(e=>setTimeout(e,4));while(!r.aborted&&this.pending()&&T<1e9)};v=!0,await i(!0),n&&T<1e9&&(await Promise.all(iD.map(k)).catch(()=>{}),await i(!1)),v=!1,r.aborted||T>1e8||(t.state.activeTexture(m.TEXTURE0),t.state.bindTexture(m.TEXTURE_2D,t.properties.get(f).__webglTexture),m.generateMipmap(m.TEXTURE_2D),y.forEach((e,t)=>{e&&(p.image.data[t]=255)}),p.needsUpdate=!0)},update(e,t=!0,r=!0,a=1e9){g.x=e.x,g.y=e.z;let s=Math.round((e.x-n.x0)/o),c=Math.round((e.z-n.z0)/o);(c!==T||s!==E)&&(T=c,E=s,y.forEach((e,t)=>{if(!e)return;let[n,r]=e.split(`_`).map(Number);D(n,r)||(y[t]=``,p.image.data[t]=0,p.needsUpdate=!0)}));let u=r&&x.shift();if(u){let{name:e,r:t,c:n,images:r}=u,a=C(t)*i+C(n);D(t,n)?(h(r,C(n)*aD,C(t)*aD),y[a]=e,v||(p.image.data[a]=255,p.needsUpdate=!0)):r.forEach(e=>e.close())}if(!t||b.size>=oD)return;let d=null,f=1e9;for(let t=T-i/2;t<T+i/2;t++)for(let r=E-i/2;r<E+i/2;r++){let s=`${t}_${r}`;if(!l(s)||y[C(t)*i+C(r)]===s||b.has(s)||S.has(s)||x.some(e=>e.name===s))continue;let c=Math.hypot((r+.5)*o+n.x0-e.x,(t+.5)*o+n.z0-e.z);c<f&&c<a&&(f=c,d=[s,t,r])}d&&O(...d)}}}function uD(e,t,n,r){let i=new O,a={};i.name=`parked`;for(let o of n){let n=o.prop?`prop`:`jet`,s=a[n]??=dD(t[n]),c=new J(o.color),l=s.geometry.attributes.color.array.slice();s.worn??=r.map(e=>{let t=[];for(let n=0;n<l.length;n+=3)Math.abs(l[n]-e.r)+Math.abs(l[n+1]-e.g)+Math.abs(l[n+2]-e.b)<.004&&t.push(n);return t}),s.worn.forEach((e,t)=>{let n=t===1?.45:1,r=c.r*n,i=c.g*n,a=c.b*n;for(let t of e)l[t]=r,l[t+1]=i,l[t+2]=a});let u=e(new et).setIndex(s.geometry.index);for(let e of[`position`,`normal`,`surf`])u.setAttribute(e,s.geometry.attributes[e]);u.setAttribute(`color`,new at(l,3));let d=new V(u,s.material),f=Math.sin(o.angle),p=Math.cos(o.angle),m=-5*o.scale-s.nose;d.rotation.y=-o.angle,d.position.set(o.x-f*m,o.y+s.drop,o.z+p*m),d.castShadow=!0,d.matrixAutoUpdate=!1,d.updateMatrix(),i.add(d)}return i}function dD(e){e.updateMatrixWorld(!0);let t=[],n=e.matrixWorld.clone().invert(),r;e.traverse(e=>{e.isMesh&&e.geometry.attributes.surf&&(t.push(e.geometry.clone().applyMatrix4(n.clone().multiply(e.matrixWorld))),r=e.material)});let i=dn(t);return i.computeBoundingBox(),{geometry:i,material:r,nose:i.boundingBox.min.z,drop:-i.boundingBox.min.y}}var fD=96,pD=`attribute vec4 at; attribute float dry; uniform float clock, level; uniform vec2 size; uniform vec4 strip, rect; uniform sampler2D groundMap;
  varying vec3 vCol;
  void main(){
    float cs = dot(cameraPosition.xz - strip.xy, strip.zw), s = at.x + ${fD}. * floor((cs - at.x) / ${fD}. + .5);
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
  }`.replace(`attribute float dry;`,`attribute float dry; attribute vec2 side;`),mD=`varying vec3 vCol;
  void main(){
    gl_FragColor = vec4(vCol * vec3(1.35, 1.25, 1.05), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function hD(e,n,r,i){let a=e=>{let t=Math.sin(e*12.9898+4.7)*43758.5453;return t-Math.floor(t)},s=[],c=[],l=[],u=(e,t,n,r,i)=>{s.push(e,t,n),c.push(-Math.sin(r)*i,Math.cos(r)*i)};for(let e=0;e<11;e++){let t=e*2.4,n=.5*a(e+.5)**.5,r=.06+.2*a(e+9),i=.2+.26*a(e+17),o=Math.cos(t)*n,c=Math.sin(t)*n,d=s.length/3,f=Math.cos(t*1.7)*r,p=Math.sin(t*1.7)*r;u(o,0,c,t,-.009),u(o,0,c,t,.009),u(o+f*.35,i*.6,c+p*.35,t,-.007),u(o+f*.35,i*.6,c+p*.35,t,.007),u(o+f,i,c+p,t,0),l.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}let d=[],f=[];for(let e=0;e<6500;e++){let t=fD*a(e+6e3),r=n.width/2+5.6+24*a(e+3e3)**1.4,i=(a(e+.3)>.5?1:-1)*r,o=Math.sin(t*Math.PI/12+i*.31)*Math.cos(i*.23+t*Math.PI/24);d.push(t,i,.55+.5*a(e+2e3)+.25*o,a(e+1e3)*6.28),f.push(Math.min(1,Math.max(0,.5-.35*o+.7*(a(e+4e3)-.5))))}let p=e(new t),m=r.airport.ground;p.setAttribute(`position`,new o(s,3)),p.setAttribute(`side`,new o(c,2)),p.setIndex(l),p.setAttribute(`at`,new L(new Float32Array(d),4)),p.setAttribute(`dry`,new L(new Float32Array(f),1));let h=new V(p,e(new k({vertexShader:pD,fragmentShader:mD,side:2,uniforms:{clock:i,groundMap:{value:r.groundMap},level:{value:r.airport.runway.elevation},size:{value:new ot(n.length,n.width)},strip:{value:new Be(...n.a,...n.d)},rect:{value:new Be(m.x0,m.z0,m.x1-m.x0,m.z1-m.z0)}}})));return h.frustumCulled=!1,h.name=`grass`,h}var gD={grid:8,cell:128,gutter:2,cells:{W1:[0,3.2,3.2],W2:[1,3.2,3.2],W3:[2,3.2,3.2],W4:[3,3.2,3.2],SHOP:[4,3.2,3.2],BLANK:[5,3.2,3.2],CRE1:[6,3.2,3.2],CRE2:[7,3.2,3.2],CRE3:[8,3.2,3.2],ARCADE:[9,3.2,3.2],LOGGIA:[10,3.2,3.2],STAIR:[11,3.2,3.2],RAIL:[12,3.2,1.1],TRIM:[13,1.6,1.6],GINGER:[14,1.6,.6],TILE:[15,2.4,2.4],TIN:[16,2.4,2.4],FLAT:[17,4,4],PLINTH:[18,3.2,1.6],DECK:[19,2.4,2.4],HANGAR:[20,3.2,3.2],GLASSWALL:[21,3.2,3.2],SEAM:[22,2.4,2.4],AWNING:[23,1.2,1.2]}},_D={sxm:{lanes:[[[-410.4,17.7],[-410.5,26.6],[-412.3,37.2],[-416.4,46.8]],[[-279,26.3],[-274.1,14.4],[-272.7,-3.1]],[[-272.7,-3.1],[-268.5,9.2],[-265.3,15],[-259.1,23]],[[-105.8,-0],[-102,-8.9],[-99.9,-26.5]],[[-99.9,-26.5],[-92.3,-9.9],[-86,-2.6]],[[-1112,118],[-1037.5,139.6]],[[-482,-155.2],[-469.2,-153.9],[-456.7,-150.1],[-447,-142.2],[-438.5,-133],[-431.8,-119.4]],[[-422.3,-60.1],[-417.2,-50.4],[-411.5,-44.8],[-404,-40.9],[-392.4,-39],[-123,-80.3],[-90.2,-85],[-63,-87.6]],[[-232.9,-63.7],[-226.5,-66.2],[-220.8,-70.2],[-217.1,-75],[-214.5,-80.9],[-213.3,-90.8],[-219.9,-134.3],[-222,-141],[-230,-146.4],[-238,-148.6],[-248.3,-147.5],[-410.6,-123.1],[-424,-122],[-430.3,-125.2],[-438.5,-133]],[[-420.1,-176.2],[-427.8,-168.4],[-432.1,-160.2],[-434.4,-150],[-435,-139.9],[-414.7,-9.1]],[[-410.6,-123.1],[-416.5,-120.6],[-421.1,-116.4],[-424.7,-111.4],[-428.5,-99.5]],[[-213.3,-90.8],[-210.1,-84.3],[-205.2,-78.3],[-199.3,-73.8],[-191.6,-71],[-187.1,-70.3],[-182.2,-71]],[[-392.4,-39],[-399.5,-36.4],[-407.9,-29.2],[-412.7,-20.4],[-414.7,-9.1]],[[163.9,-97.8],[172.2,-41.6]],[[-800.8,66.3],[-804.8,57.3],[-814.4,47.6],[-824.1,43.1],[-834,41.4],[-840.1,41.5],[-1026.7,69.2],[-1047.2,74.9],[-1068.3,85.8],[-1105.3,113.4],[-1118.6,121.7],[-1125.8,129.4],[-1130.4,139.8],[-1131.5,144.6],[-1131.1,153.2]],[[-279.4,-41.4],[-283.4,-47.8],[-288.4,-51.8],[-296.8,-54]],[[-106.3,-65.7],[-109.6,-73.7],[-114.3,-77.5],[-123,-80.3]],[[-106.3,-65.7],[-105.1,-71],[-102.2,-76.4],[-98.2,-80.6],[-90.2,-85]],[[-279.4,-41.4],[-274.1,-52.5],[-271.7,-55.2],[-266.9,-58]],[[-99.9,-26.5],[-106.3,-65.7]],[[-272.7,-3.1],[-279.4,-41.4]],[[-414.7,-9.1],[-410.4,17.7]],[[-410.4,17.7],[-406.5,30.2],[-400.2,39.6],[-396.5,43.8]],[[1030.5,-169.3],[1091.3,-216.3],[1104,-215.1],[1113.5,-210.7],[1120.8,-205.2],[1129.2,-194.1],[1132.3,-184.5]],[[1069.4,-125],[1119.2,-63.9]],[[993.7,-113.2],[1003.2,-48.1]],[[-435.3,-168],[-343.4,-219]],[[-804.2,104.5],[-802.4,101],[-799.6,88.5],[-798.8,78.9],[-800.8,66.3]],[[-798.8,78.9],[-794,91.1],[-787.5,100.7],[-786.1,102.1]],[[-800.8,66.3],[-803.1,49.1],[-802.8,38.8],[-800.5,29.1],[-797.1,22],[-792.8,15.3],[-787.5,9.8]],[[-840.1,41.5],[-829.1,37.8],[-814.6,30.1],[-799.2,19.4],[-787.5,9.8]],[[-787.5,9.8],[-672.7,-85.5],[-626,-122.8],[-615.7,-129.7],[-595.4,-138.6],[-464.7,-157.4],[-450.5,-160.2],[-435.3,-168]],[[1133.9,-134.4],[1156.3,-112],[1165.9,-100.3],[1173.8,-87.7],[1177.6,-84.7],[1182.7,-83.8],[1249.1,-93.8],[1257.7,-94.2],[1262.2,-91.5],[1264.1,-88.2],[1267.9,-66.7]],[[1239.4,-62.5],[1236.4,-83.5],[1233.8,-87.5],[1227.9,-90.6]],[[1211.1,-58.3],[1207.8,-79.8],[1204.9,-84.2],[1199.4,-86.3]]],stands:{A1:[[-549.3,-145.3],[-566.1,-274.4]],A2:[[-476.6,-155.9],[-493.7,-285.7]],A3:[[-435,-139.9],[-437.5,-158.7],[-435.5,-171.9],[-413.6,-200.2],[-407.9,-213.3],[-405.4,-225.3],[-408.8,-240.7],[-415.1,-250.1],[-422.1,-297]],A4:[[-343.4,-219],[-333.3,-227],[-329.8,-237.4],[-329.8,-247],[-334.4,-257.2],[-340.4,-264.3],[-343.8,-266.8],[-350,-309.1]],B2:[[-637.4,-113.7],[-706.7,-203]],B3:[[-672.7,-85.5],[-739.6,-167.2]],B1:[[-615.7,-129.7],[-634.6,-235]],B5:[[-509.3,-151.2],[-500,-114.1],[-490.6,-52.2]],B4:[[-537.4,-44.7],[-553.2,-144.8]],C7:[[-357.7,-77.7],[-365.4,-129.9]],C8:[[-325.2,-82.6],[-333,-134.9]],C9:[[-292.1,-87.8],[-300.6,-140]],C10:[[-260.6,-92.3],[-268.2,-144.9]],C3:[[-270.2,-165.4],[-272.3,-178.4],[-270.8,-183],[-272.2,-185.6],[-276,-187.1],[-278.4,-186.4],[-280.7,-182.3],[-274.8,-144]],C5:[[-343.6,-180.6],[-336.8,-134.2]],C6:[[-370.1,-164.6],[-364.9,-130]],C4:[[-303.1,-160.6],[-305.4,-173.5],[-305.2,-179.2],[-307.8,-181.4],[-310.2,-181.5],[-312.2,-180.7],[-314.3,-177.5],[-306.7,-139]],C2:[[-238.1,-169.8],[-240.7,-189.2],[-243.2,-191.1],[-245.6,-191.2],[-247.8,-190.5],[-249.1,-188.8],[-242.9,-148.1]],C1:[[-222.1,-152.8],[-209.6,-170.3],[-210.1,-173.1],[-215.3,-175.2],[-235.9,-148]],C11:[[-168.7,-114.5],[-171,-123],[-173.4,-124.3],[-178.2,-122.1],[-178.6,-118.4],[-171.8,-72.6]],C12:[[-138.2,-118.7],[-138.5,-120.8],[-136.9,-124.9],[-137.3,-127.2],[-139.1,-128.3],[-140.8,-129.2],[-144.6,-128.4],[-146.9,-126.2],[-147.1,-124.1],[-139.7,-77.7]]},bridges:[[[-369.9,-318.3],[-367.2,-301],[-346.1,-283]],[[-444.4,-307.1],[-441.8,-287.7],[-418,-269.5]],[[-519.8,-295.7],[-516.8,-275.9],[-490.1,-258.5]],[[-586.2,-285.6],[-582.8,-263.9],[-562.8,-249]]]},sfg:{lanes:[[[6361.2,-6605.8],[6365.8,-6610.7],[6372,-6620.5]],[[6508.6,-6560.3],[6506.5,-6567.7],[6506.7,-6579.3]],[[6506.7,-6579.3],[6504.1,-6574],[6500,-6569.2],[6495.1,-6564.9]],[[6372,-6620.5],[6371.4,-6609.2],[6372.6,-6602.3]],[[6511.5,-6595.2],[6506.7,-6579.3]],[[6372,-6620.5],[6384.7,-6660.6],[6387,-6676.4],[6391.9,-6694.7]],[[6387,-6676.4],[6387.6,-6673.9],[6391.9,-6671.4],[6505.6,-6636.4],[6512.7,-6633.1],[6518.4,-6626.1],[6519,-6620.8],[6511.5,-6595.2]],[[6483.4,-6643.2],[6490.2,-6644],[6494.4,-6648.8],[6504.9,-6684],[6505.1,-6688.4],[6500.7,-6693.8],[6479,-6700.9],[6472.3,-6700.5],[6468,-6696.3],[6457.6,-6663.4],[6457.6,-6659],[6459.4,-6654.7],[6464.5,-6649]],[[6457.6,-6663.4],[6452.8,-6658.2],[6448,-6656.3],[6442.8,-6655.7]],[[6494.4,-6648.8],[6494.6,-6644.4],[6499.3,-6638.3]],[[6461.9,-6677.2],[6468.2,-6680.9],[6493.2,-6674.7],[6497.4,-6671.9],[6499.5,-6665.5]],[[6412.7,-6665],[6420.3,-6667.1],[6425.4,-6672.3],[6431.8,-6692.5]],[[6426.7,-6675.5],[6426.6,-6667.7],[6429.2,-6662.9],[6433.3,-6658.6]],[[6519,-6620.8],[6525.3,-6643.7],[6528.6,-6645.5],[6536.3,-6644.4],[6539.8,-6645.8],[6543,-6652.9],[6542,-6655.6],[6537.9,-6659.1],[6511.2,-6667.5],[6506.1,-6667.9],[6499.5,-6665.5]],[[6543,-6652.9],[6544.5,-6656.3],[6551.1,-6659.1],[6555.7,-6658.8],[6573.9,-6653.8],[6578.3,-6650.1],[6579.9,-6646.3],[6578.9,-6638.9],[6577.2,-6636.7],[6573.3,-6634.5],[6568.3,-6634.2],[6533.9,-6644.7]],[[6578.9,-6638.9],[6578.5,-6634.8],[6581.4,-6630.3],[6618,-6620.1]],[[6580,-6642.9],[6582.5,-6644.9],[6586.3,-6644.9],[6603.8,-6639.7],[6607.1,-6636.5],[6608,-6633.2]],[[6580,-6642.9],[6587.4,-6670.2],[6589,-6672.7],[6595.8,-6672.5],[6612.6,-6667.7],[6615,-6664],[6614.9,-6660.5],[6606.6,-6628],[6605.1,-6625.7],[6600.7,-6624.8]],[[6614.9,-6660.5],[6615.6,-6663.1],[6618.1,-6665.4],[6622.2,-6665.4],[6628.4,-6663.6]],[[6611.3,-6668.4],[6622.2,-6665.4]],[[6606.6,-6628],[6606.8,-6625.1],[6609.9,-6622.4]],[[6608,-6633.2],[6609.3,-6635.4],[6612.3,-6637],[6621.6,-6634.9]],[[6583.8,-6656.8],[6585.2,-6658.4],[6588.8,-6659.2],[6607.6,-6654.5],[6610.6,-6652.3],[6612,-6649]],[[6612,-6649],[6615.1,-6651.2],[6617.6,-6651.3],[6625,-6649.1]],[[6543.5,-6655],[6549,-6673.3],[6548.3,-6677.1],[6545.9,-6679.7],[6542.5,-6681.6],[6514.8,-6689.4],[6509.4,-6688.1],[6504.9,-6684]],[[6549,-6673.3],[6552,-6677.5],[6558.3,-6679.9],[6570.3,-6677.2],[6574.6,-6677.6],[6578.8,-6680.4],[6581.9,-6687.7],[6585.8,-6690.1],[6626.6,-6698.3],[6631,-6700.8],[6632.7,-6703],[6642.2,-6737.5],[6641,-6743.7],[6636.6,-6747.4],[6609.2,-6755.7],[6602.9,-6755.3],[6599.5,-6753.1],[6598.5,-6751.2],[6580.8,-6685.7]],[[6593.2,-6731.6],[6595.2,-6734.4],[6600,-6736.6],[6616.7,-6738.2]],[[6589,-6716.2],[6590.7,-6718.8],[6596.2,-6721.7],[6636.3,-6729.1],[6640.9,-6732.7]],[[6584.8,-6700.3],[6589.2,-6705.3],[6630.4,-6713.1],[6634.4,-6715.2],[6637,-6718.4]],[[6632.7,-6703],[6627.8,-6685.4],[6623.4,-6682.8],[6611.9,-6680.6]],[[6561.8,-6703.9],[6578.2,-6698.7],[6581.2,-6694.5],[6581.8,-6689.4]],[[6565.8,-6718.5],[6582.3,-6712.8],[6585.1,-6708.6],[6585.8,-6704.1]],[[6570,-6733.1],[6585.6,-6727.8],[6588.8,-6724.1],[6589.8,-6719.1]],[[6574,-6747.4],[6590.4,-6741.8],[6592.6,-6738.9],[6593.6,-6733.2]],[[6577.9,-6762.1],[6594.1,-6756.6],[6597.2,-6752],[6597.7,-6748.3]],[[6570.3,-6677.2],[6579.6,-6674.6],[6583.1,-6672.1],[6585.1,-6668.5],[6585.7,-6663.8]],[[6384.7,-6660.6],[6386.9,-6664],[6391,-6666.7],[6404.3,-6671.1],[6412.2,-6675.5],[6415.7,-6679.1],[6425,-6707.5]],[[6417.5,-6683.1],[6416,-6677.9],[6416.3,-6670.7],[6418.7,-6666.4],[6423.8,-6661.5]]],stands:{},bridges:[]}},vD=`#f6f7f6`,yD=`#a8b7c4`,bD=`#204657`,xD=`#273443`,SD=`#b9a163`,CD=[0,1,0],wD=[0,-1,0],TD=(e,t)=>Math.atan2(e[0]-t[0],t[1]-e[1]),ED=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function DD(e,t,n,r,i=1){let a=Math.cos(r)*i,o=Math.sin(r)*i;return(r,s,c)=>[e+a*r-o*c,t+s*i,n+o*r+a*c]}function OD(e,t){let n=new Map;function r(r,i,a=CD,o=`BLANK`,s=0){let c=i+o;if(!n.has(c)){let e=new J(i);n.set(c,{tint:e,accent:e,cells:t(o),seed:1})}let l=s?[[0,0],[s,0],[s,1],[0,1]]:[[.3,.3],[.7,.3],[.7,.7],[.3,.7]];if(r.length>4)for(let t=1;t<r.length-1;t++)e.poly([r[0],r[t],r[t+1]],l,[1,1,1],n.get(c),a);else e.poly(r,l,[1,1,1,1],n.get(c),a)}function i(e,t,n,i=`BLANK`){for(let a=0;a<e.length;a++){let o=(a+1)%e.length,s=e[a],c=e[o];r([s,c,t[o],t[a]],n,[c[2]-s[2],0,s[0]-c[0]],i,i===`GLASSWALL`?Math.max(1,Math.round(Math.hypot(c[2]-s[2],c[0]-s[0])/3)):0)}}function a(e,t,n,a,o,s,c,l,u){let d=n=>[e(t-o/2,n,a-c/2),e(t+o/2,n,a-c/2),e(t+o/2,n,a+c/2),e(t-o/2,n,a+c/2)],f=d(n),p=d(n+s);i(f,p,l,u),r(p,l),r(f,l,wD)}return{face:r,sides:i,box:a}}function kD(e,t,n,r,i,a,o){let{face:s,box:c,sides:l}=OD(e,t),u=n===`sxm`?8:4,d=(e,t)=>Array.from({length:u},(n,s)=>{let c=Math.PI*(2*s+1)/u,l=t/Math.cos(Math.PI/u);return r(a*l*Math.cos(c),i+e,o*l*Math.sin(c))}),f=d(.1,1.43),p=d(4.1,1.44);l(d(-2.1,.93),d(-.4,1.35),yD),l(d(-.4,1.43),f,vD),s(f,yD),l(d(.1,1.12),d(3.55,1.35),bD,`GLASSWALL`),l(d(3.55,1.44),p,vD),s(p,vD),s(d(3.55,1.44),yD,wD),c(r,0,i+4.1,0,4,1.2,3,yD);for(let e of[-2.9,0,2.9])c(r,e,i+4.1,0,.16,e?3.1:5.6,.16,xD);return c(r,0,i+9.7,0,.48,.4,.48,`#fc4a28`),i+10.1}function AD(e,t,n,r,i,a){let{face:o,box:s}=OD(e,t),c=n===`sxm`;for(let{a:e,b:t,len:n,n:o}of r){if(n<9)continue;let r=DD(e[0],i,e[1],Math.atan2(t[1]-e[1],t[0]-e[0])),l=a-i,u=Math.max(1,Math.round(n/(c?10:5))),d=o[1]<0?3.8:1.35;s(r,n/2,l-.56,-d/2,n,.62,d+.18,c?vD:`#2d9595`),c&&s(r,n/2,6.16,-.4,n,.48,.96,yD);for(let e=0;e<u;e++)s(r,(e+.5)*n/u,-.42,-d*.74,.45,l,.45,c?vD:`#69bbc0`)}if(c)return a+.6;function l(e,t,n,r,i){for(let a of[-1,1])o([e(-t,0,a*n),e(t,0,a*n),e(0,r,a*n)],vD,[0,0,a]),o([e(0,r,-n),e(0,r,n),e(a*t,0,n),e(a*t,0,-n)],i,CD,`SEAM`,n/1.2)}return l(DD(6459,a,-6739,.266+Math.PI/2),13.8,33,4.2,`#d35e62`),l(DD(6473,a,-6746,.266),7,11,5.5,`#ade1bd`),a+5.5}function jD(e,t,n,r,i){let{face:a,box:o}=OD(e,t),s=[],{bridges:c,lanes:l,stands:u}=_D[n];function d(e,t,n,r){for(let a=Math.floor((e-r)/16);a<=Math.floor((e+r)/16);a++)for(let e=Math.floor((t-r)/16);e<=Math.floor((t+r)/16);e++)i.set(a+`,`+e,Math.max(n,i.get(a+`,`+e)||0))}for(let e of[...l,...Object.values(u)])for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t],o=ED(n,i);if(o<.2)continue;let s=DD(n[0],0,n[1],TD(n,i)),c=(e,t)=>{let n=s(e,0,t);return n[1]=r(n[0],n[2])+.09,n};for(let e=0;e<o;e+=7){let t=Math.min(o,e+7);a([c(-.12,e),c(.12,e),c(.12,t),c(-.12,t)],SD)}}for(let[e,t,n]of c){let i=r(...t);for(let[r,a,s]of[[e,t,6.1],[t,n,5.25]]){let e=DD(r[0],i,r[1],TD(r,a)),t=ED(r,a);o(e,0,s,t/2,3.65,3.2,t+.33,vD),o(e,0,s+.7,t/2,3.71,1.55,t,bD);for(let n=2;n<t;n+=4)o(e,0,s,n,3.77,3.25,.17,yD);o(e,0,-1,t-2,1.05,s+1,1.8,yD),o(e,0,s-.45,t,4.12,4.09,3.95,vD);for(let n=0;n<t+4;n+=4){let[t,,r]=e(0,0,n);d(t,r,i+s+3.7,3)}}}function f(e,t,n,i,a=!1){let o=TD(e,t),c=r(...e),l=DD(e[0],c,e[1],o,n);s.push({x:e[0],y:c,z:e[1],angle:o,scale:n,color:i,prop:a});for(let e of[3,12,23,30]){let[t,,r]=l(0,0,e);d(t,r,c+n*(e===30?12.5:6.6),(e===12?18:5)*n)}}if(n===`sxm`){for(let[e,t]of[[`A1`,`#318bb6`],[`A3`,`#df5935`],[`A4`,`#214d75`]]){let n=u[e].at(-1),r=c.find(([,,e])=>ED(e,n)<31)[2],i=u[e].at(-2),a=DD(r[0],0,r[1],TD(n,i)),[o,,s]=a(3.8,0,0),[l,,d]=a(3.8,0,10);f([o,s],[l,d],1,t)}for(let e of[`B3`,`C8`]){let[t,n]=u[e];f(n,t,.53,`#125583`,!0)}}else f([6413,-6708],[6404,-6676],.65,`#dc582d`,!0),f([6501,-6688],[6494,-6649],.67,`#2782a0`,!0),f([6540,-6663],[6534,-6645],.48,`#162c52`,!0);return s}var MD=new URL(new URL(`town-F4flVZh0.json`,import.meta.url).href,``+import.meta.url).href,ND=e=>new URL(Object.assign({"./tex/bark-n.webp":Ia,"./tex/bark.webp":La,"./tex/canopy.webp":Ra,"./tex/cumulus.webp":za,"./tex/detail.webp":Ba,"./tex/env.webp":Va,"./tex/facade-m.webp":Ha,"./tex/facade-n.webp":Ua,"./tex/facade.webp":Wa,"./tex/sand.webp":Ga,"./tex/sky.webp":Ka,"./tex/veg.webp":qa,"./tex/water.webp":Ja,"./tex/waves.webp":Ya})[`./tex/${e}.webp`],import.meta.url).href,PD=e=>gD.cells[e][0],FD=e=>gD.cells[e],ID=Math.PI/180,LD={sxm:{caps:[`#b5583b`,`#a64a30`,`#c26a4b`,`#9d4a36`],accent:[`#2e8f91`,`#2c6a4f`,`#264a73`,`#c9573a`,`#f4f1ea`,`#d9a432`]},sfg:{caps:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#3f6f8f`,`#8c9298`,`#7a2f27`],accent:[`#2f6f55`,`#1f5c8b`,`#b8432f`,`#e6b422`,`#f3efe6`,`#2a8f8a`,`#d9622b`]}},RD=(e,t=0,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function zD(e){let t=Math.floor(e*4294967296)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var BD=(e,t)=>e[Math.floor(t()*e.length)%e.length],VD=(...e)=>{let t=e.map(PD);for(;t.length<4;)t.push(t[t.length-1]);return t[0]+32*t[1]+1024*t[2]+32768*t[3]},HD=(e,t)=>new J(e).offsetHSL(0,(t()-.5)*.05,(t()-.5)*.05);function UD(e,t){let n=e.dx/2,r=e.dz/2,i=new Map,a=(a,o)=>{let s=a*100003+o,c=i.get(s);return c===void 0&&i.set(s,c=t(e.x0+a*n,e.z0+o*r)),c},o=(t,i)=>{let o=(t-e.x0)/n,s=(i-e.z0)/r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=a(c,l),p=a(c+1,l),m=a(c,l+1),h=a(c+1,l+1);return u+d<=1?f+u*(p-f)+d*(m-f):h+(1-u)*(m-h)+(1-d)*(p-h)};return o.sx=n,o.sz=r,o.x0=e.x0,o.z0=e.z0,o}function WD(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[i],[s,c]=t[r];o>e[1]!=c>e[1]&&e[0]<a+(e[1]-o)/(c-o)*(s-a)&&(n=!n)}return n}var GD=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0)/2;function KD(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[(r[1]-a[1])/s,-(r[0]-a[0])/s],u=[(o[1]-r[1])/c,-(o[0]-r[0])/c],d=l[0]+u[0],f=l[1]+u[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=t/Math.max(.35,d*l[0]+f*l[1]);return[r[0]-d*m,r[1]-f*m]})}function qD(){let e={pos:[],nor:[],uv:[],col:[],acc:[],cel:[],idx:[]},t=0,n=(n,r,i,a,o)=>(e.pos.push(n[0],n[1],n[2]),e.nor.push(r[0],r[1],r[2]),e.uv.push(i[0],i[1]),e.col.push(a.tint.r,a.tint.g,a.tint.b),e.acc.push(a.accent.r,a.accent.g,a.accent.b,o),e.cel.push(a.cells,a.seed),t++);return{a:e,poly:(t,r,i,a,o)=>{let[s,c,l]=t,u=(c[1]-s[1])*(l[2]-s[2])-(c[2]-s[2])*(l[1]-s[1]),d=(c[2]-s[2])*(l[0]-s[0])-(c[0]-s[0])*(l[2]-s[2]),f=(c[0]-s[0])*(l[1]-s[1])-(c[1]-s[1])*(l[0]-s[0]),p=Math.hypot(u,d,f);if(p<1e-6)return;u/=p,d/=p,f/=p;let m=u*o[0]+d*o[1]+f*o[2]<0;m&&(u=-u,d=-d,f=-f);let h=t.map((e,t)=>n(e,[u,d,f],r[t],a,i[t]));for(let n=1;n<t.length-1;n++)e.idx.push(h[0],h[m?n+1:n],h[m?n:n+1])}}}var JD=150,YD=520;function XD(e,t){let{key:n,B:r,groundAt:i,eyes:a,inland:o,boardRow:s,props:c,roofs:l,decal:u}=t,[d,f,p,m,h,g,_,v,y,b,x,S,C,w,T]=e,E=[];for(let t=15;t<e.length;t+=2)E.push([e[t],e[t+1]]);let D=LD[n],O=zD(RD(g*.37,_*.41,d)),k=Math.cos(v),A=Math.sin(v),j=4*y*b*x/100,M=x>=(d>=2?94:86)&&e!==s,ee=(e,t,n)=>[g+e*k-n*A,t,_+e*A+n*k],N=GD(E)>0?E:E.slice().reverse(),P,te;M?(P=[[-y,-b],[y,-b],[y,b],[-y,b]].map(([e,t])=>[g+e*k-t*A,_+e*A+t*k]),te=[T,S,w,C]):(P=N,te=P.map(()=>0));let ne=P.map((e,t)=>{let n=P[(t+1)%P.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1e-6;return{a:e,b:n,len:r,n:[(n[1]-e[1])/r,-(n[0]-e[0])/r],clear:te[t],long:M?Math.abs((n[0]-e[0])*k+(n[1]-e[1])*A)>r*.7:r>6}}),re=1e9,ie=-1e9,ae=(e,t)=>{let n=i(e,t);n<re&&(re=n),n>ie&&(ie=n)};for(let e of ne)for(let t=0,n=Math.max(1,Math.ceil(e.len/2));t<=n;t++)ae(e.a[0]+(e.b[0]-e.a[0])*t/n,e.a[1]+(e.b[1]-e.a[1])*t/n);let F=P.map(e=>e[0]),oe=P.map(e=>e[1]);for(let e=Math.ceil((Math.min(...F)-i.x0)/i.sx)*i.sx+i.x0;e<Math.max(...F);e+=i.sx)for(let t=Math.ceil((Math.min(...oe)-i.z0)/i.sz)*i.sz+i.z0;t<Math.max(...oe);t+=i.sz)WD([e,t],P)&&ae(e,t);ae(g,_);let I=Math.max(re+(ie-re)*.5+.15,ie-1.5),se=re-.5,L;L=d===2?`terminal`:d===3?`hangar`:d===4?`tower`:p===4?`chapel`:n===`sxm`?d===1&&j>300?`resort`:d===1||p===3&&j>200?`villa`:p===1?`restaurant`:p===2?`shop`:p===6||j>900&&f<10?`shed`:j>650?`block`:j>170?`villa`:`cottage`:d===1||p===3?`guesthouse`:p===1?`restaurant`:p===2?`shop`:p===6?`shed`:j>600?`block`:j>230&&O()<.35?`guesthouse`:`creole`;let ce=1e9,R=I+f/2;for(let e=0;e<a.length;e+=3)ce=Math.min(ce,(a[e]-g)**2+(a[e+1]-R)**2+(a[e+2]-_)**2);ce=Math.sqrt(ce);let z=d>=2||ce<JD?0:ce<YD?1:2,le=new J(`#`+e.coat[0]),B=HD(BD(D.accent,O),O),ue=Math.floor(O()*90)+1,de=(e,t=le,n=B)=>({cells:VD(...e),tint:t,accent:n,seed:ue,tw:FD(e[0])[1],th:FD(e[0])[2]}),fe=de([`PLINTH`],le.clone().multiplyScalar(.88)),V=de([`TRIM`],new J(`#ffffff`)),H=(...e)=>r.poly(...e),pe=[0,1,0],me=(e,t,n,r,{vt:i=r.th,ao0:a=1,ao1:o=1,u0:s=0,v0:c=0}={})=>{let l=Math.max(1,Math.round(e.len/r.tw));H([[e.a[0],t,e.a[1]],[e.b[0],t,e.b[1]],[e.b[0],n,e.b[1]],[e.a[0],n,e.a[1]]],[[s,c],[s+l,c],[s+l,c+(n-t)/i],[s,c+(n-t)/i]],[a,a,o,o],r,[e.n[0],0,e.n[1]])},U=(e,t,n,r)=>H(e,e.map(r),e.map(()=>1),t,n),he=L===`hangar`||L===`tower`||L===`terminal`?1:Math.max(1,Math.floor(f/2.9+.3)),W=L===`hangar`||L===`terminal`||L===`tower`?f:Math.min(3.4,Math.max(2.7,f/he)),ge=e===s,_e=L===`tower`&&n===`sfg`?11.5:he*W,ve=I+(ge?n===`sxm`?17:5.1:_e);(d===3||g===-646.8&&_===-24.9)&&c.hangars.push({loop:P,floorY:I,Htop:ve,obb:M});let ye={resort:[`ARCADE`,`ARCADE`,`W3`,`ARCADE`],block:p===2?[`SHOP`,`SHOP`,`W4`,`W1`]:[`W1`,`W4`,`W2`,`W1`],villa:[`W3`,`W1`,`W2`,`W1`],cottage:[`W2`,`W1`,`W2`,`W3`],shop:[`SHOP`,`SHOP`,`W4`,`SHOP`],restaurant:[`W4`,n===`sfg`?`CRE3`:`W3`,`W4`,`W2`],creole:[`CRE1`,`CRE2`,`CRE1`,`CRE3`],guesthouse:[`CRE1`,`CRE3`,`CRE2`,`CRE1`],chapel:[`W1`,`W1`,`W3`,`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[L],be={resort:z===0?[`W3`,`W1`,`W3`,`W4`]:[`LOGGIA`,`LOGGIA`,`W3`,`W1`],block:[`W1`,`W4`,`W1`,`W2`],villa:[`W2`,`W1`,`W3`,`W4`],cottage:[`W2`,`W1`,`W2`,`W1`],shop:[`W1`,`W4`,`W2`,`W1`],restaurant:[`W4`,`W2`,`W4`,`W1`],creole:[`CRE1`,`CRE3`,`CRE1`,`CRE2`],guesthouse:[`CRE1`,`CRE3`,`CRE1`,`CRE3`],chapel:[`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[L],xe={resort:[`BLANK`,`W1`,`BLANK`,`STAIR`],block:[`BLANK`,`W1`],terminal:[`BLANK`],tower:[`BLANK`],shed:[`HANGAR`],hangar:[`HANGAR`]}[L],G=de(ye),K=de(be),Se=xe&&de(xe),Ce=de([`BLANK`]),we=L!==`hangar`&&L!==`shed`&&L!==`tower`&&he>1||ge&&n===`sxm`,q=L===`terminal`?I+6.4:I+W,Te=L===`terminal`||L===`hangar`||L===`shed`||L===`tower`?3.2:W,Ee=z===2||z===1&&I-re<.9;for(let e of ne){let t=e.long||!Se,n=t?G:Se,r=t?K:Se,i=Ee?se:I,a=Ee?{v0:(se-I)/Te}:{};Ee||me(e,se,I,fe,{vt:1.6,ao0:.74,ao1:.96}),e.len<2.2?me(e,I,ve,Ce):we?(me(e,i,q,n,{vt:Te,ao0:Ee?.68:.62,ao1:.97,...a}),me(e,q,ve,r,{vt:Te,ao0:.97,ao1:1})):me(e,i,ve,n,{vt:Te,ao0:Ee?.7:.66,ao1:1,...a})}let Y=n===`sxm`,X;X=L===`terminal`||L===`tower`||L===`block`?`flat`:L===`hangar`||L===`shed`?`gable`:m===1?`flat`:m===3?`gable`:m===2||m===4?`hip`:{resort:`flat`,villa:O()<.5?`hip`:`flat`,shop:Y?`flat`:`gable`,restaurant:Y?`flat`:`hip`,cottage:O()<.5?`hip`:`gable`,creole:`gable`,chapel:`gable`,guesthouse:`hip`}[L],!M&&X!==`flat`&&(X=x>62?`pyr`:`flat`);let De=!Y||L===`shed`||L===`restaurant`||L===`cottage`&&O()<.4,Oe=new J(`#`+e.coat[1]);ge&&Oe.set(Y?`#ffffff`:`#ba5754`);let ke=ge?`SEAM`:X===`flat`?`FLAT`:L===`hangar`?`SEAM`:De||L===`shed`?`TIN`:`TILE`,Ae=de([ke],Oe,Oe),je=FD(ke)[1],Me=new J(`#ffffff`),Ne=de([`BLANK`]),Pe=ve,Fe=z===2||!M?0:Math.max(0,Math.min(L===`creole`||L===`guesthouse`?.6:.45,h/2-.08));if(X===`flat`){let e=z>0?0:L===`terminal`?.5:L===`tower`?.3:.6,t=e?KD(P,.2):P,n=t.map(e=>new ot(e[0],e[1]));for(let[e,r,i]of lt.triangulateShape(n,[]))U([[t[e][0],ve,t[e][1]],[t[r][0],ve,t[r][1]],[t[i][0],ve,t[i][1]]],Ae,pe,e=>[e[0]/je,e[2]/je]);if(e){let n=de([`BLANK`],Me);for(let t of ne)me(t,ve,ve+e,Ne,{vt:3.2,ao0:.96,ao1:1});t.forEach((r,i)=>{let a=(i+1)%t.length,o=t[a],s=P[i],c=P[a],l=Math.hypot(o[0]-r[0],o[1]-r[1])||1e-6,u=[-(o[1]-r[1])/l,0,(o[0]-r[0])/l];H([[r[0],ve,r[1]],[o[0],ve,o[1]],[o[0],ve+e,o[1]],[r[0],ve+e,r[1]]],[[0,0],[l/3.2,0],[l/3.2,e/3.2],[0,e/3.2]],[.62,.62,.92,.92],Ne,u),H([[s[0],ve+e,s[1]],[c[0],ve+e,c[1]],[o[0],ve+e,o[1]],[r[0],ve+e,r[1]]],[[0,0],[1,0],[1,1],[0,1]],[1,1,1,1],n,pe)}),Pe+=e}}else if(X===`pyr`){let e=Math.min(3.4,.3*Math.sqrt(j)+.6),t=P.reduce((e,t)=>[e[0]+t[0]/P.length,e[1]+t[1]/P.length],[0,0]),n=e*1.35;for(let r of ne)H([[r.a[0],ve,r.a[1]],[r.b[0],ve,r.b[1]],[t[0],ve+e,t[1]]],[[0,0],[r.len/je,0],[r.len/2/je,n/je]],[1,1,1],Ae,[r.n[0],.8,r.n[1]]);Pe+=e}else{let e=L===`hangar`?9:L===`shed`?12:L===`creole`||L===`chapel`?36:L===`guesthouse`?30:24,t=b,n=y,r=Math.min(Math.tan(e*ID),(L===`hangar`||L===`shed`?2.6:3.4)/t),i=Math.min(Fe,.35),a=ve-Fe*r,o=ve+t*r,s=Math.hypot(t+Fe,o-a),c=(e,t,n)=>ee(e,t,n);if(X===`gable`){let e=(2*n+2*i)/je;for(let r of[-1,1])H([c(-n-i,a,r*(t+Fe)),c(n+i,a,r*(t+Fe)),c(n+i,o,0),c(-n-i,o,0)],[[0,0],[e,0],[e,s/je],[0,s/je]],[1,1,1,1],Ae,[-A*r,.8,k*r]);for(let e of[-1,1])H([c(e*n,ve,-t),c(e*n,ve,t),c(e*n,o,0)],[[0,0],[2*t/3.2,0],[t/3.2,(o-ve)/3.2]],[.95,.95,1],Ne,[k*e,0,A*e]);if(z===0&&i>0)for(let e of[-1,1])for(let r of[-1,1]){let s=c(e*(n+i),a,r*(t+Fe)),l=c(e*(n+i),o,0);H([s,l,[l[0],l[1]-.2,l[2]],[s[0],s[1]-.2,s[2]]],[[0,0],[1,0],[1,.12],[0,.12]],[1,1,.85,.85],V,[k*e,0,A*e])}}else{let e=Math.max(0,n-t),r=2*n+2*Fe,i=2*t+2*Fe,l=c(-e,o,0),u=c(e,o,0),d=[c(-n-Fe,a,-t-Fe),c(n+Fe,a,-t-Fe),c(n+Fe,a,t+Fe),c(-n-Fe,a,t+Fe)],f=(t+Fe)/je,p=(r-t-Fe)/je,m=s/je;H([d[0],d[1],u,l],[[0,0],[r/je,0],[p,m],[f,m]],[1,1,1,1],Ae,[A,.8,-k]),H([d[3],d[2],u,l],[[0,0],[r/je,0],[p,m],[f,m]],[1,1,1,1],Ae,[-A,.8,k]),H([d[1],d[2],u],[[0,0],[i/je,0],[i/2/je,m]],[1,1,1],Ae,[k,.8,A]),H([d[0],d[3],l],[[0,0],[i/je,0],[i/2/je,m]],[1,1,1],Ae,[-k,.8,-A])}if(z===0&&Fe>.2)for(let e of[-1,1]){let r=c(-n-i,a,e*(t+Fe)),o=c(n+i,a,e*(t+Fe));H([r,o,[o[0],o[1]-.16,o[2]],[r[0],r[1]-.16,r[2]]],[[0,0],[2*n/1.6,0],[2*n/1.6,.1],[0,.1]],[1,1,.8,.8],V,[-A*e,0,k*e])}Pe=o}let Ie=ne.filter(e=>e.long),Le=()=>{if(!M||z===2)return;let e=de([`STAIR`]),t=de([`BLANK`]),n=HD(BD(D.caps,O),O),r=de([`TILE`],n,n);for(let n of Ie){if(n.clear<1.8||n.len<14)continue;let i=n.len>70?3:n.len>36?2:1,a=1.2,o=3.4,s=ve+(X===`flat`?1.5:.3);for(let c=0;c<i;c++){let l=(c+.5)/i,u=n.a[0]+(n.b[0]-n.a[0])*l,d=n.a[1]+(n.b[1]-n.a[1])*l,f=(n.b[0]-n.a[0])/n.len,p=(n.b[1]-n.a[1])/n.len,m=(e,t)=>[u+f*e+n.n[0]*t,d+p*e+n.n[1]*t],[h,g,_,v]=[m(-1.7,0),m(o/2,0),m(o/2,a),m(-1.7,a)],y=(e,t,n,r,i)=>H([[e[0],I,e[1]],[t[0],I,t[1]],[t[0],s,t[1]],[e[0],s,e[1]]],[[0,0],[i/3.2,0],[i/3.2,(s-I)/W],[0,(s-I)/W]],[.7,.7,1,1],n,r);y(v,_,e,[n.n[0],0,n.n[1]],o),y(h,v,t,[-f,0,-p],a),y(_,g,t,[f,0,p],a);let b=(h[0]+_[0])/2,x=(h[1]+_[1])/2,S=[h,g,_,v].map(e=>[b+(e[0]-b)*1.14,x+(e[1]-x)*1.14]);S.forEach((e,t)=>{let n=S[(t+1)%4];H([[e[0],s,e[1]],[n[0],s,n[1]],[b,s+1.7,x]],[[0,0],[1.5,0],[.75,1.2]],[1,1,1],r,[(e[0]+n[0])/2-b,.8,(e[1]+n[1])/2-x])})}}Pe=Math.max(Pe,ve+3.4)},Re=()=>{if(z!==0||!M)return;let e=de([`RAIL`],Me),t=de([`FLAT`],Me),n=de([`BLANK`],Me);for(let r of Ie){if(r.clear<2.4||r.len<10)continue;let i=1.1,a=r.len-2,o=(r.b[0]-r.a[0])/r.len,s=(r.b[1]-r.a[1])/r.len;for(let c=1;c<he;c++){let l=I+c*W,u=[r.a[0]+o,r.a[1]+s],d=(e,t)=>[u[0]+o*e+r.n[0]*t,l,u[1]+s*e+r.n[1]*t];H([d(0,0),d(a,0),d(a,i),d(0,i)],[[0,0],[a/3.2,0],[a/3.2,i/3.2],[0,i/3.2]],[.8,.8,.9,.9],t,pe);let f=d(0,i),p=d(a,i);H([f,p,[p[0],l-.22,p[2]],[f[0],l-.22,f[2]]],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],n,[r.n[0],0,r.n[1]]),H([f,p,[p[0],l+1,p[2]],[f[0],l+1,f[2]]],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],e,[r.n[0],0,r.n[1]])}}},ze=e=>{if(!M||z===2)return;let t=Ie.filter(e=>e.clear>=2.6).sort((e,t)=>t.clear-e.clear)[0];if(!t)return;let n=Math.min(2.2,t.clear-.5),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=[t.a[0]+r*.5,t.a[1]+i*.5],o=t.len-1,s=de([`DECK`],Me),c=de([`RAIL`],Me),l=de([`GINGER`],Me),u=(e,n,o)=>[a[0]+r*e+t.n[0]*n,o,a[1]+i*e+t.n[1]*n],d=[t.n[0],0,t.n[1]],f=de([`TIN`],Oe,Oe);for(let r=0;r<e;r++){let i=I+r*W+.02,a=I+(r+1)*W-.4,p=a-.4;H([u(0,0,i),u(o,0,i),u(o,n,i),u(0,n,i)],[[0,0],[o/2.4,0],[o/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],s,pe),r===0&&H([u(0,n,i),u(o,n,i),u(o,n,se+.2),u(0,n,se+.2)],[[0,0],[o/3.2,0],[o/3.2,(i-se)/1.6],[0,(i-se)/1.6]],[.85,.85,.5,.5],fe,d),H([u(0,n,i),u(o,n,i),u(o,n,i+1),u(0,n,i+1)],[[0,0],[o/3.2,0],[o/3.2,1],[0,1]],[.9,.9,1,1],c,d),r===e-1&&(H([u(0,n,p-.45),u(o,n,p-.45),u(o,n,p),u(0,n,p)],[[0,0],[o/1.6,0],[o/1.6,1],[0,1]],[1,1,1,1],l,d),H([u(-.2,0,a),u(o+.2,0,a),u(o+.2,n+.25,p),u(-.2,n+.25,p)],[[0,0],[o/2.4,0],[o/2.4,(n+.25)/2.4],[0,(n+.25)/2.4]],[1,1,1,1],f,[t.n[0]*.5,1,t.n[1]*.5]))}let p=Math.max(2,Math.round(o/2.8)),m=I+.02,h=I+e*W-.8;for(let e=0;e<=p;e++){let r=o*e/p,i=.1;for(let[e,a]of[[u(r-i,n,0),u(r+i,n,0)],[u(r,n-i,0),u(r,n+i,0)]])H([[e[0],m,e[2]],[a[0],m,a[2]],[a[0],h,a[2]],[e[0],h,e[2]]],[[0,0],[.2,0],[.2,(h-m)/1.6],[0,(h-m)/1.6]],[.9,.9,1,1],V,[t.n[0],0,t.n[1]])}},Be=()=>{if(z!==0||!M)return;let e=de([`AWNING`],Me);for(let t of Ie){if(t.clear<2.2||t.len<4)continue;let n=(t.b[0]-t.a[0])/t.len,r=(t.b[1]-t.a[1])/t.len,i=I+2.7,a=1.4,o=[t.a[0]+n*.4,t.a[1]+r*.4],s=t.len-.8,c=(e,i,a)=>[o[0]+n*e+t.n[0]*i,a,o[1]+r*e+t.n[1]*i];H([c(0,0,i),c(s,0,i),c(s,a,i-.45),c(0,a,i-.45)],[[0,0],[s/1.2,0],[s/1.2,a/1.2],[0,a/1.2]],[1,1,.85,.85],e,[t.n[0]*.5,1,t.n[1]*.5]);break}},Ve=()=>{if(z===2||!M)return;let e=Ie.filter(e=>e.clear>=3.2).sort((e,t)=>o(e.a[0]+e.n[0]*9,e.a[1]+e.n[1]*9)-o(t.a[0]+t.n[0]*9,t.a[1]+t.n[1]*9))[0];if(!e)return;let t=e,n=Math.min(3.4,t.clear-.6),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=t.len-.6,s=[t.a[0]+r*.3,t.a[1]+i*.3],c=I+.03,l=(e,n,a)=>[s[0]+r*e+t.n[0]*n,a,s[1]+i*e+t.n[1]*n];H([l(0,0,c),l(a,0,c),l(a,n,c),l(0,n,c)],[[0,0],[a/2.4,0],[a/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],de([`DECK`],Me),pe),H([l(0,n,c),l(a,n,c),l(a,n,se+.1),l(0,n,se+.1)],[[0,0],[a/3.2,0],[a/3.2,(c-se)/1.6],[0,(c-se)/1.6]],[.85,.85,.5,.5],fe,[t.n[0],0,t.n[1]]),H([l(0,n,c),l(a,n,c),l(a,n,c+1),l(0,n,c+1)],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],de([`RAIL`],Me),[t.n[0],0,t.n[1]])};if(L===`resort`)Le(),Re();else if(L===`creole`)ze(1);else if(L===`guesthouse`)ze(he>1?2:1);else if(L===`villa`&&X!==`flat`&&n===`sfg`)ze(1);else if(L===`shop`||L===`block`&&p===2)Be();else if(L===`restaurant`)Ve(),Be();else if(L===`block`)Le();else if(ge)Pe=AD(r,VD,n,ne,I,ve);else if(L===`terminal`&&M&&e!==s){let e=Ie.filter(e=>e.clear>=4).sort((e,t)=>t.len-e.len)[0];if(e){let t=3.2,n=ve-.45,r=(e.b[0]-e.a[0])/e.len,i=(e.b[1]-e.a[1])/e.len,a=(t,n,a)=>[e.a[0]+r*t+e.n[0]*n,a,e.a[1]+i*t+e.n[1]*n];H([a(0,0,n),a(e.len,0,n),a(e.len,t,n),a(0,t,n)],[[0,0],[e.len/4,0],[e.len/4,t/4],[0,t/4]],[1,1,1,1],de([`FLAT`],new J(`#e9e8e4`)),pe),H([a(0,t,n),a(e.len,t,n),a(e.len,t,n-.35),a(0,t,n-.35)],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],de([`BLANK`],new J(`#f1f0ec`)),[e.n[0],0,e.n[1]])}}else L===`tower`&&(Pe=kD(r,VD,n,ee,ve,y,b));if(X===`flat`&&z<2&&M&&(L===`resort`||L===`block`||L===`villa`||L===`shed`)){let e=L===`resort`?Math.min(5,1+Math.floor(j/400)):+(O()<.6);for(let t=0;t<e;t++){let e=ee((O()*2-1)*(y-2.2),ve,(O()*2-1)*(b-2.2));(O()<.55?c.ac:c.tank).push([e[0],ve,e[2],O()*6.28,.85+O()*.5,O()])}}if(z===0||z===1&&j>120){let e=KD(P,-(L===`resort`||L===`terminal`?3:1.8));P.forEach((t,n)=>{let r=(n+1)%P.length,a=P[r],o=e[n],s=e[r],c=(o[0]+s[0]-t[0]-a[0])/2,l=(o[1]+s[1]-t[1]-a[1])/2,d=Math.hypot(c,l)||1,f=(e,t,n)=>(u.pos.push(e,i(e,t)+.14,t),u.col.push(.03,.03,.035,n),u.out.push(c/d,l/d),u.n++),p=f(t[0],t[1],.42),m=f(a[0],a[1],.42),h=f(s[0],s[1],0),g=f(o[0],o[1],0);u.idx.push(p,h,g,p,m,h)})}let He=P.map(e=>e[0]),Ue=P.map(e=>e[1]);for(let e=Math.floor(Math.min(...He)/16);e<=Math.floor(Math.max(...He)/16);e++)for(let t=Math.floor(Math.min(...Ue)/16);t<=Math.floor(Math.max(...Ue)/16);t++)l.set(e+`,`+t,Math.max(Pe,l.get(e+`,`+t)||0));return z}async function ZD(e,t,n,{eyes:r,inland:i,site:a,rest:o}){let s=qD(),c={ac:[],tank:[],hangars:[]},l=new Map,u={pos:[],col:[],out:[],idx:[],n:0},d=e.filter(e=>e[0]===2),f=a&&d.length?d.reduce((e,t)=>Math.hypot(t[5]-a.x,t[6]-a.z)<Math.hypot(e[5]-a.x,e[6]-a.z)?t:e):null,p=[0,0,0],m=[0,0,0],h=0;for(let[a,d]of e.entries()){let e=s.a.idx.length/3,g=XD(d,{key:t,B:s,groundAt:n,eyes:r,inland:i,boardRow:f,props:c,roofs:l,decal:u});p[g]++,m[g]+=s.a.idx.length/3-e,d.beside&&(h=s.a.idx.length),o?await o():a%80==79&&await new Promise(e=>setTimeout(e))}let g=s.a.idx.length,_=f?jD(s,VD,t,n,l):[];return{B:s,props:c,roofs:l,decal:u,lods:p,lodTris:m,mainIndices:g,besideIndices:h,fleet:_}}function QD(e){let t=[],n=new Float32Array(9);for(let r=0;r<=200;r++)e(r/200,n),t.push(n[3],n[4],n[5]),t.push(n[0]+(n[3]-n[0])*2.8,n[4],n[2]+(n[5]-n[2])*2.8);return t}function $D(e,t){return e[t].forEach((n,r)=>{n.coat=e.coats[t][r]}),[...e.beside[t].map(([e,t,n,r,i,a,o,s,c,l,...u])=>{let d=Math.cos(a),f=Math.sin(a),p=u.length?u:[[-o,-s],[o,-s],[o,s],[-o,s]].flatMap(([e,t])=>[r+e*d-t*f,i+e*f+t*d]);return Object.assign([e,t,0,n,0,r,i,a,o,s,u.length?70:100,0,0,0,0,...p],{coat:[c,l],beside:!0})}),...e[t]]}var eO={sxm:`sfg`,sfg:`sxm`};async function tO(e,t){let{bitmap:n}=await xn(async()=>{let{bitmap:e}=await import(`./engine-sound-C7vlEKGP.js`).then(e=>e.i);return{bitmap:e}},__vite__mapDeps([0,1]),import.meta.url),[r,i,a,o]=await Promise.all([fetch(MD,{signal:t}),...[`facade`,`facade-n`,`facade-m`].map(e=>n(e+`.webp`,ND(e),t,!0))]);if(!r.ok)throw Error(`town ${r.status}`);i.colorSpace=pe;for(let e of[i,a,o])e.anisotropy=4;let s=await r.json(),c=[`-1163.6,0.7`,`-1252.4,13`,`-1147.2,-75.5`,`-1168.9,-25`,`-1465.5,-5.3`,`-1338.8,-8.4`,`-1394.5,-87.7`],l=e=>$D(s,e).filter(e=>!c.includes(e[5]+`,`+e[6]));return{rows:l(e),other:l(eO[e]).filter(e=>!e.beside),albedo:i,nrm:a,mask:o}}var nO=wn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`),rO=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`;async function iO(e,t,n,r,i,a,s,c,l){let u=await ZD(n.rows,t,r,{eyes:s,inland:c,site:l});i.hangars={value:u.props.hangars},i.sunDir||={value:new Z(-.7,.14,-.7)};let d={dusk:a,facadeMap:{value:n.albedo},facadeNrm:{value:n.nrm},facadeMask:{value:n.mask},nStrength:{value:1.5}};for(let t of[n.albedo,n.nrm,n.mask])e(t);let f=e(new qe({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.95}));f.onBeforeCompile=e=>{Object.assign(e.uniforms,i,d),e.vertexShader=`attribute vec4 acc; attribute vec2 cel; varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT; varying vec3 vTop;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAcc = acc; vCel = cel; vUvT = uv; vTop = vec3(position.xz, normal.y);`),e.fragmentShader=`${rO}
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
        totalEmissiveRadiance += vec3(1., .62, .3) * pow(1. - max(dot(Nw, Vw), 0.), 3.) * max(dot(Nw, sunDir), 0.) * .22 * (1. - fMsk.r) * (1. - dusk);`).replace(`#include <fog_fragment>`,nO+`
gl_FragColor.a = 1. - .8 * glowing;`)};let p=e(new g({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));p.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute vec2 away; uniform vec3 keyDir; varying float vBounce;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBounce = max(dot(away, normalize(keyDir.xz + 1e-4)), 0.);`),e.fragmentShader=`varying float vBounce;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(vColor.rgb, vec3(.95, .6, .3), vBounce * .8); diffuseColor.a *= vColor.a * mix(1., .55, vBounce);`)};let h=({B:{a:t},props:n,decal:r})=>{let a=e(new et);a.setAttribute(`position`,new o(t.pos,3)),a.setAttribute(`normal`,new o(t.nor,3)),a.setAttribute(`uv`,new o(t.uv,2)),a.setAttribute(`color`,new o(t.col,3)),a.setAttribute(`acc`,new o(t.acc,4)),a.setAttribute(`cel`,new o(t.cel,2)),a.setIndex(new ft(t.idx,1)),a.computeBoundingSphere();let s=new V(a,f);s.name=`buildings`,s.renderOrder=-.9;let c=new O;if(c.name=`town`,c.add(s),r.n){let t=e(new et);t.setAttribute(`position`,new o(r.pos,3)),t.setAttribute(`color`,new o(r.col,4)),t.setAttribute(`away`,new o(r.out,2)),t.setIndex(new ft(r.idx,1));let n=new V(t,p);n.name=`contact`,n.renderOrder=1,c.add(n)}let l=(t,n,r)=>{if(!n.length)return;let a=e(new qe({color:r,roughness:.7,metalness:.1,envMapIntensity:.8}));a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.fragmentShader=rO+`
`+e.fragmentShader.replace(`#include <fog_fragment>`,nO)};let o=new _t(e(t),a,n.length),s=new Tt,l=new J;n.forEach(([e,t,n,r,i,a],c)=>{s.makeRotationY(r).scale({x:i,y:i,z:i}).setPosition(e,t,n),o.setMatrixAt(c,s),o.setColorAt(c,l.set(`#ffffff`).multiplyScalar(.8+a*.25))}),o.computeBoundingSphere(),c.add(o)};return l(new Pe(1.1,.9,.8).translate(0,.45,0),n.ac,`#c9ccd0`),l(new m(.62,.62,1.5,10).translate(0,.75,0),n.tank,`#e8e8e4`),c},_=h(u),v=_.children[0],y=v.geometry,{roofs:b,lods:x,mainIndices:S,besideIndices:C,fleet:w}=u,T=n.rows.filter(e=>e.beside).map(e=>new K(new Z(e[5],r(e[5],e[6]),e[6]),40)),E=new H,D=new Tt,k=e=>{let t=e.position,n=(t.x-l.x)**2+(t.z-l.z)**2+t.y**2<2400**2;e.updateMatrixWorld(),E.setFromProjectionMatrix(D.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let r=!_.userData.flying&&T.some(e=>E.intersectsSphere(e))?0:C;return y.setDrawRange(r,(n?y.index.count:S)-r),n};return v.userData.across=async(e,r,i)=>{let a=eO[t],o=e.island.airports[a],s=Rt(o.runway),c=Lt(o,s,r),l=await ZD(n.other,a,Object.assign((e,t)=>r(e,t),{x0:0,z0:0,sx:8,sz:8}),{eyes:QD(zt(a,s,c,3)),inland:e.far.inland,site:c,rest:i}),u=h(l),d=u.children[0];u.name=`town across`,d.name=`buildings across`,d.castShadow=!0;let{center:f,radius:p}=d.geometry.boundingSphere;return u.userData.update=e=>{u.visible=e.position.distanceTo(f)-p<3500},d.onBeforeRender=()=>{d.receiveShadow=v.receiveShadow},u},_.userData={roofs:b,lods:x,update:k,fleet:w,tris:(u.B.a.idx.length+u.decal.idx.length)/3},_}var aO=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return lt.area(t.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},oO=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return t},sO=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},cO=(...e)=>{let t=Math.sin(e.reduce((e,t,n)=>e+t*(12.9898+65.233*n),1.7))*43758.5453;return t-Math.floor(t)},lO={sonesta:aO(705,625,735,590,840,585,905,590,1e3,585,1045,640,1030,690,960,715,900,735,830,735,780,700,715,690),roof:aO(1510,960,1540,925,1610,925,1655,945,1735,912,1755,975,1660,1030,1580,1050,1530,1030,1512,1e3),plage:aO(1105,960,1150,935,1215,945,1240,1010,1235,1080,1210,1120,1160,1110,1125,1060,1105,1010),point:aO(385,1e3,410,960,460,945,520,965,535,1010,520,1055,470,1080,400,1080),edge:aO(0,1020,45,1015,90,1035,130,1075,135,1090,95,1085,50,1070,0,1070),sun:aO(0,945,45,925,100,935,140,985,135,1040,95,1030,45,1010,0,1012),swim:aO(655,690,690,664,716,680,712,700,680,712),tents:aO(515,900,638,808,692,868,568,968),bar:aO(582,985,655,940,672,972,602,1015)},uO=[...Object.values(lO),...Vt.hotels,...Vt.maho],dO=uO.map(e=>{let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return[Math.min(...t)-4,Math.max(...t)+4,Math.min(...n)-4,Math.max(...n)+4]}),fO=(e,t)=>e>-1575&&e<-1095&&t>-160&&t<100&&uO.some((n,r)=>e>dO[r][0]&&e<dO[r][1]&&t>dO[r][2]&&t<dO[r][3]&&[[0,0],[4,0],[-4,0],[0,4],[0,-4]].some(([r,i])=>sO(n,e+r,t+i))),pO=`#f7f5ee`,mO=`#f7f5ee plaster`,hO=`#efe6d2 plaster`,gO=`#d3c6b0 paving`,_O=`#aca293 rubble`,vO=`#7d8a72 roof`,yO=`#b58e68 wood`,bO=[`#16303b glass`,`#1c3a46 glass`,`#132933 glass`,`#21424d glass`],xO=[`#cfc9ba glass`,`#bdb39d glass`,`#c9d0cf glass`,`#a9a08f glass`],SO=[`#e9e4d8`,`#7a5c43 wood`,`#4d555a`,`#d9d4c6`],CO=[`#e8ecee cloth`,`#3f9fb5 cloth`,`#e08a4a cloth`,`#d9d2b8 cloth`,`#c8505a cloth`],wO=[`#ece8de cloth`,`#ece8de cloth`,`#e4dccb cloth`,`#dfe5e6 cloth`];function TO(e){let{quad:t,panel:n,cap:r,sides:i,slab:a,box:o,tri:s,round:c,mark:l,axis:u,pen:d,height:f,finish:p}=e,m=[];m.pools=[];let h=m.shade={at:[],dark:[]},g=(e,t)=>{let n=d.part;d.part=e,t(),d.part=n},_=m.fine=[],v=e=>{let t=d.nook;_.push(()=>{d.nook=t,e(),d.nook=null})},y=([e,t],n)=>[e,n,t],b=e=>Math.max(...e.map(e=>f(...e))),x=e=>Math.min(...e.map(e=>f(...e)));function S(e,r,a,s,c,f=r-1){let p=c.floor||3.3,h=c.depth||1.7,_=r+s*p;g(`cast`,()=>i(c.foot||_O,e,f,r+a*p));for(let i=0;i<e.length;i++){let{at:f,length:b}=u(e[i],e[(i+1)%e.length]),[x,S]=f(0,0),w=f(1,0)[0]-x,E=f(1,0)[1]-S;for(let e=0;e<b;e+=8)l(f(e,4),12,_+4);if(d.part=-w<-.05||E>.92?`far`:`plain`,a||C(f,b,r,c.foot===_O?`#8a7858 plaster`:`#d8d2c2 plaster`),b<7){g(`cast`,()=>n(c.wall,f(0,0),f(b,0),r+a*p,_));for(let e=a;b>2.6&&e<s;e++){let t=r+e*p;n(pO,f(b/2-.75,-.05),f(b/2+.75,-.05),t+.8,t+2.45),n(bO[e%4],f(b/2-.62,-.09),f(b/2+.62,-.09),t+.93,t+2.32),v(()=>{o(f,pO,b/2,-.1,1.7,.2,t+.72,t+.8),n(pO,f(b/2-.03,-.11),f(b/2+.03,-.11),t+.93,t+2.32)})}continue}let D=.55,O=Math.max(1,Math.round((b-2*D)/4.1)),k=(b-2*D)/O;g(`cast`,()=>{for(let[e,t]of[[0,D],[b-D,b]])n(c.wall,f(e,0),f(t,0),r+a*p,_)});for(let e=a;e<s;e++){let a=r+e*p,s=a+p-.26;n(c.slab,f(D,-.06),f(b-D,-.06),a+p-.28,a+p+.06),(e||c.rail!==`glass`)&&o(f,`#e4e6e4`,b/2,0,b-2*D,.08,a+.98,a+1.05);for(let r=0;r<O;r++){let l=D+r*k,u=k/2,_=cO(i,e,r),b=cO(e,r,i+7),x=a+.05,S=a+2.4;d.enter(f(l,0),w,E,s,k),t(gO,y(f(l,0),a+.02),y(f(l,h),a+.02),y(f(l+k,h),a+.02),y(f(l+k,0),a+.02)),t(c.wall,y(f(l,0),s),y(f(l,h),s),y(f(l+k,h),s),y(f(l+k,0),s)),g(`cast`,()=>n(c.wall,f(l,h),f(l+k,h),a,a+p));for(let e of[l+.07,l+k-.07])n(c.wall,f(e,.05),f(e,h),a,s);n(pO,f(l+.38,h-.04),f(l+k-.38,h-.04),x,S+.08);for(let[t,a,o]of[[0,l+.47,l+u-.035],[1,l+u+.035,l+k-.47]]){let s=cO(r,t,e+i*5),c=s<.34?0:s<.5?o-a:(o-a)*(.18+.3*cO(e,t,r)),l=t?o-c:a+c,u=b>.9&&t?`#0b1114`:bO[Math.floor(_*4)],d=xO[Math.floor(b*4)];c<o-a&&n(u,f(t?a:l,h-.07),f(t?l:o,h-.07),x+.07,S),c&&n(d,f(t?l:a,h-.07),f(t?o:l,h-.07),x+.07,S)}m.push([f(l+.48,h-.1),f(l+k-.48,h-.1),x+.05,S]),v(()=>{n(`#c9c4b8`,f(l+u-.02,h-.1),f(l+u+.02,h-.1),x+.9,x+1.25);let s=(e,r,i,s)=>{let c=Math.cos(i),u=Math.sin(i),d=(t,n)=>f(l+e+t*c-n*u,r+t*u+n*c);o(d,s,0,0,.56,.54,a+.36,a+.44);for(let e of[-.24,.24])n(s,d(e,-.24),d(e,.24),a+.03,a+.62);t(s,y(d(-.27,.24),a+.44),y(d(.27,.24),a+.44),y(d(.27,.38),a+.98),y(d(-.27,.38),a+.98))},d=SO[Math.floor(cO(i,3)*2.99)+(_>.93)];if(_<.62&&(s(k*.24,h*.5,.5+b,d),o(f,d,l+k*.24+.75,h*.55,.42,.42,a+.46,a+.5),n(d,f(l+k*.24+.73,h*.55),f(l+k*.24+.77,h*.55),a+.03,a+.46)),_<.4&&s(k*.24+1.5,h*.5,-.6-b,d),_>.72&&_<.82&&(o(f,d,l+k*.55,h*.5,1.75,.62,a+.3,a+.38),t(wO[r%4],y(f(l+k*.55-.85,h*.5-.3),a+.42),y(f(l+k*.55-.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5-.3),a+.42))),c.rail===`glass`&&b>.1&&b<.19){let i=l+k*(.2+.5*_);for(let t of[-.07,.07])n(CO[(r+e)%5],f(i,t),f(i+.72,t),a+(t<0?.42:.6),a+1.08);t(CO[(r+e)%5],y(f(i,-.07),a+1.08),y(f(i,.07),a+1.08),y(f(i+.72,.07),a+1.08),y(f(i+.72,-.07),a+1.08))}}),(e||c.rail!==`glass`)&&n(c.rail===`solid`?c.tint:c.tint+` rail`,f(l,0),f(l+k,0),a+.06,a+(c.rail===`solid`?.98:.96)),d.nook=null,c.plants&&_>.25&&v(()=>{for(let t=0;t<2;t++)T(f(l+k*(t+.5)/2,-.12),a+.85,.3,.45+.4*cO(i,e,r,t),9)})}for(let e=0;e<=O;e++){let t=D+e*k;c.fin&&e%4==0?o(f,c.fin,t,h/2-.15,.32,h+.3,a-.2,a+p):n(c.wall,f(t-.07,.05),f(t+.07,.05),a,s)}}}return d.part=`plain`,w(e,_,c),_}function C(e,t,r,i){let a=Math.floor(t/4.6),o=t/Math.max(1,a);for(let c=0;c<a;c++){let a=(c+.5)*o,l=Math.max(f(...e(a-1.5,-.5)),f(...e(a+1.5,-.5)));for(let t=r-3.3;t>l-.5;t-=3.3){n(i,e(a-1.7,-.05),e(a+1.7,-.05),t,t+2.75),n(`#1d2c33 glass`,e(a-1.45,-.09),e(a+1.45,-.09),t,t+2.1);for(let n=0;n<6;n++){let r=Math.PI*n/6,i=Math.PI*(n+1)/6;s(`#1d2c33 glass`,y(e(a,-.09),t+2.1),y(e(a+1.45*Math.cos(r),-.09),t+2.1+.5*Math.sin(r)),y(e(a+1.45*Math.cos(i),-.09),t+2.1+.5*Math.sin(i)))}}cO(a,t)>.25&&v(()=>T(e(a,-1),l-.2,.7+.6*cO(a,r),1+.7*cO(t,a),34))}}function w(e,i,{parapet:a=mO,roof:o=vO}){g(`cast`,()=>r(o,e,i+.05));for(let r=0;r<e.length;r++){let{at:o,length:s}=u(e[r],e[(r+1)%e.length]);n(a,o(0,0),o(s,0),i,i+.85),n(a,o(.3,.35),o(s-.3,.35),i,i+.85),t(a,y(o(0,0),i+.85),y(o(.3,.35),i+.85),y(o(s-.3,.35),i+.85),y(o(s,0),i+.85))}}function T([e,n],r,i,a,o){let s=cO(e,n)>.8?[`#b03a78 leaf`,`#c9508c leaf`]:null;for(let c=0;c<o;c++){let l=(c+.5)/o,u=c*2.39996+e,d=i*Math.sqrt(1-(l*1.7-.7)**2*.96)*(.75+.4*cO(e,c,n)),f=Math.min(.33,i*.5)*(.8+.5*cO(c,n)),p=[e+Math.cos(u)*d,r+a*l,n+Math.sin(u)*d],m=u+1.2*(cO(n,c)-.5),h=Math.cos(m),g=Math.sin(m),_=.15+.9*cO(c,e),v=[p[0]+h*f,p[1]+_*f,p[2]+g*f],y=[p[0]-g*f*.42,p[1]+f*.22,p[2]+h*f*.42],b=[p[0]+g*f*.42,p[1]+f*.18,p[2]-h*f*.42],x=[p[0]-h*f*.6,p[1]-.25*f,p[2]-g*f*.6],S=s&&l>.45&&c%3?s[c%2]:l<.3?`#2f4a22 leaf`:[`#3d5f2b leaf`,`#4c7434 leaf`,`#5b8440 leaf`][c%3];t(S,x,b,v,y)}}let E=(e,t,n)=>{let r=e.map(e=>e[0]),i=e.map(e=>e[1]),a=u([0,0],[1,0]).at;for(let s=0,c=0;s<n*9&&c<n;s++){let l=Math.min(...r)+cO(s,n)*(Math.max(...r)-Math.min(...r)),u=Math.min(...i)+cO(n,s,3)*(Math.max(...i)-Math.min(...i));[[-2,-2],[2,-2],[2,2],[-2,2]].some(([t,n])=>!sO(e,l+t,u+n))||(c++,o((e,t)=>a(l+e,u+t),c%5?`#c4c8c8`:pO,0,0,c%5?1.5:3.6,c%5?1.1:3,t,t+(c%5?1:2.6),c%5?`#8f9696`:vO))}};function D(e,n){let[r,i,,a]=e,o=u(r,i),s=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.sign((a[0]-r[0])*-(i[1]-r[1])+(a[1]-r[1])*(i[0]-r[0]));for(let e=0;e+1.7<s;e+=2.2)for(let r=0;r+5.8<o.length;r+=6){let i=(e,t,r)=>y(o.at(e,c*t),n+r);t(`#16233a glass`,i(r,e,.3),i(r+5.7,e,.3),i(r+5.7,e+1.7,.75),i(r,e+1.7,.75)),t(`#5d7190`,i(r,e+.82,.54),i(r+5.7,e+.82,.54),i(r+5.7,e+.88,.56),i(r,e+.88,.56))}}let O=e=>{for(let t=0;t<2;t++)e=e.flatMap((t,n)=>{let r=e[(n+1)%e.length];return[[t[0]*.75+r[0]*.25,t[1]*.75+r[1]*.25],[t[0]*.25+r[0]*.75,t[1]*.25+r[1]*.75]]});return e},k=e=>lt.area(e.map(([e,t])=>({x:e,y:t})));function A(e,i){e=O(k(e)>0?e:[...e].reverse());let a=KD(e,-.5),o=KD(e,-1.3),s=e.length,c=i+.15,l=i+.04,d=KD(e,1.5);k(d)>.3*k(e)||(d=KD(e,.4));for(let r=0;r<s;r++){let u=(r+1)%s;t(`#e9e2d3 coping`,y(e[r],c),y(e[u],c),y(a[u],c),y(a[r],c)),n(`#d9d0bf`,a[r],a[u],i-.1,c),n(`#2f86a8 mosaic`,e[r],e[u],l-.05,c);let f=y(a[r],i+.02),p=y(a[u],i+.02),[m,g]=[o[r],o[u]].map(e=>y(e,i+.02));for(let[e,t]of[[f,.6],[m,0],[g,0],[f,.6],[g,0],[p,.6]])h.at.push(...e),h.dark.push(t);t(`#7ccfd2 water`,y(e[r],l),y(e[u],l),y(d[u],l),y(d[r],l),1,1,.55,.55)}r(`#7ccfd2 water`,d,l,.55),v(()=>{for(let n of[Math.floor(s*.2),Math.floor(s*.7)]){let{at:r}=u(e[n],e[(n+1)%s]);for(let e of[-.25,.25])for(let[n,i,a,o]of[[-.45,0,-.45,.75],[-.45,.75,-.2,.95],[-.2,.95,.12,.75],[.12,.75,.12,-.3]])for(let s of[-.022,.022])t(`#c3cace`,y(r(e-.022,n+s),c+i),y(r(e+.022,n+s),c+i),y(r(e+.022,a+s),c+o),y(r(e-.022,a+s),c+o))}}),m.pools.push([e,i])}function j(e,t,n,r,i){let a=(i,a)=>{let o=i*Math.PI/4;return y(e(Math.cos(o)*t*a,Math.sin(o)*n*a),r+.02)},o=(e,t)=>{h.at.push(...e),h.dark.push(t)};for(let e=0;e<8;e++){let t=a(e,.55),n=a(e+1,.55),r=a(e,1),s=a(e+1,1);for(let[e,c]of[[a(0,0),i],[t,i*.8],[n,i*.8],[t,i*.8],[r,0],[s,0],[t,i*.8],[s,0],[n,i*.8]])o(e,c)}}function M(e,n,r,i,o){let l=.86+.16*o,u=1.5,d=n+2.82,f=n+2.2,p=(t,n,r)=>y(e(n*Math.cos(t),n*Math.sin(t)),r);if(v(()=>{a(`#d9d2c4`,c(e,0,0,.021,5),n,d+.12),a(`#8f8a80`,c(e,0,0,.34,8),n,n+.09)}),o>.9)for(let e=0;e<6;e++){let t=e*Math.PI/3,a=t+Math.PI/3;s(e%2?r:i,p(t,.17,n+1.15),p(a,.17,n+1.15),p(t,.03,d)),s(e%2?r:i,p(a,.17,n+1.15),p(a,.03,d),p(t,.03,d))}else{for(let e=0;e<8;e++){let a=e*Math.PI/4,o=a+Math.PI/8,c=a+Math.PI/4,m=e%2?r:i,h=p(a,.001,d),_=d-.36,y=p(a,u*.55,_),b=p(o,u*.5,_-.06),x=p(c,u*.55,_),S=p(a,u,f),C=p(o,u*.915,f+.055),w=p(c,u,f),T=l,E=l*.9;g(`cast`,()=>{s(m,h,y,b,T,T,E),s(m,h,b,x,T,E,T),t(m,y,S,C,b,T,T,E,E),t(m,b,C,w,x,E,E,T,T)}),v(()=>{let e=(e,t,n,r)=>p(e,t*1.004,n-r);t(m,S,e(a,u,f,.17),e(o,u*.915,f+.055,.2),C,T,.9,.9,E),t(m,C,e(o,u*.915,f+.055,.2),e(c,u,f,.17),w,E,.9,.9,T);let r=.012;t(`#cfc8ba`,p(a-r,.05,n+1.75),p(a+r,.05,n+1.75),p(a+r/2,u*.55,_-.03),p(a-r/2,u*.55,_-.03)),t(`#cfc8ba`,p(a-.02,.2,d-.15),p(a+.02,.2,d-.15),p(a+.008,u,f-.005),p(a-.008,u,f-.005))})}s(r,p(0,.22,d+.02),p(2.09,.22,d+.02),p(1,.001,d+.16)),s(r,p(2.09,.22,d+.02),p(4.19,.22,d+.02),p(1,.001,d+.16)),s(r,p(4.19,.22,d+.02),p(6.28,.22,d+.02),p(1,.001,d+.16))}}function ee(e,r,i){let a=[.12,.5,.72,.95][Math.floor(i*4)],s=wO[Math.floor(i*37)%4],c=`#8b6a4b wood`,l=Math.cos(a),u=Math.sin(a),d=(e,t)=>[.32+e*l-t*u,r+.34+e*u+t*l];v(()=>{for(let t of[-.32,.32]){o(e,c,t,-.12,.05,1.95,r+.24,r+.31);for(let n of[-.98,.74])o(e,c,t,n,.055,.055,r,r+.24)}if(o(e,c,0,-1.08,.64,.05,r+.24,r+.31),o(e,c,0,.84,.64,.05,r+.24,r+.31),i>.55){let a=CO[Math.floor(i*91)%5];t(a,y(e(-.33,-1.05),r+.435),y(e(.33,-1.05),r+.435),y(e(.33,.1),r+.435),y(e(-.33,.1),r+.435));for(let t of[-.335,.335])n(a,e(t,-1.05),e(t,.1),r+.3,r+.435)}}),o(e,s,0,-.76,.6,.63,r+.31,r+.42),o(e,s,0,-.1,.6,.65,r+.31,r+.42);let f=(t,n,r)=>{let[i,a]=d(n,r);return y(e(t,i),a)};for(let[e,n,r,i]of[[-.05,.68,.1,.3],[.46,.66,.17,.24]]){t(s,f(-i,e,r),f(i,e,r),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,n,-.01),f(-i,n,-.01),.6,.6,.6,.6),t(s,f(-i,n,-.01),f(i,n,-.01),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,e,r),f(-i,e,r));for(let a of[-i,i])t(s,f(a,e,-.01),f(a,n,-.01),f(a,n,r),f(a,e,r),.9,.9,.9,.9)}}function N(e,t,n,r,i=`#efebe0 cloth`,o=4.2,s=t===void 0?null:gO){let l=e.map(e=>e[0]),u=e.map(e=>e[1]);for(let s=Math.min(...l)+1.5,d=0;s<Math.max(...l);s+=o,d++)for(let l=Math.min(...u)+1.5,p=0;l<Math.max(...u);l+=o,p++){let o=s+cO(d,p)*.9,u=l+cO(p,d,5)*.9,m=(t,r)=>sO(e,t,r)&&!n.some(e=>sO(e,t,r)),h=cO(d,p,11);if(![[-1.75,-1.75],[1.75,-1.75],[1.75,1.75],[-1.75,1.75]].every(([e,t])=>m(o+e,u+t)))continue;let g=t??f(o,u)+.03,_=(e,t,n)=>{let i=Math.cos(e),a=Math.sin(e),s=o+t*Math.cos(r)-n*Math.sin(r),c=u+t*Math.sin(r)+n*Math.cos(r);return(e,t)=>[s+e*i-t*a,c+e*a+t*i]};h>.08&&j(_(0,0,.1),2.4,2.4,g,.38),h>.08&&M(_(r+h*6,0,.1),g,i,i.startsWith(`#efebe0`)?`#e6e0d1 cloth`:`#efebe0 cloth`,cO(p,d,3));for(let e of[-.92,.92]){let t=cO(d,p,e),n=_(r+(t-.5)*.34,e,(cO(p,e,d)-.5)*.35);t>.93||(j(n,.85,1.45,g,.6),ee(n,g,cO(e,d,p)))}h>.35&&v(()=>{let e=_(r,0,-.45);a(`#d8cfbd wood`,c(e,0,0,.23,7),g+.4,g+.44),a(`#8b6a4b wood`,c(e,0,0,.04,4),g,g+.4),h>.6&&a(h>.8?`#e2742f`:`#bfe0dc`,c(e,.07,.05,.035,5),g+.44,g+.58)})}}function P(e,t,r=3.4){let i=e.map(e=>e[0]),a=e.map(e=>e[1]);v(()=>{for(let s=Math.min(...i)+1.6,c=0;s<Math.max(...i);s+=r,c++)for(let i=Math.min(...a)+1.6,l=0;i<Math.max(...a);i+=r,l++){if(![[-1.2,0],[1.2,0],[0,1.2],[0,-1.2]].every(([t,n])=>sO(e,s+t,i+n)))continue;let r=cO(c,l)*3,a=(e,t)=>[s+e*Math.cos(r)-t*Math.sin(r),i+e*Math.sin(r)+t*Math.cos(r)];o(a,`#8b6a4b wood`,0,0,.85,.85,t+.7,t+.75),o(a,`#4d4a45`,0,0,.08,.08,t,t+.7);for(let e=0;e<4;e++){let r=e*Math.PI/2+.3*(cO(e,c,l)-.5),i=(e,t)=>a(Math.cos(r)*(.78+t)-Math.sin(r)*e,Math.sin(r)*(.78+t)+Math.cos(r)*e);o(i,`#e6ddca`,0,0,.44,.44,t+.42,t+.47),n(`#e6ddca`,i(-.22,.22),i(.22,.22),t,t+.92);for(let e of[-.2,.2])n(`#e6ddca`,i(e,-.2),i(e,-.16),t,t+.42)}}})}function te(e,n,r,i){let{at:a,length:s}=u(e,n),c=Math.max(1,Math.round(s/2.2)),l=e=>r+(i-r)*e/s;for(let e=0;e<c;e++){let n=e*s/c,r=(e+1)*s/c,i=(e,i,o=.07)=>t(pO,y(a(n,0),l(n)+e),y(a(n,0),l(n)+e+o),y(a(r,0),l(r)+i+o),y(a(r,0),l(r)+i));o(a,pO,n,0,.12,.12,l(n),l(n)+1.1),i(1,1,.09),i(.12,.95),i(.95,.12)}}let ne=(e,t,n=gO)=>g(`cast`,()=>a(_O,e,x(e)-1.5,t,n)),[re,ie,ae,F,oe,I]=Vt.hotels,se=(e,t)=>n=>n.reduce((n,r)=>Math.hypot(r[0]-e,r[1]-t)<Math.hypot(n[0]-e,n[1]-t)?r:n),L=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(se(e[n],e[n+1])(re));return lt.area(t.map(([e,t])=>({x:e,y:t})))>0==lt.area(re.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},ce=L(-1335.1,-97.6,-1334.8,-100.4,-1287.7,-114.3,-1291.3,-130.6,-1268.4,-136.4,-1247.8,-56.3,-1275.4,-51.9,-1285.5,-92.2,-1339,-79.6),R=L(-1375.7,-82.7,-1335.1,-97.6,-1339,-79.6,-1340.9,-86,-1377,-74.4,-1410.5,-47,-1416.7,-54.6),z=S(ce,b(ce)+.35,0,10,{wall:mO,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#a9d2d4`,foot:hO},x(ce)-1);E(ce,z+.05,22);for(let[e,t,n,r]of[[1125,455,34,40],[935,545,36,34],[995,525,34,34],[1150,550,32,34]])o((n,r)=>[-1560+e/4+n,-220+t/4+r],mO,0,0,n/4,r/4,z,z+3.2,vO);let le=b(R)+.3;g(`cast`,()=>a(hO,R,x(R)-1,le+6.8,gO));for(let e=0;e<R.length;e++){let{at:t,length:r}=u(R[e],R[(e+1)%R.length]),i=Math.max(1,Math.round(r/4.4)),a=r/i,o=le;if(C(t,r,o,`#d99a5b plaster`),n(pO,t(0,-.12),t(r,-.12),o+6.5,o+6.95),n(pO,t(0,-.12),t(r,-.12),o+3.2,o+3.5),r>3)for(let r=0;r<i;r++)for(let i of[0,3.4]){let c=(r+.5)*a,l=Math.min(1.6,a/2-.4),u=o+i+1.55,d=(e,r,i,a)=>{n(e,t(c-r,i),t(c+r,i),a,u);for(let n=0;n<8;n++){let a=Math.PI*n/8,o=Math.PI*(n+1)/8;s(e,y(t(c,i),u),y(t(c+r*Math.cos(a),i),u+r*.85*Math.sin(a)),y(t(c+r*Math.cos(o),i),u+r*.85*Math.sin(o)))}};d(`#e08a45 plaster`,l,-.06,o+i+.05),d(bO[(r+e)%4],l-.28,-.1,o+i+.05),i&&(n(`#b9d3bd`,t(c-l,-.2),t(c+l,-.2),o+i+.1,o+i+.95),n(pO,t(c-l,-.22),t(c+l,-.22),o+i+.95,o+i+1.05)),m.push([t(c-l+.4,-.13),t(c+l-.4,-.13),o+i+.1,u])}n(`#b9d3bd`,t(0,.15),t(r,.15),o+6.8,o+7.75),n(pO,t(0,.13),t(r,.13),o+7.75,o+7.88)}E(ie,S(ie,b(ie)+.35,0,5,{wall:mO,slab:`#fbfaf6 plaster`,rail:`solid`,tint:`#fbfaf5 plaster`,plants:!0,roof:`#8d948f roof`,foot:mO,depth:1.9},x(ie)-1)+.05,26);let B=b(ae)+.3,ue=B+5;g(`cast`,()=>a(hO,ae,x(ae)-1,ue,`#66793f leaf`));for(let e=0;e<ae.length;e++){let{at:r,length:i}=u(ae[e],ae[(e+1)%ae.length]);for(let a=.6;a+3.4<i;a+=4)n(bO[Math.floor(a)%4],r(a,-.06),r(a+3.2,-.06),B+.2,B+3.2),n([`#c9502f cloth`,`#2f8a86 cloth`,`#e2a32c cloth`][Math.floor(cO(e,a)*3)],r(a-.1,-.9),r(a+3.3,-.9),B+3.2,B+3.75),t(pO,y(r(a-.1,0),B+3.9),y(r(a-.1,-.9),B+3.75),y(r(a+3.3,-.9),B+3.75),y(r(a+3.3,0),B+3.9));n(pO,r(0,0),r(i,0),ue,ue+.5),i>3&&te(r(0,.1),r(i,.1),ue+.3,ue+.3)}E(oe,S(oe,b(oe)+.35,0,6,{wall:mO,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#7fc0dd`,fin:`#d8552e plaster`,roof:`#6b7177 roof`,foot:mO},x(oe)-1)+.05,12);let de=Vt.pools[2],fe=lO.roof;a(pO,fe,ue,ue+.28,gO),A(de,ue+.28),N(fe,ue+.28,[KD(de,k(de)>0?-.6:.6)],.4,void 0,3.8),a(`#8a6a4c`,aO(1455,828,1478,818,1520,842,1566,902,1535,942,1498,902,1468,868),ue,ue+.5,yO);{let[e,t]=oO(1686,985)[0],r=c((n,r)=>[e+n,t+r],0,0,4.2,12);for(let n=0;n<12;n++)s(n%2?`#a8392f seam`:`#b9483c seam`,y(r[n],ue+3),y(r[(n+1)%12],ue+3),y([e,t],ue+4.6));for(let e=0;e<12;e+=2)n(pO,r[e],[r[e][0]+.15,r[e][1]+.15],ue,ue+3)}let V=b(F)+.3;g(`cast`,()=>a(`#d9ccb4 plaster`,F,x(F)-1,V+7,`#e3e1da roof`));for(let e=0;e<F.length;e++){let{at:r,length:i}=u(F[e],F[(e+1)%F.length]);for(let e=0;e<i;e+=10)l(r(e,3),14,V+9);n(pO,r(0,-.1),r(i,-.1),V+6.5,V+7.4);for(let e=1;e+4<i;e+=5)n(bO[Math.floor(e/5)%4],r(e,-.05),r(e+3.6,-.05),V+.2,V+3),n(`#a8332b cloth`,r(e-.2,-1.2),r(e+3.8,-1.2),V+3,V+3.7),t(`#c14a3d cloth`,y(r(e-.2,0),V+4.1),y(r(e-.2,-1.2),V+3.7),y(r(e+3.8,-1.2),V+3.7),y(r(e+3.8,0),V+4.1))}let H=u(F[0],F[1]);o(H.at,`#7c2c2c`,H.length/2,-3,24,7,V+4.8,V+5.6,`#f6bf44`);for(let e of[-10,-6,6,10])o(H.at,pO,H.length/2+e,-5.6,.65,.65,V-1,V+4.8);let pe=b(I)+.35,me={wall:hO,slab:`#f4efe3 plaster`,rail:`glass`,tint:`#9cc9cb`,foot:_O,floor:3.4},U=S(I,pe,0,4,me,x(I)-1),he=aO(430,754,560,667,613,745,601,753,617,776,670,742,680,735,711,781,646,824,664,849,528,939),W=S(he,pe,4,6,me,U);E(he,W+.05,9),D(aO(496,800,602,736,624,772,518,836),W+.05),D(aO(196,975,262,934,290,975,222,1018),U+.05),D(aO(302,905,384,856,400,880,318,930),U+.05);let ge=Vt.pools[0],_e=aO(722,630,745,605,790,600,798,622,770,645,735,652),ve=aO(952,604,985,600,1e3,622,994,650,965,657,950,640),ye=lO.swim,be=lO.sonesta,xe=Math.max(b(be),b(ge))+.15;ne(be,xe);for(let e of[ge,_e,ve])A(e,xe);N(be,xe,[ge,_e,ve].map(e=>KD(e,k(e)>0?-.6:.6)),.9),o(((e,t)=>(e,t)=>[-1356.25+e,-81.25+t])(815,555),`#d9d2c2`,0,0,4,4,xe,xe+5.5,`#2b8fb0`);for(let[e,n,r,i,o,s]of[[`#e2572f`,805,560,765,612,1.6],[`#f0b323`,825,565,782,618,-1.4],[`#2aa39b`,830,545,850,592,1.9]]){let[l,f]=oO(n,r,i,o),p=u(l,f),m=.62,h=e=>{let t=e/22;return y(p.at(t*p.length,s*Math.sin(t*Math.PI*2)*(1-t*.5)),xe+1.15+4.9*(1-t)**1.4)},_=Array.from({length:23},(e,t)=>{let n=h(t),r=h(t+.01),i=r[0]-n[0],a=r[2]-n[2],o=Math.hypot(i,a),s=-a/o,c=i/o;return Array.from({length:11},(e,t)=>{let r=t/10*Math.PI*2,i=[s*Math.sin(r),-Math.cos(r),c*Math.sin(r)];return{n:i,at:e=>[n[0]+i[0]*e,n[1]+i[1]*e,n[2]+i[2]*e]}})});g(`cast`,()=>{for(let n=0;n<22;n++)for(let r=0;r<10;r++){if(n>17&&r>2&&r<7)continue;let[i,a,o,s]=[_[n][r],_[n][r+1],_[n+1][r+1],_[n+1][r]];if(t(e,i.at(m),a.at(m),o.at(m),s.at(m)),d.bend(i.n,a.n,o.n,s.n),n%4==0&&n)for(let[e,n]of[[m,0],[.71,1]]){let r=t=>[t[0]+(s.at(e)[0]-i.at(e)[0])*.12,t[1]+(s.at(e)[1]-i.at(e)[1])*.12,t[2]+(s.at(e)[2]-i.at(e)[2])*.12];n?t(`#e9e6dc`,i.at(e),a.at(e),r(a.at(e)),r(i.at(e))):t(`#e9e6dc`,i.at(m),a.at(m),a.at(.71),i.at(.71))}}});for(let e of[4,9,14]){let[t,n,r]=h(e);a(`#cfd3d2`,c((e,n)=>[t+e,r+n],0,0,.09,6),xe,n-m)}}A(ye,b(ye)+.3);let G=Vt.pools[1],K=lO.plage,Se=b(K)+.15;ne(K,Se),A(G,Se),N(K,Se,[KD(G,k(G)>0?-.6:.6)],1.2,`#3f74a8 cloth`,3.6);let Ce=aO(418,1005,440,985,468,982,485,998,480,1022,455,1040,428,1040,418,1025),we=lO.point,q=b(we)+.15;ne(we,q),A(Ce,q),N(we,q,[KD(Ce,k(Ce)>0?-.6:.6)],.3,void 0,3.8);let{edge:Te,sun:Ee}=lO,J=Math.max(b(Te),b(Ee))+.15;ne(Ee,J,`#dccfb2 paving`),ne(Te,J),A(Te,J),N(Ee,J,[],.2,void 0,3.6,`#dccfb2 paving`);for(let e of[lO.tents,lO.bar,aO(385,1085,470,1055,530,1045,525,1068,400,1102)]){let t=b(e)+.3;g(`cast`,()=>a(pO,e,t+4,t+4.5,`#e9e7e0 roof`)),r(yO,e,t+3.98);for(let n of e)l(n,10,t+6);for(let n=0;n<e.length;n++){let{at:r,length:i}=u(e[n],e[(n+1)%e.length]);for(let e=.4;e<i;e+=5)o(r,pO,e,.5,.3,.3,t-2,t+4);i>9&&te(r(.3,.2),r(i-.3,.2),t,t)}ne(e,t,yO),P(e,t)}for(let e of Vt.maho){let t=b(e)+.3,r=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length],[0,0]);g(`cast`,()=>i(hO,e,x(e)-1,t+4.2));for(let i=0;i<e.length;i++){let a=e[i],c=e[(i+1)%e.length],{at:l,length:d}=u(a,c),f=e=>y([r[0]+(e[0]-r[0])*1.08,r[1]+(e[1]-r[1])*1.08],t+4.1);s(i%2?`#6f9a7e seam`:`#74a083 seam`,f(a),f(c),y(r,t+8.6));for(let e=.8;e+2.4<d;e+=3.2){n(pO,l(e-.1,-.05),l(e+2.2,-.05),t+.1,t+3),n(bO[i%4],l(e,-.09),l(e+2.1,-.09),t+.2,t+2.9);for(let r of[.7,1.4])n(pO,l(e+r-.03,-.11),l(e+r+.03,-.11),t+.2,t+2.9);o(l,pO,e+1.05,-.12,2.5,.24,t+.02,t+.1)}}l(r,14,t+10)}let Y=oO(135,1098,200,1128,236,1160,300,1146,385,1108,500,1096,548,1098,600,1056,640,998,700,982,800,982,880,964,945,958),X=Y.map(e=>Math.max(f(...e)+.8,3));for(let e=1;e<Y.length;e++){let n=Y[e-1],r=Y[e],{at:i,length:a}=u(n,r),o=Math.ceil(a/3),s=t=>X[e-1]+(X[e]-X[e-1])*t/a;for(let e=0;e<o;e++){let n=e*a/o,r=(e+1)*a/o;t(_O,y(i(n,0),-.5),y(i(n,0),s(n)),y(i(r,0),s(r)),y(i(r,0),-.5))}for(let n of[-.3,.3])t(`#e0d6c2`,y(i(0,n),X[e-1]+.12),y(i(0,n-.25*n),X[e-1]),y(i(a,n-.25*n),X[e]),y(i(a,n),X[e]+.12));t(`#e0d6c2 coping`,y(i(0,-.3),X[e-1]+.12),y(i(0,.3),X[e-1]+.12),y(i(a,.3),X[e]+.12),y(i(a,-.3),X[e]+.12)),te(n,r,X[e-1]+.1,X[e]+.1)}function De(e,n,r,i){for(let a=1;a<e.length;a++){let{at:o,length:s}=u(e[a-1],e[a]),c=Math.ceil(s/2.5),l=e=>Math.max(f(...o(e,-n/2)),f(...o(e,0)),f(...o(e,n/2)))+.12;for(let e=0;e<c;e++){let u=e*s/c-(e?0:n*.2),d=(e+1)*s/c+(e===c-1?n*.2:0),f=r[Math.floor(cO(a,e,n)*r.length)];t(f,y(o(u,-n/2),l(u)),y(o(u,n/2),l(u)),y(o(d,n/2),l(d)),y(o(d,-n/2),l(d)));for(let e of[-1,1])t(i,y(o(u,e*n/2),l(u)-.3),y(o(u,e*n/2),l(u)+.1),y(o(d,e*n/2),l(d)+.1),y(o(d,e*n/2),l(d)-.3))}}}let Oe=[`#a67c68 brick`],ke=[`#b5ad9f paving`];return De(oO(842,752,905,746,945,736,980,726,1020,716,1080,706,1155,693,1185,690),4.4,Oe,`#d9cdb9`),De([...Array(13)].map((e,t)=>oO(725+74*Math.cos(t*Math.PI/6),776+66*Math.sin(t*Math.PI/6))[0]),5,ke,`#ddd6c8`),De(oO(797,762,842,752),5,ke,`#ddd6c8`),De(oO(692,882,730,858,768,832,806,800,836,764),2,ke,`#ddd6c8`),De(oO(960,905,1020,922,1060,930,1098,924,1115,960),1.8,ke,`#ddd6c8`),N(aO(757,905,830,896,880,912,880,950,830,962,772,972),void 0,[],.3,void 0,4.4),N(aO(1010,942,1052,934,1100,975,1104,1060,1060,1062,1022,1e3),void 0,[],-.7,`#6f86bd cloth`,4.6),p(`Maho resorts`,3200),m}var EO={size:[1024,1280],cells:{frond:[0,0,512,128],frondB:[512,0,512,128],broadleaf:[0,128,256,256],seagrape:[256,128,256,256],flamboyant:[512,128,256,256],scrub:[768,128,256,256],mangrove:[0,384,256,256],umbrella:[256,384,256,256],bougain:[512,384,256,256]},from:640,side:128,above:20,boards:{palm:[0,2,10.695,.6734],seagrape:[2,2,6.604,.3206],broadleaf:[4,4,11.9398,.5119],flamboyant:[8,1,15.376,.3902],scrub:[9,2,3.968,.2268],mangrove:[11,2,7.44,.4032],royal:[13,1,10.974,.7654],umbrella:[14,2,18.352,.3269],bougain:[16,1,3.807,.3152],rock:[17,1,2.281,.2192]}},DO=e=>new URL(Object.assign({"./tex/bark-n.webp":Ia,"./tex/bark.webp":La,"./tex/canopy.webp":Ra,"./tex/cumulus.webp":za,"./tex/detail.webp":Ba,"./tex/env.webp":Va,"./tex/facade-m.webp":Ha,"./tex/facade-n.webp":Ua,"./tex/facade.webp":Wa,"./tex/sand.webp":Ga,"./tex/sky.webp":Ka,"./tex/veg.webp":qa,"./tex/water.webp":Ja,"./tex/waves.webp":Ya})[`./tex/${e}.webp`],import.meta.url).href,[OO,kO]=EO.size,AO=e=>{let[t,n,r,i]=EO.cells[e];return new Be(t/OO,n/kO,r/OO,i/kO)},jO=[`palm`,`seagrape`,`broadleaf`,`flamboyant`,`scrub`,`mangrove`,`royal`,`umbrella`,`bougain`,`rock`],MO=[[0,0,7.2,.3],[2.8,1.7,.74,.15],[4.8,3.7,3.14,.24],[6.2,2.4,4.1,.27],[1.6,1,.1,.06],[3,1.9,1.5,.13],[0,0,8,.3],[7.4,2.6,3.9,.34],[1.7,1.3,.16,.06],[1,.6,.1,0]],NO=[[50,230,1500],[60,220,700],[75,330,1700],[75,330,1700],[50,180,600],[60,220,900]],PO=[6,4,7.5,9,2.5,4.5],FO=2200,IO=e=>e.toFixed(1),LO={SIZE:`vec2(${IO(OO)}, ${IO(kO)})`,FROM:IO(EO.from),SIDE:IO(EO.side),ABOVE:IO(EO.above),WOODS:IO(FO)},RO=-.1,zO=.006;function BO(e){let t=Pt(dn(e));for(let t of e)t.dispose();return t}function VO(e,t,n,r,i,a,s,c,l=new Float32Array(e.length)){let u=new et,d=e.length/3;u.setAttribute(`position`,new o(e,3)),u.setAttribute(`normal`,new o(t,3)),u.setAttribute(`uv`,new o(n,2));let f=e=>Float32Array.from({length:d},(t,n)=>typeof e==`function`?e(n):e);return u.setAttribute(`part`,new o(f(i),1)),u.setAttribute(`along`,new o(f(a),1)),u.setAttribute(`tip`,new o(f(s),1)),u.setAttribute(`shade`,new o(f(c),1)),u.setAttribute(`mid`,new o(l,3)),r&&u.setIndex(r),u}function HO(e,t,n,r,i,a=.5){let o=[],s=[],c=[],l=[],u=[];for(let u=0;u<e;u++){let d=u/(e-1),f=(n+(r-n)*d)*(1+a*Math.max(0,1-d*6)**2);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2;o.push(Math.cos(n)*f,0,Math.sin(n)*f),s.push(Math.cos(n),0,Math.sin(n)),c.push(e/t,d*i/1.6),l.push(d)}}for(let n=0;n<e-1;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+1,a=r+t+1,o=a+1;u.push(r,a,i,i,a,o)}return VO(o,s,c,u,0,e=>l[e],0,e=>.45+.55*l[e])}function UO(e,t,n,r,i,a,s,c,l=1){let[u,d,f,p]=(({x:e,y:t,z:n,w:r})=>[e,t,n,r])(AO(c)),m=[],h=[],g=[],_=Math.cos(e),v=Math.sin(e);for(let e=0;e<=a;e++){let o=e/a,c=t*o,g=-.12+.42*Math.min(1,o*5)+n*Math.sin(o*Math.PI*.85)-r*o*o;for(let e of s?[-1,0,1]:[-1,1]){let t=e*i/2*(.18+.82*Math.sin(Math.PI*o)**.65)*(1.12-.32*o),n=Math.abs(t)*(.23+.55*o);m.push(_*c-v*t,g-n,v*c+_*t),h.push(u+f*Math.min(1,o*l),d+p*(e*.5+.5))}}let y=s?3:2;for(let e=0;e<a;e++)for(let t=0;t<y-1;t++){let n=e*y+t,r=n+1,i=n+y,a=i+1;g.push(n,i,r,r,i,a)}let b=VO(m,m.map(()=>0),h,g,1,1,0,0),x=m.length/3;b.setAttribute(`tip`,new o(Float32Array.from({length:x},(e,t)=>Math.floor(t/y)/a),1)),b.setAttribute(`shade`,new o(Float32Array.from({length:x},(e,t)=>.55+.45*Math.floor(t/y)/a),1)),b.computeVertexNormals();let S=b.attributes.normal;for(let e=0;e<S.count;e++){let t=S.getY(e)<0?-.55:.55,n=S.getX(e)*t,r=S.getY(e)*t,i=S.getZ(e)*t,a=Math.hypot(n,r+.65,i);S.setXYZ(e,n/a,(r+.65)/a,i/a)}return b}function WO(e){let t=[],n=(e,t)=>Array.from({length:e},(n,r)=>t(r/e,r));if(e===0){t.push(HO(7,6,.235,.128,7.2)),n(18,(e,n)=>{let r=(n+.5)/18;t.push(UO(n*2.4,2.7+2.7*r**.7,3-2.2*r,.5+2.9*r,1.85,5,!0,n%2?`frondB`:`frond`))});let e=new le(.17,0);for(let n=0;n<5;n++){let r=e.clone(),i=n/5*Math.PI*2,a=r.attributes.position.count;r.translate(Math.cos(i)*.3,-.2-n%2*.12,Math.sin(i)*.3),r.setAttribute(`uv`,new o(new Float32Array(a*2),2));for(let[e,t]of[[`part`,2],[`along`,1],[`tip`,0],[`shade`,.6]])r.setAttribute(e,new o(new Float32Array(a).fill(t),1));r.setAttribute(`mid`,new o(new Float32Array(a*3),3)),t.push(r)}}else t.push(HO(3,4,.235,.128,7.2)),n(15,(e,n)=>{let r=(n+.5)/15;t.push(UO(n*2.4,2.7+2.7*r**.7,3-2.2*r,.5+2.9*r,1.85,3,!0,n%2?`frondB`:`frond`))});return BO(t.map(e=>e.index?e.toNonIndexed():e))}function GO(e){let t=3,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[e?HO(4,5,1,.6,4,.7):HO(7,8,1,.6,4,.7)];if(!e)for(let e=0;e<3;e++){let t=HO(3,4,.5,.14,2,0),{position:n,part:i}=t.attributes;for(let t=0;t<n.count;t++)i.setX(t,-1),n.setY(t,e*2.094);r.push(t)}let i=[[0,.5,0,.62],...Array.from({length:5},(e,t)=>{let r=t*1.2566+n()*.7,i=.5+.16*n();return[Math.cos(r)*i,-.22+.4*n(),Math.sin(r)*i,.5+.14*n()]})],a=e?20:24,o=[],s=[],c=[],l=[],u=[];for(let t=0;t<a;t++){if(e){let[e,r,a,d]=i[t%6],f=Math.floor(t/6),p=f===0,m=Math.atan2(a,e)+(p?n()*6:(f-1.5)*1.5+n()*.5),h=p?.92:.1+.4*n(),g=Math.sqrt(1-h*h),_=[g*Math.cos(m),h,g*Math.sin(m)],v=Math.hypot(_[0],_[2])||1,y=n()*6.28,b=[-_[2]/v,0,_[0]/v],x=[_[1]*b[2],_[2]*b[0]-_[0]*b[2],-_[1]*b[0]],S=b.map((e,t)=>e*Math.cos(y)+x[t]*Math.sin(y)),C=x.map((e,t)=>e*Math.cos(y)-b[t]*Math.sin(y)),w=d*(1.75+.3*n());for(let[t,n]of[[0,0],[1,0],[0,1],[1,1]]){let i=-.16*w,f=[e,r,a].map((e,r)=>e+_[r]*(d*.42+i*(t===n?1:.2))+(S[r]*(t-.5)+C[r]*(n-.5))*w),p=[f[0]-e*.55,f[1]-r*.4,f[2]-a*.55],m=Math.hypot(...p)||1;o.push(...f),s.push(...p.map(e=>e/m)),c.push(t,1-n),l.push(.4+.6*Math.min(1,Math.max(0,(f[1]+.7)/1.5))),u.push(...[e,r,a].map((e,t)=>e+_[t]*d*.42))}continue}let r=t<3,a=t%3,d=a*2.094+(n()-.5)*1.4,f=r?0:(t%2?-.36:.32)+n()*.36-a*.12,p=r?-.35+t*.4:.68*f,m=r?.09:.31+.21*n(),h=[Math.cos(d)*m,p,Math.sin(d)*m],g=d+n()-.5,_=r?.16:.35+n()*.95,v=.92*(r?1.28:.9+n()*.24),y=[-Math.sin(g),0,Math.cos(g)],b=[-Math.sin(_)*Math.cos(g),Math.cos(_),-Math.sin(_)*Math.sin(g)],x=[Math.cos(g)*Math.cos(_),Math.sin(_),Math.sin(g)*Math.cos(_)];for(let[e,t]of[[0,0],[1,0],[0,1],[1,1]]){let n=e===t?-.22:.11,r=[0,1,2].map(r=>h[r]+(y[r]*(e-.5)+b[r]*(t-.5)+x[r]*n)*v),i=Math.hypot(...r)||1;o.push(...r),s.push(r[0]/i,r[1]/i,r[2]/i),c.push(e,1-t),l.push(.5+.5*Math.min(1,Math.max(0,(r[1]+.8)/1.6))),u.push(...h)}}let d=[];for(let e=0;e<a;e++)d.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2);return r.push(VO(o,s,c,d,1,1,e=>1,e=>l[e],u)),BO(r.map(e=>e.index?e.toNonIndexed():e))}function KO(){return BO([[0,0,0,.62,.1],[.62,-.1,.3,.4,2],[-.4,-.12,.52,.34,4]].map(([e,t,n,r,i])=>{let a=Pt(new xe(r,2).deleteAttribute(`normal`).deleteAttribute(`uv`)),o=a.attributes.position;for(let a=0;a<o.count;a++){let s=new Z().fromBufferAttribute(o,a).divideScalar(r),c=1+.2*Math.sin(s.x*2.9+i)*Math.cos(s.z*3.3-i)+.1*Math.sin(s.y*6.1+s.x*4.7+i);s.multiplyScalar(r*Math.min(c,1.06)),o.setXYZ(a,s.x*1.15+e,s.y*.82+t+.12,s.z+n)}a.computeVertexNormals();let s=o.count;return VO([...o.array],[...a.attributes.normal.array],Array.from({length:s*2},(e,t)=>o.array[(t>>1)*3+t%2*(1+(t>>1)%2)]*.7),[...a.index.array],-1,0,0,e=>.45+.55*Math.min(1,Math.max(0,o.getY(e)*2.2)))}).map(e=>e.toNonIndexed()))}function qO(){let e=[],t=[];for(let n of[0,.36,1])for(let r of[-.5,.5])e.push(r,n,0),t.push(r+.5,1-n);return VO(e,e.map((e,t)=>+(t%3==2)),t,[0,1,2,1,3,2,2,3,4,3,5,4],3,1,0,1)}var JO=`
  #ifdef PATCH
  ${en} varying float vSun;
  #endif
  attribute vec4 iA, iB;                // x, y, z, scale; yaw, species, seed, fade (negative = the incoming half of a dissolve)
  attribute float part, along, tip, shade; attribute vec3 mid;
  uniform bool layered; uniform float clock; uniform vec3 eye, sunDir; uniform vec4 shape[10], board[10], cellA[10];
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
      lean = sp == 6 ? vec2(.12, 0.) : seed < .333 ? vec2(.9, 0.) : seed < .667 ? vec2(2.5, 0.) : vec2(1.5, -.48);
    } else {
      // Sea grape and buttonwood-like scrub branch low.
      if (sp == 1 || sp == 4) sh.yz *= vec2(.72 + .53 * age, .43 + .55 * age);
      if (sp == 2) sh.z *= .6 + .7 * age;
    }
    #ifdef PATCH
    float close = 1. + .35 * smoothstep(.3, 1., sunk);  // in the forest the crowns reach into each other
    #else
    float close = 1.;
    #endif
    if (part > 2.5) {
      vec4 b = board[sp];                 // its first picture, how many shapes, metres across, metres up to the middle of the crown
      float s = b.z * sc, y = position.y, wide = (.88 + .24 * luck(29.1)) * close, high = sp == 1 || sp == 4 ? .72 + .53 * age : frond ? 1. : .9 + .2 * luck(61.7);
      vec3 base = iA.xyz + vec3(0., -.15, 0.);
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
      vec3 bp = v == 0 ? vec3(.9, 1.8, 0.) : v == 1 ? vec3(2.5, 1.5, 0.) : v == 2 ? vec3(1.5, 2.2, .5) : vec3(.12, 1.5, 0.);  // lean, curve, wiggle; a royal palm stands as straight as a column
      float t = part < .5 ? along : 1.;
      local = part < .5 ? vec3(position.x, along * Hs, position.z) : position * (sp == 6 ? vec3(.86, .74, .86) : vec3(1.)) + vec3(0., Hs, 0.);
      local.x += bp.x * pow(t, bp.y); local.z += bp.z * sin(t * 5.) * t;
      float flutter = tip * tip;
      local += vec3(sin(clock * 3.1 + phase + position.x * 1.7) * .1, sin(clock * 2.3 + phase * 2. + position.z * 1.3) * .18, sin(clock * 2.7 + phase + position.y) * .1) * flutter * gust;
      world = vec3((R * local.xz).x, local.y, (R * local.xz).y);
      n = vec3((R * n.xz).x, n.y, (R * n.xz).y);
      world.xz += wind * sway * (.28 * t * t * Hs / 7.2 + .12 * flutter);
      world = iA.xyz + vec3(0., -.15, 0.) + world * sc;
    #else
      // A trunk bends to one side on its way up and is back under the crown.
      vec2 bend = vec2(sin(seed * 41.), cos(seed * 41.)) * (.05 + .06 * age) * (sh.z + sh.y);
      if (part < .5) {
        local = vec3(position.x * sh.w, along * (sh.z + sh.y * .86), position.z * sh.w);
        local.xz += bend * sin(along * 3.1416);
        #ifdef PATCH
        if (part < -.5) local = position;  // a rock
        #else
        if (part < -.5) {
          local.y = mix(sh.z * .7, sh.z + sh.y, along);
          local.xz += vec2(cos(position.y),sin(position.y)) * along * sh.x * .56;
        }
        #endif
      }
      else {
        // The crown takes the measure of its kind, its sprays only part of it: on a wide, flat tree they would be drawn out sideways, and every leaf with them.
        float even = pow(sh.y / sh.x, .32);
        local = mid * vec3(sh.x, sh.y, sh.x) + vec3(0., sh.z + sh.y * .8, 0.);
        local.xz *= vec2(.88 + .28 * seed, 1.08 - .21 * seed) * close;
        local += (position - mid) * vec3(sh.x * even, sh.y / even, sh.x * even) * sqrt(close);
        local.y += local.x * (seed - .5) * .45;
        #ifndef PATCH
        if (layered) {
          // Stagger the three leaders and spread the windward sprays.
          float fork = sin(position.x * 3. + phase) * cos(position.z * 2.7);
          local.xz *= vec2(1.18 + .24 * fork, .91 + .19 * seed);
          local.y += sh.y * (.32 * fork - .23 * position.y);
          vShade *= .91 + .16 * fork;
        }
        #endif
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
    vTint *= mix(vec3(.86, .9, .62), vec3(1.55, 1.36, 1.02), fract(seed * 91.3));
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
  }`,YO=`
  attribute vec4 iA, iB; uniform vec4 shape[10]; uniform vec2 span; uniform vec3 eye, keyDir; varying vec2 vAt; varying float vDark;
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
  }`,XO=`
  uniform float shade; varying vec2 vAt; varying float vDark;
  void main(){
    float r = length(vAt), rag = .1 * sin(atan(vAt.y, vAt.x) * 7. + vAt.x * 5.) * r;
    float dark = .58 * shade * vDark * (1. - smoothstep(.45, 1., r + rag));
    gl_FragColor = vec4(mix(vec3(1.), vec3(.42, .46, .56), dark * 1.4 > 1. ? 1. : dark * 1.4), 1.);
  }`,ZO=`
  uniform float flick; uniform sampler2D atlas; varying vec2 vUv; varying float vPart, vFade;
  void main(){
    if (vFade < .999) {
      float b = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + .618034 * flick);
      if (vFade > 0. ? b > vFade : b < -vFade) discard;
    }
    if ((vPart > .5 && vPart < 1.5 || vPart > 2.5) && texture2D(atlas, vUv).a < .32) discard;
    gl_FragColor = vec4(1.);
  }`,QO=`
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
      #if defined(PATCH) && !defined(PALM)
      // A spray of leaves seen from its edge is a plank: as it turns away from the eye it goes leaf by leaf, the dark ones last. A frond is feathers on a rib and may stay.
      if (vPart < 1.5 && abs(dot(normalize(cross(dFdx(vWorld), dFdy(vWorld))), normalize(vWorld - eye))) < .16 + .5 * c.g) discard;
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
    ${Yt}
  }`,$O=(e,t)=>Promise.all([rt(`trees_${e}.bin`,t),...[`veg`,`bark`,`bark-n`].map(e=>dt(`${e}.webp`,DO(e),t))]);async function ek(e,n,r,i,a,o,s,c=$O(n,s)){let l={value:0},[u,d,f,p]=await c;for(let t of[d,f,p])t.anisotropy=4,e(t);d.colorSpace=pe,f.wrapS=f.wrapT=p.wrapS=p.wrapT=w;let m=u.byteLength/12+12,h=m,g=new Float32Array(h),v=new Float32Array(h),y=new Float32Array(h),b=new Uint8Array(h),x=new Float32Array(h),S=new Float32Array(h),T=new Float32Array(h),E=[],{x0:D,x1:O,z0:A,z1:j}=r.airport.ground,M=new DataView(u);v.fill(-60,0,12);for(let e=12,t=0;e<m;e++,t+=12)g[e]=M.getFloat32(t,!0),y[e]=M.getFloat32(t+4,!0),b[e]=M.getUint8(t+8),S[e]=.8+M.getUint8(t+9)/255*.5,x[e]=M.getUint8(t+10)/255*6.2832,T[e]=M.getUint8(t+11)/255,v[e]=i(g[e],y[e]),b[e]===3&&T[e]>.08&&(b[e]=2),n===`sxm`&&fO(g[e],y[e])?(S[e]=0,v[e]=-60):g[e]>D&&g[e]<O&&y[e]>A&&y[e]<j&&E.push(e);let ee=[],N=new Map,P=[];{let e=Rt(r.airport.runway),t=zt(n,e,Lt(r.airport,e,i),3),a=[];for(let e=0;e<=80;e++)t(e/80,a),ee.push([a[3],a[4],a[5]])}for(let e=0;e<m;e++){if(e<12||!b[e]||!S[e]||ee.some(([t,n,r])=>Math.hypot(g[e]-t,v[e]-n,y[e]-r)<NO[b[e]][1]*1.05)){P.push(e);continue}let t=Math.floor(g[e]/1200)+`,`+Math.floor(y[e]/1200),n=v[e]>9&&(b[e]===2||b[e]===3);N.has(t)||N.set(t,[]);let r=N.get(t),a=n?1.2:0;if(r.push([g[e],v[e]-a,y[e],S[e]*(n?1.2:1),x[e],b[e],T[e],1]),n)for(let t of[1,2]){let n=x[e]+t*2.3,o=6+5*((T[e]*7.7+t*.37)%1),s=g[e]+Math.cos(n)*o,c=y[e]+Math.sin(n)*o;r.push([s,i(s,c)-a,c,.8+.6*((T[e]*13.1+t*.61)%1),n,t===2&&T[e]>.8?4:2,(T[e]+t*.29)%1,1])}}let te={...He.clone(Q.fog),...a,atlas:{value:d},bark:{value:f},barkN:{value:p},layered:{value:!1},clock:o,canopy:l,span:{value:new ot(150,800)},eye:{value:new Z},keyDir:{value:new Z(.5,.8,.35)},keyCol:{value:new J(1,.8,.6)},ambCol:{value:new J(.5,.55,.6)},gndCol:a.gndCol??{value:new J(.3,.25,.18)},added:{value:0},shape:{value:MO.map(e=>new Be(...e))},board:{value:jO.map(e=>{let[t,n,r,i]=EO.boards[e];return new Be(t,n,r,i*r)})},cellA:{value:jO.map(e=>AO(e===`palm`||e===`royal`||e===`rock`?`frond`:e))}},ne=t=>e(new k({uniforms:te,vertexShader:JO,fragmentShader:QO,side:2,fog:!0,defines:{...LO,...t}})),re=ne({PALM:1}),ie=ne({}),ae={value:new Be},F=t=>e(new k({uniforms:{...te,window:ae},vertexShader:JO,fragmentShader:ZO,defines:{...LO,...t,DEPTH:1}})),oe=F({PALM:1}),I=F({}),se=[],ce=(n,r,i,a)=>{let o=new t;o.index=n.index;for(let e of Object.keys(n.attributes))o.setAttribute(e,n.attributes[e]);let s=new L(new Float32Array(h*4),4).setUsage(_),c=new L(new Float32Array(h*4),4).setUsage(_);o.setAttribute(`iA`,s),o.setAttribute(`iB`,c),o.instanceCount=0,e(o);let l=new V(o,r);l.name=i,l.frustumCulled=!1,l.renderOrder=RO,a<2&&(l.castShadow=!0,l.customDepthMaterial=r===re?oe:I);let u={mesh:l,g:o,A:s,B:c,n:0,tris:(n.index?n.index.count:n.attributes.position.count)/3};return se.push(u),u},R=[WO(0),WO(1),qO()].map((e,t)=>ce(e,re,`palm${t}`,t)),z=[GO(0),GO(1),qO()].map((e,t)=>ce(e,ie,`tree${t}`,t)),le=new Map,B=e=>Math.floor(e[0]/60)+`,`+Math.floor(e[2]/60);for(let e of N.values())for(let t of e)le.set(B(t),(le.get(B(t))??0)+1);let ue=[...N.values()].map(n=>{for(let e of n)le.get(B(e))<14&&(e[4]+=32*Math.PI);let r=e(new t),i=new Float32Array(n.length*4),a=new Float32Array(n.length*4),o=new ke;r.index=z[2].g.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`,`mid`])r.setAttribute(e,z[2].g.attributes[e]);n.sort((e,t)=>e[6]*977%1-t[6]*977%1),n.forEach((e,t)=>{i.set(e.slice(0,4),t*4),a.set(e.slice(4),t*4),o.expandByPoint(new Z(...e))}),r.setAttribute(`iA`,new L(i,4)),r.setAttribute(`iB`,new L(a,4)),r.boundingSphere=o.expandByScalar(14).getBoundingSphere(new K);let s=new V(r,ie);return s.name=`woods`,s.userData.n=n.length,s.renderOrder=RO,s.matrixAutoUpdate=!1,s}),de=(e,t)=>{let n=e.r*.2126+e.g*.7152+e.b*.0722;return e.r+=(n-e.r)*t,e.g+=(n-e.g)*t,e.b+=(n-e.b)*t,e},fe=new H,me=new Tt;new K;let U=te.eye.value,he={total:m,drawn:0};function W(e,t,{light:n,dir:r,fog:i,focus:o,extent:s}){te.layered.value=t>0,te.added.value=+(t>0),U.setFromMatrixPosition(e.matrixWorld),fe.setFromProjectionMatrix(me.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),te.keyDir.value.copy(r),ae.value.set(o.x,o.z,s*1.6,0),de(te.keyCol.value.copy(n.color),.55).multiplyScalar(n.intensity),de(te.ambCol.value.copy(i),.7).multiplyScalar(.62*(1+3.4*(a.dusk.value-1)));let c=[.62,.85,1][t],u=t?m:Math.floor(m*.6);for(let e of se)e.n=0;let d=fe.planes,f=l.value,p=f?E:P,h=p.length;for(let e=0;e<h;e++){let t=p[e];if(t>=u)break;let n=b[t],r=NO[n],i=g[t]-U.x,a=v[t]-U.y,o=y[t]-U.z,s=r[2]*c,l=Math.sqrt(i*i+a*a+o*o);if(l>s)continue;let f=PO[n]*S[t],m=!0;for(let e=0;e<6;e++)if(d[e].normal.x*g[t]+d[e].normal.y*(v[t]+f*.5)+d[e].normal.z*y[t]+d[e].constant<-f){m=!1;break}if(!m)continue;let h=n?z:R,_=1-.1*T[t],C=r[0]*c*_,w=r[1]*c*_,E=(e,r)=>{let i=h[e],a=i.n++*4;i.A.array[a]=g[t],i.A.array[a+1]=v[t],i.A.array[a+2]=y[t],i.A.array[a+3]=S[t],i.B.array[a]=x[t],i.B.array[a+1]=n,i.B.array[a+2]=T[t],i.B.array[a+3]=r},D=(e,t,n)=>Math.min(1,Math.max(.001,(e-t)/(n-t))),O=e=>D(e*1.006-l,0,e*2*zO);l<C*1.006&&E(0,l<C*.994?1:O(C)),l>C*.994&&l<w*1.006&&E(1,l<C*1.006?-O(C):l<w*.994?1:O(w)),l>w*.994&&E(2,l<w*1.006?-O(w):l<s*.88?1:D(s-l,0,s*.12))}he.drawn=0;for(let e of ue){let{center:n,radius:r}=e.geometry.boundingSphere;e.visible=!f&&U.distanceTo(n)-r<FO,e.geometry.instanceCount=t?e.userData.n:Math.ceil(e.userData.n*.6)}for(let e of se){e.g.instanceCount=e.n,e.mesh.visible=e.n>0,he.drawn+=e.n*e.tris;for(let t of[e.A,e.B])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}}let ge=ne({PALM:1,PATCH:1}),_e=ne({PATCH:1}),ve=(n,r,i,a)=>{let o=e(new t),s=new V(o,r);o.index=n.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`,`mid`])o.setAttribute(e,n.attributes[e]);for(let e of[`iA`,`iB`]){let t=new L(new Float32Array(i*4),4);a&&t.setUsage(a),o.setAttribute(e,t)}return s.frustumCulled=s.matrixAutoUpdate=s.visible=!1,s.renderOrder=RO,s};function ye(e){let t=ve(z[2].g,_e,e),{iA:n,iB:r}=t.geometry.attributes;return{mesh:t,n:0,A:n.array,B:r.array,fill(i){this.n=t.geometry.instanceCount=Math.min(i.length,e);for(let e=0;e<this.n;e++){let[t,a,o,...s]=i[e];n.array.set([t,a,o,s[0]],e*4),r.array.set(s.slice(1),e*4)}n.needsUpdate=r.needsUpdate=!0}}}let be=1500,xe=[ve(R[1].g,ge,be,_),ve(z[1].g,_e,be,_),ve(KO(),_e,200,_)],G=xe.map((n,r)=>{let i=new t,a=new C(2,2).rotateX(-Math.PI/2);i.index=a.index,i.setAttribute(`position`,a.attributes.position);for(let e of[`iA`,`iB`])i.setAttribute(e,n.geometry.attributes[e]);e(i);let o=new V(i,e(new k({uniforms:te,vertexShader:YO,fragmentShader:XO,defines:r?{}:{PALM:1},transparent:!0,depthWrite:!1,blending:4,premultipliedAlpha:!0})));return o.name=`treeshade`,o.frustumCulled=o.matrixAutoUpdate=o.visible=!1,o.renderOrder=1.5,o}),Se=new Uint32Array(be*2),Ce=new Z(1e9,0,0),we=new ut;for(let e of xe)e.renderOrder=RO*2;let q={meshes:[...xe,...G],update(e,t,n){if(!n&&Ce.distanceTo(e.position)<8&&Math.abs(we.dot(e.quaternion))>.9995)return;Ce.copy(e.position),we.copy(e.quaternion);let r=fe.setFromProjectionMatrix(me.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,i=te.span.value.x*1.04+8,a=0;t.forEach(({n:e,A:t},n)=>{for(let o=0;o<e;o++){let e=t[o*4],s=t[o*4+1],c=t[o*4+2],l=Math.hypot(e-Ce.x,s-Ce.y,c-Ce.z);if(l>i)continue;let u=17*t[o*4+3]+8+l*.09,d=a<Se.length;for(let t=0;t<6&&d;t++)d=r[t].normal.x*e+r[t].normal.y*s+r[t].normal.z*c+r[t].constant>-u;d&&(Se[a++]=Math.floor(l*16)*131072+n*1024+o)}});let o=[0,0,0];for(let e of Se.subarray(0,a).sort()){let{A:n,B:r}=t[e>>10&127],i=(e&1023)*4,a=r[i+1]===9?2:r[i+1]%6?1:0;if(o[a]===xe[a].geometry.attributes.iA.count)continue;let{iA:s,iB:c}=xe[a].geometry.attributes,l=o[a]++*4;for(let e=0;e<4;e++)s.array[l+e]=n[i+e],c.array[l+e]=r[i+e]}xe.forEach((e,t)=>{if(e.geometry.instanceCount=G[t].geometry.instanceCount=o[t],e.visible=G[t].visible=o[t]>0,e.visible)for(let n of[e.geometry.attributes.iA,e.geometry.attributes.iB])n.clearUpdateRanges(),n.addUpdateRange(0,o[t]*4),n.needsUpdate=!0})}},Te=e=>e.slice(0,12).forEach((e,t)=>{[g[t],v[t],y[t],S[t],x[t],T[t]]=e});return{meshes:[...se.map(e=>e.mesh),...ue],update:W,stand:Te,canopy:l,patch:ye,cards:q,span:te.span.value,stats:()=>({instances:m,trianglesNow:he.drawn,X:g,Y:v,Z:y,SP:b})}}var tk=`#fff9ed`,nk=`#d7d0c0`,rk=`#275469`,ik=`#2479a9`,ak=`#556776`,ok=`#253244`,sk=`#f6bf44`,ck=`#928371`,lk=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],uk=(e,t,n,r)=>[[e-n/2,t-r/2],[e+n/2,t-r/2],[e+n/2,t+r/2],[e-n/2,t+r/2]];function dk([e,t],[n,r]){let i=Math.hypot(n-e,r-t),a=(n-e)/i,o=(r-t)/i;return{length:i,at:(n,r)=>[e+a*n-o*r,t+o*n+a*r]}}function fk(e,t,n,r,i,a){let s=new O,c=new Map,l=pn(),{tri:u,quad:d}=l,f=e(yn(new Xe({side:2}),{...a,detail:t.detail},n));function p(t,n,r=f){let i=e(l.take()),a=new V(i,r),o=i.index.count;return a.name=t,a.userData.range=n,a.userData.count=a.userData.all=o,i.userData.casting&&(a.onBeforeShadow=()=>i.setDrawRange(0,i.userData.casting),a.onAfterShadow=()=>i.setDrawRange(0,a.userData.count)),s.add(a),a}let m=(e,t)=>e*65536+t;function h([e,t],n,r){for(let i=Math.floor((e-n)/16);i<=Math.floor((e+n)/16);i++)for(let e=Math.floor((t-n)/16);e<=Math.floor((t+n)/16);e++){let t=m(i,e);c.set(t,Math.max(c.get(t)||0,r))}}let _=([e,t],n)=>[e,n,t];function v(e,t,n,r,i){d(e,_(t,r),_(t,i),_(n,i),_(n,r))}function y(e,t,n,r=1){let i=t.map(([e,t])=>new ot(e,t));for(let[a,o,s]of lt.triangulateShape(i,[]))u(e,_(t[a],n),_(t[s],n),_(t[o],n),r,r,r)}function b(e,t,n,r){for(let i=0;i<t.length;i++)v(e,t[i],t[(i+1)%t.length],n,r)}function x(e,t,n,r,i=e){b(e,t,n,r),y(i,t,r)}function S(e,t,n,r,i,a,o,s,c=t){let[l,u,f,p]=uk(n,r,i,a).map(([t,n])=>e(t,n));b(t,[l,u,f,p],o,s),d(c,_(l,s),_(p,s),_(f,s),_(u,s))}function C(e,t,n,r,i=10){return Array.from({length:i},(a,o)=>e(t+r*Math.cos(2*Math.PI*o/i),n+r*Math.sin(2*Math.PI*o/i)))}let w=[];function T(){for(let e of Vt.piers){x(`#848e91`,e,-1,2.7,`#c8bdab`);for(let t=0;t<e.length;t++){let{at:n,length:r}=dk(e[t],e[(t+1)%e.length]);if(!(r<100))for(let e=7;e<r-5;e+=28)S(n,ok,e,0,2,1,.25,2.8),S(n,sk,e,1.2,1,.8,2.7,3.3),h(n(e,6),15,3.3)}}let[e,t,n,r]=Vt.piers[0],[i,a,o,s]=Vt.piers[1];E(dk(lk(t,n),lk(e,r)),.57,-31,1,`#183555`,`#ff8c31`,ik),p(`Philipsburg cruise terminal`,9e3),E(dk(lk(i,a),lk(o,s)),.52,31,.885,`#f4f5f3`,`#f6bf44`,`#b3392c`),p(`Second ship`,9e3)}function E(e,t,n,r,i,a,o){let s=(i,a)=>e.at(e.length*t+i*r,n+a*r),c=(e,t)=>[[-131,-t*.8],[-118,-t],[e-63,-t],[e-28,-t*.75],[e-8,-t*.37],[e,0],[e-8,t*.37],[e-28,t*.75],[e-63,t],[-118,t],[-131,t*.8],[-134,0]].map(([e,t])=>s(e,t)),l=c(147,17.6),u=c(160,19);b(`#a74332`,l,-2,1);for(let e=0;e<u.length;e++){let t=(e+1)%u.length;d(i,_(l[e],1),_(l[t],1),_(u[t],13),_(u[e],13))}x(tk,u,13,16,`#cfa77c`),S(s,tk,-5,0,230,32,16,41);for(let e of[-1,1]){for(let t=0;t<7;t++){let n=20+t*3;v(t===6?ak:rk,s(-117+t,e*16.1),s(106,e*16.1),n,n+2.32),v(nk,s(-117+t,e*16.2),s(106,e*16.2),n+1.83,n+1.94)}for(let t=-110;t<105;t+=4)v(tk,s(t,e*16.25),s(t+.31,e*16.25),20,39),v(ak,s(t,e*19.2),s(t+1,e*19.2),13.9,14.9);for(let t=0;t<10;t++){let n=-84+t*18,r=e*17.7;S(s,a,n,r,12,3.4,15,17.15),S(s,ok,n,r,10,3,17.15,18,tk)}for(let t=0;t<4;t++)S(s,nk,-65+t*24,e*11,17,4,41,41.7,tk)}S(s,tk,99,0,22,43,38,41),S(s,rk,99,0,23,43.2,39,40.55),S(s,tk,70,0,51,28,41,45),S(s,nk,-18,0,45,15,41,41.8,`#28bfd3`),S(s,tk,84,0,1,1,45,57);for(let e of[51,55])S(s,ak,84,0,.55,12,e,e+.45);for(let e=-44;e<8;e+=2.6)for(let t of[-11.5,-9.6,9.6,11.5])S(s,e%5<2.6?`#f2efe6`:`#3f93a8`,e,t,1.9,.75,41.8,42.15);for(let e of[-1,1]){v(`#7fb4c4`,s(-52,e*15.8),s(58,e*15.8),41,43.1);for(let t=-110;t<106;t+=9)S(s,tk,t,e*17.4,.5,3.2,18.4,19.2);S(s,tk,112,e*18.6,7,5,41,43.4),S(s,rk,112,e*18.6,7.2,5.2,42,43)}S(s,`#3d7d56`,-58,0,20,13,41.2,41.5);for(let e of[-6.5,6.5])v(ak,s(-68,e),s(-48,e),41.5,46);for(let e=0;e<14;e++){let t=e*.52,n=(e+1)*.52,r=5.2;d(e%2?sk:`#ea6a3e`,_(s(30+r*Math.cos(t),r*Math.sin(t)),53-e*.8),_(s(30+r*Math.cos(n),r*Math.sin(n)),52.2-e*.8),_(s(30+6.800000000000001*Math.cos(n),6.800000000000001*Math.sin(n)),52.6-e*.8),_(s(30+6.800000000000001*Math.cos(t),6.800000000000001*Math.sin(t)),53.4-e*.8))}x(tk,C(s,30,0,.8),41,53.5);for(let e of[-9,9]){for(let[t,n]of[[45,2.5],[47,3.5],[49,2.8],[50,1.6]])x(tk,C(s,64,e,n),t,t+2);S(s,o,-82,e,14,6,41,52),S(s,ok,-84,e,18,6.4,52,54),S(s,tk,-80,e,14.3,6.3,48,49)}for(let e=-124;e<=150;e+=14)h(s(e,0),24,e>45&&e<115||e<-68?57.5:43)}function D(){let e=[[7817.4,2517.3],[7888.8,2520.4],[7887.6,2574.5],[7817.6,2573.8]],t=[[7826,2524.5],[7886,2526],[7885,2566.5],[7826,2566]],n=(e,t)=>e.forEach((n,i)=>{let{at:a,length:o}=dk(n,e[(i+1)%4]),s=Math.ceil(o/6);for(let e=0;e<s;e++){let n=a(o*e/s,0),i=a(o*(e+1)/s,0);t(n,i,r(...n),r(...i),e)}});n(e,(e,t,n,r)=>{d(`#cfc8ba`,_(e,n-2),_(e,n+5.2),_(t,r+5.2),_(t,r-2)),d(`#a9a294`,_(e,n+5.2),_(e,n+5.6),_(t,r+5.6),_(t,r+5.2));for(let i=0;i<4;i++){let a=lk(e,t),o=i/4,s=e[0]+(t[0]-e[0])*o,c=e[1]+(t[1]-e[1])*o,l=n+(r-n)*o;u(`#b9c0c3`,[s,l+5.6,c],[s+(a[0]-e[0])*.25,l+6.5,c+(a[1]-e[1])*.25],[s+(a[0]-e[0])*.5,l+5.6,c+(a[1]-e[1])*.5])}h(e,6,Math.max(n,r)+6.5)}),n(t,(e,t,n,r,i)=>{i%2==0&&S((t,n)=>[e[0]+t,e[1]+n],ak,0,0,.22,.22,n-.5,n+4.4);for(let i of[1,2.1,3.2,4.2])d(`#98a3a8`,_(e,n+i),_(e,n+i+.09),_(t,r+i+.09),_(t,r+i))});let i=(e,t)=>[e,t];for(let[e,t]of[[7810.5,2511],[7894.5,2583.5]]){let n=r(e,t);S(i,`#d9d3c5`,e,t,4.2,4.2,n-2,n+9),S(i,tk,e,t,6.4,6.4,n+9,n+9.5),S(i,rk,e,t,5,5,n+9.5,n+11.9),S(i,tk,e,t,6.6,6.6,n+11.9,n+12.4,`#8d3b30`);for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])S(i,tk,e+r*2.5,t+a*2.5,.3,.3,n+9.5,n+11.9);h([e,t],5,n+12.5)}for(let[e,t]of[[7819,2546],[7853,2518.5],[7853,2573],[7886,2560]]){let n=r(e,t);S(i,ak,e,t,.35,.35,n,n+13),S(i,`#fff6d8`,e,t,2.6,.5,n+12.6,n+13.4)}let a=r(7887,2549);S(i,`#3e5a66`,7887.8,2549,1.2,8,a-.5,a+4.6),S(i,tk,7888.6,2549,.4,10,a+4.6,a+6,ik),p(`Point Blanche Prison`,2600)}function k(e,t){let n=t?7.65:3.4,r=t?12:11;for(let i=1;i<e.length;i++){let{at:a,length:o}=dk(e[i-1],e[i]),s=!t||i===2;S(a,`#0d3b45`,o/2,r*.35,o,r+5,.03,.08),S(a,s?ik:nk,o/2,0,o+.06,r,t?6.2:2.4,n,ak);for(let e=0;e<o;e+=8)S(a,tk,e+1.6,0,3.2,.18,n+.01,n+.04),h(a(e,0),10,n+6.5);if(t&&s)x(nk,C(a,o/2,0,6.4,14),-1,6.25),S(a,tk,o/2,7,5,4,5.5,10.5),S(a,rk,o/2,7,5.5,4.4,10.5,13.4),S(a,ik,o/2,7,6,5,13.4,13.75);else{let e=t?Math.round(o/31):2;for(let i=0;i<=e;i++)(t||i!==1)&&S(a,nk,i*o/e,0,3,r+1,-3,n-.58)}for(let e of[-1,1]){let i=e*(r/2-.3);S(a,!t&&s?`#9ccbe6`:tk,o/2,i,o,.6,n,n+1),S(a,s?ik:ak,o/2,i,o,.22,n+1,n+1.3);for(let r=10;r<o;r+=35)S(a,t?ak:tk,r,i,.19,.19,n,n+6),S(a,tk,r,i-e*.75,.25,1.6,n+5.86,n+6.1)}if(s)for(let e of[-1,1]){let i=o/2+e*(t?22:10);if(S(a,ok,i,0,.6,r,n+.015,n+.06),S(a,`#e03d35`,i,e*4,.29,.29,n,n+3.2),!t)for(let e of[-1,1])S(a,ik,i,e*(r/2+1.3),3.4,2,n-1.6,n+2.3,`#1d5f8a`)}}p(t?`Simpson Bay Causeway`:`Simpson Bay Bridge`,t?9e3:6e3)}function A(){let[e,t]=Vt.fort,n=(n,r)=>[e+n,t+r],i=[[-23,5],[-11,-10],[8,-9],[26,6],[23,22],[9,31],[-9,23],[-21,26]].map(([e,t])=>n(e,t)),a=Math.max(...i.map(e=>r(...e)),r(e,t),r(e+7,t+17))+.5;x(ck,i,Math.min(...i.map(e=>r(...e)))-4,a,`#bbac84`);for(let e=0;e<i.length;e++){let t=dk(i[e],i[(e+1)%i.length]),n=t.length;for(let e=0;e<n;e+=4){let r=Math.min(4,n-e);S(t.at,e%8?`#958669`:`#a5967b`,e+r/2,.6,r,1.25,a,a+(e%12?.85:1.55))}e!==3&&e!==4&&(S(t.at,`#735037`,n/2,2,1.8,3.2,a,a+.8),S(t.at,ok,n/2,1.2,.62,4.6,a+.8,a+1.38))}S(n,tk,1,5,.24,.24,a,a+15),[`#15317b`,tk,`#e53340`].forEach((e,t)=>{v(e,n(1+2*t,5+.6*Math.sin(t)),n(3+2*t,5+.6*Math.sin(t+1)),a+11,a+15)}),h(n(0,11),29,a+4),h(n(1,5),6,a+15),p(`Fort Louis`,2500)}function j([e,t,n],i,a,o,s,c){let l=dk(e,t),f=l.length,p=l.at,m=[p(0,-n/2),p(0,n/2),p(f,-n/2),p(f,n/2)],g=Math.max(...m.map(e=>r(...e)))+.4,v=Math.min(...m.map(e=>r(...e)))-1,y=(a-i)/(n/2),b=.45,x=g+i-b*y;S(p,o,f/2,0,f,n,v,g+i);for(let e of[0,f])u(o,_(p(e,-n/2),g+i),_(p(e,n/2),g+i),_(p(e,0),g+a));for(let e of[-1,1]){d(s,_(p(-.45,e*(n/2+b)),x),_(p(f+b,e*(n/2+b)),x),_(p(f+b,0),g+a+.05),_(p(-.45,0),g+a+.05));for(let t of[-.45,f+b])d(c,_(p(t,e*(n/2+b)),x-.3),_(p(t,e*(n/2+b)),x),_(p(t,0),g+a+.05),_(p(t,0),g+a-.25))}return h(p(f/2,0),f/2,g+a),{at:p,L:f,y:g}}function M(e,t,n,r,i,a,o,s,c){S(e,o,t,0,n,n,r,i),S(e,c,t,0,n+.5,n+.5,i-.15,i+.1);let l=uk(t,0,n+.5,n+.5).map(t=>e(...t));for(let n=0;n<4;n++)u(s,_(l[n],i+.1),_(l[(n+1)%4],i+.1),_(e(t,0),a));h(e(t,0),4,a+1)}function ee(e,t,n,r,i,a,o,s,c){if(S(e,tk,t,n,.12,r+.35,i-.15,a+.1),S(e,o,t+.06,n,.12,r,i,a),s)for(let[i,s,c]of[[tk,.18,.1],[o,0,.13]])u(i,_(e(t+c,n-r/2-s),a),_(e(t+c,n+r/2+s),a),_(e(t+c,n),a+r*.8+s));if(c)for(let o of[-1,1])S(e,c,t+.05,n+o*(r*.78+.2),.1,r*.5,i,a+(s?r*.3:0))}function N(e,t,n,r,i,a,o,s,c=3.6){for(let l of[-1,1])for(let u=2.4;u<t-1.5;u+=c)if(S(e,tk,u,l*n/2,1.3,.14,r+i-.1,r+a+.1),S(e,o,u,l*n/2,1.05,.22,r+i,r+a),s)for(let t of[-1,1])S(e,s,u+t*.95,l*n/2,.6,.18,r+i,r+a)}let P=`#2b4650`;function te(){let e=`#2f7a68`,t=10.4,{at:n,L:r,y:i}=j([[6703.7,1882.8],[6696.1,1908.7],t],7.6,11.2,tk,`#6f6a60`,e);for(let a=0;a<13;a++)for(let o of[-1,1])S(n,e,r-(a%2?.3:.5)+.06,o*(t/2-(a%2?.3:.5)+.06),a%2?.6:1,a%2?.6:1,i+a*.58,i+a*.58+.46);M(n,r-1.75,3.4,i+9,i+13.4,i+15.2,tk,`#6f6a60`,e);for(let t=0;t<7;t++)for(let a of[-1,1])for(let o of[-1,1])S(n,e,r-1.75+o*1.55,a*1.55,.46,.46,i+9.9+t*.5,i+9.9+t*.5+.34);S(n,e,r,0,.16,1.3,i+11.9,i+13.1);let a=Array.from({length:12},(e,t)=>n(r+.09,.72*Math.cos(t*Math.PI/6))),o=e=>[a[e][0],i+11.1+.72*Math.sin(e*Math.PI/6),a[e][1]];for(let e=0;e<12;e++)u(`#f4f4ee`,_(n(r+.09,0),i+11.1),o(e),o((e+1)%12));for(let[e,t]of[[0,.55],[.3,.12]])S(n,ok,r+.12,e/2,.05,e?.4:.08,i+11.06,i+11.06+t);S(n,`#2f8fc4`,r+.02,0,.12,.9,i+8.1,i+9.1),S(n,`#a83a35`,r+.02,0,.14,2.9,i+7,i+7.45);for(let t of[-1,1]){for(let[a,o]of[[1.2,2.9],[4.7,6.4]])ee(n,r,t*3.5,1.1,i+a,i+o,P,!1,e);ee(n,r,t*.95,.95,i+4,i+6.4,tk,!1,e),S(n,tk,r+.7,t*1.9,.25,.25,i-.5,i+3.4),S(n,tk,r+2.6,t*5.2,.12,6.4,i+.55,i+.75),S(n,tk,r+2.6,t*5.2,.12,6.4,i+.1,i+.25);for(let e=0;e<12;e++)S(n,tk,r+2.6,t*(2.2+e*.55),.08,.2,i-.4,i+1);S(n,tk,r+2.2,t*6.6,.16,.16,i,i+11)}S(n,e,r,0,.2,2.1,i,i+2.7),S(n,tk,r+.7,0,1.7,4.4,i+3.3,i+3.6);for(let t=-4;t<=4;t++)S(n,e,r+1.5,t*.52,.07,.07,i+3.6,i+4.4);S(n,e,r+1.5,0,.09,4.4,i+4.4,i+4.5),N(n,r,t,i,1.2,2.9,P,e),N(n,r,t,i,4.7,6.4,P,e);let s=C(n,r-1.75,0,.32,8);x(`#c98d2b`,s,i+15,i+15.7);for(let e=0;e<4;e++)u(`#3f7d3a`,_(s[e*2],i+15.7),_(s[(e*2+3)%8],i+15.7),_(n(r-1.75,0),i+16.4));p(`Philipsburg Courthouse`,2200)}function ne(){let e=11.2,{at:t,L:n,y:r}=j([[6509.8,1817.6],[6504.2,1837.6],e],5.6,10.2,`#96694a`,`#837a6e`,tk);M(t,n-1.3,1.9,r+9,r+12.2,r+15.2,`#e9e4d8`,`#9a7250`,tk),S(t,ok,n-.32,0,.1,.8,r+10.4,r+11.7),S(t,tk,n-1.3,0,.1,.1,r+15,r+16.6),S(t,tk,n-1.3,0,.1,.75,r+15.9,r+16.05);for(let e of[-1,1])ee(t,n,e*3.7,1.15,r+3.3,r+5,P,!0,tk),ee(t,n,e*3.7,1.2,r+.9,r+2.3,P,!1,tk);ee(t,n,0,1.6,r+4,r+5.6,P,!0,tk),S(t,tk,n+.05,0,.2,2,r,r+2.5),S(t,tk,n+1.1,0,2.2,3.8,r+2.9,r+3.15);for(let e of[-1,1])S(t,tk,n+2,e*1.7,.18,.18,r-.5,r+2.9);for(let e=0;e<4;e++)S(t,nk,n+2.3+e*.35,0,.35,3.4,r-1,r-.1-e*.18);for(let e=-13;e<=13;e++)Math.abs(e)>2&&S(t,tk,n+5,e*.5,.08,.22,r-1.2,r+.5);N(t,n,e,r,1.4,4,P,tk,3.4),p(`Methodist Church`,2e3)}function re(){let e=`#efe2b2`,t=`#b8534b`,n=`#a04a42`,i=13.3,{at:a,L:o,y:s}=j([[2639.4,-3149.4],[2628.9,-3125.4],i],6.6,10.4,e,t,t);for(let c of[-1,1]){let l=c*i/2,u=c*13.75,f=Math.min(r(...a(7,u)),r(...a(19,u)))-1;for(let t of[7.1,19.2])d(e,_(a(t,l),f),_(a(t,u),f),_(a(t,u),s+4.3),_(a(t,l),s+6));v(e,a(7.1,u),a(19.2,u),f,s+4.3),d(t,_(a(6.7,l),s+6.1),_(a(19.6,l),s+6.1),_(a(19.6,u+c*.4),s+4.3),_(a(6.7,u+c*.4),s+4.3));for(let e of[9.6,13.15,16.7])S(a,tk,e,u,1.5,.12,s+.9,s+3.3),S(a,n,e,u,1.25,.2,s+1,s+3.2);ee(a,o,c*4.2,1.2,s+1.6,s+3.8,n,!0),h(a(13,u),7,s+6)}M(a,13.15,4.6,s+8,s+14,s+15.4,e,t,tk);for(let e of[-1,1])for(let t of[-.9,.9])S(a,ok,13.15+t,e*2.3,.9,.1,s+11.4,s+13),S(a,ok,13.15+e*2.3,t,.1,.9,s+11.4,s+13);ee(a,o,0,2.2,s,s+3.1,`#3a2c28`,!0),S(a,`#59646a`,o+.1,0,.14,5,s+5.6,s+6.2);let c=Array.from({length:12},(e,t)=>[a(o+.12,.7*Math.cos(t*Math.PI/6)),s+7.9+.7*Math.sin(t*Math.PI/6)]);for(let e=0;e<12;e++)u(`#f4f1e6`,_(a(o+.12,0),s+7.9),_(...c[e]),_(...c[(e+1)%12]));S(a,tk,o,0,.14,.14,s+10.4,s+12),S(a,tk,o,0,.14,.9,s+11.3,s+11.45);for(let e=0;e<6;e++)S(a,nk,o+.6+e*.4,0,1.2,5.5-e*.1,s-3,s-.05-e*.17);p(`Église Saint-Martin de Tours`,2200)}function ie(){for(let{loop:e,floorY:t,Htop:r,obb:i}of n.hangars?.value||[]){if(!i){let t=e=>e[0]<-646.8?[-686,-19]:[-604,-32],n=r+.08,i=r+5.6;e.forEach((r,a)=>{let o=e[(a+1)%e.length],s=t(r),c=t(o),l=[[r,o,c,n,n,i]];s[0]!==c[0]&&l.push([r,c,s,n,i,i]);let f=[`#a9b4bc seam`,`#a3aeb6 seam`,`#aeb8bf seam`];for(let[e,t,n,r,i,o]of l)u(f[a%3],_(e,r),_(t,i),_(n,o));let{at:p,length:m}=dk(r,o),h=Math.sign((s[0]-r[0])*(p(0,1)[0]-r[0])+(s[1]-r[1])*(p(0,1)[1]-r[1])),g=([e,t])=>{for(let[n,r,i,a,o,s]of l){let c=(r[1]-i[1])*(n[0]-i[0])+(i[0]-r[0])*(n[1]-i[1]),l=((r[1]-i[1])*(e-i[0])+(i[0]-r[0])*(t-i[1]))/c,u=((i[1]-n[1])*(e-i[0])+(n[0]-i[0])*(t-i[1]))/c;if(l>=0&&u>=0&&l+u<=1)return[e,l*a+u*o+(1-l-u)*s+.09,t]}};for(let e=4.6;e<m-4;e+=9.2)for(let t=3;t<40;t+=7){let n=[g(p(e,h*t)),g(p(e+.92,h*t)),g(p(e+.92,h*(t+3.4))),g(p(e,h*(t+3.4)))];n.every(Boolean)&&d(`#d3dfe0 glass`,...n)}})}e.forEach((n,i)=>{let{at:a,length:o}=dk(n,e[(i+1)%e.length]),s=(e,t,n,r,i,o)=>v(e,a(t,-r),a(t+n,-r),i,o);if(s(`#184257`,0,o,.14,r-1.54,r+.1),s(sk,0,o,.16,r-1.54,r-1.33),s(ak,0,o,.13,t-.5,t+.62),o<16)return;let c=Math.ceil(o/36),l=o/c;for(let e=0;e<c;e++){let n=e*l,i=(l-3)/6;s(ok,n+1,l-2,.24,t,r-1.6),S(a,ak,n+l/2,-.46,l-1,.9,r-1.95,r-1.58,tk);for(let e=0;e<6;e++){let o=n+1.5+i*e,c=.33+.09*Math.abs(e-2.5),l=e%2?`#a4b6bc rib`:`#c2ced1 rib`,u=a(o,-c),f=a(o+i-.12,-c);d(l,_(u,t+.12),_(u,t+2.1),_(f,t+2.1),_(f,t+.12),.5,1,1,.5),v(l,u,f,t+2.1,r-2.05),s(rk,o+.12,i-.35,c+.05,r-4.2,r-3.1),s(ak,o,i-.12,c+.05,t+.12,t+.41)}for(let e=0;e<3;e++)s(e===2?sk:tk,n+1.2+e*.84,.58,.24,r-1.1,r-.22);S(a,`#e6a22b`,n+.75,-.8,.29,.29,t-.2,t+1.35)}})}p(`Airport detail`,1550)}let ae;function F(){for(let[e,t]of w.pools||[])y(`#12586a`,e,t+.05);w.forEach(([e,t,n,r],i)=>{let a=Math.sin(i*12.9898+1)*43758.5453,o=a-Math.floor(a);o<.48||v(o>.93?`#9eaeb9`:o>.77?`#f2cca1`:o>.62?`#d29354`:`#93633f`,e,t,n,r)});let t=e(new g({side:2,transparent:!0,forceSinglePass:!0,blending:2,depthWrite:!1,fog:!1}));t.onBeforeCompile=mn,ae=p(`Maho windows`,2200,t),ae.renderOrder=901}function oe({at:t,dark:n}){let r=e(new et);r.setAttribute(`position`,new o(t,3)),r.setAttribute(`color`,new o(n.flatMap(e=>[0,0,0,e]),4)),r.computeBoundingSphere();let i=new V(r,e(new g({vertexColors:!0,transparent:!0,forceSinglePass:!0,side:2,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));i.name=`Maho shade`,i.userData.range=700,i.renderOrder=1,s.add(i)}let I=!1,se=!1,L=!1,ce=e=>{!I&&(e||i===`sxm`)&&(w=TO({quad:d,panel:v,cap:y,sides:b,slab:x,box:S,tri:u,round:C,mark:h,axis:dk,pen:l,height:It(t.field,r,t.airport.ground),finish:p}),oe(w.shade),I=!0),e&&!se&&(R(),T(),D(),k(Vt.causeway,!0),k(Vt.bascule,!1),A(),te(),ne(),re(),R(),Qt({quad:d,tri:u,box:S,axis:dk,slab:x,hall:j,windows:N,mark:h,height:It(t.field,r,t.airport.ground),finish:p}),se=!0)},R=()=>{l.count()&&p(`Maho details`,260)};function z({x:e,z:t}){let n=w.fine,r=performance.now()+3;if(!(!n?.length||Math.hypot(e+1340,t+20)>420)){for(;n.length&&l.count()<6e4&&performance.now()<r;)n.pop()();(!n.length||l.count()>=6e4)&&R()}}return s.userData.prepare=ce,s.userData.liner=(e,...t)=>{R();let n=[...c];E({length:0,at:(e,t)=>[e,t]},0,0,e,...t),c.clear();for(let[e,t]of n)c.set(e,t);let r=p(`Sailing ship`,9e3);return s.remove(r),r},s.userData.roofAt=(e,t)=>c.get(m(Math.floor(e/16),Math.floor(t/16)))||0,s.userData.update=(e,t,r,a)=>{(r||a>.1)&&ce(r);let o=t>0||!r;o&&!L&&(I||a>.1)&&(R(),ie(),L=!0);let c=n.harbour?.value;c&&ae&&ae.material.color.setScalar(n.lampsOn.value),c&&I&&!ae&&(R(),F());let l=r||t>1;t&&l&&z(e.position);for(let n of s.children){if(n===ae&&!c){n.visible=!1;continue}let a=n.geometry.boundingSphere,u=n.name===`Maho details`?t>0&&l&&(r||i===`sxm`):n.name===`Airport detail`?o:r||i===`sxm`&&n.name.startsWith(`Maho`);n.receiveShadow=s.receiveShadow&&n!==ae,n.geometry.userData.story&&n.geometry.setDrawRange(0,n.userData.count=r?n.userData.all:n.geometry.userData.story),n.castShadow=l&&n.receiveShadow&&!!n.geometry.userData.casting,n.visible=u&&e.position.distanceTo(a.center)<a.radius+n.userData.range*(t?1:.84)}},s}var pk=Math.PI*2,mk=e=>{let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)},hk=[[1250,420],[700,620],[-1330,330],[-1560,330],[-2170,-700],[6350,2060],[5900,2050],[6750,2230],[4750,2520],[2840,1900],[2280,-2900],[2010,-3250],[300,-2330],[3180,-5650],[5150,-6750],[5560,-7080],[7e3,-8250],[9150,-7050],[9480,-5700],[9320,-4720],[10230,-2050],[9700,-210],[900,-700],[1480,-860],[-3150,-900],[-2740,-3380]],gk=[[-2350,640],[-900,1350],[1500,2650],[3450,2700],[5050,4500],[4300,-7750],[2100,-6500],[2700,-8300],[6400,-9300],[10700,-5900],[11300,-3300],[-4300,-900]];function _k(e){let n=[],r=[],i=[],a=new J,s=(e,t)=>(n.push(...e),a.set(t),r.push(a.r,a.g,a.b),n.length/3-1),c=(e,t,r)=>{let a=n.length/3,o=e.length;e.forEach(([e,n,i,a],c)=>{for(let l=0;l<t;l++){let u=(l+.5)/t*pk,d=Math.sin(u);s([i*Math.cos(u),n+a*d,e],r(d,c/(o-1),e))}});for(let e=0;e<o-1;e++)for(let n=0;n<t;n++){let r=a+e*t+n,o=a+e*t+(n+1)%t;i.push(r,o,r+t,o,o+t,r+t)}},l=(e,t,r,a)=>{let o=[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length),c=[-1,1].map(e=>s(o.map((t,n)=>t+(n===a?e*r:0)),t)),l=n.length/3;for(let n of e)s(n,t);e.forEach((t,n)=>{let r=l+n,a=l+(n+1)%e.length;i.push(c[0],a,r,c[1],r,a)})};if(e===`dolphin`){c([[-1.24,0,.03,.05],[-1.05,.01,.05,.095],[-.8,.02,.1,.145],[-.45,.03,.175,.21],[-.05,.04,.225,.255],[.3,.04,.23,.26],[.6,.035,.205,.23],[.84,.03,.165,.185],[.98,.025,.125,.15],[1.07,.005,.075,.085],[1.13,-.02,.048,.045],[1.25,-.03,.036,.032],[1.31,-.033,.012,.012]],12,(e,t,n)=>e>.55?`#4a5a68`:e>.05?`#6f8290`:e>-.45?`#9db0ba`:`#dfe6e4`),l([[0,.26,.16],[0,.4,.02],[0,.53,-.14],[0,.545,-.21],[0,.42,-.2],[0,.27,-.24]],`#43525f`,.028,0);for(let e of[-1,1]){l([[e*.17,-.08,.56],[e*.34,-.2,.42],[e*.46,-.28,.2],[e*.45,-.27,.15],[e*.3,-.18,.24],[e*.17,-.1,.36]],`#4a5a68`,.02,1),l([[0,0,-1.12],[e*.16,0,-1.18],[e*.34,0,-1.36],[e*.36,0,-1.43],[e*.17,0,-1.36],[0,0,-1.31]],`#43525f`,.022,1);let t=[e*.152,-.012,.9];l([[t[0],t[1]+.016,t[2]],[t[0],t[1],t[2]+.02],[t[0],t[1]-.016,t[2]],[t[0],t[1],t[2]-.02]],`#101418`,.012,0)}}else{c([[-.17,0,.009,.02],[-.13,0,.016,.026],[-.05,0,.034,.05],[.05,0,.042,.058],[.13,0,.038,.048],[.19,-.002,.024,.03],[.215,-.004,.008,.012]],8,(e,t)=>e>.5?`#48707a`:e>-.3?`#c4d2d3`:`#f2f3ee`),l([[0,0,-.155],[0,.07,-.255],[0,.052,-.24],[0,0,-.2],[0,-.052,-.24],[0,-.07,-.255]],`#8a9c94`,.004,0),l([[0,.05,.05],[0,.1,.015],[0,.05,0]],`#7f938e`,.003,0),l([[0,.044,-.05],[0,.085,-.085],[0,.034,-.1]],`#7f938e`,.003,0),l([[0,-.045,-.04],[0,-.08,-.08],[0,-.032,-.09]],`#c9cfc4`,.003,0);for(let e of[-1,1])l([[e*.036,.005,.12],[e*.085,0,.06],[e*.04,-.01,.085]],`#c9cfc4`,.003,1),l([[e*.027,.008,.186],[e*.027,.001,.194],[e*.028,-.006,.186],[e*.03,.001,.178]],`#101418`,.004,0)}let u=new t;return u.setAttribute(`position`,new o(n,3)),u.setAttribute(`color`,new o(r,3)),u.setIndex(i),u.computeVertexNormals(),u}var vk=`${sn}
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
  }`,yk=`${vk}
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
  }`,bk=`uniform vec3 keyDir; varying vec3 vN, vTint, vLook; varying float vDeep;
  void main(){
    vec3 n = normalize(vN), look = normalize(vLook); if (!gl_FrontFacing) n = -n;
    vec3 lit = vTint * (vec3(.36, .42, .5) * (.65 + .35 * n.y) + vec3(1., .86, .66) * max(dot(n, keyDir), 0.)) + vec3(1., .95, .85) * .75 * pow(max(dot(reflect(-look, n), keyDir), 0.), 26.) + vec3(.55, .68, .8) * .3 * pow(1. - max(dot(n, look), 0.), 3.);   // wet skin
    float sunk = smoothstep(-.02, .06, vDeep);
    gl_FragColor = vec4(mix(lit, mix(lit * vec3(.3, .7, .75), vec3(.02, .17, .22), .55), sunk), mix(1., .75 * exp(-vDeep * 2.1), sunk));
    #include <colorspace_fragment>
  }`,xk=`${vk}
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
  }`,Sk=`uniform sampler2D noiseMap; varying vec2 vQ; varying float vKind, vAge, vSeed, vDim;
  void main(){
    float r = length(vQ), a;
    if (vKind < .5) {
      float grain = texture2D(noiseMap, vQ * .32 + vSeed).r * .65 + texture2D(noiseMap, vQ * .9 - vSeed).r * .35;
      float patch_ = smoothstep(.95, .1, r) * smoothstep(.36 + .3 * vAge, .62 + .25 * vAge, grain + .22 * (1. - r)), rings = smoothstep(.09, 0., abs(r - .82)) * .4 + smoothstep(.07, 0., abs(r - .55)) * .3;
      a = (patch_ * 1.1 + rings * (1. - vAge)) * (1. - vAge) * smoothstep(0., .04, vAge);
    } else a = vKind > 1.5 ? smoothstep(1., .1, r) * .75 * (1. - vAge) * (1. - vAge) : smoothstep(1., .6, r) * (1. - vAge * vAge);
    gl_FragColor = vec4(mix(vec3(.8, .9, .94), vec3(1.), .5 + .5 * vQ.y * step(.5, vKind)), min(a, 1.) * vDim);
    #include <colorspace_fragment>
  }`;function Ck(e,n,r,i){let a=new O,{offshore:s,sway:c}=n.far;a.name=`Leapers`;let l={school:[],pod:[]};gk.forEach(([e,t],n)=>{if(s(e,t)<190)return;let r=85+30*mk(n),i=[];for(let a=0;a<9;a++)i.push([e,t,r+(a%3-1)*3.6+mk(n*9+a),a*.062+mk(a+n)*.03+n,5.6,7.6+1.7*mk(n*5+a*3),8+3.4*mk(a*7+n),mk(n*31+a),c(e,t)]);l.pod.push({x:e,z:t,spread:r+10,list:i})}),hk.forEach(([e,t],n)=>{if(s(e,t)<22)return;let r=8+6*mk(n+.4),i=[];for(let a=0;a<14;a++)i.push([e,t,3+5*mk(a+n*3.3),mk(n*7.7),2.5+.8*mk(a),4.4+1.6*mk(a*2.2+n),r,(a+.5)/140+mk(n)*.8,c(e,t)]);l.school.push({x:e,z:t,spread:14,list:i})});let u={clock:r.clock,keyDir:r.keyDir,noiseMap:{value:i}},d=(t,n,r,i,o,s)=>{for(let[e,t]of Object.entries({ring:4,beat:4,calm:1}))n.setAttribute(e,new L(new Float32Array(o*t),t));n.instanceCount=0,n.boundingSphere=new K(new Z,1);let c=new V(e(n),e(new k({uniforms:{...u,reach:{value:s}},vertexShader:r,fragmentShader:i,side:2,transparent:!0,forceSinglePass:!0,...t===`splashes`?{depthWrite:!1}:Ft})));return c.name=t,c.visible=c.matrixAutoUpdate=!1,a.add(c),c},f={pod:1100,school:300},p=new t,m=[],h=[];for(let e of[0,1])for(let[t,n]of[[0,1],[2,e?16:7],[1,e?16:7]])for(let r=0;r<n;r++)for(let[n,i]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])m.push(n,i,0),h.push(t,mk(r*3.1+t*17+e*5),e);p.setAttribute(`position`,new o(m,3)),p.setAttribute(`bit`,new o(h,3));let g={school:d(`mullet`,_k(`mullet`),yk,bk,42,f.school),pod:d(`dolphin pods`,_k(`dolphin`),yk,bk,18,f.pod)},_=d(`splashes`,p,xk,Sk,60,f.pod);_.renderOrder=1;let v=new Z(1e9,0,0),y=(e,t,n)=>{let{ring:r,beat:i,calm:a}=e.attributes;r.setXYZW(t,n[0],n[1],n[2],n[3]),i.setXYZW(t,n[4],n[5],n[6],n[7]),a.setX(t,n[8])};return a.userData.update=(e,t)=>{a.visible=t;let n=e.position;if(!t||v.distanceToSquared(n)<900)return;v.copy(n);let r=0;for(let e of[`pod`,`school`]){let t=g[e].geometry,i=t.boundingSphere,a=l[e].map(e=>[Math.hypot(e.x-n.x,e.z-n.z,n.y)-e.spread,e]).filter(([t])=>t<f[e]).sort((e,t)=>e[0]-t[0]).slice(0,e===`pod`?2:3),o=0;for(let[,e]of a)for(let n of e.list)y(t,o++,n),y(p,r++,n);if(t.instanceCount=o,g[e].visible=o>0,o){i.center.set(a[0][1].x,0,a[0][1].z),i.radius=a.length>1?4e3:a[0][1].spread+12;for(let e of[`ring`,`beat`,`calm`])t.attributes[e].needsUpdate=!0}}p.instanceCount=r,_.visible=r>0,p.boundingSphere.radius=1e5;for(let e of[`ring`,`beat`,`calm`])p.attributes[e].needsUpdate=!0},a}function wk(e,t,n){let r=e(new k({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{noiseMap:{value:t},depth:{value:0},travel:{value:0},aspect:{value:1},ahead:{value:new ot(.5,.5)},fold:{value:new J},lit:{value:new J}},vertexShader:`varying vec2 vUv;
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
      }`})),i=new V(e(new C(2,2)),r);return i.frustumCulled=!1,i.renderOrder=910,i}var Tk=Math.PI/180,Ek=-.48,Dk=(e,...t)=>e.roundRect?e.roundRect(...t):e.rect(...t.slice(0,4)),Ok=[[-128,.05],[-88,.045],[-50,.036],[0,.026],[50,.036],[88,.045],[128,.05]],kk=(e,t,n,r)=>i=>{let a=i*Tk;return[e*Math.sin(a),t-n*(1-Math.cos(a)),-r*Math.cos(a)]},Ak=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),jk=e=>t=>{let n=1;for(;n<Ok.length-1&&t>Ok[n][0];)n++;let r=Ok[n-1][0],i=Ok[n][0];return Ak(e(r),e(i),(t-r)/(i-r))},Mk=jk(kk(1.34,-.2,.05,1.5)),Nk=jk(kk(1.06,.47,.03,1.02)),Pk={sxm:{posts:Ok,sill:Mk,glass:-.23,bend:.1,tint:{TRIM:`#8d9499`,FRAME:`#565d61`,PAD:`#2f3437`},lip:[[-.225,-1.02],[-.231,-.93],[-.243,-.895],[-.262,-.878],[-.286,-.876],[-.306,-.888],[-.314,-.915]]},sfg:{posts:Ok.map(([e,t])=>[e,e?t*1.2:.05]),sill:jk(kk(1.34,-.265,.05,1.5)),glass:-.295,bend:.035,tint:{TRIM:`#a39c8d`,FRAME:`#6a665d`,PAD:`#33302b`},lip:[[-.268,-1.02],[-.27,-.92],[-.274,-.886],[-.283,-.872],[-.297,-.87],[-.308,-.88],[-.314,-.915]]}},Fk=`#0a0d0f`,Ik=`#ffc72c`,Lk=`#58d68d`,Rk=`#eef2f3`,zk=`#7b868c`,Bk=`#7fdcea`,Vk=2048,Hk=768,Uk=384,Wk=(e,t,n=600)=>{e.font=`${n} ${t}px Geist, system-ui, sans-serif`},Gk=(e,t,n,...r)=>{e.strokeStyle=t,e.lineWidth=n,e.beginPath();for(let t=0;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()},Kk=(e,t,n,r,i,a,o=`center`,s=700)=>{Wk(e,a,s),e.fillStyle=i,e.textAlign=o,e.fillText(t,n,r)};function qk(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);t.width=Vk,t.height=Hk,n.fillStyle=`#363b3e`,n.fillRect(0,0,Vk,Hk);let r=n.createLinearGradient(0,0,0,430);r.addColorStop(0,`#2c3134`),r.addColorStop(.25,`#4a5054`),r.addColorStop(1,`#3d4346`),n.fillStyle=r,n.fillRect(0,0,Vk,430);for(let e of[.5,412,846,1200,1634,2047])Gk(n,`#23282a`,3,e,0,e,430);for(let[e,t]of Yk){let t=(e+1.02)/2.04*Vk;n.fillStyle=`#15181a`,n.beginPath(),Dk(n,t-15,40,331.1764705882353,336,20),n.fill(),n.strokeStyle=`#6b7377`,n.lineWidth=2.5,n.stroke();for(let e=0;e<5;e++)n.fillStyle=`#2b3033`,n.fillRect(t+24+e*223.1764705882353/4,382,30,15)}for(let[e,t]of[[424,18],[838,18],[1212,18],[1624,18],[424,412],[1624,412],[18,18],[2030,18]])n.fillStyle=`#1b1f21`,n.beginPath(),n.arc(e,t,7,0,7),n.fill(),Gk(n,`#7d868a`,2,e-4,t-4,e+4,t+4);Kk(n,`CAPT`,90,416,`#aeb8bc`,17),Kk(n,`F/O`,1958,416,`#aeb8bc`,17),Kk(n,`GEAR`,1022,408,`#c9d0d3`,18),n.fillStyle=`#23282b`,n.fillRect(0,436,Vk,130),n.fillStyle=`#3e4549`,n.beginPath(),Dk(n,330,444,1388,112,14),n.fill(),Jk[e].forEach(([e],t)=>{let r=380+t*336;Kk(n,e,r,468,`#c9d0d3`,19,`left`),n.fillStyle=`#060809`,n.beginPath(),Dk(n,r,478,158,62,5),n.fill();for(let e of[0,1])n.fillStyle=`#191d1f`,n.fillRect(r+252,474+e*38,42,30),n.fillStyle=(t+e)%3?`#4d575b`:Lk,n.fillRect(r+260,482+e*38,26,4)}),n.fillStyle=`#4a5155`,n.fillRect(0,570,Vk,198);for(let e=0;e<3;e++)for(let t=0;t<27;t++){let r=22+t*75,i=588+e*60,a=(e*7+t*5)%11;t%7==6?Gk(n,`#2b3033`,5,r+24,i-10,r+24,i+50):a===3?(n.fillStyle=`#14181a`,n.beginPath(),n.arc(r+24,i+22,19,0,7),n.fill(),Gk(n,`#e3e8ea`,5,r+24,i+22,r+24+13*Math.sin(t),i+22-13*Math.cos(t))):(n.fillStyle=`#1d2123`,n.fillRect(r+2,i,44,42),n.fillStyle=`#dfe5e7`,n.fillRect(r+8,i-7,32,3),(a===1||a===6)&&(n.fillStyle=a===1?Lk:Ik,n.fillRect(r+9,i+27,30,6)))}let i=new Le(t);return i.colorSpace=pe,i.minFilter=Ve,i.anisotropy=8,i}var Jk={sxm:[[`SPD`,`140`],[`HDG`,`095`],[`ALT`,`2000`],[`V/S`,`-700`]],sfg:[[`SPD`,`85`],[`HDG`,`120`],[`ALT`,`1500`],[`V/S`,`-500`]]},Yk=[[-.86,0],[-.52,1],[-.15,2],[.22,1],[.56,0]],Xk=64;function Zk(e,t,n){let r=document.createElement(`canvas`),i=r.getContext(`2d`),a=Uk;r.width=a*3,r.height=448;let o=e.island.texture,s=document.createElement(`canvas`),c=s.getContext(`2d`,{willReadFrequently:!0});s.width=640,s.height=Math.round(640*(o.z1-o.z0)/(o.x1-o.x0)),c.drawImage(e.satellite.image,0,0,s.width,s.height),c.globalCompositeOperation=`multiply`,c.fillStyle=`#a4c9dc`,c.fillRect(0,0,s.width,s.height);let l=`rgb(${[...c.getImageData(2,2,1,1).data].slice(0,3)})`,u=new Le(r);u.colorSpace=pe,u.minFilter=tt,u.generateMipmaps=!1;let d=(e,t,n,r,o,s)=>{i.save(),i.beginPath(),i.rect(e,34,t,316),i.clip(),i.fillStyle=`#20272bd9`,i.fillRect(e,34,t,316);let c=Math.floor(n/r)-4;for(let l=0;l<10;l++){let u=(c+l)*r,d=a/2-(u-n)/r*46;u<0||(Gk(i,Rk,2,o>0?e:e+t-9,d,o>0?e+9:e+t,d),s&&l%2!=0||Kk(i,String(u),o>0?e+t-5:e+t-14,d+7,Rk,19,`right`,600))}i.restore(),i.fillStyle=Fk,i.fillRect(e-2,a/2-21,t+4,42),i.strokeStyle=Ik,i.lineWidth=2.5,i.strokeRect(e-2,a/2-21,t+4,42),Kk(i,String(Math.round(n/(s?10:1))*(s?10:1)),e+t-5,201,Lk,25,`right`)};return u.userData.draw=e=>{let r=a*.47,c=a/2,f=a*.27;i.fillStyle=Fk,i.fillRect(0,0,a*3,a),i.save(),i.beginPath(),Dk(i,76.79999999999998,c-f*1.18,f*2,f*2.36,26),i.clip(),i.translate(r,c),i.rotate(e.roll),i.translate(0,e.pitch/Tk*34/10),i.fillStyle=`#2b86c8`,i.fillRect(-384,-768,a*2,a*2),i.fillStyle=`#84552a`,i.fillRect(-384,0,a*2,a*2),Gk(i,Rk,3,-384,0,a,0);for(let e=-4;e<=4;e++)if(e){let t=e%2?20:38;Gk(i,Rk,2,-t,e*34/2*-1,t,e*34/2*-1)}i.restore(),Gk(i,Ik,7,106.47999999999999,c,150.48,c,150.48,204),Gk(i,Ik,7,254.48,c,210.48,c,210.48,204),i.fillStyle=Ik,i.fillRect(176.48,188,8,8);for(let e of[-45,-30,-20,-10,0,10,20,30,45]){let t=Math.sin(e*Tk),n=-Math.cos(e*Tk);Gk(i,Rk,2,r+t*f*1.22,c+n*f*1.22,r+t*f*1.32,c+n*f*1.32)}i.save(),i.translate(r,c),i.rotate(e.roll),i.fillStyle=Ik,i.beginPath(),i.moveTo(0,-124.416),i.lineTo(-8,-110.416),i.lineTo(8,-110.416),i.fill(),i.restore(),d(6,62,e.kt,20,-1),d(300,78,e.ft,100,1,!0);let p=(Math.round(e.heading/Tk)%360+360)%360;Kk(i,String(p).padStart(3,`0`),r,374,Lk,25),Kk(i,`FD`,r,24,Lk,18),i.save(),i.beginPath(),i.rect(a,0,a,a),i.clip(),i.translate(a*1.5,a*.78);let m=a*.66/e.reach,h=s.width/(o.x1-o.x0);i.fillStyle=l,i.fillRect(-384,-384,a*2,a*2),i.save(),i.rotate(-e.heading),i.scale(m/h,m/h),i.drawImage(s,-(e.x-o.x0)*h,-(e.z-o.z0)*h),i.restore(),i.fillStyle=`#04121a66`,i.fillRect(-384,-384,a*2,a*2);for(let e of[.33,.66])i.strokeStyle=`#eef2f388`,i.lineWidth=1.5,i.setLineDash([5,7]),i.beginPath(),i.arc(0,0,a*e,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.setLineDash([]);for(let t=0;t<360;t+=10){let n=t*Tk-e.heading,r=Math.sin(n),o=-Math.cos(n);o>-.35||(Gk(i,Rk,t%30?1.5:3,r*a*.66,o*a*.66,r*a*(t%30?.645:.63),o*a*(t%30?.645:.63)),t%30==0&&Kk(i,t%90?String(t/10):`NESW`[t/90],r*a*.59,o*a*.59+6,t%90?Rk:Ik,18))}i.fillStyle=Ik,i.beginPath(),i.moveTo(0,-17),i.lineTo(-12,12),i.lineTo(0,6),i.lineTo(12,12),i.fill(),i.restore(),Kk(i,`GS ${Math.round(e.kt)}`,396,26,Lk,19,`left`),Kk(i,`${Math.round(e.reach/1852)} NM`,a*2-12,26,Bk,19,`right`);for(let n of[0,1]){let r=a*2+a*(.28+n*.44),o=a*.27,s=a*.145,c=.21+.75*e.power+n*.004,l=Math.PI*(.8+1.3*c);i.strokeStyle=zk,i.lineWidth=4,i.beginPath(),i.arc(r,o,s,Math.PI*.8,Math.PI*2.1),i.stroke(),i.strokeStyle=`#e4573d`,i.beginPath(),i.arc(r,o,s,Math.PI*2.04,Math.PI*2.1),i.stroke(),i.strokeStyle=Lk,i.lineWidth=6,i.beginPath(),i.arc(r,o,s,Math.PI*.8,l),i.stroke(),Gk(i,Rk,4,r,o,r+Math.cos(l)*s,o+Math.sin(l)*s),Kk(i,(c*100).toFixed(1),r,183.36,Lk,25);let u=380+Math.round(330*e.power+n*4);t&&Kk(i,String(Math.round(76+20*e.power+n*.3)),r,a*.565,Lk,21),Kk(i,String(u),r,a*.66,Lk,25),i.fillStyle=`#273036`,i.fillRect(r-50,a*.69,100,9),i.fillStyle=Lk,i.fillRect(r-50,a*.69,u/8,9)}Kk(i,t?`TRQ`:`N1`,a*2.5,a*.3,Rk,19),t&&Kk(i,`PROP`,a*2.5,a*.565,Rk,19),Kk(i,t?`ITT`:`EGT`,a*2.5,a*.66,Rk,19),Gk(i,`#2d373c`,2,784,a*.77,a*3-16,a*.77);let g=e.gear>.5;for(let[e,t]of[[0,.3],[1,.5],[2,.7]])i.strokeStyle=g?Lk:zk,i.lineWidth=3,i.strokeRect(a*(2+t)-27,a*(e===1?.8:.855),54,30),Kk(i,g?`DN`:`UP`,a*(2+t),a*(e===1?.8:.855)+23,g?Lk:zk,20);let _=e.climb===void 0?n.map(e=>e[1]):[Math.round(e.kt),String(p).padStart(3,`0`),Math.round(e.ft/10)*10,Math.round(e.climb/50)*50];i.fillStyle=`#060809`,i.fillRect(0,a,a*3,Xk),_.forEach((e,t)=>Kk(i,String(e),a*.75*(t+1)-18,433,`#ffb347`,48,`right`)),u.needsUpdate=!0},u}var Qk=`attribute vec3 tone; attribute float open; varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 at;
  void main(){ vP = position + at; vN = normal; vTone = tone; vOpen = open; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,$k=`varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 sun; uniform float day, fade; uniform sampler2D map;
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
      c += vec3(.55, .6, .62) * smoothstep(.02, .0, abs(vUv.y * 1.2 + fract(vUv.x * 3.) * .5 - 1.35) - .05) * .035 * day;   // the window mirrored in the glass
    #else
      float sky = .72 + .75 * max(n.y, 0.) + .3 * max(-n.z, 0.) + .2 * max(n.z, 0.);
      float grain = fract(sin(dot(floor(vP * 900.), vec3(12.99, 78.23, 37.72))) * 43758.5) - .5;
      vec3 c = tone * (vec3(.92, .98, 1.05) * sky * vOpen * day + vec3(2.6, 2.35, 1.95) * shine(vP, n) * day * day + (vec3(.3, .33, .3) + vec3(1., .74, .46) * smoothstep(-.31, -.37, vP.y) * smoothstep(-.9, -.4, vP.y) * step(vP.z, -.7)) * (1. - day)) * (1. + grain * .05);
      #ifdef PRINT
        c += tone * (1. - day) * .5;   // the lettering is lit from behind at night
      #endif
    #endif
    gl_FragColor = vec4(c, fade);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function eA(e,t,n){let r=new O,i={sun:{value:new Z(.4,.5,-.7)},day:{value:1},fade:{value:1}},a=new Z,s=new Z,c=new Z,l=new J,u=Pk[n],{sill:d}=u,f=(t,n,r=new Z)=>e(new k({uniforms:{...i,map:{value:n},at:{value:r}},defines:{...t,GLASS:u.glass.toFixed(3),MIDDLE:(u.posts[3][1]*80).toFixed(2)},vertexShader:Qk,fragmentShader:$k,transparent:!0,side:2,forceSinglePass:!0})),p=(t,n)=>{let i=[],u=[],d=[],f=[],p=[];return{quad(e,t,n,r,o,m=[0,0,0,0],h){c.crossVectors(a.fromArray(r).sub(s.fromArray(t)).clone(),a.fromArray(o).sub(s.fromArray(n))).normalize(),l.set(e);for(let[e,a]of[[t,0],[n,1],[r,2],[t,0],[r,2],[o,3]])i.push(...e),u.push(c.x,c.y,c.z),d.push(l.r,l.g,l.b),f.push(1-.8*m[a]),p.push(...h?h[a]:[0,0])},shape(e,t,n,r,o,s=0,m=0,h=.1){let g=t.index?t.toNonIndexed():t,_=g.attributes.position,v=g.attributes.normal,y=new Tt().makeRotationZ(m).multiply(new Tt().makeRotationX(s)).setPosition(n,r,o);l.set(e);for(let e=0;e<_.count;e++)a.fromBufferAttribute(_,e).applyMatrix4(y),c.fromBufferAttribute(v,e).transformDirection(y),i.push(a.x,a.y,a.z),u.push(c.x,c.y,c.z),d.push(l.r,l.g,l.b),f.push(1-h),p.push(0,0);t.dispose(),g!==t&&g.dispose()},mesh(a=r){let s=e(new et);for(let[e,t,n]of[[`position`,i,3],[`normal`,u,3],[`tone`,d,3],[`open`,f,1],[`uv`,p,2]])s.setAttribute(e,new o(t,n));let c=new V(s,n);return c.renderOrder=t,c.frustumCulled=!1,c.onBeforeRender=e=>e.getContext().depthRange(0,.04),c.onAfterRender=e=>e.getContext().depthRange(0,1),a.add(c),c}}},h=p(2e3,f({})),{TRIM:g,FRAME:_,PAD:v}=u.tint,y=`#101315`,b=e=>u.bend*(e/1.1)**2,x=u.lip,S=x[0][0],C=e=>x.map(([t,n])=>[e,t,n+b(e)]),w=1.09,T=Math.asin(w/1.2)/Tk;for(let e=0;e<64;e++){let t=-128+256*e/64,n=-128+256*(e+1)/64,r=e=>{let t=1.2*Math.sin(e*Tk),n=(Math.abs(e)-T)/(128-T);return n<0?C(t)[0]:[Math.sign(e)*w,S-.03*Math.min(1,n*4),-1.02+b(w)+1.6*n]},i=e=>{let t=d(e);return[t[0]*1.03,t[1]-.035,t[2]*1.03]};h.quad(v,r(t),r(n),i(n),i(t),[0,0,.55,.55]);let a=(e,t,n)=>{let r=Nk(e);return[r[0]*t,r[1]+n,r[2]*t]};h.quad(y,a(t,1.05,-.012),a(n,1.05,-.012),a(n,.985,-.004),a(t,.985,-.004)),h.quad(_,a(t,.985,-.004),a(n,.985,-.004),a(n,.93,.035),a(t,.93,.035),[.1,.1,0,0]),h.quad(g,a(t,.93,.035),a(n,.93,.035),a(n,.74,.1),a(t,.74,.1),[0,0,.35,.35])}for(let[e,t]of u.posts){let n=d(e),r=Nk(e),i=[Math.cos(e*Tk),0,Math.sin(e*Tk)],a=(e,a,o)=>{let s=Ak(n,r,e),c=t*(1+.7*Math.max(0,1-e*4)**2+.5*Math.max(0,e*5-4)**2)*a,l=1-o;return[s[0]*l+i[0]*c,s[1],s[2]*l+i[2]*c]};for(let e=0;e<10;e++){let t=-.12+1.16*e/10,n=-.12+1.16*(e+1)/10,r=e=>.6*Math.max(0,1-e*3.5)**2,i=[r(t),r(t),r(n),r(n)],o=(e,r,o,s,c)=>h.quad(e,a(t,r,o),a(t,s,c),a(n,s,c),a(n,r,o),i);o(y,-1.28,-.02,-1,0),o(_,-1,0,-.82,.05),o(g,-.82,.05,-.62,.066),o(_,-.62,.066,.62,.066),o(g,.62,.066,.82,.05),o(_,.82,.05,1,0),o(y,1,0,1.28,-.02)}}for(let e=0;e<32;e++){let t=C(-1.16+2.32*e/32),n=C(-1.16+2.32*(e+1)/32);for(let e=0;e<x.length-1;e++)h.quad(v,t[e+1],n[e+1],n[e],t[e],e>3?[.75,.75,.2,.2]:[0,0,0,0])}for(let e of[-1,1])for(let t=0;t<6;t++){let n=-1+t*.32,r=n+.32;e*w;let i=e=>S-.03*Math.min(1,(e+1)*2),a=(t,i,a,o,s,c)=>e<0?h.quad(t,[-i,a(r),r],[-i,a(n),n],[-o,s(n),n],[-o,s(r),r],c):h.quad(t,[i,a(n),n],[i,a(r),r],[o,s(r),r],[o,s(n),n],c);a(g,w,()=>-.52,w,i,[.3,.3,.1,.1]),a(v,.9900000000000001,()=>-.55,w,()=>-.52,[0,0,.3,.3]),a(_,.9900000000000001,()=>-1.12,.9900000000000001,()=>-.55,[.75,.75,.25,.25])}h.quad(`#1c2022`,[-1.09,-1.12,-.99],[w,-1.12,-.99],[w,S-.06,-.99],[-1.09,S-.06,-.99],[.6,.6,.6,.6]),h.quad(`#2a2e30`,[-1.2,-1.12,.9],[1.2,-1.12,.9],[1.2,-1.1,-.95],[-1.2,-1.1,-.95],[.3,.3,.8,.8]);let E=(e,t,n,r,i,a,o,s=.5)=>{let c=[s,s,0,0];h.quad(e,[t,r,o],[n,r,o],[n,i,o],[t,i,o],c),h.quad(e,[t,i,o],[n,i,o],[n,i,a],[t,i,a],[0,0,.5,.5]),h.quad(e,[t,r,a],[t,r,o],[t,i,o],[t,i,a],c),h.quad(e,[n,r,o],[n,r,a],[n,i,a],[n,i,o],c)};E(`#596064`,-.2,.2,-1.1,-.74,-.93,.1);for(let e of[-1,1]){let t=(t,n,r,i,a,o,s=.15)=>E(t,...e<0?[-1.09,n-w]:[w-n,w],r,i,a,o,s),n=(t,n,r,i,a)=>h.shape(t,new m(n,n,r,18),e*(w-r/2),i,a,0,Math.PI/2,.05),r=S-.045,i=-.505,a=-.93,o=-.2;for(let e of[r,i])t(_,.012,e-.012,e+.012,a,o);for(let e of[a,o])t(_,.012,i,r,e-.012,e+.012);for(let e of[r,i])for(let r of[a,o])n(`#8f9697`,.0065,.015,e,r),t(`#2a2d2e`,.0158,e-.0012,e+.0012,r-.005,r+.005,0);n(_,.05,.012,-.39,-.83),n(`#15181a`,.04,.02,-.39,-.83),n(`#7d8486`,.015,.03,-.39,-.83);for(let[e,n]of[[-.04,.04],[-.0035,.0035]])t(`#7d8486`,.024,-.39-n,-.39+n,-.83+(n>.01?-.0035:-.04),-.83+(n>.01?.0035:.04),0);t(`#b9b5a8`,.018,-.48,-.335,-.7,-.5),t(`#6f8894`,.028,-.48,-.35,-.66,-.44),t(`#a8945f`,.012,-.48,-.322,-.58,-.41),t(v,.045,-.495,-.4,-.72,-.38,.4),t(_,.049,-.408,-.398,-.725,-.375)}for(let e of[-.085,.085])E(`#0e1112`,e-.012,e+.012,-.745,-.738,-.78,-.5,0);for(let e=0;e<4;e++)for(let t of[-.13,0,.13])E(`#24292b`,t-.055,t+.055,-.742,-.734,-.38+e*.1,-.3+e*.1,0),h.shape(`#c3cacd`,new m(.012,.014,.02,10),t+.03,-.726,-.34+e*.1);if(n===`sfg`)for(let e of[-.032,.032])h.shape(`#9aa2a6`,new m(.008,.008,.17,8),e,-.665,-.6,-.35),h.shape(`#a8332b`,new m(.02,.02,.03,12),e,-.585,-.63,0,Math.PI/2);h.quad(g,[-.8,.57,-.72],[.8,.57,-.72],[.86,.72,.9],[-.86,.72,.9],[.35,.35,.7,.7]);for(let e of[-1,1])h.quad(g,...e<0?[[-.86,.72,.9],[-.8,.57,-.72],[-1.06,.44,.1],[-1.06,.44,.9]]:[[1.06,.44,.9],[1.06,.44,.1],[.8,.57,-.72],[.86,.72,.9]],[.6,.4,.2,.5]);h.quad(`#6d7478`,[1.2,-1.1,.9],[-1.2,-1.1,.9],[-1.06,.72,.9],[1.06,.72,.9],[.8,.8,.6,.6]),Jk[n].forEach((e,t)=>{let n=-1.02+(380+t*336+205)/Vk*2.04;h.shape(`#1a1e20`,new m(.021,.024,.034,16),n,-.348,-.862+b(n),Math.PI/2-.25),h.shape(`#c9d0d3`,new m(.015,.015,.038,12),n,-.348,-.86+b(n),Math.PI/2-.25)}),h.shape(`#1b1f21`,new Se(.03,.05,5,12),0,.39,-1,0,Math.PI/2),h.shape(`#dfe5e7`,new m(.021,.021,.012,14),0,.39,-.968,Math.PI/2),h.shape(`#20272a`,new m(.008,.008,.09,8),.185,-.6,-.87,Math.PI/2-.5),h.shape(`#f0f3f4`,new m(.03,.03,.018,16),.185,-.578,-.83,0,Math.PI/2);let D=h.mesh(),A=p(2001,f({PRINT:``},e(qk(n)))),j=(e,t)=>{let n=t/430;return[e,-.33-.42*n,-.955+.055*n+b(e)*.6]};for(let e=0;e<24;e++){let t=-1.02+2.04*e/24,n=-1.02+2.04*(e+1)/24,r=e/24,i=(e+1)/24;A.quad(`#ffffff`,j(t,430),j(n,430),j(n,0),j(t,0),[.55,.55,.75,.75],[[r,1-430/Hk],[i,1-430/Hk],[i,1],[r,1]]);let a=(e,t)=>[e,-.386+t*.078,-.87+b(e)-t*.018];A.quad(`#ffffff`,a(t,0),a(n,0),a(n,1),a(t,1),[.15,.15,.4,.4],[[r,1-564/Hk],[i,1-564/Hk],[i,1-438/Hk],[r,1-438/Hk]])}A.quad(`#ffffff`,[-.52,.52,-.86],[.52,.52,-.86],[.52,.6,-.5],[-.52,.6,-.5],[.1,.1,.3,.3],[[0,1-574/Hk],[1,1-574/Hk],[1,0],[0,0]]),A.mesh();let M=e(Zk(t,n===`sfg`,Jk[n])),ee=Xk/448,N=p(2002,f({GLOW:``},M));for(let[e,t]of Yk)N.quad(`#ffffff`,...[[e,366],[e+.3,366],[e+.3,50],[e,50]].map(e=>{let t=j(...e);return t[2]+=.006,t}),void 0,[[t/3,ee],[(t+1)/3,ee],[(t+1)/3,1],[t/3,1]]);Jk[n].forEach((e,t)=>{let n=(e,t)=>{let n=-1.02+e/Vk*2.04,r=(564-t)/126;return[n,-.386+r*.078,-.866+b(n)-r*.018]},r=383+t*336,i=r+152;N.quad(`#ffffff`,n(r,537),n(i,537),n(i,481),n(r,481),void 0,[[t/4,0],[(t+1)/4,0],[(t+1)/4,ee],[t/4,ee]])}),N.mesh();let P=(e,t,n,i)=>{let a=new O;a.position.set(e,t,n),r.add(a);let o=p(2003,f({},null,new Z(e,t,n)));return i(o),o.mesh(a),a},te=e=>P(e,-.63,-.62,e=>{let t=`#23282b`;e.shape(t,new Se(.03,.16,6,14),0,0,0,0,Math.PI/2),e.shape(`#3a4145`,new m(.052,.052,.036,20),0,0,.012,Math.PI/2),e.shape(`#c9d0d3`,new m(.018,.018,.042,16),0,0,.012,Math.PI/2);for(let n of[-1,1])e.shape(t,new Se(.024,.13,6,14),n*.135,.06,0,0,n*-.22),e.shape(t,new Se(.021,.05,6,12),n*.128,.15,.006,.2,n*.75),e.shape(`#e4573d`,new m(.008,.008,.012,10),n*.15,.125,.024,Math.PI/2);e.shape(`#30363a`,new m(.03,.036,.55,14),0,-.28,-.05,.16,0,.5)}),ne=[te(Ek),te(.48)],re=P(0,-.9,-.64,e=>{for(let t of[-.085,.085])e.shape(`#9aa2a6`,new m(.011,.011,.28,10),t,.15,0),e.shape(`#e6e2d6`,new Se(.024,.07,6,14),t,.3,0,0,Math.PI/2)});r.position.x=.48;let ie=new O().add(r);return ie.visible=!1,Object.assign(ie.userData,{seat:Ek,body:D,fade(e){i.fade.value=e},day(e){i.day.value=e},light(e,t){i.sun.value.copy(e).applyQuaternion(t.clone().invert())},hands(e,t,n){for(let n of ne)n.rotation.z=-e*.9,n.position.z=-.62+t*.05;re.rotation.x=.5-n*.95},draw:M.userData.draw}),ie.userData.hands(0,0,.3),ie.userData.draw({kt:0,ft:0,heading:0,pitch:0,roll:0,x:0,z:0,power:0,gear:1,reach:11e3}),ie}var tA=18.05*Math.PI/180,nA=1.5;function rA(e,t,n=new Z){let r=(nA-e)*Math.PI/12,i=t*Math.PI/180,a=Math.sin(tA)*Math.sin(i)+Math.cos(tA)*Math.cos(i)*Math.cos(r);return n.set(-Math.cos(i)*Math.sin(r),a,-(Math.cos(tA)*Math.sin(i)-Math.sin(tA)*Math.cos(i)*Math.cos(r)))}var iA=rA(12.857,27.13),aA=[6.752,-16.72,-1.46,0,6.399,-52.7,-.74,1,5.278,46,.08,2,5.242,-8.2,.13,0,7.655,5.22,.34,1,5.919,7.41,.5,3,1.629,-57.24,.46,0,4.599,16.51,.86,3,7.755,28.03,1.14,3,7.577,31.89,1.58,0,5.419,6.35,1.64,0,5.438,28.61,1.65,0,5.604,-1.2,1.69,0,5.679,-1.94,1.77,0,5.533,-.3,2.23,0,5.796,-9.67,2.09,0,5.586,-5.91,2.77,0,5.585,9.93,3.33,0,3.405,49.86,1.79,2,6.378,-17.96,1.98,0,6.977,-28.97,1.5,0,7.14,-26.39,1.84,2,6.629,16.4,1.93,0,5.995,44.95,1.9,0,22.961,-29.62,1.16,1,20.69,45.28,1.25,0,19.846,8.87,.77,1,22.137,-46.96,1.74,0,22.711,-46.88,2.1,3,.438,-42.31,2.4,3,.727,-17.99,2.04,2,2.12,23.46,2,3,1.911,20.81,2.64,1,.14,29.09,2.06,0,1.162,35.62,2.05,3,2.065,42.33,2.1,3,.22,15.18,2.83,0,23.079,15.21,2.49,0,23.063,28.08,2.42,3,21.736,9.88,2.4,3,.153,59.15,2.27,1,.675,56.54,2.23,3,.945,60.72,2.47,0,1.43,60.24,2.68,1,1.907,63.67,3.37,0,2.53,89.26,1.98,2,3.136,40.96,2.12,0,3.715,47.79,3,0,3.08,53.51,2.93,2,3.964,40.01,2.89,0,3.902,31.88,2.85,0,3.791,24.11,2.87,0,3.755,24.11,3.7,0,3.763,24.37,3.87,0,3.819,24.05,3.63,0,3.772,23.95,4.1,0,3.747,24.29,4.3,0,4.33,15.63,3.65,2,4.382,17.54,3.76,2,4.477,19.18,3.53,2,4.478,15.87,3.4,1,5.627,21.14,3,0,3.038,4.09,2.53,3,2.722,3.24,3.47,1,2.971,-40.3,2.88,1,5.13,-5.09,2.79,1,3.967,-13.51,2.95,3,5.545,-17.82,2.58,1,5.471,-20.76,2.84,2,5.661,-34.07,2.64,0,5.849,-35.77,3.12,3,21.784,-16.13,2.81,1,21.526,-5.57,2.87,2,22.096,-.32,2.94,2,20.37,40.26,2.2,1,20.77,33.97,2.46,3,19.749,45.13,2.87,0,21.31,62.59,2.44,1,1.859,-61.57,2.86,1,.429,-77.25,2.8,2,.436,-63,2.86,2,2.327,49.23,4.2,1,5.278,2.86,3.2,1,4.949,33.17,2.69,3,5.992,37.21,2.62,0,6.248,22.51,3.28,3,6.383,22.51,2.88,3,6.732,25.13,3,2,1.395,-8.18,3.6,3,1.14,-10.18,3.45,3],oA=[[.76,.86,1],[.95,.97,1],[1,.93,.76],[1,.78,.55]];function sA(e,t){let n=[],r=[],i=[],a=new Z,o=(e,t)=>{if(a.y<.015)return;n.push(a.x*2e4,a.y*2e4,a.z*2e4);let o=Math.min(1,1.25*10**(-.16*e));r.push(...oA[t].map(e=>e*o)),i.push(Math.max(1.9,5.4-.95*e))};for(let e=0;e<aA.length;e+=4)rA(aA[e],aA[e+1],a),o(aA[e+2],aA[e+3]);for(let n=0,r=0;r<e&&n<e*6;n++){let e=t(n+5e3)*6.2832,i=t(n+7e3),s=Math.sqrt(1-i*i);a.set(Math.cos(e)*s,i,Math.sin(e)*s),t(n+3e3)>.22+.78*Math.exp(-7*a.dot(iA)**2)||(r++,o(3.3+2.6*Math.sqrt(t(n+9e3)),[0,1,1,2,3][Math.floor(t(n+4e3)*5)]))}return{at:n,tint:r,size:i}}var cA=`attribute vec3 tint; attribute float size; uniform float scale, lift, lampsOn; varying vec3 vTint; varying float vSoft;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    float far = max(-mv.z, 1.), px = size * scale / far;
    gl_PointSize = clamp(px, 1.6, 30.);
    vSoft = smoothstep(2., 9., gl_PointSize);
    vTint = tint * lampsOn * min(1., .45 + px) * exp(-far * .00011);   // a lamp smaller than a pixel is dimmer, not smaller
    mv.xyz *= 1. - min(.02, lift / far);                     // off the wall it hangs on
    gl_Position = projectionMatrix * mv;
  }`,lA=`varying vec3 vTint; varying float vSoft;
  void main(){
    float r = length(gl_PointCoord - .5) * 2.;
    float glow = mix(1. - smoothstep(.55, 1., r), exp(-r * r * 9.) + .22 * pow(max(0., 1. - r), 2.), vSoft);
    gl_FragColor = vec4(vTint * glow, 1.);
  }`,uA=`attribute vec3 at, tint; attribute vec2 lean; varying vec2 vP; varying vec3 vTint, vWorld; uniform float clock, reach;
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
  }`,dA=`varying vec2 vP; varying vec3 vTint, vWorld; uniform float clock, lampsOn;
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
  }`,fA=`uniform vec3 moon; varying vec3 vWorld; varying vec2 vAt;
  void main(){
    float eye = max(cameraPosition.y, 2.), at = eye * length(moon.xz) / moon.y, d = at * exp(position.y * 5.);
    vec2 dir = normalize(moon.xz); vAt = position.xy * vec2(2., 5.);
    vec3 w = vec3(cameraPosition.x, .6, cameraPosition.z); w.xz += dir * d + vec2(-dir.y, dir.x) * position.x * 2. * (d * .42 + 3.);
    vWorld = w; vec4 mv = viewMatrix * vec4(w, 1.); mv.xyz *= 1. - min(.02, 1.5 / max(-mv.z, 1.)); gl_Position = projectionMatrix * mv;
  }`,pA=`uniform sampler2D noiseMap, coast; uniform vec4 coastRect; uniform float clock, much; varying vec3 vWorld; varying vec2 vAt;
  void main(){
    vec2 p = vWorld.xz; float t = clock, wet = smoothstep(.036, .1, texture2D(coast, (p - coastRect.xy) / coastRect.zw).r);   // on the water only: the map knows the shore to 20 metres
    if (wet <= 0.) discard;
    float a = texture2D(noiseMap, p * .021 + vec2(t * .011, -t * .007)).r, b = texture2D(noiseMap, p * .047 + vec2(-t * .017, t * .013)).r, c = texture2D(noiseMap, p * .0031).r;
    float fine = texture2D(noiseMap, p * .19 + vec2(-t * .05, t * .037)).r, far = length(cameraPosition - vWorld), close = 1. - smoothstep(60., 420., far), near = 1. - smoothstep(25., 160., far);
    fine = mix(fine, texture2D(noiseMap, p * .83 + vec2(t * .11, -t * .08)).r, .55 * near);
    float there = exp(-vAt.x * vAt.x * 3.2) * exp(-(vAt.y - .35) * (vAt.y - .35) * .55) * smoothstep(1., .8, abs(vAt.x)), wave = mix(a * .6 + b * .4, .5, .5 * near) + (c - .5) * .3 + (fine - .5) * (.5 * close + .6 * near);
    gl_FragColor = vec4(vec3(.86, .88, .84) * much * wet * there * (.06 + .62 * smoothstep(.52, .9, wave + there * .1)), 1.);
  }`,mA=`attribute float size; attribute vec3 tint; varying vec3 vTint; uniform float ratio, clock, yaw, much; uniform sampler2D skyMap;
  void main(){
    vec3 r = normalize(position), c = texture2D(skyMap, vec2(atan(r.z, r.x) * .15915494 + .5 + yaw, 1. - acos(clamp(r.y, -1., 1.)) * .31830989 / .5298)).rgb;
    float seed = fract(sin(dot(r.xz, vec2(12.99, 78.23))) * 43758.5);
    float blink = 1. - (.12 + .4 * (1. - smoothstep(0., .5, r.y))) * (.5 + .5 * sin(clock * (3. + 5. * seed) + seed * 40.));
    vTint = tint * much * blink * (1. - .9 * smoothstep(.5, .8, c.r / max(c.b, .01))) * smoothstep(.0, .09, r.y);
    gl_PointSize = size * ratio; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,hA=`varying vec3 vTint;
  void main(){ float r = length(gl_PointCoord * 2. - 1.); gl_FragColor = vec4(vTint * 1.7 * (exp(-r * r * 3.6) + .2 * max(0., 1. - r)) * (1. - smoothstep(.8, 1., r)), 1.); }`,gA=`uniform float moonSize; void main(){ gl_PointSize = moonSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,_A=`uniform sampler2D noiseMap; uniform float much;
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
  }`,vA=e=>{let t=Math.sin(e*78.233+1.7)*43758.5453;return t-Math.floor(t)},yA=()=>({at:[],tint:[],size:[]}),bA=(e,t,n,r,i,a)=>{e.at.push(t,n,r),e.tint.push(...i),e.size.push(a)};function xA(e,t,n,r,i){let a=e(new et);a.setAttribute(`position`,new o(t.at,3)),t.tint&&a.setAttribute(`tint`,new o(t.tint,3)),a.setAttribute(`size`,new o(t.size,1));let s=new _e(a,e(new k({uniforms:i,vertexShader:n,fragmentShader:r,blending:2,transparent:!0,depthWrite:!1})));return s.frustumCulled=!1,s.renderOrder=902,s}function SA({keep:e,moon:t,noiseMap:n,clock:r,skyUniforms:i,coast:a,coastRect:o}){let s=new O,c={value:0},l={value:1},u={value:60},d={value:new Be(1,1,1,1)},f=new V(e(new C(2,2)),e(new k({uniforms:{dim:d},vertexShader:`void main(){ gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`uniform vec4 dim; void main(){ gl_FragColor = dim; }`,transparent:!0,depthFunc:6,depthWrite:!1,blending:5,blendSrc:208,blendDst:207})));f.frustumCulled=!1,f.renderOrder=900;let p=xA(e,sA(1500,vA),mA,hA,{ratio:l,clock:r,much:c,yaw:i.yaw,skyMap:i.skyMap});p.add(xA(e,{at:t.toArray().map(e=>e*2e4),size:[1]},gA,_A,{moonSize:u,much:c,noiseMap:{value:n}}));let m=new V(e(new C(1,1,8,40)),e(new k({uniforms:{clock:r,much:c,moon:{value:t},noiseMap:{value:n},coast:{value:a},coastRect:{value:o}},vertexShader:fA,fragmentShader:pA,blending:2,transparent:!0,depthWrite:!1,side:2})));return m.frustumCulled=!1,m.renderOrder=901,s.add(f,p,m),{group:s,set({veilR:e,veilG:t,veilB:n,stars:r}){d.value.set(e,t,n,1),c.value=r,f.visible=n<.999,p.visible=m.visible=r>0},update(e,t){p.position.copy(e.position),l.value=Math.max(1,t/900),u.value=t*3.9/e.fov}}}async function CA({keep:e,clock:n,wing:r,jet:i,land:a,size:[o],tier:s,height:c,lampsOn:l,signal:u,stands:d=[]}){let{n:f,at:p,kind:m}=Fa(await rt(`lamps.bin`,u)),h=new O,g={value:1},_=yA(),v=[],y=[],b=[];for(let e=0;e<f;e++){let[t,n,r]=p.subarray(e*3,e*3+3),i=Ma[m[e]&7],a=m[e]&8;bA(_,t,n,r,i,a?6.5:3.4),a&&(v.push(t,n-6.5,r),y.push(...i)),m[e]&16&&b.push(e)}for(let{x:e,z:t,angle:n}of d)for(let r of[-1,1]){let i=e+Math.cos(n)*r*13,a=t+Math.sin(n)*r*13,o=c(i,a);v.push(i,o+.2,a),y.push(1.5,1.4,1.2),r>0&&bA(_,e+Math.cos(n)*21,o+15,t+Math.sin(n)*21,[1,.95,.84],9)}for(let{runway:e}of Object.values(a.island.airports)){let t=Rt(e),n=(e,n,r,i)=>{let[a,,o]=t.world(e,n);bA(_,a,Math.max(c(a,o),0)+1,o,r,i)};for(let e=20;e<t.length;e+=40)for(let r of[-1,1])n(e,r*(t.width/2+1.5),t.length-e<600?[1,.78,.3]:[1,.97,.88],3.6);for(let e=-t.width/2;e<=t.width/2;e+=3)n(-2,e,[.1,1,.35],3.2),n(t.length+2,e,[1,.12,.06],3.2)}let x=yA(),S=Rt(a.island.airports.sxm.runway),w=[];for(let e of[-1,1])for(let t=0;t<4;t++){let[n,,r]=S.world(330,e*(S.width/2+15+(3-t)*9));bA(x,n,c(n,r)+1,r,[1,.1,.05],9),w.push([2.5,2.83,3.17,3.5][t])}let T={value:2600},E=(r,i,a)=>{let o=e(new t),s=e(new C(1,1,1,a.STREAK?6:1));o.setIndex(s.index),o.setAttribute(`position`,s.attributes.position),o.setAttribute(`at`,new L(new Float32Array(r),3)),o.setAttribute(`tint`,new L(new Float32Array(i),3));let c=new V(o,e(new k({uniforms:{clock:n,reach:T,lampsOn:l},defines:a,vertexShader:uA,fragmentShader:dA,blending:2,transparent:!0,depthWrite:!1,side:2})));return c.frustumCulled=!1,c.renderOrder=901,c},D=(e,t)=>e.slice(t*3,t*3+3),A=E(b.flatMap(e=>D(_.at,e)),b.flatMap(e=>D(_.tint,e)),{STREAK:1}),j=E(v,y,{}),M=new Float32Array(v.length/3*2),ee=(e,t,n)=>Math.max(-.3,Math.min(.3,(c(v[n*3]+e,v[n*3+2]+t)-c(v[n*3]-e,v[n*3+2]-t))/16));for(let e=0;e<M.length/2;e++)M[e*2]=ee(8,0,e),M[e*2+1]=ee(0,8,e);j.geometry.setAttribute(`lean`,new L(M,2));let N=xA(e,_,cA,lA,{scale:g,lampsOn:l,lift:{value:1.2}}),P=yA(),te=yA(),ne=yA();bA(P,-r.x,r.y+.05,r.z,[1,.08,.05],2.2),bA(P,r.x,r.y+.05,r.z,[.1,1,.3],2.2),bA(P,0,.8,o,[1,1,1],2);for(let e of[-1,1])bA(te,e*(r.x+.1),r.y+.05,r.z+.4,[1,1,1],9);bA(ne,0,-o*.115,0,[1,.1,.05],6),bA(ne,0,o*.125,-o*.1,[1,.1,.05],6);for(let e=o>10?-.5:-.33;e<(o>10?.52:.25);e+=.05)for(let t of[-1,1])bA(P,t*o*.108,o*.022,e*o,[.6,.44,.24],.26);let re=xA(e,P,cA,lA,{scale:g,lampsOn:l,lift:{value:.6}}),ie=yA(),ae={value:0},F=Object.values(a.island.airports).map(e=>Rt(e.runway)),oe=new Z;for(let[e,t,n]of o>10?[[-2.6,-1,-4.4],[2.6,-1,-4.4],[0,-2.5,-14.6]]:[[-6.6,1.42,-2],[6.6,1.42,-2]])bA(ie,e,t,n,[1,.96,.88],7);let I=xA(e,ie,cA,lA,{scale:g,lampsOn:l,lift:{value:.6}}),se=E([0,0,0],[.2,.185,.155],{BEAM:1}),ce=E([0,0,0],[1,.92,.78],{BEAM:1});Object.assign(ce.material,{blending:5,blendSrc:208,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}),se.material.uniforms.lampsOn=ce.material.uniforms.lampsOn=ae,se.rotation.order=`YXZ`,se.rotation.x=-Math.PI/2,se.scale.set(20,84,1),se.add(ce);let R=xA(e,te,cA,lA,{scale:g,lampsOn:l,lift:{value:.6}}),z=xA(e,ne,cA,lA,{scale:g,lampsOn:l,lift:{value:.3}}),le=xA(e,x,cA,lA,{scale:g,lampsOn:l,lift:{value:1.2}});h.add(A,j,N,le,se);let B=[re,I,R,z],ue=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return i.add(...B),{group:h,counts:{lamps:f,pools:v.length/3,streaks:b.length},update(e,t,r){let a=h.visible=l.value>.02;for(let e of B)e.material.visible=a;if(!a)return;g.value=t/2/Math.tan(e.fov*Math.PI/360),T.value=s()?2600:800;let c=n.value;R.material.visible=ue||c%1.3<.06||Math.abs(c%1.3-.19)<.03,z.material.visible=ue||c%1.05<.13,I.material.visible=r&&i.position.y<914,oe.set(0,0,-1).applyQuaternion(i.quaternion).setY(0).normalize();let u=i.position.x+oe.x*(o+55),d=i.position.z+oe.z*(o+55);if(ae.value=0,s()&&I.material.visible)for(let e of F){let[t,n,r]=e.local(u,i.position.y,d);t<35||t>e.length||Math.abs(n)>e.width/2||(ae.value=l.value*Math.min(1,(t-35)/60)*Math.max(0,1-Math.max(0,r-6)/54),se.position.set(u,e.elevation+.1,d),se.rotation.y=Math.atan2(-oe.x,-oe.z))}se.visible=ae.value>0;let[f,p]=S.local(e.position.x,0,e.position.z);if(le.visible=f<300){let t=Math.atan2(e.position.y-5,Math.hypot(330-f,p))*180/Math.PI,n=le.geometry.attributes.tint;w.forEach((e,r)=>n.setXYZ(r,1,t>e?.95:.1,t>e?.85:.05)),n.needsUpdate=!0}}}}var wA=`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,TA=`float speck(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z) - .5; }`,EA=`float luma(vec3 c){ return dot(c, vec3(.299, .587, .114)); }`,DA=`uniform float wet, wetTime, wetShape, glass; uniform vec2 wetAhead; uniform highp sampler2D depthMap;
  float roll(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 bead(vec2 p, float pace){
    vec2 id = floor(p); float a = roll(id), b = roll(id + 17.), t = wetTime * pace * (.6 + a) + b * 7., life = fract(t);
    if (roll(id + 5. + floor(t) * .37) > wet * .8) return vec3(0.);
    float r = (.1 + .24 * a * b) * smoothstep(0., .02, life) * (1. - .7 * smoothstep(.4, 1., life));
    vec2 d = (fract(p) - .5 - (vec2(b, a) - .5) * .5) * vec2(1., .86);
    float m = smoothstep(r, r * .7, length(d));
    return vec3(d / r * m, m);
  }
  vec2 drops(vec2 uv, inout float rim){
    if (glass > 0. && texture2D(depthMap, uv).r < glass) return vec2(0.);
    vec2 q = (uv - wetAhead) * vec2(wetShape, 1.); float far = length(q) + .02;
    vec3 n = bead(uv * vec2(wetShape, 1.) * 13., .16) + .8 * bead(uv * vec2(wetShape, 1.) * 27. + 3.7, .24);
    float lanes = 34., turn = atan(q.y, q.x) * lanes / 6.2831853, lane = floor(turn), a = roll(vec2(lane, 3.)), s = log(far) * 1.25 - wetTime * (.22 + .5 * a) + a * 9., cell = floor(s), k = fract(s);
    if (roll(vec2(lane, cell)) < wet * .75) {
      float side = (fract(turn) - .5) * far * 6.2831853 / lanes + .004 * sin(far * 60. + a * 40.), head = (k - .72) * far * .8, w = .011 * (.6 + .7 * a);
      float m = smoothstep(w, w * .6, length(vec2(side, head))), tail = smoothstep(w * .5, w * .1, abs(side)) * smoothstep(.1, .7, k) * step(k, .72) * .6;
      vec2 out_ = q / far, across = vec2(-out_.y, out_.x);
      n += vec3((across * side / w + out_ * head / w * m) * max(m, tail), max(m, tail));
    }
    float m = min(n.z, 1.);
    vec2 bend = -n.xy * vec2(1. / wetShape, 1.) * .055 * m;
    if (glass > 0. && m > 0. && texture2D(depthMap, uv + bend).r < glass) bend = vec2(0.);   // a drop beside a window post shows the sky, not the dark post
    rim = m * (.16 * n.y - .1 * dot(n.xy, n.xy));
    return bend;
  }`;function OA(e,t,n){let r=(t,n,r)=>{let i=e(new xt(t,n,{colorSpace:pe,minFilter:tt,magFilter:tt,depthBuffer:!1,...r}));return i.isXRRenderTarget=!0,i},i=r(2,2,{depthBuffer:!0,stencilBuffer:!0});i.depthTexture=e(new N(2,2,pt,void 0,void 0,void 0,void 0,void 0,void 0,We));let a=[r(2,2),r(2,2)],o=new Nt(-1,1,1,-1,0,1),s=new b,c=new V(new C(2,2));c.frustumCulled=!1,s.add(c),e(c.geometry);let l={map:{value:i.texture},glowMap:{value:a[0].texture},texel:{value:new ot},step_:{value:new ot},glow:{value:0},look:{value:new Be(1,1,1,0)},time:{value:0},lens:{value:new Be},wet:{value:0},wetTime:{value:0},wetAhead:{value:new ot(.5,.5)},wetShape:{value:1},glass:{value:0},depthMap:{value:i.depthTexture}},u=(t,n={})=>e(new k({uniforms:l,vertexShader:wA,fragmentShader:t,defines:n,depthTest:!1,depthWrite:!1})),d=u(`uniform sampler2D map; uniform vec2 texel; uniform vec4 look; varying vec2 vUv; ${EA}
    vec3 lit(vec2 o){ vec3 c = texture2D(map, vUv + o * texel).rgb; float l = max(c.r, max(c.g, c.b)), from = mix(.8, .42, look.w); return c * smoothstep(from, from + .3, l); }
    void main(){ gl_FragColor = vec4((lit(vec2(-2.)) + lit(vec2(2., -2.)) + lit(vec2(-2., 2.)) + lit(vec2(2.))) * .25, 1.); }`),f=u(`uniform sampler2D glowMap; uniform vec2 step_; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(glowMap, vUv).rgb * .2;
      c += (texture2D(glowMap, vUv + step_ * 1.4).rgb + texture2D(glowMap, vUv - step_ * 1.4).rgb) * .19;
      c += (texture2D(glowMap, vUv + step_ * 3.4).rgb + texture2D(glowMap, vUv - step_ * 3.4).rgb) * .125;
      c += (texture2D(glowMap, vUv + step_ * 6.2).rgb + texture2D(glowMap, vUv - step_ * 6.2).rgb) * .085;
      gl_FragColor = vec4(c, 1.);
    }`),p=[r(2,2),r(2,2)],m=new Tt,h=new Tt,g=new Tt,_=new Tt,v=new Tt,y=new Tt,x=new Z(1e9,0,0),S=new ot;Object.assign(l,{past:{value:p[1].texture},back:{value:m},toCraft:{value:h},craftPast:{value:g},boxMid:{value:new Z},boxHalf:{value:new Z},shift:{value:S},size:{value:new ot},fresh:{value:1},aboard:{value:0}});let w=u(`uniform sampler2D map, past; uniform highp sampler2D depthMap; uniform mat4 back, toCraft, craftPast; uniform vec3 boxMid, boxHalf; uniform vec2 shift, texel, size; uniform float fresh, aboard, time; varying vec2 vUv; ${EA} ${TA}
    void main(){
      vec2 at = vUv + shift, px = at * size, mid = (floor(px) + .5) * texel, off = px - floor(px) - .5;
      vec4 m4 = texture2D(map, mid), a4 = texture2D(map, mid + vec2(texel.x, 0.)), b4 = texture2D(map, mid - vec2(texel.x, 0.)), c4 = texture2D(map, mid + vec2(0., texel.y)), d4 = texture2D(map, mid - vec2(0., texel.y));
      vec3 m = m4.rgb, a = a4.rgb, b = b4.rgb, c = c4.rgb, d = d4.rgb;
      float z = texture2D(depthMap, mid).r;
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

      vec3 whole = mix(old, m, clamp(share, 0., 1.));
      if (gone > 0.) whole = mix(whole, textureLod(map, at, 0.).rgb, gone);
      whole += speck(gl_FragCoord.xy + fract(time * 7.) * 53.) / 255.;
      gl_FragColor = vec4(whole, 1.);
    }`),T=u(`uniform sampler2D map, glowMap; uniform vec2 texel; uniform float glow, time; uniform vec4 look, lens; varying vec2 vUv; ${EA} ${TA} ${DA}
    // How far out of focus a place is, 0 to 1. lens: width of the blur as a part of the picture's height, metres in focus, and two numbers that turn depth into metres.
    float soften(float z){ return smoothstep(.34, 1., abs(1. - lens.y * (z * 2. - 1. + lens.z) / lens.w)); }
    float blurred(vec2 p){ return soften(texture2D(depthMap, p).r); }
    // The depth is one small, shifted picture, the colour the smooth sum of many: the nearest of five keeps the whole edge of the aircraft out of the blur.
    float nearest(vec2 p){
      vec2 o = 1.3 / vec2(textureSize(depthMap, 0));
      return min(texture2D(depthMap, p).r, min(min(texture2D(depthMap, p + o).r, texture2D(depthMap, p - o).r), min(texture2D(depthMap, p + vec2(o.x, -o.y)).r, texture2D(depthMap, p + vec2(-o.x, o.y)).r)));
    }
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
      col = clamp(m + (m - soft) * SHARPEN * (1. - smoothstep(.05, .3, range)), vec3(low * .7), vec3(1.));
      if (lens.x > 0.) {
        float wide = soften(nearest(at));
        if (wide > .03) {
          vec3 sum = m; float count = 1.;
          for (int i = 0; i < 6; i++) {
            float r = sqrt((float(i) + .6) / 6.), a = float(i) * 2.39996;
            vec2 p = at + vec2(cos(a) * texel.x / texel.y, sin(a)) * r * wide * lens.x;
            float w = .04 + blurred(p);   // what is sharp does not bleed into the soft
            sum += texture2D(map, p).rgb * w; count += w;
          }
          col = mix(col, sum / count, smoothstep(.03, .3, wide));
        }
      }
      col *= 1. + rim;
      #ifdef GLOW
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
    }`,{SHARPEN:`.75`}),E=(e,t)=>{let n=1,r=0;for(;e;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r-.5},D=Array.from({length:16},(e,t)=>[E(t+1,2),E(t+1,3)]),O=-1,A=0,j=0,M=!1,ee=0,P=0,te=(e,n)=>{c.material=e,t.setRenderTarget(n),t.render(s,o)};return{world:i,look:l.look.value,rain(e,t,n,r,i){let a=r.projectionMatrix.elements;l.wet.value=e,l.wetTime.value=t%3600,l.wetAhead.value.copy(n),l.wetShape.value=r.aspect,l.glass.value=i?(-a[10]*i+a[14])/i*.5+.5:0},get turn(){return M?j:0},focus(e,t,r){let i=r.projectionMatrix.elements;l.lens.value.set(O>0&&!n&&e>.01?e*.0052:0,t,i[10],i[14])},aim(e,t,n,r){if(!M)return;e.updateMatrixWorld(),t&&t.updateMatrixWorld();let a=e.projectionMatrix.elements;y.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),m.copy(y).invert(),t?(h.copy(t.matrixWorld).invert().multiply(m),g.multiplyMatrices(v,_),_.copy(t.matrixWorld),n.getCenter(l.boxMid.value),n.getSize(l.boxHalf.value).multiplyScalar(.5).addScalar(.4),l.boxHalf.value.y-=.55):l.boxHalf.value.setScalar(-1),m.premultiply(v),v.copy(y);let o=x.distanceTo(e.position);x.copy(e.position),o>80&&(l.fresh.value=1),l.aboard.value=r?.3:0,j=(j+1)%55,[ee,P]=D[A=(A+1)%D.length],S.set(ee/i.width,P/i.height),a[8]-=ee*2/i.width,a[9]-=P*2/i.height},settle(e){if(!M)return;let t=e.projectionMatrix.elements;t[8]+=ee*2/i.width,t[9]+=P*2/i.height},resize(e,n,r){let{width:o,height:s}=t.domElement;if(e!==i.width||n!==i.height||r!==O||o!==p[0].width||s!==p[0].height){i.setSize(e,n);for(let t of a)t.setSize(Math.max(2,e>>3),Math.max(2,n>>3));l.texel.value.set(1/e,1/n),l.size.value.set(e,n),M=r>0,l.fresh.value=1;for(let e of p)e.setSize(M?o:2,M?s:2);r!==O&&(O=r,O?T.defines.GLOW=1:delete T.defines.GLOW,M?T.defines.GATHERED=1:delete T.defines.GATHERED,T.needsUpdate=!0)}},print(e,n){let r=t.autoClear;t.autoClear=!1,l.time.value=e/1e3%10,l.look.value.w=n,l.glow.value=.34+.4*n,O&&(te(d,a[0]),l.glowMap.value=a[0].texture,l.step_.value.set(1/a[0].width,0),te(f,a[1]),l.glowMap.value=a[1].texture,l.step_.value.set(0,1/a[0].height),te(f,a[0]),l.glowMap.value=a[0].texture),M?(l.past.value=p[1].texture,te(w,p[0]),p.reverse(),l.fresh.value=0,l.map.value=p[1].texture,l.texel.value.set(1/p[1].width,1/p[1].height),te(T,null),l.map.value=i.texture,l.texel.value.set(1/i.width,1/i.height)):te(T,null),t.autoClear=r},ahead(e,n,r){t.setRenderTarget(i);for(let i of e)t.compile(i,n,r);t.setRenderTarget(null)},async compile(e,n){t.setRenderTarget(i),await t.compileAsync(e,n),t.setRenderTarget(null)}}}var kA=[[1.2,-.91,-4.8,9.1],[4.7,-.74,-3.3,6.2],[6.1,-.66,-2.62,5.15],[11.7,-.18,.11,3.45],[15.8,.2,2.15,2.04],[17.9,.4,3.2,1.35]],AA={Flaps:[[.775,-.04],[.757,-.012],34],Slats:[[-.062,-.052],[0,-.004],-24]};function jA(e){let t=0;for(;t<kA.length-2&&e>kA[t+1][0];)t++;let[n,r]=[kA[t],kA[t+1]],i=ue.clamp((e-n[0])/(r[0]-n[0]),0,1);return n.map((e,t)=>e+(r[t]-e)*i)}function MA(e){let t=Object.keys(AA).map(t=>e.getObjectByName(t)).filter(Boolean).map(e=>{let{position:t,normal:n}=e.geometry.attributes,r=t.count,i=new Float32Array(r*6),a=new Z;e.updateMatrix();let o=t.clone(),s=n.array.slice();for(let n=0;n<r;n++)o.setXYZ(n,...a.fromBufferAttribute(t,n).applyMatrix4(e.matrix));t.array.set(o.array),e.position.set(0,0,0),e.quaternion.identity(),e.scale.set(1,1,1),e.geometry.computeBoundingSphere();for(let e=0;e<r;e++)i.set([o.getX(e),o.getY(e),o.getZ(e),s[e*3],s[e*3+1],s[e*3+2]],e*6);return{position:t,normal:n,rest:i,wing:Array.from({length:r},(e,t)=>jA(Math.abs(o.getX(t)))),part:AA[e.name]}}),n=1;return e=>{if(!(Math.abs(e-n)<.004&&e%1||e===n)){n=e;for(let{position:n,normal:r,rest:i,wing:a,part:[[o,s],[c,l],u]}of t){let t=ue.degToRad(u)*(1-e),d=Math.cos(t),f=Math.sin(t),p=ue.lerp(c,o,e),m=ue.lerp(l,s,e);for(let e=0;e<a.length;e++){let[,t,c,l]=a[e],u=e*6,h=i[u+1]-t-s*l,g=i[u+2]-c-o*l;n.setXYZ(e,i[u],t+m*l+g*f+h*d,c+p*l+g*d-h*f),r.setXYZ(e,i[u+3],i[u+5]*f+i[u+4]*d,i[u+5]*d-i[u+4]*f)}n.needsUpdate=r.needsUpdate=!0}}}}function NA(e,t,n,r){let i=[`PropL`,`PropR`].map(t=>e.getObjectByName(t)).filter(Boolean);if(!i.length)return i;let a=t(new z(.2,1.34,48,1)),o=t(new k({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{fill:{value:n},sun:{value:r}},vertexShader:`uniform vec3 sun; varying vec2 vP, vSun; void main(){ vP = position.xy; vSun = (vec4(sun, 0.) * modelMatrix).xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 fill; varying vec2 vP, vSun;
      void main(){
        float r = length(vP), lobe = .5 + .5 * cos(3. * atan(vP.y, vP.x)), tip = smoothstep(1.19, 1.25, r) * .75;
        float glint = pow(abs(dot(vP / r, normalize(vSun + 1e-4))), 9.) * smoothstep(.7, .95, r) * (1. - smoothstep(.98, 1.12, r));
        float a = (.08 + .1 * lobe * lobe + .36 * glint) * smoothstep(.2, .34, r) * (1. - smoothstep(1.25, 1.33, r)) * (1. + .5 * tip);
        gl_FragColor = vec4(mix(mix(vec3(.3, .31, .33), vec3(1.5, 1.45, 1.35), glint), vec3(.7, .12, .06), tip) * fill, a);
        #include <colorspace_fragment>
      }`}));for(let e of i)e.add(new V(a,o));return i}wn.lights_fragment_begin=wn.lights_fragment_begin.replace(`directionalLightShadow.shadowIntensity,`,`directionalLightShadow.shadowIntensity * smoothstep( .01, .12, .5 - max( abs( vDirectionalShadowCoord[ i ].x - .5 ), abs( vDirectionalShadowCoord[ i ].y - .5 ) ) ),`);var PA=new Z(0,1,0),FA=[{size:0,extent:0},{size:1024,extent:300},{size:2048,extent:400}];function IA(e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=1,t.castShadow=!0;let r=t.shadow,i=r.camera;r.bias=-6e-5,r.normalBias=.5,r.radius=1.6,r.autoUpdate=!1,n.add(t.target);let a=[],o=-1,s=1,c=1,l=1,u=!1,d=new Z,f=new Z,p=new Z;return{receive(...e){a.push(...e)},tier(e){let t=FA[e];t.size!==o&&(o=t.size,r.mapSize.set(o||1,o||1),r.map?.dispose(),r.map=null),s=t.extent,c=0},follow(e,n,m,h=0){let g=s+(Math.min(s,62)-s)*h;g!==c&&(c=g,l=c*1.5+420,Object.assign(i,{left:-c,right:c,top:c,bottom:-c,near:8,far:l+c*1.4+160}),i.updateProjectionMatrix(),r.normalBias=.5-.42*h);let _=o?2*c/o:1;d.crossVectors(PA,n).normalize(),f.crossVectors(n,d);let v=e.dot(d),y=e.dot(f);if(p.copy(e).addScaledVector(d,Math.round(v/_)*_-v).addScaledVector(f,Math.round(y/_)*_-y),t.target.position.copy(p),t.position.copy(p).addScaledVector(n,l),u=!!o&&m,r.needsUpdate=u,u!==a[0]?.receiveShadow)for(let e of a)e.receiveShadow=u},get active(){return u},extent:()=>c}}function LA(e,t,n){let r=Math.sqrt((e?32e5:36e5)/n),i=e?[[.72,0,1.5],[.72,1,1.5],[.72,1,2],[1,1,2],[1.25,1,2],[1.5,1,2.5],[2,1,3],[2.5,1,3],[3,1,3]]:[...n>6e5?[[.58,0],[.5,1],[.58,1],[.65,1]]:[[.72,0]],[.72,1],[.85,1],[1,1],[1.25,2],[1.5,2]],a=[];for(let[e,o,s=1]of i){let i=Math.min(e,t,Math.max(r,.58)),c=a.at(-1),l=Math.max(i,Math.min(s,t,Math.sqrt(36e5/n)));c&&c.ratio===i&&c.tier===o&&c.screen===l||a.push({ratio:i,tier:o,screen:l})}return a}function RA(e,t){let n=t,r=16.7,i=0,a=-1e9,o=e-1,s=0,c=3e4,l=0,u=0,d=0;return{get level(){return n},get avg(){return r},fresh(t,f,p=e-1){n=Math.min(f,e-1),o=p,r=16.7,i=t+2500,a=-1e9,s=p<e-1?t+6e4:0,l=u=d=0,c=3e4},settle(e){i=Math.max(i,e+3e3),r=16.7},frame(f,p,m=!0,h=1){if(r+=(Math.min(p,40)-r)*.05,f<i)return!1;let g=Math.max(22,d*1.3);if(r>g&&n>0&&h>.1)return o=n-1,s=f+c,f-a<8e3&&(c*=2),u||=r,n--,l=0,i=f+1500,!0;if(u&&n===0){let e=r>u*.9&&r<40;if(d=e?r:0,u=0,e&&t>0)return n=t,o=Math.max(o,t),i=f+1500,!0}return r<=g&&n>0&&(u=0),f>s&&(o=e-1),l=r<18.5?l+p:0,l>2500&&n<o&&m?(n++,a=f,l=0,i=f+1e3,!0):!1}}}function zA(){let e=[],t=1e3/60,n=0,r=0;return{get beat(){return t},hear(i){if(!(i>3&&i<60)||(e[n++%48]=i,n%16))return;let a=[...e].sort((e,t)=>e-t)[e.length>>2],o=e.filter(e=>Math.abs(e-a)<a*.45),s=t;t=o.reduce((e,t)=>e+t,0)/o.length,Math.abs(t-s)>1&&(r=0)},even(e){if(e>250)return r=0,e;let n=Math.max(1,Math.round(e/t))*t;r+=e-n;let i=Math.max(-.1,Math.min(.1,r/n*.05))*n;return r-=i,n+i}}}var BA=new C(2,2),VA=new J(1,1,1),HA=[1,.78,.46],UA=[1,.62,.3],WA=[[1,.8,.8,0,...HA,0,0],[1,.26,.26,0,1,.86,.6,0,0],[1,1.7,.022,2,1,.7,.38,0,0],[.55,.1,.1,1,1,.6,.28,0,0],[.2,.17,.17,1,.9,.75,.35,0,0],[-.3,.075,.075,1,1,.8,.45,0,0],[-.62,.24,.24,1,.85,.6,.3,0,0],[-1.05,.13,.13,1,.95,.7,.38,0,0],...[-.5,-.2,.1,.34,.6].map((e,t)=>[1,1.5,.07+t*.012,3,...UA,e+.3,t*1.9])],GA=WA.length-5;function KA(e,t,{clouds:n,cloudMat:r}){let i=new Nt(-1,1,1,-1,0,1),a=new b,o=e(new k({transparent:!0,depthWrite:!1,uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{MASK:1}})),s=new _t(n.geometry,o,n.count);s.instanceMatrix=n.instanceMatrix,s.frustumCulled=!1,a.add(s);let c=e(new xt(2,2,{depthBuffer:!1,minFilter:tt,magFilter:tt})),l=e(new xt(2,2,{depthBuffer:!1,minFilter:tt,magFilter:tt})),u={maskMap:{value:c.texture},shaftMap:{value:l.texture},sun:{value:new ot},aspect:{value:1},horizon:{value:new Z},power:{value:0},rays:{value:0},vis:{value:1},time:{value:0},haveMask:{value:0},hue:{value:new J}},d=new b;d.add(new V(BA,e(new k({uniforms:u,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D maskMap; uniform vec2 sun; uniform float aspect; uniform vec3 horizon; varying vec2 vUv;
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
      }`})))),d.children[0].frustumCulled=!1;let f=new b,p={transparent:!0,blending:2,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},m=new V(BA,e(new k({...p,uniforms:u,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D shaftMap; uniform float rays, vis; uniform vec3 hue; varying vec2 vUv;
      void main(){
        float s = texture2D(shaftMap, vUv).r * rays * vis * .55; s /= 1. + 2. * s;  // never enough to burn the picture white
        float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor = vec4(vec3(1., .82, .6) * hue * s + n * .0035 * step(.0004, s), 0.);
      }`})));m.frustumCulled=!1;let h=e(BA.clone()),g=new L(new Float32Array(WA.flatMap(e=>e.slice(0,4))),4);h.setAttribute(`slot`,g),h.setAttribute(`tint`,new L(new Float32Array(WA.flatMap(e=>e.slice(4,7))),3)),h.setAttribute(`spin`,new L(new Float32Array(WA.flatMap(e=>e.slice(7,9))),2));let _=new _t(h,e(new k({...p,uniforms:u,vertexShader:`attribute vec4 slot; attribute vec3 tint; attribute vec2 spin; uniform vec2 sun; uniform float aspect, time;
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
        else if (vKind < 1.5) a = smoothstep(1., .7, r) * (.5 + .5 * smoothstep(.4, .94, r)) * .05;
        else if (vKind < 2.5) a = pow(max(1. - abs(vP.x), 0.), 2.2) * exp(-abs(vP.y) * 7.) * .8;
        else a = pow(max(1. - (vP.x * .5 + .5), 0.), 1.7) * pow(max(1. - abs(vP.y), 0.), 2.) * .11 * vLife * rays * step(2.5, vKind);
        gl_FragColor = vec4(vTint * hue * a * (vKind > 2.5 ? vis : power * vis * seen), 0.);
      }`})),WA.length);_.frustumCulled=!1,f.add(m,_);let v=new Z,y=new Z,x=(e,t,n)=>y.set(t,n,.5).unproject(e).y-e.position.y,S=1,C=-9;return{mask:c,resize(e,t,n){let r=n>1?3:5;c.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r))),l.setSize(c.width,c.height),u.aspect.value=e/t},draw(e,r,o,{tier:p,cloudsOn:h,time:g,frame:b,colour:w,strength:T=1,shafts:E=!0}){let D=e.position;if(v.copy(r).multiplyScalar(8e3).add(D).applyMatrix4(e.matrixWorldInverse),v.z>=0)return;v.applyMatrix4(e.projectionMatrix);let O=ue.clamp(1.7-Math.max(Math.abs(v.x),Math.abs(v.y)),0,.7)/.7;if(O<=0||T<=0)return;if(b-C>=4){C=b;let e=Math.hypot(r.x,r.z)||1,t=r.x/e,n=r.z/e,i=-1;for(let e=25;e<9e3;e+=Math.max(25,e*.06))i=Math.max(i,(o(D.x+t*e,D.z+n*e)-D.y)/e);S+=(ue.smoothstep(r.y/e-i,-.004,.014)-S)*.5}u.sun.value.set(v.x*.5+.5,v.y*.5+.5),u.vis.value=S*O,u.time.value=g/1e3,u.power.value=T,u.rays.value=T*(p?1:.8),u.hue.value.copy(w).lerp(VA,.35);let k=x(e,0,0),A=y.distanceTo(D)||1;u.horizon.value.set((x(e,1,0)-k)/A,(x(e,0,1)-k)/A,k/A);let j=t.autoClear,M=t.getRenderTarget();if(t.autoClear=!1,p&&h){let n=t.getClearAlpha();t.setClearAlpha(0),t.setRenderTarget(c),t.clear(),t.setClearAlpha(n),t.render(a,e),E&&(t.setRenderTarget(l),t.render(d,i))}return t.setRenderTarget(M),u.haveMask.value=p&&h?1:0,m.visible=!!(p&&h&&E),_.count=p||!E?GA:WA.length,s.count=n.count,t.render(f,i),t.autoClear=j,{vis:u.vis.value,blocked:S,edge:O,sun:[v.x,v.y]}}}}var qA=26,JA=20;function YA(e,n,r,i,a){let o=new O,s=e(new et),c=[],l=[];for(let e of[-1,1])for(let t=0;t<=JA;t++)for(let n of[-1,1])c.push(e,t/JA,n);for(let e=0;e<2;e++)for(let t=0;t<JA;t++){let n=(e*21+t)*2;l.push(n,n+1,n+2,n+1,n+3,n+2)}s.setAttribute(`position`,new at(new Float32Array(c),3)),s.setIndex(l);let u=new V(s,e(new k({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{tip:{value:n},reach:{value:r},show:{value:0},clock:a,grain:{value:i}},vertexShader:`uniform vec3 tip; uniform float reach, clock; varying vec2 way;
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
      }`})));u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.renderOrder=4;let d=new C(1,1),f=e(new t),p=new Float32Array(104);f.index=d.index,f.setAttribute(`position`,d.attributes.position);for(let e=0;e<qA;e++)p.set([e%2?1:-1,Math.random(),Math.random(),Math.random()],e*4);f.setAttribute(`seed`,new L(p,4));let m=new V(f,e(new k({transparent:!0,depthWrite:!1,uniforms:{age:{value:9},wheel:{value:n.x*.19},size:{value:n.x/17},grain:{value:i}},vertexShader:`attribute vec4 seed; uniform float age, wheel, size; varying vec2 uvPuff; varying float life, own;
      void main(){
        float t = age - .22 * seed.y;  // the tyres skid for a moment
        life = t / (1.5 + 1.3 * seed.z); own = seed.w; uvPuff = position.xy * 2.;
        if (t < 0. || life > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float drag = (1. - exp(-1.6 * t)) / 1.6, w = size * (.7 + 4.2 * sqrt(life)) * (.7 + .6 * seed.w), turn = seed.w * 6.28 + (seed.z - .5) * t;
        vec3 centre = vec3(seed.x * (wheel + (.4 + 1.6 * seed.z) * drag * size) , (.3 + (.5 + 1.7 * seed.y) * drag) * size + w * .22, -(16. * seed.y) * drag * size - 60. * .22 * seed.y * size);
        vec4 mv = modelViewMatrix * vec4(centre, 1.);
        mv.xy += mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * position.xy * w;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform sampler2D grain; varying vec2 uvPuff; varying float life, own;
      void main(){
        float r = length(uvPuff), n = texture2D(grain, uvPuff * .12 + own * 7.).r;
        float a = (1. - smoothstep(.2, .98, r + (.5 - n) * 1.1)) * smoothstep(0., .05, life) * pow(1. - life, 1.4);
        gl_FragColor = vec4(vec3(.8, .79, .78) * (.86 + .3 * uvPuff.y * (1. - r)), a * .62);
        #include <colorspace_fragment>
      }`})));m.frustumCulled=!1,m.visible=!1,m.renderOrder=5;let h=e(new t),g=new Float32Array(120).map(Math.random);h.index=d.index,h.setAttribute(`position`,d.attributes.position),h.setAttribute(`seed`,new L(g,4));let _=new V(h,e(new k({transparent:!0,depthWrite:!1,uniforms:{show:{value:0},move:{value:new Z},clock:a,grain:{value:i}},vertexShader:`attribute vec4 seed; uniform vec3 move; uniform float clock; varying vec2 uvBit; varying float near, own;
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
      }`})));_.frustumCulled=!1,_.visible=!1,_.renderOrder=6;let v=new Z;o.add(u,m,_);let y=9;return{group:o,touch(e,t){y=0,m.position.set(e.position.x,t,e.position.z),m.quaternion.copy(e.quaternion)},since:()=>y,stream(e,t,n){let{move:r}=_.material.uniforms;r.value.subVectors(e.position,v).multiplyScalar(n?.03/n:0).clampLength(0,40),v.copy(e.position),_.visible=t>.01,_.material.uniforms.show.value=t},update(e,t,n){u.visible=t>.01,u.visible&&(u.material.uniforms.show.value=t,u.matrix.compose(e.position,e.quaternion,e.scale)),y=Math.min(9,y+n),m.visible=y<3.2,m.material.uniforms.age.value=y}}}var XA=e({LOOKS:()=>ZA,start:()=>dj}),ZA={a:{sand:`#9cdecb`,shallow:`#19bdbb`,teal:`#067d95`,deep:`#07385f`}},QA={sxm:-3.02,sfg:3.05},$A=e=>.6056-.5-e/(2*Math.PI),ej=`uniform sampler2D skyMap; uniform float yaw, night, sunUp; uniform vec3 sunDir, moonDir, galaxy, zenith, horizon, glow, cloudLight, cloudMid, cloudShade, unveil;
  float dust(vec3 r){ return .5 + .25 * sin(r.x * 9.1 + 2.3 * sin(r.y * 7.3)) + .15 * sin(r.z * 19.7 + 3.1 * sin(r.x * 13.9)) + .1 * sin((r.x + r.y) * 41. + 2. * sin(r.z * 37.)); }
  vec3 clearSky(vec3 r){
    float h = max(0., r.y), low = sqrt(h), flatSun = max(1e-3, length(sunDir.xz));
    float side = dot(r.xz, sunDir.xz) / (flatSun * max(1e-3, length(r.xz))) * .5 + .5;   // 1 under the sun, 0 opposite
    vec3 c = mix(horizon, zenith, smoothstep(-.06, .74, low));
    c = mix(c, glow, pow(side, 2.6) * exp(-h * 5.2) * .82);
    float toward = max(0., dot(r, sunDir));
    return c + glow * sunUp * (.2 * pow(toward, 10.) + .4 * pow(toward, 220.));
  }
  vec3 nightAt(vec3 r, float cloud){
    float h = max(0., r.y), moon = max(0., dot(r, moonDir));
    vec3 c = mix(vec3(.42, .43, .5), vec3(.055, .075, .17), smoothstep(-.04, .62, sqrt(h)));
    float d = dot(r, galaxy), grain = dust(r * 1.7);
    c += vec3(.3, .31, .4) * exp(-d * d * 26.) * grain * (1. - .75 * exp(-d * d * 420.) * smoothstep(.4, .7, dust(r.zxy * 2.6))) * smoothstep(.02, .3, h);
    c += vec3(.62, .66, .78) * (.35 * pow(moon, 28.) + .5 * pow(moon, 220.));
    return mix(c, vec3(.13, .14, .19) + vec3(.7, .72, .8) * pow(moon, 9.) * .6, cloud * .8) * vec3(.062, .075, .14);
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
    float cloud = smoothstep(.5, .98, mix(white, soft, .35)) * smoothstep(.44, .7, soft) * smoothstep(.0, .05, r.y) * (1. - oldDisc);
    float bright = smoothstep(.12, .78, dot(photo, vec3(.3, .5, .2)));
    vec3 c = clearSky(r);
    vec3 lit = mix(mix(cloudShade, cloudMid, smoothstep(.0, .55, bright)), cloudLight, smoothstep(.45, 1., bright));
    lit = mix(lit, glow, .55 * pow(toward, 4.) * sunUp * exp(-h * 2.));       // toward the sun their edges burn
    c = mix(c, mix(lit, c, .42 * exp(-h * 9.)), cloud * .86);
    c += (vec3(1., .93, .8) * smoothstep(.99992, .99997, toward) * 1.4 + glow * .4 * pow(toward, 900.)) * step(.001, sunUp) * smoothstep(-.012, .004, r.y) * (1. - .8 * cloud);
    if (night > 0.) c = mix(c, nightAt(r, cloud), night);
    return c;
  }`,tj={Porcelain:[`#e6e9ee`,.26,.08],Apricot:[`#e0512b`,.3,.1],Cinder:[`#9c2118`,.34,.1],Espresso:[`#2f3338`,.45,.2],Tint:[`#0c1218`,.05,.7],Machined:[`#bcc1c8`,.3,.9],Turbine:[`#3b3e44`,.34,.85],Tyre:[`#121212`,.92,0],Lagoon:[`#0f7f8c`,.3,.12],LampRed:[`#ff2a1a`,.3,0,1.6],LampGreen:[`#19ff6a`,.3,0,1.6],LampWhite:[`#fff1d0`,.3,0,1.2]},nj=[`Pin`,`Seam`,`Hatch`],rj=[`Tint`,`Rim`],ij=new J(`#2a3640`),aj=`gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .005;`,oj=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`,sj=[[0,0,3,0,34,.36,.38],[.12,-1,7,0,38,.14,.14],[.24,-4,4,0,42,.08,.06],[.35,-3,-2,0,46,.05,.08],[.49,0,0,1,55,.03,.12],[.6,2,0,1,44,.12,.14],[.71,3,0,1,42,.12,.14],[.8,4,0,1,43,.12,.15],[.89,0,0,1,40,.06,.12],[.94,0,0,1,26,.12,.1],[1,0,0,1,46,0,.25]],cj=q?17:13,lj=.62,uj=[.95,.84,.77,.7,.6,.45,.35,.25,.18];async function dj(e,t,n,r,i,{free:a=!1,tell:c=()=>{}}={}){let l=new URLSearchParams(location.search),u=/^(localhost|127\.|192\.168\.)/.test(location.hostname),d=u&&l.has(`still`),f=u&&location.hash===`#debug`,p={...ZA.a},h=(navigator.hardwareConcurrency||4)>=8&&(navigator.deviceMemory||8)>=8&&!q?2:1,_=f&&l.has(`tier`);_&&(h=+l.get(`tier`));let v=[],y=e=>(v.push(e),e),x=e.dataset.airport===`sfg`?`sfg`:`sxm`,T=QA[x],D=x===`sfg`,A=new ja({canvas:t,context:n});t.parentElement?.clientWidth&&A.setSize(t.parentElement.clientWidth,t.parentElement.clientHeight,!1),A.outputColorSpace=pe,A.debug.checkShaderErrors=f,A.toneMapping=7;let j=async e=>{for(let t of e){if(r.aborted)return;A.initTexture(t),await new Promise(e=>setTimeout(e))}},M=new Qa,N=0,P=null,te=null,re=null,ie=e=>{let{runway:t}=e.airports[x],{a:n}=t,i=Lt(e.airports[x],Rt(t),()=>0),a=matchMedia(`(pointer: coarse)`).matches||!h,o=lD(y,A,e.texture,r,a?4:8),s=lD(y,A,e.texture,r,4,`close`);return{sharp:o,close:s,sharpen:()=>Promise.all([o.fill({x:(n[0]+i.x)/2,z:(n[1]+i.z)/2},1250),s.fill({x:i.x*.7+n[0]*.3,z:i.z*.7+n[1]*.3})])}},[ae,F,oe,se,R,z,le,B,de,fe,H,me]=await(e=>Promise.all(e.map(t=>t.then(t=>(c(.1+.32*++N/e.length),t)))))([rt(D?`turbo.glb`:`plane.glb`,r).then(e=>M.parseAsync(e,``)),Zt(x,r,{map:e=>{re=e,te=ie(e)},chart:e=>{P=eA(y,{island:re,satellite:e},x)},picture:e=>{j([e])}}),tO(x,r),$O(x,r),dt(D?`shadow-turbo.webp`:`shadow.webp`,D?new URL(new URL(`shadow-turbo-C5A8vyy9.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`shadow-B8mQjT70.webp`,import.meta.url).href,``+import.meta.url).href,r,!0),...[`sky`,`env`,`water`,`sand`,`cumulus`].map(e=>dt(e+`.webp`,new URL(Object.assign({"./tex/bark-n.webp":Ia,"./tex/bark.webp":La,"./tex/canopy.webp":Ra,"./tex/cumulus.webp":za,"./tex/detail.webp":Ba,"./tex/env.webp":Va,"./tex/facade-m.webp":Ha,"./tex/facade-n.webp":Ua,"./tex/facade.webp":Wa,"./tex/sand.webp":Ga,"./tex/sky.webp":Ka,"./tex/veg.webp":qa,"./tex/water.webp":Ja,"./tex/waves.webp":Ya})[`./tex/${e}.webp`],import.meta.url).href,r,e!==`env`).then(t=>(e===`sky`&&(t.colorSpace=pe,t.wrapS=w,t.minFilter=Ve),(e===`water`||e===`sand`)&&(t.wrapS=t.wrapT=w,t.anisotropy=4),(e===`sky`||e===`water`||e===`sand`)&&j([t]),t))),dt(`waves.webp`,new URL(new URL(`waves-BmuSg3mA.webp`,import.meta.url).href,``+import.meta.url).href,r).then(e=>{let t=ln(e.image);return e.dispose(),j([t]),t}),...D?[]:[rt(`turbo.glb`,r).then(e=>M.parseAsync(e,``))]]);if(r.aborted){A.dispose();return}for(let e of[z,le,B,de,fe,H])y(e);let U=new b,he=qt(f&&l.get(`time`)),W=nn(),ge=new Z,_e=new Z;W.set(on(he.now(),ge).height);let ve=document.createElement(`canvas`);ve.width=512,ve.height=256;let ye=Math.round(ue.euclideanModulo($A(0),1)*512);for(let e of[-ye,512-ye])ve.getContext(`2d`).drawImage(le.image,e,0);let be=y(new Le(ve));be.mapping=303,be.colorSpace=pe,U.environment=be;let xe=new Z(Math.cos(.24)*Math.cos(T),Math.sin(.24),Math.cos(.24)*Math.sin(T)),G=new Z(Math.cos(.54)*Math.cos(T),Math.sin(.54),Math.cos(.54)*Math.sin(T)),K=new s(40,1,1,6e4),Se=1,Ce=1,we={sunPx:{value:new Z(0,0,1)},sunHaze:{value:new J}},Te={sunDir:{value:ge},skyMap:{value:z},yaw:{value:0},night:{value:0},sunUp:{value:1},moonDir:{value:xe},galaxy:{value:iA},zenith:{value:W.zenith},horizon:{value:W.horizon},glow:{value:W.glow},cloudLight:{value:W.light},cloudMid:{value:W.mid},cloudShade:{value:W.shade},unveil:{value:W.unveil}},Ee=new V(y(new ce(3e4,32,16)),y(new k({side:1,depthWrite:!1,fog:!1,uniforms:Te,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = (projectionMatrix * modelViewMatrix * vec4(position,1.)).xyww; }`,fragmentShader:`${ej} varying vec3 vDir;
      void main(){
        gl_FragColor = vec4(skyAt(normalize(vDir)), 1.);
        #include <colorspace_fragment>
        ${aj}
      }`})));Ee.name=`sky`,Ee.renderOrder=3,U.add(Ee),U.fog=new S(`#a4c7de`,400,4e3);let Y=(()=>{let e=Float32Array.from({length:256},(e,t)=>Math.abs(Math.sin(t*12.9898+4.1)*43758.5453%1)),t=new Uint8Array(65536),n=(t,n)=>e[n%16*16+t%16];for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=r*16/256,a=e*16/256,o=i|0,s=a|0,c=i-o,l=a-s;c*=c*(3-2*c),l*=l*(3-2*l);let u=n(o,s)+(n(o+1,s)-n(o,s))*c,d=n(o,s+1)+(n(o+1,s+1)-n(o,s+1))*c;t[e*256+r]=255*(u+(d-u)*l)}let r=y(new Je(t,256,256,I));return r.wrapS=r.wrapT=w,r.minFilter=Ve,r.magFilter=tt,r.generateMipmaps=!0,r.needsUpdate=!0,r})(),X=e=>[e.x0,e.z0,e.x1-e.x0,e.z1-e.z0],De=[],Oe=()=>De[h]??=y(un(h)),Ae={value:[new Be,new Be]},je=new V(Oe(),y(new k({uniforms:{...Te,sandy:{value:new J},shallow:{value:new J},deep:{value:new J},teal:{value:new J},air:{value:new J},time:{value:0},glintCol:{value:new J},foamLight:{value:1},wetLight:{value:new J},noiseMap:{value:Y},waterMap:{value:B},waveMap:{value:H},farMap:{value:F.far.texture},nearMap:{value:F.near.texture},bedMap:{value:F.seabed},rings:Ae,farRect:{value:X(F.far.rect)},nearRect:{value:X(F.near.rect)},fogN:{value:600},fogF:{value:9e3},...we},vertexShader:`${sn}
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
      }`,fragmentShader:`${ej} ${sn} uniform vec3 sandy, shallow, deep, teal, air, glintCol, wetLight; uniform float time, foamLight; varying vec3 vPos;
      ${oj}
      uniform sampler2D noiseMap, waterMap, waveMap, farMap, nearMap, bedMap; uniform vec4 farRect, nearRect, rings[2]; uniform float fogN, fogF;
      float noise(vec2 p){ return texture2D(noiseMap, p / 16.).r; }
      // What the waves mirror: a soft sky. The sharp photograph drew the outline of its clouds in every ripple, like rings of oil.
      vec3 softSky(vec3 r){
        float cloud = .5 * smoothstep(0., .25, r.y);   // their average: drawn one by one they left patches with hard edges
        vec3 c = clearSky(r);
        c = mix(c, mix(cloudMid, cloudLight, .4), .36 * cloud);
        if (night > 0.) c = mix(c, nightAt(r, 0.), night);
        return min(c * unveil, 1.4);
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
        // The wind sea in three sizes, each running down the wind at the speed of its waves: 20 metres down to a hand's breadth.
        vec3 a = texture2D(waveMap, (lane + 5.*c2) / 71. - vec2(.062, 0.) * time).xyz * 2. - 1., b = vec3(0.), tiny_ = vec3(0.);
        const mat2 left = mat2(.88,.47,-.47,.88), right = mat2(.93,-.36,.36,.93);
        if (dist < 700.) b = (texture2D(waveMap, left * lane / 19. - vec2(.115, .01) * time).xyz * 2. - 1.) * (1. - smoothstep(350., 700., dist));
        if (dist < 90.) tiny_ = (texture2D(waveMap, right * lane / 4.7 - vec2(.21, -.02) * time).xyz * 2. - 1.) * (1. - smoothstep(30., 90., dist));
        if (dist < 45.) tiny_ += (texture2D(waveMap, left * right * lane.yx / 1.45 + vec2(.05, -.31) * time).xyz * 2. - 1.) * .8 * (1. - smoothstep(12., 45., dist));
        float gust = smoothstep(.34,.76, .62 * noise(lane * vec2(.0021,.0047) + vec2(time * .012, 0.)) + .38 * noise(lane * vec2(.0083,.017) + .02 * c2 - vec2(time * .02, 3.)));
        // Crests are sharper than troughs, and carry the smaller waves.
        vec2 chopSlope = a.xy * (1. + .5 * a.z) * mix(.26, .42, smoothstep(60., 260., dist)) * (.45 + .55 * near) * (1. + 1.2 * smoothstep(500., 1400., dist)) + (b.xy * left) * (1. + .5 * a.z) * (.17 + .1 * gust) + (tiny_.xy * right) * (.1 + .1 * gust);
        vec2 slope = ((chopSlope * down) * (.5 + .5 * wind) + c2 * .09 * (1. - .8 * smoothstep(900., 3200., dist))) * (.35 + .65 * smoothstep(0., 40., off));
        // The derivative of the displaced waves drives reflections even beyond the grid's last fine ring.
        vec4 phase = phases(uv, time * 1.6), resolved = 1. - smoothstep(vec4(.55), vec4(3.), fwidth(phase)), peaks = vec4(0.), swell = vec4(0.);
        if (resolved.x + resolved.y + resolved.z + resolved.w > 0.) {
          peaks = sin(phase) * resolved;
          swell = amplitude * wind * cos(phase) * resolved * (1. + .32 * peaks);
        }
        float crest = dot(peaks, vec4(.42,.21,.25,.12));
        // Fade individual wave faces once only the wind patches can be resolved.
        slope += vec2(dot(kx,swell),dot(kz,swell)) * smoothstep(0.,22.,off) * (1.-.89*smoothstep(220.,880.,dist));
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
        body *= wetLight * (.96 + .15*swell.x + .29*slope.y);  // no colour of its own: it gives back the light of the hour
        vec3 c = mix(body, softSky(r) * vec3(.82, .94, 1.), fresnel);
        float shine = max(dot(r, sunDir), 0.);
        float glint = .3 * pow(shine, 90.) + 1.7 * pow(shine, 700.);
        glint += .3 * smoothstep(.42,.75,length(slope)) * max(0.,dot(normalize(sunDir.xz),-v.xz));
        // From high up single sparkles are smaller than a pixel: they melt into one broad, softly broken path of light.
        float high = smoothstep(300., 1300., dist);
        if (high > 0.) glint = mix(glint, (.16 * pow(max(dot(reflect(-v, normalize(vec3(-.35 * slope.x, 1., -.35 * slope.y))), sunDir), 0.), 22.) + .3 * pow(shine, 60.)) * (.55 + .9 * noise(uv * .045 + time * .1)), high);
        c += glintCol * glint / (1. + 1.5 * glint);   // sparkles run together into light, not into a white sheet
        // Three waves on their way in: each breaks in a thin lip, slows down, and leaves a net of lace behind it that dissolves.
        float foam = 0.;
        vec2 netAt = uv + .8 * a.xy;
        if (off < 48.) {
          // Bubbles of two sizes; seen from too far to tell them apart they melt into an even veil.
          float veil = smoothstep(.25, 1.1, fwidth(netAt.x) + fwidth(netAt.y)), torn = noise(uv * .37 + time * .09);
          float net = 1. - 4.6 * abs(noise(netAt * 1.3 + time * .13) - noise(netAt.yx * 1.65 - time * .11)), froth = 1. - 4.2 * abs(noise(netAt * 3.7 - time * .1) - noise(netAt.yx * 4.3 + time * .12));
          net = mix(max(net * (.55 + .6 * torn), .8 * froth), .42, veil); float soft = .3 + .5 * veil;
          float o = off + 5. * (noise(uv * .055) - .5) + 1.6 * (torn - .5), cover = .5 * (1. - smoothstep(.2, 2., o + 1.2 * sin(time * .7 + 9. * noise(uv * .02))));
          for (int i = 0; i < 3; i++) {
            float t = fract(time * .075 + float(i) * .3333 + .55 * noise(uv * .013 + float(i) * 5.3)), at = 34. * (1. - t) * (1. - t), behind = o - at, thick = smoothstep(.05, .35, t) * smoothstep(1., .78, t) * smoothstep(.24, .5, torn + .35 * t);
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
        ${aj}
      }`})));je.rotation.x=-Math.PI/2,je.name=`sea`,je.renderOrder=2,je.frustumCulled=!1,U.add(je),y(F.far.texture),y(F.near.texture),y(F.seabed);let Me=F.airport,Ne=Rt(Me.runway),Pe=Kt(F.field,Object.values(F.island.airports).map(e=>Rt(e.runway)),Wt(F.far,F.near)),Fe=It(F.field,Pe,Me.ground),Ie=7,Re=()=>(Ie=Ie*16807%0x7fffffff)/0x7fffffff,ze=[],He=new et;{let e=Object.assign(document.createElement(`canvas`),{width:104,height:416}).getContext(`2d`,{willReadFrequently:!0});e.drawImage(fe.image,0,0,104,416);let t=e.getImageData(0,0,104,416).data;for(let e=0;e<8;e++){let n=1,r=0,i=1,a=0,o=2,s=0,c=1,l=-1;for(let u=0;u<52;u++)for(let d=0;d<104;d++)if(t[((e*52+u)*104+d)*4+2]>18){let e=(d+.5)/104,t=(u+.5)/52;n=Math.min(n,e),r=Math.max(r,e),i=Math.min(i,t),a=Math.max(a,t),o=Math.min(o,e+t),s=Math.max(s,e+t),c=Math.min(c,e-t),l=Math.max(l,e-t)}let u=.04,d=.06,f=.1;n=Math.max(0,n-u),r=Math.min(1,r+u),i=Math.max(0,i-d),a=Math.min(1,a+d),o-=f,s+=f,c-=f,l+=f;for(let[e,t]of[[r,r-l],[r,s-r],[s-a,a],[a+c,a],[n,n-c],[n,o-n],[o-i,i],[l+i,i]])ze.push(new ot(ue.clamp(e,0,1),ue.clamp(t,0,1)))}He.setAttribute(`position`,new o([0,1,2,3,4,5,6,7].flatMap(e=>[e,0,0]),3)),He.setIndex([1,2,3,4,5,6].flatMap(e=>[0,e,e+1]))}let Ue=y(new k({transparent:!0,depthWrite:!1,uniforms:{drift:{value:0},seconds:{value:0},sunDir:{value:ge},noiseMap:{value:Y},map:{value:fe},light:{value:W.light},mid:{value:W.mid},shade:{value:W.shade},haze:{value:W.fog},fade:{value:1},hulls:{value:ze},sunPx:we.sunPx,sunHaze:{value:W.sunHaze}},vertexShader:`attribute float row, close; uniform float drift, fade; uniform vec3 sunDir; uniform vec2 hulls[64]; varying vec2 vUv; varying float vDist, vRim, vLight, vSeed, vFade;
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
        vFade = nigh * nigh * mix(smoothstep(.045, .09, length(instanceMatrix[0].xyz) / max(vDist, 1.)), 1., close) * (1.-smoothstep(8200.,11200.,vDist)) * rim * mix(1., fade, 1. - smoothstep(2600., 4200., vDist)) * .89;
        gl_Position = vFade < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * centre;  // too near, too far or faded out: no pixels at all
      }`,fragmentShader:`uniform sampler2D map, noiseMap; uniform vec3 light, mid, shade, haze; uniform float seconds; varying vec2 vUv; varying float vDist, vRim, vLight, vSeed, vFade;
      ${oj}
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
        vec4 t = texture2D(map,vUv + (vec2(n,edge)-.5)*vec2(.016,.004),mix(-.3, 1.6, away));
        float alpha = smoothstep(.04, 1., t.b * (.8 + .4 * n)) * vFade; alpha *= mix(1., .55 + .45 * alpha, away);
        if (alpha < .01) discard;
        #ifdef MASK
        gl_FragColor = vec4(1., 1., 1., alpha); return;
        #endif
        float lit = clamp(mix(t.r,t.g,vLight) + (n-.5)*.1 + (tuft-edge)*.05 + vRim*(.84-t.b)*.54,0.,1.);
        vec3 c = mix(mix(shade, mid, smoothstep(.26, .63, lit)), light, smoothstep(.57, .88, lit));
        c = mix(c, mix(mid, light, .6), .4 * away);
        c = mix(c, mix(haze, sunHaze, hazeK()), smoothstep(1500., 10500., vDist) * .7);
        gl_FragColor = vec4(c, alpha);
        #include <colorspace_fragment>
        ${aj}
      }`})),We=x===`sxm`?520:400,Ge=y(new _t(y(He),Ue,138));Ge.name=`clouds`,Ge.frustumCulled=!1,Ge.renderOrder=905;let Ke=new ee;for(let e=0;e<138;e++){let t=e%4==0,n=t?330+Re()*500:560+Re()*1310;if(t){let e=(Re()<.5?-1:1)*(730+Re()*2300);Ke.position.fromArray(Ne.world(-1450-Re()*4800,e,We-90+Re()*650))}else Ke.position.set(-5500+Re()*22300,930+Re()*1850,-11400+Re()*16900);Ke.scale.set(n,n*(.38+Re()*.29),1),Ke.updateMatrix(),Ge.setMatrixAt(e,Ke.matrix)}let Ye=new Z,Xe=new Z(x===`sxm`?250:200,120,330);function Ze(e){Ye.copy(e);let{d:t,r:n}=Ne;for(let r=0;r<16;r++){let i=r*2.4,a=Math.sqrt((r+.5)/16),o=Math.cos(i)*a*.8*Xe.x,s=Math.sin(i)*a*.9*Xe.z,c=330-120*a+r%3*60;Ke.position.set(e.x+t[0]*o+n[0]*s,e.y+(.5-a)*80+26*Math.sin(r*1.7),e.z+t[1]*o+n[1]*s),Ke.rotation.set(0,0,0),Ke.scale.set(c,c*.62,1),Ke.updateMatrix(),Ge.setMatrixAt(r,Ke.matrix)}Ge.instanceMatrix.needsUpdate=!0}Ge.geometry.setAttribute(`close`,new L(Float32Array.from({length:138},(e,t)=>+(t<16)),1));function Qe(e){let t=e.x-Ye.x,n=e.z-Ye.z,{d:r,r:i}=Ne;return 1-Tr(.55,1.02,Math.hypot((t*r[0]+n*r[1])/Xe.x,(t*i[0]+n*i[1])/Xe.z,(e.y-Ye.y)/Xe.y))}Ge.geometry.setAttribute(`row`,new L(Float32Array.from({length:138},(e,t)=>t<16?t%3:[0,7,2,1,6,5,3,4][t*5%8]+(t*7%3?0:.5)),1));let $e=Array.from({length:122},(e,t)=>{let n=Ge.instanceMatrix.array,r=(t+16)*16,i=n[r+12],a=n[r+14],o=i*.031+a*.067;return{x:i,y:n[r+13],z:a,w:n[r],h:n[r+5],pace:.8+.4*(o-Math.floor(o))}});function nt(e,t){let n=0;for(let r of $e){let i=Math.abs(e.y-r.y)/(r.h*.36),a=Math.abs(e.z-r.z)/(r.w*.36);if(i>1||a>1)continue;let o=ue.euclideanModulo(r.x-t*r.pace-e.x+11500,23e3)-11500;n=Math.max(n,1-Tr(.45,1,Math.hypot(o/(r.w*.36),i,a)))}return n}U.add(Ge);let it=wk(y,Y,aj);A.info.autoReset=!1;let at=KA(y,A,{clouds:Ge,cloudMat:Ue}),st=OA(y,A,q);U.add(it);let ct=new ne(`#ffcf98`,2.4),lt=x===`sfg`?-1:1,ft=new Z,pt=new E(`#d6edff`,`#ffe0bd`,1.16);U.add(ct,pt);let mt=IA(A,ct,U),ht=2*Math.floor(Ne.length/40),gt=new _t(y(new m(.07,.1,.34,8)),y(new g({color:`#ffb347`,fog:!1})),ht);gt.frustumCulled=!1,gt.visible=!1,U.add(gt),r.addEventListener(`abort`,()=>{for(let e of v)e.dispose();gt.dispose(),Ge.dispose(),A.dispose()},{once:!0});let vt=e=>{Object.assign(e.uniforms,we),e.vertexShader=`attribute vec3 surf; varying vec3 vSurf;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vSurf = surf;`),e.fragmentShader=oj+`
varying vec3 vSurf;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vSurf.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vSurf.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * vSurf.z;`).replace(`#include <fog_fragment>`,wn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`)).replace(`#include <dithering_fragment>`,aj)},yt=y(new qe({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.85}));yt.onBeforeCompile=vt;let bt={value:0},xt={value:0},St={value:!1},Ct={get value(){return St.value&&h>0}},wt=new Z,Et=new Tt;function Dt(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=[],r=[],i=[];e.traverse(e=>{e.isMesh&&r.push(e)}),r.sort((e,t)=>nj.indexOf(e.material.name)-nj.indexOf(t.material.name));let a=0,s=0;for(let e of r){Et.multiplyMatrices(t,e.matrixWorld);let{position:r,normal:c}=e.geometry.attributes,l=r.count,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l*3),p=new Float32Array(l*3),m=tj[e.material.name],h=m?new J(m[0]):e.material.color,g=m?[m[1],m[2],m[3]||0]:[e.material.roughness,e.material.metalness,0];for(let e=0;e<l;e++)wt.fromBufferAttribute(r,e).applyMatrix4(Et).toArray(u,e*3),wt.fromBufferAttribute(c,e).transformDirection(Et).toArray(d,e*3),h.toArray(f,e*3),p.set(g,e*3);let _=new et().setIndex(e.geometry.index);_.setAttribute(`position`,new o(u,3)),_.setAttribute(`normal`,new o(d,3)),_.setAttribute(`color`,new o(f,3)),_.setAttribute(`surf`,new o(p,3)),n.push(_),rj.includes(e.material.name)&&i.push([a,a+l,h]),a+=l,nj.includes(e.material.name)||(s+=_.index.count),e.geometry.dispose(),e.material.dispose()}let c=new V(y(dn(n)),yt);c.userData={glass:i,bare:s};for(let e of n)e.dispose();return c.name=e.name,c.position.copy(e.position),c.quaternion.copy(e.quaternion),c.scale.copy(e.scale),c}let Ot=new O().add(...ae.scene.children.slice().map(e=>Dt(e)));Ot.rotation.order=`YXZ`;let kt=me?new O().add(...me.scene.children.slice().map(e=>Dt(e))):Ot,At=Ot.getObjectByName(`Gear`)||new O,jt=Ot.getObjectByName(`Airframe`),Mt=D?.022:.036,Nt=MA(Ot),Pt=NA(Ot,y,W.fill,_e);Ot.updateMatrixWorld(!0);let Ft=new ke().setFromObject(Ot),Bt=-Ft.min.y,Vt={...we,clock:bt,treesEnd:{value:1e5},keyDir:{value:_e},sunDir:{value:_e},keyCol:{value:ct.color},lampsOn:xt,flick:{value:0},shade:{value:1},dusk:{value:1},harbour:Ct},Ht=Lt(Me,Ne,Fe),Ut=zt(x,Ne,Ht,Bt),Gt=.7;for(let e=Array(9);Gt<.9&&Ut(Gt,e)[1]-Bt-Ne.elevation>.08;)Gt+=.002;let Yt=[],Qt=Array(9);Ut(.2,Qt),Ze(new Z().fromArray(Qt));let en=P.userData.seat,pn=D?new Z(en*.82,.74,-4.1):new Z(en,1.22,-16.7);P.position.copy(pn),D&&P.scale.setScalar(.82);for(let e=0;e<=100;e++)Yt.push(...Ut(e/100,Qt).slice(3,6));let{sharp:mn,close:yn,sharpen:Sn}=te;Object.assign(Vt,mn.uniforms,yn.uniforms);let Cn=0,Q=()=>new Promise(e=>setTimeout(()=>{!d&&!r.aborted&&Cn<U.children.length&&(st.ahead(U.children.slice(Cn),K,U),Cn=U.children.length),e()}));await Q();let Tn=rn(y,F,Vt,Y,Yt),En=await iO(y,x,oe,UD(F.field,Pe),Vt,xt,QD(Ut),F.near.inland,Ht);c(.55);let Dn=uD(y,{jet:Ot,prop:kt},En.userData.fleet,[`Apricot`,`Cinder`,`Lagoon`].map(e=>new J(tj[e][0])));En.add(Dn);for(let e of Pt){let{index:t,attributes:{position:n}}=e.geometry,r=[];for(let e=0;e<t.count;e+=3){let i=[0,1,2].map(n=>t.getX(e+n));i.every(e=>Math.hypot(n.getX(e),n.getY(e))<.25)&&r.push(...i)}e.geometry=y(e.geometry.clone()).setIndex(r)}await Q();let On=Xt(y,x,F,Ne,Fe),kn=await ek(y,x,F,Fe,Vt,bt,r,se);if(c(.62),await Q(),r.aborted){for(let e of v)e.dispose();return}Ot.add(P);let An=new Z,jn=new Z;Ot.updateMatrixWorld(!0);for(let e of Ot.children)if(e.isMesh)for(let t=0,n=e.geometry.attributes.position;t<n.count;t++)jn.fromBufferAttribute(n,t).applyMatrix4(e.matrix).x>An.x&&An.copy(jn);let Mn=YA(y,An,D?22:40,Y,bt);U.add(Mn.group);let Nn=await Tn;if(r.aborted){for(let e of v)e.dispose();return}U.add(Nn,En,...On,...kn.meshes,Ot);let Pn=En.getObjectByName(`buildings`);Pn.castShadow=!0,mt.receive(Nn,...En.children.filter(e=>e.isMesh&&e.name!==`contact`),...Dn.children,...Ot.children.filter(e=>e!==P));let Fn=At.position.y,In=At.scale.y,Ln=-.956;await Q();let Rn=fk(y,F,Vt,Fe,x,{light:W,water:B,noise:Y});U.add(Rn),!d&&!a&&Rn.userData.prepare(!1);let zn=En.userData.roofs,Bn=(e,t)=>Math.max(Rn.userData.roofAt(e,t)+3,Fe(e,t)+3,Fe(e+12,t)+2,Fe(e-12,t)+2,Fe(e,t+12)+2,Fe(e,t-12)+2,(zn.get(Math.floor(e/16)+`,`+Math.floor(t/16))||0)+3);await Q();let Vn=cn(y,F,Vt,Ne,x),Hn=Ck(y,F,Vt,Y);U.add(Vn,Hn);let Un=an(y,F.berths,Vt,bt,F.far.sway,Y),Wn=tn(y,Vt,Y);U.add(Un,Wn);let Gn=y($t()),Kn=F.island.places.find(e=>e.name===(x===`sxm`?`Maho Beach`:`Grand Case`)),qn=[];for(let e=90;e<900&&qn.length<7;e+=55)for(let t=e;t<e+6.28&&qn.length<7;t+=1.3){let n=Kn.x+Math.cos(t)*e,r=Kn.z+Math.sin(t)*e,i=F.near.offshore(n,r);i>45&&i<300&&qn.every(e=>Math.hypot(e[0]-n,e[1]-r)>90)&&qn.push([n,r,t*2.4])}let Jn=y(new _t(Gn,yt,qn.length));Jn.frustumCulled=!1,U.add(Jn);let Yn=hD(y,Ne,F,bt);U.add(Yn);let Xn=new V(y(new C(D?24:44,D?24:44)),y(new g({color:`#10141c`,map:y(R),transparent:!0,depthWrite:!1})));Xn.rotation.x=-Math.PI/2,U.add(Xn),await Q();let Zn=Math.max(40,Math.min(190,Ht.wall)),Qn=vn(Ht,Zn,Fe,It(F.field,Fe,F.airport.ground)),$n=gn(y,aj,{...we,glsl:oj},Zn,x,document.documentElement.lang,vt,W,{noiseMap:Y,lampsOn:xt,floor:Qn,wall:Ht}),er=$n.userData.front;$n.position.set(Ht.x,Ht.y,Ht.z),$n.rotation.y=Math.atan2(-Ht.n[1],Ht.n[0]),er.position.copy($n.position),er.rotation.copy($n.rotation);let tr=fn(y,Ht,Zn,x===`sfg`,{light:W,water:B,noise:Y,detail:F.detail},Vt,Qn);kn.stand(tr.userData.palms),U.add($n,er,tr),mt.receive(er,Rn,...tr.children);let nr=new Float32Array(9),rr=new Z;function ir(e){return e.project(K),{x:(e.x+1)*Se/2,y:(1-e.y)*Ce/2,visible:Math.abs(e.x)<1&&Math.abs(e.y)<1&&Math.abs(e.z)<1}}function ar(e){return(e===`jet`||e===`tail`)&&!Dr?ir((e===`jet`?rr.set(0,0,D?-7:-19):rr.set(0,D?3:7.6,D?8:18)).applyQuaternion(Ot.quaternion).add(Ot.position)):e===`board`?[1,-1].map(e=>ir($n.localToWorld(rr.set(0,_n.y+e*_n.h/2,e*_n.w/2)))):null}let or=0,sr=-1,cr=0,lr=f?(()=>{let e=A.getContext(),t=e.getExtension(`EXT_disjoint_timer_query_webgl2`),n=[];return(r,i)=>{if(!t)return i();let a=e.createQuery();for(e.beginQuery(t.TIME_ELAPSED_EXT,a),i(),e.endQuery(t.TIME_ELAPSED_EXT),n.push([r+`|`+fr.off,a]);n.length&&e.getQueryParameter(n[0][1],e.QUERY_RESULT_AVAILABLE);){let[r,i]=n.shift(),a=(fr.gpu||={})[r]||=[];e.getParameter(t.GPU_DISJOINT_EXT)||(a.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e6),a.length>600&&a.shift()),e.deleteQuery(i)}}})():(e,t)=>t();if(f){let e=A.shadowMap.render.bind(A.shadowMap);A.shadowMap.render=(...t)=>ct.shadow.needsUpdate?lr(`shadow`,()=>e(...t)):e(...t)}let ur=new Float32Array(sj[0].length-1);function dr(e){let t=0;for(;t<sj.length-2&&e>sj[t+1][0];)t++;or=t;let n=sj[t],r=sj[t+1],i=Tr(n[0],r[0],e);for(let e=1;e<n.length;e++)ur[e-1]=n[e]+(r[e]-n[e])*i;return ur}let fr={sunDir:ge.toArray(),p:0,glow:1,off:``},pr=0,mr=0,hr=0,gr=0,_r=null,$=0,vr=0,yr=0,br=0,xr=new Z,Sr=new Z;new J;let Cr=new ot(1,1),wr=ue.clamp,Tr=(e,t,n)=>{let r=wr((n-e)/(t-e),0,1);return r*r*(3-2*r)},Er=null,Dr=!1,Or=SA({keep:y,moon:xe,noiseMap:Y,clock:bt,skyUniforms:Te,coast:F.far.texture,coastRect:X(F.far.rect)});U.add(Or.group);let kr=new J(1,1,1),Ar=null,jr=1,Mr=-1,Nr=()=>Ar??=CA({keep:y,shared:Vt,clock:bt,wing:An,jet:Ot,land:F,size:D?[8,9]:[18,16],tier:()=>h,height:Fe,lampsOn:xt,signal:r,stands:En.userData.fleet.filter(e=>Math.hypot(e.x-Ht.x,e.z-Ht.z)>95)}).then(e=>{r.aborted||(U.add(e.group),Ar=e)},e=>{r.aborted||console.warn(`lamps: ${e.message}`)});function Pr(){he.step();let e=he.now().getTime();if(Math.abs(e-Mr)<1e3)return;if(Mr=e,W.set(on(he.now(),ge).height),W.night<.3){let e=Math.hypot(ge.x,ge.z)||1,t=Math.max(ge.y,.12),n=Math.sqrt(1-t*t)/e;_e.set(ge.x*n,t,ge.z*n)}else _e.copy(G);let t=Math.min(1,W.power/2.4);jr=t*(1-.7*W.night),Vt.shade.value=jr,Vt.dusk.value=Math.max(1,W.soft/1.16),xt.value=W.lamps,St.value=W.lamps>.02,W.lamps>0&&Nr();let n=Math.atan2(ge.z,ge.x);Te.yaw.value=$A(n),U.environmentRotation.y=-n,Te.night.value=W.night,Te.sunUp.value=Tr(-.03,.02,ge.y),ct.color.copy(W.key),pt.color.copy(W.fill),pt.groundColor.copy(W.ground),pt.intensity=W.soft;let r=(e,t)=>e.copy(t).multiply(W.unveil).setRGB(Math.min(e.r,1),Math.min(e.g,1),Math.min(e.b,1));r(U.fog.color,W.fog),r(we.sunHaze.value,W.sunHaze);let i=je.material.uniforms;i.glintCol.value.copy(W.key).multiplyScalar(1.7*Te.sunUp.value),i.wetLight.value.copy(W.fill).multiplyScalar(.42).lerp(kr,Tr(.25,1,t)*(.42+.58*Tr(.02,.42,ge.y))),i.foamLight.value=.55+.45*Math.min(1,W.power/3),it.material.uniforms.fold.value.copy(W.mid).multiplyScalar(.72),it.material.uniforms.lit.value.copy(W.light),Or.set(W)}let Fr=new Z,Ir=new ut().setFromAxisAngle(new Z(1,0,0),-Math.PI/2),Lr=new ut,Rr=new Z(0,1,0),zr=new Z;function Br(e,t,n){let{x:r,y:i,z:a}=Ot.position,o=0,s=r,c=a;for(let e=0;e<3;e++)s=r-(i-o)*_e.x/_e.y,c=a-(i-o)*_e.z/_e.y,o=Math.max(0,Fe(s,c));let l=i-o-Bt;Xn.visible=l<t,Xn.visible&&(zr.set(Math.max(0,Fe(s-9,c))-Math.max(0,Fe(s+9,c)),18,Math.max(0,Fe(s,c-9))-Math.max(0,Fe(s,c+9))).normalize(),Xn.position.set(s,o+.45,c),Xn.quaternion.setFromAxisAngle(Rr,e).multiply(Ir).premultiply(Lr.setFromUnitVectors(Rr,zr)),Xn.scale.setScalar(1+Math.max(0,l)*.001),Xn.material.opacity=.56*(1-Tr(8,t,l))*n)}let Vr=D?[9,2.4,-7]:[21,4.5,-27],Hr=new Z,Ur=new ee,Wr=new ut,Gr=1,Kr=!1;function qr(){fr.glide===void 0&&!Kr&&(Gr=Math.min(1,Gr+mr/3.4*(1+60*fr.p)));let e=fr.glide??Gr;if(e>=1)return;let t=1-e*e*e*(e*(6*e-15)+10);Ot.updateMatrixWorld();let n=Math.sign(rr.copy(K.position).applyMatrix4(Ur.matrix.copy(Ot.matrixWorld).invert()).x)||1;Hr.set(Vr[0]*n,Vr[1],Vr[2]).applyMatrix4(Ot.matrixWorld),Wr.copy(K.quaternion),Ur.position.copy(K.position).lerp(Hr,t),K.position.copy(Ur.position),K.lookAt(rr.set(0,D?.6:1,D?-2:-6).applyMatrix4(Ot.matrixWorld)),K.quaternion.slerp(Wr,1-Tr(0,.55,t))}let Jr=-1,Yr=0,Xr=new Z,Zr=new ot;function Qr(){Ut($,nr);let[e,t,n,r,i,a]=dr($);Ot.position.fromArray(nr),Ot.rotation.set(e*Math.PI/180,Ne.yaw,t*lt*Math.PI/180);let o=bt.value,s=1+1.2*Math.max(0,Math.sin(o*.37)*Math.sin(o*.13+1))+.8*Tr(.18,.26,$)*(1-Tr(.34,.42,$)),c=d?0:(1-Tr(.7,.785,$))*s;Ot.position.y+=.19*c*(Math.sin(o*.83)+.5*Math.sin(o*2.1+1)),Ot.rotation.x+=.0035*c*Math.sin(o*1.07+2),Ot.rotation.z+=.012*c*(Math.sin(o*.71)+.4*Math.sin(o*1.9));let l=D?1:n;Nt(Tr(.14,.42,$)),At.visible=l>.02,At.scale.y=In*l,At.position.y=Ln+(Fn-Ln)*l,xr.fromArray(nr,3),Sr.fromArray(nr,6);let u=Tr(.6,.67,$)*(1-Tr(.73,.79,$));xr.sub(Ot.position).multiply(rr.set(1+1.8*u,1,1+1.8*u)).add(Ot.position);let p=Tr(.605,.66,$)*(1-Tr(.74,.8,$)),m=Tr(.17,.2,$)*(1-Tr(.3,.36,$)),h=ue.lerp(r+(58-r)*m,2*Math.atan((D?14:24)/xr.distanceTo(Ot.position))*180/Math.PI,p);gr+=(Tr(.06,.5,Math.abs(pr))*(1-p)*(1-Tr(.8,.88,$))-gr)*(1-Math.exp(-mr/.22));let g=Se/Ce,_=$>.197&&$<.34?1-Tr(.292,.325,$):0;Dr=$>.197&&$<.297,P.visible=Dr;for(let e of Ot.children)e!==P&&e!==At&&(e.visible=!Dr);if(Dr&&(At.visible=!1),K.up.set(0,1,0),_){let e=4.5*Tr(.272,.3,$),r=.004*it.material.uniforms.depth.value+8e-4;Ot.updateMatrixWorld(),Fr.copy(pn),Fr.z-=e,Fr.x+=r*Math.sin(bt.value*23),Fr.y+=.3*Tr(.268,.285,$)+r*Math.sin(bt.value*31+1),xr.lerp(Fr.applyMatrix4(Ot.matrixWorld),_),Sr.lerp(Fr.copy(pn).setZ(pn.z-400).setY(pn.y-34).applyMatrix4(Ot.matrixWorld),_),K.up.applyQuaternion(Ot.quaternion).lerp(Rr,1-_).normalize(),P.userData.fade(Tr(.197,.207,$)*(1-Tr(.284,.296,$))),P.userData.light(ge,Ot.quaternion),P.userData.day(1-.9*W.lamps),P.userData.hands(Math.sin(bt.value*.9)*.05-t*Math.PI/180*.6,0,.32),bt.value-Jr>.12&&(Jr=bt.value,P.userData.draw({kt:D?118-26*Tr(.2,.3,$):262-70*Tr(.2,.3,$),ft:fr.ft??Ot.position.y*3.281,heading:-Ne.yaw,pitch:Ot.rotation.x,roll:Ot.rotation.z,x:Ot.position.x,z:Ot.position.z,power:.32,gear:n,reach:15e3}))}let v=Tr(.36,.46,$)*(1-Tr(.51,.6,$)),y=1-Tr(.58,1,g),b=y*(1-Tr(.06,.16,$));if(b&&xr.sub(Sr).multiplyScalar(1+.22*b).add(Sr),y&&v&&xr.sub(Sr).multiplyScalar(1+(D?.34:.24)*v*y).add(Sr),D&&y&&(xr.y+=7*y*Tr(.302,.325,$)*(1-Tr(.34,.385,$))),xr.y=Math.max(xr.y,Bn(xr.x,xr.z)),f&&fr.view&&(xr.fromArray(fr.view,0),Sr.fromArray(fr.view,3)),K.fov=Math.max(h,2*Math.atan(Math.tan(h*.45*Math.PI/180)/g)*180/Math.PI),gr>.002){let e=xr.distanceTo(Ot.position)/(D?26:46),t=1+Math.min(.5,Math.max(.14,e-1))*gr;K.fov=Math.min(100,2*Math.atan(Math.tan(K.fov*Math.PI/360)*t)*180/Math.PI),!_&&e>1.14&&(rr.copy(xr),xr.sub(Ot.position).divideScalar(t).add(Ot.position),xr.y=Math.max(xr.y,Bn(xr.x,xr.z)),Sr.add(xr).sub(rr))}if($>.9){let e=2*Math.tan(K.fov*Math.PI/360),t=Math.max(_n.w/(.94*g*e),_n.h/(.52*e)),n=xr.distanceTo(Sr);n<t&&xr.sub(Sr).multiplyScalar(ue.lerp(1,t/n,Tr(.9,.96,$))).add(Sr)}K.position.copy(xr),K.near=_?.32:wr(xr.distanceTo(Ot.position)*.03,.8,3),K.lookAt(Sr);let x=Math.atan2(Sr.x-xr.x,Sr.z-xr.z);if(mr&&_r!==null){let e=Math.atan2(Math.sin(x-_r),Math.cos(x-_r))/mr;hr+=(wr(-e*.16,-.07,.07)*(1-_)*(1-Tr(.86,.93,$))-hr)*(1-Math.exp(-mr/.28))}_r=x,K.rotateZ(hr);let S=Mn.since();S<1.2&&(K.position.y+=.16*Math.exp(-4.5*S)*Math.sin(S*27),K.rotateX(.004*Math.exp(-4*S)*Math.sin(S*31))),Br(Ne.yaw,100,jr);let C=Tr(.03,.2,$)*(1-Tr(.82,.94,$));K.rotateY(vr*.018*C),K.rotateX(yr*.012*C);let w=Math.min(1,g)**2,T=g>1?.092*Tr(.9,.96,$):0;qr(),K.setViewOffset(Se,Ce,-i*w*Se/2,(a/2+T)*Ce,Se,Ce)}function $r(t=0){Pr();for(let e of Pt)e.rotation.z=t*.009;Er||Qr(),Mn.group.visible=!Er,Er||Mn.update(Ot,Dr?0:Tr(.34,.4,$)*(1-Tr(.74,.79,$))*(1-.85*W.night),mr),Er||Mn.stream(K,Dr?0:Tr(.02,.07,$)*(1-Tr(.5,.6,$)),mr),Er&&(Ot.visible?Br(Ot.rotation.y,420,jr):Xn.visible=!1),K.updateMatrixWorld(),Ee.position.copy(K.position),je.position.set(K.position.x,0,K.position.z),rr.copy(ge.y>-.05?ge:xe).multiplyScalar(8e3).add(K.position).applyMatrix4(K.matrixWorldInverse),rr.z<0?(rr.applyMatrix4(K.projectionMatrix),we.sunPx.value.set((rr.x+1)*Cr.x/2,(rr.y+1)*Cr.y/2,Cr.y)):we.sunPx.value.set(-1e5,-1e5,Cr.y),U.fog.far=11e3+16*K.position.y,U.fog.near=500+2*K.position.y;let n=je.material.uniforms;n.fogN.value=U.fog.near,n.fogF.value=U.fog.far,n.air.value.copy(U.fog.color),n.sandy.value.set(p.sand),n.shallow.value.set(p.shallow),n.deep.value.set(p.deep),n.teal.value.set(p.teal),n.time.value=t/1600,bt.value=t/1e3,Rn.userData.update(K,h,!!Er,$),Vn.userData.update(K,h,!!Er,$,Er&&Ni.flight?.land),Hn.userData.update(K,h>0&&(!!Er||$>.22&&$<.81)),Wn.userData.update(K),Un.visible=!Er&&$>.12&&$<.92,Un.visible&&Un.userData.update(K),Jn.visible=!!Er||$>.3&&$<.8,Jn.visible&&(qn.forEach(([e,n,r],i)=>{Ke.position.set(e,Jt(e,n,bt.value)*.76,n),Ke.rotation.set(.05*Math.sin(t/900+i*2),r,0),Ke.scale.setScalar(1),Ke.updateMatrix(),Jn.setMatrixAt(i,Ke.matrix)}),Jn.instanceMatrix.needsUpdate=!0);let r=Er?0:Tr(.24,.5,$)*(1-Tr(.74,.89,$));if(ct.intensity=fr.off.includes(`key`)?2.4:W.power+.2*r,Er?ft.copy(Ot.visible?Ot.position:K.position):ft.copy(Ot.position).lerp(Sr,Tr(.86,.95,$)),mt.follow(ft,_e,(Er||$>.5)&&!fr.off.includes(`shadow`),Er?0:Tr(.84,.92,$)),U.environmentIntensity=W.probe-.06*r,Ge.visible=!!Er||$<.93,Ge.visible){let e=Ue.uniforms;e.drift.value=bt.value*7,e.seconds.value=bt.value,e.fade.value=Er?1:1-Tr(.33,.4,$)}let i=Er?.62*(Ni.cloudy=nt(K.position,bt.value*7)):$>.4?0:Qe(K.position);Yr+=(+(i>.12)-Yr)*(1-Math.exp(-mr/(i>.12?.7:2.2))),Xr.set(0,0,-400).applyMatrix4(Ot.matrixWorld).project(K),st.rain(d||Yr<.01?0:Yr*(P.visible?1:.55),bt.value,Xr.z<1?Zr.set(ue.clamp(Xr.x*.5+.5,-.5,1.5),ue.clamp(Xr.y*.5+.5,-.5,1.5)):Zr.set(.5,.4),K,P.visible?5:0),Er?it.material.uniforms.ahead.value.copy(Zr):it.material.uniforms.ahead.value.set(.5,.5),it.visible=i>0,it.material.uniforms.depth.value=i,it.material.uniforms.travel.value=Er?bt.value*.9:$*90+t*22e-5,it.material.uniforms.aspect.value=Se/Ce;let a=$n.material.uniforms;a.lit.value=Math.max(.4*Tr(.55,.62,$),Tr(.78,.9,$)),a.flip.value=1-Tr(.86,.895,$)+Tr(.9,.985,$),$n.visible=!Er&&a.lit.value>0,$n.renderOrder=903,!Er&&$>.3&&(d||e.classList.contains(`live`))&&tr.userData.grow($>.8),er.visible=!Er&&$>.5,tr.visible=!Er&&$>.66,Yn.visible=!Er&&h>0&&$>.66&&$<.92,gt.visible=St.value;let o=1+5*Tr(.84,.95,$)*(1-Tr(.95,1,$));if(gt.visible&&o!==br){br=o,Ke.rotation.set(0,Ne.yaw,0),Ke.scale.set(1,1,o);for(let e=0;e<ht/2;e++)for(let t of[-1,1])Ke.position.fromArray(Ne.world((e+.5)*40,t*(Ne.width/2+1.5),.6)),Ke.updateMatrix(),gt.setMatrixAt(e*2+(t>0),Ke.matrix);gt.instanceMatrix.needsUpdate=!0}if(gt.material.color.set(`#fff0d6`).multiplyScalar(.4+1.2*W.lamps),Nn.userData.update(K,h,!!Er),Dn.visible=En.userData.update(K),kn.update(K,h,{light:ct,dir:_e,sun:ge,fog:U.fog.color,focus:ft,extent:mt.extent()}),f&&(fr.sun=[we.sunPx.value.x/Cr.x,1-we.sunPx.value.y/Cr.y],ge.toArray(fr.sunDir)),jt.geometry.setDrawRange(0,!h&&2*K.position.distanceTo(Ot.position)*Math.tan(K.fov*Math.PI/360)/Cr.y>Mt*1.4?jt.userData.bare:1/0),Or.update(K,Cr.y),Ar?.update?.(K,Cr.y,!!Er||$<.95),A.info.reset(),A.setRenderTarget(st.world),st.aim(K,Ot.visible?Ot:null,Ft,P.visible),Vt.flick.value=st.turn,A.render(U,K),st.settle(K),W.glare>0&&ge.y>-.03&&!fr.off.includes(`flare`)&&lr(`fx`,()=>{let e=at.draw(K,ge,Bn,{tier:h,cloudsOn:Ge.visible,time:t,frame:cr++,strength:W.glare,colour:W.glow,shafts:!fr.off.includes(`rays`)});f&&(fr.fx=e)}),st.focus(Er||d?0:.4*(1-Tr(.03,.08,$)),K.position.distanceTo(Ot.position),K),st.print(t,W.lamps),!Er&&!d&&(sr!==$||$>.89||$>.2&&$<.62)){sr=$;let t=($-sj[or][0])/(sj[or+1][0]-sj[or][0]),n={p:$,beat:or,t,anchor:ar};e.dispatchEvent(new CustomEvent(`hero:progress`,{detail:n})),fr.ft=n.ft}}let ei=[],ti,ni=``,ri=-1,ii=0;function ai(e,t){if(ni!==`${e}x${t}@${devicePixelRatio}`){ni=`${e}x${t}@${devicePixelRatio}`,ei=LA(q,devicePixelRatio,e*t);let n=ti?ti.level:q?ei.findIndex(e=>e.ratio>=Math.min(1.5,ei.at(-1).ratio)):ei.findLastIndex(e=>e.tier<=h);ti=RA(ei.length,Math.min(Math.max(n,0),ei.length-1))}let n=ei[ti.level];return h=n.tier,n.ratio}function oi(){let e=t.parentElement;if(!e?.clientWidth||!e.clientHeight)return;let n=e.clientWidth,r=e.clientHeight,i=_?Math.min(devicePixelRatio,+l.get(`ratio`)||[.72,1,1.5][h]):ai(n,r),a=_?Math.min(devicePixelRatio,Math.max(i,+l.get(`screen`)||1)):ei[ti.level].screen;if(n!==Se||r!==Ce||i!==ii||h!==ri||a!==A.getPixelRatio()){if(!h!=!ri){let{color:e}=jt.geometry.attributes;for(let[t,n,r]of jt.userData.glass)for(let i=t;i<n;i++)(h?r:ij).toArray(e.array,i*3);e.needsUpdate=!0}Se=n,Ce=r,ri=h,ii=i,a!==A.getPixelRatio()&&A.setPixelRatio(a),je.geometry=Oe(),Ge.count=h?138:90,mt.tier(h),(A.getSize(Cr).x!==Se||Cr.y!==Ce)&&A.setSize(Se,Ce,!1),Cr.set(Math.round(Se*i),Math.round(Ce*i)),st.resize(Cr.x,Cr.y,h),at.resize(Cr.x,Cr.y,h),K.aspect=Se/Ce,K.updateProjectionMatrix()}}let si=13.3,ci=!1,li=0,ui=async()=>{let e=1e3;for(let t=0,n=0;t<24&&!r.aborted;t++){let r=await new Promise(requestAnimationFrame);t&&r-n>3&&(e=Math.min(e,r-n)),n=r}return e},di=null;async function fi(e,t){if(_)return;si=await(di??=ui())>15?16.2:13.3;let n=A.getContext(),i=new Uint8Array(4),a=()=>n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,i),o=`sxmjobs.sharp.${x}${e}.${Se}x${Ce}`,s=ei.length-1,c=async i=>{ti.fresh(0,i,i),oi();let o=1e3;t(),a();for(let e=0;e<3;e++){let i=performance.now();for(let e=0;e<5;e++)t(),n.flush();if(a(),o=Math.min(o,(performance.now()-i)/5),await new Promise(requestAnimationFrame),o<si||o>si*(e?1.3:2)||r.aborted)break}return f&&(fr.costs??=[]).push([e+i,+o.toFixed(1)]),o},l=ti.level,u=null;try{u=sessionStorage.getItem(o)}catch{}if(u!==null&&+u<=s)l=+u;else{ci=!0,!q&&h===1&&(l=Math.max(0,ei.findIndex(e=>e.tier===1)));let e=l,t=await c(e),n=e=>e.ratio**2+(q?.15*e.screen**2:0),r=q?.1:.5,i=i=>t*(r+(1-r)*n(ei[i])/n(ei[e]))*1.4**(ei[i].tier-ei[e].tier);for(;l>0&&i(l)>si;)l--;for(;l<s&&i(l+1)<=si;)l++;if(l>e)for(t=await c(l),e=l;l>0&&i(l)>si;)l--;ci=!1;try{sessionStorage.setItem(o,l)}catch{}}li=l,ti.fresh(0,l,l),oi()}if(oi(),!d){c(.68),Pr(),await Ar;let e=st.compile(U,K);c(.72),bn.on&&hn(),di??=ui();let t=new Set;U.traverse(e=>{for(let n of[e.material].flat())if(n)for(let e of[...Object.values(n),...Object.values(n.uniforms||{}).map(e=>e?.value)])e?.isTexture&&!e.isRenderTargetTexture&&t.add(e)});for(let e of t){if(r.aborted)return;A.initTexture(e),await Q()}if(await e,c(.8),!a)for(let e of uj){if(r.aborted)return;$=e,$r(),A.getContext().flush(),await new Promise(requestAnimationFrame)}if(c(.9),a||await fi(``,()=>{$=lj,$r()}),$=0,r.aborted)return;c(.97)}let pi={signal:r,passive:!0},mi=e.offsetHeight;if(addEventListener(`resize`,()=>{let t=mi,n=fr.p;mi=e.offsetHeight,t!==mi&&!Er&&n>0&&n<1&&scrollTo({top:e.offsetTop+n*(mi-innerHeight),behavior:`instant`}),oi()},pi),oi(),d&&!a){$=fr.p,$r(),e.classList.add(`live`),document.title=`still-ready`;return}let hi;a||(e.classList.add(`cine-on`),cf.registerPlugin(Dh),hi=Dh.create({trigger:e,start:`top top`,end:`bottom bottom`,onUpdate:e=>{fr.p=e.progress}}),$=fr.p=hi.progress,$<.02&&(Gr=0,Kr=!0),$r(),e.classList.add(`live`),addEventListener(`pointermove`,e=>{Er||e.pointerType!==`mouse`||(vr=1-2*e.clientX/innerWidth,yr=1-2*e.clientY/innerHeight)},pi));let gi=!0,_i=0,vi=16,yi=0,bi=0,xi=0,Si=!1,Ci=0,wi=0,Ti=15e3,Ei=zA(),Di=()=>document.timeline?.currentTime??cf.ticker.time*1e3;ti?.fresh(Di(),ti.level,ti.level);let Oi=new IntersectionObserver(([e])=>{gi=e.isIntersecting,_i=0});Oi.observe(e);let ki=A.getContext(),Ai=[];function ji(e){let t=Di();if(xi&&Ei.hear(t-xi),xi=t,ci||Si&&t-_i<Ei.beat*1.5)return;if(document.hidden){_i=0;return}if(!Er&&(!hi||!gi||document.documentElement.classList.contains(`flying`)))return;if(Ai.length>1){let t=ki.getSyncParameter(Ai[0],ki.SYNC_STATUS)!==ki.SIGNALED&&e-Ai.since<.5;if(bi+=(t-bi)*.05,t)return;ki.deleteSync(Ai.shift())}if(t===_i)return;let n=_i?Ei.even(t-_i):16;if(_i=t,vi+=(Math.min(n,50)-vi)*.05,Ci=!Si&&Ei.beat<20&&(_||ti?.level===0)&&vi>Ei.beat*1.3?Ci+n:0,Ci>3e3&&(Si=!0,Ci=wi=0),Si&&(wi+=n)>Ti&&(Si=!1,vi=Ei.beat,Ti=Math.min(Ti*2,24e4)),!_&&ti?.frame(t,n,Er?ti.level<li:Math.abs(fr.p-$)<4e-4,bi)&&oi(),yi=(_?h:ti?.level)===0&&vi>45?yi+n:0,yi>4e3&&!f&&!Er)return i();if(f&&Object.assign(fr,{frame:si,tier:h,ratio:ii,ms:vi,late:bi}),!Er){let e=Math.min(n,100)/1e3,t=$,r=$-fr.p,i=(pr+cj*r)*e,a=Math.exp(-cj*e);pr=(pr-cj*i)*a,$=wr(fr.p+(r+i)*a,0,1),Math.abs(fr.p-$)<1e-5&&Math.abs(pr)<5e-4&&($=fr.p,pr=0),t<Gt&&$>=Gt&&$-t<.2&&Mn.touch(Ot,Ne.elevation),mr=e}try{Er&&Er(Math.min(n,100)/1e3,t),$r(t),Ai.push(ki.fenceSync(ki.SYNC_GPU_COMMANDS_COMPLETE,0)),Ai.since=e,ki.flush()}catch(e){i(),f&&console.error(e)}}function Mi(e){if(!(r.aborted||Er===e)){if(Er=e,yi=_i=0,Er){Xn.visible=!1,K.view=null,Dr=P.visible=!1,K.up.set(0,1,0);for(let e of Ot.children)e!==P&&(e.visible=!0)}else hi&&(Ot.visible=!0,Ot.scale.setScalar(1),P.scale.setScalar(D?.82:1),Ot.rotation.order=`YXZ`,$=fr.p=hi.progress,pr=hr=gr=0,_r=null,vr=yr=0,sr=-1);oi(),Si=!1,Ci=0,Ti=15e3,ti?.fresh(Di(),ti.level,ti.level)}}let Ni={hours:he,light:W,lampsOn:xt,scene:U,camera:K,renderer:A,print:st,height:Fe,floorAt:Bn,landmarks:()=>Rn.userData.prepare(!0),land:Nn,shared:Vt,sunLight:ct,geo:F,keep:y,jet:Ot,key:x,noiseMap:Y,veg:kn,dark:St,sun:ge,moon:xe,wing:An,skyUniforms:Te,tier:()=>h,setFree:Mi,resize:oi,frame:$r,tune:async(e,t)=>{await fi(e,t),ti?.fresh(Di(),ti.level,ti.level),_i=0},settle:()=>ti?.settle(Di()),stop:i,signal:r,rings:Ae.value,liner:Rn.userData.liner,roofAt:(e,t)=>Math.max(Rn.userData.roofAt(e,t),Ni.flight?.port.roofAt(e,t)??0),seat:pn,deck:P,wheels(e){Nt(e),At.visible=e>.02&&!P.visible,At.scale.y=In*e,At.position.y=Ln+(Fn-Ln)*e},gearDrop:Bt,touch:Gt,sharp:mn,close:yn,sharpen:Sn,announce:()=>{sr=-1},open:()=>{Kr=!1}};return cf.ticker.add(ji),a||setTimeout(()=>{!Er&&!r.aborted&&(Ni.sharpened=Sn())},1200),r.addEventListener(`abort`,()=>{Oi.disconnect(),hi?.kill(),cf.ticker.remove(ji),f&&(delete self.heroState,delete self.heroScene,delete self.heroRenderer,delete self.heroStats)},{once:!0}),f&&(fr.handle=Ni,self.heroState=fr,fr.mask=at.mask,fr.print=st,self.heroScene=U,self.heroRenderer=A,self.heroStats=()=>({terrain:Nn.userData.stats(),trees:kn.stats()}),xn(()=>import(`./debug-D0J4-t4b.js`).then(e=>{r.aborted||(e.panel({state:fr,look:p,signal:r}),fr.lamps=()=>e.placeLamps(Ni,Ni.flight.land.places))}),__vite__mapDeps([2,3]),import.meta.url)),Ni}export{ZA as LOOKS,Pa as n,dj as start,XA as t};