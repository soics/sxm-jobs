const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./boats-BwHVgI_Z.js","./rolldown-runtime-P3Pd_6ND.js","./engine-sound-8fDC8Wol.js","./debug-B9FFCLgt.js","./debug-D1olFxJD.css"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,$n as n,A as r,An as i,At as a,Bn as o,Bt as s,C as c,Cr as l,Ct as u,D as d,Dn as f,Dt as p,E as m,En as h,Er as g,Et as _,F as v,Ft as y,G as b,Gn as x,Gt as S,H as C,Hn as w,Ht as T,I as E,It as D,J as O,Jn as k,Kn as A,L as j,Lt as M,M as N,Mn as P,Mt as F,N as I,Nn as ee,Nt as te,O as ne,On as re,Ot as ie,P as ae,Pt as L,Qn as oe,R as se,Rn as R,Rt as z,S as ce,Sr as B,St as V,T as H,Tr as U,Tt as W,U as le,Ut as ue,V as G,Vn as de,Vt as fe,W as pe,Wn as me,X as he,Xn as ge,Xt as K,Yn as q,Yt as _e,Zn as ve,_r as J,_t as ye,a as be,ar as xe,at as Se,b as Y,br as Ce,bt as X,c as we,cr as Te,ct as Ee,d as De,dr as Oe,dt as ke,er as Ae,et as je,f as Me,fr as Ne,ft as Pe,g as Fe,gr as Ie,gt as Le,h as Re,hr as ze,ht as Be,i as Ve,ir as He,it as Ue,jn as We,jt as Ge,kn as Ke,kt as qe,l as Je,lr as Z,lt as Ye,m as Xe,mr as Ze,mt as Qe,nr as $e,nt as et,o as tt,or as nt,ot as rt,pr as it,pt as at,q as ot,qn as st,r as ct,rt as lt,s as ut,sr as dt,st as ft,tt as pt,ur as mt,ut as ht,v as gt,vr as _t,vt,w as yt,wr as bt,wt as xt,x as St,xr as Ct,xt as wt,y as Tt,yr as Et,yt as Dt,z as Ot,zn as kt,zt as At}from"./engine-sound-8fDC8Wol.js";import{B as jt,C as Mt,E as Nt,G as Pt,H as Ft,K as It,R as Lt,S as Rt,T as zt,U as Bt,V as Vt,X as Ht,Y as Ut,Z as Wt,_ as Gt,a as Kt,b as qt,c as Jt,d as Yt,f as Xt,g as Zt,i as Qt,l as $t,m as en,n as tn,o as nn,p as rn,q as an,r as on,s as sn,w as cn,x as ln,y as un}from"./boats-BwHVgI_Z.js";import{c as dn,d as fn,l as pn,n as mn,o as hn,r as gn,s as _n,u as vn}from"./shore-sound-Dh3pnIb-.js";import{n as yn,t as bn}from"./main-CoY7FXsF.js";function xn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Cn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Q={common:{diffuse:{value:new Re(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Re(0xffffff)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},wn={basic:{uniforms:l([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Cn.meshbasic_vert,fragmentShader:Cn.meshbasic_frag},lambert:{uniforms:l([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Cn.meshlambert_vert,fragmentShader:Cn.meshlambert_frag},phong:{uniforms:l([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cn.meshphong_vert,fragmentShader:Cn.meshphong_frag},standard:{uniforms:l([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cn.meshphysical_vert,fragmentShader:Cn.meshphysical_frag},toon:{uniforms:l([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Re(0)}}]),vertexShader:Cn.meshtoon_vert,fragmentShader:Cn.meshtoon_frag},matcap:{uniforms:l([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Cn.meshmatcap_vert,fragmentShader:Cn.meshmatcap_frag},points:{uniforms:l([Q.points,Q.fog]),vertexShader:Cn.points_vert,fragmentShader:Cn.points_frag},dashed:{uniforms:l([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cn.linedashed_vert,fragmentShader:Cn.linedashed_frag},depth:{uniforms:l([Q.common,Q.displacementmap]),vertexShader:Cn.depth_vert,fragmentShader:Cn.depth_frag},normal:{uniforms:l([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Cn.meshnormal_vert,fragmentShader:Cn.meshnormal_frag},sprite:{uniforms:l([Q.sprite,Q.fog]),vertexShader:Cn.sprite_vert,fragmentShader:Cn.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cn.background_vert,fragmentShader:Cn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Cn.backgroundCube_vert,fragmentShader:Cn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cn.cube_vert,fragmentShader:Cn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cn.equirect_vert,fragmentShader:Cn.equirect_frag},distance:{uniforms:l([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cn.distance_vert,fragmentShader:Cn.distance_frag},shadow:{uniforms:l([Q.lights,Q.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Cn.shadow_vert,fragmentShader:Cn.shadow_frag}};wn.physical={uniforms:l([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Cn.meshphysical_vert,fragmentShader:Cn.meshphysical_frag};var Tn={r:0,b:0,g:0},En=new Dt,Dn=new vt;Dn.set(-1,0,0,0,1,0,0,0,1);function On(e,t,n,r,i,a){let o=new Re(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new ut(1,1,1),new de({name:`BackgroundCubeMaterial`,uniforms:ze(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(En.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dn),l.material.toneMapped=Fe.getTransfer(i.colorSpace)!==kt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new M(2,2),new de({name:`BackgroundMaterial`,uniforms:ze(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Fe.getTransfer(i.colorSpace)!==kt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Tn,Ct(e)),n.buffers.color.setClear(Tn.r,Tn.g,Tn.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function kn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function An(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function jn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Mn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new D,s=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Nn=class extends it{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Y(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ut(5,5,5),i=new de({name:`CubemapFromEquirect`,uniforms:ze(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ye),new gt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pn=256,Fn=3,In=20,Ln=256,Rn=16,zn=3,Bn=new Z,Vn=new Re,Hn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gt(1,10,null),this._boxMesh=new X(new ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Bn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Vn));let h=new gt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pn,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Un(e,!1,!1),n=Math.log2(e)-Fn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Un(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gn(),this._integrationMaterial=Kn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Rn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-zn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ln*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Un(e,t,n){return new Nn(e,{minFilter:ht,generateMipmaps:t,type:C,colorSpace:Pe,depthBuffer:n})}function Wn(e,t,n){return new de({name:e,uniforms:t,vertexShader:Cn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Gn(){return Wn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ln}u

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
	`)}function Kn(){return Wn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rn}},`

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
	`)}function qn(){return Wn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${In}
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
	`)}function Jn(){return Wn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Yn(){return Wn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Nn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Hn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Hn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Zn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&g(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Qn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?oe:ve)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $n(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function er(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:_t(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function tr(e,t,n){let r=new WeakMap,i=new mt;function a(a,o,s){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new c(g,m,h,d);_.type=E,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=l[t],c=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(c,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=c.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new Te(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,l)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function nr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var rr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ir(e,t,n,r,i,a){let o=new it(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Je;u.setAttribute(`position`,new v([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new v([0,2,0,0,2,0],2));let f=new re({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new X(u,f),h=new L(-1,1,1,-1,0,1),g=null,_=null,y=!1,b,x=null,S=[],w=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,w=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new it(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}),c=new it(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new d(t,n),a===!0&&(l.format=m,l.type=$e)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=b,y=!0;let n=o,r=s;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,f.defines={},Fe.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=rr[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(p,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ar=new q,or=new d(1,1),sr=new Tt(1),cr=new c,lr=new ce,ur=new Y,dr=[],fr=[],pr=new Float32Array(16),mr=new Float32Array(9),hr=new Float32Array(4);function gr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dr[i];if(a===void 0&&(a=new Float32Array(i),dr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _r(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function $(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vr(e,t){let n=fr[t];n===void 0&&(n=new Int32Array(t),fr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_r(n,t))return;e.uniform2fv(this.addr,t),$(n,t)}}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_r(n,t))return;e.uniform3fv(this.addr,t),$(n,t)}}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_r(n,t))return;e.uniform4fv(this.addr,t),$(n,t)}}function Cr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_r(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$(n,t)}else{if(_r(n,r))return;hr.set(r),e.uniformMatrix2fv(this.addr,!1,hr),$(n,r)}}function wr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_r(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$(n,t)}else{if(_r(n,r))return;mr.set(r),e.uniformMatrix3fv(this.addr,!1,mr),$(n,r)}}function Tr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_r(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$(n,t)}else{if(_r(n,r))return;pr.set(r),e.uniformMatrix4fv(this.addr,!1,pr),$(n,r)}}function Er(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_r(n,t))return;e.uniform2iv(this.addr,t),$(n,t)}}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_r(n,t))return;e.uniform3iv(this.addr,t),$(n,t)}}function kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_r(n,t))return;e.uniform4iv(this.addr,t),$(n,t)}}function Ar(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function jr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_r(n,t))return;e.uniform2uiv(this.addr,t),$(n,t)}}function Mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_r(n,t))return;e.uniform3uiv(this.addr,t),$(n,t)}}function Nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_r(n,t))return;e.uniform4uiv(this.addr,t),$(n,t)}}function Pr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Fr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Pr(or):ar,n.setTexture2D(t||a,i)}function Ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lr,i)}function Lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Pr(sr):ur,n.setTextureCube(t||a,i)}function Rr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cr,i)}function zr(e){switch(e){case 5126:return yr;case 35664:return br;case 35665:return xr;case 35666:return Sr;case 35674:return Cr;case 35675:return wr;case 35676:return Tr;case 5124:case 35670:return Er;case 35667:case 35671:return Dr;case 35668:case 35672:return Or;case 35669:case 35673:return kr;case 5125:return Ar;case 36294:return jr;case 36295:return Mr;case 36296:return Nr;case 35678:case 36198:case 36298:case 36306:case 35682:return Fr;case 35679:case 36299:case 36307:return Ir;case 35680:case 36300:case 36308:case 36293:return Lr;case 36289:case 36303:case 36311:case 36292:return Rr}}function Br(e,t){e.uniform1fv(this.addr,t)}function Vr(e,t){let n=gr(t,this.size,2);e.uniform2fv(this.addr,n)}function Hr(e,t){let n=gr(t,this.size,3);e.uniform3fv(this.addr,n)}function Ur(e,t){let n=gr(t,this.size,4);e.uniform4fv(this.addr,n)}function Wr(e,t){let n=gr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Gr(e,t){let n=gr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Kr(e,t){let n=gr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function qr(e,t){e.uniform1iv(this.addr,t)}function Jr(e,t){e.uniform2iv(this.addr,t)}function Yr(e,t){e.uniform3iv(this.addr,t)}function Xr(e,t){e.uniform4iv(this.addr,t)}function Zr(e,t){e.uniform1uiv(this.addr,t)}function Qr(e,t){e.uniform2uiv(this.addr,t)}function $r(e,t){e.uniform3uiv(this.addr,t)}function ei(e,t){e.uniform4uiv(this.addr,t)}function ti(e,t,n){let r=this.cache,i=t.length,a=vr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),$(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Pr(or):ar;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ni(e,t,n){let r=this.cache,i=t.length,a=vr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),$(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lr,a[e])}function ri(e,t,n){let r=this.cache,i=t.length,a=vr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),$(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Pr(sr):ur;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ii(e,t,n){let r=this.cache,i=t.length,a=vr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),$(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cr,a[e])}function ai(e){switch(e){case 5126:return Br;case 35664:return Vr;case 35665:return Hr;case 35666:return Ur;case 35674:return Wr;case 35675:return Gr;case 35676:return Kr;case 5124:case 35670:return qr;case 35667:case 35671:return Jr;case 35668:case 35672:return Yr;case 35669:case 35673:return Xr;case 5125:return Zr;case 36294:return Qr;case 36295:return $r;case 36296:return ei;case 35678:case 36198:case 36298:case 36306:case 35682:return ti;case 35679:case 36299:case 36307:return ni;case 35680:case 36300:case 36308:case 36293:return ri;case 36289:case 36303:case 36311:case 36292:return ii}}var oi=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zr(t.type)}},si=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ai(t.type)}},ci=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},li=/(\w+)(\])?(\[|\.)?/g;function ui(e,t){e.seq.push(t),e.map[t.id]=t}function di(e,t,n){let r=e.name,i=r.length;for(li.lastIndex=0;;){let a=li.exec(r),o=li.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ui(n,l===void 0?new oi(s,e,t):new si(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ci(s),ui(n,e)),n=e}}}var fi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);di(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var mi=37297,hi=0;function gi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _i=new vt;function vi(e){Fe._getMatrix(_i,Fe.workingColorSpace,e);let t=`mat3( ${_i.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(e)){case at:return[t,`LinearTransferOETF`];case kt:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function yi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+gi(e.getShaderSource(t),r)}return i}function bi(e,t){let n=vi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var xi={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Si(e,t){let n=xi[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ci=new Z;function wi(){return Fe.getLuminanceCoefficients(Ci),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ci.x.toFixed(4)}, ${Ci.y.toFixed(4)}, ${Ci.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ti(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Oi).join(`
`)}function Ei(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Di(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Oi(e){return e!==``}function ki(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ai(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ji=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mi(e){return e.replace(ji,Ni)}function Ni(e,t){let n=Cn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Mi(n)}var Pi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fi(e){return e.replace(Pi,Ii)}function Ii(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Li(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ri={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function zi(e){return Ri[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Bi={302:`ENVMAP_MODE_REFRACTION`};function Vi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Bi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Hi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ui(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Hi[e.combine]||`ENVMAP_BLENDING_NONE`}function Wi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=zi(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Vi(n),d=Ui(n),f=Ti(n),p=Ei(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Oi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Oi).join(`
`),g.length>0&&(g+=`
`)):(h=[Li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Oi).join(`
`),g=[Li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cn.tonemapping_pars_fragment,n.toneMapping===0?``:Si(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cn.colorspace_pars_fragment,bi(`linearToOutputTexel`,n.outputColorSpace),wi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Oi).join(`
`)),o=Mi(o),o=ki(o,n),o=Ai(o,n),s=Mi(s),s=ki(s,n),s=Ai(s,n),o=Fi(o),s=Fi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pi(i,i.VERTEX_SHADER,v),x=pi(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=yi(i,b,`vertex`),n=yi(i,x,`fragment`);_t(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new fi(i,m),w=Di(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,mi)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hi++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Gi=0,Ki=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qi(e),t.set(e,n)),n}},qi=class{constructor(e){this.id=Gi++,this.code=e,this.usedTimes=0}};function Ji(e){return e===1030||e===37490||e===36285}function Yi(e,t,r,i,a,o){let s=new Ue,c=new Ki,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(n,a,s,u,d,h){let g=u.fog,_=d.geometry,v=n.isMeshStandardMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial?u.environment:null,y=n.isMeshStandardMaterial||n.isMeshLambertMaterial&&!n.envMap||n.isMeshPhongMaterial&&!n.envMap,b=t.get(n.envMap||v,y),x=p[n.type],S=i.precision;n.precision!==null&&(S=i.getMaxPrecision(n.precision),S!==n.precision&&U(`WebGLProgram.getParameters:`,n.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=wn[x];E=e.vertexShader,D=e.fragmentShader}else{E=n.vertexShader,D=n.fragmentShader;let e=c.getVertexShaderStage(n),t=c.getFragmentShaderStage(n);c.update(n,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=d.isInstancedMesh===!0,N=d.isBatchedMesh===!0,P=!!n.map,F=!!n.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!n.aoMap,ne=!!n.lightMap,re=!!n.bumpMap&&n.wireframe===!1,ie=!!n.normalMap,ae=!!n.displacementMap,L=!!n.emissiveMap,oe=!!n.metalnessMap,se=!!n.roughnessMap,R=n.anisotropy>0,z=n.clearcoat>0,ce=n.diffuseRoughness>0,B=n.dispersion>0,V=n.retroreflectivity>0,H=n.iridescence>0,W=n.sheen>0,le=n.transmission>0,ue=R&&!!n.anisotropyMap,G=z&&!!n.clearcoatMap,de=z&&!!n.clearcoatNormalMap,fe=z&&!!n.clearcoatRoughnessMap,pe=ce&&!!n.diffuseRoughnessMap,me=H&&!!n.iridescenceMap,he=H&&!!n.iridescenceThicknessMap,ge=W&&!!n.sheenColorMap,K=W&&!!n.sheenRoughnessMap,q=!!n.specularMap,_e=!!n.specularColorMap,ve=!!n.specularIntensityMap,J=le&&!!n.transmissionMap,ye=le&&!!n.thicknessMap,be=!!n.gradientMap,xe=!!n.alphaMap,Se=n.alphaTest>0,Y=!!n.alphaHash,Ce=!!n.extensions,X=0;n.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(X=e.toneMapping);let we=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Te={shaderID:x,shaderType:n.type,shaderName:n.name,vertexShader:E,fragmentShader:D,defines:n.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:n.isRawShaderMaterial===!0,glslVersion:n.glslVersion,precision:S,batching:N,batchingColor:N&&d._colorsTexture!==null,instancing:M,instancingColor:M&&d.instanceColor!==null,instancingMorph:M&&d.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!n.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?we.length-1:null,envMapSize:ee?we[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:L,normalMapObjectSpace:ie&&n.normalMapType===1,normalMapTangentSpace:ie&&n.normalMapType===0,packedNormalMap:ie&&n.normalMapType===0&&Ji(n.normalMap.format),metalnessMap:oe,roughnessMap:se,anisotropy:R,anisotropyMap:ue,clearcoat:z,clearcoatMap:G,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,diffuseRoughness:ce,diffuseRoughnessMap:pe,dispersion:B,retroreflection:V,iridescence:H,iridescenceMap:me,iridescenceThicknessMap:he,sheen:W,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:q,specularColorMap:_e,specularIntensityMap:ve,transmission:le,transmissionMap:J,thicknessMap:ye,gradientMap:be,opaque:n.transparent===!1&&n.blending===1&&n.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Y,combine:n.combine,mapUv:P&&m(n.map.channel),aoMapUv:te&&m(n.aoMap.channel),lightMapUv:ne&&m(n.lightMap.channel),bumpMapUv:re&&m(n.bumpMap.channel),normalMapUv:ie&&m(n.normalMap.channel),displacementMapUv:ae&&m(n.displacementMap.channel),emissiveMapUv:L&&m(n.emissiveMap.channel),metalnessMapUv:oe&&m(n.metalnessMap.channel),roughnessMapUv:se&&m(n.roughnessMap.channel),anisotropyMapUv:ue&&m(n.anisotropyMap.channel),clearcoatMapUv:G&&m(n.clearcoatMap.channel),clearcoatNormalMapUv:de&&m(n.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&m(n.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&m(n.diffuseRoughnessMap.channel),iridescenceMapUv:me&&m(n.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(n.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(n.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(n.sheenRoughnessMap.channel),specularMapUv:q&&m(n.specularMap.channel),specularColorMapUv:_e&&m(n.specularColorMap.channel),specularIntensityMapUv:ve&&m(n.specularIntensityMap.channel),transmissionMapUv:J&&m(n.transmissionMap.channel),thicknessMapUv:ye&&m(n.thicknessMap.channel),alphaMapUv:xe&&m(n.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||R),vertexNormals:!!_.attributes.normal,vertexColors:n.vertexColors,vertexAlphas:n.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!_.attributes.uv&&(P||xe),fog:!!g,useFog:n.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:n.wireframe===!1&&(n.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(n.isMeshLambertMaterial||n.isMeshPhongMaterial||n.isMeshStandardMaterial||n.isMeshPhysicalMaterial)),sizeAttenuation:n.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:n.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:X,decodeVideoTexture:P&&n.map.isVideoTexture===!0&&Fe.getTransfer(n.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&n.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(n.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:n.premultipliedAlpha,doubleSided:n.side===2,flipSided:n.side===1,useDepthPacking:n.depthPacking>=0,depthPacking:n.depthPacking||0,index0AttributeName:n.index0AttributeName,extensionClipCullDistance:Ce&&n.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ce&&n.extensions.multiDraw===!0||N)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:n.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],r;if(t){let e=wn[t];r=n.clone(e.uniforms)}else r=e.uniforms;return r}function b(t,n){let r=d.get(n);return r===void 0?(r=new Wi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Xi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Zi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $i(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Zi),r.length>1&&r.sort(t||Qi),i.length>1&&i.sort(t||Qi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ea(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new $i,e.set(t,[i])):n>=r.length?(i=new $i,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ta(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new Re};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new Re,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new Re,groundColor:new Re};break;case`RectAreaLight`:n={color:new Re,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function na(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ra=0;function ia(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function aa(e){let t=new ta,n=na(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new Dt,o=new Dt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ia);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ra++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function oa(e){let t=new aa(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function sa(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oa(e),t.set(n,[a])):r>=i.length?(a=new oa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ca=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,la=`uniform sampler2D shadow_pass;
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
}`,ua=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],da=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],fa=new Dt,pa=new Z,ma=new Z;function ha(e,t,n){let r=new se,i=new Te,a=new Te,o=new mt,s=new V,c=new u,l={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:ca,fragmentShader:la}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let _=new Je;_.setAttribute(`position`,new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new X(_,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let g=u.getFrameExtents();i.multiply(g),a.copy(u.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,u.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,u.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=_,u.map===null||m===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new it(i.x,i.y,{format:h,type:C,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new d(i.x,i.y,E),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=H,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=ie,u.map.depthTexture.magFilter=ie}else l.isPointLight?(u.map=new Nn(i.x),u.map.depthTexture=new Tt(i.x,He)):(u.map=new it(i.x,i.y),u.map.depthTexture=new d(i.x,i.y,He)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=H,this.type===1?(u.map.depthTexture.compareFunction=_?518:515,u.map.depthTexture.minFilter=Ye,u.map.depthTexture.magFilter=Ye):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=ie,u.map.depthTexture.magFilter=ie);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let v=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);let y=u.camera.layers.mask&0xfffffffe?u.camera.layers:s.layers;for(let t=0;t<v;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pa.setFromMatrixPosition(l.matrixWorld),e.position.copy(pa),ma.copy(e.position),ma.add(ua[t]),e.up.copy(da[t]),e.lookAt(ma),e.updateMatrixWorld(),n.makeTranslation(-pa.x,-pa.y,-pa.z),fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(fa,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=u.getFrustum(t),w(n,s,i,l,y,this.type)}u.isPointLightShadow!==!0&&this.type===3&&x(u,s),u.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(c,l,u)};function x(n,r){let a=t.update(v);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new it(i.x,i.y,{format:h,type:C}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ga(e,t){function n(){let t=!1,n=new mt,r=null,i=new mt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=P[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Re(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,I=e.getParameter(e.VERSION);I.indexOf(`WebGL`)===-1?I.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),N=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),N=F>=1);let ee=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new mt().fromArray(ne),ae=new mt().fromArray(re);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),le(!1),ue(1),se(e.CULL_FACE),U(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function z(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function B(t){return h!==t&&(e.useProgram(t),h=t,!0)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function U(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_t(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:_t(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:_t(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:_t(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(V[n],V[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function W(t,n){t.side===2?R(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),le(r),t.blending===1&&t.transparent===!1?U(0):U(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function le(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ue(t){t===0?R(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function G(t){t!==k&&(N&&e.lineWidth(t),k=t)}function de(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function fe(t){t?se(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function pe(t){t===void 0&&(t=e.TEXTURE0+M-1),ee!==t&&(e.activeTexture(t),ee=t)}function me(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+M-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function he(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ge(){try{e.compressedTexImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function K(){try{e.compressedTexImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function q(){try{e.texSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function _e(){try{e.texSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function ve(){try{e.compressedTexSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function J(){try{e.compressedTexSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function ye(){try{e.texStorage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function be(){try{e.texStorage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function xe(){try{e.texImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function Se(){try{e.texImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function Y(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ce(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function X(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function we(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Te(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ee(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Re(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:R,bindFramebuffer:z,drawBuffers:ce,useProgram:B,setBlending:U,setMaterial:W,setFlipSided:le,setCullFace:ue,setLineWidth:G,setPolygonOffset:de,setScissorTest:fe,activeTexture:pe,bindTexture:me,unbindTexture:he,compressedTexImage2D:ge,compressedTexImage3D:K,texImage2D:xe,texImage3D:Se,pixelStorei:Ce,getParameter:Y,updateUBOMapping:Te,uniformBlockBinding:Ee,texStorage2D:ye,texStorage3D:be,texSubImage2D:q,texSubImage3D:_e,compressedTexSubImage2D:ve,compressedTexSubImage3D:J,scissor:X,viewport:we,reset:De}}function _a(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Te,d=new WeakMap,f=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):J(`canvas`)}function x(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=b(n,a));let o=t?b(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?at:Fe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){M(e.target)}function j(e){N(e.target)}function M(e){e.removeEventListener(`dispose`,A),k(e),P(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function N(e){e.removeEventListener(`dispose`,j),k(e),I(e)}function P(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],s.memory.textures--}function I(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&pe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{B(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?V(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[We]:e.REPEAT,[Xe]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},L={[ie]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[qe]:e.NEAREST_MIPMAP_LINEAR,[Ye]:e.LINEAR,[ke]:e.LINEAR_MIPMAP_NEAREST,[ht]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function R(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=te(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function z(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=z(n.start,r.width,4),c=z(t.start,r.width,4);n.start<=i+1&&a===c&&z(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function B(t,a,s){let c=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=e.TEXTURE_3D);let l=R(t,a),u=a.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=Fe.getPrimaries(Fe.workingColorSpace),r=a.colorSpace===``?null:Fe.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let t=x(a.image,!1,i.maxTextureSize);t=me(a,t);let r=o.convert(a.format,a.colorSpace),p=o.convert(a.type),h=T(a.internalFormat,r,p,a.normalized,a.colorSpace,a.isVideoTexture);se(c,a);let g,_=a.mipmaps,v=a.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,w=D(a,t);if(a.isDepthTexture)h=E(a.format===m,a.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,null));else if(a.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data);a.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&ce(a,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,t.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let i=0,o=_.length;i<o;i++)if(g=_[i],a.format!==1023){if(r!==null){if(v){if(b){if(a.layerUpdates.size>0){let t=Ce(g.width,g.height,a.format,a.type);for(let o of a.layerUpdates){let a=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,g.width,g.height,1,r,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,p,g.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],a.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(a.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(a.layerUpdates.size>0){let i=Ce(t.width,t.height,a.format,a.type);for(let o of a.layerUpdates){let a=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,p,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,p,t.data)}else if(a.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,p,t.data);else if(a.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(a.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(a),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,h,r,p,g);a.generateMipmaps=!1}else if(v){if(y){let r=he(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,p,t);S(a)&&a.mipmapsAutoUpdate===!0&&C(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function V(t,a,s){if(a.image.length!==6)return;let c=R(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Fe.getPrimaries(Fe.workingColorSpace),r=a.colorSpace===``?null:Fe.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!f&&!p?h[e]=x(a.image[e],!0,i.maxCubemapSize):h[e]=p?a.image[e].image:a.image[e],h[e]=me(a,h[e]);let g=h[0],_=o.convert(a.format,a.colorSpace),v=o.convert(a.type),y=T(a.internalFormat,_,v,a.normalized,a.colorSpace),b=a.isVideoTexture!==!0,w=u.__version===void 0||c===!0,O=l.dataReady,k=D(a,g);se(e.TEXTURE_CUBE_MAP,a);let A;if(a.isDepthTexture){if(y=E(a.format===m,a.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(f){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];a.format===1023?b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=a.mipmaps,b&&w){A.length>0&&k++;let t=he(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(a)&&a.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function H(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function W(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=T(a.internalFormat,s,l,a.normalized,a.colorSpace);fe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=s.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),W(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),W(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let G=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Fe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):_t(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?B(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?B(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&H(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&fe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),W(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)H(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else H(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),se(c,o),H(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),S(o)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)H(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else H(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(G.length=0,G.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&G.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,G))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=H,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):M(t))}_.clear(),f.clear()}}function va(e,t){function n(n,r=``){let i,a=Fe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ya=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ba=`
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

}`,xa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new I(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new de({vertexShader:ya,fragmentShader:ba,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new M(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sa=class extends N{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new xa,v={},b=t.getContextAttributes(),x=null,C=null,w=[],T=[],E=new Te,D=null,O=null,k=new y;k.viewport=new mt;let A=new y;A.viewport=new mt;let j=[k,A],M=new Ve,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new Ze,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new Ze,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new Ze,w[e]=t),t.getHandSpace()};function F(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,u=null,r=null,C=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?m:H,a=b.stencil?$e:He);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),C=new it(f.textureWidth,f.textureHeight,{format:_e,type:Ae,depthTexture:new d(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new it(p.framebufferWidth,p.framebufferHeight,{format:_e,type:Ae,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ne(M,i);for(let e=0;e<a.length;e++)ne(a[e],i);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),re(e,M,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=S*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ie=null;function ae(t,i){if(l=i.getViewerPose(c||a),h=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=j[n];o===void 0&&(o=new y,o.layers.enable(n),o.viewport=new mt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new I,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new xn;L.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Ca=new Dt,wa=new vt;wa.set(-1,0,0,0,1,0,0,0,1);function Ta(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ct(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ca.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wa),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ea(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Da=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oa=null;function ka(){return Oa===null&&(Oa=new yt(Da,16,16,h,C),Oa.name=`DFG_LUT`,Oa.minFilter=Ye,Oa.magFilter=Ye,Oa.wrapS=Xe,Oa.wrapT=Xe,Oa.generateMipmaps=!1,Oa.needsUpdate=!0),Oa}var Aa=class{constructor(e={}){let{canvas:t=Ie(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Ae}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=o;let g=m,_=new Set([K,f,i]),v=new Set([Ae,He,dt,$e,xe,nt]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,T=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,j=null,M=null,N=null;this._outputColorSpace=R;let P=0,F=0,I=null,ee=-1,te=null,ne=new mt,re=new mt,ie=null,ae=new Re(0),L=0,oe=t.width,z=t.height,ce=1,V=null,H=null,W=new mt(0,0,oe,z),le=new mt(0,0,oe,z),ue=!1,G=new se,de=new Ot,fe=!1,pe=!1,me=new Dt,he=new Z,ge=new mt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return I===null?ce:1}let J=n;function ye(e,n){return t.getContext(e,n)}let be,Se,Y,Ce,X,we,Te,Ee,De,Oe,ke,je,Me,Pe,Le,ze,Be,Ve,Ue,We,Ge,Ke,qe;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Xe,!1),t.addEventListener(`webglcontextrestored`,Ze,!1),t.addEventListener(`webglcontextcreationerror`,Qe,!1),J===null){let t=`webgl2`;if(J=ye(t,e),J===null)throw ye(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Je()}catch(e){throw t.removeEventListener(`webglcontextlost`,Xe,!1),t.removeEventListener(`webglcontextrestored`,Ze,!1),t.removeEventListener(`webglcontextcreationerror`,Qe,!1),_t(`WebGLRenderer: `+e.message),e}function Je(){be=new Zn(J),be.init(),Ge=new va(J,be),Se=new jn(J,be,e,Ge),Y=new ga(J,be),Se.reversedDepthBuffer&&p&&Y.buffers.depth.setReversed(!0),j=J.createFramebuffer(),M=J.createFramebuffer(),N=J.createFramebuffer(),Ce=new er(J),X=new Xi,we=new _a(J,be,Y,X,Se,Ge,Ce),Te=new Xn(O),Ee=new Sn(J),Ke=new kn(J,Ee),De=new Qn(J,Ee,Ce,Ke),Oe=new nr(J,De,Ee,Ke,Ce),Ve=new tr(J,Se,we),Le=new Mn(X),ke=new Yi(O,Te,be,Se,Ke,Le),je=new Ta(O,X),Me=new ea,Pe=new sa(be),Be=new On(O,Te,Y,Oe,h,c),ze=new ha(O,Oe,Se),qe=new Ea(J,Ce,Se,Y),Ue=new An(J,be,Ce),We=new $n(J,be,Ce),Ce.programs=ke.programs,O.capabilities=Se,O.extensions=be,O.properties=X,O.renderLists=Me,O.shadowMap=ze,O.state=Y,O.info=Ce}g!==1009&&(D=new ir(g,t.width,t.height,s,r,a));let Ye=new Sa(O,J);this.xr=Ye,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,z,!1))},this.getSize=function(e){return e.set(oe,z)},this.setSize=function(e,n,r=!0){Ye.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,z=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,z*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,z=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)_t(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(W)},this.setViewport=function(e,t,n,r){e.isVector4?W.set(e.x,e.y,e.z,e.w):W.set(e,t,n,r),Y.viewport(ne.copy(W).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),Y.scissor(re.copy(le).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){Y.setScissorTest(ue=e)},this.setOpaqueSort=function(e){V=e},this.setTransparentSort=function(e){H=e},this.getClearColor=function(e){return e.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=_.has(t)}if(e){let e=I.texture.type,t=v.has(e),n=Be.getClearColor(),r=Be.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,J.clearBufferuiv(J.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,J.clearBufferiv(J.COLOR,0,b))}else r|=J.COLOR_BUFFER_BIT}t&&(r|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&J.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Xe,!1),t.removeEventListener(`webglcontextrestored`,Ze,!1),t.removeEventListener(`webglcontextcreationerror`,Qe,!1),Be.dispose(),Me.dispose(),Pe.dispose(),we.dispose(),X.dispose(),Te.dispose(),Oe.dispose(),De.dispose(),Ke.dispose(),qe.dispose(),ke.dispose(),Ye.dispose(),Ye.removeEventListener(`sessionstart`,ct),Ye.removeEventListener(`sessionend`,lt),ut.stop()};function Xe(e){e.preventDefault(),B(`WebGLRenderer: Context Lost.`),k=!0}function Ze(){B(`WebGLRenderer: Context Restored.`),k=!1;let e=Ce.autoReset,t=ze.enabled,n=ze.autoUpdate,r=ze.needsUpdate,i=ze.type;Je(),Ce.autoReset=e,ze.enabled=t,ze.autoUpdate=n,ze.needsUpdate=r,ze.type=i}function Qe(e){_t(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function et(e){let t=e.target;t.removeEventListener(`dispose`,et),tt(t)}function tt(e){rt(e),X.remove(e)}function rt(e){let t=X.get(e).programs;t!==void 0&&(t.forEach(function(e){ke.releaseProgram(e)}),e.isShaderMaterial&&ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=q);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);Y.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=De.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ke.setup(i,r,s,n,c);let h,g=Ue;if(c!==null&&(h=Ee.get(c),g=We,g.setIndex(h)),i.isMesh)r.wireframe===!0?(Y.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(J.LINES)):g.setMode(J.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),Y.setLineWidth(e*ve()),i.isLineSegments?g.setMode(J.LINES):i.isLineLoop?g.setMode(J.LINE_LOOP):g.setMode(J.LINE_STRIP)}else i.isPoints?g.setMode(J.POINTS):i.isSprite&&g.setMode(J.TRIANGLES);if(i.isBatchedMesh){if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=X.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(J,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function at(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),fe===!0&&Le.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),w=Pe.get(n),w.init(t),E.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),pe=this.localClippingEnabled,fe=Le.init(this.clippingPlanes,pe),fe===!0&&Le.setGlobalState(this.clippingPlanes,t),A!==null&&ze.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];at(o,n,t,e),r.add(o)}else at(i,n,t,e),r.add(i)}}),w=E.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=X.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ot=null;function st(e){ot&&ot(e)}function ct(){ut.stop()}function lt(){ut.start()}let ut=new xn;ut.setAnimationLoop(st),typeof self<`u`&&ut.setContext(self),this.setAnimationLoop=function(e){ot=e,Ye.setAnimationLoop(e),e===null?ut.stop():ut.start()},Ye.addEventListener(`sessionstart`,ct),Ye.addEventListener(`sessionend`,lt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){_t(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=Ye.enabled===!0&&Ye.isPresenting===!0,r=D!==null&&(I===null||n)&&D.begin(O,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(t),t=Ye.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,I),w=Pe.get(e,E.length),w.init(t),w.state.textureUnits=we.getTextureUnits(),E.push(w),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):G.setFromProjectionMatrix(me,Ne,t.reversedDepth),pe=this.localClippingEnabled,fe=Le.init(this.clippingPlanes,pe),S=Me.get(e,T.length),S.init(),T.push(S),this.info.render.frame++,Ye.enabled===!0&&Ye.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&ft(e,t,-1/0,O.sortObjects)}ft(e,t,0,O.sortObjects),S.finish(),A!==null&&A.updateLights(w.state.lightsArray),O.sortObjects===!0&&S.sort(V,H),_e=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,_e&&Be.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Le.beginShadows();let i=w.state.shadowsArray;if(ze.render(i,e,t),fe===!0&&Le.endShadows(),(r&&D.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gt(n,r,e,i[t]);_e&&Be.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pt(S,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),_e&&Be.render(e),pt(S,e,t)}I!==null&&F===0&&(we.updateMultisampleRenderTarget(I),we.updateRenderTargetMipmap(I)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),Ke.resetDefaultState(),ee=-1,te=null,E.pop(),E.length>0?(w=E[E.length-1],we.setTextureUnits(w.state.textureUnits),fe===!0&&Le.setGlobalState(O.clippingPlanes,w.state.camera)):w=null,T.pop(),S=T.length>0?T[T.length-1]:null,A!==null&&A.renderEnd()};function ft(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:G;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=Oe.update(e),a=e.material;a.visible&&S.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:G;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Oe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,ge.z,s,t)}}else a.visible&&S.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ft(i[e],t,n,r)}function pt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),fe===!0&&Le.setGlobalState(O.clippingPlanes,n),r&&Y.viewport(ne.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new it(1,1,{generateMipmaps:!0,type:e?C:Ae,minFilter:ht,samples:Math.max(4,Se.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let i=w.state.transmissionRenderTarget[r.id],o=r.viewport||ne;i.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(i),O.getClearColor(ae),L=O.getClearAlpha(),L<1&&O.setClearColor(0xffffff,.5),O.clear(),_e&&Be.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),fe===!0&&Le.setGlobalState(O.clippingPlanes,r),vt(e,n,r),we.updateMultisampleRenderTarget(i),we.updateRenderTargetMipmap(i),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(we.updateMultisampleRenderTarget(i),we.updateRenderTargetMipmap(i))}O.setRenderTarget(s,c,l),O.setClearColor(ae,L),d!==void 0&&(r.viewport=d),O.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=q);let r=X.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=ke.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,et),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=ke.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Le.uniform),Tt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=X.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=X.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=q),we.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?O.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Fe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=X.get(r),y=w.state.lights;if(fe===!0&&(pe===!0||e!==te)){let t=e===te&&r.id===ee;Le.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Le.numPlanes||v.numIntersection!==Le.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?Ct(r,t,i,s,h):St(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,k=C.getUniforms(),j=v.uniforms;if(Y.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==ee&&(ee=r.id,E=!0),T||te!==e){Y.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(J,`projectionMatrix`,e.projectionMatrix),k.setValue(J,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(J,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&k.setValue(J,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(J,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(J,`sunShadowMap`,y.state.sunShadowMap,we),y.state.directionalShadowMap.length>0&&k.setValue(J,`directionalShadowMap`,y.state.directionalShadowMap,we),y.state.spotShadowMap.length>0&&k.setValue(J,`spotShadowMap`,y.state.spotShadowMap,we),y.state.pointShadowMap.length>0&&k.setValue(J,`pointShadowMap`,y.state.pointShadowMap,we)),i.isSkinnedMesh){k.setOptional(J,i,`bindMatrix`),k.setOptional(J,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(J,`boneTexture`,e.boneTexture,we))}i.isBatchedMesh&&(k.setOptional(J,i,`batchingTexture`),k.setValue(J,`batchingTexture`,i._matricesTexture,we),k.setOptional(J,i,`batchingIdTexture`),k.setValue(J,`batchingIdTexture`,i._indirectTexture,we),k.setOptional(J,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(J,`batchingColorTexture`,i._colorsTexture,we));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ve.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(J,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ka()),E){if(k.setValue(J,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&kt(j,D),a&&r.fog===!0&&je.refreshFogUniforms(j,a),je.refreshMaterialUniforms(j,r,ce,z,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}fi.upload(J,wt(v),j,we)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fi.upload(J,wt(v),j,we),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(J,`center`,i.center),k.setValue(J,`modelViewMatrix`,i.modelViewMatrix),k.setValue(J,`normalMatrix`,i.normalMatrix),k.setValue(J,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];qe.update(n,C),qe.bind(n,C)}}return C}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=X.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),X.get(e.texture).__webglTexture=t,X.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=X.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,P=t,F=n;let r=null,i=!1,a=!1;if(e){let o=X.get(e);if(o.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(J.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,Y.viewport(ne),Y.scissor(re),Y.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)we.setupRenderTarget(e);else if(o.__hasExternalTextures)we.rebindTextures(e,X.get(e.texture).__webglTexture,X.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&X.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);we.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=X.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&we.useMultisampledRTT(e)===!1?X.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(W).multiplyScalar(ce).floor(),re.copy(le).multiplyScalar(ce).floor(),ie=ue;if(n!==0&&(r=j),Y.bindFramebuffer(J.FRAMEBUFFER,r)&&Y.drawBuffers(e,r),Y.viewport(ne),Y.scissor(re),Y.setScissorTest(ie),i){let r=X.get(e.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=X.get(e.textures[t]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=X.get(e.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function jt(e){let t=X.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=X.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){Y.bindFramebuffer(J.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&J.readPixels(t,n,r,i,Ge.convert(c),Ge.convert(l),a)}finally{let e=I===null?null:X.get(I).__webglFramebuffer;Y.bindFramebuffer(J.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=X.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){Y.bindFramebuffer(J.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,f),J.bufferData(J.PIXEL_PACK_BUFFER,a.byteLength,J.STREAM_READ),J.readPixels(t,n,r,i,Ge.convert(l),Ge.convert(u),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let p=I===null?null:X.get(I).__webglFramebuffer;Y.bindFramebuffer(J.FRAMEBUFFER,p);let m=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await bt(J,m,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,f),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,a),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(f),J.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;we.setTexture2D(e,0),J.copyTexSubImage2D(J.TEXTURE_2D,n,0,0,o,s,i,a),Y.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ge.convert(t.format),_=Ge.convert(t.type),v;t.isData3DTexture?(we.setTexture3D(t,0),v=J.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(we.setTexture2DArray(t,0),v=J.TEXTURE_2D_ARRAY):(we.setTexture2D(t,0),v=J.TEXTURE_2D),Y.activeTexture(J.TEXTURE0),Y.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,t.flipY),Y.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),Y.pixelStorei(J.UNPACK_ALIGNMENT,t.unpackAlignment);let y=Y.getParameter(J.UNPACK_ROW_LENGTH),b=Y.getParameter(J.UNPACK_IMAGE_HEIGHT),x=Y.getParameter(J.UNPACK_SKIP_PIXELS),S=Y.getParameter(J.UNPACK_SKIP_ROWS),C=Y.getParameter(J.UNPACK_SKIP_IMAGES);Y.pixelStorei(J.UNPACK_ROW_LENGTH,h.width),Y.pixelStorei(J.UNPACK_IMAGE_HEIGHT,h.height),Y.pixelStorei(J.UNPACK_SKIP_PIXELS,l),Y.pixelStorei(J.UNPACK_SKIP_ROWS,u),Y.pixelStorei(J.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=X.get(e),r=X.get(t),h=X.get(n.__renderTarget),g=X.get(r.__renderTarget);Y.bindFramebuffer(J.READ_FRAMEBUFFER,h.__webglFramebuffer),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,X.get(e).__webglTexture,i,d+n),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,X.get(t).__webglTexture,a,m+n)),J.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,J.DEPTH_BUFFER_BIT,J.NEAREST);Y.bindFramebuffer(J.READ_FRAMEBUFFER,null),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||X.has(e)){let n=X.get(e),r=X.get(t);Y.bindFramebuffer(J.READ_FRAMEBUFFER,M),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,N);for(let e=0;e<c;e++)w?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,n.__webglTexture,i),T?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,r.__webglTexture,a),i===0?T?J.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):J.copyTexSubImage2D(v,a,f,p,l,u,o,s):J.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,J.COLOR_BUFFER_BIT,J.NEAREST);Y.bindFramebuffer(J.READ_FRAMEBUFFER,null),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?J.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?J.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):J.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):J.texSubImage2D(J.TEXTURE_2D,a,f,p,o,s,g,_,h);Y.pixelStorei(J.UNPACK_ROW_LENGTH,y),Y.pixelStorei(J.UNPACK_IMAGE_HEIGHT,b),Y.pixelStorei(J.UNPACK_SKIP_PIXELS,x),Y.pixelStorei(J.UNPACK_SKIP_ROWS,S),Y.pixelStorei(J.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&J.generateMipmap(v),Y.unbindTexture()},this.initRenderTarget=function(e){X.get(e).__webglFramebuffer===void 0&&we.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?we.setTextureCube(e,0):e.isData3DTexture?we.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?we.setTexture2DArray(e,0):we.setTexture2D(e,0),Y.unbindTexture()},this.resetState=function(){P=0,F=0,I=null,Y.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ne}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Fe._getUnpackColorSpace()}},ja=[[1,.66,.3],[1,.86,.62],[.78,.88,1],[1,.66,.3],[1,.9,.74],[1,.82,.58]],Ma=e=>{let t=Math.sin(e*78.233+1.7)*43758.5453;return t-Math.floor(t)};function Na({geo:e,height:t},{boxes:n,streets:r,walk:i}){let a=[],o=(e,t,n,r)=>a.push([e,t,n,r]);for(let e=0,r=0;e<n.length;e+=7,r++){if(Ma(r)>.62)continue;let[i,a,s,c,l,u]=n.slice(e,e+6),d=Ma(r+.3)>.5?1:-1,f=(Ma(r+.6)-.5)*l,p=i+s*f-c*d*(u+.5),m=a+c*f+s*d*(u+.5);o(p,Math.max(t(p,m),0)+2.5,m,Ma(r+.9)>.8?2:Ma(r+.9)>.4?0:1)}Lt(r,(n,r,i)=>{let a=Wt(e.island.border,n,r);o(n,Math.max(t(n,r),0)+7,r,(Ma(i+.7)<(a?.5:.45)?3:a?5:4)|8)});for(let{x:e,z:n}of Nt(i))o(e,Math.max(t(e,n),0)+3.8,n,12);let s=e.near,c=(e,t)=>e>s.rect.x0+20&&e<s.rect.x1-20&&t>s.rect.z0+20&&t<s.rect.z1-20;a.forEach((n,r)=>{let[i,,a]=n;if(!(t(i,a)>22||Ma(r+.2)>.5))for(let t=0;t<6.28;t+=.785){let r=i+Math.cos(t)*130,o=a+Math.sin(t)*130;if((c(r,o)?s.offshore(r,o):e.far.offshore(r,o))>0){n[3]|=16;return}}}),a.sort((e,t)=>e[0]-t[0]);let l=a.map(e=>Math.round(e[0]*1.5));return Int16Array.from([...l.map((e,t)=>t?e-l[t-1]:e),...a.map(e=>Math.round(e[1]*10)),...a.map(e=>Math.round(e[2]*1.5)),...a.map(e=>e[3])])}function Pa(e){let t=new Int16Array(e),n=t.length/4,r=new Float32Array(n*3);for(let e=0,i=0;e<n;e++)i+=t[e],r[e*3]=i/1.5,r[e*3+1]=t[n+e]/10,r[e*3+2]=t[2*n+e]/1.5;return{n,at:r,kind:t.subarray(3*n)}}var Fa=new URL(`bark-n-DigkTiEe.webp`,import.meta.url).href,Ia=new URL(`bark-CHC6a7nC.webp`,import.meta.url).href,La=new URL(`canopy-DMUJFZs0.webp`,import.meta.url).href,Ra=new URL(`cumulus-B3dfSHaR.webp`,import.meta.url).href,za=new URL(`detail-DdmRSdVz.webp`,import.meta.url).href,Ba=new URL(`env-CwgK2B60.webp`,import.meta.url).href,Va=new URL(`facade-m-DL5udF8y.webp`,import.meta.url).href,Ha=new URL(`facade-n-QIzLe2I7.webp`,import.meta.url).href,Ua=new URL(`facade-CXHsM0NO.webp`,import.meta.url).href,Wa=new URL(`sand-DmWvCWXB.webp`,import.meta.url).href,Ga=new URL(`sky-DT482un8.webp`,import.meta.url).href,Ka=new URL(`veg-MW5Bo0XL.webp`,import.meta.url).href,qa=new URL(`water-BthntCWC.webp`,import.meta.url).href,Ja=new URL(`waves-BmuSg3mA.webp`,import.meta.url).href;function Ya(e){let t=new Map,n=new Map,r=e.clone();return Xa(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Xa(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Xa(e.children[r],t.children[r],n)}var Za=class extends Qe{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new io(e)}),this.register(function(e){return new ao(e)}),this.register(function(e){return new oo(e)}),this.register(function(e){return new go(e)}),this.register(function(e){return new _o(e)}),this.register(function(e){return new vo(e)}),this.register(function(e){return new co(e)}),this.register(function(e){return new lo(e)}),this.register(function(e){return new uo(e)}),this.register(function(e){return new fo(e)}),this.register(function(e){return new ro(e)}),this.register(function(e){return new po(e)}),this.register(function(e){return new so(e)}),this.register(function(e){return new ho(e)}),this.register(function(e){return new mo(e)}),this.register(function(e){return new to(e)}),this.register(function(e){return new yo(e,eo.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new yo(e,eo.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new bo(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Be.extractUrlBase(e);a=Be.resolveURL(t,this.path)}else a=Be.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new ae(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===xo){try{a[eo.KHR_BINARY_GLTF]=new wo(e)}catch(e){r&&r(e);return}i=JSON.parse(a[eo.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Xo(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case eo.KHR_MATERIALS_UNLIT:a[t]=new no;break;case eo.KHR_DRACO_MESH_COMPRESSION:a[t]=new To(i,this.dracoLoader);break;case eo.KHR_TEXTURE_TRANSFORM:a[t]=new Eo;break;case eo.KHR_MESH_QUANTIZATION:a[t]=new Do;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Qa(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function $a(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var eo={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},to=class{constructor(e){this.parser=e,this.name=eo.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Re(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Pe);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new ne(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new z(s),o.distance=c;break;case`spot`:o=new k(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Ho(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},no=class{constructor(){this.name=eo.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){let r=[];e.color=new Re(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Pe),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,R))}return Promise.all(r)}},ro=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},io=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(e,e)}return Promise.all(r)}},ao=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},oo=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},so=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},co=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_SHEEN}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Pe)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,R)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},lo=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},uo=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_VOLUME}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(i[0],i[1],i[2],Pe),Promise.all(r)}},fo=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_IOR}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},po=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(i[0],i[1],i[2],Pe),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,R)),Promise.all(r)}},mo=class{constructor(e){this.parser=e,this.name=eo.EXT_MATERIALS_BUMP}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},ho=class{constructor(e){this.parser=e,this.name=eo.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $a(this.parser,e,this.name)===null?null:W}extendMaterialParams(e,t){let n=$a(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},go=class{constructor(e){this.parser=e,this.name=eo.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},_o=class{constructor(e){this.parser=e,this.name=eo.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},vo=class{constructor(e){this.parser=e,this.name=eo.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},yo=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},bo=class{constructor(e){this.name=eo.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==jo.TRIANGLES&&e.mode!==jo.TRIANGLE_STRIP&&e.mode!==jo.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Dt,n=new Z,a=new T,s=new Z(1,1,1),c=new he(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new ot(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Je,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new ot(t.array,t.itemSize,t.normalized))}F.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},xo=`glTF`,So=12,Co={JSON:0x4e4f534a,BIN:5130562},wo=class{constructor(e){this.name=eo.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,So),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xo)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-So,i=new DataView(e,So),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Co.JSON){let r=new Uint8Array(e,So+a,t);this.content=n.decode(r)}else if(r===Co.BIN){let n=So+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},To=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=eo.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Io[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Io[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Mo[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Pe,n)})})}},Eo=class{constructor(){this.name=eo.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Do=class{constructor(){this.name=eo.KHR_MESH_QUANTIZATION}},Oo=class extends pt{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},ko=new T,Ao=class extends Oo{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return ko.fromArray(i).normalize().toArray(i),i}},jo={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},No={9728:ie,9729:Ye,9984:a,9985:ke,9986:qe,9987:ht},Po={33071:Xe,33648:p,10497:We},Fo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Io={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Lo={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Ro={CUBICSPLINE:void 0,LINEAR:lt,STEP:et},zo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Bo(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new _({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Vo(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ho(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Uo(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Wo(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Go(e){let t,n=e.extensions&&e.extensions[eo.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Ko(n.attributes):e.indices+`:`+Ko(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Ko(e.targets[n]);return t}function Ko(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function qo(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Jo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Yo=new Dt,Xo=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qa,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ge(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new b(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ae(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Vo(i,a,r),Ho(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[eo.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Be.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let n=this,r=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let e=Fo[i.type],t=Mo[i.componentType],n=i.normalized===!0,r=new t(i.count*e);return Promise.resolve(new we(r,e,n))}let a=[];return i.bufferView===void 0?a.push(null):a.push(this.getDependency(`bufferView`,i.bufferView)),i.sparse!==void 0&&(a.push(this.getDependency(`bufferView`,i.sparse.indices.bufferView)),a.push(this.getDependency(`bufferView`,i.sparse.values.bufferView))),Promise.all(a).then(function(e){let a=e[0],o=Fo[i.type],s=Mo[i.componentType],c=s.BYTES_PER_ELEMENT,l=c*o,u=i.byteOffset||0,d=i.bufferView===void 0?void 0:r.bufferViews[i.bufferView].byteStride,f=i.normalized===!0,p,m;if(d&&d!==l){let e=Math.floor(u/d),r=`InterleavedBuffer:`+i.bufferView+`:`+i.componentType+`:`+e+`:`+i.count,l=n.cache.get(r);l||(p=new s(a,e*d,i.count*d/c),l=new t(p,d/c),n.cache.add(r,l)),m=new je(l,o,u%d/c,f)}else p=a===null?new s(i.count*o):new s(a,u,i.count*o),m=new we(p,o,f);if(i.sparse!==void 0){let t=Fo.SCALAR,n=Mo[i.sparse.indices.componentType],r=i.sparse.indices.byteOffset||0,c=i.sparse.values.byteOffset||0,l=new n(e[1],r,i.sparse.count*t),u=new s(e[2],c,i.sparse.count*o);a!==null&&(m=new we(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(m.setX(t,u[e*o]),o>=2&&m.setY(t,u[e*o+1]),o>=3&&m.setZ(t,u[e*o+2]),o>=4&&m.setW(t,u[e*o+3]),o>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=No[n.magFilter]||1006,t.minFilter=No[n.minFilter]||1008,t.wrapS=Po[n.wrapS]||1e3,t.wrapT=Po[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new q(e);t.needsUpdate=!0,n(t)}),t.load(Be.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Ho(e,a),e.userData.mimeType=a.mimeType||Jo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[eo.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[eo.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[eo.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new s,Le.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new rt,Le.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return _}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[eo.KHR_MATERIALS_UNLIT]){let e=r[eo.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Pe),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,R)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||zo.OPAQUE;if(l===zo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===zo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==wt&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Te(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==wt&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==wt){let e=i.emissiveFactor;o.emissive=new Re().setRGB(e[0],e[1],e[2],Pe)}return i.emissiveTexture!==void 0&&a!==wt&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,R)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ho(n,i),t.associations.set(n,{materials:e}),i.extensions&&Vo(r,n,i),n})}createUniqueName(e){let t=fe.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[eo.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Qo(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Go(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[eo.KHR_DRACO_MESH_COMPRESSION]?i(o):Qo(new Je,o,t),o.mode===jo.TRIANGLE_STRIP?e=e.then(e=>Ft(e,1)):o.mode===jo.TRIANGLE_FAN&&(e=e.then(e=>Ft(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Bo(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===jo.TRIANGLES||u.mode===jo.TRIANGLE_STRIP||u.mode===jo.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new x(l,f):new X(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===jo.LINES)d=new Ee(l,f);else if(u.mode===jo.LINE_STRIP)d=new Se(l,f);else if(u.mode===jo.LINE_LOOP)d=new ft(l,f);else if(u.mode===jo.POINTS)d=new At(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Wo(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Ho(d,i),u.extensions&&Vo(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Vo(r,c[0],i),c[0];let l=new G;i.extensions&&Vo(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new y(ye.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new L(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ho(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Dt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new me(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ct(i,void 0,l);return Ho(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Yo)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new Z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new be:t.length>1?new G:t.length===1?t[0]:new F,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ho(o,i),i.extensions&&Vo(n,o,i),i.matrix!==void 0){let e=new Dt;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new G;n.name&&(i.name=r.createUniqueName(n.name)),Ho(i,n),n.extensions&&Vo(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Ya(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Le||e instanceof q)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Lo[i.path]===Lo.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Lo[i.path]){case Lo.weights:l=Ge;break;case Lo.rotation:l=ue;break;case Lo.translation:case Lo.scale:l=Oe;break;default:l=n.itemSize===1?Ge:Oe}let u=r.interpolation===void 0?lt:Ro[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Lo[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=qo(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ue?Ao:Oo)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zo(e,t,n){let r=t.attributes,i=new tt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new Z(t[0],t[1],t[2]),new Z(a[0],a[1],a[2])),e.normalized){let t=qo(Mo[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new Z,t=new Z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=qo(Mo[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new A;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Qo(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Io[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Fe.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Fe.workingColorSpace}" not supported.`),Ho(e,t),Zo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Uo(e,t.targets,n)})}function $o(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function es(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var ts={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},ns={duration:.5,overwrite:!1,delay:0},rs,is,as,os=1e8,ss=1/os,cs=Math.PI*2,ls=cs/4,us=0,ds=Math.sqrt,fs=Math.cos,ps=Math.sin,ms=function(e){return typeof e==`string`},hs=function(e){return typeof e==`function`},gs=function(e){return typeof e==`number`},_s=function(e){return e===void 0},vs=function(e){return typeof e==`object`},ys=function(e){return e!==!1},bs=function(){return typeof window<`u`},xs=function(e){return hs(e)||ms(e)},Ss=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Cs=Array.isArray,ws=/random\([^)]+\)/g,Ts=/,\s*/g,Es=/(?:-?\.?\d|\.)+/gi,Ds=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Os=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ks=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,As=/[+-]=-?[.\d]+/,js=/[^,'"\[\]\s]+/gi,Ms=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ns,Ps,Fs,Is,Ls={},Rs={},zs,Bs=function(e){return(Rs=vc(e,Ls))&&Lu},Vs=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},Hs=function(e,t){return!t&&console.warn(e)},Us=function(e,t){return e&&(Ls[e]=t)&&Rs&&(Rs[e]=t)||Ls},Ws=function(){return 0},Gs={suppressEvents:!0,isStart:!0,kill:!1},Ks={suppressEvents:!0,kill:!1},qs={suppressEvents:!0},Js={},Ys=[],Xs={},Zs,Qs={},$s={},ec=30,tc=[],nc=``,rc=function(e){var t=e[0],n,r;if(vs(t)||hs(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=tc.length;r--&&!tc[r].targetTest(t););n=tc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ql(e[r],n)))||e.splice(r,1);return e},ic=function(e){return e._gsap||rc(tl(e))[0]._gsap},ac=function(e,t,n){return(n=e[t])&&hs(n)?e[t]():_s(n)&&e.getAttribute&&e.getAttribute(t)||n},oc=function(e,t){return(e=e.split(`,`)).forEach(t)||e},sc=function(e){return Math.round(e*1e5)/1e5||0},cc=function(e){return Math.round(e*1e7)/1e7||0},lc=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},uc=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},dc=function(){var e=Ys.length,t=Ys.slice(0),n,r;for(Xs={},Ys.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},fc=function(e){return!!(e._initted||e._startAt||e.add)},pc=function(e,t,n,r){Ys.length&&!is&&dc(),e.render(t,n,r||!!(is&&t<0&&fc(e))),Ys.length&&!is&&dc()},mc=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(js).length<2?t:ms(e)?e.trim():e},hc=function(e){return e},gc=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},_c=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},vc=function(e,t){for(var n in t)e[n]=t[n];return e},yc=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=vs(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},bc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},xc=function(e){var t=e.parent||Ns,n=e.keyframes?_c(Cs(e.keyframes)):gc;if(ys(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Sc=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Cc=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},wc=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Tc=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ec=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Dc=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Oc=function(e,t,n,r){return e._startAt&&(is?e._startAt.revert(Ks):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},kc=function e(t){return!t||t._ts&&e(t.parent)},Ac=function(e){return e._repeat?jc(e._tTime,e=e.duration()+e._rDelay)*e:0},jc=function(e,t){var n=Math.floor(e=cc(e/t));return e&&n===e?n-1:n},Mc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Nc=function(e){return e._end=cc(e._start+(e._tDur/Math.abs(e._ts||e._rts||ss)||0))},Pc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=cc(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Nc(e),n._dirty||Ec(n,e)),e},Fc=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Mc(e.rawTime(),t),(!t._dur||Yc(0,t.totalDuration(),n)-t._tTime>ss)&&t.render(n,!0)),Ec(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-ss}},Ic=function(e,t,n,r){return t.parent&&Tc(t),t._start=cc((gs(n)?n:!n&&Bc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ns?Kc(e,n,t):e._time)+t._delay),t._end=cc(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Cc(e,t,`_first`,`_last`,e._sort?`_start`:0),Bc(t)||(e._recent=t),r||Fc(e,t),e._ts<0&&Pc(e,e._tTime),e},Lc=function(e,t){return(Ls.ScrollTrigger||Vs(`scrollTrigger`,t))&&Ls.ScrollTrigger.create(t,e)},Rc=function(e,t,n,r,i){if(nu(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!is&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Zs!==Nl.frame)return Ys.push(e),e._lazy=[i,r],1},zc=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Bc=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Vc=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&zc(e)&&(e._initted||!Bc(e))||(e._ts<0||e._dp._ts<0)&&!Bc(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=Yc(0,e._tDur,t),l=jc(s,o),e._yoyo&&l&1&&(a=1-a),l!==jc(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||is||r||e._zTime===ss||!t&&e._zTime){if(!e._initted&&Rc(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?ss:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Oc(e,t,n,!0),e._onUpdate&&!n&&vl(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&vl(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Tc(e,1),!n&&!is&&(vl(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Hc=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Uc=function(e,t,n,r){var i=e._repeat,a=cc(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:cc(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Pc(e,e._tTime=e._tDur*o),e.parent&&Nc(e),n||Ec(e.parent,e),e},Wc=function(e){return e instanceof Yl?Ec(e):Uc(e,e._dur)},Gc={_start:0,endTime:Ws,totalDuration:Ws},Kc=function e(t,n,r){var i=t.labels,a=t._recent||Gc,o=t.duration()>=os?a.endTime(!1):t._dur,s,c,l;return ms(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Cs(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},qc=function(e,t,n){var r=gs(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=ys(s.vars.inherit)&&s.parent;a.immediateRender=ys(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new lu(t[0],a,t[i+1])},Jc=function(e,t){return e||e===0?t(e):t},Yc=function(e,t,n){return n<e?e:n>t?t:n},Xc=function(e,t){return!ms(e)||!(t=Ms.exec(e))?``:t[1]},Zc=function(e,t,n){return Jc(n,function(n){return Yc(e,t,n)})},Qc=[].slice,$c=function(e,t){return e&&vs(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&vs(e[0]))&&!e.nodeType&&e!==Ps},el=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return ms(e)&&!t||$c(e,1)?(r=n).push.apply(r,tl(e)):n.push(e)})||n},tl=function(e,t,n){return as&&!t&&as.selector?as.selector(e):ms(e)&&!n&&(Fs||!Pl())?Qc.call((t||Is).querySelectorAll(e),0):Cs(e)?el(e,n):$c(e)?Qc.call(e,0):e?[e]:[]},nl=function(e){return e=tl(e)[0]||Hs(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return tl(t,n.querySelectorAll?n:n===e?Hs(`Invalid scope`)||Is.createElement(`div`):e)}},rl=function(e){return e.sort(function(){return .5-Math.random()})},il=function(e){if(hs(e))return e;var t=vs(e)?e:{each:e},n=Hl(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return ms(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,os])[1],!S){for(b=-os;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===os?0:s?f*u/S-.5:r/S|0,b=0,x=os,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):ds(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&rl(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=Xc(t.amount||t.each)||0,n=n&&f<0?Vl(n):n}return f=(p[e]-p.min)/p.max||0,cc(p.b+(n?n(f):f)*p.v)+p.u}},al=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=cc(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(gs(n)?0:Xc(n))}},ol=function(e,t){var n=Cs(e),r,i;return!n&&vs(e)&&(r=n=e.radius||os,e.values?(e=tl(e.values),(i=!gs(e[0]))&&(r*=r)):e=al(e.increment)),Jc(t,n?hs(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=os,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||gs(t)?s:s+Xc(t)}:al(e))},sl=function(e,t,n,r){return Jc(Cs(e)?!t:n===!0?!!(n=0):!r,function(){return Cs(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},cl=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},ll=function(e,t){return function(n){return e(parseFloat(n))+(t||Xc(n))}},ul=function(e,t,n){return hl(e,t,0,1,n)},dl=function(e,t,n){return Jc(n,function(n){return e[~~t(n)]})},fl=function e(t,n,r){var i=n-t;return Cs(t)?dl(t,e(0,t.length),n):Jc(r,function(e){return(i+(e-t)%i)%i+t})},pl=function e(t,n,r){var i=n-t,a=i*2;return Cs(t)?dl(t,e(0,t.length-1),n):Jc(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},ml=function(e){return e.replace(ws,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Ts);return sl(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},hl=function(e,t,n,r,i){var a=t-e,o=r-n;return Jc(i,function(t){return n+((t-e)/a*o||0)})},gl=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=ms(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Cs(t)&&!Cs(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=vc(Cs(t)?[]:{},t));if(!u){for(c in n)Zl.call(s,t,c,`get`,n[c]);a=function(e){return vu(e,s)||(o?t.p:t)}}}return Jc(r,a)},_l=function(e,t,n){var r=e.labels,i=os,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},vl=function(e,t,n){var r=e.vars,i=r[t],a=as,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&Ys.length&&dc(),o&&(as=o),l=s?i.apply(c,s):i.call(c),as=a,l},yl=function(e){return Tc(e),e.scrollTrigger&&e.scrollTrigger.kill(!!is),e.progress()<1&&vl(e,`onInterrupt`),e},bl,xl=[],Sl=function(e){if(e){if(e=!e.name&&e.default||e,bs()||e.headless){var t=e.name,n=hs(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Ws,render:vu,add:Zl,kill:bu,modifier:yu,rawVars:0},a={targetTest:0,get:0,getSetter:mu,aliases:{},register:0};if(Pl(),e!==r){if(Qs[t])return;gc(r,gc(bc(e,i),a)),vc(r.prototype,vc(i,bc(e,a))),Qs[r.prop=t]=r,e.targetTest&&(tc.push(r),Js[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Us(t,r),e.register&&e.register(Lu,r,Cu)}else xl.push(e)}},Cl=255,wl={aqua:[0,Cl,Cl],lime:[0,Cl,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Cl],navy:[0,0,128],white:[Cl,Cl,Cl],olive:[128,128,0],yellow:[Cl,Cl,0],orange:[Cl,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Cl,0,0],pink:[Cl,192,203],cyan:[0,Cl,Cl],transparent:[Cl,Cl,Cl,0]},Tl=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Cl+.5|0},El=function(e,t,n){var r=e?gs(e)?[e>>16,e>>8&Cl,e&Cl]:0:wl.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),wl[e])r=wl[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Cl,r&Cl,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Cl,e&Cl]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Es),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Tl(s+1/3,i,a),r[1]=Tl(s,i,a),r[2]=Tl(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Ds),n&&r.length<4&&(r[3]=1),r}else r=e.match(Es)||wl.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Cl,a=r[1]/Cl,o=r[2]/Cl,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Dl=function(e){var t=[],n=[],r=-1;return e.split(kl).forEach(function(e){var i=e.match(Os)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Ol=function(e,t,n){var r=``,i=(e+r).match(kl),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=El(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Dl(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(kl,`1`).split(Os),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(kl),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},kl=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in wl)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Al=/hsl[a]?\(/,jl=function(e){var t=e.join(` `),n;if(kl.lastIndex=0,kl.test(t))return n=Al.test(t),e[1]=Ol(e[1],n),e[0]=Ol(e[0],n,Dl(e[1])),!0},Ml,Nl=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){zs&&(!Fs&&bs()&&(Ps=Fs=window,Is=Ps.document||{},Ls.gsap=Lu,(Ps.gsapVersions||(Ps.gsapVersions=[])).push(Lu.version),Bs(Rs||Ps.GreenSockGlobals||!Ps.gsap&&Ps||{}),xl.forEach(Sl)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Ml=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Ml=0,l=Ws},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Pl(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),Pl=function(){return!Ml&&Nl.wake()},Fl={},Il=/^[\d.\-M][\d.\-,\s]/,Ll=/["']/g,Rl=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Ll,``).trim():+c,r=s.substr(o+1).trim();return t},zl=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Bl=function(e){var t=(e+``).split(`(`),n=Fl[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Rl(t[1])]:zl(e).split(`,`).map(mc)):Fl._CE&&Il.test(e)?Fl._CE(``,e):n},Vl=function(e){return function(t){return 1-e(1-t)}},Hl=function(e,t){return e&&(hs(e)?e:Fl[e]||Bl(e))||t},Ul=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return oc(e,function(e){for(var t in Fl[e]=Ls[e]=i,Fl[a=e.toLowerCase()]=n,i)Fl[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=Fl[e+`.`+t]=i[t]}),i},Wl=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Gl=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/cs*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*ps((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Wl(s);return a=cs/a,c.config=function(n,r){return e(t,n,r)},c},Kl=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Wl(r);return i.config=function(n){return e(t,n)},i};oc(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Ul(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),Fl.Linear.easeNone=Fl.none=Fl.Linear.easeIn,Ul(`Elastic`,Gl(`in`),Gl(`out`),Gl()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Ul(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Ul(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Ul(`Circ`,function(e){return-(ds(1-e*e)-1)}),Ul(`Sine`,function(e){return e===1?1:-fs(e*ls)+1}),Ul(`Back`,Kl(`in`),Kl(`out`),Kl()),Fl.SteppedEase=Fl.steps=Ls.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-ss;return function(e){return((r*Yc(0,a,e)|0)+i)*n}}},ns.ease=Fl[`quad.out`],oc(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return nc+=e+`,`+e+`Params,`});var ql=function(e,t){this.id=us++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ac,this.set=t?t.getSetter:mu},Jl=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Uc(this,+e.duration,1,1),this.data=e.data,as&&(this._ctx=as,as.data.push(this)),Ml||Nl.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Uc(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Pl(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Pc(this,e),!n._dp||n.parent||Fc(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Ic(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===ss||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),pc(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Ac(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Ac(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?jc(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-ss?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Mc(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-ss?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(Yc(-Math.abs(this._delay),i,n),t!==!1),Nc(this),Dc(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Pl(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==ss,r;if(n)for(this._tTime-=ss,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+ss){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=cc(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Ic(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(ys(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Mc(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=qs);var t=is;return is=e,fc(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),is=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Wc(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Wc(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Kc(this,e),ys(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,ys(t)),this._dur||(this._zTime=-ss),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-ss:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ss,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-ss)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=hs(e)?e:hc,a=function(){var e=t.then;t.then=null,n&&n(),hs(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){yl(this)},e}();gc(Jl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ss,_prom:0,_ps:!1,_rts:1});var Yl=function(e){es(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=ys(t.sortChildren),Ns&&Ic(t.parent||Ns,$o(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Lc($o(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return qc(0,arguments,this),this},n.from=function(e,t,n){return qc(1,arguments,this),this},n.fromTo=function(e,t,n,r){return qc(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,xc(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new lu(e,t,Kc(this,n),1),this},n.call=function(e,t,n){return Ic(this,lu.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new lu(e,n,Kc(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,xc(n).immediateRender=ys(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,xc(r).immediateRender=ys(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:cc(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Ns&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=cc(o%f),o===i?(d=this._repeat,c=a):(_=cc(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=jc(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:cc(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&vl(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Hc(this,cc(r),cc(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(vl(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-ss);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||is&&fc(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-ss:ss);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-ss)._zTime=c>=r?1:-1,this._ts))return this._start=g,Nc(this),this.render(e,t,n);this._onUpdate&&!t&&vl(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Tc(this,1),t||e<0&&!r||!o&&!r&&i||(vl(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(gs(t)||(t=Kc(this,t,e)),!(e instanceof Jl)){if(Cs(e))return e.forEach(function(e){return n.add(e,t)}),this;if(ms(e))return this.addLabel(e,t);if(hs(e))e=lu.delayedCall(0,e);else return this}return this===e?this:Ic(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-os);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof lu?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return ms(e)?this.removeLabel(e):hs(e)?this.killTweensOf(e):(e.parent===this&&wc(this,e),e===this._recent&&(this._recent=this._last),Ec(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=cc(Nl.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Kc(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=lu.delayedCall(0,t||Ws,n);return r.data=`isPause`,this._hasPause=1,Ic(this,r,Kc(this,e))},n.removePause=function(e){var t=this._first;for(e=Kc(this,e);t;)t._start===e&&t.data===`isPause`&&Tc(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)eu!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=tl(e),i=this._first,a=gs(t),o;i;)i instanceof lu?uc(i._targets,r)&&(a?(!eu||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Kc(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=lu.to(n,gc({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||ss,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&Uc(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,gc({startAt:{time:Kc(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),_l(this,Kc(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),_l(this,Kc(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+ss)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=cc(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Ec(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Ec(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=os,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Ic(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=cc(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Uc(n,n===Ns&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Ns._ts&&(pc(Ns,Mc(e,Ns)),Zs=Nl.frame),Nl.frame>=ec){ec+=ts.autoSleep||120;var t=Ns._first;if((!t||!t._ts)&&ts.autoSleep&&Nl._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Nl.sleep()}}},t}(Jl);gc(Yl.prototype,{_lock:0,_hasPause:0,_forcing:0});var Xl=function(e,t,n,r,i,a,o){var s=new Cu(this._pt,e,t,0,1,_u,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=ml(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(ks)||[];u=ks.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?lc(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=ks.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(As.test(r)||g)&&(s.e=0),this._pt=s,s},Zl=function(e,t,n,r,i,a,o,s,c,l){hs(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?hs(u)?c?e[t.indexOf(`set`)||!hs(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=hs(u)?c?fu:du:uu,p;if(ms(r)&&(~r.indexOf(`random(`)&&(r=ml(r)),r.charAt(1)===`=`&&(p=lc(d,r)+(Xc(d)||0),(p||p===0)&&(r=p))),!l||d!==r||tu)return!isNaN(d*r)&&r!==``?(p=new Cu(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?gu:hu,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Vs(t,r),Xl.call(this,e,t,d,r,f,s||ts.stringFilter,c))},Ql=function(e,t,n,r,i){if(hs(e)&&(e=ou(e,i,t,n,r)),!vs(e)||e.style&&e.nodeType||Cs(e)||Ss(e))return ms(e)?ou(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=ou(e[o],i,t,n,r);return a},$l=function(e,t,n,r,i,a){var o,s,c,l;if(Qs[e]&&(o=new Qs[e]).init(i,o.rawVars?t[e]:Ql(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Cu(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==bl))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},eu,tu,nu=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!rs,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=Hl(a,ns.ease),t._rEase=x&&(Hl(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?ic(g[0]).harness:0,N=k&&i[k.prop],S=bc(i,Js),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?Ks:Gs),h._lazy=0),o){if(Tc(t._startAt=lu.set(g,gc({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&ys(c),startAt:null,delay:0,onUpdate:l&&function(){return vl(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(is||!s&&!p)&&t._startAt.revert(Ks),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=gc({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&ys(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),Tc(t._startAt=lu.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(is?t._startAt.revert(Ks):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,ss,ss);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&ys(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||rc(g)[C]._gsap,t._ptLookup[C]=j={},Xs[O.id]&&Ys.length&&dc(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Cu(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)Qs[w]&&(A=$l(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=Zl.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(eu=t,Ns.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,eu=0),t._pt&&c&&(Xs[O.id]=1)}D&&Su(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(os,!0,!0)},ru=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return tu=1,e.vars[t]=`+=0`,nu(e,o),tu=0,s?Hs(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=sc(n)+Xc(u.e)),u.b&&(u.b=l.s+Xc(u.b))},iu=function(e,t){var n=e[0]?ic(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=vc({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},au=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Cs(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},ou=function(e,t,n,r,i){return hs(e)?e.call(t,n,r,i):ms(e)&&~e.indexOf(`random(`)?ml(e):e},su=nc+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,cu={};oc(su+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return cu[e]=1}),su=su.split(`,`);var lu=function(e){es(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:xc(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Ns,g=(Cs(t)||Ss(t)?gs(t[0]):`length`in n)?[t]:tl(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?rc(g):Hs(`GSAP target `+t+` not found. https://gsap.com`,!ts.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||xs(s)||xs(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Yl({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=$o(a),_._start=0,u||xs(s)||xs(c)){if(b=g.length,C=u&&il(u),vs(u))for(x in u)~su.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=bc(n,cu),y.stagger=0,T&&(y.easeReverse=T),w&&vc(y,w),S=g[v],y.duration=+ou(s,$o(a),v,S,g),y.delay=(+ou(c,$o(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=Fl.none;_.duration()?s=c=0:a.timeline=0}else if(f){xc(gc(_.vars.defaults,{ease:`none`})),_._ease=Hl(f.ease||n.ease||`none`);var E=0,D,O,k;if(Cs(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||au(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!rs&&(eu=$o(a),Ns.killTweensOf(g),eu=0),Ic(h,$o(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===cc(h._time)&&ys(l)&&kc($o(a))&&h.data!==`nested`)&&(a._tTime=-ss,a.render(Math.max(0,-c)||0)),m&&Lc($o(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-ss&&!o?i:e<ss?0:e,c,l,u,d,f,p,m,h;if(!a)Vc(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=cc(s%d),s===i?(u=this._repeat,c=a):(f=cc(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=jc(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(cc(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(Rc(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(vl(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Oc(this,e,t,n),vl(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&vl(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&Oc(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Tc(this,1),!t&&(!o||r)&&(s||r||p)&&(vl(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Ml||Nl.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||nu(this,a),o=this._ease(a/this._dur),ru(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Pc(this,0),this.parent||Cc(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?yl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!is),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,eu&&eu.vars.overwrite!==!0)._first||yl(this),this.parent&&n!==this.timeline.totalDuration()&&Uc(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?tl(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Sc(r,i))return t===`all`&&(this._pt=0),yl(this);for(s=this._op=this._op||[],t!==`all`&&(ms(t)&&(d={},oc(t,function(e){return d[e]=1}),t=d),t=iu(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||wc(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&yl(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return qc(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return qc(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Ns.killTweensOf(e,t,n)},t}(Jl);gc(lu.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),oc(`staggerTo,staggerFrom,staggerFromTo`,function(e){lu[e]=function(){var t=new Yl,n=Qc.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var uu=function(e,t,n){return e[t]=n},du=function(e,t,n){return e[t](n)},fu=function(e,t,n,r){return e[t](r.fp,n)},pu=function(e,t,n){return e.setAttribute(t,n)},mu=function(e,t){return hs(e[t])?du:_s(e[t])&&e.setAttribute?pu:uu},hu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},gu=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},_u=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},vu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},yu=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},bu=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?wc(this,t,`_pt`):t.dep||(n=1),t=r;return!n},xu=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Su=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Cu=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||hu,this.d=o||this,this.set=s||uu,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=xu,this.m=e,this.mt=n,this.tween=t},e}();oc(nc+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return Js[e]=1}),Ls.TweenMax=Ls.TweenLite=lu,Ls.TimelineLite=Ls.TimelineMax=Yl,Ns=new Yl({sortChildren:!1,defaults:ns,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),ts.stringFilter=jl;var wu=[],Tu={},Eu=[],Du=0,Ou=0,ku=function(e){return(Tu[e]||Eu).map(function(e){return e()})},Au=function(){var e=Date.now(),t=[];e-Du>2&&(ku(`matchMediaInit`),wu.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Ps.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),ku(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Du=e,ku(`matchMedia`))},ju=function(){function e(e,t){this.selector=t&&nl(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Ou++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){hs(e)&&(n=t,t=e,e=hs);var r=this,i=function(){var e=as,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=nl(n)),as=r,a=t.apply(r,arguments),hs(a)&&r._r.push(a),as=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===hs?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=as;as=null,e(this),as=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof lu&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Yl?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof lu)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=wu.length;r--;)wu[r].id===this.id&&wu.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(Au):e.removeEventListener(`change`,Au)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),Mu=function(){function e(e){this.contexts=[],this.scope=e,as&&as.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){vs(e)||(e={matches:e});var r=new ju(0,n||this.scope),i=r.conditions={},a,o,s;for(o in as&&!r.selector&&(r.selector=as.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Ps.matchMedia(e[o]),a&&(wu.indexOf(r)<0&&wu.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Au):a.addEventListener(`change`,Au),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Nu={registerPlugin:function(){[...arguments].forEach(function(e){return Sl(e)})},timeline:function(e){return new Yl(e)},getTweensOf:function(e,t){return Ns.getTweensOf(e,t)},getProperty:function(e,t,n,r){ms(e)&&(e=tl(e)[0]);var i=ic(e||{}).get,a=n?hc:mc;return n===`native`&&(n=``),e&&(t?a((Qs[t]&&Qs[t].get||i)(e,t,n,r)):function(t,n,r){return a((Qs[t]&&Qs[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=tl(e),e.length>1){var r=e.map(function(e){return Lu.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=Qs[t],o=ic(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;bl._pt=0,r.init(e,n?t+n:t,bl,0,[e]),r.render(1,r),bl._pt&&vu(1,bl)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Lu.to(e,gc((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Ns.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Hl(e.ease,ns.ease)),yc(ns,e||{})},config:function(e){return yc(ts,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!Qs[e]&&!Ls[e]&&Hs(t+` effect requires `+e+` plugin.`)}),$s[t]=function(e,t,r){return n(tl(e),gc(t||{},i),r)},a&&(Yl.prototype[t]=function(e,n,r){return this.add($s[t](e,vs(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){Fl[e]=Hl(t)},parseEase:function(e,t){return arguments.length?Hl(e,t):Fl},getById:function(e){return Ns.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Yl(e),r,i;for(n.smoothChildTiming=ys(e.smoothChildTiming),Ns.remove(n),n._dp=0,n._time=n._tTime=Ns._time,r=Ns._first;r;)i=r._next,(t||!(!r._dur&&r instanceof lu&&r.vars.onComplete===r._targets[0]))&&Ic(n,r,r._start-r._delay),r=i;return Ic(Ns,n,0),n},context:function(e,t){return e?new ju(e,t):as},matchMedia:function(e){return new Mu(e)},matchMediaRefresh:function(){return wu.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Au()},addEventListener:function(e,t){var n=Tu[e]||(Tu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Tu[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:fl,wrapYoyo:pl,distribute:il,random:sl,snap:ol,normalize:ul,getUnit:Xc,clamp:Zc,splitColor:El,toArray:tl,selector:nl,mapRange:hl,pipe:cl,unitize:ll,interpolate:gl,shuffle:rl},install:Bs,effects:$s,ticker:Nl,updateRoot:Yl.updateRoot,plugins:Qs,globalTimeline:Ns,core:{PropTween:Cu,globals:Us,Tween:lu,Timeline:Yl,Animation:Jl,getCache:ic,_removeLinkedListItem:wc,reverting:function(){return is},context:function(e){return e&&as&&(as.data.push(e),e._ctx=as),as},suppressOverwrites:function(e){return rs=e}}};oc(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Nu[e]=lu[e]}),Nl.add(Yl.updateRoot),bl=Nu.to({},{duration:0});var Pu=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Fu=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Pu(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Iu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(ms(n)&&(r={},oc(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Fu(e,n)}}}},Lu=Nu.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)is?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Iu(`roundProps`,al),Iu(`modifiers`),Iu(`snap`,ol))||Nu;lu.version=Yl.version=Lu.version=`3.15.1`,zs=1,bs()&&Pl(),Fl.Power0,Fl.Power1,Fl.Power2,Fl.Power3,Fl.Power4,Fl.Linear,Fl.Quad,Fl.Cubic,Fl.Quart,Fl.Quint,Fl.Strong,Fl.Elastic,Fl.Back,Fl.SteppedEase,Fl.Bounce,Fl.Sine,Fl.Expo,Fl.Circ;var Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu=function(){return typeof window<`u`},Ku={},qu=180/Math.PI,Ju=Math.PI/180,Yu=Math.atan2,Xu=1e8,Zu=/([A-Z])/g,Qu=/(left|right|width|margin|padding|x)/i,$u=/[\s,\(]\S/,ed={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},td=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},nd=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},rd=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},id=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ad=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},od=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},sd=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},cd=function(e,t,n){return e.style[t]=n},ld=function(e,t,n){return e.style.setProperty(t,n)},ud=function(e,t,n){return e._gsap[t]=n},dd=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},fd=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},pd=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},md=`transform`,hd=md+`Origin`,gd=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Ku&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=ed[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Fd(i,e)}):this.tfm[t]=o.x?o[t]:Fd(i,t),t===hd&&(this.tfm.zOrigin=o.zOrigin);else return ed.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(md)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(hd,n,``)),t=md}(a||n)&&this.props.push(t,n,a[t])},_d=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},vd=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Zu,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Wu(),i&&i.isStart||n[md]||(_d(n),r.zOrigin&&n[hd]&&(n[hd]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},yd=function(e,t){var n={target:e,props:[],revert:vd,save:gd};return e._gsap||Lu.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},bd,xd=function(e,t){var n=zu.createElementNS?zu.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):zu.createElement(e);return n&&n.style?n:zu.createElement(e)},Sd=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Zu,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,wd(n)||n,1)||``},Cd=`O,Moz,ms,Ms,Webkit`.split(`,`),wd=function(e,t,n){var r=(t||Hu).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Cd[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Cd[i]:``)+e},Td=function(){Gu()&&window.document&&(Ru=window,zu=Ru.document,Bu=zu.documentElement,Hu=xd(`div`)||{style:{}},xd(`div`),md=wd(md),hd=md+`Origin`,Hu.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,bd=!!wd(`perspective`),Wu=Lu.core.reverting,Vu=1)},Ed=function(e){var t=e.ownerSVGElement,n=xd(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Bu.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Bu.removeChild(n),i},Dd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Od=function(e){var t,n;try{t=e.getBBox()}catch{t=Ed(e),n=1}return t&&(t.width||t.height)||n||(t=Ed(e)),t&&!t.width&&!t.x&&!t.y?{x:+Dd(e,[`x`,`cx`,`x1`])||0,y:+Dd(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},kd=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Od(e))},Ad=function(e,t){if(t){var n=e.style,r;t in Ku&&t!==hd&&(t=md),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Zu,`-$1`).toLowerCase())):n.removeAttribute(t)}},jd=function(e,t,n,r,i,a){var o=new Cu(e._pt,t,n,0,1,a?sd:od);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Md={deg:1,rad:1,turn:1},Nd={grid:1,flex:1},Pd=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Hu.style,c=Qu.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Md[i]||Md[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&kd(t),(p||o===`%`)&&(Ku[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],sc(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==zu&&h.appendChild||(h=zu.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Nl.time&&!g.uncache)return sc(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Ad(t,n)}else(p||o===`%`)&&!Nd[Sd(h,`display`)]&&(s.position=Sd(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Hu),m=Hu[u],h.removeChild(Hu),s.position=`absolute`;return c&&p&&(g=ic(h),g.time=Nl.time,g.width=h[u]),sc(f?m*a/d:m&&a?d/m*a:0)},Fd=function(e,t,n,r){var i;return Vu||Td(),t in ed&&t!==`transform`&&(t=ed[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),Ku[t]&&t!==`transform`?(i=qd(e,r),i=t===`transformOrigin`?i.svg?i.origin:Jd(Sd(e,hd))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Bd[t]&&Bd[t](e,t,n)||Sd(e,t)||ac(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Pd(e,t,i,n)+n:i},Id=function(e,t,n,r){if(!n||n===`none`){var i=wd(t,e,1),a=i&&Sd(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Sd(e,`borderTopColor`))}var o=new Cu(this._pt,e.style,t,0,1,_u),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Sd(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Sd(e,t)||r,m?e.style[t]=m:Ad(e,t)),l=[n,r],jl(l),n=l[0],r=l[1],d=n.match(Os)||[],b=r.match(Os)||[],b.length){for(;u=Os.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=lc(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Os.lastIndex-v.length,v||(v=v||ts.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Pd(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?sd:od;return As.test(r)&&(o.e=0),this._pt=o,o},Ld={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Rd=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Ld[n]||n,t[1]=Ld[r]||r,t.join(` `)},zd=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Ku[o]&&(s=1,o=o===`transformOrigin`?hd:md),Ad(n,o);s&&(Ad(n,md),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,qd(n,1),a.uncache=1,_d(r)))}},Bd={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Cu(e._pt,t,n,0,0,zd);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Vd=[1,0,0,1,0,0],Hd={},Ud=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Wd=function(e){var t=Sd(e,md);return Ud(t)?Vd:t.substr(7).match(Ds).map(sc)},Gd=function(e,t){var n=e._gsap||ic(e),r=e.style,i=Wd(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Vd:i):(i===Vd&&!e.offsetParent&&e!==Bu&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,Bu.appendChild(e)),i=Wd(e),s?r.display=s:Ad(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Bu.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},Kd=function(e,t,n,r,i,a){var o=e._gsap,s=i||Gd(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Vd&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Od(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[hd]=`0px 0px`,a&&(jd(a,o,`xOrigin`,c,y),jd(a,o,`yOrigin`,l,b),jd(a,o,`xOffset`,u,o.xOffset),jd(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},qd=function(e,t){var n=e._gsap||new ql(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Sd(e,hd)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,ee,te,ne,re;return n.svg=!!(e.getCTM&&kd(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[md]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[md]===`none`?``:s[md])),r.scale=r.rotate=r.translate=`none`),S=Gd(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),Kd(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Vd&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?Yu(D,E)*qu:0,_=O||k?Yu(O,k)*qu+m:0,_&&(p*=Math.abs(Math.cos(_*Ju))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(re=S[6],te=S[7],F=S[8],I=S[9],ee=S[10],ne=S[11],l=S[12],u=S[13],d=S[14],C=Yu(re,ee),h=C*qu,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+F*T,N=j*w+I*T,P=re*w+ee*T,F=A*-T+F*w,I=j*-T+I*w,ee=re*-T+ee*w,ne=te*-T+ne*w,A=M,j=N,re=P),C=Yu(-O,ee),g=C*qu,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-F*T,N=D*w-I*T,P=O*w-ee*T,ne=k*T+ne*w,E=M,D=N,O=P),C=Yu(D,E),m=C*qu,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=sc(Math.sqrt(E*E+D*D+O*O)),p=sc(Math.sqrt(j*j+re*re)),C=Yu(A,j),_=Math.abs(C)>2e-4?C*qu:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Ud(Sd(e,md)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=sc(f),n.scaleY=sc(p),n.rotation=sc(m)+o,n.rotationX=sc(h)+o,n.rotationY=sc(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[hd]=Jd(c)),n.xOffset=n.yOffset=0,n.force3D=ts.force3D,n.renderTransform=n.svg?tf:bd?ef:Xd,n.uncache=0,n},Jd=function(e){return(e=e.split(` `))[0]+` `+e[1]},Yd=function(e,t,n){var r=Xc(t);return sc(parseFloat(t)+parseFloat(Pd(e,`x`,n+`px`,r)))+r},Xd=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,ef(e,t)},Zd=`0deg`,Qd=`0px`,$d=`) `,ef=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Zd||l!==Zd)){var x=parseFloat(l)*Ju,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Ju,w=Math.cos(x),a=Yd(_,a,S*w*-v),o=Yd(_,o,-Math.sin(x)*-v),s=Yd(_,s,C*w*-v+v)}h!==Qd&&(y+=`perspective(`+h+$d),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Qd||o!==Qd||s!==Qd)&&(y+=s!==Qd||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+$d),c!==Zd&&(y+=`rotate(`+c+$d),l!==Zd&&(y+=`rotateY(`+l+$d),u!==Zd&&(y+=`rotateX(`+u+$d),(d!==Zd||f!==Zd)&&(y+=`skew(`+d+`, `+f+$d),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+$d),_.style[md]=y||`translate(0, 0)`},tf=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Ju,c*=Ju,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Ju,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=sc(b),x=sc(x),S=sc(S),C=sc(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Pd(f,`x`,a,`px`),y=Pd(f,`y`,o,`px`)),(p||m||h||g)&&(v=sc(v+p-(p*b+m*S)+h),y=sc(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=sc(v+r/100*w.width),y=sc(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[md]=w)},nf=function(e,t,n,r,i){var a=360,o=ms(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?qu:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Xu)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Xu)%a-~~(s/a)*a)),e._pt=u=new Cu(e._pt,t,n,r,s,nd),u.e=c,u.u=`deg`,e._props.push(n),u},rf=function(e,t){for(var n in t)e[n]=t[n];return e},af=function(e,t,n){var r=rf({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[md]=t,o=qd(n,1),Ad(n,md),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[md],a[md]=t,o=qd(n,1),a[md]=c),Ku)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=Xc(c),p=Xc(l),u=f===p?parseFloat(c):Pd(n,s,c,p),d=parseFloat(l),e._pt=new Cu(e._pt,o,s,u,d-u,td),e._pt.u=p||0,e._props.push(s));rf(o,r)};oc(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Bd[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Fd(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var of={name:`css`,register:Td,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Vu||Td(),this.styles=this.styles||yd(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(Qs[m]&&$l(m,t,n,r,e,i)))){if(f=typeof l,p=Bd[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=ml(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,kl.lastIndex=0,kl.test(c)||(h=Xc(c),g=Xc(l),g?h!==g&&(c=Pd(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],ms(c)&&~c.indexOf(`random(`)&&(c=ml(c)),Xc(c+``)||c===`auto`||(c+=ts.units[m]||Xc(Fd(e,m))||``),(c+``).charAt(1)===`=`&&(c=Fd(e,m))):c=Fd(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in ed&&(m===`autoAlpha`&&(d===1&&Fd(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),jd(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=ed[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in Ku){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Sd(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Sd(e,`perspective`),T?e.style.perspective=T:Ad(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||qd(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Cu(this._pt,o,md,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Cu(this._pt,b,`scaleY`,b.scaleY,(_?lc(b.scaleY,_+u):u)-b.scaleY||0,td),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(hd,0,o[hd]),l=Rd(l),b.svg?Kd(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&jd(this,b,`zOrigin`,b.zOrigin,g),jd(this,o,m,Jd(c),Jd(l)));continue}else if(m===`svgOrigin`){Kd(e,l,1,x,0,this);continue}else if(m in Hd){nf(this,b,m,d,_?lc(d,_+l):l);continue}else if(m===`smoothOrigin`){jd(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){af(this,l,e);continue}}else m in o||(m=wd(m)||m);if(v||(u||u===0)&&(d||d===0)&&!$u.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=Xc(l)||(m in ts.units?ts.units[m]:h),h!==g&&(d=Pd(e,m,c,g)),this._pt=new Cu(this._pt,v?b:o,m,d,(_?lc(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?ad:td),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=id):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=rd);else if(m in o)Id.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Vs(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Su(this)},render:function(e,t){if(t.tween._time||!Wu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Fd,aliases:ed,getSetter:function(e,t,n){var r=ed[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Ku&&t!==hd&&(e._gsap.x||Fd(e,`x`))?n&&Uu===n?t===`scale`?dd:ud:(Uu=n||{})&&(t===`scale`?fd:pd):e.style&&!_s(e.style[t])?cd:~t.indexOf(`-`)?ld:mu(e,t)},core:{_removeProperty:Ad,_getMatrix:Gd}};Lu.utils.checkPrefix=wd,Lu.core.getStyleSaver=yd,(function(e,t,n,r){var i=oc(e+`,`+t+`,`+n,function(e){Ku[e]=1});oc(t,function(e){ts.units[e]=`deg`,Hd[e]=1}),ed[i[13]]=e+`,`+t,oc(r,function(e){var t=e.split(`:`);ed[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),oc(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){ts.units[e]=`px`}),Lu.registerPlugin(of);var sf=Lu.registerPlugin(of)||Lu;sf.core.Tween;function cf(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function lf(e,t,n){return t&&cf(e.prototype,t),n&&cf(e,n),e}var uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf=function(){return uf||typeof window<`u`&&(uf=window.gsap)&&uf.registerPlugin&&uf},wf=1,Tf=[],Ef=[],Df=[],Of=Date.now,kf=function(e,t){return t},Af=function(){var e=vf.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Ef),r.push.apply(r,Df),Ef=n,Df=r,kf=function(e,n){return t[e](n)}},jf=function(e,t){return~Df.indexOf(e)&&Df[Df.indexOf(e)+1][t]},Mf=function(e){return!!~yf.indexOf(e)},Nf=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},Pf=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ff=`scrollLeft`,If=`scrollTop`,Lf=function(){return bf&&bf.isPressed||Ef.cache++},Rf=function(e,t){var n=function n(r){if(r||r===0){wf&&ff.history.scrollRestoration!==`manual`&&(ff.history.scrollRestoration=`manual`);var i=bf&&bf.isPressed;r=n.v=Math.round(r)||(bf&&bf.iOS?1:0),e(r),n.cacheID=Ef.cache,i&&kf(`ss`,r)}else(t||Ef.cache!==n.cacheID||kf(`ref`))&&(n.cacheID=Ef.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},zf={s:Ff,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:Rf(function(e){return arguments.length?ff.scrollTo(e,Bf.sc()):ff.pageXOffset||pf[Ff]||mf[Ff]||hf[Ff]||0})},Bf={s:If,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:zf,sc:Rf(function(e){return arguments.length?ff.scrollTo(zf.sc(),e):ff.pageYOffset||pf[If]||mf[If]||hf[If]||0})},Vf=function(e,t){return(t&&t._ctx&&t._ctx.selector||uf.utils.toArray)(e)[0]||(typeof e==`string`&&uf.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},Hf=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Uf=function(e,t){var n=t.s,r=t.sc;Mf(e)&&(e=pf.scrollingElement||mf);var i=Ef.indexOf(e),a=r===Bf.sc?1:2;!~i&&(i=Ef.push(e)-1),Ef[i+a]||Nf(e,`scroll`,Lf);var o=Ef[i+a],s=o||(Ef[i+a]=Rf(jf(e,n),!0)||(Mf(e)?r:Rf(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=uf.getProperty(e,`scrollBehavior`)===`smooth`),s},Wf=function(e,t,n){var r=e,i=e,a=Of(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=Of();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=Of();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},Gf=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Kf=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},qf=function(){vf=uf.core.globals().ScrollTrigger,vf&&vf.core&&Af()},Jf=function(e){return uf=e||Cf(),!df&&uf&&typeof document<`u`&&document.body&&(ff=window,pf=document,mf=pf.documentElement,hf=pf.body,yf=[ff,pf,mf,hf],uf.utils.clamp,Sf=uf.core.context||function(){},_f=`onpointerenter`in hf?`pointer`:`mouse`,gf=Yf.isTouch=ff.matchMedia&&ff.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in ff||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,xf=Yf.eventTypes=(`ontouchstart`in mf?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in mf?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return wf=0},500),df=1),vf||qf(),df};zf.op=Bf,Ef.cache=0;var Yf=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){df||Jf(uf)||console.warn(`Please gsap.registerPlugin(Observer)`),vf||qf();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,ee=e.onClick,te=e.scrollSpeed,ne=e.capture,re=e.allowClicks,ie=e.lockAxis,ae=e.onLockAxis;this.target=i=Vf(i)||mf,this.vars=e,u&&=uf.utils.toArray(u),t||=1e-9,n||=0,d||=1,te||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(ff.getComputedStyle(hf).lineHeight)||22;var L,oe,se,R,z,ce,B,V=this,H=0,U=0,W=e.passive||!s&&e.passive!==!1,le=Uf(i,zf),ue=Uf(i,Bf),G=le(),de=ue(),fe=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&xf[0]===`pointerdown`,pe=Mf(i),me=i.ownerDocument||pf,he=[0,0,0],ge=[0,0,0],K=0,q=function(){return K=Of()},_e=function(e,t){return(V.event=e)&&u&&Hf(e.target,u)||t&&fe&&e.pointerType!==`touch`||A&&A(e,t)},ve=function(){V._vx.reset(),V._vy.reset(),oe.pause(),c&&c(V)},J=function(){var e=V.deltaX=Kf(he),n=V.deltaY=Kf(ge),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(V,e,n,he,ge),r&&(v&&V.deltaX>0&&v(V),y&&V.deltaX<0&&y(V),S&&S(V),T&&V.deltaX<0!=H<0&&T(V),H=V.deltaX,he[0]=he[1]=he[2]=0),i&&(x&&V.deltaY>0&&x(V),b&&V.deltaY<0&&b(V),C&&C(V),E&&V.deltaY<0!=U<0&&E(V),U=V.deltaY,ge[0]=ge[1]=ge[2]=0),(R||se)&&(k&&k(V),se&&=(p&&se===1&&p(V),h&&h(V),0),R=!1),ce&&!(ce=!1)&&ae&&ae(V),z&&=(P(V),!1),L=0},ye=function(e,t,n){he[n]+=e,ge[n]+=t,V._vx.update(e),V._vy.update(t),o?L||=requestAnimationFrame(J):J()},be=function(e,t){ie&&!B&&(V.axis=B=Math.abs(e)>Math.abs(t)?`x`:`y`,ce=!0),B!==`y`&&(he[2]+=e,V._vx.update(e,!0)),B!==`x`&&(ge[2]+=t,V._vy.update(t,!0)),o?L||=requestAnimationFrame(J):J()},xe=function(e){if(!_e(e,1)){e=Gf(e,s);var t=e.clientX,r=e.clientY,i=t-V.x,a=r-V.y,o=V.isDragging;V.x=t,V.y=r,(o||(i||a)&&(Math.abs(V.startX-t)>=n||Math.abs(V.startY-r)>=n))&&(se||=o?2:1,o||(V.isDragging=!0),be(i,a))}},Se=V.onPress=function(e){_e(e,1)||e&&e.button||(V.axis=B=null,oe.pause(),V.isPressed=!0,e=Gf(e),H=U=0,V.startX=V.x=e.clientX,V.startY=V.y=e.clientY,V._vx.reset(),V._vy.reset(),Nf(j?i:me,xf[1],xe,W,!0),V.deltaX=V.deltaY=0,g&&g(V))},Y=V.onRelease=function(e){if(!_e(e,1)){Pf(j?i:me,xf[1],xe,!0);var t=!isNaN(V.y-V.startY),n=V.isDragging,r=n&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),a=Gf(e);!r&&t&&(V._vx.reset(),V._vy.reset(),s&&re&&uf.delayedCall(.08,function(){if(Of()-K>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(me.createEvent){var t=me.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,ff,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,c&&n&&!j&&oe.restart(!0),se&&J(),m&&n&&m(V),_&&_(V,r)}},Ce=function(e){return e.touches&&e.touches.length>1&&(V.isGesturing=!0)&&M(e,V.isDragging)},X=function(){return(V.isGesturing=!1)||N(V)},we=function(e){if(!_e(e)){var t=le(),n=ue();ye((t-G)*te,(n-de)*te,1),G=t,de=n,c&&oe.restart(!0)}},Te=function(e){if(!_e(e)){e=Gf(e,s),P&&(z=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?ff.innerHeight:1)*d;ye(e.deltaX*t,e.deltaY*t,0),c&&!j&&oe.restart(!0)}},Ee=function(e){if(!_e(e)){var t=e.clientX,n=e.clientY,r=t-V.x,i=n-V.y;V.x=t,V.y=n,R=!0,c&&oe.restart(!0),(r||i)&&be(r,i)}},De=function(e){V.event=e,D(V)},Oe=function(e){V.event=e,O(V)},ke=function(e){return _e(e)||Gf(e,s)&&ee(V)};oe=V._dc=uf.delayedCall(l||.25,ve).pause(),V.deltaX=V.deltaY=0,V._vx=Wf(0,50,!0),V._vy=Wf(0,50,!0),V.scrollX=le,V.scrollY=ue,V.isDragging=V.isGesturing=V.isPressed=!1,Sf(this),V.enable=function(e){return V.isEnabled||(Nf(pe?me:i,`scroll`,Lf),r.indexOf(`scroll`)>=0&&Nf(pe?me:i,`scroll`,we,W,ne),r.indexOf(`wheel`)>=0&&Nf(i,`wheel`,Te,W,ne),(r.indexOf(`touch`)>=0&&gf||r.indexOf(`pointer`)>=0)&&(Nf(i,xf[0],Se,W,ne),Nf(me,xf[2],Y),Nf(me,xf[3],Y),re&&Nf(i,`click`,q,!0,!0),ee&&Nf(i,`click`,ke),M&&Nf(me,`gesturestart`,Ce),N&&Nf(me,`gestureend`,X),D&&Nf(i,_f+`enter`,De),O&&Nf(i,_f+`leave`,Oe),k&&Nf(i,_f+`move`,Ee)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=R=se=!1,V._vx.reset(),V._vy.reset(),G=le(),de=ue(),e&&e.type&&Se(e),F&&F(V)),V},V.disable=function(){V.isEnabled&&(Tf.filter(function(e){return e!==V&&Mf(e.target)}).length||Pf(pe?me:i,`scroll`,Lf),V.isPressed&&(V._vx.reset(),V._vy.reset(),Pf(j?i:me,xf[1],xe,!0)),Pf(pe?me:i,`scroll`,we,ne),Pf(i,`wheel`,Te,ne),Pf(i,xf[0],Se,ne),Pf(me,xf[2],Y),Pf(me,xf[3],Y),Pf(i,`click`,q,!0),Pf(i,`click`,ke),Pf(me,`gesturestart`,Ce),Pf(me,`gestureend`,X),Pf(i,_f+`enter`,De),Pf(i,_f+`leave`,Oe),Pf(i,_f+`move`,Ee),V.isEnabled=V.isPressed=V.isDragging=!1,I&&I(V))},V.kill=V.revert=function(){V.disable();var e=Tf.indexOf(V);e>=0&&Tf.splice(e,1),bf===V&&(bf=0)},Tf.push(V),j&&Mf(i)&&(bf=V),V.enable(f)},lf(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();Yf.version=`3.15.1`,Yf.create=function(e){return new Yf(e)},Yf.register=Jf,Yf.getAll=function(){return Tf.slice()},Yf.getById=function(e){return Tf.filter(function(t){return t.vars.id===e})[0]},Cf()&&uf.registerPlugin(Yf);var Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap=1,jp=Date.now,Mp=jp(),Np=0,Pp=0,Fp=function(e,t,n){var r=Zp(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},Ip=function(e,t){return t&&(!Zp(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},Lp=function e(){return Pp&&requestAnimationFrame(e)},Rp=function(){return lp=1},zp=function(){return lp=0},Bp=function(e){return e},Vp=function(e){return Math.round(e*1e5)/1e5||0},Hp=function(){return typeof window<`u`},Up=function(){return Xf||Hp()&&(Xf=window.gsap)&&Xf.registerPlugin&&Xf},Wp=function(e){return!!~np.indexOf(e)},Gp=function(e){return(e===`Height`?Ep:Qf[`inner`+e])||ep[`client`+e]||tp[`client`+e]},Kp=function(e){return jf(e,`getBoundingClientRect`)||(Wp(e)?function(){return yh.width=Qf.innerWidth,yh.height=Ep,yh}:function(){return Sm(e)})},qp=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=jf(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?Gp(i):e[`client`+i])||0}},Jp=function(e,t){return!t||~Df.indexOf(e)?Kp(e):function(){return yh}},Yp=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=jf(e,n))?a()-Kp(e)()[i]:Wp(e)?(ep[n]||tp[n])-Gp(r):e[n]-e[`offset`+r])},Xp=function(e,t){for(var n=0;n<mp.length;n+=3)(!t||~t.indexOf(mp[n+1]))&&e(mp[n],mp[n+1],mp[n+2])},Zp=function(e){return typeof e==`string`},Qp=function(e){return typeof e==`function`},$p=function(e){return typeof e==`number`},em=function(e){return typeof e==`object`},tm=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},nm=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},rm=Math.abs,im=`left`,am=`top`,om=`right`,sm=`bottom`,cm=`width`,lm=`height`,um=`Right`,dm=`Left`,fm=`Top`,pm=`Bottom`,mm=`padding`,hm=`margin`,gm=`Width`,_m=`Height`,vm=`px`,ym=function(e){return Qf.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},bm=function(e){var t=ym(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},xm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Sm=function(e,t){var n=t&&ym(e)[up]!==`matrix(1, 0, 0, 1, 0, 0)`&&Xf.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Cm=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},wm=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Tm=function(e){return function(t){return Xf.utils.snap(wm(e),t)}},Em=function(e){var t=Xf.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},Dm=function(e){return function(t,n){return Em(wm(e))(t,n.direction)}},Om=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},km=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},Am=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},jm=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},Mm={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},Nm={toggleActions:`play`,anticipatePin:0},Pm={top:0,left:0,center:.5,bottom:1,right:1},Fm=function(e,t){if(Zp(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Pm?Pm[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Im=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=$f.createElement(`div`),m=Wp(n)||jf(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?tp:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===Bf?om:sm)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],Lm(p,0,r,_),p},Lm=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+gm]=1,i[`border`+o+gm]=0,i[n.p]=t+`px`,Xf.set(e,i)},Rm=[],zm={},Bm,Vm=function(){return jp()-Np>34&&(Bm||=requestAnimationFrame(uh))},Hm=function(){(!vp||!vp.isPressed||vp.startX>tp.clientWidth)&&(Ef.cache++,vp?Bm||=requestAnimationFrame(uh):uh(),Np||Jm(`scrollStart`),Np=jp())},Um=function(){xp=Qf.innerWidth,bp=Qf.innerHeight},Wm=function(e){Ef.cache++,(e===!0||!cp&&!_p&&!$f.fullscreenElement&&!$f.webkitFullscreenElement&&(!yp||xp!==Qf.innerWidth||Math.abs(Qf.innerHeight-bp)>Qf.innerHeight*.25))&&rp.restart(!0)},Gm={},Km=[],qm=function e(){return Am(Eh,`scrollEnd`,e)||oh(!0)},Jm=function(e){return Gm[e]&&Gm[e].map(function(e){return e()})||Km},Ym=[],Xm=function(e){for(var t=0;t<Ym.length;t+=5)(!e||Ym[t+4]&&Ym[t+4].query===e)&&(Ym[t].style.cssText=Ym[t+1],Ym[t].getBBox&&Ym[t].setAttribute(`transform`,Ym[t+2]||``),Ym[t+3].uncache=1)},Zm=function(){Ef.cache++,Ef.forEach(function(e){return Qp(e)&&(e.rec=e())})},Qm=function(e,t){var n;for(dp=0;dp<Rm.length;dp++)n=Rm[dp],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Dp=!0,t&&Xm(t),t||Jm(`revert`)},$m=function(e,t){Ef.cache++,(t||!eh)&&Ef.forEach(function(e){return Qp(e)&&e.cacheID++&&(e.rec=0)}),Zp(e)&&(wp=e,Qf.history.scrollRestoration!==e&&(Qf.history.scrollRestoration=e))},eh,th=0,nh,rh=function(){if(nh!==th){var e=nh=th;requestAnimationFrame(function(){return e===th&&oh(!0)})}},ih=function(){tp.appendChild(Tp),Ep=!vp&&Tp.offsetHeight||Qf.innerHeight,tp.removeChild(Tp)},ah=function(e){return ip(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},oh=function(e,t){if(ep=$f.documentElement,tp=$f.body,np=[Qf,$f,ep,tp],Np&&!e&&!Dp)km(Eh,`scrollEnd`,qm);else{ih(),eh=Eh.isRefreshing=!0,Dp||Zm();var n=Jm(`refreshInit`);hp&&Eh.sort(),t||Qm(),Ef.forEach(function(e){Qp(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),Rm.slice(0).forEach(function(e){return e.refresh()}),Dp=!1,Rm.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),Op=1,ah(!0),Rm.forEach(function(e){var t=Yp(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),ah(!1),Op=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),Ef.forEach(function(e){Qp(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),$m(wp,1),rp.pause(),th++,eh=2,uh(2),Rm.forEach(function(e){return Qp(e.vars.onRefresh)&&e.vars.onRefresh(e)}),eh=Eh.isRefreshing=!1,Jm(`refresh`)}},sh=0,ch=1,lh,uh=function(e){if(e===2||!eh&&!Dp){Eh.isUpdating=!0,lh&&lh.update(0);var t=Rm.length,n=jp(),r=n-Mp>=50,i=t&&Rm[0].scroll();if(ch=sh>i?-1:1,eh||(sh=i),r&&(Np&&!lp&&n-Np>200&&(Np=0,Jm(`scrollEnd`)),op=Mp,Mp=n),ch<0){for(dp=t;dp-->0;)Rm[dp]&&Rm[dp].update(0,r);ch=1}else for(dp=0;dp<t;dp++)Rm[dp]&&Rm[dp].update(0,r);Eh.isUpdating=!1}Bm=0},dh=[im,am,sm,om,hm+pm,hm+um,hm+fm,hm+dm,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],fh=dh.concat([cm,lm,`boxSizing`,`max`+gm,`max`+_m,`position`,hm,mm,mm+fm,mm+um,mm+pm,mm+dm]),ph=function(e,t,n){gh(n);var r=e._gsap;if(r.spacerIsNative)gh(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},mh=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=dh.length,a=t.style,o=e.style,s;i--;)s=dh[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[sm]=o[om]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[cm]=Cm(e,zf)+vm,a[lm]=Cm(e,Bf)+vm,a[mm]=o[hm]=o[am]=o[im]=`0`,gh(r),o[cm]=o[`max`+gm]=n[cm],o[lm]=o[`max`+_m]=n[lm],o[mm]=n[mm],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},hh=/([A-Z])/g,gh=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||Xf.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(hh,`-$1`).toLowerCase())}},_h=function(e){for(var t=fh.length,n=e.style,r=[],i=0;i<t;i++)r.push(fh[i],n[fh[i]]);return r.t=e,r},vh=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},yh={left:0,top:0},bh=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){Qp(e)&&(e=e(s)),Zp(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?Fm(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),$p(e))f&&(e=Xf.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&Lm(o,n,r,!0);else{Qp(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=Vf(t,s)||tp,y=Sm(_)||{},y&&(y.left||y.top)||ym(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Sm(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=Fm(v[0],y[r.d]),x=Fm(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&Lm(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,Lm(a,C,r,w&&C>20||!w&&(u?Math.max(tp[h],ep[h]):a.parentNode[h])<=C+1),u&&(c=Sm(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+vm))}return f&&_&&(h=Sm(_),f.seek(d),g=Sm(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},xh=/(webkit|moz|length|cssText|inset)/i,Sh=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===tp){for(a in e._stOrig=i.cssText,o=ym(e))!+a&&!xh.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;Xf.core.getCache(e).uncache=1,t.appendChild(e)}},Ch=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},wh=function(e,t,n){var r={};r[t.p]=`+=`+n,Xf.set(e,r)},Th=function(e,t){var n=Uf(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=Ch(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){Ef.cache++,t.tween&&uh()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=Xf.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},km(e,`wheel`,n.wheelHandler),Eh.isTouch&&km(e,`touchmove`,n.wheelHandler),i},Eh=function(){function e(t,n){Zf||e.register(Xf)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Cp(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Pp)this.update=this.refresh=this.kill=Bp;else{t=xm(Zp(t)||$p(t)||t.nodeType?{trigger:t}:t,Nm);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?zf:Bf,T=!l&&l!==0,E=Vf(t.scroller||Qf),D=Xf.core.getCache(E),O=Wp(E),k=(`pinType`in t?t.pinType:jf(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:Nm.markers,N=O?0:parseFloat(ym(E)[`border`+w.p2+gm])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=qp(E,O,w),ee=Jp(E,O),te=0,ne=0,re=0,ie=Uf(E,w),ae,L,oe,se,R,z,ce,B,V,H,U,W,le,ue,G,de,fe,pe,me,he,ge,K,q,_e,ve,J,ye,be,xe,Se,Y,Ce,X,we,Te,Ee,De,Oe,ke;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):ie,se=ie(),Dp&&ie.rec==null&&(ie.rec=se),P.vars=t,n||=t.animation,`refreshPriority`in t&&(hp=1,t.refreshPriority===-9999&&(lh=P)),D.tweenScroll=D.tweenScroll||{top:Th(E,Bf),left:Th(E,zf)},P.tweenTo=ae=D.tweenScroll[w.p],P.scrubDuration=function(e){X=$p(e)&&e,X?Ce?Ce.duration(e):Ce=Xf.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:X,paused:!0,onComplete:function(){return h&&h(P)}}):(Ce&&Ce.progress(1).kill(),Ce=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),Se=0,o||=n.vars.id),v&&((!em(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in tp.style&&Xf.set(O?[tp,ep]:E,{scrollBehavior:`auto`}),Ef.forEach(function(e){return Qp(e)&&e.target===(O?$f.scrollingElement||ep:E)&&(e.smooth=!1)}),oe=Qp(v.snapTo)?v.snapTo:v.snapTo===`labels`?Tm(n):v.snapTo===`labelsDirectional`?Dm(n):v.directional===!1?Xf.utils.snap(v.snapTo):function(e,t){return Em(v.snapTo)(e,jp()-ne<500?0:t.direction)},we=v.duration||{min:.1,max:2},we=em(we)?ap(we.min,we.max):ap(we,we),Te=Xf.delayedCall(v.delay||X/2||.1,function(){var e=ie(),t=jp()-ne<500,r=ae.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!lp&&te!==e){var i=(e-z)/ue,a=n&&!T?n.totalProgress():i,o=t?0:(a-Y)/(jp()-op)*1e3||0,s=Xf.utils.clamp(-i,1-i,rm(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=oe(c,P),$p(l)||(l=c),u=Math.max(0,Math.round(z+l*ue)),e<=ce&&e>=z&&u!==e){if(r&&!r._initted&&r.data<=rm(u-e))return;v.inertia===!1&&(s=l-i),ae(u,{duration:we(rm(Math.max(rm(c-a),rm(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:rm(u-e),onInterrupt:function(){return Te.restart(!0)&&p&&nm(P,p)},onComplete:function(){P.update(),te=ie(),n&&!T&&(Ce?Ce.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Se=Y=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&nm(P,m)}},e,s*ue,u-e-s*ue),f&&nm(P,f,ae.tween)}}else P.isActive&&te!==e&&Te.restart(!0)}).pause()),o&&(zm[o]=P),u=P.trigger=Vf(u||d!==!0&&d),ke=u&&u._gsap&&u._gsap.stRevert,ke&&=ke(P),d=d===!0?u:Vf(d),Zp(a)&&(a={targets:u,className:a}),d&&(f===!1||f===hm||(f=!f&&d.parentNode&&d.parentNode.style&&ym(d.parentNode).display===`flex`?!1:mm),P.pin=d,L=Xf.core.getCache(d),L.spacer?G=L.pinState:(b&&(b=Vf(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),L.spacerIsNative=!!b,b&&(L.spacerState=_h(b))),L.spacer=pe=b||$f.createElement(`div`),pe.classList.add(`pin-spacer`),o&&pe.classList.add(`pin-spacer-`+o),L.pinState=G=_h(d)),t.force3D!==!1&&Xf.set(d,{force3D:!0}),P.spacer=pe=L.spacer,xe=ym(d),_e=xe[f+w.os2],he=Xf.getProperty(d),ge=Xf.quickSetter(d,w.a,vm),mh(d,pe,xe),fe=_h(d)),M){W=em(M)?xm(M,Mm):Mm,H=Im(`scroller-start`,o,E,w,W,0),U=Im(`scroller-end`,o,E,w,W,0,H),me=H[`offset`+w.op.d2];var Ae=Vf(jf(E,`content`)||E);B=this.markerStart=Im(`start`,o,Ae,w,W,me,0,x),V=this.markerEnd=Im(`end`,o,Ae,w,W,me,0,x),x&&(Oe=Xf.quickSetter([B,V],w.a,vm)),!k&&!(Df.length&&jf(E,`fixedMarkers`)===!0)&&(bm(O?tp:E),Xf.set([H,U],{force3D:!0}),J=Xf.quickSetter(H,w.a,vm),be=Xf.quickSetter(U,w.a,vm))}if(x){var je=x.vars.onUpdate,Me=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),je&&je.apply(x,Me||[])})}if(P.previous=function(){return Rm[Rm.indexOf(P)-1]},P.next=function(){return Rm[Rm.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=cp;r!==P.isReverted&&(r&&(Ee=Math.max(ie(),P.scroll.rec||0),re=P.progress,De=n&&n.progress()),B&&[B,V,H,U].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(cp=P,P.update(r)),!d||y&&P.isActive||(r?ph(d,pe,G):mh(d,pe,ym(d),ve)),r||P.update(r),cp=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!cp&&P.enabled||i){if(d&&r&&Np)km(e,`scrollEnd`,qm);else{!eh&&F&&F(P),cp=P,ae.tween&&!a&&(ae.tween.kill(),ae.tween=0),Ce&&Ce.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=ee(),m=x?x.duration():Yp(E,w),h=ue<=.01||!ue,g=0,_=o||0,v=em(a)?a.end:t.end,b=t.endTrigger||u,S=em(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&Vf(t.pinnedContainer,P),D=u&&Math.max(0,Rm.indexOf(P))||0,A=D,j,L,oe,W,me,ge,_e,J,be,xe,Se,Y,X;for(M&&em(a)&&(Y=Xf.getProperty(H,w.p),X=Xf.getProperty(U,w.p));A-->0;)ge=Rm[A],ge.end||ge.refresh(0,1)||(cp=P),_e=ge.pin,_e&&(_e===u||_e===d||_e===C)&&!ge.isReverted&&(xe||=[],xe.unshift(ge),ge.revert(!0,!0)),ge!==Rm[A]&&(D--,A--);for(Qp(S)&&(S=S(P)),S=Fp(S,`start`,P),z=bh(S,u,s,w,ie(),B,H,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),Qp(v)&&(v=v(P)),Zp(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(Zp(S)?S.split(` `)[0]:``)+v:(g=Fm(v.substr(2),s),v=Zp(S)?S:(x?Xf.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,z):z)+g,b=u)),v=Fp(v,`end`,P),ce=Math.max(z,bh(v||(b?`100% 0`:m),b,s,w,ie()+g,V,U,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)ge=Rm[A]||{},_e=ge.pin,_e&&ge.start-ge._pinPush<=z&&!x&&ge.end>0&&(j=ge.end-(P._startClamp?Math.max(0,ge.start):ge.start),(_e===u&&ge.start-ge._pinPush<z||_e===C)&&isNaN(S)&&(g+=j*(1-ge.progress)),_e===d&&(_+=j));if(z+=g,ce+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!eh&&(P._endClamp=ce||-.001,ce=Math.min(ce,Yp(E,w))),ue=ce-z||(z-=.01)&&.001,h&&(re=Xf.utils.clamp(0,1,Xf.utils.normalize(z,ce,Ee))),P._pinPush=_,B&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+ie()),Xf.set([B,V],j)),d&&!(Op&&P.end>=Yp(E,w)))j=ym(d),W=w===Bf,oe=ie(),K=parseFloat(he(w.a))+_,!m&&ce>1&&(Se=(O?$f.scrollingElement||ep:E).style,Se={style:Se,value:Se[`overflow`+w.a.toUpperCase()]},O&&ym(tp)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(Se.style[`overflow`+w.a.toUpperCase()]=`scroll`)),mh(d,pe,j),fe=_h(d),L=Sm(d,!0),J=k&&Uf(E,W?zf:Bf)(),f?(ve=[f+w.os2,ue+_+vm],ve.t=pe,A=f===mm?Cm(d,w)+ue+_:0,A&&(ve.push(w.d,A+vm),pe.style.flexBasis!==`auto`&&(pe.style.flexBasis=A+vm)),gh(ve),C&&Rm.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&ie(Ee)):(A=Cm(d,w),A&&pe.style.flexBasis!==`auto`&&(pe.style.flexBasis=A+vm)),k&&(me={top:L.top+(W?oe-z:J)+vm,left:L.left+(W?J:oe-z)+vm,boxSizing:`border-box`,position:`fixed`},me[cm]=me[`max`+gm]=Math.ceil(L.width)+vm,me[lm]=me[`max`+_m]=Math.ceil(L.height)+vm,me[hm]=me[hm+fm]=me[hm+um]=me[hm+pm]=me[hm+dm]=`0`,me[mm]=j[mm],me[mm+fm]=j[mm+fm],me[mm+um]=j[mm+um],me[mm+pm]=j[mm+pm],me[mm+dm]=j[mm+dm],de=vh(G,me,y),eh&&ie(0)),n?(be=n._initted,gp(1),n.render(n.duration(),!0,!0),q=he(w.a)-K+ue+_,ye=Math.abs(ue-q)>1,k&&ye&&de.splice(de.length-2,2),n.render(0,!0,!0),be||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),gp(0)):q=ue,Se&&(Se.value?Se.style[`overflow`+w.a.toUpperCase()]=Se.value:Se.style.removeProperty(`overflow-`+w.a));else if(u&&ie()&&!x)for(L=u.parentNode;L&&L!==tp;)L._pinOffset&&(z-=L._pinOffset,ce-=L._pinOffset),L=L.parentNode;xe&&xe.forEach(function(e){return e.revert(!1,!0)}),P.start=z,P.end=ce,se=R=eh?Ee:ie(),x||eh||Dp||(se<Ee&&ie(Ee),P.scroll.rec=0),P.revert(!1,!0),ne=jp(),Te&&(te=-1,Te.restart(!0)),cp=0,n&&T&&(n._initted||De)&&n.progress()!==De&&n.progress(De||0,!0).render(n.time(),!0,!0),(h||re!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||re||n.vars.immediateRender!==!1)&&n.totalProgress(x&&z<-.001&&!re?Xf.utils.normalize(z,ce,0):re,!0),P.progress=h||(se-z)/ue===re?0:re),d&&f&&(pe._pinOffset=Math.round(P.progress*q)),Ce&&Ce.invalidate(),isNaN(Y)||(Y-=Xf.getProperty(H,w.p),X-=Xf.getProperty(U,w.p),wh(H,w,Y),wh(B,w,Y-(o||0)),wh(U,w,X),wh(V,w,X-(o||0))),h&&!eh&&P.update(),c&&!eh&&!le&&(le=!0,c(P),le=!1)}}},P.getVelocity=function(){return(ie()-R)/(jp()-op)*1e3||0},P.endAnimation=function(){tm(P.callbackAnimation),n&&(Ce?Ce.progress(1):n.paused()?T||tm(n,P.direction<0,1):tm(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(z||P.refresh()||z)+n.labels[e]/n.duration()*ue||0},P.getTrailing=function(e){var t=Rm.indexOf(P),n=P.direction>0?Rm.slice(0,t).reverse():Rm.slice(t+1);return(Zp(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=z:e.start>=ce})},P.update=function(e,t,r){if(!x||r||e){var o=eh===!0?Ee:P.scroll(),c=e?0:(o-z)/ue,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(R=se,se=x?ie():o,v&&(Y=Se,Se=n&&!T?n.totalProgress():u)),m&&d&&!cp&&!Ap&&Np&&(!u&&z<o+(o-R)/(jp()-op)*m?u=1e-4:u===1&&ce>o+(o-R)/(jp()-op)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!cp&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(Qp(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Ce&&!cp&&!Ap?(Ce._dp._time-Ce._start!==Ce._time&&Ce.render(Ce._dp._time-Ce._start),Ce.resetTo?Ce.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Ce.vars.totalProgress=u,Ce.invalidate().restart())):n&&n.totalProgress(u,!!(cp&&(ne||e)))),d){if(e&&f&&(pe.style[f+w.os2]=_e),!k)ge(Vp(K+q*u));else if(O){if(N=!e&&u>p&&ce+1>o&&o+1>=Yp(E,w),y){if(!e&&(h||N)){var I=Sm(d,!0),ee=o-z;Sh(d,tp,I.top+(w===Bf?ee:0)+vm,I.left+(w===Bf?0:ee)+vm)}else Sh(d,pe)}gh(h||N?de:fe),ye&&u<1&&h||ge(K+(u===1&&!N?q:0))}}v&&!ae.tween&&!cp&&!Ap&&Te.restart(!0),a&&(M||_&&u&&(u<1||!kp))&&ip(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!cp?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!kp)&&(s&&M&&nm(P,s),A[b]&&nm(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&nm(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>($p(S)?S:2500)&&(tm(P.callbackAnimation),Ce?Ce.progress(1):tm(n,D===`reverse`?1:!u,1))):T&&i&&!cp&&i(P)}if(be){var te=x?o/x.duration()*(x._caScrollDist||0):o;J(te+ +!!H._isFlipped),be(te)}Oe&&Oe(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,km(E,`resize`,Wm),O||km(E,`scroll`,Hm),F&&km(e,`refreshInit`,F),t!==!1&&(P.progress=re=0,se=R=te=ie()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&ae?ae.tween:Ce},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:Ip(e,n&&!!P._startClamp),end:Ip(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(ve&&e){var t=ve.indexOf(w.d)+1;ve[t]=parseFloat(ve[t])+e+vm,ve[1]=parseFloat(ve[1])+e+vm,gh(ve)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||Ce&&Ce.pause(),Ee=0,L&&(L.uncache=1),F&&Am(e,`refreshInit`,F),Te&&(Te.pause(),ae.tween&&ae.tween.kill()&&(ae.tween=0)),!O)){for(var r=Rm.length;r--;)if(Rm[r].scroller===E&&Rm[r]!==P)return;Am(E,`resize`,Wm),O||Am(E,`scroll`,Hm)}},P.kill=function(e,r){P.disable(e,r),Ce&&!r&&Ce.kill(),o&&delete zm[o];var i=Rm.indexOf(P);i>=0&&Rm.splice(i,1),i===dp&&ch>0&&dp--,i=0,Rm.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||eh||Dp||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),B&&[B,V,H,U].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),lh===P&&(lh=0),d&&(L&&(L.uncache=1),i=0,Rm.forEach(function(e){return e.pin===d&&i++}),i||(L.spacer=0)),t.onKill&&t.onKill(P)},Rm.push(P),P.enable(!1,!1),ke&&ke(P),n&&n.add&&!ue){var Ne=P.update;P.update=function(){P.update=Ne,Ef.cache++,z||ce||P.refresh()},Xf.delayedCall(.01,P.update),ue=.01,z=ce=0}else P.refresh();d&&rh()}},e.register=function(t){return Zf||=(Xf=t||Up(),Hp()&&window.document&&e.enable(),Pp)},e.defaults=function(e){if(e)for(var t in e)Nm[t]=e[t];return Nm},e.disable=function(e,t){Pp=0,Rm.forEach(function(n){return n[t?`kill`:`disable`](e)}),Am(Qf,`wheel`,Hm),Am($f,`scroll`,Hm),clearInterval(sp),Am($f,`touchcancel`,Bp),Am(tp,`touchstart`,Bp),Om(Am,$f,`pointerdown,touchstart,mousedown`,Rp),Om(Am,$f,`pointerup,touchend,mouseup`,zp),rp.kill(),Xp(Am);for(var n=0;n<Ef.length;n+=3)jm(Am,Ef[n],Ef[n+1]),jm(Am,Ef[n],Ef[n+2])},e.enable=function(){if(Qf=window,$f=document,ep=$f.documentElement,tp=$f.body,Xf){if(ip=Xf.utils.toArray,ap=Xf.utils.clamp,Cp=Xf.core.context||Bp,gp=Xf.core.suppressOverwrites||Bp,wp=Qf.history.scrollRestoration||`auto`,sh=Qf.pageYOffset||0,Xf.core.globals(`ScrollTrigger`,e),tp){Pp=1,Tp=document.createElement(`div`),Tp.style.height=`100vh`,Tp.style.position=`absolute`,ih(),Lp(),Yf.register(Xf),e.isTouch=Yf.isTouch,Sp=Yf.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),yp=Yf.isTouch===1,km(Qf,`wheel`,Hm),np=[Qf,$f,ep,tp],Xf.matchMedia?(e.matchMedia=function(e){var t=Xf.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},Xf.addEventListener(`matchMediaInit`,function(){Zm(),Qm()}),Xf.addEventListener(`matchMediaRevert`,function(){return Xm()}),Xf.addEventListener(`matchMedia`,function(){oh(0,1),Jm(`matchMedia`)}),Xf.matchMedia().add(`(orientation: portrait)`,function(){return Um(),Um})):console.warn(`Requires GSAP 3.11.0 or later`),Um(),km($f,`scroll`,Hm);var t=tp.hasAttribute(`style`),n=tp.style,r=n.borderTopStyle,i=Xf.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Sm(tp),Bf.m=Math.round(a.top+Bf.sc())||0,zf.m=Math.round(a.left+zf.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(tp.setAttribute(`style`,``),tp.removeAttribute(`style`)),sp=setInterval(Vm,250),Xf.delayedCall(.5,function(){return Ap=0}),km($f,`touchcancel`,Bp),km(tp,`touchstart`,Bp),Om(km,$f,`pointerdown,touchstart,mousedown`,Rp),Om(km,$f,`pointerup,touchend,mouseup`,zp),up=Xf.utils.checkPrefix(`transform`),fh.push(up),Zf=jp(),rp=Xf.delayedCall(.2,oh).pause(),mp=[$f,`visibilitychange`,function(){var e=Qf.innerWidth,t=Qf.innerHeight;$f.hidden?(fp=e,pp=t):(fp!==e||pp!==t)&&Wm()},$f,`DOMContentLoaded`,oh,Qf,`load`,oh,Qf,`resize`,Wm],Xp(km),Rm.forEach(function(e){return e.enable(0,1)}),o=0;o<Ef.length;o+=3)jm(Am,Ef[o],Ef[o+1]),jm(Am,Ef[o],Ef[o+2])}else $f&&$f.addEventListener(`DOMContentLoaded`,function t(){e.enable(),$f.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(kp=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(sp)||(sp=n)&&setInterval(Vm,n),`ignoreMobileResize`in t&&(yp=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(Xp(Am)||Xp(km,t.autoRefreshEvents||`none`),_p=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=Vf(e),r=Ef.indexOf(n),i=Wp(n);~r&&Ef.splice(r,i?6:2),t&&(i?Df.unshift(Qf,t,tp,t,ep,t):Df.unshift(n,t))},e.clearMatchMedia=function(e){Rm.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(Zp(e)?Vf(e):e).getBoundingClientRect(),i=r[n?cm:lm]*t||0;return n?r.right-i>0&&r.left+i<Qf.innerWidth:r.bottom-i>0&&r.top+i<Qf.innerHeight},e.positionInViewport=function(e,t,n){Zp(e)&&(e=Vf(e));var r=e.getBoundingClientRect(),i=r[n?cm:lm],a=t==null?i/2:t in Pm?Pm[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/Qf.innerWidth:(r.top+a)/Qf.innerHeight},e.killAll=function(e){if(Rm.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=Gm.killAll||[];Gm={},t.forEach(function(e){return e()})}},e}();Eh.version=`3.15.1`,Eh.saveStyles=function(e){return e?ip(e).forEach(function(e){if(e&&e.style){var t=Ym.indexOf(e);t>=0&&Ym.splice(t,5),Ym.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),Xf.core.getCache(e),Cp())}}):Ym},Eh.revert=function(e,t){return Qm(!e,t)},Eh.create=function(e,t){return new Eh(e,t)},Eh.refresh=function(e){return e?Wm(!0):(Zf||Eh.register())&&oh(!0)},Eh.update=function(e){return++Ef.cache&&uh(e===!0?2:0)},Eh.clearScrollMemory=$m,Eh.maxScroll=function(e,t){return Yp(e,t?zf:Bf)},Eh.getScrollFunc=function(e,t){return Uf(Vf(e),t?zf:Bf)},Eh.getById=function(e){return zm[e]},Eh.getAll=function(){return Rm.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Eh.isScrolling=function(){return!!Np},Eh.snapDirectional=Em,Eh.addEventListener=function(e,t){var n=Gm[e]||(Gm[e]=[]);~n.indexOf(t)||n.push(t)},Eh.removeEventListener=function(e,t){var n=Gm[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Eh.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=Xf.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&Qp(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return Qp(a)&&(a=a(),km(Eh,`refresh`,function(){return a=t.batchMax()})),ip(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Eh.create(t))}),n};var Dh=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Oh=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(Yf.isTouch?` pinch-zoom`:``):`none`,t===ep&&e(tp,n)},kh={auto:1,scroll:1},Ah=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||Xf.core.getCache(i),o=jp(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==tp&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(kh[(s=ym(i)).overflowY]||kh[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!Wp(i)&&(kh[(s=ym(i)).overflowY]||kh[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},jh=function(e,t,n,r){return Yf.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=Ah,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&km($f,Yf.eventTypes[0],Ph,!1,!0)},onDisable:function(){return Am($f,Yf.eventTypes[0],Ph,!0)}})},Mh=/(input|label|select|textarea)/i,Nh,Ph=function(e){var t=Mh.test(e.target.tagName);(t||Nh)&&(e._gsapAllow=!0,Nh=t)},Fh=function(e){em(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=Vf(e.target)||ep,l=Xf.core.globals().ScrollSmoother,u=l&&l.get(),d=Sp&&(e.content&&Vf(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=Uf(c,Bf),p=Uf(c,zf),m=1,h=(Yf.isTouch&&Qf.visualViewport?Qf.visualViewport.scale*Qf.visualViewport.width:Qf.outerWidth)/Qf.innerWidth,g=0,_=Qp(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=jh(c,e.type,!0,i),x=function(){return y=!1},S=Bp,C=Bp,w=function(){s=Yp(c,Bf),C=ap(+!!Sp,s),n&&(S=ap(0,Yp(c,zf))),v=th},T=function(){d._gsap.y=Vp(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=Vp(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=Vp((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=Ef.cache,uh()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&Xf.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return Sp&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=Vp((Qf.visualViewport&&Qf.visualViewport.scale||1)/h),D.pause(),e!==m&&Oh(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=th},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{Ef.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=Dh(p,i,o,Yp(c,zf)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=Dh(f,i,o,Yp(c,Bf)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(Sp&&D.vars.scrollY>=s||i>=s-1)&&Xf.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),jp()-g>1e3&&(v=0,g=jp())},e.onChange=function(e,t,r,i,a){if(th!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&uh()},e.onEnable=function(){Oh(c,!n&&`x`),Eh.addEventListener(`refresh`,j),km(Qf,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){Oh(c,!0),Am(Qf,`resize`,j),Eh.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new Yf(e),o.iOS=Sp,Sp&&!f()&&f(1),Sp&&Xf.ticker.add(Bp),A=o._dc,D=Xf.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:Ch(f,f(),function(){return D.pause()})},onUpdate:uh,onComplete:A.vars.onComplete}),o};Eh.sort=function(e){if(Qp(e))return Rm.sort(e);var t=Qf.pageYOffset||0;return Eh.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Qf.innerHeight}),Rm.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Eh.observe=function(e){return new Yf(e)},Eh.normalizeScroll=function(e){if(e===void 0)return vp;if(e===!0&&vp)return vp.enable();if(e===!1)vp&&vp.kill(),vp=e;else{var t=e instanceof Yf?e:Fh(e);return vp&&vp.target===t.target&&vp.kill(),Wp(t.target)&&(vp=t),t}},Eh.core={_getVelocityProp:Wf,_inputObserver:jh,_scrollers:Ef,_proxies:Df,bridge:{ss:function(){Np||Jm(`scrollStart`),Np=jp()},ref:function(){return cp}}},Up()&&Xf.registerPlugin(Eh);var Ih=new URL(`10_15-DmNIDlXM.webp`,import.meta.url).href,Lh=new URL(`10_16-BRmlcoCd.webp`,import.meta.url).href,Rh=new URL(`10_17-frui6aVe.webp`,import.meta.url).href,zh=new URL(`10_18-DgPJJ4Bo.webp`,import.meta.url).href,Bh=new URL(`10_19-Dh6yUkv8.webp`,import.meta.url).href,Vh=new URL(`10_20-CE96arxh.webp`,import.meta.url).href,Hh=new URL(`10_21-D4ul5_ah.webp`,import.meta.url).href,Uh=new URL(`10_22-BAszsrbj.webp`,import.meta.url).href,Wh=new URL(`10_23-COyFxGLh.webp`,import.meta.url).href,Gh=new URL(`10_24-DGSgcIdt.webp`,import.meta.url).href,Kh=new URL(`10_25-BrmuBRIw.webp`,import.meta.url).href,qh=new URL(`10_26-Kt55jaI9.webp`,import.meta.url).href,Jh=new URL(`10_27-CZJhiSAr.webp`,import.meta.url).href,Yh=new URL(`10_28-C0BAW3aq.webp`,import.meta.url).href,Xh=new URL(`10_29-Blv7DVY0.webp`,import.meta.url).href,Zh=new URL(`10_30-CDZvOGib.webp`,import.meta.url).href,Qh=new URL(`10_31-DtPEieqk.webp`,import.meta.url).href,$h=new URL(`11_16-j748SwuF.webp`,import.meta.url).href,eg=new URL(`11_17-CF0YAbQA.webp`,import.meta.url).href,tg=new URL(`11_18-D4CmWoJV.webp`,import.meta.url).href,ng=new URL(`11_19-ZFWhXUK2.webp`,import.meta.url).href,rg=new URL(`11_20-ZAwpU-Kb.webp`,import.meta.url).href,ig=new URL(`11_21-CZWP-9OP.webp`,import.meta.url).href,ag=new URL(`11_22-BKz7FSMf.webp`,import.meta.url).href,og=new URL(`11_23-DO_q1aql.webp`,import.meta.url).href,sg=new URL(`11_24-Cihys3kP.webp`,import.meta.url).href,cg=new URL(`11_25-ti5fBU4_.webp`,import.meta.url).href,lg=new URL(`11_26-CkznyC_S.webp`,import.meta.url).href,ug=new URL(`11_27-sqbuguKL.webp`,import.meta.url).href,dg=new URL(`11_28-BLi4X3MY.webp`,import.meta.url).href,fg=new URL(`11_29-Bw6Hq7AG.webp`,import.meta.url).href,pg=new URL(`11_30-CS0XGDI1.webp`,import.meta.url).href,mg=new URL(`11_31-pObGqle1.webp`,import.meta.url).href,hg=new URL(`12_10-CzWglmYC.webp`,import.meta.url).href,gg=new URL(`12_16-B6bv1aqB.webp`,import.meta.url).href,_g=new URL(`12_17-L-nZO2hP.webp`,import.meta.url).href,vg=new URL(`12_18-Bsms44uK.webp`,import.meta.url).href,yg=new URL(`12_19-Dm7JOGoE.webp`,import.meta.url).href,bg=new URL(`12_20-BFflu_Hu.webp`,import.meta.url).href,xg=new URL(`12_21-DAezH8He.webp`,import.meta.url).href,Sg=new URL(`12_22-DZcLHJWn.webp`,import.meta.url).href,Cg=new URL(`12_23-C75PIJz6.webp`,import.meta.url).href,wg=new URL(`12_24-BmBTPFq2.webp`,import.meta.url).href,Tg=new URL(`12_25-CM12VJ9r.webp`,import.meta.url).href,Eg=new URL(`12_26-kKbEV7YF.webp`,import.meta.url).href,Dg=new URL(`12_27-BkdSWh44.webp`,import.meta.url).href,Og=new URL(`12_28-CDXOPPfA.webp`,import.meta.url).href,kg=new URL(`12_29-5dMzAvUz.webp`,import.meta.url).href,Ag=new URL(`12_3-D98rRM0Z.webp`,import.meta.url).href,jg=new URL(`12_30-C3-5zgyn.webp`,import.meta.url).href,Mg=new URL(`12_4-B2P2Pcd7.webp`,import.meta.url).href,Ng=new URL(`12_9-vb_8fSLt.webp`,import.meta.url).href,Pg=new URL(`13_14-B5sSvuGg.webp`,import.meta.url).href,Fg=new URL(`13_15-Bom_UX1F.webp`,import.meta.url).href,Ig=new URL(`13_16-DDHhZdQv.webp`,import.meta.url).href,Lg=new URL(`13_17-CYdFEGu-.webp`,import.meta.url).href,Rg=new URL(`13_18-DzA_AqLZ.webp`,import.meta.url).href,zg=new URL(`13_19-BV0wuVnc.webp`,import.meta.url).href,Bg=new URL(`13_2-DLnqodnv.webp`,import.meta.url).href,Vg=new URL(`13_20-DqiiY1jc.webp`,import.meta.url).href,Hg=new URL(`13_21-Q5bo0PkU.webp`,import.meta.url).href,Ug=new URL(`13_22-BdYVeffj.webp`,import.meta.url).href,Wg=new URL(`13_23-DeazGqWE.webp`,import.meta.url).href,Gg=new URL(`13_24-DGn8Qu7Q.webp`,import.meta.url).href,Kg=new URL(`13_25-aSYwNtmQ.webp`,import.meta.url).href,qg=new URL(`13_26-CXn1Owoa.webp`,import.meta.url).href,Jg=new URL(`13_27-G3IxKzXf.webp`,import.meta.url).href,Yg=new URL(`13_28-52jbcSu_.webp`,import.meta.url).href,Xg=new URL(`13_29-CFYnpnhX.webp`,import.meta.url).href,Zg=new URL(`13_3-CODYs5aT.webp`,import.meta.url).href,Qg=new URL(`13_31-BJbPpgfa.webp`,import.meta.url).href,$g=new URL(`13_4-Bduvm3Pr.webp`,import.meta.url).href,e_=new URL(`13_5-CW4EdwX7.webp`,import.meta.url).href,t_=new URL(`13_6-CkXAjLjT.webp`,import.meta.url).href,n_=new URL(`13_7-_sLvIJ66.webp`,import.meta.url).href,r_=new URL(`13_8-DqPeCAw9.webp`,import.meta.url).href,i_=new URL(`13_9-CWbKDjWU.webp`,import.meta.url).href,a_=new URL(`14_14-DG4LNwk4.webp`,import.meta.url).href,o_=new URL(`14_15-Boz6EyL_.webp`,import.meta.url).href,s_=new URL(`14_16-BRDTTSWU.webp`,import.meta.url).href,c_=new URL(`14_17-DJ1Umkvq.webp`,import.meta.url).href,l_=new URL(`14_18-7Kxb6FAo.webp`,import.meta.url).href,u_=new URL(`14_19-CfflkZRG.webp`,import.meta.url).href,d_=new URL(`14_2-IqwkL8rC.webp`,import.meta.url).href,f_=new URL(`14_20-FR4dDoRP.webp`,import.meta.url).href,p_=new URL(`14_21-BbAS0juI.webp`,import.meta.url).href,m_=new URL(`14_22-DX-BNwJA.webp`,import.meta.url).href,h_=new URL(`14_23-CWmcHli7.webp`,import.meta.url).href,g_=new URL(`14_24-DNRdfVVk.webp`,import.meta.url).href,__=new URL(`14_25-DQdW6kwk.webp`,import.meta.url).href,v_=new URL(`14_26-BoX6SpZ5.webp`,import.meta.url).href,y_=new URL(`14_27-d8iVC08c.webp`,import.meta.url).href,b_=new URL(`14_28-CELCWtwY.webp`,import.meta.url).href,x_=new URL(`14_29-tqb766FC.webp`,import.meta.url).href,S_=new URL(`14_3-ECZHedrS.webp`,import.meta.url).href,C_=new URL(`14_30-DPoM_7ZD.webp`,import.meta.url).href,w_=new URL(`14_31-CUwga4lH.webp`,import.meta.url).href,T_=new URL(`14_4-LprWE4wt.webp`,import.meta.url).href,E_=new URL(`14_5-Coz96ljn.webp`,import.meta.url).href,D_=new URL(`14_6-twsFUCIg.webp`,import.meta.url).href,O_=new URL(`14_7-B7y3rZZb.webp`,import.meta.url).href,k_=new URL(`14_8-Dz62wdRC.webp`,import.meta.url).href,A_=new URL(`14_9-BR79Nh6E.webp`,import.meta.url).href,j_=new URL(`15_1-PIu9N86T.webp`,import.meta.url).href,M_=new URL(`15_10-CPVUGTy1.webp`,import.meta.url).href,N_=new URL(`15_11-CDOmPiH0.webp`,import.meta.url).href,P_=new URL(`15_12-DOYlKBAC.webp`,import.meta.url).href,F_=new URL(`15_13-Dyx4FuaI.webp`,import.meta.url).href,I_=new URL(`15_14-BMW1Ca5I.webp`,import.meta.url).href,L_=new URL(`15_15-B_Vivuok.webp`,import.meta.url).href,R_=new URL(`15_16-pFCMGvJ4.webp`,import.meta.url).href,z_=new URL(`15_17-CeSNroqs.webp`,import.meta.url).href,B_=new URL(`15_18-CYNwZcu9.webp`,import.meta.url).href,V_=new URL(`15_19-nyqZvd-N.webp`,import.meta.url).href,H_=new URL(`15_2-Dxorhj2L.webp`,import.meta.url).href,U_=new URL(`15_20-DpSMvCWj.webp`,import.meta.url).href,W_=new URL(`15_21-BhVk2IoL.webp`,import.meta.url).href,G_=new URL(`15_22-q7wzcaWh.webp`,import.meta.url).href,K_=new URL(`15_23-ccycySu1.webp`,import.meta.url).href,q_=new URL(`15_24-Rumnpxb8.webp`,import.meta.url).href,J_=new URL(`15_25-CILQUO_u.webp`,import.meta.url).href,Y_=new URL(`15_26-CzF1lTYB.webp`,import.meta.url).href,X_=new URL(`15_27-CzIK2bVF.webp`,import.meta.url).href,Z_=new URL(`15_28-DM4bKutg.webp`,import.meta.url).href,Q_=new URL(`15_29-BTCOjjME.webp`,import.meta.url).href,$_=new URL(`15_3-C7ykfiXa.webp`,import.meta.url).href,e1=new URL(`15_30-DPkd5BWl.webp`,import.meta.url).href,t1=new URL(`15_4-DpunIEzp.webp`,import.meta.url).href,n1=new URL(`15_5-B6XkLEor.webp`,import.meta.url).href,r1=new URL(`15_6-DtT639Qg.webp`,import.meta.url).href,i1=new URL(`15_7-DrA7eB8x.webp`,import.meta.url).href,a1=new URL(`15_9-ChCCjSRr.webp`,import.meta.url).href,o1=new URL(`16_10-DgIylhzc.webp`,import.meta.url).href,s1=new URL(`16_11-Ca9O6w4S.webp`,import.meta.url).href,c1=new URL(`16_12-CJkkpe1K.webp`,import.meta.url).href,l1=new URL(`16_13-Ci_nCvrL.webp`,import.meta.url).href,u1=new URL(`16_14-Bses_agU.webp`,import.meta.url).href,d1=new URL(`16_15-D9Px8FVV.webp`,import.meta.url).href,f1=new URL(`16_16-CIHytveP.webp`,import.meta.url).href,p1=new URL(`16_17-C8f1KzxT.webp`,import.meta.url).href,m1=new URL(`16_18-qFG-ayO9.webp`,import.meta.url).href,h1=new URL(`16_19-BaOtv-Hp.webp`,import.meta.url).href,g1=new URL(`16_20-Cv_QcbYp.webp`,import.meta.url).href,_1=new URL(`16_21-BJqDtLtk.webp`,import.meta.url).href,v1=new URL(`16_22-BradTtg1.webp`,import.meta.url).href,y1=new URL(`16_23-B5_Wm3um.webp`,import.meta.url).href,b1=new URL(`16_24-DOwIw1Um.webp`,import.meta.url).href,x1=new URL(`16_25-ByYUcpy_.webp`,import.meta.url).href,S1=new URL(`16_26-CjSjlaiV.webp`,import.meta.url).href,C1=new URL(`16_27-Cr3E2EfM.webp`,import.meta.url).href,w1=new URL(`16_28-D2qShimX.webp`,import.meta.url).href,T1=new URL(`16_29-DkFxaPxi.webp`,import.meta.url).href,E1=new URL(`16_3-C2uxcvet.webp`,import.meta.url).href,D1=new URL(`16_30-CLwWAPNM.webp`,import.meta.url).href,O1=new URL(`16_31-Ca2TX7R2.webp`,import.meta.url).href,k1=new URL(`16_4-D5nUFTrw.webp`,import.meta.url).href,A1=new URL(`16_5-DyqV6L5M.webp`,import.meta.url).href,j1=new URL(`16_6-uyzi6x0D.webp`,import.meta.url).href,M1=new URL(`17_10-Dex1CfHe.webp`,import.meta.url).href,N1=new URL(`17_11-_S8UxC5n.webp`,import.meta.url).href,P1=new URL(`17_12-C5-3X0sf.webp`,import.meta.url).href,F1=new URL(`17_13-D_pQ1TGW.webp`,import.meta.url).href,I1=new URL(`17_14-BeCAEyUq.webp`,import.meta.url).href,L1=new URL(`17_15-CtJPFye0.webp`,import.meta.url).href,R1=new URL(`17_16-Diky7o79.webp`,import.meta.url).href,z1=new URL(`17_17-CsY2zpju.webp`,import.meta.url).href,B1=new URL(`17_18-BKJObyE6.webp`,import.meta.url).href,V1=new URL(`17_19-CTLUnEjp.webp`,import.meta.url).href,H1=new URL(`17_20-pynoiZQy.webp`,import.meta.url).href,U1=new URL(`17_21-B2yr1Gms.webp`,import.meta.url).href,W1=new URL(`17_22-yDQ2WQE4.webp`,import.meta.url).href,G1=new URL(`17_23-mIUDQPs3.webp`,import.meta.url).href,K1=new URL(`17_24-RGRIM0OY.webp`,import.meta.url).href,q1=new URL(`17_25-BdOUYf8T.webp`,import.meta.url).href,J1=new URL(`17_26-B4cJAbVy.webp`,import.meta.url).href,Y1=new URL(`17_27-CDyYhpI3.webp`,import.meta.url).href,X1=new URL(`17_28-COnsstp2.webp`,import.meta.url).href,Z1=new URL(`17_29-Xq-NWkB9.webp`,import.meta.url).href,Q1=new URL(`17_30-CTLuYCoQ.webp`,import.meta.url).href,$1=new URL(`17_31-CFVp57Ze.webp`,import.meta.url).href,e0=new URL(`17_4-BW6DAYQp.webp`,import.meta.url).href,t0=new URL(`17_5-Pbiawt1t.webp`,import.meta.url).href,n0=new URL(`17_6-CDDRTwdE.webp`,import.meta.url).href,r0=new URL(`17_7-gXiWuLy3.webp`,import.meta.url).href,i0=new URL(`17_8-DSGGaBvD.webp`,import.meta.url).href,a0=new URL(`17_9-BjN33_Xd.webp`,import.meta.url).href,o0=new URL(`18_10-DgSp0YK_.webp`,import.meta.url).href,s0=new URL(`18_12-CKShon-H.webp`,import.meta.url).href,c0=new URL(`18_13-DeaYZ6uK.webp`,import.meta.url).href,l0=new URL(`18_14-BVxJBcKL.webp`,import.meta.url).href,u0=new URL(`18_15-NAdPSiMl.webp`,import.meta.url).href,d0=new URL(`18_16-cWCa6Xx8.webp`,import.meta.url).href,f0=new URL(`18_17-CSLWB-I7.webp`,import.meta.url).href,p0=new URL(`18_18-Bap4nSQc.webp`,import.meta.url).href,m0=new URL(`18_19-evrAQ44-.webp`,import.meta.url).href,h0=new URL(`18_20-BEjlbdfV.webp`,import.meta.url).href,g0=new URL(`18_21-BYQhx4tx.webp`,import.meta.url).href,_0=new URL(`18_22-BYMYt_LA.webp`,import.meta.url).href,v0=new URL(`18_23-CYkvO4V7.webp`,import.meta.url).href,y0=new URL(`18_24-DN3WM6Os.webp`,import.meta.url).href,b0=new URL(`18_25-8WHgoRCC.webp`,import.meta.url).href,x0=new URL(`18_26-B0KJ0YrT.webp`,import.meta.url).href,S0=new URL(`18_27-B6v9tkCT.webp`,import.meta.url).href,C0=new URL(`18_28-BzxDK_Jh.webp`,import.meta.url).href,w0=new URL(`18_29-BDgQv9f_.webp`,import.meta.url).href,T0=new URL(`18_30-Beor00Nd.webp`,import.meta.url).href,E0=new URL(`18_5-BgP5zjRo.webp`,import.meta.url).href,D0=new URL(`18_6-CziKVP7V.webp`,import.meta.url).href,O0=new URL(`18_7-CdKEwWcO.webp`,import.meta.url).href,k0=new URL(`18_8-D0e1a65A.webp`,import.meta.url).href,A0=new URL(`18_9-QlIgLypq.webp`,import.meta.url).href,j0=new URL(`19_10-BGnexu0e.webp`,import.meta.url).href,M0=new URL(`19_11-CX4fjwl8.webp`,import.meta.url).href,N0=new URL(`19_12-tQlLtsY6.webp`,import.meta.url).href,P0=new URL(`19_13-COxdBOyF.webp`,import.meta.url).href,F0=new URL(`19_14-BdKnyOZB.webp`,import.meta.url).href,I0=new URL(`19_15-DZJvWaDg.webp`,import.meta.url).href,L0=new URL(`19_16-D3GfIK6b.webp`,import.meta.url).href,R0=new URL(`19_17-DqzAt0Lb.webp`,import.meta.url).href,z0=new URL(`19_18-C4fBu0KV.webp`,import.meta.url).href,B0=new URL(`19_19-BWxDPPTm.webp`,import.meta.url).href,V0=new URL(`19_20-C2DCf-SY.webp`,import.meta.url).href,H0=new URL(`19_21-8FcOpYQi.webp`,import.meta.url).href,U0=new URL(`19_22-COjexVgC.webp`,import.meta.url).href,W0=new URL(`19_23-DpKaUkfM.webp`,import.meta.url).href,G0=new URL(`19_24-BQoakyl5.webp`,import.meta.url).href,K0=new URL(`19_25-BZaMn0MW.webp`,import.meta.url).href,q0=new URL(`19_26-j3HtzqXM.webp`,import.meta.url).href,J0=new URL(`19_27-DsGjmAz0.webp`,import.meta.url).href,Y0=new URL(`19_28-CaNsLnDz.webp`,import.meta.url).href,X0=new URL(`19_29-CFOMujyw.webp`,import.meta.url).href,Z0=new URL(`19_30-4FHgSCwY.webp`,import.meta.url).href,Q0=new URL(`19_7-Dh5XnSHM.webp`,import.meta.url).href,$0=new URL(`19_8-DaJwGeZk.webp`,import.meta.url).href,ev=new URL(`19_9-BDwESJcY.webp`,import.meta.url).href,tv=new URL(`1_27-7mosWAyq.webp`,import.meta.url).href,nv=new URL(`1_28-YI7rkBxB.webp`,import.meta.url).href,rv=new URL(`1_37-8xI3rg9Z.webp`,import.meta.url).href,iv=new URL(`1_38-BqYp39fO.webp`,import.meta.url).href,av=new URL(`1_39-BElCer1x.webp`,import.meta.url).href,ov=new URL(`20_10-B8pEw6E3.webp`,import.meta.url).href,sv=new URL(`20_11-BkSH0frj.webp`,import.meta.url).href,cv=new URL(`20_12-KPp1d3UP.webp`,import.meta.url).href,lv=new URL(`20_13-DGEgwg6h.webp`,import.meta.url).href,uv=new URL(`20_14-C0OHALVc.webp`,import.meta.url).href,dv=new URL(`20_15-CwVvLOT7.webp`,import.meta.url).href,fv=new URL(`20_16-XGb-Ir0R.webp`,import.meta.url).href,pv=new URL(`20_17-DJnkPv3N.webp`,import.meta.url).href,mv=new URL(`20_18-CtPk1din.webp`,import.meta.url).href,hv=new URL(`20_19-RztRkV50.webp`,import.meta.url).href,gv=new URL(`20_20-gzQyUOqT.webp`,import.meta.url).href,_v=new URL(`20_21-CYgHGh1f.webp`,import.meta.url).href,vv=new URL(`20_22-Cyxg_JJR.webp`,import.meta.url).href,yv=new URL(`20_23-DhadZpJa.webp`,import.meta.url).href,bv=new URL(`20_24-BRTm4K_0.webp`,import.meta.url).href,xv=new URL(`20_25-D7I1W3ZT.webp`,import.meta.url).href,Sv=new URL(`20_26-CTAYX6mI.webp`,import.meta.url).href,Cv=new URL(`20_27-CVSlJhDc.webp`,import.meta.url).href,wv=new URL(`20_28-Cg1p9fAX.webp`,import.meta.url).href,Tv=new URL(`20_29-CDOzDf6O.webp`,import.meta.url).href,Ev=new URL(`20_7-Bkf3qP-R.webp`,import.meta.url).href,Dv=new URL(`20_8-BTETfspz.webp`,import.meta.url).href,Ov=new URL(`20_9-JM8jq6AM.webp`,import.meta.url).href,kv=new URL(`21_13-D9vmBpcE.webp`,import.meta.url).href,Av=new URL(`21_14-ByQCrKBU.webp`,import.meta.url).href,jv=new URL(`21_15-B7nM_uxz.webp`,import.meta.url).href,Mv=new URL(`21_16-Cs7SCSXP.webp`,import.meta.url).href,Nv=new URL(`21_17-DYEQIn9O.webp`,import.meta.url).href,Pv=new URL(`21_18-CVDZB6I3.webp`,import.meta.url).href,Fv=new URL(`21_19-CFMqahE9.webp`,import.meta.url).href,Iv=new URL(`21_20-DteaAkk2.webp`,import.meta.url).href,Lv=new URL(`21_21-CCUK_uGb.webp`,import.meta.url).href,Rv=new URL(`21_22-Y-FlCSH0.webp`,import.meta.url).href,zv=new URL(`21_23-DUfLRVeD.webp`,import.meta.url).href,Bv=new URL(`21_24-C9sEry_Y.webp`,import.meta.url).href,Vv=new URL(`21_25-Ct693xe-.webp`,import.meta.url).href,Hv=new URL(`21_26-BqZa5Sn9.webp`,import.meta.url).href,Uv=new URL(`21_27-DFIKgI1t.webp`,import.meta.url).href,Wv=new URL(`21_28-BRsfKDdt.webp`,import.meta.url).href,Gv=new URL(`21_29-DehxhB7C.webp`,import.meta.url).href,Kv=new URL(`21_9-Cvu7EY-p.webp`,import.meta.url).href,qv=new URL(`22_13-DhvlSop-.webp`,import.meta.url).href,Jv=new URL(`22_14-CxNwA-iM.webp`,import.meta.url).href,Yv=new URL(`22_15-DAJwkIeX.webp`,import.meta.url).href,Xv=new URL(`22_16-C3lCYNeY.webp`,import.meta.url).href,Zv=new URL(`22_17-BNlI2dtm.webp`,import.meta.url).href,Qv=new URL(`22_18-DBJO_rR2.webp`,import.meta.url).href,$v=new URL(`22_19-CKHdyHNi.webp`,import.meta.url).href,ey=new URL(`22_20-5RtPl8F3.webp`,import.meta.url).href,ty=new URL(`22_21-BoGSDe4x.webp`,import.meta.url).href,ny=new URL(`22_22-DdpCO9fO.webp`,import.meta.url).href,ry=new URL(`22_23--0vaepY6.webp`,import.meta.url).href,iy=new URL(`22_24-Becd3vEV.webp`,import.meta.url).href,ay=new URL(`22_25-Plj7d0EK.webp`,import.meta.url).href,oy=new URL(`22_26-B_ZAX0OV.webp`,import.meta.url).href,sy=new URL(`22_27--JdWG_Cs.webp`,import.meta.url).href,cy=new URL(`22_28-oBg8xXEC.webp`,import.meta.url).href,ly=new URL(`22_29-B4oTiNJd.webp`,import.meta.url).href,uy=new URL(`23_14-Di3hSlU_.webp`,import.meta.url).href,dy=new URL(`23_15-CROMGdAt.webp`,import.meta.url).href,fy=new URL(`23_16-CCi9iXg9.webp`,import.meta.url).href,py=new URL(`23_17-Ch8_ldmj.webp`,import.meta.url).href,my=new URL(`23_18-BBNqOoeB.webp`,import.meta.url).href,hy=new URL(`23_19-D78U2r36.webp`,import.meta.url).href,gy=new URL(`23_20-BiLYKWTn.webp`,import.meta.url).href,_y=new URL(`23_21-1FskgwUY.webp`,import.meta.url).href,vy=new URL(`23_22-DuNXZDzP.webp`,import.meta.url).href,yy=new URL(`23_23-Brut14mu.webp`,import.meta.url).href,by=new URL(`23_24-CkgPbEs0.webp`,import.meta.url).href,xy=new URL(`23_25-Cmv01GGz.webp`,import.meta.url).href,Sy=new URL(`23_26-BnvMQgo1.webp`,import.meta.url).href,Cy=new URL(`23_27-Csqn80lZ.webp`,import.meta.url).href,wy=new URL(`23_28-BMNP3S2O.webp`,import.meta.url).href,Ty=new URL(`24_16-DcSDun8Z.webp`,import.meta.url).href,Ey=new URL(`24_17-DR3PD4ZF.webp`,import.meta.url).href,Dy=new URL(`24_18-X1Plwz7L.webp`,import.meta.url).href,Oy=new URL(`24_19-DVCZgodN.webp`,import.meta.url).href,ky=new URL(`24_20-B_Y16YZX.webp`,import.meta.url).href,Ay=new URL(`24_21-1NAn99Ga.webp`,import.meta.url).href,jy=new URL(`24_24-ChYGUAQP.webp`,import.meta.url).href,My=new URL(`24_25-8xXuQsz0.webp`,import.meta.url).href,Ny=new URL(`24_26-D8Ib5sBr.webp`,import.meta.url).href,Py=new URL(`24_27-ChVZtJEm.webp`,import.meta.url).href,Fy=new URL(`24_28-BlJ-Gnhn.webp`,import.meta.url).href,Iy=new URL(`24_29-4LJ9dH_S.webp`,import.meta.url).href,Ly=new URL(`24_33-DSWJTc8v.webp`,import.meta.url).href,Ry=new URL(`25_18-awydRk5T.webp`,import.meta.url).href,zy=new URL(`25_19-D6LzdfwM.webp`,import.meta.url).href,By=new URL(`25_20-niNSsBSq.webp`,import.meta.url).href,Vy=new URL(`25_21-flk_LeeW.webp`,import.meta.url).href,Hy=new URL(`25_23-syKqSfdd.webp`,import.meta.url).href,Uy=new URL(`25_24-CL9zX_KO.webp`,import.meta.url).href,Wy=new URL(`25_25-B4rzV1zk.webp`,import.meta.url).href,Gy=new URL(`25_26-Dr0yTMcT.webp`,import.meta.url).href,Ky=new URL(`25_27-BH9YrznE.webp`,import.meta.url).href,qy=new URL(`25_29-DQrLvN0p.webp`,import.meta.url).href,Jy=new URL(`26_21-DFhYzhCt.webp`,import.meta.url).href,Yy=new URL(`26_23-BPbx2Sxa.webp`,import.meta.url).href,Xy=new URL(`26_24-CsF7uTAi.webp`,import.meta.url).href,Zy=new URL(`26_25-Cg3eOC1O.webp`,import.meta.url).href,Qy=new URL(`26_26-DayXuHYn.webp`,import.meta.url).href,$y=new URL(`26_31-B2qfW1Fj.webp`,import.meta.url).href,e2=new URL(`26_32-BPZz2Q1e.webp`,import.meta.url).href,t2=new URL(`27_24-BeJwv09a.webp`,import.meta.url).href,n2=new URL(`27_25-Y-vYBs2B.webp`,import.meta.url).href,r2=new URL(`2_24-BSclCpYx.webp`,import.meta.url).href,i2=new URL(`2_25-BP-Z50r3.webp`,import.meta.url).href,a2=new URL(`2_26-COfrHFs_.webp`,import.meta.url).href,o2=new URL(`2_27-BJwoGquU.webp`,import.meta.url).href,s2=new URL(`2_28-mZuxpLJ5.webp`,import.meta.url).href,c2=new URL(`2_29-BianiryY.webp`,import.meta.url).href,l2=new URL(`2_36-CABJcr4h.webp`,import.meta.url).href,u2=new URL(`2_37-DyvJ0EEV.webp`,import.meta.url).href,d2=new URL(`2_38-DLIoSTiw.webp`,import.meta.url).href,f2=new URL(`2_39-Dpi2feCv.webp`,import.meta.url).href,p2=new URL(`3_21-DfYmbFAi.webp`,import.meta.url).href,m2=new URL(`3_22-Cr-pHR_T.webp`,import.meta.url).href,h2=new URL(`3_23-IsPn-qOI.webp`,import.meta.url).href,g2=new URL(`3_24-BahykMK9.webp`,import.meta.url).href,_2=new URL(`3_25-DoWB7bnt.webp`,import.meta.url).href,v2=new URL(`3_26-C4gYMOjZ.webp`,import.meta.url).href,y2=new URL(`3_27-DvrdnINS.webp`,import.meta.url).href,b2=new URL(`3_28-BU5kYhlt.webp`,import.meta.url).href,x2=new URL(`3_29-X_sazk6e.webp`,import.meta.url).href,S2=new URL(`3_35-BoEiJe9y.webp`,import.meta.url).href,C2=new URL(`3_36-CzTcOwcb.webp`,import.meta.url).href,w2=new URL(`3_37-su6BlUkR.webp`,import.meta.url).href,T2=new URL(`3_38-BY46DBU2.webp`,import.meta.url).href,E2=new URL(`3_39-CBPfkDAl.webp`,import.meta.url).href,D2=new URL(`4_22-_iX0-5xB.webp`,import.meta.url).href,O2=new URL(`4_23-DP4WaRbo.webp`,import.meta.url).href,k2=new URL(`4_24-Ds7ympgA.webp`,import.meta.url).href,A2=new URL(`4_25-7r0xJ0Wg.webp`,import.meta.url).href,j2=new URL(`4_26-CHueQ_IT.webp`,import.meta.url).href,M2=new URL(`4_27-BMeQMREl.webp`,import.meta.url).href,N2=new URL(`4_28-IAjLKgZS.webp`,import.meta.url).href,P2=new URL(`4_29-DagE227E.webp`,import.meta.url).href,F2=new URL(`4_35-CVizCUHG.webp`,import.meta.url).href,I2=new URL(`4_36-BzRkZS82.webp`,import.meta.url).href,L2=new URL(`5_22-B5D5HToB.webp`,import.meta.url).href,R2=new URL(`5_23-BvwFKLhl.webp`,import.meta.url).href,z2=new URL(`5_24-Df71wIdu.webp`,import.meta.url).href,B2=new URL(`5_25-BYM9WNvW.webp`,import.meta.url).href,V2=new URL(`5_26-wI5s2Mm8.webp`,import.meta.url).href,H2=new URL(`5_27-BgaVgHCp.webp`,import.meta.url).href,U2=new URL(`5_28-Yznhjwkt.webp`,import.meta.url).href,W2=new URL(`5_29-D5WShLmH.webp`,import.meta.url).href,G2=new URL(`5_30-CasYxCgp.webp`,import.meta.url).href,K2=new URL(`5_31-Ct3FduCI.webp`,import.meta.url).href,q2=new URL(`6_18-BR7_-2-H.webp`,import.meta.url).href,J2=new URL(`6_19-tOChJQ2A.webp`,import.meta.url).href,Y2=new URL(`6_21-D9PzndUs.webp`,import.meta.url).href,X2=new URL(`6_22-B0Zkth8R.webp`,import.meta.url).href,Z2=new URL(`6_23-CWEX2Aaw.webp`,import.meta.url).href,Q2=new URL(`6_24-CPZf0uC-.webp`,import.meta.url).href,$2=new URL(`6_25-CHv0zu7M.webp`,import.meta.url).href,e4=new URL(`6_26-rQn6ggbs.webp`,import.meta.url).href,t4=new URL(`6_27-sA0gHF-e.webp`,import.meta.url).href,n4=new URL(`6_28-CcECASBZ.webp`,import.meta.url).href,r4=new URL(`6_29-BTsOW3wj.webp`,import.meta.url).href,i4=new URL(`6_30-BzfUw0v-.webp`,import.meta.url).href,a4=new URL(`7_17-C54Ex_Zj.webp`,import.meta.url).href,o4=new URL(`7_18-ZmP6MBmf.webp`,import.meta.url).href,s4=new URL(`7_19-Dl4B0LBt.webp`,import.meta.url).href,c4=new URL(`7_20-DNEUnjVx.webp`,import.meta.url).href,l4=new URL(`7_21-CS6_lJhy.webp`,import.meta.url).href,u4=new URL(`7_22-eRwVPqTe.webp`,import.meta.url).href,d4=new URL(`7_23-BFdz21V7.webp`,import.meta.url).href,f4=new URL(`7_24-Cu4OMeMU.webp`,import.meta.url).href,p4=new URL(`7_25-BTc65pxa.webp`,import.meta.url).href,m4=new URL(`7_26-BWiWvu_C.webp`,import.meta.url).href,h4=new URL(`7_27-CPDY-E2G.webp`,import.meta.url).href,g4=new URL(`7_28-DKr4vbAd.webp`,import.meta.url).href,_4=new URL(`8_17-DJ652RO0.webp`,import.meta.url).href,v4=new URL(`8_18-CaPKO5kx.webp`,import.meta.url).href,y4=new URL(`8_19-BXeSQypT.webp`,import.meta.url).href,b4=new URL(`8_20-BYNKArB_.webp`,import.meta.url).href,x4=new URL(`8_21-CqbmynG6.webp`,import.meta.url).href,S4=new URL(`8_22-CchZc2fR.webp`,import.meta.url).href,C4=new URL(`8_23-BisTEwQu.webp`,import.meta.url).href,w4=new URL(`8_24-BLMmMjN1.webp`,import.meta.url).href,T4=new URL(`8_25-BjW6diAY.webp`,import.meta.url).href,E4=new URL(`8_26-CJBJC9VD.webp`,import.meta.url).href,D4=new URL(`8_27-BpMXyWYT.webp`,import.meta.url).href,O4=new URL(`8_28-ixOj-RNq.webp`,import.meta.url).href,k4=new URL(`9_16-BxWjGp97.webp`,import.meta.url).href,A4=new URL(`9_17-BZTMcWgB.webp`,import.meta.url).href,j4=new URL(`9_18-w__HArDb.webp`,import.meta.url).href,M4=new URL(`9_19-BXgxuj1o.webp`,import.meta.url).href,N4=new URL(`9_20-Cm8h87Q3.webp`,import.meta.url).href,P4=new URL(`9_21-Bcojee5s.webp`,import.meta.url).href,F4=new URL(`9_22-s6iPxwqE.webp`,import.meta.url).href,I4=new URL(`9_23-Dv9xN9f1.webp`,import.meta.url).href,L4=new URL(`9_24-jbsEDeJt.webp`,import.meta.url).href,R4=new URL(`9_25-BO2mz5pR.webp`,import.meta.url).href,z4=new URL(`9_26-CmOUOAtP.webp`,import.meta.url).href,B4=new URL(`9_27-B0BVpjI_.webp`,import.meta.url).href,V4=new URL(`9_28-B68buOIe.webp`,import.meta.url).href,H4=new URL(`9_29-BAuBRHxy.webp`,import.meta.url).href,U4=new URL(`9_31-BVlzXe1l.webp`,import.meta.url).href,W4=new URL(`10_44-BZrbfXvL.webp`,import.meta.url).href,G4=new URL(`10_45-DIYcma6b.webp`,import.meta.url).href,K4=new URL(`10_50-B_93DWBo.webp`,import.meta.url).href,q4=new URL(`10_51-B4E_C6o9.webp`,import.meta.url).href,J4=new URL(`10_55-CSHRaC84.webp`,import.meta.url).href,Y4=new URL(`10_56-B99vQ0F3.webp`,import.meta.url).href,X4=new URL(`10_57-4rFIoVyk.webp`,import.meta.url).href,Z4=new URL(`11_44-DxPM3_Zb.webp`,import.meta.url).href,Q4=new URL(`11_45-Ccceg7S1.webp`,import.meta.url).href,$4=new URL(`11_51-ii_X9CtA.webp`,import.meta.url).href,e3=new URL(`11_54-ImuXrv7l.webp`,import.meta.url).href,t3=new URL(`11_55-B8tV1xa9.webp`,import.meta.url).href,n3=new URL(`11_56-DRDJXxKH.webp`,import.meta.url).href,r3=new URL(`11_60-JPblj6cO.webp`,import.meta.url).href,i3=new URL(`12_44-BachJPYd.webp`,import.meta.url).href,a3=new URL(`12_45-B8EIXOTh.webp`,import.meta.url).href,o3=new URL(`12_46-wMn-hFNM.webp`,import.meta.url).href,s3=new URL(`12_47-CL-t2G8f.webp`,import.meta.url).href,c3=new URL(`12_48-N6NfZweo.webp`,import.meta.url).href,l3=new URL(`12_53-CpdO18fD.webp`,import.meta.url).href,u3=new URL(`12_54-CiD7JYnn.webp`,import.meta.url).href,d3=new URL(`12_55-CXUNyTlD.webp`,import.meta.url).href,f3=new URL(`12_56-tezfj0Dy.webp`,import.meta.url).href,p3=new URL(`13_43-ChJyJWII.webp`,import.meta.url).href,m3=new URL(`13_44-sShC4j3h.webp`,import.meta.url).href,h3=new URL(`13_45-DliDjt-i.webp`,import.meta.url).href,g3=new URL(`13_47-B7EtHCtp.webp`,import.meta.url).href,_3=new URL(`13_48-BKb0YMxT.webp`,import.meta.url).href,v3=new URL(`13_49-Hp2_aKGS.webp`,import.meta.url).href,y3=new URL(`13_53-D3Ouhjvu.webp`,import.meta.url).href,b3=new URL(`13_54-DAzEoEJt.webp`,import.meta.url).href,x3=new URL(`13_55-DchBM1tK.webp`,import.meta.url).href,S3=new URL(`13_56-CfrIpsLd.webp`,import.meta.url).href,C3=new URL(`13_57-Chwh7P6P.webp`,import.meta.url).href,w3=new URL(`14_40-fmKW0dRu.webp`,import.meta.url).href,T3=new URL(`14_41-dWWXVfJn.webp`,import.meta.url).href,E3=new URL(`14_42-BaG64v6l.webp`,import.meta.url).href,D3=new URL(`14_43-sD1GNG1n.webp`,import.meta.url).href,O3=new URL(`14_44-Bsr3jIXz.webp`,import.meta.url).href,k3=new URL(`14_46-B4oED0Ic.webp`,import.meta.url).href,A3=new URL(`14_47-Cs7U-FwQ.webp`,import.meta.url).href,j3=new URL(`14_48-BDxZgQtN.webp`,import.meta.url).href,M3=new URL(`14_49-CNsA0sew.webp`,import.meta.url).href,N3=new URL(`14_53-CnTbH1c3.webp`,import.meta.url).href,P3=new URL(`14_54-CN9R-1CW.webp`,import.meta.url).href,F3=new URL(`14_55-Ca-42yHh.webp`,import.meta.url).href,I3=new URL(`14_56-CirN_aqq.webp`,import.meta.url).href,L3=new URL(`14_57-DQHueOgG.webp`,import.meta.url).href,R3=new URL(`15_37-BfViPdFB.webp`,import.meta.url).href,z3=new URL(`15_39-BuKcGH1n.webp`,import.meta.url).href,B3=new URL(`15_40-Ban_WOj9.webp`,import.meta.url).href,V3=new URL(`15_41-CQQO6SAg.webp`,import.meta.url).href,H3=new URL(`15_42-DExBPSj7.webp`,import.meta.url).href,U3=new URL(`15_44-DO-bp3sd.webp`,import.meta.url).href,W3=new URL(`15_45-BlV4XkkL.webp`,import.meta.url).href,G3=new URL(`15_46-B5uGPPOT.webp`,import.meta.url).href,K3=new URL(`15_49-C-4PxLyR.webp`,import.meta.url).href,q3=new URL(`15_50-DD8cOiGv.webp`,import.meta.url).href,J3=new URL(`15_51-CB-R6VJB.webp`,import.meta.url).href,Y3=new URL(`15_52-C7fnr6DH.webp`,import.meta.url).href,X3=new URL(`15_53-CB7smLx8.webp`,import.meta.url).href,Z3=new URL(`15_54-jERx993F.webp`,import.meta.url).href,Q3=new URL(`15_55-Co2VPdHq.webp`,import.meta.url).href,$3=new URL(`15_56-DOHWLcG7.webp`,import.meta.url).href,e6=new URL(`16_36-DzVppr3V.webp`,import.meta.url).href,t6=new URL(`16_37-BXgazODe.webp`,import.meta.url).href,n6=new URL(`16_38-C6g7dCg5.webp`,import.meta.url).href,r6=new URL(`16_39-BHE1N_J4.webp`,import.meta.url).href,i6=new URL(`16_40-BvKn_Njy.webp`,import.meta.url).href,a6=new URL(`16_41-vFIDVuNI.webp`,import.meta.url).href,o6=new URL(`16_49-Dd-dtehT.webp`,import.meta.url).href,s6=new URL(`16_50-CIN42foz.webp`,import.meta.url).href,c6=new URL(`16_51-B6WPUbl2.webp`,import.meta.url).href,l6=new URL(`16_52-BRK-gt5e.webp`,import.meta.url).href,u6=new URL(`16_53-BuOpfKGG.webp`,import.meta.url).href,d6=new URL(`16_56-Du6wapi1.webp`,import.meta.url).href,f6=new URL(`17_35-DlotkMJk.webp`,import.meta.url).href,p6=new URL(`17_36-DHlHTm9X.webp`,import.meta.url).href,m6=new URL(`17_39-BVxF4x3y.webp`,import.meta.url).href,h6=new URL(`17_40-L926atDg.webp`,import.meta.url).href,g6=new URL(`17_49-CBnajd89.webp`,import.meta.url).href,_6=new URL(`17_51-Dr7eVHS6.webp`,import.meta.url).href,v6=new URL(`17_52-B1hQr1da.webp`,import.meta.url).href,y6=new URL(`17_54-BAnuHnpH.webp`,import.meta.url).href,b6=new URL(`17_55-BTL1SBZC.webp`,import.meta.url).href,x6=new URL(`17_57-C6p7DCTT.webp`,import.meta.url).href,S6=new URL(`18_34-H-eS-pAQ.webp`,import.meta.url).href,C6=new URL(`18_35-B2n2Uj90.webp`,import.meta.url).href,w6=new URL(`18_39-BJr5wNnm.webp`,import.meta.url).href,T6=new URL(`18_40-B2gUTg20.webp`,import.meta.url).href,E6=new URL(`18_55-B2ubkEnr.webp`,import.meta.url).href,D6=new URL(`18_56-s00AgV8U.webp`,import.meta.url).href,O6=new URL(`18_57-CyxFETi4.webp`,import.meta.url).href,k6=new URL(`19_34-Byjb23cK.webp`,import.meta.url).href,A6=new URL(`19_35-DahpvSJn.webp`,import.meta.url).href,j6=new URL(`19_38-CtfZIlnj.webp`,import.meta.url).href,M6=new URL(`19_39-BGLgwH2d.webp`,import.meta.url).href,N6=new URL(`19_40-CxNK8HB-.webp`,import.meta.url).href,P6=new URL(`19_41-D1quzTOM.webp`,import.meta.url).href,F6=new URL(`19_48-Dq0FKuhG.webp`,import.meta.url).href,I6=new URL(`19_53-CV7q9FnX.webp`,import.meta.url).href,L6=new URL(`19_54-C4vvdfVn.webp`,import.meta.url).href,R6=new URL(`19_55-Cmi464tT.webp`,import.meta.url).href,z6=new URL(`19_56-eVLlbGnS.webp`,import.meta.url).href,B6=new URL(`19_57-BTbSDSua.webp`,import.meta.url).href,V6=new URL(`19_58-Cz7VXVud.webp`,import.meta.url).href,H6=new URL(`20_34-7yl4qeio.webp`,import.meta.url).href,U6=new URL(`20_35-2gT97te1.webp`,import.meta.url).href,W6=new URL(`20_36-CpZspDgY.webp`,import.meta.url).href,G6=new URL(`20_37-CvHKSEZz.webp`,import.meta.url).href,K6=new URL(`20_38-DfbhgkEG.webp`,import.meta.url).href,q6=new URL(`20_39-KcqLGvV1.webp`,import.meta.url).href,J6=new URL(`20_40-ISfTMl-J.webp`,import.meta.url).href,Y6=new URL(`20_41-BPGiT3RX.webp`,import.meta.url).href,X6=new URL(`20_54-CK18NXto.webp`,import.meta.url).href,Z6=new URL(`20_55-CHTH8hIR.webp`,import.meta.url).href,Q6=new URL(`20_56-Cp-zQBYE.webp`,import.meta.url).href,$6=new URL(`20_57-ByqTNhx3.webp`,import.meta.url).href,eb=new URL(`20_58-CzRngN6Q.webp`,import.meta.url).href,tb=new URL(`20_59-XXE1JQ7-.webp`,import.meta.url).href,nb=new URL(`21_32-Bo8rWYf4.webp`,import.meta.url).href,rb=new URL(`21_33-CEBEyNSv.webp`,import.meta.url).href,ib=new URL(`21_34-Cb0rsfK4.webp`,import.meta.url).href,ab=new URL(`21_35-D2r19HvY.webp`,import.meta.url).href,ob=new URL(`21_36-D_hncu1A.webp`,import.meta.url).href,sb=new URL(`21_37-qeGBY50m.webp`,import.meta.url).href,cb=new URL(`21_38-BXMQDM3A.webp`,import.meta.url).href,lb=new URL(`21_39-BgZ4Yxox.webp`,import.meta.url).href,ub=new URL(`21_40-CeeyCGCV.webp`,import.meta.url).href,db=new URL(`21_54-CACZVeAe.webp`,import.meta.url).href,fb=new URL(`21_56-XA3lamSF.webp`,import.meta.url).href,pb=new URL(`21_57-9OCX6u5O.webp`,import.meta.url).href,mb=new URL(`21_59-BLVUgbQu.webp`,import.meta.url).href,hb=new URL(`21_60-eAXO0_mx.webp`,import.meta.url).href,gb=new URL(`22_35-YRcT0v5w.webp`,import.meta.url).href,_b=new URL(`22_36-Do-ecAMb.webp`,import.meta.url).href,vb=new URL(`22_37-DhkCpxJ-.webp`,import.meta.url).href,yb=new URL(`22_38-CpcWf4wo.webp`,import.meta.url).href,bb=new URL(`22_39-CDUhOp7A.webp`,import.meta.url).href,xb=new URL(`22_40-BFjw92g_.webp`,import.meta.url).href,Sb=new URL(`22_55-Bn1_iygV.webp`,import.meta.url).href,Cb=new URL(`22_60-1gTnfN80.webp`,import.meta.url).href,wb=new URL(`22_61-BDhteEzy.webp`,import.meta.url).href,Tb=new URL(`23_35-B0ontZQJ.webp`,import.meta.url).href,Eb=new URL(`23_37-CZr3PbpJ.webp`,import.meta.url).href,Db=new URL(`23_38-DmNsbNGW.webp`,import.meta.url).href,Ob=new URL(`23_39-DpfzfE4G.webp`,import.meta.url).href,kb=new URL(`23_41-DBmNe8qP.webp`,import.meta.url).href,Ab=new URL(`23_44-DWfyw2Lp.webp`,import.meta.url).href,jb=new URL(`23_45-BruWHO8B.webp`,import.meta.url).href,Mb=new URL(`23_55-B-aK5Meo.webp`,import.meta.url).href,Nb=new URL(`23_56-CdI2YQoA.webp`,import.meta.url).href,Pb=new URL(`24_33-BTWKPJv_.webp`,import.meta.url).href,Fb=new URL(`24_34-BW7UiuoC.webp`,import.meta.url).href,Ib=new URL(`24_35-CrMEpd5C.webp`,import.meta.url).href,Lb=new URL(`24_37-B3B2pvBb.webp`,import.meta.url).href,Rb=new URL(`24_38-CxOPWgtv.webp`,import.meta.url).href,zb=new URL(`24_46-DIbNTsO2.webp`,import.meta.url).href,Bb=new URL(`24_53-CPfAF8jp.webp`,import.meta.url).href,Vb=new URL(`24_54-Do0C-PWb.webp`,import.meta.url).href,Hb=new URL(`24_55-uU6yDnM8.webp`,import.meta.url).href,Ub=new URL(`24_56-ZnPNPAka.webp`,import.meta.url).href,Wb=new URL(`24_57-D45nkpAG.webp`,import.meta.url).href,Gb=new URL(`25_32-BUQdEDIV.webp`,import.meta.url).href,Kb=new URL(`25_33-Bxuw-05A.webp`,import.meta.url).href,qb=new URL(`25_34-D5N79z3i.webp`,import.meta.url).href,Jb=new URL(`25_35-C6Oye43R.webp`,import.meta.url).href,Yb=new URL(`25_36-B3Q3YOD4.webp`,import.meta.url).href,Xb=new URL(`25_53-eXg38jB5.webp`,import.meta.url).href,Zb=new URL(`25_54-Dg6q44W6.webp`,import.meta.url).href,Qb=new URL(`25_55-CQXU8Skk.webp`,import.meta.url).href,$b=new URL(`25_56-IBteI7DR.webp`,import.meta.url).href,e8=new URL(`26_10-D4tLc54q.webp`,import.meta.url).href,t8=new URL(`26_17-h4OgW_om.webp`,import.meta.url).href,n8=new URL(`26_19-DGdYB2lR.webp`,import.meta.url).href,r8=new URL(`26_31-CA00ot2M.webp`,import.meta.url).href,i8=new URL(`26_32-DZFrTvI7.webp`,import.meta.url).href,a8=new URL(`26_33-BU5M6RLp.webp`,import.meta.url).href,o8=new URL(`26_34-CSdl74Ne.webp`,import.meta.url).href,s8=new URL(`26_35-BxiLPsBi.webp`,import.meta.url).href,c8=new URL(`26_37-Bm98Z0aT.webp`,import.meta.url).href,l8=new URL(`26_40-CYTCoKRH.webp`,import.meta.url).href,u8=new URL(`26_41-DBYWjT5L.webp`,import.meta.url).href,d8=new URL(`26_42-CZFmcfOA.webp`,import.meta.url).href,f8=new URL(`26_51-Bs4e8qqi.webp`,import.meta.url).href,p8=new URL(`26_52-Do6EleYI.webp`,import.meta.url).href,m8=new URL(`26_53-C1zYQ_-y.webp`,import.meta.url).href,h8=new URL(`26_54-DyendyJ1.webp`,import.meta.url).href,g8=new URL(`26_55-BTIVKDl1.webp`,import.meta.url).href,_8=new URL(`26_6-C_CQ5gQi.webp`,import.meta.url).href,v8=new URL(`26_7-DVATqjpy.webp`,import.meta.url).href,y8=new URL(`26_8-D8Dz-VAw.webp`,import.meta.url).href,b8=new URL(`26_9-B_qgQMb7.webp`,import.meta.url).href,x8=new URL(`27_10-B4hEVyc5.webp`,import.meta.url).href,S8=new URL(`27_11-DP1UUVku.webp`,import.meta.url).href,C8=new URL(`27_12-BkXOFpFr.webp`,import.meta.url).href,w8=new URL(`27_16-6fd4z-zd.webp`,import.meta.url).href,T8=new URL(`27_17-2gfQIu_2.webp`,import.meta.url).href,E8=new URL(`27_31-BtuAOC2N.webp`,import.meta.url).href,D8=new URL(`27_32-BtnrGCgv.webp`,import.meta.url).href,O8=new URL(`27_33-CXSTup-i.webp`,import.meta.url).href,k8=new URL(`27_34-CKgeLUSc.webp`,import.meta.url).href,A8=new URL(`27_35-QDL_lvUY.webp`,import.meta.url).href,j8=new URL(`27_36-CN7TSRlp.webp`,import.meta.url).href,M8=new URL(`27_37-BlsEykjw.webp`,import.meta.url).href,N8=new URL(`27_41-BE4tyFIH.webp`,import.meta.url).href,P8=new URL(`27_42-txEPTVjI.webp`,import.meta.url).href,F8=new URL(`27_50-Ga-JkfU9.webp`,import.meta.url).href,I8=new URL(`27_51-CE4oafkY.webp`,import.meta.url).href,L8=new URL(`27_52-BKJDgG_3.webp`,import.meta.url).href,R8=new URL(`27_53-DPq_i5lf.webp`,import.meta.url).href,z8=new URL(`27_54-tks_gEs5.webp`,import.meta.url).href,B8=new URL(`27_55-C0E02kkt.webp`,import.meta.url).href,V8=new URL(`27_56-CmAnmL37.webp`,import.meta.url).href,H8=new URL(`27_6-RtvLtxwF.webp`,import.meta.url).href,U8=new URL(`27_7-Z6OMwe4y.webp`,import.meta.url).href,W8=new URL(`27_8-CA9zsX0R.webp`,import.meta.url).href,G8=new URL(`27_9-DeeUMsiI.webp`,import.meta.url).href,K8=new URL(`28_10-CV2XCZqa.webp`,import.meta.url).href,q8=new URL(`28_11-Pum67_HV.webp`,import.meta.url).href,J8=new URL(`28_12-DE0ICe83.webp`,import.meta.url).href,Y8=new URL(`28_13-2AD7qvGE.webp`,import.meta.url).href,X8=new URL(`28_15-CV1Kmde3.webp`,import.meta.url).href,Z8=new URL(`28_16-CmRYvwM8.webp`,import.meta.url).href,Q8=new URL(`28_31-CJkk4bud.webp`,import.meta.url).href,$8=new URL(`28_32-Dg69SyVK.webp`,import.meta.url).href,ex=new URL(`28_33-Cn4QBscz.webp`,import.meta.url).href,tx=new URL(`28_34-Bx87w4GA.webp`,import.meta.url).href,nx=new URL(`28_35-D218bPiT.webp`,import.meta.url).href,rx=new URL(`28_36-BkEofYdf.webp`,import.meta.url).href,ix=new URL(`28_37-Bh1SqLyK.webp`,import.meta.url).href,ax=new URL(`28_50-6HVZHfEw.webp`,import.meta.url).href,ox=new URL(`28_51-DdS-tFMu.webp`,import.meta.url).href,sx=new URL(`28_52-e2CAcVDE.webp`,import.meta.url).href,cx=new URL(`28_53-BP9MFOMN.webp`,import.meta.url).href,lx=new URL(`28_54-CidvcmDD.webp`,import.meta.url).href,ux=new URL(`28_55-DOVmErv3.webp`,import.meta.url).href,dx=new URL(`28_56-D8XTWp5E.webp`,import.meta.url).href,fx=new URL(`28_57-BMVywhjP.webp`,import.meta.url).href,px=new URL(`28_58-Dy4HXtsu.webp`,import.meta.url).href,mx=new URL(`28_6-OaO-Q5r_.webp`,import.meta.url).href,hx=new URL(`28_7-el8nFG9l.webp`,import.meta.url).href,gx=new URL(`28_8-BZCzEfQw.webp`,import.meta.url).href,_x=new URL(`28_9-DzmQmznB.webp`,import.meta.url).href,vx=new URL(`29_10-Dq94KcuD.webp`,import.meta.url).href,yx=new URL(`29_11-BDC9Zt_a.webp`,import.meta.url).href,bx=new URL(`29_12-hDmhn3sX.webp`,import.meta.url).href,xx=new URL(`29_13-DNugRdSb.webp`,import.meta.url).href,Sx=new URL(`29_14-_csk34IB.webp`,import.meta.url).href,Cx=new URL(`29_15-aQYVZ23e.webp`,import.meta.url).href,wx=new URL(`29_19-ChO3sm-H.webp`,import.meta.url).href,Tx=new URL(`29_30-BkwbGjNn.webp`,import.meta.url).href,Ex=new URL(`29_31-DJjye1cx.webp`,import.meta.url).href,Dx=new URL(`29_32-CNo5fLnA.webp`,import.meta.url).href,Ox=new URL(`29_33-BLyCdxNc.webp`,import.meta.url).href,kx=new URL(`29_34-7ar7Jbrk.webp`,import.meta.url).href,Ax=new URL(`29_35-DapQGqJz.webp`,import.meta.url).href,jx=new URL(`29_36-CEpXElv-.webp`,import.meta.url).href,Mx=new URL(`29_37-BhH657qz.webp`,import.meta.url).href,Nx=new URL(`29_4-CQkf6kck.webp`,import.meta.url).href,Px=new URL(`29_5-BHwuts9S.webp`,import.meta.url).href,Fx=new URL(`29_50-CbpdIDOf.webp`,import.meta.url).href,Ix=new URL(`29_51-CUpuBDsA.webp`,import.meta.url).href,Lx=new URL(`29_52-CVPOdpyd.webp`,import.meta.url).href,Rx=new URL(`29_53-9fOWRJGx.webp`,import.meta.url).href,zx=new URL(`29_54-QslpoOiH.webp`,import.meta.url).href,Bx=new URL(`29_55-C0GkfWie.webp`,import.meta.url).href,Vx=new URL(`29_56-SsuCzFyT.webp`,import.meta.url).href,Hx=new URL(`29_59-DyGjHJSb.webp`,import.meta.url).href,Ux=new URL(`29_7-BwrBmiix.webp`,import.meta.url).href,Wx=new URL(`29_8-BtTvHQeo.webp`,import.meta.url).href,Gx=new URL(`29_9-Dq4ChsW7.webp`,import.meta.url).href,Kx=new URL(`30_10-B3mDG30O.webp`,import.meta.url).href,qx=new URL(`30_11-DTFdk4aK.webp`,import.meta.url).href,Jx=new URL(`30_13-BN40MDfK.webp`,import.meta.url).href,Yx=new URL(`30_19-BvcmXHl9.webp`,import.meta.url).href,Xx=new URL(`30_20-BNSgdCCD.webp`,import.meta.url).href,Zx=new URL(`30_21-DmvnvkXZ.webp`,import.meta.url).href,Qx=new URL(`30_27-sJbhK4vh.webp`,import.meta.url).href,$x=new URL(`30_28-BUq_UZS1.webp`,import.meta.url).href,e5=new URL(`30_29-QhGyqKGy.webp`,import.meta.url).href,t5=new URL(`30_30-BzgOE3Mc.webp`,import.meta.url).href,n5=new URL(`30_31-C16N_caE.webp`,import.meta.url).href,r5=new URL(`30_34-PnnhoDYU.webp`,import.meta.url).href,i5=new URL(`30_35-ChLp4S_S.webp`,import.meta.url).href,a5=new URL(`30_36-BcSWM6wl.webp`,import.meta.url).href,o5=new URL(`30_37-Cqr1aQUK.webp`,import.meta.url).href,s5=new URL(`30_4-BOll5_QF.webp`,import.meta.url).href,c5=new URL(`30_49-CMi-Vij4.webp`,import.meta.url).href,l5=new URL(`30_5-FxUVv-J7.webp`,import.meta.url).href,u5=new URL(`30_50-Dzy-eRbs.webp`,import.meta.url).href,d5=new URL(`30_51-DllhABBa.webp`,import.meta.url).href,f5=new URL(`30_52-HirDzaxK.webp`,import.meta.url).href,p5=new URL(`30_54-DhLdiunF.webp`,import.meta.url).href,m5=new URL(`30_6-LdjORFZn.webp`,import.meta.url).href,h5=new URL(`31_10-CpebO6It.webp`,import.meta.url).href,g5=new URL(`31_11-y3HFdH8u.webp`,import.meta.url).href,_5=new URL(`31_12-B1hbZCAz.webp`,import.meta.url).href,v5=new URL(`31_13-DTDSP02Q.webp`,import.meta.url).href,y5=new URL(`31_20-CWMmya_M.webp`,import.meta.url).href,b5=new URL(`31_21-CcpYJxTU.webp`,import.meta.url).href,x5=new URL(`31_22-I7bhs_vT.webp`,import.meta.url).href,S5=new URL(`31_23-8J2FBzWY.webp`,import.meta.url).href,C5=new URL(`31_24-Chw7H-PH.webp`,import.meta.url).href,w5=new URL(`31_25-ConPxVw5.webp`,import.meta.url).href,T5=new URL(`31_26-BCocQIsU.webp`,import.meta.url).href,E5=new URL(`31_27-COKItnCh.webp`,import.meta.url).href,D5=new URL(`31_28-CmcNR5k8.webp`,import.meta.url).href,O5=new URL(`31_30-Dy4zroMH.webp`,import.meta.url).href,k5=new URL(`31_31-CazHDs8u.webp`,import.meta.url).href,A5=new URL(`31_35-qYRJjyZn.webp`,import.meta.url).href,j5=new URL(`31_36-CsbXqz7H.webp`,import.meta.url).href,M5=new URL(`31_37-DnYczpBi.webp`,import.meta.url).href,N5=new URL(`31_41-WHaOH7Ql.webp`,import.meta.url).href,P5=new URL(`31_48-C3vkTOSi.webp`,import.meta.url).href,F5=new URL(`31_49-BkaC_0Wm.webp`,import.meta.url).href,I5=new URL(`31_5-BOxb_KtH.webp`,import.meta.url).href,L5=new URL(`31_50-DEWVk1ff.webp`,import.meta.url).href,R5=new URL(`31_59-DN5WI48I.webp`,import.meta.url).href,z5=new URL(`31_6-CuPnZiyE.webp`,import.meta.url).href,B5=new URL(`31_60-BnXcL6BG.webp`,import.meta.url).href,V5=new URL(`31_61-CqTi0iTO.webp`,import.meta.url).href,H5=new URL(`31_9-D4E5KxTy.webp`,import.meta.url).href,U5=new URL(`32_10-BF2mEdUC.webp`,import.meta.url).href,W5=new URL(`32_11-o_bo3A8u.webp`,import.meta.url).href,G5=new URL(`32_22-CHWZmOaO.webp`,import.meta.url).href,K5=new URL(`32_23-BcWhWg_y.webp`,import.meta.url).href,q5=new URL(`32_24-BBJb7B0W.webp`,import.meta.url).href,J5=new URL(`32_25-C20DWwDD.webp`,import.meta.url).href,Y5=new URL(`32_26-KSE2Rj3H.webp`,import.meta.url).href,X5=new URL(`32_27-CXzD5WS7.webp`,import.meta.url).href,Z5=new URL(`32_30-C_ubfIV0.webp`,import.meta.url).href,Q5=new URL(`32_31-BH-mhfY0.webp`,import.meta.url).href,$5=new URL(`32_39-CzN586kp.webp`,import.meta.url).href,e7=new URL(`32_40-DpjfKV3b.webp`,import.meta.url).href,t7=new URL(`32_41-BQZIx5c4.webp`,import.meta.url).href,n7=new URL(`32_42-BixyrMyg.webp`,import.meta.url).href,r7=new URL(`32_43-Ctx94YHY.webp`,import.meta.url).href,i7=new URL(`32_51-_CxAYjcS.webp`,import.meta.url).href,a7=new URL(`32_59-DrYnWlqc.webp`,import.meta.url).href,o7=new URL(`32_60-Dj8pd6m5.webp`,import.meta.url).href,s7=new URL(`32_61-CFee-56e.webp`,import.meta.url).href,c7=new URL(`32_8-Xxrjv79t.webp`,import.meta.url).href,l7=new URL(`32_9-CAaJTlHh.webp`,import.meta.url).href,u7=new URL(`33_11-OwhaY2Bc.webp`,import.meta.url).href,d7=new URL(`33_25-BT0eOfQ5.webp`,import.meta.url).href,f7=new URL(`33_37-kBZbwE44.webp`,import.meta.url).href,p7=new URL(`33_38-Ckk2IBVR.webp`,import.meta.url).href,m7=new URL(`33_39-D_BW47rM.webp`,import.meta.url).href,h7=new URL(`33_40-B0_AeMit.webp`,import.meta.url).href,g7=new URL(`33_41-DP9esLAN.webp`,import.meta.url).href,_7=new URL(`33_42-DbBJAC92.webp`,import.meta.url).href,v7=new URL(`33_43-DzA5ZlyS.webp`,import.meta.url).href,y7=new URL(`33_44-BsEsYWPN.webp`,import.meta.url).href,b7=new URL(`33_46-D7FY6qiF.webp`,import.meta.url).href,x7=new URL(`33_47-CPTW1ryS.webp`,import.meta.url).href,S7=new URL(`33_50-Bf6nd4v5.webp`,import.meta.url).href,C7=new URL(`33_51-BD3W1gPc.webp`,import.meta.url).href,w7=new URL(`33_52-WDTXHN0G.webp`,import.meta.url).href,T7=new URL(`33_56--Q5lYh_W.webp`,import.meta.url).href,E7=new URL(`33_57-CbKRO92x.webp`,import.meta.url).href,D7=new URL(`33_58-ycSpx76I.webp`,import.meta.url).href,O7=new URL(`33_60-NJ25Ds0e.webp`,import.meta.url).href,k7=new URL(`33_61-BW7JAk_e.webp`,import.meta.url).href,A7=new URL(`33_62-CGL8sIt9.webp`,import.meta.url).href,j7=new URL(`33_9-BY0XNGGE.webp`,import.meta.url).href,M7=new URL(`34_10-B9QcoVHa.webp`,import.meta.url).href,N7=new URL(`34_11-DMUpc0gk.webp`,import.meta.url).href,P7=new URL(`34_13-DQjFDJ8T.webp`,import.meta.url).href,F7=new URL(`34_14-CPb24gqV.webp`,import.meta.url).href,I7=new URL(`34_37-BY8rkDbr.webp`,import.meta.url).href,L7=new URL(`34_38-D4VNe4IL.webp`,import.meta.url).href,R7=new URL(`34_39-Biv0C5bN.webp`,import.meta.url).href,z7=new URL(`34_40-CCJQc5-3.webp`,import.meta.url).href,B7=new URL(`34_41-DJMpwgvX.webp`,import.meta.url).href,V7=new URL(`34_42-DRoZ_nNF.webp`,import.meta.url).href,H7=new URL(`34_46-DyR1QDm3.webp`,import.meta.url).href,U7=new URL(`34_47-DOGh-ewK.webp`,import.meta.url).href,W7=new URL(`34_48-Csx1GGoo.webp`,import.meta.url).href,G7=new URL(`34_49-B1Qe0eBv.webp`,import.meta.url).href,K7=new URL(`34_50-DkYGKVHd.webp`,import.meta.url).href,q7=new URL(`34_51-BZRDqNQc.webp`,import.meta.url).href,J7=new URL(`34_52-DdWJu2Qa.webp`,import.meta.url).href,Y7=new URL(`34_56-pIZ73txl.webp`,import.meta.url).href,X7=new URL(`34_57-CEZgl60l.webp`,import.meta.url).href,Z7=new URL(`34_58-C8aaVgaL.webp`,import.meta.url).href,Q7=new URL(`34_59-VYUSuyQE.webp`,import.meta.url).href,$7=new URL(`34_60-D7gYaX6Y.webp`,import.meta.url).href,e9=new URL(`34_9-1SwwjHH0.webp`,import.meta.url).href,t9=new URL(`35_12-CiCnVFDy.webp`,import.meta.url).href,n9=new URL(`35_13-G-BEuVvf.webp`,import.meta.url).href,r9=new URL(`35_14-DNGu4fs2.webp`,import.meta.url).href,i9=new URL(`35_15-cW-gB_6s.webp`,import.meta.url).href,a9=new URL(`35_16-DirNvJxS.webp`,import.meta.url).href,o9=new URL(`35_17-D-MIbzov.webp`,import.meta.url).href,s9=new URL(`35_18-CAjU2PnL.webp`,import.meta.url).href,c9=new URL(`35_37-D3AuGP3i.webp`,import.meta.url).href,l9=new URL(`35_38-CHiGW2af.webp`,import.meta.url).href,u9=new URL(`35_39-B0uNoopH.webp`,import.meta.url).href,d9=new URL(`35_40-Ix7mNBEx.webp`,import.meta.url).href,f9=new URL(`35_41-DBZ7W171.webp`,import.meta.url).href,p9=new URL(`35_42-BvWQM7aX.webp`,import.meta.url).href,m9=new URL(`35_46-CGhtahPe.webp`,import.meta.url).href,h9=new URL(`35_47-Cz1bNN3v.webp`,import.meta.url).href,g9=new URL(`35_48-Bbelqid2.webp`,import.meta.url).href,_9=new URL(`35_49-BKzpY6Ik.webp`,import.meta.url).href,v9=new URL(`35_50-CEaAzRQh.webp`,import.meta.url).href,y9=new URL(`35_51-CoNmPI_6.webp`,import.meta.url).href,b9=new URL(`35_53-DCKNJYF-.webp`,import.meta.url).href,x9=new URL(`35_54-T3ytc_61.webp`,import.meta.url).href,S9=new URL(`35_55-DK7hNR_J.webp`,import.meta.url).href,C9=new URL(`35_57-D99SvJMc.webp`,import.meta.url).href,w9=new URL(`35_58-CAZdtP5S.webp`,import.meta.url).href,T9=new URL(`35_59-CR31XGtt.webp`,import.meta.url).href,E9=new URL(`36_12-BlJnh7PZ.webp`,import.meta.url).href,D9=new URL(`36_13-DBf0jNbu.webp`,import.meta.url).href,O9=new URL(`36_38-CPH-rG2b.webp`,import.meta.url).href,k9=new URL(`36_39-DfQyvXfy.webp`,import.meta.url).href,A9=new URL(`36_40-CHAWDuYn.webp`,import.meta.url).href,j9=new URL(`36_41-Dbd-QtoT.webp`,import.meta.url).href,M9=new URL(`36_42-B7dTLfYw.webp`,import.meta.url).href,N9=new URL(`36_46-D-boOWYa.webp`,import.meta.url).href,P9=new URL(`36_47-DdKc8xC4.webp`,import.meta.url).href,F9=new URL(`36_48-DG85d2Fv.webp`,import.meta.url).href,I9=new URL(`36_49-QTgUpLIC.webp`,import.meta.url).href,L9=new URL(`36_50-CpEs5l72.webp`,import.meta.url).href,R9=new URL(`36_51-Cy0W2OqV.webp`,import.meta.url).href,z9=new URL(`36_52-RNOUBd-P.webp`,import.meta.url).href,B9=new URL(`36_53-CUEKwYsG.webp`,import.meta.url).href,V9=new URL(`36_58-DmboDahr.webp`,import.meta.url).href,H9=new URL(`36_59-B-AEWwb6.webp`,import.meta.url).href,U9=new URL(`37_35-HcgOL0L9.webp`,import.meta.url).href,W9=new URL(`37_38-C89ApYlc.webp`,import.meta.url).href,G9=new URL(`37_39-BY1vYTY2.webp`,import.meta.url).href,K9=new URL(`37_40-Bo0pu16-.webp`,import.meta.url).href,q9=new URL(`37_41-Jx4TJzPP.webp`,import.meta.url).href,J9=new URL(`37_42-D-wvblwH.webp`,import.meta.url).href,Y9=new URL(`37_43-vakclteX.webp`,import.meta.url).href,X9=new URL(`37_46-D6gujZ8-.webp`,import.meta.url).href,Z9=new URL(`37_48-BUGnskgj.webp`,import.meta.url).href,Q9=new URL(`37_49-CLqeCC25.webp`,import.meta.url).href,$9=new URL(`37_50-aw5hPTQy.webp`,import.meta.url).href,eS=new URL(`37_51-BSe2_JEb.webp`,import.meta.url).href,tS=new URL(`37_52-Cs0bFTJB.webp`,import.meta.url).href,nS=new URL(`37_53-BCuOFKQa.webp`,import.meta.url).href,rS=new URL(`37_54-C91s5T_7.webp`,import.meta.url).href,iS=new URL(`37_57-WcFsJxHH.webp`,import.meta.url).href,aS=new URL(`37_58-DJ1W4DM7.webp`,import.meta.url).href,oS=new URL(`37_59-BuD_NXjf.webp`,import.meta.url).href,sS=new URL(`38_17-BNJLpifM.webp`,import.meta.url).href,cS=new URL(`38_18-v6tWfYfM.webp`,import.meta.url).href,lS=new URL(`38_19-CYrcPbh3.webp`,import.meta.url).href,uS=new URL(`38_24-DctSwh-N.webp`,import.meta.url).href,dS=new URL(`38_32-BTBU9TIc.webp`,import.meta.url).href,fS=new URL(`38_33-C0fKigmL.webp`,import.meta.url).href,pS=new URL(`38_34-g3-KhB0r.webp`,import.meta.url).href,mS=new URL(`38_35-DAtwwAtU.webp`,import.meta.url).href,hS=new URL(`38_38-GbQimj12.webp`,import.meta.url).href,gS=new URL(`38_39-BV-LZzts.webp`,import.meta.url).href,_S=new URL(`38_40-BwaQDJPP.webp`,import.meta.url).href,vS=new URL(`38_41-BI8r7De7.webp`,import.meta.url).href,yS=new URL(`38_42-BSBjCyET.webp`,import.meta.url).href,bS=new URL(`38_45-CT2gBuHh.webp`,import.meta.url).href,xS=new URL(`38_46-Do9q4oJl.webp`,import.meta.url).href,SS=new URL(`38_47-ErdtwBiQ.webp`,import.meta.url).href,CS=new URL(`38_48-DkOlAkZa.webp`,import.meta.url).href,wS=new URL(`38_49-C2UchYVp.webp`,import.meta.url).href,TS=new URL(`38_51-CkZ0ruSq.webp`,import.meta.url).href,ES=new URL(`38_52-CprpWs65.webp`,import.meta.url).href,DS=new URL(`38_53-BE_e3SwU.webp`,import.meta.url).href,OS=new URL(`38_56-DkMlQ9A9.webp`,import.meta.url).href,kS=new URL(`38_57-Rdk9t2Q3.webp`,import.meta.url).href,AS=new URL(`38_58-CSZCXxez.webp`,import.meta.url).href,jS=new URL(`38_59-DhEdNdkZ.webp`,import.meta.url).href,MS=new URL(`39_16-ekPHzU_6.webp`,import.meta.url).href,NS=new URL(`39_17-cmmADV91.webp`,import.meta.url).href,PS=new URL(`39_18-EqdM_t28.webp`,import.meta.url).href,FS=new URL(`39_19-DAEfIjrc.webp`,import.meta.url).href,IS=new URL(`39_21-CSYsIrbD.webp`,import.meta.url).href,LS=new URL(`39_22-CeGSd7LZ.webp`,import.meta.url).href,RS=new URL(`39_23-DvGZk2tI.webp`,import.meta.url).href,zS=new URL(`39_24-80V6f-aO.webp`,import.meta.url).href,BS=new URL(`39_25-v1tgTKlj.webp`,import.meta.url).href,VS=new URL(`39_26-BQQKoRU9.webp`,import.meta.url).href,HS=new URL(`39_30-1xA5jkHL.webp`,import.meta.url).href,US=new URL(`39_32-ZVLVZilw.webp`,import.meta.url).href,WS=new URL(`39_33-NPT6WL3T.webp`,import.meta.url).href,GS=new URL(`39_34-D9c0UTdp.webp`,import.meta.url).href,KS=new URL(`39_39-IfOyTMmY.webp`,import.meta.url).href,qS=new URL(`39_40-D8mBjAPm.webp`,import.meta.url).href,JS=new URL(`39_41-CkMhgNBi.webp`,import.meta.url).href,YS=new URL(`39_42-A7K2J732.webp`,import.meta.url).href,XS=new URL(`39_46-DnRCYber.webp`,import.meta.url).href,ZS=new URL(`39_47-1hST1Cd1.webp`,import.meta.url).href,QS=new URL(`39_49-DxPbNYs7.webp`,import.meta.url).href,$S=new URL(`39_51-DfFQoeJh.webp`,import.meta.url).href,eC=new URL(`39_52-DWcOr3oA.webp`,import.meta.url).href,tC=new URL(`39_55-C1IPlygS.webp`,import.meta.url).href,nC=new URL(`39_56-BOBymNkq.webp`,import.meta.url).href,rC=new URL(`39_57-Deng-maC.webp`,import.meta.url).href,iC=new URL(`39_58-C3rPLdiJ.webp`,import.meta.url).href,aC=new URL(`40_17-_aY5DhnZ.webp`,import.meta.url).href,oC=new URL(`40_18-C8O40Mmi.webp`,import.meta.url).href,sC=new URL(`40_19-DL5Z5mVp.webp`,import.meta.url).href,cC=new URL(`40_20-BFT2rZ6b.webp`,import.meta.url).href,lC=new URL(`40_21-D5_Emv35.webp`,import.meta.url).href,uC=new URL(`40_23-BcOItHpr.webp`,import.meta.url).href,dC=new URL(`40_24-DIESky_B.webp`,import.meta.url).href,fC=new URL(`40_25-Du_8xN1d.webp`,import.meta.url).href,pC=new URL(`40_26-CLbhCVQz.webp`,import.meta.url).href,mC=new URL(`40_27-BUw3gdT2.webp`,import.meta.url).href,hC=new URL(`40_30-CjS4HaCi.webp`,import.meta.url).href,gC=new URL(`40_31-BLy43MZp.webp`,import.meta.url).href,_C=new URL(`40_32-BYtadh6E.webp`,import.meta.url).href,vC=new URL(`40_33-COimAV86.webp`,import.meta.url).href,yC=new URL(`40_34-DhRhB0ch.webp`,import.meta.url).href,bC=new URL(`40_39-DtZvQT6c.webp`,import.meta.url).href,xC=new URL(`40_40-CJvukJ_Z.webp`,import.meta.url).href,SC=new URL(`40_41-BKOgXBnd.webp`,import.meta.url).href,CC=new URL(`40_42-CrF5-GqN.webp`,import.meta.url).href,wC=new URL(`40_45-CLRbnApa.webp`,import.meta.url).href,TC=new URL(`40_46-BT3KHgXj.webp`,import.meta.url).href,EC=new URL(`40_47-DLiq2uH7.webp`,import.meta.url).href,DC=new URL(`40_49-DOo6_1NM.webp`,import.meta.url).href,OC=new URL(`40_50-69tL0iiy.webp`,import.meta.url).href,kC=new URL(`40_51-B1P6-I8u.webp`,import.meta.url).href,AC=new URL(`40_52-yPe-nsMh.webp`,import.meta.url).href,jC=new URL(`41_17-pyAUuRIC.webp`,import.meta.url).href,MC=new URL(`41_18-DBZr7-3j.webp`,import.meta.url).href,NC=new URL(`41_19-DAkVS9lG.webp`,import.meta.url).href,PC=new URL(`41_26-OQ57ahUv.webp`,import.meta.url).href,FC=new URL(`41_27-KgpS6a7_.webp`,import.meta.url).href,IC=new URL(`41_31-fOjp55is.webp`,import.meta.url).href,LC=new URL(`41_32-BXUJukd_.webp`,import.meta.url).href,RC=new URL(`41_33-D3pe8qth.webp`,import.meta.url).href,zC=new URL(`41_34-BFvISonX.webp`,import.meta.url).href,BC=new URL(`41_35-DgPGDC4I.webp`,import.meta.url).href,VC=new URL(`41_39-aQVZFQWP.webp`,import.meta.url).href,HC=new URL(`41_40-BE9xU2EX.webp`,import.meta.url).href,UC=new URL(`41_41-BhdJNFrJ.webp`,import.meta.url).href,WC=new URL(`41_42-BL-dly1X.webp`,import.meta.url).href,GC=new URL(`41_43-DenAUaAo.webp`,import.meta.url).href,KC=new URL(`41_44-ChBl4eMD.webp`,import.meta.url).href,qC=new URL(`41_45-CpUNz9pQ.webp`,import.meta.url).href,JC=new URL(`41_47-4Zar-1ln.webp`,import.meta.url).href,YC=new URL(`41_48-DyX6nomX.webp`,import.meta.url).href,XC=new URL(`41_49-j_zSeiTF.webp`,import.meta.url).href,ZC=new URL(`41_50-B2tVHOj1.webp`,import.meta.url).href,QC=new URL(`41_51-BjibHhCL.webp`,import.meta.url).href,$C=new URL(`41_55-je7AnUFp.webp`,import.meta.url).href,ew=new URL(`41_56-CHlRX6OX.webp`,import.meta.url).href,tw=new URL(`41_57-DEd5oyfJ.webp`,import.meta.url).href,nw=new URL(`42_19-C9VUOcgw.webp`,import.meta.url).href,rw=new URL(`42_28-D4UmFJco.webp`,import.meta.url).href,iw=new URL(`42_29-DRhHe8s3.webp`,import.meta.url).href,aw=new URL(`42_31-B1ONH9FZ.webp`,import.meta.url).href,ow=new URL(`42_32-Cf8n-KvL.webp`,import.meta.url).href,sw=new URL(`42_33-BQbUBDC0.webp`,import.meta.url).href,cw=new URL(`42_34-BZlD8Nkb.webp`,import.meta.url).href,lw=new URL(`42_35-BsyZeTrW.webp`,import.meta.url).href,uw=new URL(`42_37-DcuOubtU.webp`,import.meta.url).href,dw=new URL(`42_38-yR8I8CHD.webp`,import.meta.url).href,fw=new URL(`42_39-zL9OrDEd.webp`,import.meta.url).href,pw=new URL(`42_40-CgUN6e-2.webp`,import.meta.url).href,mw=new URL(`42_41-DfvYjMEQ.webp`,import.meta.url).href,hw=new URL(`42_42-Bd-vtNPN.webp`,import.meta.url).href,gw=new URL(`42_43-DbJJFciG.webp`,import.meta.url).href,_w=new URL(`42_44-CThp3_79.webp`,import.meta.url).href,vw=new URL(`42_48-Cnay8aiv.webp`,import.meta.url).href,yw=new URL(`42_49-DH32x1Jx.webp`,import.meta.url).href,bw=new URL(`42_50-CUhIdoCS.webp`,import.meta.url).href,xw=new URL(`42_51-BO7kSqEN.webp`,import.meta.url).href,Sw=new URL(`42_52-BVLQf5zP.webp`,import.meta.url).href,Cw=new URL(`42_55-CoxlAs7g.webp`,import.meta.url).href,ww=new URL(`42_56-fLXgPNWW.webp`,import.meta.url).href,Tw=new URL(`43_19-gjd3FvSn.webp`,import.meta.url).href,Ew=new URL(`43_28-Bjr9E0AB.webp`,import.meta.url).href,Dw=new URL(`43_29-BvzKisW1.webp`,import.meta.url).href,Ow=new URL(`43_30-B73dmIs1.webp`,import.meta.url).href,kw=new URL(`43_31-Diisd-8c.webp`,import.meta.url).href,Aw=new URL(`43_32-Db_oaUOO.webp`,import.meta.url).href,jw=new URL(`43_33-CNL67rBv.webp`,import.meta.url).href,Mw=new URL(`43_34-DG_BFzMY.webp`,import.meta.url).href,Nw=new URL(`43_35-BA0Lte33.webp`,import.meta.url).href,Pw=new URL(`43_37-CaOda1l8.webp`,import.meta.url).href,Fw=new URL(`43_38-D874BoOW.webp`,import.meta.url).href,Iw=new URL(`43_39-u61yq4lC.webp`,import.meta.url).href,Lw=new URL(`43_40-CE5ApefY.webp`,import.meta.url).href,Rw=new URL(`43_41-WibgOeCp.webp`,import.meta.url).href,zw=new URL(`43_42-CuVUcrSB.webp`,import.meta.url).href,Bw=new URL(`43_43-DEazEgNm.webp`,import.meta.url).href,Vw=new URL(`43_50-Ht-KGwSj.webp`,import.meta.url).href,Hw=new URL(`43_51-DfjIY-Fa.webp`,import.meta.url).href,Uw=new URL(`43_55-Bj5tcCog.webp`,import.meta.url).href,Ww=new URL(`43_56-DePiDvJ_.webp`,import.meta.url).href,Gw=new URL(`44_27-FE7ctAdm.webp`,import.meta.url).href,Kw=new URL(`44_28-DXU_IuAO.webp`,import.meta.url).href,qw=new URL(`44_29-CUsfJuVR.webp`,import.meta.url).href,Jw=new URL(`44_30-D3mVK8Hf.webp`,import.meta.url).href,Yw=new URL(`44_31-CgfhDef8.webp`,import.meta.url).href,Xw=new URL(`44_32-B0P54kp_.webp`,import.meta.url).href,Zw=new URL(`44_33-34oEF2n7.webp`,import.meta.url).href,Qw=new URL(`44_34-D1xnwLl1.webp`,import.meta.url).href,$w=new URL(`44_36-CHuDw1aL.webp`,import.meta.url).href,eT=new URL(`44_37-CyNHBYXy.webp`,import.meta.url).href,tT=new URL(`44_38-wB4UtMpQ.webp`,import.meta.url).href,nT=new URL(`44_39-COXV8Ne-.webp`,import.meta.url).href,rT=new URL(`44_40-DuJ0uUAP.webp`,import.meta.url).href,iT=new URL(`44_41-BT5alYdZ.webp`,import.meta.url).href,aT=new URL(`44_43-SnPz96xu.webp`,import.meta.url).href,oT=new URL(`44_44-RQatmOUB.webp`,import.meta.url).href,sT=new URL(`44_47-DJ-DEKLB.webp`,import.meta.url).href,cT=new URL(`44_48-2ZeQfWPR.webp`,import.meta.url).href,lT=new URL(`44_50-BirEvveY.webp`,import.meta.url).href,uT=new URL(`44_51-BwoSLSPE.webp`,import.meta.url).href,dT=new URL(`44_52-Dirk4lrE.webp`,import.meta.url).href,fT=new URL(`44_53-BCnXGkwq.webp`,import.meta.url).href,pT=new URL(`44_55-CtEnnm-u.webp`,import.meta.url).href,mT=new URL(`44_56-DgT7AQbG.webp`,import.meta.url).href,hT=new URL(`44_57-C_RTEXvo.webp`,import.meta.url).href,gT=new URL(`45_27-ZEKG350j.webp`,import.meta.url).href,_T=new URL(`45_28-CWZeJw27.webp`,import.meta.url).href,vT=new URL(`45_29-WFgTLTpB.webp`,import.meta.url).href,yT=new URL(`45_30-DLztmYxz.webp`,import.meta.url).href,bT=new URL(`45_31-CTZVuLJJ.webp`,import.meta.url).href,xT=new URL(`45_32-BnpB4Lu6.webp`,import.meta.url).href,ST=new URL(`45_33-IYTBRyCK.webp`,import.meta.url).href,CT=new URL(`45_34-HjJtO85C.webp`,import.meta.url).href,wT=new URL(`45_37-B5aN_lah.webp`,import.meta.url).href,TT=new URL(`45_40-CdDqaOAS.webp`,import.meta.url).href,ET=new URL(`45_43-B0FRwaL3.webp`,import.meta.url).href,DT=new URL(`45_44-Cgq-8a2w.webp`,import.meta.url).href,OT=new URL(`45_47-CodjcPjX.webp`,import.meta.url).href,kT=new URL(`45_48-B0DuOM_W.webp`,import.meta.url).href,AT=new URL(`45_50-xpVxWNJ6.webp`,import.meta.url).href,jT=new URL(`45_51-B9_qK9Wu.webp`,import.meta.url).href,MT=new URL(`45_52-DESyChLP.webp`,import.meta.url).href,NT=new URL(`45_53-bMrG4gMr.webp`,import.meta.url).href,PT=new URL(`46_28-DLWhK7bT.webp`,import.meta.url).href,FT=new URL(`46_29-B8DCqEFW.webp`,import.meta.url).href,IT=new URL(`46_31-D7Ru5uef.webp`,import.meta.url).href,LT=new URL(`46_32-DViGbfAT.webp`,import.meta.url).href,RT=new URL(`46_33-BTwjeWcL.webp`,import.meta.url).href,zT=new URL(`46_34-Cpd-NpZQ.webp`,import.meta.url).href,BT=new URL(`46_37-DWWzHUt2.webp`,import.meta.url).href,VT=new URL(`46_38-D_5U6fk7.webp`,import.meta.url).href,HT=new URL(`46_39-hev5LNsc.webp`,import.meta.url).href,UT=new URL(`46_40-CbqleJJS.webp`,import.meta.url).href,WT=new URL(`46_43-D5i11Ikg.webp`,import.meta.url).href,GT=new URL(`46_44-Car7VIjx.webp`,import.meta.url).href,KT=new URL(`46_45-D70kvJxI.webp`,import.meta.url).href,qT=new URL(`46_46-uBHLzHHM.webp`,import.meta.url).href,JT=new URL(`46_47-kcPauA6Y.webp`,import.meta.url).href,YT=new URL(`46_48-CSOFcsJp.webp`,import.meta.url).href,XT=new URL(`46_49-SzeA0d9l.webp`,import.meta.url).href,ZT=new URL(`46_50-CrZGk4Gd.webp`,import.meta.url).href,QT=new URL(`46_51-D0wAbRwz.webp`,import.meta.url).href,$T=new URL(`47_29-Ci01zFOu.webp`,import.meta.url).href,eE=new URL(`47_33-Dt_JYbLm.webp`,import.meta.url).href,tE=new URL(`47_34-CVzSkGmZ.webp`,import.meta.url).href,nE=new URL(`47_35-B1lO7_Y3.webp`,import.meta.url).href,rE=new URL(`47_36-DTPauDzj.webp`,import.meta.url).href,iE=new URL(`47_38-BxNnLxZx.webp`,import.meta.url).href,aE=new URL(`47_40-CKPbHm4T.webp`,import.meta.url).href,oE=new URL(`47_41-CUS69yTi.webp`,import.meta.url).href,sE=new URL(`47_42-BxlelWCM.webp`,import.meta.url).href,cE=new URL(`47_43-Dp8xddSk.webp`,import.meta.url).href,lE=new URL(`47_46-lwdgsz8T.webp`,import.meta.url).href,uE=new URL(`47_47-BzcHX8c3.webp`,import.meta.url).href,dE=new URL(`47_48-XsvmSQ0p.webp`,import.meta.url).href,fE=new URL(`47_49-aeSDvWJi.webp`,import.meta.url).href,pE=new URL(`47_50-CEDCh2se.webp`,import.meta.url).href,mE=new URL(`48_34-DHQkxd1L.webp`,import.meta.url).href,hE=new URL(`48_36-C8KZbjwt.webp`,import.meta.url).href,gE=new URL(`48_38-BIjVk1Iv.webp`,import.meta.url).href,_E=new URL(`48_40-Djmo6OcA.webp`,import.meta.url).href,vE=new URL(`48_41-Biigg5ni.webp`,import.meta.url).href,yE=new URL(`48_42-BgrV2lzK.webp`,import.meta.url).href,bE=new URL(`48_49-Cpon1fW7.webp`,import.meta.url).href,xE=new URL(`48_50-BgdpxYJz.webp`,import.meta.url).href,SE=new URL(`48_51-CE5Vpvyo.webp`,import.meta.url).href,CE=new URL(`49_37-B-drRt9I.webp`,import.meta.url).href,wE=new URL(`49_38-aBsdsWdV.webp`,import.meta.url).href,TE=new URL(`49_41-B-4XTBVU.webp`,import.meta.url).href,EE=new URL(`49_49-RKbL3TTo.webp`,import.meta.url).href,DE=new URL(`49_52-DY8nNsU8.webp`,import.meta.url).href,OE=new URL(`50_42-CJYfO8nZ.webp`,import.meta.url).href,kE=new URL(`50_48-BXaxekuM.webp`,import.meta.url).href,AE=new URL(`50_51-BRMKEICJ.webp`,import.meta.url).href,jE=new URL(`50_52-DbttDGE6.webp`,import.meta.url).href,ME=new URL(`50_53-BUBChAoC.webp`,import.meta.url).href,NE=new URL(`51_48-CdScNPNW.webp`,import.meta.url).href,PE=new URL(`51_49-BGCvpqrK.webp`,import.meta.url).href,FE=new URL(`51_50-B-fAkzxk.webp`,import.meta.url).href,IE=new URL(`51_51-4MwCaAh8.webp`,import.meta.url).href,LE=new URL(`51_52-_suGNwor.webp`,import.meta.url).href,RE=new URL(`51_53-ByzKgvBe.webp`,import.meta.url).href,zE=new URL(`52_49-KjPQY93D.webp`,import.meta.url).href,BE=new URL(`52_50-B2S1yeFH.webp`,import.meta.url).href,VE=new URL(`52_51-BIitME0U.webp`,import.meta.url).href,HE=new URL(`52_52-C_Wgc46W.webp`,import.meta.url).href,UE=new URL(`53_49-DI76aqtB.webp`,import.meta.url).href,WE=new URL(`53_50-C2wl-V2g.webp`,import.meta.url).href,GE=new URL(`6_50-B8iXTJOH.webp`,import.meta.url).href,KE=new URL(`8_49-B__PbyL-.webp`,import.meta.url).href,qE=new URL(`8_50-BRopN7cr.webp`,import.meta.url).href,JE=new URL(`8_51-CSQxK90V.webp`,import.meta.url).href,YE=new URL(`9_45-BwOqDmEl.webp`,import.meta.url).href,XE=new URL(`9_50-C6SPewcv.webp`,import.meta.url).href,ZE=new URL(`9_51-TRYrVOwQ.webp`,import.meta.url).href,QE=new URL(`16_8-Bh-_POy4.webp`,import.meta.url).href,$E=new URL(`17_6-dWmVwfTs.webp`,import.meta.url).href,eD=new URL(`7_19-BYCgievS.webp`,import.meta.url).href,tD=new URL(`9_20-H0mci9R-.webp`,import.meta.url).href,nD={sharp:{metres:512,path:`./geo/tiles/`,files:Object.assign({"./geo/tiles/10_15.webp":Ih,"./geo/tiles/10_16.webp":Lh,"./geo/tiles/10_17.webp":Rh,"./geo/tiles/10_18.webp":zh,"./geo/tiles/10_19.webp":Bh,"./geo/tiles/10_20.webp":Vh,"./geo/tiles/10_21.webp":Hh,"./geo/tiles/10_22.webp":Uh,"./geo/tiles/10_23.webp":Wh,"./geo/tiles/10_24.webp":Gh,"./geo/tiles/10_25.webp":Kh,"./geo/tiles/10_26.webp":qh,"./geo/tiles/10_27.webp":Jh,"./geo/tiles/10_28.webp":Yh,"./geo/tiles/10_29.webp":Xh,"./geo/tiles/10_30.webp":Zh,"./geo/tiles/10_31.webp":Qh,"./geo/tiles/11_16.webp":$h,"./geo/tiles/11_17.webp":eg,"./geo/tiles/11_18.webp":tg,"./geo/tiles/11_19.webp":ng,"./geo/tiles/11_20.webp":rg,"./geo/tiles/11_21.webp":ig,"./geo/tiles/11_22.webp":ag,"./geo/tiles/11_23.webp":og,"./geo/tiles/11_24.webp":sg,"./geo/tiles/11_25.webp":cg,"./geo/tiles/11_26.webp":lg,"./geo/tiles/11_27.webp":ug,"./geo/tiles/11_28.webp":dg,"./geo/tiles/11_29.webp":fg,"./geo/tiles/11_30.webp":pg,"./geo/tiles/11_31.webp":mg,"./geo/tiles/12_10.webp":hg,"./geo/tiles/12_16.webp":gg,"./geo/tiles/12_17.webp":_g,"./geo/tiles/12_18.webp":vg,"./geo/tiles/12_19.webp":yg,"./geo/tiles/12_20.webp":bg,"./geo/tiles/12_21.webp":xg,"./geo/tiles/12_22.webp":Sg,"./geo/tiles/12_23.webp":Cg,"./geo/tiles/12_24.webp":wg,"./geo/tiles/12_25.webp":Tg,"./geo/tiles/12_26.webp":Eg,"./geo/tiles/12_27.webp":Dg,"./geo/tiles/12_28.webp":Og,"./geo/tiles/12_29.webp":kg,"./geo/tiles/12_3.webp":Ag,"./geo/tiles/12_30.webp":jg,"./geo/tiles/12_4.webp":Mg,"./geo/tiles/12_9.webp":Ng,"./geo/tiles/13_14.webp":Pg,"./geo/tiles/13_15.webp":Fg,"./geo/tiles/13_16.webp":Ig,"./geo/tiles/13_17.webp":Lg,"./geo/tiles/13_18.webp":Rg,"./geo/tiles/13_19.webp":zg,"./geo/tiles/13_2.webp":Bg,"./geo/tiles/13_20.webp":Vg,"./geo/tiles/13_21.webp":Hg,"./geo/tiles/13_22.webp":Ug,"./geo/tiles/13_23.webp":Wg,"./geo/tiles/13_24.webp":Gg,"./geo/tiles/13_25.webp":Kg,"./geo/tiles/13_26.webp":qg,"./geo/tiles/13_27.webp":Jg,"./geo/tiles/13_28.webp":Yg,"./geo/tiles/13_29.webp":Xg,"./geo/tiles/13_3.webp":Zg,"./geo/tiles/13_31.webp":Qg,"./geo/tiles/13_4.webp":$g,"./geo/tiles/13_5.webp":e_,"./geo/tiles/13_6.webp":t_,"./geo/tiles/13_7.webp":n_,"./geo/tiles/13_8.webp":r_,"./geo/tiles/13_9.webp":i_,"./geo/tiles/14_14.webp":a_,"./geo/tiles/14_15.webp":o_,"./geo/tiles/14_16.webp":s_,"./geo/tiles/14_17.webp":c_,"./geo/tiles/14_18.webp":l_,"./geo/tiles/14_19.webp":u_,"./geo/tiles/14_2.webp":d_,"./geo/tiles/14_20.webp":f_,"./geo/tiles/14_21.webp":p_,"./geo/tiles/14_22.webp":m_,"./geo/tiles/14_23.webp":h_,"./geo/tiles/14_24.webp":g_,"./geo/tiles/14_25.webp":__,"./geo/tiles/14_26.webp":v_,"./geo/tiles/14_27.webp":y_,"./geo/tiles/14_28.webp":b_,"./geo/tiles/14_29.webp":x_,"./geo/tiles/14_3.webp":S_,"./geo/tiles/14_30.webp":C_,"./geo/tiles/14_31.webp":w_,"./geo/tiles/14_4.webp":T_,"./geo/tiles/14_5.webp":E_,"./geo/tiles/14_6.webp":D_,"./geo/tiles/14_7.webp":O_,"./geo/tiles/14_8.webp":k_,"./geo/tiles/14_9.webp":A_,"./geo/tiles/15_1.webp":j_,"./geo/tiles/15_10.webp":M_,"./geo/tiles/15_11.webp":N_,"./geo/tiles/15_12.webp":P_,"./geo/tiles/15_13.webp":F_,"./geo/tiles/15_14.webp":I_,"./geo/tiles/15_15.webp":L_,"./geo/tiles/15_16.webp":R_,"./geo/tiles/15_17.webp":z_,"./geo/tiles/15_18.webp":B_,"./geo/tiles/15_19.webp":V_,"./geo/tiles/15_2.webp":H_,"./geo/tiles/15_20.webp":U_,"./geo/tiles/15_21.webp":W_,"./geo/tiles/15_22.webp":G_,"./geo/tiles/15_23.webp":K_,"./geo/tiles/15_24.webp":q_,"./geo/tiles/15_25.webp":J_,"./geo/tiles/15_26.webp":Y_,"./geo/tiles/15_27.webp":X_,"./geo/tiles/15_28.webp":Z_,"./geo/tiles/15_29.webp":Q_,"./geo/tiles/15_3.webp":$_,"./geo/tiles/15_30.webp":e1,"./geo/tiles/15_4.webp":t1,"./geo/tiles/15_5.webp":n1,"./geo/tiles/15_6.webp":r1,"./geo/tiles/15_7.webp":i1,"./geo/tiles/15_9.webp":a1,"./geo/tiles/16_10.webp":o1,"./geo/tiles/16_11.webp":s1,"./geo/tiles/16_12.webp":c1,"./geo/tiles/16_13.webp":l1,"./geo/tiles/16_14.webp":u1,"./geo/tiles/16_15.webp":d1,"./geo/tiles/16_16.webp":f1,"./geo/tiles/16_17.webp":p1,"./geo/tiles/16_18.webp":m1,"./geo/tiles/16_19.webp":h1,"./geo/tiles/16_20.webp":g1,"./geo/tiles/16_21.webp":_1,"./geo/tiles/16_22.webp":v1,"./geo/tiles/16_23.webp":y1,"./geo/tiles/16_24.webp":b1,"./geo/tiles/16_25.webp":x1,"./geo/tiles/16_26.webp":S1,"./geo/tiles/16_27.webp":C1,"./geo/tiles/16_28.webp":w1,"./geo/tiles/16_29.webp":T1,"./geo/tiles/16_3.webp":E1,"./geo/tiles/16_30.webp":D1,"./geo/tiles/16_31.webp":O1,"./geo/tiles/16_4.webp":k1,"./geo/tiles/16_5.webp":A1,"./geo/tiles/16_6.webp":j1,"./geo/tiles/17_10.webp":M1,"./geo/tiles/17_11.webp":N1,"./geo/tiles/17_12.webp":P1,"./geo/tiles/17_13.webp":F1,"./geo/tiles/17_14.webp":I1,"./geo/tiles/17_15.webp":L1,"./geo/tiles/17_16.webp":R1,"./geo/tiles/17_17.webp":z1,"./geo/tiles/17_18.webp":B1,"./geo/tiles/17_19.webp":V1,"./geo/tiles/17_20.webp":H1,"./geo/tiles/17_21.webp":U1,"./geo/tiles/17_22.webp":W1,"./geo/tiles/17_23.webp":G1,"./geo/tiles/17_24.webp":K1,"./geo/tiles/17_25.webp":q1,"./geo/tiles/17_26.webp":J1,"./geo/tiles/17_27.webp":Y1,"./geo/tiles/17_28.webp":X1,"./geo/tiles/17_29.webp":Z1,"./geo/tiles/17_30.webp":Q1,"./geo/tiles/17_31.webp":$1,"./geo/tiles/17_4.webp":e0,"./geo/tiles/17_5.webp":t0,"./geo/tiles/17_6.webp":n0,"./geo/tiles/17_7.webp":r0,"./geo/tiles/17_8.webp":i0,"./geo/tiles/17_9.webp":a0,"./geo/tiles/18_10.webp":o0,"./geo/tiles/18_12.webp":s0,"./geo/tiles/18_13.webp":c0,"./geo/tiles/18_14.webp":l0,"./geo/tiles/18_15.webp":u0,"./geo/tiles/18_16.webp":d0,"./geo/tiles/18_17.webp":f0,"./geo/tiles/18_18.webp":p0,"./geo/tiles/18_19.webp":m0,"./geo/tiles/18_20.webp":h0,"./geo/tiles/18_21.webp":g0,"./geo/tiles/18_22.webp":_0,"./geo/tiles/18_23.webp":v0,"./geo/tiles/18_24.webp":y0,"./geo/tiles/18_25.webp":b0,"./geo/tiles/18_26.webp":x0,"./geo/tiles/18_27.webp":S0,"./geo/tiles/18_28.webp":C0,"./geo/tiles/18_29.webp":w0,"./geo/tiles/18_30.webp":T0,"./geo/tiles/18_5.webp":E0,"./geo/tiles/18_6.webp":D0,"./geo/tiles/18_7.webp":O0,"./geo/tiles/18_8.webp":k0,"./geo/tiles/18_9.webp":A0,"./geo/tiles/19_10.webp":j0,"./geo/tiles/19_11.webp":M0,"./geo/tiles/19_12.webp":N0,"./geo/tiles/19_13.webp":P0,"./geo/tiles/19_14.webp":F0,"./geo/tiles/19_15.webp":I0,"./geo/tiles/19_16.webp":L0,"./geo/tiles/19_17.webp":R0,"./geo/tiles/19_18.webp":z0,"./geo/tiles/19_19.webp":B0,"./geo/tiles/19_20.webp":V0,"./geo/tiles/19_21.webp":H0,"./geo/tiles/19_22.webp":U0,"./geo/tiles/19_23.webp":W0,"./geo/tiles/19_24.webp":G0,"./geo/tiles/19_25.webp":K0,"./geo/tiles/19_26.webp":q0,"./geo/tiles/19_27.webp":J0,"./geo/tiles/19_28.webp":Y0,"./geo/tiles/19_29.webp":X0,"./geo/tiles/19_30.webp":Z0,"./geo/tiles/19_7.webp":Q0,"./geo/tiles/19_8.webp":$0,"./geo/tiles/19_9.webp":ev,"./geo/tiles/1_27.webp":tv,"./geo/tiles/1_28.webp":nv,"./geo/tiles/1_37.webp":rv,"./geo/tiles/1_38.webp":iv,"./geo/tiles/1_39.webp":av,"./geo/tiles/20_10.webp":ov,"./geo/tiles/20_11.webp":sv,"./geo/tiles/20_12.webp":cv,"./geo/tiles/20_13.webp":lv,"./geo/tiles/20_14.webp":uv,"./geo/tiles/20_15.webp":dv,"./geo/tiles/20_16.webp":fv,"./geo/tiles/20_17.webp":pv,"./geo/tiles/20_18.webp":mv,"./geo/tiles/20_19.webp":hv,"./geo/tiles/20_20.webp":gv,"./geo/tiles/20_21.webp":_v,"./geo/tiles/20_22.webp":vv,"./geo/tiles/20_23.webp":yv,"./geo/tiles/20_24.webp":bv,"./geo/tiles/20_25.webp":xv,"./geo/tiles/20_26.webp":Sv,"./geo/tiles/20_27.webp":Cv,"./geo/tiles/20_28.webp":wv,"./geo/tiles/20_29.webp":Tv,"./geo/tiles/20_7.webp":Ev,"./geo/tiles/20_8.webp":Dv,"./geo/tiles/20_9.webp":Ov,"./geo/tiles/21_13.webp":kv,"./geo/tiles/21_14.webp":Av,"./geo/tiles/21_15.webp":jv,"./geo/tiles/21_16.webp":Mv,"./geo/tiles/21_17.webp":Nv,"./geo/tiles/21_18.webp":Pv,"./geo/tiles/21_19.webp":Fv,"./geo/tiles/21_20.webp":Iv,"./geo/tiles/21_21.webp":Lv,"./geo/tiles/21_22.webp":Rv,"./geo/tiles/21_23.webp":zv,"./geo/tiles/21_24.webp":Bv,"./geo/tiles/21_25.webp":Vv,"./geo/tiles/21_26.webp":Hv,"./geo/tiles/21_27.webp":Uv,"./geo/tiles/21_28.webp":Wv,"./geo/tiles/21_29.webp":Gv,"./geo/tiles/21_9.webp":Kv,"./geo/tiles/22_13.webp":qv,"./geo/tiles/22_14.webp":Jv,"./geo/tiles/22_15.webp":Yv,"./geo/tiles/22_16.webp":Xv,"./geo/tiles/22_17.webp":Zv,"./geo/tiles/22_18.webp":Qv,"./geo/tiles/22_19.webp":$v,"./geo/tiles/22_20.webp":ey,"./geo/tiles/22_21.webp":ty,"./geo/tiles/22_22.webp":ny,"./geo/tiles/22_23.webp":ry,"./geo/tiles/22_24.webp":iy,"./geo/tiles/22_25.webp":ay,"./geo/tiles/22_26.webp":oy,"./geo/tiles/22_27.webp":sy,"./geo/tiles/22_28.webp":cy,"./geo/tiles/22_29.webp":ly,"./geo/tiles/23_14.webp":uy,"./geo/tiles/23_15.webp":dy,"./geo/tiles/23_16.webp":fy,"./geo/tiles/23_17.webp":py,"./geo/tiles/23_18.webp":my,"./geo/tiles/23_19.webp":hy,"./geo/tiles/23_20.webp":gy,"./geo/tiles/23_21.webp":_y,"./geo/tiles/23_22.webp":vy,"./geo/tiles/23_23.webp":yy,"./geo/tiles/23_24.webp":by,"./geo/tiles/23_25.webp":xy,"./geo/tiles/23_26.webp":Sy,"./geo/tiles/23_27.webp":Cy,"./geo/tiles/23_28.webp":wy,"./geo/tiles/24_16.webp":Ty,"./geo/tiles/24_17.webp":Ey,"./geo/tiles/24_18.webp":Dy,"./geo/tiles/24_19.webp":Oy,"./geo/tiles/24_20.webp":ky,"./geo/tiles/24_21.webp":Ay,"./geo/tiles/24_24.webp":jy,"./geo/tiles/24_25.webp":My,"./geo/tiles/24_26.webp":Ny,"./geo/tiles/24_27.webp":Py,"./geo/tiles/24_28.webp":Fy,"./geo/tiles/24_29.webp":Iy,"./geo/tiles/24_33.webp":Ly,"./geo/tiles/25_18.webp":Ry,"./geo/tiles/25_19.webp":zy,"./geo/tiles/25_20.webp":By,"./geo/tiles/25_21.webp":Vy,"./geo/tiles/25_23.webp":Hy,"./geo/tiles/25_24.webp":Uy,"./geo/tiles/25_25.webp":Wy,"./geo/tiles/25_26.webp":Gy,"./geo/tiles/25_27.webp":Ky,"./geo/tiles/25_29.webp":qy,"./geo/tiles/26_21.webp":Jy,"./geo/tiles/26_23.webp":Yy,"./geo/tiles/26_24.webp":Xy,"./geo/tiles/26_25.webp":Zy,"./geo/tiles/26_26.webp":Qy,"./geo/tiles/26_31.webp":$y,"./geo/tiles/26_32.webp":e2,"./geo/tiles/27_24.webp":t2,"./geo/tiles/27_25.webp":n2,"./geo/tiles/2_24.webp":r2,"./geo/tiles/2_25.webp":i2,"./geo/tiles/2_26.webp":a2,"./geo/tiles/2_27.webp":o2,"./geo/tiles/2_28.webp":s2,"./geo/tiles/2_29.webp":c2,"./geo/tiles/2_36.webp":l2,"./geo/tiles/2_37.webp":u2,"./geo/tiles/2_38.webp":d2,"./geo/tiles/2_39.webp":f2,"./geo/tiles/3_21.webp":p2,"./geo/tiles/3_22.webp":m2,"./geo/tiles/3_23.webp":h2,"./geo/tiles/3_24.webp":g2,"./geo/tiles/3_25.webp":_2,"./geo/tiles/3_26.webp":v2,"./geo/tiles/3_27.webp":y2,"./geo/tiles/3_28.webp":b2,"./geo/tiles/3_29.webp":x2,"./geo/tiles/3_35.webp":S2,"./geo/tiles/3_36.webp":C2,"./geo/tiles/3_37.webp":w2,"./geo/tiles/3_38.webp":T2,"./geo/tiles/3_39.webp":E2,"./geo/tiles/4_22.webp":D2,"./geo/tiles/4_23.webp":O2,"./geo/tiles/4_24.webp":k2,"./geo/tiles/4_25.webp":A2,"./geo/tiles/4_26.webp":j2,"./geo/tiles/4_27.webp":M2,"./geo/tiles/4_28.webp":N2,"./geo/tiles/4_29.webp":P2,"./geo/tiles/4_35.webp":F2,"./geo/tiles/4_36.webp":I2,"./geo/tiles/5_22.webp":L2,"./geo/tiles/5_23.webp":R2,"./geo/tiles/5_24.webp":z2,"./geo/tiles/5_25.webp":B2,"./geo/tiles/5_26.webp":V2,"./geo/tiles/5_27.webp":H2,"./geo/tiles/5_28.webp":U2,"./geo/tiles/5_29.webp":W2,"./geo/tiles/5_30.webp":G2,"./geo/tiles/5_31.webp":K2,"./geo/tiles/6_18.webp":q2,"./geo/tiles/6_19.webp":J2,"./geo/tiles/6_21.webp":Y2,"./geo/tiles/6_22.webp":X2,"./geo/tiles/6_23.webp":Z2,"./geo/tiles/6_24.webp":Q2,"./geo/tiles/6_25.webp":$2,"./geo/tiles/6_26.webp":e4,"./geo/tiles/6_27.webp":t4,"./geo/tiles/6_28.webp":n4,"./geo/tiles/6_29.webp":r4,"./geo/tiles/6_30.webp":i4,"./geo/tiles/7_17.webp":a4,"./geo/tiles/7_18.webp":o4,"./geo/tiles/7_19.webp":s4,"./geo/tiles/7_20.webp":c4,"./geo/tiles/7_21.webp":l4,"./geo/tiles/7_22.webp":u4,"./geo/tiles/7_23.webp":d4,"./geo/tiles/7_24.webp":f4,"./geo/tiles/7_25.webp":p4,"./geo/tiles/7_26.webp":m4,"./geo/tiles/7_27.webp":h4,"./geo/tiles/7_28.webp":g4,"./geo/tiles/8_17.webp":_4,"./geo/tiles/8_18.webp":v4,"./geo/tiles/8_19.webp":y4,"./geo/tiles/8_20.webp":b4,"./geo/tiles/8_21.webp":x4,"./geo/tiles/8_22.webp":S4,"./geo/tiles/8_23.webp":C4,"./geo/tiles/8_24.webp":w4,"./geo/tiles/8_25.webp":T4,"./geo/tiles/8_26.webp":E4,"./geo/tiles/8_27.webp":D4,"./geo/tiles/8_28.webp":O4,"./geo/tiles/9_16.webp":k4,"./geo/tiles/9_17.webp":A4,"./geo/tiles/9_18.webp":j4,"./geo/tiles/9_19.webp":M4,"./geo/tiles/9_20.webp":N4,"./geo/tiles/9_21.webp":P4,"./geo/tiles/9_22.webp":F4,"./geo/tiles/9_23.webp":I4,"./geo/tiles/9_24.webp":L4,"./geo/tiles/9_25.webp":R4,"./geo/tiles/9_26.webp":z4,"./geo/tiles/9_27.webp":B4,"./geo/tiles/9_28.webp":V4,"./geo/tiles/9_29.webp":H4,"./geo/tiles/9_31.webp":U4})},close:{metres:256,path:`./geo/close/`,files:Object.assign({"./geo/close/10_44.webp":W4,"./geo/close/10_45.webp":G4,"./geo/close/10_50.webp":K4,"./geo/close/10_51.webp":q4,"./geo/close/10_55.webp":J4,"./geo/close/10_56.webp":Y4,"./geo/close/10_57.webp":X4,"./geo/close/11_44.webp":Z4,"./geo/close/11_45.webp":Q4,"./geo/close/11_51.webp":$4,"./geo/close/11_54.webp":e3,"./geo/close/11_55.webp":t3,"./geo/close/11_56.webp":n3,"./geo/close/11_60.webp":r3,"./geo/close/12_44.webp":i3,"./geo/close/12_45.webp":a3,"./geo/close/12_46.webp":o3,"./geo/close/12_47.webp":s3,"./geo/close/12_48.webp":c3,"./geo/close/12_53.webp":l3,"./geo/close/12_54.webp":u3,"./geo/close/12_55.webp":d3,"./geo/close/12_56.webp":f3,"./geo/close/13_43.webp":p3,"./geo/close/13_44.webp":m3,"./geo/close/13_45.webp":h3,"./geo/close/13_47.webp":g3,"./geo/close/13_48.webp":_3,"./geo/close/13_49.webp":v3,"./geo/close/13_53.webp":y3,"./geo/close/13_54.webp":b3,"./geo/close/13_55.webp":x3,"./geo/close/13_56.webp":S3,"./geo/close/13_57.webp":C3,"./geo/close/14_40.webp":w3,"./geo/close/14_41.webp":T3,"./geo/close/14_42.webp":E3,"./geo/close/14_43.webp":D3,"./geo/close/14_44.webp":O3,"./geo/close/14_46.webp":k3,"./geo/close/14_47.webp":A3,"./geo/close/14_48.webp":j3,"./geo/close/14_49.webp":M3,"./geo/close/14_53.webp":N3,"./geo/close/14_54.webp":P3,"./geo/close/14_55.webp":F3,"./geo/close/14_56.webp":I3,"./geo/close/14_57.webp":L3,"./geo/close/15_37.webp":R3,"./geo/close/15_39.webp":z3,"./geo/close/15_40.webp":B3,"./geo/close/15_41.webp":V3,"./geo/close/15_42.webp":H3,"./geo/close/15_44.webp":U3,"./geo/close/15_45.webp":W3,"./geo/close/15_46.webp":G3,"./geo/close/15_49.webp":K3,"./geo/close/15_50.webp":q3,"./geo/close/15_51.webp":J3,"./geo/close/15_52.webp":Y3,"./geo/close/15_53.webp":X3,"./geo/close/15_54.webp":Z3,"./geo/close/15_55.webp":Q3,"./geo/close/15_56.webp":$3,"./geo/close/16_36.webp":e6,"./geo/close/16_37.webp":t6,"./geo/close/16_38.webp":n6,"./geo/close/16_39.webp":r6,"./geo/close/16_40.webp":i6,"./geo/close/16_41.webp":a6,"./geo/close/16_49.webp":o6,"./geo/close/16_50.webp":s6,"./geo/close/16_51.webp":c6,"./geo/close/16_52.webp":l6,"./geo/close/16_53.webp":u6,"./geo/close/16_56.webp":d6,"./geo/close/17_35.webp":f6,"./geo/close/17_36.webp":p6,"./geo/close/17_39.webp":m6,"./geo/close/17_40.webp":h6,"./geo/close/17_49.webp":g6,"./geo/close/17_51.webp":_6,"./geo/close/17_52.webp":v6,"./geo/close/17_54.webp":y6,"./geo/close/17_55.webp":b6,"./geo/close/17_57.webp":x6,"./geo/close/18_34.webp":S6,"./geo/close/18_35.webp":C6,"./geo/close/18_39.webp":w6,"./geo/close/18_40.webp":T6,"./geo/close/18_55.webp":E6,"./geo/close/18_56.webp":D6,"./geo/close/18_57.webp":O6,"./geo/close/19_34.webp":k6,"./geo/close/19_35.webp":A6,"./geo/close/19_38.webp":j6,"./geo/close/19_39.webp":M6,"./geo/close/19_40.webp":N6,"./geo/close/19_41.webp":P6,"./geo/close/19_48.webp":F6,"./geo/close/19_53.webp":I6,"./geo/close/19_54.webp":L6,"./geo/close/19_55.webp":R6,"./geo/close/19_56.webp":z6,"./geo/close/19_57.webp":B6,"./geo/close/19_58.webp":V6,"./geo/close/20_34.webp":H6,"./geo/close/20_35.webp":U6,"./geo/close/20_36.webp":W6,"./geo/close/20_37.webp":G6,"./geo/close/20_38.webp":K6,"./geo/close/20_39.webp":q6,"./geo/close/20_40.webp":J6,"./geo/close/20_41.webp":Y6,"./geo/close/20_54.webp":X6,"./geo/close/20_55.webp":Z6,"./geo/close/20_56.webp":Q6,"./geo/close/20_57.webp":$6,"./geo/close/20_58.webp":eb,"./geo/close/20_59.webp":tb,"./geo/close/21_32.webp":nb,"./geo/close/21_33.webp":rb,"./geo/close/21_34.webp":ib,"./geo/close/21_35.webp":ab,"./geo/close/21_36.webp":ob,"./geo/close/21_37.webp":sb,"./geo/close/21_38.webp":cb,"./geo/close/21_39.webp":lb,"./geo/close/21_40.webp":ub,"./geo/close/21_54.webp":db,"./geo/close/21_56.webp":fb,"./geo/close/21_57.webp":pb,"./geo/close/21_59.webp":mb,"./geo/close/21_60.webp":hb,"./geo/close/22_35.webp":gb,"./geo/close/22_36.webp":_b,"./geo/close/22_37.webp":vb,"./geo/close/22_38.webp":yb,"./geo/close/22_39.webp":bb,"./geo/close/22_40.webp":xb,"./geo/close/22_55.webp":Sb,"./geo/close/22_60.webp":Cb,"./geo/close/22_61.webp":wb,"./geo/close/23_35.webp":Tb,"./geo/close/23_37.webp":Eb,"./geo/close/23_38.webp":Db,"./geo/close/23_39.webp":Ob,"./geo/close/23_41.webp":kb,"./geo/close/23_44.webp":Ab,"./geo/close/23_45.webp":jb,"./geo/close/23_55.webp":Mb,"./geo/close/23_56.webp":Nb,"./geo/close/24_33.webp":Pb,"./geo/close/24_34.webp":Fb,"./geo/close/24_35.webp":Ib,"./geo/close/24_37.webp":Lb,"./geo/close/24_38.webp":Rb,"./geo/close/24_46.webp":zb,"./geo/close/24_53.webp":Bb,"./geo/close/24_54.webp":Vb,"./geo/close/24_55.webp":Hb,"./geo/close/24_56.webp":Ub,"./geo/close/24_57.webp":Wb,"./geo/close/25_32.webp":Gb,"./geo/close/25_33.webp":Kb,"./geo/close/25_34.webp":qb,"./geo/close/25_35.webp":Jb,"./geo/close/25_36.webp":Yb,"./geo/close/25_53.webp":Xb,"./geo/close/25_54.webp":Zb,"./geo/close/25_55.webp":Qb,"./geo/close/25_56.webp":$b,"./geo/close/26_10.webp":e8,"./geo/close/26_17.webp":t8,"./geo/close/26_19.webp":n8,"./geo/close/26_31.webp":r8,"./geo/close/26_32.webp":i8,"./geo/close/26_33.webp":a8,"./geo/close/26_34.webp":o8,"./geo/close/26_35.webp":s8,"./geo/close/26_37.webp":c8,"./geo/close/26_40.webp":l8,"./geo/close/26_41.webp":u8,"./geo/close/26_42.webp":d8,"./geo/close/26_51.webp":f8,"./geo/close/26_52.webp":p8,"./geo/close/26_53.webp":m8,"./geo/close/26_54.webp":h8,"./geo/close/26_55.webp":g8,"./geo/close/26_6.webp":_8,"./geo/close/26_7.webp":v8,"./geo/close/26_8.webp":y8,"./geo/close/26_9.webp":b8,"./geo/close/27_10.webp":x8,"./geo/close/27_11.webp":S8,"./geo/close/27_12.webp":C8,"./geo/close/27_16.webp":w8,"./geo/close/27_17.webp":T8,"./geo/close/27_31.webp":E8,"./geo/close/27_32.webp":D8,"./geo/close/27_33.webp":O8,"./geo/close/27_34.webp":k8,"./geo/close/27_35.webp":A8,"./geo/close/27_36.webp":j8,"./geo/close/27_37.webp":M8,"./geo/close/27_41.webp":N8,"./geo/close/27_42.webp":P8,"./geo/close/27_50.webp":F8,"./geo/close/27_51.webp":I8,"./geo/close/27_52.webp":L8,"./geo/close/27_53.webp":R8,"./geo/close/27_54.webp":z8,"./geo/close/27_55.webp":B8,"./geo/close/27_56.webp":V8,"./geo/close/27_6.webp":H8,"./geo/close/27_7.webp":U8,"./geo/close/27_8.webp":W8,"./geo/close/27_9.webp":G8,"./geo/close/28_10.webp":K8,"./geo/close/28_11.webp":q8,"./geo/close/28_12.webp":J8,"./geo/close/28_13.webp":Y8,"./geo/close/28_15.webp":X8,"./geo/close/28_16.webp":Z8,"./geo/close/28_31.webp":Q8,"./geo/close/28_32.webp":$8,"./geo/close/28_33.webp":ex,"./geo/close/28_34.webp":tx,"./geo/close/28_35.webp":nx,"./geo/close/28_36.webp":rx,"./geo/close/28_37.webp":ix,"./geo/close/28_50.webp":ax,"./geo/close/28_51.webp":ox,"./geo/close/28_52.webp":sx,"./geo/close/28_53.webp":cx,"./geo/close/28_54.webp":lx,"./geo/close/28_55.webp":ux,"./geo/close/28_56.webp":dx,"./geo/close/28_57.webp":fx,"./geo/close/28_58.webp":px,"./geo/close/28_6.webp":mx,"./geo/close/28_7.webp":hx,"./geo/close/28_8.webp":gx,"./geo/close/28_9.webp":_x,"./geo/close/29_10.webp":vx,"./geo/close/29_11.webp":yx,"./geo/close/29_12.webp":bx,"./geo/close/29_13.webp":xx,"./geo/close/29_14.webp":Sx,"./geo/close/29_15.webp":Cx,"./geo/close/29_19.webp":wx,"./geo/close/29_30.webp":Tx,"./geo/close/29_31.webp":Ex,"./geo/close/29_32.webp":Dx,"./geo/close/29_33.webp":Ox,"./geo/close/29_34.webp":kx,"./geo/close/29_35.webp":Ax,"./geo/close/29_36.webp":jx,"./geo/close/29_37.webp":Mx,"./geo/close/29_4.webp":Nx,"./geo/close/29_5.webp":Px,"./geo/close/29_50.webp":Fx,"./geo/close/29_51.webp":Ix,"./geo/close/29_52.webp":Lx,"./geo/close/29_53.webp":Rx,"./geo/close/29_54.webp":zx,"./geo/close/29_55.webp":Bx,"./geo/close/29_56.webp":Vx,"./geo/close/29_59.webp":Hx,"./geo/close/29_7.webp":Ux,"./geo/close/29_8.webp":Wx,"./geo/close/29_9.webp":Gx,"./geo/close/30_10.webp":Kx,"./geo/close/30_11.webp":qx,"./geo/close/30_13.webp":Jx,"./geo/close/30_19.webp":Yx,"./geo/close/30_20.webp":Xx,"./geo/close/30_21.webp":Zx,"./geo/close/30_27.webp":Qx,"./geo/close/30_28.webp":$x,"./geo/close/30_29.webp":e5,"./geo/close/30_30.webp":t5,"./geo/close/30_31.webp":n5,"./geo/close/30_34.webp":r5,"./geo/close/30_35.webp":i5,"./geo/close/30_36.webp":a5,"./geo/close/30_37.webp":o5,"./geo/close/30_4.webp":s5,"./geo/close/30_49.webp":c5,"./geo/close/30_5.webp":l5,"./geo/close/30_50.webp":u5,"./geo/close/30_51.webp":d5,"./geo/close/30_52.webp":f5,"./geo/close/30_54.webp":p5,"./geo/close/30_6.webp":m5,"./geo/close/31_10.webp":h5,"./geo/close/31_11.webp":g5,"./geo/close/31_12.webp":_5,"./geo/close/31_13.webp":v5,"./geo/close/31_20.webp":y5,"./geo/close/31_21.webp":b5,"./geo/close/31_22.webp":x5,"./geo/close/31_23.webp":S5,"./geo/close/31_24.webp":C5,"./geo/close/31_25.webp":w5,"./geo/close/31_26.webp":T5,"./geo/close/31_27.webp":E5,"./geo/close/31_28.webp":D5,"./geo/close/31_30.webp":O5,"./geo/close/31_31.webp":k5,"./geo/close/31_35.webp":A5,"./geo/close/31_36.webp":j5,"./geo/close/31_37.webp":M5,"./geo/close/31_41.webp":N5,"./geo/close/31_48.webp":P5,"./geo/close/31_49.webp":F5,"./geo/close/31_5.webp":I5,"./geo/close/31_50.webp":L5,"./geo/close/31_59.webp":R5,"./geo/close/31_6.webp":z5,"./geo/close/31_60.webp":B5,"./geo/close/31_61.webp":V5,"./geo/close/31_9.webp":H5,"./geo/close/32_10.webp":U5,"./geo/close/32_11.webp":W5,"./geo/close/32_22.webp":G5,"./geo/close/32_23.webp":K5,"./geo/close/32_24.webp":q5,"./geo/close/32_25.webp":J5,"./geo/close/32_26.webp":Y5,"./geo/close/32_27.webp":X5,"./geo/close/32_30.webp":Z5,"./geo/close/32_31.webp":Q5,"./geo/close/32_39.webp":$5,"./geo/close/32_40.webp":e7,"./geo/close/32_41.webp":t7,"./geo/close/32_42.webp":n7,"./geo/close/32_43.webp":r7,"./geo/close/32_51.webp":i7,"./geo/close/32_59.webp":a7,"./geo/close/32_60.webp":o7,"./geo/close/32_61.webp":s7,"./geo/close/32_8.webp":c7,"./geo/close/32_9.webp":l7,"./geo/close/33_11.webp":u7,"./geo/close/33_25.webp":d7,"./geo/close/33_37.webp":f7,"./geo/close/33_38.webp":p7,"./geo/close/33_39.webp":m7,"./geo/close/33_40.webp":h7,"./geo/close/33_41.webp":g7,"./geo/close/33_42.webp":_7,"./geo/close/33_43.webp":v7,"./geo/close/33_44.webp":y7,"./geo/close/33_46.webp":b7,"./geo/close/33_47.webp":x7,"./geo/close/33_50.webp":S7,"./geo/close/33_51.webp":C7,"./geo/close/33_52.webp":w7,"./geo/close/33_56.webp":T7,"./geo/close/33_57.webp":E7,"./geo/close/33_58.webp":D7,"./geo/close/33_60.webp":O7,"./geo/close/33_61.webp":k7,"./geo/close/33_62.webp":A7,"./geo/close/33_9.webp":j7,"./geo/close/34_10.webp":M7,"./geo/close/34_11.webp":N7,"./geo/close/34_13.webp":P7,"./geo/close/34_14.webp":F7,"./geo/close/34_37.webp":I7,"./geo/close/34_38.webp":L7,"./geo/close/34_39.webp":R7,"./geo/close/34_40.webp":z7,"./geo/close/34_41.webp":B7,"./geo/close/34_42.webp":V7,"./geo/close/34_46.webp":H7,"./geo/close/34_47.webp":U7,"./geo/close/34_48.webp":W7,"./geo/close/34_49.webp":G7,"./geo/close/34_50.webp":K7,"./geo/close/34_51.webp":q7,"./geo/close/34_52.webp":J7,"./geo/close/34_56.webp":Y7,"./geo/close/34_57.webp":X7,"./geo/close/34_58.webp":Z7,"./geo/close/34_59.webp":Q7,"./geo/close/34_60.webp":$7,"./geo/close/34_9.webp":e9,"./geo/close/35_12.webp":t9,"./geo/close/35_13.webp":n9,"./geo/close/35_14.webp":r9,"./geo/close/35_15.webp":i9,"./geo/close/35_16.webp":a9,"./geo/close/35_17.webp":o9,"./geo/close/35_18.webp":s9,"./geo/close/35_37.webp":c9,"./geo/close/35_38.webp":l9,"./geo/close/35_39.webp":u9,"./geo/close/35_40.webp":d9,"./geo/close/35_41.webp":f9,"./geo/close/35_42.webp":p9,"./geo/close/35_46.webp":m9,"./geo/close/35_47.webp":h9,"./geo/close/35_48.webp":g9,"./geo/close/35_49.webp":_9,"./geo/close/35_50.webp":v9,"./geo/close/35_51.webp":y9,"./geo/close/35_53.webp":b9,"./geo/close/35_54.webp":x9,"./geo/close/35_55.webp":S9,"./geo/close/35_57.webp":C9,"./geo/close/35_58.webp":w9,"./geo/close/35_59.webp":T9,"./geo/close/36_12.webp":E9,"./geo/close/36_13.webp":D9,"./geo/close/36_38.webp":O9,"./geo/close/36_39.webp":k9,"./geo/close/36_40.webp":A9,"./geo/close/36_41.webp":j9,"./geo/close/36_42.webp":M9,"./geo/close/36_46.webp":N9,"./geo/close/36_47.webp":P9,"./geo/close/36_48.webp":F9,"./geo/close/36_49.webp":I9,"./geo/close/36_50.webp":L9,"./geo/close/36_51.webp":R9,"./geo/close/36_52.webp":z9,"./geo/close/36_53.webp":B9,"./geo/close/36_58.webp":V9,"./geo/close/36_59.webp":H9,"./geo/close/37_35.webp":U9,"./geo/close/37_38.webp":W9,"./geo/close/37_39.webp":G9,"./geo/close/37_40.webp":K9,"./geo/close/37_41.webp":q9,"./geo/close/37_42.webp":J9,"./geo/close/37_43.webp":Y9,"./geo/close/37_46.webp":X9,"./geo/close/37_48.webp":Z9,"./geo/close/37_49.webp":Q9,"./geo/close/37_50.webp":$9,"./geo/close/37_51.webp":eS,"./geo/close/37_52.webp":tS,"./geo/close/37_53.webp":nS,"./geo/close/37_54.webp":rS,"./geo/close/37_57.webp":iS,"./geo/close/37_58.webp":aS,"./geo/close/37_59.webp":oS,"./geo/close/38_17.webp":sS,"./geo/close/38_18.webp":cS,"./geo/close/38_19.webp":lS,"./geo/close/38_24.webp":uS,"./geo/close/38_32.webp":dS,"./geo/close/38_33.webp":fS,"./geo/close/38_34.webp":pS,"./geo/close/38_35.webp":mS,"./geo/close/38_38.webp":hS,"./geo/close/38_39.webp":gS,"./geo/close/38_40.webp":_S,"./geo/close/38_41.webp":vS,"./geo/close/38_42.webp":yS,"./geo/close/38_45.webp":bS,"./geo/close/38_46.webp":xS,"./geo/close/38_47.webp":SS,"./geo/close/38_48.webp":CS,"./geo/close/38_49.webp":wS,"./geo/close/38_51.webp":TS,"./geo/close/38_52.webp":ES,"./geo/close/38_53.webp":DS,"./geo/close/38_56.webp":OS,"./geo/close/38_57.webp":kS,"./geo/close/38_58.webp":AS,"./geo/close/38_59.webp":jS,"./geo/close/39_16.webp":MS,"./geo/close/39_17.webp":NS,"./geo/close/39_18.webp":PS,"./geo/close/39_19.webp":FS,"./geo/close/39_21.webp":IS,"./geo/close/39_22.webp":LS,"./geo/close/39_23.webp":RS,"./geo/close/39_24.webp":zS,"./geo/close/39_25.webp":BS,"./geo/close/39_26.webp":VS,"./geo/close/39_30.webp":HS,"./geo/close/39_32.webp":US,"./geo/close/39_33.webp":WS,"./geo/close/39_34.webp":GS,"./geo/close/39_39.webp":KS,"./geo/close/39_40.webp":qS,"./geo/close/39_41.webp":JS,"./geo/close/39_42.webp":YS,"./geo/close/39_46.webp":XS,"./geo/close/39_47.webp":ZS,"./geo/close/39_49.webp":QS,"./geo/close/39_51.webp":$S,"./geo/close/39_52.webp":eC,"./geo/close/39_55.webp":tC,"./geo/close/39_56.webp":nC,"./geo/close/39_57.webp":rC,"./geo/close/39_58.webp":iC,"./geo/close/40_17.webp":aC,"./geo/close/40_18.webp":oC,"./geo/close/40_19.webp":sC,"./geo/close/40_20.webp":cC,"./geo/close/40_21.webp":lC,"./geo/close/40_23.webp":uC,"./geo/close/40_24.webp":dC,"./geo/close/40_25.webp":fC,"./geo/close/40_26.webp":pC,"./geo/close/40_27.webp":mC,"./geo/close/40_30.webp":hC,"./geo/close/40_31.webp":gC,"./geo/close/40_32.webp":_C,"./geo/close/40_33.webp":vC,"./geo/close/40_34.webp":yC,"./geo/close/40_39.webp":bC,"./geo/close/40_40.webp":xC,"./geo/close/40_41.webp":SC,"./geo/close/40_42.webp":CC,"./geo/close/40_45.webp":wC,"./geo/close/40_46.webp":TC,"./geo/close/40_47.webp":EC,"./geo/close/40_49.webp":DC,"./geo/close/40_50.webp":OC,"./geo/close/40_51.webp":kC,"./geo/close/40_52.webp":AC,"./geo/close/41_17.webp":jC,"./geo/close/41_18.webp":MC,"./geo/close/41_19.webp":NC,"./geo/close/41_26.webp":PC,"./geo/close/41_27.webp":FC,"./geo/close/41_31.webp":IC,"./geo/close/41_32.webp":LC,"./geo/close/41_33.webp":RC,"./geo/close/41_34.webp":zC,"./geo/close/41_35.webp":BC,"./geo/close/41_39.webp":VC,"./geo/close/41_40.webp":HC,"./geo/close/41_41.webp":UC,"./geo/close/41_42.webp":WC,"./geo/close/41_43.webp":GC,"./geo/close/41_44.webp":KC,"./geo/close/41_45.webp":qC,"./geo/close/41_47.webp":JC,"./geo/close/41_48.webp":YC,"./geo/close/41_49.webp":XC,"./geo/close/41_50.webp":ZC,"./geo/close/41_51.webp":QC,"./geo/close/41_55.webp":$C,"./geo/close/41_56.webp":ew,"./geo/close/41_57.webp":tw,"./geo/close/42_19.webp":nw,"./geo/close/42_28.webp":rw,"./geo/close/42_29.webp":iw,"./geo/close/42_31.webp":aw,"./geo/close/42_32.webp":ow,"./geo/close/42_33.webp":sw,"./geo/close/42_34.webp":cw,"./geo/close/42_35.webp":lw,"./geo/close/42_37.webp":uw,"./geo/close/42_38.webp":dw,"./geo/close/42_39.webp":fw,"./geo/close/42_40.webp":pw,"./geo/close/42_41.webp":mw,"./geo/close/42_42.webp":hw,"./geo/close/42_43.webp":gw,"./geo/close/42_44.webp":_w,"./geo/close/42_48.webp":vw,"./geo/close/42_49.webp":yw,"./geo/close/42_50.webp":bw,"./geo/close/42_51.webp":xw,"./geo/close/42_52.webp":Sw,"./geo/close/42_55.webp":Cw,"./geo/close/42_56.webp":ww,"./geo/close/43_19.webp":Tw,"./geo/close/43_28.webp":Ew,"./geo/close/43_29.webp":Dw,"./geo/close/43_30.webp":Ow,"./geo/close/43_31.webp":kw,"./geo/close/43_32.webp":Aw,"./geo/close/43_33.webp":jw,"./geo/close/43_34.webp":Mw,"./geo/close/43_35.webp":Nw,"./geo/close/43_37.webp":Pw,"./geo/close/43_38.webp":Fw,"./geo/close/43_39.webp":Iw,"./geo/close/43_40.webp":Lw,"./geo/close/43_41.webp":Rw,"./geo/close/43_42.webp":zw,"./geo/close/43_43.webp":Bw,"./geo/close/43_50.webp":Vw,"./geo/close/43_51.webp":Hw,"./geo/close/43_55.webp":Uw,"./geo/close/43_56.webp":Ww,"./geo/close/44_27.webp":Gw,"./geo/close/44_28.webp":Kw,"./geo/close/44_29.webp":qw,"./geo/close/44_30.webp":Jw,"./geo/close/44_31.webp":Yw,"./geo/close/44_32.webp":Xw,"./geo/close/44_33.webp":Zw,"./geo/close/44_34.webp":Qw,"./geo/close/44_36.webp":$w,"./geo/close/44_37.webp":eT,"./geo/close/44_38.webp":tT,"./geo/close/44_39.webp":nT,"./geo/close/44_40.webp":rT,"./geo/close/44_41.webp":iT,"./geo/close/44_43.webp":aT,"./geo/close/44_44.webp":oT,"./geo/close/44_47.webp":sT,"./geo/close/44_48.webp":cT,"./geo/close/44_50.webp":lT,"./geo/close/44_51.webp":uT,"./geo/close/44_52.webp":dT,"./geo/close/44_53.webp":fT,"./geo/close/44_55.webp":pT,"./geo/close/44_56.webp":mT,"./geo/close/44_57.webp":hT,"./geo/close/45_27.webp":gT,"./geo/close/45_28.webp":_T,"./geo/close/45_29.webp":vT,"./geo/close/45_30.webp":yT,"./geo/close/45_31.webp":bT,"./geo/close/45_32.webp":xT,"./geo/close/45_33.webp":ST,"./geo/close/45_34.webp":CT,"./geo/close/45_37.webp":wT,"./geo/close/45_40.webp":TT,"./geo/close/45_43.webp":ET,"./geo/close/45_44.webp":DT,"./geo/close/45_47.webp":OT,"./geo/close/45_48.webp":kT,"./geo/close/45_50.webp":AT,"./geo/close/45_51.webp":jT,"./geo/close/45_52.webp":MT,"./geo/close/45_53.webp":NT,"./geo/close/46_28.webp":PT,"./geo/close/46_29.webp":FT,"./geo/close/46_31.webp":IT,"./geo/close/46_32.webp":LT,"./geo/close/46_33.webp":RT,"./geo/close/46_34.webp":zT,"./geo/close/46_37.webp":BT,"./geo/close/46_38.webp":VT,"./geo/close/46_39.webp":HT,"./geo/close/46_40.webp":UT,"./geo/close/46_43.webp":WT,"./geo/close/46_44.webp":GT,"./geo/close/46_45.webp":KT,"./geo/close/46_46.webp":qT,"./geo/close/46_47.webp":JT,"./geo/close/46_48.webp":YT,"./geo/close/46_49.webp":XT,"./geo/close/46_50.webp":ZT,"./geo/close/46_51.webp":QT,"./geo/close/47_29.webp":$T,"./geo/close/47_33.webp":eE,"./geo/close/47_34.webp":tE,"./geo/close/47_35.webp":nE,"./geo/close/47_36.webp":rE,"./geo/close/47_38.webp":iE,"./geo/close/47_40.webp":aE,"./geo/close/47_41.webp":oE,"./geo/close/47_42.webp":sE,"./geo/close/47_43.webp":cE,"./geo/close/47_46.webp":lE,"./geo/close/47_47.webp":uE,"./geo/close/47_48.webp":dE,"./geo/close/47_49.webp":fE,"./geo/close/47_50.webp":pE,"./geo/close/48_34.webp":mE,"./geo/close/48_36.webp":hE,"./geo/close/48_38.webp":gE,"./geo/close/48_40.webp":_E,"./geo/close/48_41.webp":vE,"./geo/close/48_42.webp":yE,"./geo/close/48_49.webp":bE,"./geo/close/48_50.webp":xE,"./geo/close/48_51.webp":SE,"./geo/close/49_37.webp":CE,"./geo/close/49_38.webp":wE,"./geo/close/49_41.webp":TE,"./geo/close/49_49.webp":EE,"./geo/close/49_52.webp":DE,"./geo/close/50_42.webp":OE,"./geo/close/50_48.webp":kE,"./geo/close/50_51.webp":AE,"./geo/close/50_52.webp":jE,"./geo/close/50_53.webp":ME,"./geo/close/51_48.webp":NE,"./geo/close/51_49.webp":PE,"./geo/close/51_50.webp":FE,"./geo/close/51_51.webp":IE,"./geo/close/51_52.webp":LE,"./geo/close/51_53.webp":RE,"./geo/close/52_49.webp":zE,"./geo/close/52_50.webp":BE,"./geo/close/52_51.webp":VE,"./geo/close/52_52.webp":HE,"./geo/close/53_49.webp":UE,"./geo/close/53_50.webp":WE,"./geo/close/6_50.webp":GE,"./geo/close/8_49.webp":KE,"./geo/close/8_50.webp":qE,"./geo/close/8_51.webp":JE,"./geo/close/9_45.webp":YE,"./geo/close/9_50.webp":XE,"./geo/close/9_51.webp":ZE})}},rD=Object.entries(Object.assign({"./geo/strip/16_8.webp":QE,"./geo/strip/17_6.webp":$E,"./geo/strip/7_19.webp":eD,"./geo/strip/9_20.webp":tD})).map(([e,t])=>({url:t,at:e.match(/(\d+)_(\d+)/).slice(1).map(Number)})),iD=512,aD=4,oD={premultiplyAlpha:`none`,colorSpaceConversion:`none`};async function sD(e){let t=[e];for(let e=iD/2;e>=1;e/=2){let n=t.at(-1),r=await createImageBitmap(n,{...oD,resizeWidth:e,resizeHeight:e,resizeQuality:`medium`}).catch(()=>null);if(r?.width===e){t.push(r);continue}r?.close();let i=document.createElement(`canvas`);i.width=i.height=e,i.getContext(`2d`).drawImage(n,0,0,e,e),t.push(await createImageBitmap(i,oD))}return t}function cD(e,t,n,r,i,a=`sharp`){let{metres:o,path:s,files:c}=nD[a],l=e=>c[`${s}${e}.webp`],u=i*iD,d=(i/2-.5)*o,f=e(new yt(null,u,u,_e));f.colorSpace=R,f.wrapS=f.wrapT=We,f.magFilter=Ye,f.minFilter=ht,f.generateMipmaps=!0,f.anisotropy=4,f.source.dataReady=!1,f.needsUpdate=!0;let p=e(new yt(new Uint8Array(i*i),i,i,Ke));p.wrapS=p.wrapT=We,p.magFilter=p.minFilter=ie,p.needsUpdate=!0;let m=t.getContext();function h(e,n,r){t.properties.get(f).__webglTexture||t.initTexture(f),t.state.activeTexture(m.TEXTURE0),t.state.bindTexture(m.TEXTURE_2D,t.properties.get(f).__webglTexture);for(let[e,n]of[[m.UNPACK_FLIP_Y_WEBGL,!1],[m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[m.UNPACK_ALIGNMENT,4],[m.UNPACK_ROW_LENGTH,0],[m.UNPACK_SKIP_PIXELS,0],[m.UNPACK_SKIP_ROWS,0],[m.UNPACK_COLORSPACE_CONVERSION_WEBGL,m.NONE]])t.state.pixelStorei(e,n);m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAX_LEVEL,Math.log2(iD)),e.forEach((e,t)=>{m.texSubImage2D(m.TEXTURE_2D,t,n>>t,r>>t,m.RGBA,m.UNSIGNED_BYTE,e),e.close()})}let g=new mt(0,0,d,i*o),_={[a+`Map`]:{value:f},[a+`Ready`]:{value:p},[a+`View`]:{value:g},sharpFrom:{value:new Te(n.x0,n.z0)}},v=!1,y=Array(i*i).fill(``),b=new Set,x=[],S=new Set,C=e=>(e%i+i)%i,w=1e9,T=1e9,E=(e,t)=>Math.abs(e+.5-w)<i/2&&Math.abs(t+.5-T)<i/2;async function D(e,t,n){b.add(e);try{let i=await fetch(l(e),{signal:r});if(!i.ok)throw Error(i.status);let a=await createImageBitmap(await i.blob(),oD),o=v?[a]:await sD(a);if(r.aborted||!E(t,n))return o.forEach(e=>e.close());x.push({name:e,r:t,c:n,images:o})}catch{r.aborted||S.add(e)}finally{b.delete(e)}}async function O({url:e,at:[t,n]}){let a=[0,1,2,3].map(e=>[t+(e>>1),n+e%2,e]).filter(([e,t])=>E(e,t)&&l(`${e}_${t}`)&&y[C(e)*i+C(t)]!==`${e}_${t}`);if(!a.length)return;let o=await fetch(e,{signal:r});if(!o.ok)return;let s=await createImageBitmap(await o.blob(),oD),c=iD/2;for(let[e,t,n]of a){let r=[n%2*c,(n>>1)*c,c,c],i=await createImageBitmap(s,...r,{...oD,resizeWidth:iD,resizeHeight:iD,resizeQuality:`medium`}).catch(()=>null);if(i?.width!==iD){i?.close();let e=document.createElement(`canvas`);e.width=e.height=iD,e.getContext(`2d`).drawImage(s,...r,0,0,iD,iD),i=await createImageBitmap(e,oD)}x.push({name:`${e}_${t}_`,r:e,c:t,images:[i]})}s.close()}return{uniforms:_,release(){w=T=1e9,y.fill(``);for(let e of x.splice(0))e.images.forEach(e=>e.close());p.image.data.fill(0),p.needsUpdate=!0,f.dispose()},pending:()=>b.size+x.length,async fill(e,n){let i=async t=>{do this.update(e,t,!0,n),await new Promise(e=>setTimeout(e,4));while(!r.aborted&&this.pending()&&w<1e9)};v=!0,await i(!0),n&&w<1e9&&(await Promise.all(rD.map(O)).catch(()=>{}),await i(!1)),v=!1,r.aborted||w>1e8||(t.state.activeTexture(m.TEXTURE0),t.state.bindTexture(m.TEXTURE_2D,t.properties.get(f).__webglTexture),m.generateMipmap(m.TEXTURE_2D),y.forEach((e,t)=>{e&&(p.image.data[t]=255)}),p.needsUpdate=!0)},update(e,t=!0,r=!0,a=1e9){g.x=e.x,g.y=e.z;let s=Math.round((e.x-n.x0)/o),c=Math.round((e.z-n.z0)/o);(c!==w||s!==T)&&(w=c,T=s,y.forEach((e,t)=>{if(!e)return;let[n,r]=e.split(`_`).map(Number);E(n,r)||(y[t]=``,p.image.data[t]=0,p.needsUpdate=!0)}));let u=r&&x.shift();if(u){let{name:e,r:t,c:n,images:r}=u,a=C(t)*i+C(n);E(t,n)?(h(r,C(n)*iD,C(t)*iD),y[a]=e,v||(p.image.data[a]=255,p.needsUpdate=!0)):r.forEach(e=>e.close())}if(!t||b.size>=aD)return;let d=null,f=1e9;for(let t=w-i/2;t<w+i/2;t++)for(let r=T-i/2;r<T+i/2;r++){let s=`${t}_${r}`;if(!l(s)||y[C(t)*i+C(r)]===s||b.has(s)||S.has(s)||x.some(e=>e.name===s))continue;let c=Math.hypot((r+.5)*o+n.x0-e.x,(t+.5)*o+n.z0-e.z);c<f&&c<a&&(f=c,d=[s,t,r])}d&&D(...d)}}}function lD(e,t,n,r){let i=new G,a={};i.name=`parked`;for(let o of n){let n=o.prop?`prop`:`jet`,s=a[n]??=uD(t[n]),c=new Re(o.color),l=s.geometry.attributes.color.array.slice();s.worn??=r.map(e=>{let t=[];for(let n=0;n<l.length;n+=3)Math.abs(l[n]-e.r)+Math.abs(l[n+1]-e.g)+Math.abs(l[n+2]-e.b)<.004&&t.push(n);return t}),s.worn.forEach((e,t)=>{let n=t===1?.45:1,r=c.r*n,i=c.g*n,a=c.b*n;for(let t of e)l[t]=r,l[t+1]=i,l[t+2]=a});let u=e(new Je).setIndex(s.geometry.index);for(let e of[`position`,`normal`,`surf`])u.setAttribute(e,s.geometry.attributes[e]);u.setAttribute(`color`,new we(l,3));let d=new X(u,s.material),f=Math.sin(o.angle),p=Math.cos(o.angle),m=-5*o.scale-s.nose;d.rotation.y=-o.angle,d.position.set(o.x-f*m,o.y+s.drop,o.z+p*m),d.castShadow=!0,d.matrixAutoUpdate=!1,d.updateMatrix(),i.add(d)}return i}function uD(e){e.updateMatrixWorld(!0);let t=[],n=e.matrixWorld.clone().invert(),r;e.traverse(e=>{e.isMesh&&e.geometry.attributes.surf&&(t.push(e.geometry.clone().applyMatrix4(n.clone().multiply(e.matrixWorld))),r=e.material)});let i=jt(t);return i.computeBoundingBox(),{geometry:i,material:r,nose:i.boundingBox.min.z,drop:-i.boundingBox.min.y}}var dD=96,fD=`attribute vec4 at; attribute float dry; uniform float clock, level; uniform vec2 size; uniform vec4 strip, rect; uniform sampler2D groundMap;
  varying vec3 vCol;
  void main(){
    float cs = dot(cameraPosition.xz - strip.xy, strip.zw), s = at.x + ${dD}. * floor((cs - at.x) / ${dD}. + .5);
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
  }`.replace(`attribute float dry;`,`attribute float dry; attribute vec2 side;`),pD=`varying vec3 vCol;
  void main(){
    gl_FragColor = vec4(vCol * vec3(1.35, 1.25, 1.05), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function mD(e,t,n,r){let i=e=>{let t=Math.sin(e*12.9898+4.7)*43758.5453;return t-Math.floor(t)},a=[],o=[],s=[],c=(e,t,n,r,i)=>{a.push(e,t,n),o.push(-Math.sin(r)*i,Math.cos(r)*i)};for(let e=0;e<11;e++){let t=e*2.4,n=.5*i(e+.5)**.5,r=.06+.2*i(e+9),o=.2+.26*i(e+17),l=Math.cos(t)*n,u=Math.sin(t)*n,d=a.length/3,f=Math.cos(t*1.7)*r,p=Math.sin(t*1.7)*r;c(l,0,u,t,-.009),c(l,0,u,t,.009),c(l+f*.35,o*.6,u+p*.35,t,-.007),c(l+f*.35,o*.6,u+p*.35,t,.007),c(l+f,o,u+p,t,0),s.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}let l=[],u=[];for(let e=0;e<6500;e++){let n=dD*i(e+6e3),r=t.width/2+5.6+24*i(e+3e3)**1.4,a=(i(e+.3)>.5?1:-1)*r,o=Math.sin(n*Math.PI/12+a*.31)*Math.cos(a*.23+n*Math.PI/24);l.push(n,a,.55+.5*i(e+2e3)+.25*o,i(e+1e3)*6.28),u.push(Math.min(1,Math.max(0,.5-.35*o+.7*(i(e+4e3)-.5))))}let d=e(new O),f=n.airport.ground;d.setAttribute(`position`,new v(a,3)),d.setAttribute(`side`,new v(o,2)),d.setIndex(s),d.setAttribute(`at`,new ot(new Float32Array(l),4)),d.setAttribute(`dry`,new ot(new Float32Array(u),1));let p=new X(d,e(new de({vertexShader:fD,fragmentShader:pD,side:2,uniforms:{clock:r,groundMap:{value:n.groundMap},level:{value:n.airport.runway.elevation},size:{value:new Te(t.length,t.width)},strip:{value:new mt(...t.a,...t.d)},rect:{value:new mt(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0)}}})));return p.frustumCulled=!1,p.name=`grass`,p}var hD={grid:8,cell:128,gutter:2,cells:{W1:[0,3.2,3.2],W2:[1,3.2,3.2],W3:[2,3.2,3.2],W4:[3,3.2,3.2],SHOP:[4,3.2,3.2],BLANK:[5,3.2,3.2],CRE1:[6,3.2,3.2],CRE2:[7,3.2,3.2],CRE3:[8,3.2,3.2],ARCADE:[9,3.2,3.2],LOGGIA:[10,3.2,3.2],STAIR:[11,3.2,3.2],RAIL:[12,3.2,1.1],TRIM:[13,1.6,1.6],GINGER:[14,1.6,.6],TILE:[15,2.4,2.4],TIN:[16,2.4,2.4],FLAT:[17,4,4],PLINTH:[18,3.2,1.6],DECK:[19,2.4,2.4],HANGAR:[20,3.2,3.2],GLASSWALL:[21,3.2,3.2],SEAM:[22,2.4,2.4],AWNING:[23,1.2,1.2]}},gD={sxm:{lanes:[[[-410.4,17.7],[-410.5,26.6],[-412.3,37.2],[-416.4,46.8]],[[-279,26.3],[-274.1,14.4],[-272.7,-3.1]],[[-272.7,-3.1],[-268.5,9.2],[-265.3,15],[-259.1,23]],[[-105.8,-0],[-102,-8.9],[-99.9,-26.5]],[[-99.9,-26.5],[-92.3,-9.9],[-86,-2.6]],[[-1112,118],[-1037.5,139.6]],[[-482,-155.2],[-469.2,-153.9],[-456.7,-150.1],[-447,-142.2],[-438.5,-133],[-431.8,-119.4]],[[-422.3,-60.1],[-417.2,-50.4],[-411.5,-44.8],[-404,-40.9],[-392.4,-39],[-123,-80.3],[-90.2,-85],[-63,-87.6]],[[-232.9,-63.7],[-226.5,-66.2],[-220.8,-70.2],[-217.1,-75],[-214.5,-80.9],[-213.3,-90.8],[-219.9,-134.3],[-222,-141],[-230,-146.4],[-238,-148.6],[-248.3,-147.5],[-410.6,-123.1],[-424,-122],[-430.3,-125.2],[-438.5,-133]],[[-420.1,-176.2],[-427.8,-168.4],[-432.1,-160.2],[-434.4,-150],[-435,-139.9],[-414.7,-9.1]],[[-410.6,-123.1],[-416.5,-120.6],[-421.1,-116.4],[-424.7,-111.4],[-428.5,-99.5]],[[-213.3,-90.8],[-210.1,-84.3],[-205.2,-78.3],[-199.3,-73.8],[-191.6,-71],[-187.1,-70.3],[-182.2,-71]],[[-392.4,-39],[-399.5,-36.4],[-407.9,-29.2],[-412.7,-20.4],[-414.7,-9.1]],[[163.9,-97.8],[172.2,-41.6]],[[-800.8,66.3],[-804.8,57.3],[-814.4,47.6],[-824.1,43.1],[-834,41.4],[-840.1,41.5],[-1026.7,69.2],[-1047.2,74.9],[-1068.3,85.8],[-1105.3,113.4],[-1118.6,121.7],[-1125.8,129.4],[-1130.4,139.8],[-1131.5,144.6],[-1131.1,153.2]],[[-279.4,-41.4],[-283.4,-47.8],[-288.4,-51.8],[-296.8,-54]],[[-106.3,-65.7],[-109.6,-73.7],[-114.3,-77.5],[-123,-80.3]],[[-106.3,-65.7],[-105.1,-71],[-102.2,-76.4],[-98.2,-80.6],[-90.2,-85]],[[-279.4,-41.4],[-274.1,-52.5],[-271.7,-55.2],[-266.9,-58]],[[-99.9,-26.5],[-106.3,-65.7]],[[-272.7,-3.1],[-279.4,-41.4]],[[-414.7,-9.1],[-410.4,17.7]],[[-410.4,17.7],[-406.5,30.2],[-400.2,39.6],[-396.5,43.8]],[[1030.5,-169.3],[1091.3,-216.3],[1104,-215.1],[1113.5,-210.7],[1120.8,-205.2],[1129.2,-194.1],[1132.3,-184.5]],[[1069.4,-125],[1119.2,-63.9]],[[993.7,-113.2],[1003.2,-48.1]],[[-435.3,-168],[-343.4,-219]],[[-804.2,104.5],[-802.4,101],[-799.6,88.5],[-798.8,78.9],[-800.8,66.3]],[[-798.8,78.9],[-794,91.1],[-787.5,100.7],[-786.1,102.1]],[[-800.8,66.3],[-803.1,49.1],[-802.8,38.8],[-800.5,29.1],[-797.1,22],[-792.8,15.3],[-787.5,9.8]],[[-840.1,41.5],[-829.1,37.8],[-814.6,30.1],[-799.2,19.4],[-787.5,9.8]],[[-787.5,9.8],[-672.7,-85.5],[-626,-122.8],[-615.7,-129.7],[-595.4,-138.6],[-464.7,-157.4],[-450.5,-160.2],[-435.3,-168]],[[1133.9,-134.4],[1156.3,-112],[1165.9,-100.3],[1173.8,-87.7],[1177.6,-84.7],[1182.7,-83.8],[1249.1,-93.8],[1257.7,-94.2],[1262.2,-91.5],[1264.1,-88.2],[1267.9,-66.7]],[[1239.4,-62.5],[1236.4,-83.5],[1233.8,-87.5],[1227.9,-90.6]],[[1211.1,-58.3],[1207.8,-79.8],[1204.9,-84.2],[1199.4,-86.3]]],stands:{A1:[[-549.3,-145.3],[-566.1,-274.4]],A2:[[-476.6,-155.9],[-493.7,-285.7]],A3:[[-435,-139.9],[-437.5,-158.7],[-435.5,-171.9],[-413.6,-200.2],[-407.9,-213.3],[-405.4,-225.3],[-408.8,-240.7],[-415.1,-250.1],[-422.1,-297]],A4:[[-343.4,-219],[-333.3,-227],[-329.8,-237.4],[-329.8,-247],[-334.4,-257.2],[-340.4,-264.3],[-343.8,-266.8],[-350,-309.1]],B2:[[-637.4,-113.7],[-706.7,-203]],B3:[[-672.7,-85.5],[-739.6,-167.2]],B1:[[-615.7,-129.7],[-634.6,-235]],B5:[[-509.3,-151.2],[-500,-114.1],[-490.6,-52.2]],B4:[[-537.4,-44.7],[-553.2,-144.8]],C7:[[-357.7,-77.7],[-365.4,-129.9]],C8:[[-325.2,-82.6],[-333,-134.9]],C9:[[-292.1,-87.8],[-300.6,-140]],C10:[[-260.6,-92.3],[-268.2,-144.9]],C3:[[-270.2,-165.4],[-272.3,-178.4],[-270.8,-183],[-272.2,-185.6],[-276,-187.1],[-278.4,-186.4],[-280.7,-182.3],[-274.8,-144]],C5:[[-343.6,-180.6],[-336.8,-134.2]],C6:[[-370.1,-164.6],[-364.9,-130]],C4:[[-303.1,-160.6],[-305.4,-173.5],[-305.2,-179.2],[-307.8,-181.4],[-310.2,-181.5],[-312.2,-180.7],[-314.3,-177.5],[-306.7,-139]],C2:[[-238.1,-169.8],[-240.7,-189.2],[-243.2,-191.1],[-245.6,-191.2],[-247.8,-190.5],[-249.1,-188.8],[-242.9,-148.1]],C1:[[-222.1,-152.8],[-209.6,-170.3],[-210.1,-173.1],[-215.3,-175.2],[-235.9,-148]],C11:[[-168.7,-114.5],[-171,-123],[-173.4,-124.3],[-178.2,-122.1],[-178.6,-118.4],[-171.8,-72.6]],C12:[[-138.2,-118.7],[-138.5,-120.8],[-136.9,-124.9],[-137.3,-127.2],[-139.1,-128.3],[-140.8,-129.2],[-144.6,-128.4],[-146.9,-126.2],[-147.1,-124.1],[-139.7,-77.7]]},bridges:[[[-369.9,-318.3],[-367.2,-301],[-346.1,-283]],[[-444.4,-307.1],[-441.8,-287.7],[-418,-269.5]],[[-519.8,-295.7],[-516.8,-275.9],[-490.1,-258.5]],[[-586.2,-285.6],[-582.8,-263.9],[-562.8,-249]]]},sfg:{lanes:[[[6361.2,-6605.8],[6365.8,-6610.7],[6372,-6620.5]],[[6508.6,-6560.3],[6506.5,-6567.7],[6506.7,-6579.3]],[[6506.7,-6579.3],[6504.1,-6574],[6500,-6569.2],[6495.1,-6564.9]],[[6372,-6620.5],[6371.4,-6609.2],[6372.6,-6602.3]],[[6511.5,-6595.2],[6506.7,-6579.3]],[[6372,-6620.5],[6384.7,-6660.6],[6387,-6676.4],[6391.9,-6694.7]],[[6387,-6676.4],[6387.6,-6673.9],[6391.9,-6671.4],[6505.6,-6636.4],[6512.7,-6633.1],[6518.4,-6626.1],[6519,-6620.8],[6511.5,-6595.2]],[[6483.4,-6643.2],[6490.2,-6644],[6494.4,-6648.8],[6504.9,-6684],[6505.1,-6688.4],[6500.7,-6693.8],[6479,-6700.9],[6472.3,-6700.5],[6468,-6696.3],[6457.6,-6663.4],[6457.6,-6659],[6459.4,-6654.7],[6464.5,-6649]],[[6457.6,-6663.4],[6452.8,-6658.2],[6448,-6656.3],[6442.8,-6655.7]],[[6494.4,-6648.8],[6494.6,-6644.4],[6499.3,-6638.3]],[[6461.9,-6677.2],[6468.2,-6680.9],[6493.2,-6674.7],[6497.4,-6671.9],[6499.5,-6665.5]],[[6412.7,-6665],[6420.3,-6667.1],[6425.4,-6672.3],[6431.8,-6692.5]],[[6426.7,-6675.5],[6426.6,-6667.7],[6429.2,-6662.9],[6433.3,-6658.6]],[[6519,-6620.8],[6525.3,-6643.7],[6528.6,-6645.5],[6536.3,-6644.4],[6539.8,-6645.8],[6543,-6652.9],[6542,-6655.6],[6537.9,-6659.1],[6511.2,-6667.5],[6506.1,-6667.9],[6499.5,-6665.5]],[[6543,-6652.9],[6544.5,-6656.3],[6551.1,-6659.1],[6555.7,-6658.8],[6573.9,-6653.8],[6578.3,-6650.1],[6579.9,-6646.3],[6578.9,-6638.9],[6577.2,-6636.7],[6573.3,-6634.5],[6568.3,-6634.2],[6533.9,-6644.7]],[[6578.9,-6638.9],[6578.5,-6634.8],[6581.4,-6630.3],[6618,-6620.1]],[[6580,-6642.9],[6582.5,-6644.9],[6586.3,-6644.9],[6603.8,-6639.7],[6607.1,-6636.5],[6608,-6633.2]],[[6580,-6642.9],[6587.4,-6670.2],[6589,-6672.7],[6595.8,-6672.5],[6612.6,-6667.7],[6615,-6664],[6614.9,-6660.5],[6606.6,-6628],[6605.1,-6625.7],[6600.7,-6624.8]],[[6614.9,-6660.5],[6615.6,-6663.1],[6618.1,-6665.4],[6622.2,-6665.4],[6628.4,-6663.6]],[[6611.3,-6668.4],[6622.2,-6665.4]],[[6606.6,-6628],[6606.8,-6625.1],[6609.9,-6622.4]],[[6608,-6633.2],[6609.3,-6635.4],[6612.3,-6637],[6621.6,-6634.9]],[[6583.8,-6656.8],[6585.2,-6658.4],[6588.8,-6659.2],[6607.6,-6654.5],[6610.6,-6652.3],[6612,-6649]],[[6612,-6649],[6615.1,-6651.2],[6617.6,-6651.3],[6625,-6649.1]],[[6543.5,-6655],[6549,-6673.3],[6548.3,-6677.1],[6545.9,-6679.7],[6542.5,-6681.6],[6514.8,-6689.4],[6509.4,-6688.1],[6504.9,-6684]],[[6549,-6673.3],[6552,-6677.5],[6558.3,-6679.9],[6570.3,-6677.2],[6574.6,-6677.6],[6578.8,-6680.4],[6581.9,-6687.7],[6585.8,-6690.1],[6626.6,-6698.3],[6631,-6700.8],[6632.7,-6703],[6642.2,-6737.5],[6641,-6743.7],[6636.6,-6747.4],[6609.2,-6755.7],[6602.9,-6755.3],[6599.5,-6753.1],[6598.5,-6751.2],[6580.8,-6685.7]],[[6593.2,-6731.6],[6595.2,-6734.4],[6600,-6736.6],[6616.7,-6738.2]],[[6589,-6716.2],[6590.7,-6718.8],[6596.2,-6721.7],[6636.3,-6729.1],[6640.9,-6732.7]],[[6584.8,-6700.3],[6589.2,-6705.3],[6630.4,-6713.1],[6634.4,-6715.2],[6637,-6718.4]],[[6632.7,-6703],[6627.8,-6685.4],[6623.4,-6682.8],[6611.9,-6680.6]],[[6561.8,-6703.9],[6578.2,-6698.7],[6581.2,-6694.5],[6581.8,-6689.4]],[[6565.8,-6718.5],[6582.3,-6712.8],[6585.1,-6708.6],[6585.8,-6704.1]],[[6570,-6733.1],[6585.6,-6727.8],[6588.8,-6724.1],[6589.8,-6719.1]],[[6574,-6747.4],[6590.4,-6741.8],[6592.6,-6738.9],[6593.6,-6733.2]],[[6577.9,-6762.1],[6594.1,-6756.6],[6597.2,-6752],[6597.7,-6748.3]],[[6570.3,-6677.2],[6579.6,-6674.6],[6583.1,-6672.1],[6585.1,-6668.5],[6585.7,-6663.8]],[[6384.7,-6660.6],[6386.9,-6664],[6391,-6666.7],[6404.3,-6671.1],[6412.2,-6675.5],[6415.7,-6679.1],[6425,-6707.5]],[[6417.5,-6683.1],[6416,-6677.9],[6416.3,-6670.7],[6418.7,-6666.4],[6423.8,-6661.5]]],stands:{},bridges:[]}},_D=`#f6f7f6`,vD=`#a8b7c4`,yD=`#204657`,bD=`#273443`,xD=`#b9a163`,SD=[0,1,0],CD=[0,-1,0],wD=(e,t)=>Math.atan2(e[0]-t[0],t[1]-e[1]),TD=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function ED(e,t,n,r,i=1){let a=Math.cos(r)*i,o=Math.sin(r)*i;return(r,s,c)=>[e+a*r-o*c,t+s*i,n+o*r+a*c]}function DD(e,t){let n=new Map;function r(r,i,a=SD,o=`BLANK`,s=0){let c=i+o;if(!n.has(c)){let e=new Re(i);n.set(c,{tint:e,accent:e,cells:t(o),seed:1})}let l=s?[[0,0],[s,0],[s,1],[0,1]]:[[.3,.3],[.7,.3],[.7,.7],[.3,.7]];if(r.length>4)for(let t=1;t<r.length-1;t++)e.poly([r[0],r[t],r[t+1]],l,[1,1,1],n.get(c),a);else e.poly(r,l,[1,1,1,1],n.get(c),a)}function i(e,t,n,i=`BLANK`){for(let a=0;a<e.length;a++){let o=(a+1)%e.length,s=e[a],c=e[o];r([s,c,t[o],t[a]],n,[c[2]-s[2],0,s[0]-c[0]],i,i===`GLASSWALL`?Math.max(1,Math.round(Math.hypot(c[2]-s[2],c[0]-s[0])/3)):0)}}function a(e,t,n,a,o,s,c,l,u){let d=n=>[e(t-o/2,n,a-c/2),e(t+o/2,n,a-c/2),e(t+o/2,n,a+c/2),e(t-o/2,n,a+c/2)],f=d(n),p=d(n+s);i(f,p,l,u),r(p,l),r(f,l,CD)}return{face:r,sides:i,box:a}}function OD(e,t,n,r,i,a,o){let{face:s,box:c,sides:l}=DD(e,t),u=n===`sxm`?8:4,d=(e,t)=>Array.from({length:u},(n,s)=>{let c=Math.PI*(2*s+1)/u,l=t/Math.cos(Math.PI/u);return r(a*l*Math.cos(c),i+e,o*l*Math.sin(c))}),f=d(.1,1.43),p=d(4.1,1.44);l(d(-2.1,.93),d(-.4,1.35),vD),l(d(-.4,1.43),f,_D),s(f,vD),l(d(.1,1.12),d(3.55,1.35),yD,`GLASSWALL`),l(d(3.55,1.44),p,_D),s(p,_D),s(d(3.55,1.44),vD,CD),c(r,0,i+4.1,0,4,1.2,3,vD);for(let e of[-2.9,0,2.9])c(r,e,i+4.1,0,.16,e?3.1:5.6,.16,bD);return c(r,0,i+9.7,0,.48,.4,.48,`#fc4a28`),i+10.1}function kD(e,t,n,r,i,a){let{face:o,box:s}=DD(e,t),c=n===`sxm`;for(let{a:e,b:t,len:n,n:o}of r){if(n<9)continue;let r=ED(e[0],i,e[1],Math.atan2(t[1]-e[1],t[0]-e[0])),l=a-i,u=Math.max(1,Math.round(n/(c?10:5))),d=o[1]<0?3.8:1.35;s(r,n/2,l-.56,-d/2,n,.62,d+.18,c?_D:`#2d9595`),c&&s(r,n/2,6.16,-.4,n,.48,.96,vD);for(let e=0;e<u;e++)s(r,(e+.5)*n/u,-.42,-d*.74,.45,l,.45,c?_D:`#69bbc0`)}if(c)return a+.6;function l(e,t,n,r,i){for(let a of[-1,1])o([e(-t,0,a*n),e(t,0,a*n),e(0,r,a*n)],_D,[0,0,a]),o([e(0,r,-n),e(0,r,n),e(a*t,0,n),e(a*t,0,-n)],i,SD,`SEAM`,n/1.2)}return l(ED(6459,a,-6739,.266+Math.PI/2),13.8,33,4.2,`#d35e62`),l(ED(6473,a,-6746,.266),7,11,5.5,`#ade1bd`),a+5.5}function AD(e,t,n,r,i){let{face:a,box:o}=DD(e,t),s=[],{bridges:c,lanes:l,stands:u}=gD[n];function d(e,t,n,r){for(let a=Math.floor((e-r)/16);a<=Math.floor((e+r)/16);a++)for(let e=Math.floor((t-r)/16);e<=Math.floor((t+r)/16);e++)i.set(a+`,`+e,Math.max(n,i.get(a+`,`+e)||0))}for(let e of[...l,...Object.values(u)])for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t],o=TD(n,i);if(o<.2)continue;let s=ED(n[0],0,n[1],wD(n,i)),c=(e,t)=>{let n=s(e,0,t);return n[1]=r(n[0],n[2])+.09,n};for(let e=0;e<o;e+=7){let t=Math.min(o,e+7);a([c(-.12,e),c(.12,e),c(.12,t),c(-.12,t)],xD)}}for(let[e,t,n]of c){let i=r(...t);for(let[r,a,s]of[[e,t,6.1],[t,n,5.25]]){let e=ED(r[0],i,r[1],wD(r,a)),t=TD(r,a);o(e,0,s,t/2,3.65,3.2,t+.33,_D),o(e,0,s+.7,t/2,3.71,1.55,t,yD);for(let n=2;n<t;n+=4)o(e,0,s,n,3.77,3.25,.17,vD);o(e,0,-1,t-2,1.05,s+1,1.8,vD),o(e,0,s-.45,t,4.12,4.09,3.95,_D);for(let n=0;n<t+4;n+=4){let[t,,r]=e(0,0,n);d(t,r,i+s+3.7,3)}}}function f(e,t,n,i,a=!1){let o=wD(e,t),c=r(...e),l=ED(e[0],c,e[1],o,n);s.push({x:e[0],y:c,z:e[1],angle:o,scale:n,color:i,prop:a});for(let e of[3,12,23,30]){let[t,,r]=l(0,0,e);d(t,r,c+n*(e===30?12.5:6.6),(e===12?18:5)*n)}}if(n===`sxm`){for(let[e,t]of[[`A1`,`#318bb6`],[`A3`,`#df5935`],[`A4`,`#214d75`]]){let n=u[e].at(-1),r=c.find(([,,e])=>TD(e,n)<31)[2],i=u[e].at(-2),a=ED(r[0],0,r[1],wD(n,i)),[o,,s]=a(3.8,0,0),[l,,d]=a(3.8,0,10);f([o,s],[l,d],1,t)}for(let e of[`B3`,`C8`]){let[t,n]=u[e];f(n,t,.53,`#125583`,!0)}}else f([6413,-6708],[6404,-6676],.65,`#dc582d`,!0),f([6501,-6688],[6494,-6649],.67,`#2782a0`,!0),f([6540,-6663],[6534,-6645],.48,`#162c52`,!0);return s}var jD=new URL(new URL(`town-F4flVZh0.json`,import.meta.url).href,``+import.meta.url).href,MD=e=>new URL(Object.assign({"./tex/bark-n.webp":Fa,"./tex/bark.webp":Ia,"./tex/canopy.webp":La,"./tex/cumulus.webp":Ra,"./tex/detail.webp":za,"./tex/env.webp":Ba,"./tex/facade-m.webp":Va,"./tex/facade-n.webp":Ha,"./tex/facade.webp":Ua,"./tex/sand.webp":Wa,"./tex/sky.webp":Ga,"./tex/veg.webp":Ka,"./tex/water.webp":qa,"./tex/waves.webp":Ja})[`./tex/${e}.webp`],import.meta.url).href,ND=e=>hD.cells[e][0],PD=e=>hD.cells[e],FD=Math.PI/180,ID={sxm:{caps:[`#b5583b`,`#a64a30`,`#c26a4b`,`#9d4a36`],accent:[`#2e8f91`,`#2c6a4f`,`#264a73`,`#c9573a`,`#f4f1ea`,`#d9a432`]},sfg:{caps:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#3f6f8f`,`#8c9298`,`#7a2f27`],accent:[`#2f6f55`,`#1f5c8b`,`#b8432f`,`#e6b422`,`#f3efe6`,`#2a8f8a`,`#d9622b`]}},LD=(e,t=0,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function RD(e){let t=Math.floor(e*4294967296)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var zD=(e,t)=>e[Math.floor(t()*e.length)%e.length],BD=(...e)=>{let t=e.map(ND);for(;t.length<4;)t.push(t[t.length-1]);return t[0]+32*t[1]+1024*t[2]+32768*t[3]},VD=(e,t)=>new Re(e).offsetHSL(0,(t()-.5)*.05,(t()-.5)*.05);function HD(e,t){let n=e.dx/2,r=e.dz/2,i=new Map,a=(a,o)=>{let s=a*100003+o,c=i.get(s);return c===void 0&&i.set(s,c=t(e.x0+a*n,e.z0+o*r)),c},o=(t,i)=>{let o=(t-e.x0)/n,s=(i-e.z0)/r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=a(c,l),p=a(c+1,l),m=a(c,l+1),h=a(c+1,l+1);return u+d<=1?f+u*(p-f)+d*(m-f):h+(1-u)*(m-h)+(1-d)*(p-h)};return o.sx=n,o.sz=r,o.x0=e.x0,o.z0=e.z0,o}function UD(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[i],[s,c]=t[r];o>e[1]!=c>e[1]&&e[0]<a+(e[1]-o)/(c-o)*(s-a)&&(n=!n)}return n}var WD=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0)/2;function GD(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[(r[1]-a[1])/s,-(r[0]-a[0])/s],u=[(o[1]-r[1])/c,-(o[0]-r[0])/c],d=l[0]+u[0],f=l[1]+u[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=t/Math.max(.35,d*l[0]+f*l[1]);return[r[0]-d*m,r[1]-f*m]})}function KD(){let e={pos:[],nor:[],uv:[],col:[],acc:[],cel:[],idx:[]},t=0,n=(n,r,i,a,o)=>(e.pos.push(n[0],n[1],n[2]),e.nor.push(r[0],r[1],r[2]),e.uv.push(i[0],i[1]),e.col.push(a.tint.r,a.tint.g,a.tint.b),e.acc.push(a.accent.r,a.accent.g,a.accent.b,o),e.cel.push(a.cells,a.seed),t++);return{a:e,poly:(t,r,i,a,o)=>{let[s,c,l]=t,u=(c[1]-s[1])*(l[2]-s[2])-(c[2]-s[2])*(l[1]-s[1]),d=(c[2]-s[2])*(l[0]-s[0])-(c[0]-s[0])*(l[2]-s[2]),f=(c[0]-s[0])*(l[1]-s[1])-(c[1]-s[1])*(l[0]-s[0]),p=Math.hypot(u,d,f);if(p<1e-6)return;u/=p,d/=p,f/=p;let m=u*o[0]+d*o[1]+f*o[2]<0;m&&(u=-u,d=-d,f=-f);let h=t.map((e,t)=>n(e,[u,d,f],r[t],a,i[t]));for(let n=1;n<t.length-1;n++)e.idx.push(h[0],h[m?n+1:n],h[m?n:n+1])}}}var qD=150,JD=520;function YD(e,t){let{key:n,B:r,groundAt:i,eyes:a,inland:o,boardRow:s,props:c,roofs:l,decal:u}=t,[d,f,p,m,h,g,_,v,y,b,x,S,C,T,E]=e,D=[];for(let t=15;t<e.length;t+=2)D.push([e[t],e[t+1]]);let O=ID[n],k=RD(LD(g*.37,_*.41,d)),A=Math.cos(v),j=Math.sin(v),M=4*y*b*x/100,N=x>=(d>=2?94:86)&&e!==s,P=(e,t,n)=>[g+e*A-n*j,t,_+e*j+n*A],F=WD(D)>0?D:D.slice().reverse(),I,ee;N?(I=[[-y,-b],[y,-b],[y,b],[-y,b]].map(([e,t])=>[g+e*A-t*j,_+e*j+t*A]),ee=[E,S,T,C]):(I=F,ee=I.map(()=>0));let te=I.map((e,t)=>{let n=I[(t+1)%I.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1e-6;return{a:e,b:n,len:r,n:[(n[1]-e[1])/r,-(n[0]-e[0])/r],clear:ee[t],long:N?Math.abs((n[0]-e[0])*A+(n[1]-e[1])*j)>r*.7:r>6}}),ne=1e9,re=-1e9,ie=(e,t)=>{let n=i(e,t);n<ne&&(ne=n),n>re&&(re=n)};for(let e of te)for(let t=0,n=Math.max(1,Math.ceil(e.len/2));t<=n;t++)ie(e.a[0]+(e.b[0]-e.a[0])*t/n,e.a[1]+(e.b[1]-e.a[1])*t/n);let ae=I.map(e=>e[0]),L=I.map(e=>e[1]);for(let e=Math.ceil((Math.min(...ae)-i.x0)/i.sx)*i.sx+i.x0;e<Math.max(...ae);e+=i.sx)for(let t=Math.ceil((Math.min(...L)-i.z0)/i.sz)*i.sz+i.z0;t<Math.max(...L);t+=i.sz)UD([e,t],I)&&ie(e,t);ie(g,_);let oe=Math.max(ne+(re-ne)*.5+.15,re-1.5),se=ne-.5,R;R=d===2?`terminal`:d===3?`hangar`:d===4?`tower`:p===4?`chapel`:n===`sxm`?d===1&&M>300?`resort`:d===1||p===3&&M>200?`villa`:p===1?`restaurant`:p===2?`shop`:p===6||M>900&&f<10?`shed`:M>650?`block`:M>170?`villa`:`cottage`:d===1||p===3?`guesthouse`:p===1?`restaurant`:p===2?`shop`:p===6?`shed`:M>600?`block`:M>230&&k()<.35?`guesthouse`:`creole`;let z=1e9,ce=oe+f/2;for(let e=0;e<a.length;e+=3)z=Math.min(z,(a[e]-g)**2+(a[e+1]-ce)**2+(a[e+2]-_)**2);z=Math.sqrt(z);let B=d>=2||z<qD?0:z<JD?1:2,V=new Re(`#`+e.coat[0]),H=VD(zD(O.accent,k),k),U=Math.floor(k()*90)+1,W=(e,t=V,n=H)=>({cells:BD(...e),tint:t,accent:n,seed:U,tw:PD(e[0])[1],th:PD(e[0])[2]}),le=W([`PLINTH`],V.clone().multiplyScalar(.88)),ue=W([`TRIM`],new Re(`#ffffff`)),G=(...e)=>r.poly(...e),de=[0,1,0],fe=(e,t,n,r,{vt:i=r.th,ao0:a=1,ao1:o=1,u0:s=0,v0:c=0}={})=>{let l=Math.max(1,Math.round(e.len/r.tw));G([[e.a[0],t,e.a[1]],[e.b[0],t,e.b[1]],[e.b[0],n,e.b[1]],[e.a[0],n,e.a[1]]],[[s,c],[s+l,c],[s+l,c+(n-t)/i],[s,c+(n-t)/i]],[a,a,o,o],r,[e.n[0],0,e.n[1]])},pe=(e,t,n,r)=>G(e,e.map(r),e.map(()=>1),t,n),me=R===`hangar`||R===`tower`||R===`terminal`?1:Math.max(1,Math.floor(f/2.9+.3)),he=R===`hangar`||R===`terminal`||R===`tower`?f:Math.min(3.4,Math.max(2.7,f/me)),ge=e===s,K=R===`tower`&&n===`sfg`?11.5:me*he,q=oe+(ge?n===`sxm`?17:5.1:K);(d===3||g===-646.8&&_===-24.9)&&c.hangars.push({loop:I,floorY:oe,Htop:q,obb:N});let _e={resort:[`ARCADE`,`ARCADE`,`W3`,`ARCADE`],block:p===2?[`SHOP`,`SHOP`,`W4`,`W1`]:[`W1`,`W4`,`W2`,`W1`],villa:[`W3`,`W1`,`W2`,`W1`],cottage:[`W2`,`W1`,`W2`,`W3`],shop:[`SHOP`,`SHOP`,`W4`,`SHOP`],restaurant:[`W4`,n===`sfg`?`CRE3`:`W3`,`W4`,`W2`],creole:[`CRE1`,`CRE2`,`CRE1`,`CRE3`],guesthouse:[`CRE1`,`CRE3`,`CRE2`,`CRE1`],chapel:[`W1`,`W1`,`W3`,`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[R],ve={resort:B===0?[`W3`,`W1`,`W3`,`W4`]:[`LOGGIA`,`LOGGIA`,`W3`,`W1`],block:[`W1`,`W4`,`W1`,`W2`],villa:[`W2`,`W1`,`W3`,`W4`],cottage:[`W2`,`W1`,`W2`,`W1`],shop:[`W1`,`W4`,`W2`,`W1`],restaurant:[`W4`,`W2`,`W4`,`W1`],creole:[`CRE1`,`CRE3`,`CRE1`,`CRE2`],guesthouse:[`CRE1`,`CRE3`,`CRE1`,`CRE3`],chapel:[`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[R],J={resort:[`BLANK`,`W1`,`BLANK`,`STAIR`],block:[`BLANK`,`W1`],terminal:[`BLANK`],tower:[`BLANK`],shed:[`HANGAR`],hangar:[`HANGAR`]}[R],ye=W(_e),be=W(ve),xe=J&&W(J),Se=W([`BLANK`]),Y=R!==`hangar`&&R!==`shed`&&R!==`tower`&&me>1||ge&&n===`sxm`,Ce=R===`terminal`?oe+6.4:oe+he,X=R===`terminal`||R===`hangar`||R===`shed`||R===`tower`?3.2:he,we=B===2||B===1&&oe-ne<.9;for(let e of te){let t=e.long||!xe,n=t?ye:xe,r=t?be:xe,i=we?se:oe,a=we?{v0:(se-oe)/X}:{};we||fe(e,se,oe,le,{vt:1.6,ao0:.74,ao1:.96}),e.len<2.2?fe(e,oe,q,Se):Y?(fe(e,i,Ce,n,{vt:X,ao0:we?.68:.62,ao1:.97,...a}),fe(e,Ce,q,r,{vt:X,ao0:.97,ao1:1})):fe(e,i,q,n,{vt:X,ao0:we?.7:.66,ao1:1,...a})}let Ee=n===`sxm`,De;De=R===`terminal`||R===`tower`||R===`block`?`flat`:R===`hangar`||R===`shed`?`gable`:m===1?`flat`:m===3?`gable`:m===2||m===4?`hip`:{resort:`flat`,villa:k()<.5?`hip`:`flat`,shop:Ee?`flat`:`gable`,restaurant:Ee?`flat`:`hip`,cottage:k()<.5?`hip`:`gable`,creole:`gable`,chapel:`gable`,guesthouse:`hip`}[R],!N&&De!==`flat`&&(De=x>62?`pyr`:`flat`);let Oe=!Ee||R===`shed`||R===`restaurant`||R===`cottage`&&k()<.4,ke=new Re(`#`+e.coat[1]);ge&&ke.set(Ee?`#ffffff`:`#ba5754`);let Ae=ge?`SEAM`:De===`flat`?`FLAT`:R===`hangar`?`SEAM`:Oe||R===`shed`?`TIN`:`TILE`,je=W([Ae],ke,ke),Me=PD(Ae)[1],Ne=new Re(`#ffffff`),Pe=W([`BLANK`]),Fe=q,Ie=B===2||!N?0:Math.max(0,Math.min(R===`creole`||R===`guesthouse`?.6:.45,h/2-.08));if(De===`flat`){let e=B>0?0:R===`terminal`?.5:R===`tower`?.3:.6,t=e?GD(I,.2):I,n=t.map(e=>new Te(e[0],e[1]));for(let[e,r,i]of w.triangulateShape(n,[]))pe([[t[e][0],q,t[e][1]],[t[r][0],q,t[r][1]],[t[i][0],q,t[i][1]]],je,de,e=>[e[0]/Me,e[2]/Me]);if(e){let n=W([`BLANK`],Ne);for(let t of te)fe(t,q,q+e,Pe,{vt:3.2,ao0:.96,ao1:1});t.forEach((r,i)=>{let a=(i+1)%t.length,o=t[a],s=I[i],c=I[a],l=Math.hypot(o[0]-r[0],o[1]-r[1])||1e-6,u=[-(o[1]-r[1])/l,0,(o[0]-r[0])/l];G([[r[0],q,r[1]],[o[0],q,o[1]],[o[0],q+e,o[1]],[r[0],q+e,r[1]]],[[0,0],[l/3.2,0],[l/3.2,e/3.2],[0,e/3.2]],[.62,.62,.92,.92],Pe,u),G([[s[0],q+e,s[1]],[c[0],q+e,c[1]],[o[0],q+e,o[1]],[r[0],q+e,r[1]]],[[0,0],[1,0],[1,1],[0,1]],[1,1,1,1],n,de)}),Fe+=e}}else if(De===`pyr`){let e=Math.min(3.4,.3*Math.sqrt(M)+.6),t=I.reduce((e,t)=>[e[0]+t[0]/I.length,e[1]+t[1]/I.length],[0,0]),n=e*1.35;for(let r of te)G([[r.a[0],q,r.a[1]],[r.b[0],q,r.b[1]],[t[0],q+e,t[1]]],[[0,0],[r.len/Me,0],[r.len/2/Me,n/Me]],[1,1,1],je,[r.n[0],.8,r.n[1]]);Fe+=e}else{let e=R===`hangar`?9:R===`shed`?12:R===`creole`||R===`chapel`?36:R===`guesthouse`?30:24,t=b,n=y,r=Math.min(Math.tan(e*FD),(R===`hangar`||R===`shed`?2.6:3.4)/t),i=Math.min(Ie,.35),a=q-Ie*r,o=q+t*r,s=Math.hypot(t+Ie,o-a),c=(e,t,n)=>P(e,t,n);if(De===`gable`){let e=(2*n+2*i)/Me;for(let r of[-1,1])G([c(-n-i,a,r*(t+Ie)),c(n+i,a,r*(t+Ie)),c(n+i,o,0),c(-n-i,o,0)],[[0,0],[e,0],[e,s/Me],[0,s/Me]],[1,1,1,1],je,[-j*r,.8,A*r]);for(let e of[-1,1])G([c(e*n,q,-t),c(e*n,q,t),c(e*n,o,0)],[[0,0],[2*t/3.2,0],[t/3.2,(o-q)/3.2]],[.95,.95,1],Pe,[A*e,0,j*e]);if(B===0&&i>0)for(let e of[-1,1])for(let r of[-1,1]){let s=c(e*(n+i),a,r*(t+Ie)),l=c(e*(n+i),o,0);G([s,l,[l[0],l[1]-.2,l[2]],[s[0],s[1]-.2,s[2]]],[[0,0],[1,0],[1,.12],[0,.12]],[1,1,.85,.85],ue,[A*e,0,j*e])}}else{let e=Math.max(0,n-t),r=2*n+2*Ie,i=2*t+2*Ie,l=c(-e,o,0),u=c(e,o,0),d=[c(-n-Ie,a,-t-Ie),c(n+Ie,a,-t-Ie),c(n+Ie,a,t+Ie),c(-n-Ie,a,t+Ie)],f=(t+Ie)/Me,p=(r-t-Ie)/Me,m=s/Me;G([d[0],d[1],u,l],[[0,0],[r/Me,0],[p,m],[f,m]],[1,1,1,1],je,[j,.8,-A]),G([d[3],d[2],u,l],[[0,0],[r/Me,0],[p,m],[f,m]],[1,1,1,1],je,[-j,.8,A]),G([d[1],d[2],u],[[0,0],[i/Me,0],[i/2/Me,m]],[1,1,1],je,[A,.8,j]),G([d[0],d[3],l],[[0,0],[i/Me,0],[i/2/Me,m]],[1,1,1],je,[-A,.8,-j])}if(B===0&&Ie>.2)for(let e of[-1,1]){let r=c(-n-i,a,e*(t+Ie)),o=c(n+i,a,e*(t+Ie));G([r,o,[o[0],o[1]-.16,o[2]],[r[0],r[1]-.16,r[2]]],[[0,0],[2*n/1.6,0],[2*n/1.6,.1],[0,.1]],[1,1,.8,.8],ue,[-j*e,0,A*e])}Fe=o}let Le=te.filter(e=>e.long),ze=()=>{if(!N||B===2)return;let e=W([`STAIR`]),t=W([`BLANK`]),n=VD(zD(O.caps,k),k),r=W([`TILE`],n,n);for(let n of Le){if(n.clear<1.8||n.len<14)continue;let i=n.len>70?3:n.len>36?2:1,a=1.2,o=3.4,s=q+(De===`flat`?1.5:.3);for(let c=0;c<i;c++){let l=(c+.5)/i,u=n.a[0]+(n.b[0]-n.a[0])*l,d=n.a[1]+(n.b[1]-n.a[1])*l,f=(n.b[0]-n.a[0])/n.len,p=(n.b[1]-n.a[1])/n.len,m=(e,t)=>[u+f*e+n.n[0]*t,d+p*e+n.n[1]*t],[h,g,_,v]=[m(-1.7,0),m(o/2,0),m(o/2,a),m(-1.7,a)],y=(e,t,n,r,i)=>G([[e[0],oe,e[1]],[t[0],oe,t[1]],[t[0],s,t[1]],[e[0],s,e[1]]],[[0,0],[i/3.2,0],[i/3.2,(s-oe)/he],[0,(s-oe)/he]],[.7,.7,1,1],n,r);y(v,_,e,[n.n[0],0,n.n[1]],o),y(h,v,t,[-f,0,-p],a),y(_,g,t,[f,0,p],a);let b=(h[0]+_[0])/2,x=(h[1]+_[1])/2,S=[h,g,_,v].map(e=>[b+(e[0]-b)*1.14,x+(e[1]-x)*1.14]);S.forEach((e,t)=>{let n=S[(t+1)%4];G([[e[0],s,e[1]],[n[0],s,n[1]],[b,s+1.7,x]],[[0,0],[1.5,0],[.75,1.2]],[1,1,1],r,[(e[0]+n[0])/2-b,.8,(e[1]+n[1])/2-x])})}}Fe=Math.max(Fe,q+3.4)},Be=()=>{if(B!==0||!N)return;let e=W([`RAIL`],Ne),t=W([`FLAT`],Ne),n=W([`BLANK`],Ne);for(let r of Le){if(r.clear<2.4||r.len<10)continue;let i=1.1,a=r.len-2,o=(r.b[0]-r.a[0])/r.len,s=(r.b[1]-r.a[1])/r.len;for(let c=1;c<me;c++){let l=oe+c*he,u=[r.a[0]+o,r.a[1]+s],d=(e,t)=>[u[0]+o*e+r.n[0]*t,l,u[1]+s*e+r.n[1]*t];G([d(0,0),d(a,0),d(a,i),d(0,i)],[[0,0],[a/3.2,0],[a/3.2,i/3.2],[0,i/3.2]],[.8,.8,.9,.9],t,de);let f=d(0,i),p=d(a,i);G([f,p,[p[0],l-.22,p[2]],[f[0],l-.22,f[2]]],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],n,[r.n[0],0,r.n[1]]),G([f,p,[p[0],l+1,p[2]],[f[0],l+1,f[2]]],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],e,[r.n[0],0,r.n[1]])}}},Ve=e=>{if(!N||B===2)return;let t=Le.filter(e=>e.clear>=2.6).sort((e,t)=>t.clear-e.clear)[0];if(!t)return;let n=Math.min(2.2,t.clear-.5),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=[t.a[0]+r*.5,t.a[1]+i*.5],o=t.len-1,s=W([`DECK`],Ne),c=W([`RAIL`],Ne),l=W([`GINGER`],Ne),u=(e,n,o)=>[a[0]+r*e+t.n[0]*n,o,a[1]+i*e+t.n[1]*n],d=[t.n[0],0,t.n[1]],f=W([`TIN`],ke,ke);for(let r=0;r<e;r++){let i=oe+r*he+.02,a=oe+(r+1)*he-.4,p=a-.4;G([u(0,0,i),u(o,0,i),u(o,n,i),u(0,n,i)],[[0,0],[o/2.4,0],[o/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],s,de),r===0&&G([u(0,n,i),u(o,n,i),u(o,n,se+.2),u(0,n,se+.2)],[[0,0],[o/3.2,0],[o/3.2,(i-se)/1.6],[0,(i-se)/1.6]],[.85,.85,.5,.5],le,d),G([u(0,n,i),u(o,n,i),u(o,n,i+1),u(0,n,i+1)],[[0,0],[o/3.2,0],[o/3.2,1],[0,1]],[.9,.9,1,1],c,d),r===e-1&&(G([u(0,n,p-.45),u(o,n,p-.45),u(o,n,p),u(0,n,p)],[[0,0],[o/1.6,0],[o/1.6,1],[0,1]],[1,1,1,1],l,d),G([u(-.2,0,a),u(o+.2,0,a),u(o+.2,n+.25,p),u(-.2,n+.25,p)],[[0,0],[o/2.4,0],[o/2.4,(n+.25)/2.4],[0,(n+.25)/2.4]],[1,1,1,1],f,[t.n[0]*.5,1,t.n[1]*.5]))}let p=Math.max(2,Math.round(o/2.8)),m=oe+.02,h=oe+e*he-.8;for(let e=0;e<=p;e++){let r=o*e/p,i=.1;for(let[e,a]of[[u(r-i,n,0),u(r+i,n,0)],[u(r,n-i,0),u(r,n+i,0)]])G([[e[0],m,e[2]],[a[0],m,a[2]],[a[0],h,a[2]],[e[0],h,e[2]]],[[0,0],[.2,0],[.2,(h-m)/1.6],[0,(h-m)/1.6]],[.9,.9,1,1],ue,[t.n[0],0,t.n[1]])}},He=()=>{if(B!==0||!N)return;let e=W([`AWNING`],Ne);for(let t of Le){if(t.clear<2.2||t.len<4)continue;let n=(t.b[0]-t.a[0])/t.len,r=(t.b[1]-t.a[1])/t.len,i=oe+2.7,a=1.4,o=[t.a[0]+n*.4,t.a[1]+r*.4],s=t.len-.8,c=(e,i,a)=>[o[0]+n*e+t.n[0]*i,a,o[1]+r*e+t.n[1]*i];G([c(0,0,i),c(s,0,i),c(s,a,i-.45),c(0,a,i-.45)],[[0,0],[s/1.2,0],[s/1.2,a/1.2],[0,a/1.2]],[1,1,.85,.85],e,[t.n[0]*.5,1,t.n[1]*.5]);break}},Ue=()=>{if(B===2||!N)return;let e=Le.filter(e=>e.clear>=3.2).sort((e,t)=>o(e.a[0]+e.n[0]*9,e.a[1]+e.n[1]*9)-o(t.a[0]+t.n[0]*9,t.a[1]+t.n[1]*9))[0];if(!e)return;let t=e,n=Math.min(3.4,t.clear-.6),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=t.len-.6,s=[t.a[0]+r*.3,t.a[1]+i*.3],c=oe+.03,l=(e,n,a)=>[s[0]+r*e+t.n[0]*n,a,s[1]+i*e+t.n[1]*n];G([l(0,0,c),l(a,0,c),l(a,n,c),l(0,n,c)],[[0,0],[a/2.4,0],[a/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],W([`DECK`],Ne),de),G([l(0,n,c),l(a,n,c),l(a,n,se+.1),l(0,n,se+.1)],[[0,0],[a/3.2,0],[a/3.2,(c-se)/1.6],[0,(c-se)/1.6]],[.85,.85,.5,.5],le,[t.n[0],0,t.n[1]]),G([l(0,n,c),l(a,n,c),l(a,n,c+1),l(0,n,c+1)],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],W([`RAIL`],Ne),[t.n[0],0,t.n[1]])};if(R===`resort`)ze(),Be();else if(R===`creole`)Ve(1);else if(R===`guesthouse`)Ve(me>1?2:1);else if(R===`villa`&&De!==`flat`&&n===`sfg`)Ve(1);else if(R===`shop`||R===`block`&&p===2)He();else if(R===`restaurant`)Ue(),He();else if(R===`block`)ze();else if(ge)Fe=kD(r,BD,n,te,oe,q);else if(R===`terminal`&&N&&e!==s){let e=Le.filter(e=>e.clear>=4).sort((e,t)=>t.len-e.len)[0];if(e){let t=3.2,n=q-.45,r=(e.b[0]-e.a[0])/e.len,i=(e.b[1]-e.a[1])/e.len,a=(t,n,a)=>[e.a[0]+r*t+e.n[0]*n,a,e.a[1]+i*t+e.n[1]*n];G([a(0,0,n),a(e.len,0,n),a(e.len,t,n),a(0,t,n)],[[0,0],[e.len/4,0],[e.len/4,t/4],[0,t/4]],[1,1,1,1],W([`FLAT`],new Re(`#e9e8e4`)),de),G([a(0,t,n),a(e.len,t,n),a(e.len,t,n-.35),a(0,t,n-.35)],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],W([`BLANK`],new Re(`#f1f0ec`)),[e.n[0],0,e.n[1]])}}else R===`tower`&&(Fe=OD(r,BD,n,P,q,y,b));if(De===`flat`&&B<2&&N&&(R===`resort`||R===`block`||R===`villa`||R===`shed`)){let e=R===`resort`?Math.min(5,1+Math.floor(M/400)):+(k()<.6);for(let t=0;t<e;t++){let e=P((k()*2-1)*(y-2.2),q,(k()*2-1)*(b-2.2));(k()<.55?c.ac:c.tank).push([e[0],q,e[2],k()*6.28,.85+k()*.5,k()])}}if(B===0||B===1&&M>120){let e=GD(I,-(R===`resort`||R===`terminal`?3:1.8));I.forEach((t,n)=>{let r=(n+1)%I.length,a=I[r],o=e[n],s=e[r],c=(o[0]+s[0]-t[0]-a[0])/2,l=(o[1]+s[1]-t[1]-a[1])/2,d=Math.hypot(c,l)||1,f=(e,t,n)=>(u.pos.push(e,i(e,t)+.14,t),u.col.push(.03,.03,.035,n),u.out.push(c/d,l/d),u.n++),p=f(t[0],t[1],.42),m=f(a[0],a[1],.42),h=f(s[0],s[1],0),g=f(o[0],o[1],0);u.idx.push(p,h,g,p,m,h)})}let We=I.map(e=>e[0]),Ge=I.map(e=>e[1]);for(let e=Math.floor(Math.min(...We)/16);e<=Math.floor(Math.max(...We)/16);e++)for(let t=Math.floor(Math.min(...Ge)/16);t<=Math.floor(Math.max(...Ge)/16);t++)l.set(e+`,`+t,Math.max(Fe,l.get(e+`,`+t)||0));return B}async function XD(e,t,n,{eyes:r,inland:i,site:a,rest:o}){let s=KD(),c={ac:[],tank:[],hangars:[]},l=new Map,u={pos:[],col:[],out:[],idx:[],n:0},d=e.filter(e=>e[0]===2),f=a&&d.length?d.reduce((e,t)=>Math.hypot(t[5]-a.x,t[6]-a.z)<Math.hypot(e[5]-a.x,e[6]-a.z)?t:e):null,p=[0,0,0],m=[0,0,0],h=0;for(let[a,d]of e.entries()){let e=s.a.idx.length/3,g=YD(d,{key:t,B:s,groundAt:n,eyes:r,inland:i,boardRow:f,props:c,roofs:l,decal:u});p[g]++,m[g]+=s.a.idx.length/3-e,d.beside&&(h=s.a.idx.length),o?await o():a%80==79&&await new Promise(e=>setTimeout(e))}let g=s.a.idx.length,_=f?AD(s,BD,t,n,l):[];return{B:s,props:c,roofs:l,decal:u,lods:p,lodTris:m,mainIndices:g,besideIndices:h,fleet:_}}function ZD(e){let t=[],n=new Float32Array(9);for(let r=0;r<=200;r++)e(r/200,n),t.push(n[3],n[4],n[5]),t.push(n[0]+(n[3]-n[0])*2.8,n[4],n[2]+(n[5]-n[2])*2.8);return t}function QD(e,t){return e[t].forEach((n,r)=>{n.coat=e.coats[t][r]}),[...e.beside[t].map(([e,t,n,r,i,a,o,s,c,l,...u])=>{let d=Math.cos(a),f=Math.sin(a),p=u.length?u:[[-o,-s],[o,-s],[o,s],[-o,s]].flatMap(([e,t])=>[r+e*d-t*f,i+e*f+t*d]);return Object.assign([e,t,0,n,0,r,i,a,o,s,u.length?70:100,0,0,0,0,...p],{coat:[c,l],beside:!0})}),...e[t]]}var $D={sxm:`sfg`,sfg:`sxm`};async function eO(e,t){let{bitmap:n}=await bn(async()=>{let{bitmap:e}=await import(`./boats-BwHVgI_Z.js`).then(e=>e.h);return{bitmap:e}},__vite__mapDeps([0,1,2]),import.meta.url),[r,i,a,o]=await Promise.all([fetch(jD,{signal:t}),...[`facade`,`facade-n`,`facade-m`].map(e=>n(e+`.webp`,MD(e),t,!0))]);if(!r.ok)throw Error(`town ${r.status}`);i.colorSpace=R;for(let e of[i,a,o])e.anisotropy=4;let s=await r.json(),c=[`-1163.6,0.7`,`-1252.4,13`,`-1147.2,-75.5`,`-1168.9,-25`,`-1465.5,-5.3`,`-1338.8,-8.4`,`-1394.5,-87.7`],l=e=>QD(s,e).filter(e=>!c.includes(e[5]+`,`+e[6]));return{rows:l(e),other:l($D[e]).filter(e=>!e.beside),albedo:i,nrm:a,mask:o}}var tO=Cn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`),nO=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`;async function rO(e,t,n,r,i,a,o,s,c){let l=await XD(n.rows,t,r,{eyes:o,inland:s,site:c});i.hangars={value:l.props.hangars},i.sunDir||={value:new Z(-.7,.14,-.7)};let u={dusk:a,facadeMap:{value:n.albedo},facadeNrm:{value:n.nrm},facadeMask:{value:n.mask},nStrength:{value:1.5}};for(let t of[n.albedo,n.nrm,n.mask])e(t);let d=e(new _({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.95}));d.onBeforeCompile=e=>{Object.assign(e.uniforms,i,u),e.vertexShader=`attribute vec4 acc; attribute vec2 cel; varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT; varying vec3 vTop;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAcc = acc; vCel = cel; vUvT = uv; vTop = vec3(position.xz, normal.y);`),e.fragmentShader=`${nO}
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
        totalEmissiveRadiance += vec3(1., .62, .3) * pow(1. - max(dot(Nw, Vw), 0.), 3.) * max(dot(Nw, sunDir), 0.) * .22 * (1. - fMsk.r) * (1. - dusk);`).replace(`#include <fog_fragment>`,tO+`
gl_FragColor.a = 1. - .8 * glowing;`)};let f=e(new wt({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));f.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute vec2 away; uniform vec3 keyDir; varying float vBounce;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBounce = max(dot(away, normalize(keyDir.xz + 1e-4)), 0.);`),e.fragmentShader=`varying float vBounce;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(vColor.rgb, vec3(.95, .6, .3), vBounce * .8); diffuseColor.a *= vColor.a * mix(1., .55, vBounce);`)};let p=({B:{a:t},props:n,decal:r})=>{let a=e(new Je);a.setAttribute(`position`,new v(t.pos,3)),a.setAttribute(`normal`,new v(t.nor,3)),a.setAttribute(`uv`,new v(t.uv,2)),a.setAttribute(`color`,new v(t.col,3)),a.setAttribute(`acc`,new v(t.acc,4)),a.setAttribute(`cel`,new v(t.cel,2)),a.setIndex(new oe(t.idx,1)),a.computeBoundingSphere();let o=new X(a,d);o.name=`buildings`,o.renderOrder=-.9;let s=new G;if(s.name=`town`,s.add(o),r.n){let t=e(new Je);t.setAttribute(`position`,new v(r.pos,3)),t.setAttribute(`color`,new v(r.col,4)),t.setAttribute(`away`,new v(r.out,2)),t.setIndex(new oe(r.idx,1));let n=new X(t,f);n.name=`contact`,n.renderOrder=1,s.add(n)}let c=(t,n,r)=>{if(!n.length)return;let a=e(new _({color:r,roughness:.7,metalness:.1,envMapIntensity:.8}));a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.fragmentShader=nO+`
`+e.fragmentShader.replace(`#include <fog_fragment>`,tO)};let o=new he(e(t),a,n.length),c=new Dt,l=new Re;n.forEach(([e,t,n,r,i,a],s)=>{c.makeRotationY(r).scale({x:i,y:i,z:i}).setPosition(e,t,n),o.setMatrixAt(s,c),o.setColorAt(s,l.set(`#ffffff`).multiplyScalar(.8+a*.25))}),o.computeBoundingSphere(),s.add(o)};return c(new ut(1.1,.9,.8).translate(0,.45,0),n.ac,`#c9ccd0`),c(new St(.62,.62,1.5,10).translate(0,.75,0),n.tank,`#e8e8e4`),s},m=p(l),h=m.children[0],g=h.geometry,{roofs:y,lods:b,mainIndices:x,besideIndices:S,fleet:C}=l,w=n.rows.filter(e=>e.beside).map(e=>new A(new Z(e[5],r(e[5],e[6]),e[6]),40)),T=new se,E=new Dt,D=e=>{let t=e.position,n=(t.x-c.x)**2+(t.z-c.z)**2+t.y**2<2400**2;e.updateMatrixWorld(),T.setFromProjectionMatrix(E.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let r=!m.userData.flying&&w.some(e=>T.intersectsSphere(e))?0:S;return g.setDrawRange(r,(n?g.index.count:x)-r),n};return h.userData.across=async(e,r,i)=>{let a=$D[t],o=e.island.airports[a],s=Ut(o.runway),c=Bt(o,s,r),l=await XD(n.other,a,Object.assign((e,t)=>r(e,t),{x0:0,z0:0,sx:8,sz:8}),{eyes:ZD(an(a,s,c,3)),inland:e.far.inland,site:c,rest:i}),u=p(l),d=u.children[0];u.name=`town across`,d.name=`buildings across`,d.castShadow=!0;let{center:f,radius:m}=d.geometry.boundingSphere;return u.userData.update=e=>{u.visible=e.position.distanceTo(f)-m<3500},d.onBeforeRender=()=>{d.receiveShadow=h.receiveShadow},u},m.userData={roofs:y,lods:b,update:D,fleet:C,tris:(l.B.a.idx.length+l.decal.idx.length)/3},m}var iO=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return w.area(t.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},aO=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([-1560+e[n]/4,-220+e[n+1]/4]);return t},oO=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},sO=(...e)=>{let t=Math.sin(e.reduce((e,t,n)=>e+t*(12.9898+65.233*n),1.7))*43758.5453;return t-Math.floor(t)},cO={sonesta:iO(705,625,735,590,840,585,905,590,1e3,585,1045,640,1030,690,960,715,900,735,830,735,780,700,715,690),roof:iO(1510,960,1540,925,1610,925,1655,945,1735,912,1755,975,1660,1030,1580,1050,1530,1030,1512,1e3),plage:iO(1105,960,1150,935,1215,945,1240,1010,1235,1080,1210,1120,1160,1110,1125,1060,1105,1010),point:iO(385,1e3,410,960,460,945,520,965,535,1010,520,1055,470,1080,400,1080),edge:iO(0,1020,45,1015,90,1035,130,1075,135,1090,95,1085,50,1070,0,1070),sun:iO(0,945,45,925,100,935,140,985,135,1040,95,1030,45,1010,0,1012),swim:iO(655,690,690,664,716,680,712,700,680,712),tents:iO(515,900,638,808,692,868,568,968),bar:iO(582,985,655,940,672,972,602,1015)},lO=[...Object.values(cO),...Mt.hotels,...Mt.maho],uO=lO.map(e=>{let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return[Math.min(...t)-4,Math.max(...t)+4,Math.min(...n)-4,Math.max(...n)+4]}),dO=(e,t)=>e>-1575&&e<-1095&&t>-160&&t<100&&lO.some((n,r)=>e>uO[r][0]&&e<uO[r][1]&&t>uO[r][2]&&t<uO[r][3]&&[[0,0],[4,0],[-4,0],[0,4],[0,-4]].some(([r,i])=>oO(n,e+r,t+i))),fO=`#f7f5ee`,pO=`#f7f5ee plaster`,mO=`#efe6d2 plaster`,hO=`#d3c6b0 paving`,gO=`#aca293 rubble`,_O=`#7d8a72 roof`,vO=`#b58e68 wood`,yO=[`#16303b glass`,`#1c3a46 glass`,`#132933 glass`,`#21424d glass`],bO=[`#cfc9ba glass`,`#bdb39d glass`,`#c9d0cf glass`,`#a9a08f glass`],xO=[`#e9e4d8`,`#7a5c43 wood`,`#4d555a`,`#d9d4c6`],SO=[`#e8ecee cloth`,`#3f9fb5 cloth`,`#e08a4a cloth`,`#d9d2b8 cloth`,`#c8505a cloth`],CO=[`#ece8de cloth`,`#ece8de cloth`,`#e4dccb cloth`,`#dfe5e6 cloth`];function wO(e){let{quad:t,panel:n,cap:r,sides:i,slab:a,box:o,tri:s,round:c,mark:l,axis:u,pen:d,height:f,finish:p}=e,m=[];m.pools=[];let h=m.shade={at:[],dark:[]},g=(e,t)=>{let n=d.part;d.part=e,t(),d.part=n},_=m.fine=[],v=e=>{let t=d.nook;_.push(()=>{d.nook=t,e(),d.nook=null})},y=([e,t],n)=>[e,n,t],b=e=>Math.max(...e.map(e=>f(...e))),x=e=>Math.min(...e.map(e=>f(...e)));function S(e,r,a,s,c,f=r-1){let p=c.floor||3.3,h=c.depth||1.7,_=r+s*p;g(`cast`,()=>i(c.foot||gO,e,f,r+a*p));for(let i=0;i<e.length;i++){let{at:f,length:b}=u(e[i],e[(i+1)%e.length]),[x,S]=f(0,0),w=f(1,0)[0]-x,T=f(1,0)[1]-S;for(let e=0;e<b;e+=8)l(f(e,4),12,_+4);if(d.part=-w<-.05||T>.92?`far`:`plain`,a||C(f,b,r,c.foot===gO?`#8a7858 plaster`:`#d8d2c2 plaster`),b<7){g(`cast`,()=>n(c.wall,f(0,0),f(b,0),r+a*p,_));for(let e=a;b>2.6&&e<s;e++){let t=r+e*p;n(fO,f(b/2-.75,-.05),f(b/2+.75,-.05),t+.8,t+2.45),n(yO[e%4],f(b/2-.62,-.09),f(b/2+.62,-.09),t+.93,t+2.32),v(()=>{o(f,fO,b/2,-.1,1.7,.2,t+.72,t+.8),n(fO,f(b/2-.03,-.11),f(b/2+.03,-.11),t+.93,t+2.32)})}continue}let D=.55,O=Math.max(1,Math.round((b-2*D)/4.1)),k=(b-2*D)/O;g(`cast`,()=>{for(let[e,t]of[[0,D],[b-D,b]])n(c.wall,f(e,0),f(t,0),r+a*p,_)});for(let e=a;e<s;e++){let a=r+e*p,s=a+p-.26;n(c.slab,f(D,-.06),f(b-D,-.06),a+p-.28,a+p+.06),(e||c.rail!==`glass`)&&o(f,`#e4e6e4`,b/2,0,b-2*D,.08,a+.98,a+1.05);for(let r=0;r<O;r++){let l=D+r*k,u=k/2,_=sO(i,e,r),b=sO(e,r,i+7),x=a+.05,S=a+2.4;d.enter(f(l,0),w,T,s,k),t(hO,y(f(l,0),a+.02),y(f(l,h),a+.02),y(f(l+k,h),a+.02),y(f(l+k,0),a+.02)),t(c.wall,y(f(l,0),s),y(f(l,h),s),y(f(l+k,h),s),y(f(l+k,0),s)),g(`cast`,()=>n(c.wall,f(l,h),f(l+k,h),a,a+p));for(let e of[l+.07,l+k-.07])n(c.wall,f(e,.05),f(e,h),a,s);n(fO,f(l+.38,h-.04),f(l+k-.38,h-.04),x,S+.08);for(let[t,a,o]of[[0,l+.47,l+u-.035],[1,l+u+.035,l+k-.47]]){let s=sO(r,t,e+i*5),c=s<.34?0:s<.5?o-a:(o-a)*(.18+.3*sO(e,t,r)),l=t?o-c:a+c,u=b>.9&&t?`#0b1114`:yO[Math.floor(_*4)],d=bO[Math.floor(b*4)];c<o-a&&n(u,f(t?a:l,h-.07),f(t?l:o,h-.07),x+.07,S),c&&n(d,f(t?l:a,h-.07),f(t?o:l,h-.07),x+.07,S)}m.push([f(l+.48,h-.1),f(l+k-.48,h-.1),x+.05,S]),v(()=>{n(`#c9c4b8`,f(l+u-.02,h-.1),f(l+u+.02,h-.1),x+.9,x+1.25);let s=(e,r,i,s)=>{let c=Math.cos(i),u=Math.sin(i),d=(t,n)=>f(l+e+t*c-n*u,r+t*u+n*c);o(d,s,0,0,.56,.54,a+.36,a+.44);for(let e of[-.24,.24])n(s,d(e,-.24),d(e,.24),a+.03,a+.62);t(s,y(d(-.27,.24),a+.44),y(d(.27,.24),a+.44),y(d(.27,.38),a+.98),y(d(-.27,.38),a+.98))},d=xO[Math.floor(sO(i,3)*2.99)+(_>.93)];if(_<.62&&(s(k*.24,h*.5,.5+b,d),o(f,d,l+k*.24+.75,h*.55,.42,.42,a+.46,a+.5),n(d,f(l+k*.24+.73,h*.55),f(l+k*.24+.77,h*.55),a+.03,a+.46)),_<.4&&s(k*.24+1.5,h*.5,-.6-b,d),_>.72&&_<.82&&(o(f,d,l+k*.55,h*.5,1.75,.62,a+.3,a+.38),t(CO[r%4],y(f(l+k*.55-.85,h*.5-.3),a+.42),y(f(l+k*.55-.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5+.3),a+.42),y(f(l+k*.55+.85,h*.5-.3),a+.42))),c.rail===`glass`&&b>.1&&b<.19){let i=l+k*(.2+.5*_);for(let t of[-.07,.07])n(SO[(r+e)%5],f(i,t),f(i+.72,t),a+(t<0?.42:.6),a+1.08);t(SO[(r+e)%5],y(f(i,-.07),a+1.08),y(f(i,.07),a+1.08),y(f(i+.72,.07),a+1.08),y(f(i+.72,-.07),a+1.08))}}),(e||c.rail!==`glass`)&&n(c.rail===`solid`?c.tint:c.tint+` rail`,f(l,0),f(l+k,0),a+.06,a+(c.rail===`solid`?.98:.96)),d.nook=null,c.plants&&_>.25&&v(()=>{for(let t=0;t<2;t++)E(f(l+k*(t+.5)/2,-.12),a+.85,.3,.45+.4*sO(i,e,r,t),9)})}for(let e=0;e<=O;e++){let t=D+e*k;c.fin&&e%4==0?o(f,c.fin,t,h/2-.15,.32,h+.3,a-.2,a+p):n(c.wall,f(t-.07,.05),f(t+.07,.05),a,s)}}}return d.part=`plain`,T(e,_,c),_}function C(e,t,r,i){let a=Math.floor(t/4.6),o=t/Math.max(1,a);for(let c=0;c<a;c++){let a=(c+.5)*o,l=Math.max(f(...e(a-1.5,-.5)),f(...e(a+1.5,-.5)));for(let t=r-3.3;t>l-.5;t-=3.3){n(i,e(a-1.7,-.05),e(a+1.7,-.05),t,t+2.75),n(`#1d2c33 glass`,e(a-1.45,-.09),e(a+1.45,-.09),t,t+2.1);for(let n=0;n<6;n++){let r=Math.PI*n/6,i=Math.PI*(n+1)/6;s(`#1d2c33 glass`,y(e(a,-.09),t+2.1),y(e(a+1.45*Math.cos(r),-.09),t+2.1+.5*Math.sin(r)),y(e(a+1.45*Math.cos(i),-.09),t+2.1+.5*Math.sin(i)))}}sO(a,t)>.25&&v(()=>E(e(a,-1),l-.2,.7+.6*sO(a,r),1+.7*sO(t,a),34))}}function T(e,i,{parapet:a=pO,roof:o=_O}){g(`cast`,()=>r(o,e,i+.05));for(let r=0;r<e.length;r++){let{at:o,length:s}=u(e[r],e[(r+1)%e.length]);n(a,o(0,0),o(s,0),i,i+.85),n(a,o(.3,.35),o(s-.3,.35),i,i+.85),t(a,y(o(0,0),i+.85),y(o(.3,.35),i+.85),y(o(s-.3,.35),i+.85),y(o(s,0),i+.85))}}function E([e,n],r,i,a,o){let s=sO(e,n)>.8?[`#b03a78 leaf`,`#c9508c leaf`]:null;for(let c=0;c<o;c++){let l=(c+.5)/o,u=c*2.39996+e,d=i*Math.sqrt(1-(l*1.7-.7)**2*.96)*(.75+.4*sO(e,c,n)),f=Math.min(.33,i*.5)*(.8+.5*sO(c,n)),p=[e+Math.cos(u)*d,r+a*l,n+Math.sin(u)*d],m=u+1.2*(sO(n,c)-.5),h=Math.cos(m),g=Math.sin(m),_=.15+.9*sO(c,e),v=[p[0]+h*f,p[1]+_*f,p[2]+g*f],y=[p[0]-g*f*.42,p[1]+f*.22,p[2]+h*f*.42],b=[p[0]+g*f*.42,p[1]+f*.18,p[2]-h*f*.42],x=[p[0]-h*f*.6,p[1]-.25*f,p[2]-g*f*.6],S=s&&l>.45&&c%3?s[c%2]:l<.3?`#2f4a22 leaf`:[`#3d5f2b leaf`,`#4c7434 leaf`,`#5b8440 leaf`][c%3];t(S,x,b,v,y)}}let D=(e,t,n)=>{let r=e.map(e=>e[0]),i=e.map(e=>e[1]),a=u([0,0],[1,0]).at;for(let s=0,c=0;s<n*9&&c<n;s++){let l=Math.min(...r)+sO(s,n)*(Math.max(...r)-Math.min(...r)),u=Math.min(...i)+sO(n,s,3)*(Math.max(...i)-Math.min(...i));[[-2,-2],[2,-2],[2,2],[-2,2]].some(([t,n])=>!oO(e,l+t,u+n))||(c++,o((e,t)=>a(l+e,u+t),c%5?`#c4c8c8`:fO,0,0,c%5?1.5:3.6,c%5?1.1:3,t,t+(c%5?1:2.6),c%5?`#8f9696`:_O))}};function O(e,n){let[r,i,,a]=e,o=u(r,i),s=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.sign((a[0]-r[0])*-(i[1]-r[1])+(a[1]-r[1])*(i[0]-r[0]));for(let e=0;e+1.7<s;e+=2.2)for(let r=0;r+5.8<o.length;r+=6){let i=(e,t,r)=>y(o.at(e,c*t),n+r);t(`#16233a glass`,i(r,e,.3),i(r+5.7,e,.3),i(r+5.7,e+1.7,.75),i(r,e+1.7,.75)),t(`#5d7190`,i(r,e+.82,.54),i(r+5.7,e+.82,.54),i(r+5.7,e+.88,.56),i(r,e+.88,.56))}}let k=e=>{for(let t=0;t<2;t++)e=e.flatMap((t,n)=>{let r=e[(n+1)%e.length];return[[t[0]*.75+r[0]*.25,t[1]*.75+r[1]*.25],[t[0]*.25+r[0]*.75,t[1]*.25+r[1]*.75]]});return e},A=e=>w.area(e.map(([e,t])=>({x:e,y:t})));function j(e,i){e=k(A(e)>0?e:[...e].reverse());let a=GD(e,-.5),o=GD(e,-1.3),s=e.length,c=i+.15,l=i+.04,d=GD(e,1.5);A(d)>.3*A(e)||(d=GD(e,.4));for(let r=0;r<s;r++){let u=(r+1)%s;t(`#e9e2d3 coping`,y(e[r],c),y(e[u],c),y(a[u],c),y(a[r],c)),n(`#d9d0bf`,a[r],a[u],i-.1,c),n(`#2f86a8 mosaic`,e[r],e[u],l-.05,c);let f=y(a[r],i+.02),p=y(a[u],i+.02),[m,g]=[o[r],o[u]].map(e=>y(e,i+.02));for(let[e,t]of[[f,.6],[m,0],[g,0],[f,.6],[g,0],[p,.6]])h.at.push(...e),h.dark.push(t);t(`#7ccfd2 water`,y(e[r],l),y(e[u],l),y(d[u],l),y(d[r],l),1,1,.55,.55)}r(`#7ccfd2 water`,d,l,.55),v(()=>{for(let n of[Math.floor(s*.2),Math.floor(s*.7)]){let{at:r}=u(e[n],e[(n+1)%s]);for(let e of[-.25,.25])for(let[n,i,a,o]of[[-.45,0,-.45,.75],[-.45,.75,-.2,.95],[-.2,.95,.12,.75],[.12,.75,.12,-.3]])for(let s of[-.022,.022])t(`#c3cace`,y(r(e-.022,n+s),c+i),y(r(e+.022,n+s),c+i),y(r(e+.022,a+s),c+o),y(r(e-.022,a+s),c+o))}}),m.pools.push([e,i])}function M(e,t,n,r,i){let a=(i,a)=>{let o=i*Math.PI/4;return y(e(Math.cos(o)*t*a,Math.sin(o)*n*a),r+.02)},o=(e,t)=>{h.at.push(...e),h.dark.push(t)};for(let e=0;e<8;e++){let t=a(e,.55),n=a(e+1,.55),r=a(e,1),s=a(e+1,1);for(let[e,c]of[[a(0,0),i],[t,i*.8],[n,i*.8],[t,i*.8],[r,0],[s,0],[t,i*.8],[s,0],[n,i*.8]])o(e,c)}}function N(e,n,r,i,o){let l=.86+.16*o,u=1.5,d=n+2.82,f=n+2.2,p=(t,n,r)=>y(e(n*Math.cos(t),n*Math.sin(t)),r);if(v(()=>{a(`#d9d2c4`,c(e,0,0,.021,5),n,d+.12),a(`#8f8a80`,c(e,0,0,.34,8),n,n+.09)}),o>.9)for(let e=0;e<6;e++){let t=e*Math.PI/3,a=t+Math.PI/3;s(e%2?r:i,p(t,.17,n+1.15),p(a,.17,n+1.15),p(t,.03,d)),s(e%2?r:i,p(a,.17,n+1.15),p(a,.03,d),p(t,.03,d))}else{for(let e=0;e<8;e++){let a=e*Math.PI/4,o=a+Math.PI/8,c=a+Math.PI/4,m=e%2?r:i,h=p(a,.001,d),_=d-.36,y=p(a,u*.55,_),b=p(o,u*.5,_-.06),x=p(c,u*.55,_),S=p(a,u,f),C=p(o,u*.915,f+.055),w=p(c,u,f),T=l,E=l*.9;g(`cast`,()=>{s(m,h,y,b,T,T,E),s(m,h,b,x,T,E,T),t(m,y,S,C,b,T,T,E,E),t(m,b,C,w,x,E,E,T,T)}),v(()=>{let e=(e,t,n,r)=>p(e,t*1.004,n-r);t(m,S,e(a,u,f,.17),e(o,u*.915,f+.055,.2),C,T,.9,.9,E),t(m,C,e(o,u*.915,f+.055,.2),e(c,u,f,.17),w,E,.9,.9,T);let r=.012;t(`#cfc8ba`,p(a-r,.05,n+1.75),p(a+r,.05,n+1.75),p(a+r/2,u*.55,_-.03),p(a-r/2,u*.55,_-.03)),t(`#cfc8ba`,p(a-.02,.2,d-.15),p(a+.02,.2,d-.15),p(a+.008,u,f-.005),p(a-.008,u,f-.005))})}s(r,p(0,.22,d+.02),p(2.09,.22,d+.02),p(1,.001,d+.16)),s(r,p(2.09,.22,d+.02),p(4.19,.22,d+.02),p(1,.001,d+.16)),s(r,p(4.19,.22,d+.02),p(6.28,.22,d+.02),p(1,.001,d+.16))}}function P(e,r,i){let a=[.12,.5,.72,.95][Math.floor(i*4)],s=CO[Math.floor(i*37)%4],c=`#8b6a4b wood`,l=Math.cos(a),u=Math.sin(a),d=(e,t)=>[.32+e*l-t*u,r+.34+e*u+t*l];v(()=>{for(let t of[-.32,.32]){o(e,c,t,-.12,.05,1.95,r+.24,r+.31);for(let n of[-.98,.74])o(e,c,t,n,.055,.055,r,r+.24)}if(o(e,c,0,-1.08,.64,.05,r+.24,r+.31),o(e,c,0,.84,.64,.05,r+.24,r+.31),i>.55){let a=SO[Math.floor(i*91)%5];t(a,y(e(-.33,-1.05),r+.435),y(e(.33,-1.05),r+.435),y(e(.33,.1),r+.435),y(e(-.33,.1),r+.435));for(let t of[-.335,.335])n(a,e(t,-1.05),e(t,.1),r+.3,r+.435)}}),o(e,s,0,-.76,.6,.63,r+.31,r+.42),o(e,s,0,-.1,.6,.65,r+.31,r+.42);let f=(t,n,r)=>{let[i,a]=d(n,r);return y(e(t,i),a)};for(let[e,n,r,i]of[[-.05,.68,.1,.3],[.46,.66,.17,.24]]){t(s,f(-i,e,r),f(i,e,r),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,n,-.01),f(-i,n,-.01),.6,.6,.6,.6),t(s,f(-i,n,-.01),f(i,n,-.01),f(i,n,r),f(-i,n,r)),t(s,f(-i,e,-.01),f(i,e,-.01),f(i,e,r),f(-i,e,r));for(let a of[-i,i])t(s,f(a,e,-.01),f(a,n,-.01),f(a,n,r),f(a,e,r),.9,.9,.9,.9)}}function F(e,t,n,r,i=`#efebe0 cloth`,o=4.2,s=t===void 0?null:hO){let l=e.map(e=>e[0]),u=e.map(e=>e[1]);for(let s=Math.min(...l)+1.5,d=0;s<Math.max(...l);s+=o,d++)for(let l=Math.min(...u)+1.5,p=0;l<Math.max(...u);l+=o,p++){let o=s+sO(d,p)*.9,u=l+sO(p,d,5)*.9,m=(t,r)=>oO(e,t,r)&&!n.some(e=>oO(e,t,r)),h=sO(d,p,11);if(![[-1.75,-1.75],[1.75,-1.75],[1.75,1.75],[-1.75,1.75]].every(([e,t])=>m(o+e,u+t)))continue;let g=t??f(o,u)+.03,_=(e,t,n)=>{let i=Math.cos(e),a=Math.sin(e),s=o+t*Math.cos(r)-n*Math.sin(r),c=u+t*Math.sin(r)+n*Math.cos(r);return(e,t)=>[s+e*i-t*a,c+e*a+t*i]};h>.08&&M(_(0,0,.1),2.4,2.4,g,.38),h>.08&&N(_(r+h*6,0,.1),g,i,i.startsWith(`#efebe0`)?`#e6e0d1 cloth`:`#efebe0 cloth`,sO(p,d,3));for(let e of[-.92,.92]){let t=sO(d,p,e),n=_(r+(t-.5)*.34,e,(sO(p,e,d)-.5)*.35);t>.93||(M(n,.85,1.45,g,.6),P(n,g,sO(e,d,p)))}h>.35&&v(()=>{let e=_(r,0,-.45);a(`#d8cfbd wood`,c(e,0,0,.23,7),g+.4,g+.44),a(`#8b6a4b wood`,c(e,0,0,.04,4),g,g+.4),h>.6&&a(h>.8?`#e2742f`:`#bfe0dc`,c(e,.07,.05,.035,5),g+.44,g+.58)})}}function I(e,t,r=3.4){let i=e.map(e=>e[0]),a=e.map(e=>e[1]);v(()=>{for(let s=Math.min(...i)+1.6,c=0;s<Math.max(...i);s+=r,c++)for(let i=Math.min(...a)+1.6,l=0;i<Math.max(...a);i+=r,l++){if(![[-1.2,0],[1.2,0],[0,1.2],[0,-1.2]].every(([t,n])=>oO(e,s+t,i+n)))continue;let r=sO(c,l)*3,a=(e,t)=>[s+e*Math.cos(r)-t*Math.sin(r),i+e*Math.sin(r)+t*Math.cos(r)];o(a,`#8b6a4b wood`,0,0,.85,.85,t+.7,t+.75),o(a,`#4d4a45`,0,0,.08,.08,t,t+.7);for(let e=0;e<4;e++){let r=e*Math.PI/2+.3*(sO(e,c,l)-.5),i=(e,t)=>a(Math.cos(r)*(.78+t)-Math.sin(r)*e,Math.sin(r)*(.78+t)+Math.cos(r)*e);o(i,`#e6ddca`,0,0,.44,.44,t+.42,t+.47),n(`#e6ddca`,i(-.22,.22),i(.22,.22),t,t+.92);for(let e of[-.2,.2])n(`#e6ddca`,i(e,-.2),i(e,-.16),t,t+.42)}}})}function ee(e,n,r,i){let{at:a,length:s}=u(e,n),c=Math.max(1,Math.round(s/2.2)),l=e=>r+(i-r)*e/s;for(let e=0;e<c;e++){let n=e*s/c,r=(e+1)*s/c,i=(e,i,o=.07)=>t(fO,y(a(n,0),l(n)+e),y(a(n,0),l(n)+e+o),y(a(r,0),l(r)+i+o),y(a(r,0),l(r)+i));o(a,fO,n,0,.12,.12,l(n),l(n)+1.1),i(1,1,.09),i(.12,.95),i(.95,.12)}}let te=(e,t,n=hO)=>g(`cast`,()=>a(gO,e,x(e)-1.5,t,n)),[ne,re,ie,ae,L,oe]=Mt.hotels,se=(e,t)=>n=>n.reduce((n,r)=>Math.hypot(r[0]-e,r[1]-t)<Math.hypot(n[0]-e,n[1]-t)?r:n),R=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(se(e[n],e[n+1])(ne));return w.area(t.map(([e,t])=>({x:e,y:t})))>0==w.area(ne.map(([e,t])=>({x:e,y:t})))>0?t:t.reverse()},z=R(-1335.1,-97.6,-1334.8,-100.4,-1287.7,-114.3,-1291.3,-130.6,-1268.4,-136.4,-1247.8,-56.3,-1275.4,-51.9,-1285.5,-92.2,-1339,-79.6),ce=R(-1375.7,-82.7,-1335.1,-97.6,-1339,-79.6,-1340.9,-86,-1377,-74.4,-1410.5,-47,-1416.7,-54.6),B=S(z,b(z)+.35,0,10,{wall:pO,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#a9d2d4`,foot:mO},x(z)-1);D(z,B+.05,22);for(let[e,t,n,r]of[[1125,455,34,40],[935,545,36,34],[995,525,34,34],[1150,550,32,34]])o((n,r)=>[-1560+e/4+n,-220+t/4+r],pO,0,0,n/4,r/4,B,B+3.2,_O);let V=b(ce)+.3;g(`cast`,()=>a(mO,ce,x(ce)-1,V+6.8,hO));for(let e=0;e<ce.length;e++){let{at:t,length:r}=u(ce[e],ce[(e+1)%ce.length]),i=Math.max(1,Math.round(r/4.4)),a=r/i,o=V;if(C(t,r,o,`#d99a5b plaster`),n(fO,t(0,-.12),t(r,-.12),o+6.5,o+6.95),n(fO,t(0,-.12),t(r,-.12),o+3.2,o+3.5),r>3)for(let r=0;r<i;r++)for(let i of[0,3.4]){let c=(r+.5)*a,l=Math.min(1.6,a/2-.4),u=o+i+1.55,d=(e,r,i,a)=>{n(e,t(c-r,i),t(c+r,i),a,u);for(let n=0;n<8;n++){let a=Math.PI*n/8,o=Math.PI*(n+1)/8;s(e,y(t(c,i),u),y(t(c+r*Math.cos(a),i),u+r*.85*Math.sin(a)),y(t(c+r*Math.cos(o),i),u+r*.85*Math.sin(o)))}};d(`#e08a45 plaster`,l,-.06,o+i+.05),d(yO[(r+e)%4],l-.28,-.1,o+i+.05),i&&(n(`#b9d3bd`,t(c-l,-.2),t(c+l,-.2),o+i+.1,o+i+.95),n(fO,t(c-l,-.22),t(c+l,-.22),o+i+.95,o+i+1.05)),m.push([t(c-l+.4,-.13),t(c+l-.4,-.13),o+i+.1,u])}n(`#b9d3bd`,t(0,.15),t(r,.15),o+6.8,o+7.75),n(fO,t(0,.13),t(r,.13),o+7.75,o+7.88)}D(re,S(re,b(re)+.35,0,5,{wall:pO,slab:`#fbfaf6 plaster`,rail:`solid`,tint:`#fbfaf5 plaster`,plants:!0,roof:`#8d948f roof`,foot:pO,depth:1.9},x(re)-1)+.05,26);let H=b(ie)+.3,U=H+5;g(`cast`,()=>a(mO,ie,x(ie)-1,U,`#66793f leaf`));for(let e=0;e<ie.length;e++){let{at:r,length:i}=u(ie[e],ie[(e+1)%ie.length]);for(let a=.6;a+3.4<i;a+=4)n(yO[Math.floor(a)%4],r(a,-.06),r(a+3.2,-.06),H+.2,H+3.2),n([`#c9502f cloth`,`#2f8a86 cloth`,`#e2a32c cloth`][Math.floor(sO(e,a)*3)],r(a-.1,-.9),r(a+3.3,-.9),H+3.2,H+3.75),t(fO,y(r(a-.1,0),H+3.9),y(r(a-.1,-.9),H+3.75),y(r(a+3.3,-.9),H+3.75),y(r(a+3.3,0),H+3.9));n(fO,r(0,0),r(i,0),U,U+.5),i>3&&ee(r(0,.1),r(i,.1),U+.3,U+.3)}D(L,S(L,b(L)+.35,0,6,{wall:pO,slab:`#fbfaf6 plaster`,rail:`glass`,tint:`#7fc0dd`,fin:`#d8552e plaster`,roof:`#6b7177 roof`,foot:pO},x(L)-1)+.05,12);let W=Mt.pools[2],le=cO.roof;a(fO,le,U,U+.28,hO),j(W,U+.28),F(le,U+.28,[GD(W,A(W)>0?-.6:.6)],.4,void 0,3.8),a(`#8a6a4c`,iO(1455,828,1478,818,1520,842,1566,902,1535,942,1498,902,1468,868),U,U+.5,vO);{let[e,t]=aO(1686,985)[0],r=c((n,r)=>[e+n,t+r],0,0,4.2,12);for(let n=0;n<12;n++)s(n%2?`#a8392f seam`:`#b9483c seam`,y(r[n],U+3),y(r[(n+1)%12],U+3),y([e,t],U+4.6));for(let e=0;e<12;e+=2)n(fO,r[e],[r[e][0]+.15,r[e][1]+.15],U,U+3)}let ue=b(ae)+.3;g(`cast`,()=>a(`#d9ccb4 plaster`,ae,x(ae)-1,ue+7,`#e3e1da roof`));for(let e=0;e<ae.length;e++){let{at:r,length:i}=u(ae[e],ae[(e+1)%ae.length]);for(let e=0;e<i;e+=10)l(r(e,3),14,ue+9);n(fO,r(0,-.1),r(i,-.1),ue+6.5,ue+7.4);for(let e=1;e+4<i;e+=5)n(yO[Math.floor(e/5)%4],r(e,-.05),r(e+3.6,-.05),ue+.2,ue+3),n(`#a8332b cloth`,r(e-.2,-1.2),r(e+3.8,-1.2),ue+3,ue+3.7),t(`#c14a3d cloth`,y(r(e-.2,0),ue+4.1),y(r(e-.2,-1.2),ue+3.7),y(r(e+3.8,-1.2),ue+3.7),y(r(e+3.8,0),ue+4.1))}let G=u(ae[0],ae[1]);o(G.at,`#7c2c2c`,G.length/2,-3,24,7,ue+4.8,ue+5.6,`#f6bf44`);for(let e of[-10,-6,6,10])o(G.at,fO,G.length/2+e,-5.6,.65,.65,ue-1,ue+4.8);let de=b(oe)+.35,fe={wall:mO,slab:`#f4efe3 plaster`,rail:`glass`,tint:`#9cc9cb`,foot:gO,floor:3.4},pe=S(oe,de,0,4,fe,x(oe)-1),me=iO(430,754,560,667,613,745,601,753,617,776,670,742,680,735,711,781,646,824,664,849,528,939),he=S(me,de,4,6,fe,pe);D(me,he+.05,9),O(iO(496,800,602,736,624,772,518,836),he+.05),O(iO(196,975,262,934,290,975,222,1018),pe+.05),O(iO(302,905,384,856,400,880,318,930),pe+.05);let ge=Mt.pools[0],K=iO(722,630,745,605,790,600,798,622,770,645,735,652),q=iO(952,604,985,600,1e3,622,994,650,965,657,950,640),_e=cO.swim,ve=cO.sonesta,J=Math.max(b(ve),b(ge))+.15;te(ve,J);for(let e of[ge,K,q])j(e,J);F(ve,J,[ge,K,q].map(e=>GD(e,A(e)>0?-.6:.6)),.9),o(((e,t)=>(e,t)=>[-1356.25+e,-81.25+t])(815,555),`#d9d2c2`,0,0,4,4,J,J+5.5,`#2b8fb0`);for(let[e,n,r,i,o,s]of[[`#e2572f`,805,560,765,612,1.6],[`#f0b323`,825,565,782,618,-1.4],[`#2aa39b`,830,545,850,592,1.9]]){let[l,f]=aO(n,r,i,o),p=u(l,f),m=.62,h=e=>{let t=e/22;return y(p.at(t*p.length,s*Math.sin(t*Math.PI*2)*(1-t*.5)),J+1.15+4.9*(1-t)**1.4)},_=Array.from({length:23},(e,t)=>{let n=h(t),r=h(t+.01),i=r[0]-n[0],a=r[2]-n[2],o=Math.hypot(i,a),s=-a/o,c=i/o;return Array.from({length:11},(e,t)=>{let r=t/10*Math.PI*2,i=[s*Math.sin(r),-Math.cos(r),c*Math.sin(r)];return{n:i,at:e=>[n[0]+i[0]*e,n[1]+i[1]*e,n[2]+i[2]*e]}})});g(`cast`,()=>{for(let n=0;n<22;n++)for(let r=0;r<10;r++){if(n>17&&r>2&&r<7)continue;let[i,a,o,s]=[_[n][r],_[n][r+1],_[n+1][r+1],_[n+1][r]];if(t(e,i.at(m),a.at(m),o.at(m),s.at(m)),d.bend(i.n,a.n,o.n,s.n),n%4==0&&n)for(let[e,n]of[[m,0],[.71,1]]){let r=t=>[t[0]+(s.at(e)[0]-i.at(e)[0])*.12,t[1]+(s.at(e)[1]-i.at(e)[1])*.12,t[2]+(s.at(e)[2]-i.at(e)[2])*.12];n?t(`#e9e6dc`,i.at(e),a.at(e),r(a.at(e)),r(i.at(e))):t(`#e9e6dc`,i.at(m),a.at(m),a.at(.71),i.at(.71))}}});for(let e of[4,9,14]){let[t,n,r]=h(e);a(`#cfd3d2`,c((e,n)=>[t+e,r+n],0,0,.09,6),J,n-m)}}j(_e,b(_e)+.3);let ye=Mt.pools[1],be=cO.plage,xe=b(be)+.15;te(be,xe),j(ye,xe),F(be,xe,[GD(ye,A(ye)>0?-.6:.6)],1.2,`#3f74a8 cloth`,3.6);let Se=iO(418,1005,440,985,468,982,485,998,480,1022,455,1040,428,1040,418,1025),Y=cO.point,Ce=b(Y)+.15;te(Y,Ce),j(Se,Ce),F(Y,Ce,[GD(Se,A(Se)>0?-.6:.6)],.3,void 0,3.8);let{edge:X,sun:we}=cO,Te=Math.max(b(X),b(we))+.15;te(we,Te,`#dccfb2 paving`),te(X,Te),j(X,Te),F(we,Te,[],.2,void 0,3.6,`#dccfb2 paving`);for(let e of[cO.tents,cO.bar,iO(385,1085,470,1055,530,1045,525,1068,400,1102)]){let t=b(e)+.3;g(`cast`,()=>a(fO,e,t+4,t+4.5,`#e9e7e0 roof`)),r(vO,e,t+3.98);for(let n of e)l(n,10,t+6);for(let n=0;n<e.length;n++){let{at:r,length:i}=u(e[n],e[(n+1)%e.length]);for(let e=.4;e<i;e+=5)o(r,fO,e,.5,.3,.3,t-2,t+4);i>9&&ee(r(.3,.2),r(i-.3,.2),t,t)}te(e,t,vO),I(e,t)}for(let e of Mt.maho){let t=b(e)+.3,r=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length],[0,0]);g(`cast`,()=>i(mO,e,x(e)-1,t+4.2));for(let i=0;i<e.length;i++){let a=e[i],c=e[(i+1)%e.length],{at:l,length:d}=u(a,c),f=e=>y([r[0]+(e[0]-r[0])*1.08,r[1]+(e[1]-r[1])*1.08],t+4.1);s(i%2?`#6f9a7e seam`:`#74a083 seam`,f(a),f(c),y(r,t+8.6));for(let e=.8;e+2.4<d;e+=3.2){n(fO,l(e-.1,-.05),l(e+2.2,-.05),t+.1,t+3),n(yO[i%4],l(e,-.09),l(e+2.1,-.09),t+.2,t+2.9);for(let r of[.7,1.4])n(fO,l(e+r-.03,-.11),l(e+r+.03,-.11),t+.2,t+2.9);o(l,fO,e+1.05,-.12,2.5,.24,t+.02,t+.1)}}l(r,14,t+10)}let Ee=aO(135,1098,200,1128,236,1160,300,1146,385,1108,500,1096,548,1098,600,1056,640,998,700,982,800,982,880,964,945,958),De=Ee.map(e=>Math.max(f(...e)+.8,3));for(let e=1;e<Ee.length;e++){let n=Ee[e-1],r=Ee[e],{at:i,length:a}=u(n,r),o=Math.ceil(a/3),s=t=>De[e-1]+(De[e]-De[e-1])*t/a;for(let e=0;e<o;e++){let n=e*a/o,r=(e+1)*a/o;t(gO,y(i(n,0),-.5),y(i(n,0),s(n)),y(i(r,0),s(r)),y(i(r,0),-.5))}for(let n of[-.3,.3])t(`#e0d6c2`,y(i(0,n),De[e-1]+.12),y(i(0,n-.25*n),De[e-1]),y(i(a,n-.25*n),De[e]),y(i(a,n),De[e]+.12));t(`#e0d6c2 coping`,y(i(0,-.3),De[e-1]+.12),y(i(0,.3),De[e-1]+.12),y(i(a,.3),De[e]+.12),y(i(a,-.3),De[e]+.12)),ee(n,r,De[e-1]+.1,De[e]+.1)}function Oe(e,n,r,i){for(let a=1;a<e.length;a++){let{at:o,length:s}=u(e[a-1],e[a]),c=Math.ceil(s/2.5),l=e=>Math.max(f(...o(e,-n/2)),f(...o(e,0)),f(...o(e,n/2)))+.12;for(let e=0;e<c;e++){let u=e*s/c-(e?0:n*.2),d=(e+1)*s/c+(e===c-1?n*.2:0),f=r[Math.floor(sO(a,e,n)*r.length)];t(f,y(o(u,-n/2),l(u)),y(o(u,n/2),l(u)),y(o(d,n/2),l(d)),y(o(d,-n/2),l(d)));for(let e of[-1,1])t(i,y(o(u,e*n/2),l(u)-.3),y(o(u,e*n/2),l(u)+.1),y(o(d,e*n/2),l(d)+.1),y(o(d,e*n/2),l(d)-.3))}}}let ke=[`#a67c68 brick`],Ae=[`#b5ad9f paving`];return Oe(aO(842,752,905,746,945,736,980,726,1020,716,1080,706,1155,693,1185,690),4.4,ke,`#d9cdb9`),Oe([...Array(13)].map((e,t)=>aO(725+74*Math.cos(t*Math.PI/6),776+66*Math.sin(t*Math.PI/6))[0]),5,Ae,`#ddd6c8`),Oe(aO(797,762,842,752),5,Ae,`#ddd6c8`),Oe(aO(692,882,730,858,768,832,806,800,836,764),2,Ae,`#ddd6c8`),Oe(aO(960,905,1020,922,1060,930,1098,924,1115,960),1.8,Ae,`#ddd6c8`),F(iO(757,905,830,896,880,912,880,950,830,962,772,972),void 0,[],.3,void 0,4.4),F(iO(1010,942,1052,934,1100,975,1104,1060,1060,1062,1022,1e3),void 0,[],-.7,`#6f86bd cloth`,4.6),p(`Maho resorts`,3200),m}var TO={size:[1024,1280],cells:{frond:[0,0,512,128],frondB:[512,0,512,128],broadleaf:[0,128,256,256],seagrape:[256,128,256,256],flamboyant:[512,128,256,256],scrub:[768,128,256,256],mangrove:[0,384,256,256],umbrella:[256,384,256,256],bougain:[512,384,256,256]},from:640,side:128,above:20,boards:{palm:[0,2,10.695,.6734],seagrape:[2,2,6.604,.3206],broadleaf:[4,4,11.9398,.5119],flamboyant:[8,1,15.376,.3902],scrub:[9,2,3.968,.2268],mangrove:[11,2,7.44,.4032],royal:[13,1,10.974,.7654],umbrella:[14,2,18.352,.3269],bougain:[16,1,3.807,.3152],rock:[17,1,2.281,.2192]}},EO=e=>new URL(Object.assign({"./tex/bark-n.webp":Fa,"./tex/bark.webp":Ia,"./tex/canopy.webp":La,"./tex/cumulus.webp":Ra,"./tex/detail.webp":za,"./tex/env.webp":Ba,"./tex/facade-m.webp":Va,"./tex/facade-n.webp":Ha,"./tex/facade.webp":Ua,"./tex/sand.webp":Wa,"./tex/sky.webp":Ga,"./tex/veg.webp":Ka,"./tex/water.webp":qa,"./tex/waves.webp":Ja})[`./tex/${e}.webp`],import.meta.url).href,[DO,OO]=TO.size,kO=e=>{let[t,n,r,i]=TO.cells[e];return new mt(t/DO,n/OO,r/DO,i/OO)},AO=[`palm`,`seagrape`,`broadleaf`,`flamboyant`,`scrub`,`mangrove`,`royal`,`umbrella`,`bougain`,`rock`],jO=[[0,0,7.2,.3],[2.8,1.7,.74,.15],[4.8,3.7,3.14,.24],[6.2,2.4,4.1,.27],[1.6,1,.1,.06],[3,1.9,1.5,.13],[0,0,8,.3],[7.4,2.6,3.9,.34],[1.7,1.3,.16,.06],[1,.6,.1,0]],MO=[[50,230,1500],[60,220,700],[75,330,1700],[75,330,1700],[50,180,600],[60,220,900]],NO=[6,4,7.5,9,2.5,4.5],PO=2200,FO=e=>e.toFixed(1),IO={SIZE:`vec2(${FO(DO)}, ${FO(OO)})`,FROM:FO(TO.from),SIDE:FO(TO.side),ABOVE:FO(TO.above),WOODS:FO(PO)},LO=-.1,RO=.006;function zO(e){let t=Vt(jt(e));for(let t of e)t.dispose();return t}function BO(e,t,n,r,i,a,o,s,c=new Float32Array(e.length)){let l=new Je,u=e.length/3;l.setAttribute(`position`,new v(e,3)),l.setAttribute(`normal`,new v(t,3)),l.setAttribute(`uv`,new v(n,2));let d=e=>Float32Array.from({length:u},(t,n)=>typeof e==`function`?e(n):e);return l.setAttribute(`part`,new v(d(i),1)),l.setAttribute(`along`,new v(d(a),1)),l.setAttribute(`tip`,new v(d(o),1)),l.setAttribute(`shade`,new v(d(s),1)),l.setAttribute(`mid`,new v(c,3)),r&&l.setIndex(r),l}function VO(e,t,n,r,i,a=.5){let o=[],s=[],c=[],l=[],u=[];for(let u=0;u<e;u++){let d=u/(e-1),f=(n+(r-n)*d)*(1+a*Math.max(0,1-d*6)**2);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2;o.push(Math.cos(n)*f,0,Math.sin(n)*f),s.push(Math.cos(n),0,Math.sin(n)),c.push(e/t,d*i/1.6),l.push(d)}}for(let n=0;n<e-1;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+1,a=r+t+1,o=a+1;u.push(r,a,i,i,a,o)}return BO(o,s,c,u,0,e=>l[e],0,e=>.45+.55*l[e])}function HO(e,t,n,r,i,a,o,s,c=1){let[l,u,d,f]=(({x:e,y:t,z:n,w:r})=>[e,t,n,r])(kO(s)),p=[],m=[],h=[],g=Math.cos(e),_=Math.sin(e);for(let e=0;e<=a;e++){let s=e/a,h=t*s,v=-.12+.42*Math.min(1,s*5)+n*Math.sin(s*Math.PI*.85)-r*s*s;for(let e of o?[-1,0,1]:[-1,1]){let t=e*i/2*(.18+.82*Math.sin(Math.PI*s)**.65)*(1.12-.32*s),n=Math.abs(t)*(.23+.55*s);p.push(g*h-_*t,v-n,_*h+g*t),m.push(l+d*Math.min(1,s*c),u+f*(e*.5+.5))}}let y=o?3:2;for(let e=0;e<a;e++)for(let t=0;t<y-1;t++){let n=e*y+t,r=n+1,i=n+y,a=i+1;h.push(n,i,r,r,i,a)}let b=BO(p,p.map(()=>0),m,h,1,1,0,0),x=p.length/3;b.setAttribute(`tip`,new v(Float32Array.from({length:x},(e,t)=>Math.floor(t/y)/a),1)),b.setAttribute(`shade`,new v(Float32Array.from({length:x},(e,t)=>.55+.45*Math.floor(t/y)/a),1)),b.computeVertexNormals();let S=b.attributes.normal;for(let e=0;e<S.count;e++){let t=S.getY(e)<0?-.55:.55,n=S.getX(e)*t,r=S.getY(e)*t,i=S.getZ(e)*t,a=Math.hypot(n,r+.65,i);S.setXYZ(e,n/a,(r+.65)/a,i/a)}return b}function UO(e){let t=[],n=(e,t)=>Array.from({length:e},(n,r)=>t(r/e,r));if(e===0){t.push(VO(7,6,.235,.128,7.2)),n(18,(e,n)=>{let r=(n+.5)/18;t.push(HO(n*2.4,2.7+2.7*r**.7,3-2.2*r,.5+2.9*r,1.85,5,!0,n%2?`frondB`:`frond`))});let e=new te(.17,0);for(let n=0;n<5;n++){let r=e.clone(),i=n/5*Math.PI*2,a=r.attributes.position.count;r.translate(Math.cos(i)*.3,-.2-n%2*.12,Math.sin(i)*.3),r.setAttribute(`uv`,new v(new Float32Array(a*2),2));for(let[e,t]of[[`part`,2],[`along`,1],[`tip`,0],[`shade`,.6]])r.setAttribute(e,new v(new Float32Array(a).fill(t),1));r.setAttribute(`mid`,new v(new Float32Array(a*3),3)),t.push(r)}}else t.push(VO(3,4,.235,.128,7.2)),n(15,(e,n)=>{let r=(n+.5)/15;t.push(HO(n*2.4,2.7+2.7*r**.7,3-2.2*r,.5+2.9*r,1.85,3,!0,n%2?`frondB`:`frond`))});return zO(t.map(e=>e.index?e.toNonIndexed():e))}function WO(e){let t=3,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[e?VO(4,5,1,.6,4,.7):VO(7,8,1,.6,4,.7)];if(!e)for(let e=0;e<3;e++){let t=VO(3,4,.5,.14,2,0),{position:n,part:i}=t.attributes;for(let t=0;t<n.count;t++)i.setX(t,-1),n.setY(t,e*2.094);r.push(t)}let i=[[0,.5,0,.62],...Array.from({length:5},(e,t)=>{let r=t*1.2566+n()*.7,i=.5+.16*n();return[Math.cos(r)*i,-.22+.4*n(),Math.sin(r)*i,.5+.14*n()]})],a=e?20:24,o=[],s=[],c=[],l=[],u=[];for(let t=0;t<a;t++){if(e){let[e,r,a,d]=i[t%6],f=Math.floor(t/6),p=f===0,m=Math.atan2(a,e)+(p?n()*6:(f-1.5)*1.5+n()*.5),h=p?.92:.1+.4*n(),g=Math.sqrt(1-h*h),_=[g*Math.cos(m),h,g*Math.sin(m)],v=Math.hypot(_[0],_[2])||1,y=n()*6.28,b=[-_[2]/v,0,_[0]/v],x=[_[1]*b[2],_[2]*b[0]-_[0]*b[2],-_[1]*b[0]],S=b.map((e,t)=>e*Math.cos(y)+x[t]*Math.sin(y)),C=x.map((e,t)=>e*Math.cos(y)-b[t]*Math.sin(y)),w=d*(1.75+.3*n());for(let[t,n]of[[0,0],[1,0],[0,1],[1,1]]){let i=-.16*w,f=[e,r,a].map((e,r)=>e+_[r]*(d*.42+i*(t===n?1:.2))+(S[r]*(t-.5)+C[r]*(n-.5))*w),p=[f[0]-e*.55,f[1]-r*.4,f[2]-a*.55],m=Math.hypot(...p)||1;o.push(...f),s.push(...p.map(e=>e/m)),c.push(t,1-n),l.push(.4+.6*Math.min(1,Math.max(0,(f[1]+.7)/1.5))),u.push(...[e,r,a].map((e,t)=>e+_[t]*d*.42))}continue}let r=t<3,a=t%3,d=a*2.094+(n()-.5)*1.4,f=r?0:(t%2?-.36:.32)+n()*.36-a*.12,p=r?-.35+t*.4:.68*f,m=r?.09:.31+.21*n(),h=[Math.cos(d)*m,p,Math.sin(d)*m],g=d+n()-.5,_=r?.16:.35+n()*.95,v=.92*(r?1.28:.9+n()*.24),y=[-Math.sin(g),0,Math.cos(g)],b=[-Math.sin(_)*Math.cos(g),Math.cos(_),-Math.sin(_)*Math.sin(g)],x=[Math.cos(g)*Math.cos(_),Math.sin(_),Math.sin(g)*Math.cos(_)];for(let[e,t]of[[0,0],[1,0],[0,1],[1,1]]){let n=e===t?-.22:.11,r=[0,1,2].map(r=>h[r]+(y[r]*(e-.5)+b[r]*(t-.5)+x[r]*n)*v),i=Math.hypot(...r)||1;o.push(...r),s.push(r[0]/i,r[1]/i,r[2]/i),c.push(e,1-t),l.push(.5+.5*Math.min(1,Math.max(0,(r[1]+.8)/1.6))),u.push(...h)}}let d=[];for(let e=0;e<a;e++)d.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2);return r.push(BO(o,s,c,d,1,1,e=>1,e=>l[e],u)),zO(r.map(e=>e.index?e.toNonIndexed():e))}function GO(){return zO([[0,0,0,.62,.1],[.62,-.1,.3,.4,2],[-.4,-.12,.52,.34,4]].map(([e,t,n,r,i])=>{let a=Vt(new pe(r,2).deleteAttribute(`normal`).deleteAttribute(`uv`)),o=a.attributes.position;for(let a=0;a<o.count;a++){let s=new Z().fromBufferAttribute(o,a).divideScalar(r),c=1+.2*Math.sin(s.x*2.9+i)*Math.cos(s.z*3.3-i)+.1*Math.sin(s.y*6.1+s.x*4.7+i);s.multiplyScalar(r*Math.min(c,1.06)),o.setXYZ(a,s.x*1.15+e,s.y*.82+t+.12,s.z+n)}a.computeVertexNormals();let s=o.count;return BO([...o.array],[...a.attributes.normal.array],Array.from({length:s*2},(e,t)=>o.array[(t>>1)*3+t%2*(1+(t>>1)%2)]*.7),[...a.index.array],-1,0,0,e=>.45+.55*Math.min(1,Math.max(0,o.getY(e)*2.2)))}).map(e=>e.toNonIndexed()))}function KO(){let e=[],t=[];for(let n of[0,.36,1])for(let r of[-.5,.5])e.push(r,n,0),t.push(r+.5,1-n);return BO(e,e.map((e,t)=>+(t%3==2)),t,[0,1,2,1,3,2,2,3,4,3,5,4],3,1,0,1)}var qO=`
  #ifdef PATCH
  ${$t} varying float vSun;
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
  }`,JO=`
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
  }`,YO=`
  uniform float shade; varying vec2 vAt; varying float vDark;
  void main(){
    float r = length(vAt), rag = .1 * sin(atan(vAt.y, vAt.x) * 7. + vAt.x * 5.) * r;
    float dark = .58 * shade * vDark * (1. - smoothstep(.45, 1., r + rag));
    gl_FragColor = vec4(mix(vec3(1.), vec3(.42, .46, .56), dark * 1.4 > 1. ? 1. : dark * 1.4), 1.);
  }`,XO=`
  uniform float flick; uniform sampler2D atlas; varying vec2 vUv; varying float vPart, vFade;
  void main(){
    if (vFade < .999) {
      float b = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + .618034 * flick);
      if (vFade > 0. ? b > vFade : b < -vFade) discard;
    }
    if ((vPart > .5 && vPart < 1.5 || vPart > 2.5) && texture2D(atlas, vUv).a < .32) discard;
    gl_FragColor = vec4(1.);
  }`,ZO=`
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
    ${Jt}
  }`,QO=(e,t)=>Promise.all([Gt(`trees_${e}.bin`,t),...[`veg`,`bark`,`bark-n`].map(e=>en(`${e}.webp`,EO(e),t))]);async function $O(e,t,i,a,o,s,c,l=QO(t,c)){let u={value:0},[d,f,p,m]=await l;for(let t of[f,p,m])t.anisotropy=4,e(t);f.colorSpace=R,p.wrapS=p.wrapT=m.wrapS=m.wrapT=We;let h=d.byteLength/12+12,g=h,_=new Float32Array(g),v=new Float32Array(g),y=new Float32Array(g),b=new Uint8Array(g),x=new Float32Array(g),S=new Float32Array(g),C=new Float32Array(g),w=[],{x0:E,x1:D,z0:k,z1:j}=i.airport.ground,N=new DataView(d);v.fill(-60,0,12);for(let e=12,n=0;e<h;e++,n+=12)_[e]=N.getFloat32(n,!0),y[e]=N.getFloat32(n+4,!0),b[e]=N.getUint8(n+8),S[e]=.8+N.getUint8(n+9)/255*.5,x[e]=N.getUint8(n+10)/255*6.2832,C[e]=N.getUint8(n+11)/255,v[e]=a(_[e],y[e]),b[e]===3&&C[e]>.08&&(b[e]=2),t===`sxm`&&dO(_[e],y[e])?(S[e]=0,v[e]=-60):_[e]>E&&_[e]<D&&y[e]>k&&y[e]<j&&w.push(e);let P=[],F=new Map,I=[];{let e=Ut(i.airport.runway),n=an(t,e,Bt(i.airport,e,a),3),r=[];for(let e=0;e<=80;e++)n(e/80,r),P.push([r[3],r[4],r[5]])}for(let e=0;e<h;e++){if(e<12||!b[e]||!S[e]||P.some(([t,n,r])=>Math.hypot(_[e]-t,v[e]-n,y[e]-r)<MO[b[e]][1]*1.05)){I.push(e);continue}let t=Math.floor(_[e]/1200)+`,`+Math.floor(y[e]/1200),n=v[e]>9&&(b[e]===2||b[e]===3);F.has(t)||F.set(t,[]);let r=F.get(t),i=n?1.2:0;if(r.push([_[e],v[e]-i,y[e],S[e]*(n?1.2:1),x[e],b[e],C[e],1]),n)for(let t of[1,2]){let n=x[e]+t*2.3,o=6+5*((C[e]*7.7+t*.37)%1),s=_[e]+Math.cos(n)*o,c=y[e]+Math.sin(n)*o;r.push([s,a(s,c)-i,c,.8+.6*((C[e]*13.1+t*.61)%1),n,t===2&&C[e]>.8?4:2,(C[e]+t*.29)%1,1])}}let ee={...n.clone(Q.fog),...o,atlas:{value:f},bark:{value:p},barkN:{value:m},layered:{value:!1},clock:s,canopy:u,span:{value:new Te(150,800)},eye:{value:new Z},keyDir:{value:new Z(.5,.8,.35)},keyCol:{value:new Re(1,.8,.6)},ambCol:{value:new Re(.5,.55,.6)},gndCol:o.gndCol??{value:new Re(.3,.25,.18)},added:{value:0},shape:{value:jO.map(e=>new mt(...e))},board:{value:AO.map(e=>{let[t,n,r,i]=TO.boards[e];return new mt(t,n,r,i*r)})},cellA:{value:AO.map(e=>kO(e===`palm`||e===`royal`||e===`rock`?`frond`:e))}},te=t=>e(new de({uniforms:ee,vertexShader:qO,fragmentShader:ZO,side:2,fog:!0,defines:{...IO,...t}})),ne=te({PALM:1}),re=te({}),ie={value:new mt},ae=t=>e(new de({uniforms:{...ee,window:ie},vertexShader:qO,fragmentShader:XO,defines:{...IO,...t,DEPTH:1}})),L=ae({PALM:1}),oe=ae({}),z=[],ce=(t,n,i,a)=>{let o=new O;o.index=t.index;for(let e of Object.keys(t.attributes))o.setAttribute(e,t.attributes[e]);let s=new ot(new Float32Array(g*4),4).setUsage(r),c=new ot(new Float32Array(g*4),4).setUsage(r);o.setAttribute(`iA`,s),o.setAttribute(`iB`,c),o.instanceCount=0,e(o);let l=new X(o,n);l.name=i,l.frustumCulled=!1,l.renderOrder=LO,a<2&&(l.castShadow=!0,l.customDepthMaterial=n===ne?L:oe);let u={mesh:l,g:o,A:s,B:c,n:0,tris:(t.index?t.index.count:t.attributes.position.count)/3};return z.push(u),u},B=[UO(0),UO(1),KO()].map((e,t)=>ce(e,ne,`palm${t}`,t)),V=[WO(0),WO(1),KO()].map((e,t)=>ce(e,re,`tree${t}`,t)),H=new Map,U=e=>Math.floor(e[0]/60)+`,`+Math.floor(e[2]/60);for(let e of F.values())for(let t of e)H.set(U(t),(H.get(U(t))??0)+1);let W=[...F.values()].map(t=>{for(let e of t)H.get(U(e))<14&&(e[4]+=32*Math.PI);let n=e(new O),r=new Float32Array(t.length*4),i=new Float32Array(t.length*4),a=new tt;n.index=V[2].g.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`,`mid`])n.setAttribute(e,V[2].g.attributes[e]);t.sort((e,t)=>e[6]*977%1-t[6]*977%1),t.forEach((e,t)=>{r.set(e.slice(0,4),t*4),i.set(e.slice(4),t*4),a.expandByPoint(new Z(...e))}),n.setAttribute(`iA`,new ot(r,4)),n.setAttribute(`iB`,new ot(i,4)),n.boundingSphere=a.expandByScalar(14).getBoundingSphere(new A);let o=new X(n,re);return o.name=`woods`,o.userData.n=t.length,o.renderOrder=LO,o.matrixAutoUpdate=!1,o}),le=(e,t)=>{let n=e.r*.2126+e.g*.7152+e.b*.0722;return e.r+=(n-e.r)*t,e.g+=(n-e.g)*t,e.b+=(n-e.b)*t,e},ue=new se,G=new Dt;new A;let fe=ee.eye.value,pe={total:h,drawn:0};function me(e,t,{light:n,dir:r,fog:i,focus:a,extent:s}){ee.layered.value=t>0,ee.added.value=+(t>0&&!Zt),fe.setFromMatrixPosition(e.matrixWorld),ue.setFromProjectionMatrix(G.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),ee.keyDir.value.copy(r),ie.value.set(a.x,a.z,s*1.6,0),le(ee.keyCol.value.copy(n.color),.55).multiplyScalar(n.intensity),le(ee.ambCol.value.copy(i),.7).multiplyScalar(.62*(1+3.4*(o.dusk.value-1)));let c=[.62,.85,1][t],l=t?h:Math.floor(h*.6);for(let e of z)e.n=0;let d=ue.planes,f=u.value,p=f?w:I,m=p.length;for(let e=0;e<m;e++){let t=p[e];if(t>=l)break;let n=b[t],r=MO[n],i=_[t]-fe.x,a=v[t]-fe.y,o=y[t]-fe.z,s=r[2]*c,u=Math.sqrt(i*i+a*a+o*o);if(u>s)continue;let f=NO[n]*S[t],m=!0;for(let e=0;e<6;e++)if(d[e].normal.x*_[t]+d[e].normal.y*(v[t]+f*.5)+d[e].normal.z*y[t]+d[e].constant<-f){m=!1;break}if(!m)continue;let h=n?V:B,g=1-.1*C[t],w=r[0]*c*g,T=r[1]*c*g,E=(e,r)=>{let i=h[e],a=i.n++*4;i.A.array[a]=_[t],i.A.array[a+1]=v[t],i.A.array[a+2]=y[t],i.A.array[a+3]=S[t],i.B.array[a]=x[t],i.B.array[a+1]=n,i.B.array[a+2]=C[t],i.B.array[a+3]=r},D=(e,t,n)=>Math.min(1,Math.max(.001,(e-t)/(n-t))),O=e=>D(e*1.006-u,0,e*2*RO);u<w*1.006&&E(0,u<w*.994?1:O(w)),u>w*.994&&u<T*1.006&&E(1,u<w*1.006?-O(w):u<T*.994?1:O(T)),u>T*.994&&E(2,u<T*1.006?-O(T):u<s*.88?1:D(s-u,0,s*.12))}pe.drawn=0;for(let e of W){let{center:n,radius:r}=e.geometry.boundingSphere;e.visible=!f&&fe.distanceTo(n)-r<PO,e.geometry.instanceCount=t?e.userData.n:Math.ceil(e.userData.n*.6)}for(let e of z){e.g.instanceCount=e.n,e.mesh.visible=e.n>0,pe.drawn+=e.n*e.tris;for(let t of[e.A,e.B])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}}let he=te({PALM:1,PATCH:1}),ge=te({PATCH:1}),K=(t,n,r,i)=>{let a=e(new O),o=new X(a,n);a.index=t.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`,`mid`])a.setAttribute(e,t.attributes[e]);for(let e of[`iA`,`iB`]){let t=new ot(new Float32Array(r*4),4);i&&t.setUsage(i),a.setAttribute(e,t)}return o.frustumCulled=o.matrixAutoUpdate=o.visible=!1,o.renderOrder=LO,o};function q(e){let t=K(V[2].g,ge,e),{iA:n,iB:r}=t.geometry.attributes;return{mesh:t,n:0,A:n.array,B:r.array,fill(i){this.n=t.geometry.instanceCount=Math.min(i.length,e);for(let e=0;e<this.n;e++){let[t,a,o,...s]=i[e];n.array.set([t,a,o,s[0]],e*4),r.array.set(s.slice(1),e*4)}n.needsUpdate=r.needsUpdate=!0}}}let _e=1500,ve=[K(B[1].g,he,_e,r),K(V[1].g,ge,_e,r),K(GO(),ge,200,r)],J=ve.map((t,n)=>{let r=new O,i=new M(2,2).rotateX(-Math.PI/2);r.index=i.index,r.setAttribute(`position`,i.attributes.position);for(let e of[`iA`,`iB`])r.setAttribute(e,t.geometry.attributes[e]);e(r);let a=new X(r,e(new de({uniforms:ee,vertexShader:JO,fragmentShader:YO,defines:n?{}:{PALM:1},transparent:!0,depthWrite:!1,blending:4,premultipliedAlpha:!0})));return a.name=`treeshade`,a.frustumCulled=a.matrixAutoUpdate=a.visible=!1,a.renderOrder=1.5,a}),ye=new Uint32Array(_e*2),be=new Z(1e9,0,0),xe=new T;for(let e of ve)e.renderOrder=LO*2;let Se={meshes:[...ve,...J],update(e,t,n){if(!n&&be.distanceTo(e.position)<8&&Math.abs(xe.dot(e.quaternion))>.9995)return;be.copy(e.position),xe.copy(e.quaternion);let r=ue.setFromProjectionMatrix(G.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,i=ee.span.value.x*1.04+8,a=0;t.forEach(({n:e,A:t},n)=>{for(let o=0;o<e;o++){let e=t[o*4],s=t[o*4+1],c=t[o*4+2],l=Math.hypot(e-be.x,s-be.y,c-be.z);if(l>i)continue;let u=17*t[o*4+3]+8+l*.09,d=a<ye.length;for(let t=0;t<6&&d;t++)d=r[t].normal.x*e+r[t].normal.y*s+r[t].normal.z*c+r[t].constant>-u;d&&(ye[a++]=Math.floor(l*16)*131072+n*1024+o)}});let o=[0,0,0];for(let e of ye.subarray(0,a).sort()){let{A:n,B:r}=t[e>>10&127],i=(e&1023)*4,a=r[i+1]===9?2:r[i+1]%6?1:0;if(o[a]===ve[a].geometry.attributes.iA.count)continue;let{iA:s,iB:c}=ve[a].geometry.attributes,l=o[a]++*4;for(let e=0;e<4;e++)s.array[l+e]=n[i+e],c.array[l+e]=r[i+e]}ve.forEach((e,t)=>{if(e.geometry.instanceCount=J[t].geometry.instanceCount=o[t],e.visible=J[t].visible=o[t]>0,e.visible)for(let n of[e.geometry.attributes.iA,e.geometry.attributes.iB])n.clearUpdateRanges(),n.addUpdateRange(0,o[t]*4),n.needsUpdate=!0})}},Y=e=>e.slice(0,12).forEach((e,t)=>{[_[t],v[t],y[t],S[t],x[t],C[t]]=e});return{meshes:[...z.map(e=>e.mesh),...W],update:me,stand:Y,canopy:u,patch:q,cards:Se,span:ee.span.value,stats:()=>({instances:h,trianglesNow:pe.drawn,X:_,Y:v,Z:y,SP:b})}}var ek=`#fff9ed`,tk=`#d7d0c0`,nk=`#275469`,rk=`#2479a9`,ik=`#556776`,ak=`#253244`,ok=`#f6bf44`,sk=`#928371`,ck=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],lk=(e,t,n,r)=>[[e-n/2,t-r/2],[e+n/2,t-r/2],[e+n/2,t+r/2],[e-n/2,t+r/2]];function uk([e,t],[n,r]){let i=Math.hypot(n-e,r-t),a=(n-e)/i,o=(r-t)/i;return{length:i,at:(n,r)=>[e+a*n-o*r,t+o*n+a*r]}}function dk(e,t,n,r,i,a){let o=new G,s=new Map,c=fn(),{tri:l,quad:u}=c,d=e(vn(new xt({side:2}),{...a,detail:t.detail},n));function f(t,n,r=d){let i=e(c.take()),a=new X(i,r),s=i.index.count;return a.name=t,a.userData.range=n,a.userData.count=a.userData.all=s,i.userData.casting&&(a.onBeforeShadow=()=>i.setDrawRange(0,i.userData.casting),a.onAfterShadow=()=>i.setDrawRange(0,a.userData.count)),o.add(a),a}let p=(e,t)=>e*65536+t;function m([e,t],n,r){for(let i=Math.floor((e-n)/16);i<=Math.floor((e+n)/16);i++)for(let e=Math.floor((t-n)/16);e<=Math.floor((t+n)/16);e++){let t=p(i,e);s.set(t,Math.max(s.get(t)||0,r))}}let h=([e,t],n)=>[e,n,t];function g(e,t,n,r,i){u(e,h(t,r),h(t,i),h(n,i),h(n,r))}function _(e,t,n,r=1){let i=t.map(([e,t])=>new Te(e,t));for(let[a,o,s]of w.triangulateShape(i,[]))l(e,h(t[a],n),h(t[s],n),h(t[o],n),r,r,r)}function y(e,t,n,r){for(let i=0;i<t.length;i++)g(e,t[i],t[(i+1)%t.length],n,r)}function b(e,t,n,r,i=e){y(e,t,n,r),_(i,t,r)}function x(e,t,n,r,i,a,o,s,c=t){let[l,d,f,p]=lk(n,r,i,a).map(([t,n])=>e(t,n));y(t,[l,d,f,p],o,s),u(c,h(l,s),h(p,s),h(f,s),h(d,s))}function S(e,t,n,r,i=10){return Array.from({length:i},(a,o)=>e(t+r*Math.cos(2*Math.PI*o/i),n+r*Math.sin(2*Math.PI*o/i)))}let C=[];function T(){for(let e of Mt.piers){b(`#848e91`,e,-1,2.7,`#c8bdab`);for(let t=0;t<e.length;t++){let{at:n,length:r}=uk(e[t],e[(t+1)%e.length]);if(!(r<100))for(let e=7;e<r-5;e+=28)x(n,ak,e,0,2,1,.25,2.8),x(n,ok,e,1.2,1,.8,2.7,3.3),m(n(e,6),15,3.3)}}let[e,t,n,r]=Mt.piers[0],[i,a,o,s]=Mt.piers[1];E(uk(ck(t,n),ck(e,r)),.57,-31,1,`#183555`,`#ff8c31`,rk),f(`Philipsburg cruise terminal`,9e3),E(uk(ck(i,a),ck(o,s)),.52,31,.885,`#f4f5f3`,`#f6bf44`,`#b3392c`),f(`Second ship`,9e3)}function E(e,t,n,r,i,a,o){let s=(i,a)=>e.at(e.length*t+i*r,n+a*r),c=(e,t)=>[[-131,-t*.8],[-118,-t],[e-63,-t],[e-28,-t*.75],[e-8,-t*.37],[e,0],[e-8,t*.37],[e-28,t*.75],[e-63,t],[-118,t],[-131,t*.8],[-134,0]].map(([e,t])=>s(e,t)),l=c(147,17.6),d=c(160,19);y(`#a74332`,l,-2,1);for(let e=0;e<d.length;e++){let t=(e+1)%d.length;u(i,h(l[e],1),h(l[t],1),h(d[t],13),h(d[e],13))}b(ek,d,13,16,`#cfa77c`),x(s,ek,-5,0,230,32,16,41);for(let e of[-1,1]){for(let t=0;t<7;t++){let n=20+t*3;g(t===6?ik:nk,s(-117+t,e*16.1),s(106,e*16.1),n,n+2.32),g(tk,s(-117+t,e*16.2),s(106,e*16.2),n+1.83,n+1.94)}for(let t=-110;t<105;t+=4)g(ek,s(t,e*16.25),s(t+.31,e*16.25),20,39),g(ik,s(t,e*19.2),s(t+1,e*19.2),13.9,14.9);for(let t=0;t<10;t++){let n=-84+t*18,r=e*17.7;x(s,a,n,r,12,3.4,15,17.15),x(s,ak,n,r,10,3,17.15,18,ek)}for(let t=0;t<4;t++)x(s,tk,-65+t*24,e*11,17,4,41,41.7,ek)}x(s,ek,99,0,22,43,38,41),x(s,nk,99,0,23,43.2,39,40.55),x(s,ek,70,0,51,28,41,45),x(s,tk,-18,0,45,15,41,41.8,`#28bfd3`),x(s,ek,84,0,1,1,45,57);for(let e of[51,55])x(s,ik,84,0,.55,12,e,e+.45);for(let e=-44;e<8;e+=2.6)for(let t of[-11.5,-9.6,9.6,11.5])x(s,e%5<2.6?`#f2efe6`:`#3f93a8`,e,t,1.9,.75,41.8,42.15);for(let e of[-1,1]){g(`#7fb4c4`,s(-52,e*15.8),s(58,e*15.8),41,43.1);for(let t=-110;t<106;t+=9)x(s,ek,t,e*17.4,.5,3.2,18.4,19.2);x(s,ek,112,e*18.6,7,5,41,43.4),x(s,nk,112,e*18.6,7.2,5.2,42,43)}x(s,`#3d7d56`,-58,0,20,13,41.2,41.5);for(let e of[-6.5,6.5])g(ik,s(-68,e),s(-48,e),41.5,46);for(let e=0;e<14;e++){let t=e*.52,n=(e+1)*.52,r=5.2;u(e%2?ok:`#ea6a3e`,h(s(30+r*Math.cos(t),r*Math.sin(t)),53-e*.8),h(s(30+r*Math.cos(n),r*Math.sin(n)),52.2-e*.8),h(s(30+6.800000000000001*Math.cos(n),6.800000000000001*Math.sin(n)),52.6-e*.8),h(s(30+6.800000000000001*Math.cos(t),6.800000000000001*Math.sin(t)),53.4-e*.8))}b(ek,S(s,30,0,.8),41,53.5);for(let e of[-9,9]){for(let[t,n]of[[45,2.5],[47,3.5],[49,2.8],[50,1.6]])b(ek,S(s,64,e,n),t,t+2);x(s,o,-82,e,14,6,41,52),x(s,ak,-84,e,18,6.4,52,54),x(s,ek,-80,e,14.3,6.3,48,49)}for(let e=-124;e<=150;e+=14)m(s(e,0),24,e>45&&e<115||e<-68?57.5:43)}function D(){let e=[[7817.4,2517.3],[7888.8,2520.4],[7887.6,2574.5],[7817.6,2573.8]],t=[[7826,2524.5],[7886,2526],[7885,2566.5],[7826,2566]],n=(e,t)=>e.forEach((n,i)=>{let{at:a,length:o}=uk(n,e[(i+1)%4]),s=Math.ceil(o/6);for(let e=0;e<s;e++){let n=a(o*e/s,0),i=a(o*(e+1)/s,0);t(n,i,r(...n),r(...i),e)}});n(e,(e,t,n,r)=>{u(`#cfc8ba`,h(e,n-2),h(e,n+5.2),h(t,r+5.2),h(t,r-2)),u(`#a9a294`,h(e,n+5.2),h(e,n+5.6),h(t,r+5.6),h(t,r+5.2));for(let i=0;i<4;i++){let a=ck(e,t),o=i/4,s=e[0]+(t[0]-e[0])*o,c=e[1]+(t[1]-e[1])*o,u=n+(r-n)*o;l(`#b9c0c3`,[s,u+5.6,c],[s+(a[0]-e[0])*.25,u+6.5,c+(a[1]-e[1])*.25],[s+(a[0]-e[0])*.5,u+5.6,c+(a[1]-e[1])*.5])}m(e,6,Math.max(n,r)+6.5)}),n(t,(e,t,n,r,i)=>{i%2==0&&x((t,n)=>[e[0]+t,e[1]+n],ik,0,0,.22,.22,n-.5,n+4.4);for(let i of[1,2.1,3.2,4.2])u(`#98a3a8`,h(e,n+i),h(e,n+i+.09),h(t,r+i+.09),h(t,r+i))});let i=(e,t)=>[e,t];for(let[e,t]of[[7810.5,2511],[7894.5,2583.5]]){let n=r(e,t);x(i,`#d9d3c5`,e,t,4.2,4.2,n-2,n+9),x(i,ek,e,t,6.4,6.4,n+9,n+9.5),x(i,nk,e,t,5,5,n+9.5,n+11.9),x(i,ek,e,t,6.6,6.6,n+11.9,n+12.4,`#8d3b30`);for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])x(i,ek,e+r*2.5,t+a*2.5,.3,.3,n+9.5,n+11.9);m([e,t],5,n+12.5)}for(let[e,t]of[[7819,2546],[7853,2518.5],[7853,2573],[7886,2560]]){let n=r(e,t);x(i,ik,e,t,.35,.35,n,n+13),x(i,`#fff6d8`,e,t,2.6,.5,n+12.6,n+13.4)}let a=r(7887,2549);x(i,`#3e5a66`,7887.8,2549,1.2,8,a-.5,a+4.6),x(i,ek,7888.6,2549,.4,10,a+4.6,a+6,rk),f(`Point Blanche Prison`,2600)}function O(e,t){let n=t?7.65:3.4,r=t?12:11;for(let i=1;i<e.length;i++){let{at:a,length:o}=uk(e[i-1],e[i]),s=!t||i===2;x(a,`#0d3b45`,o/2,r*.35,o,r+5,.03,.08),x(a,s?rk:tk,o/2,0,o+.06,r,t?6.2:2.4,n,ik);for(let e=0;e<o;e+=8)x(a,ek,e+1.6,0,3.2,.18,n+.01,n+.04),m(a(e,0),10,n+6.5);if(t&&s)b(tk,S(a,o/2,0,6.4,14),-1,6.25),x(a,ek,o/2,7,5,4,5.5,10.5),x(a,nk,o/2,7,5.5,4.4,10.5,13.4),x(a,rk,o/2,7,6,5,13.4,13.75);else{let e=t?Math.round(o/31):2;for(let i=0;i<=e;i++)(t||i!==1)&&x(a,tk,i*o/e,0,3,r+1,-3,n-.58)}for(let e of[-1,1]){let i=e*(r/2-.3);x(a,!t&&s?`#9ccbe6`:ek,o/2,i,o,.6,n,n+1),x(a,s?rk:ik,o/2,i,o,.22,n+1,n+1.3);for(let r=10;r<o;r+=35)x(a,t?ik:ek,r,i,.19,.19,n,n+6),x(a,ek,r,i-e*.75,.25,1.6,n+5.86,n+6.1)}if(s)for(let e of[-1,1]){let i=o/2+e*(t?22:10);if(x(a,ak,i,0,.6,r,n+.015,n+.06),x(a,`#e03d35`,i,e*4,.29,.29,n,n+3.2),!t)for(let e of[-1,1])x(a,rk,i,e*(r/2+1.3),3.4,2,n-1.6,n+2.3,`#1d5f8a`)}}f(t?`Simpson Bay Causeway`:`Simpson Bay Bridge`,t?9e3:6e3)}function k(){let[e,t]=Mt.fort,n=(n,r)=>[e+n,t+r],i=[[-23,5],[-11,-10],[8,-9],[26,6],[23,22],[9,31],[-9,23],[-21,26]].map(([e,t])=>n(e,t)),a=Math.max(...i.map(e=>r(...e)),r(e,t),r(e+7,t+17))+.5;b(sk,i,Math.min(...i.map(e=>r(...e)))-4,a,`#bbac84`);for(let e=0;e<i.length;e++){let t=uk(i[e],i[(e+1)%i.length]),n=t.length;for(let e=0;e<n;e+=4){let r=Math.min(4,n-e);x(t.at,e%8?`#958669`:`#a5967b`,e+r/2,.6,r,1.25,a,a+(e%12?.85:1.55))}e!==3&&e!==4&&(x(t.at,`#735037`,n/2,2,1.8,3.2,a,a+.8),x(t.at,ak,n/2,1.2,.62,4.6,a+.8,a+1.38))}x(n,ek,1,5,.24,.24,a,a+15),[`#15317b`,ek,`#e53340`].forEach((e,t)=>{g(e,n(1+2*t,5+.6*Math.sin(t)),n(3+2*t,5+.6*Math.sin(t+1)),a+11,a+15)}),m(n(0,11),29,a+4),m(n(1,5),6,a+15),f(`Fort Louis`,2500)}function A([e,t,n],i,a,o,s,c){let d=uk(e,t),f=d.length,p=d.at,g=[p(0,-n/2),p(0,n/2),p(f,-n/2),p(f,n/2)],_=Math.max(...g.map(e=>r(...e)))+.4,v=Math.min(...g.map(e=>r(...e)))-1,y=(a-i)/(n/2),b=.45,S=_+i-b*y;x(p,o,f/2,0,f,n,v,_+i);for(let e of[0,f])l(o,h(p(e,-n/2),_+i),h(p(e,n/2),_+i),h(p(e,0),_+a));for(let e of[-1,1]){u(s,h(p(-.45,e*(n/2+b)),S),h(p(f+b,e*(n/2+b)),S),h(p(f+b,0),_+a+.05),h(p(-.45,0),_+a+.05));for(let t of[-.45,f+b])u(c,h(p(t,e*(n/2+b)),S-.3),h(p(t,e*(n/2+b)),S),h(p(t,0),_+a+.05),h(p(t,0),_+a-.25))}return m(p(f/2,0),f/2,_+a),{at:p,L:f,y:_}}function j(e,t,n,r,i,a,o,s,c){x(e,o,t,0,n,n,r,i),x(e,c,t,0,n+.5,n+.5,i-.15,i+.1);let u=lk(t,0,n+.5,n+.5).map(t=>e(...t));for(let n=0;n<4;n++)l(s,h(u[n],i+.1),h(u[(n+1)%4],i+.1),h(e(t,0),a));m(e(t,0),4,a+1)}function M(e,t,n,r,i,a,o,s,c){if(x(e,ek,t,n,.12,r+.35,i-.15,a+.1),x(e,o,t+.06,n,.12,r,i,a),s)for(let[i,s,c]of[[ek,.18,.1],[o,0,.13]])l(i,h(e(t+c,n-r/2-s),a),h(e(t+c,n+r/2+s),a),h(e(t+c,n),a+r*.8+s));if(c)for(let o of[-1,1])x(e,c,t+.05,n+o*(r*.78+.2),.1,r*.5,i,a+(s?r*.3:0))}function N(e,t,n,r,i,a,o,s,c=3.6){for(let l of[-1,1])for(let u=2.4;u<t-1.5;u+=c)if(x(e,ek,u,l*n/2,1.3,.14,r+i-.1,r+a+.1),x(e,o,u,l*n/2,1.05,.22,r+i,r+a),s)for(let t of[-1,1])x(e,s,u+t*.95,l*n/2,.6,.18,r+i,r+a)}let P=`#2b4650`;function F(){let e=`#2f7a68`,t=10.4,{at:n,L:r,y:i}=A([[6703.7,1882.8],[6696.1,1908.7],t],7.6,11.2,ek,`#6f6a60`,e);for(let a=0;a<13;a++)for(let o of[-1,1])x(n,e,r-(a%2?.3:.5)+.06,o*(t/2-(a%2?.3:.5)+.06),a%2?.6:1,a%2?.6:1,i+a*.58,i+a*.58+.46);j(n,r-1.75,3.4,i+9,i+13.4,i+15.2,ek,`#6f6a60`,e);for(let t=0;t<7;t++)for(let a of[-1,1])for(let o of[-1,1])x(n,e,r-1.75+o*1.55,a*1.55,.46,.46,i+9.9+t*.5,i+9.9+t*.5+.34);x(n,e,r,0,.16,1.3,i+11.9,i+13.1);let a=Array.from({length:12},(e,t)=>n(r+.09,.72*Math.cos(t*Math.PI/6))),o=e=>[a[e][0],i+11.1+.72*Math.sin(e*Math.PI/6),a[e][1]];for(let e=0;e<12;e++)l(`#f4f4ee`,h(n(r+.09,0),i+11.1),o(e),o((e+1)%12));for(let[e,t]of[[0,.55],[.3,.12]])x(n,ak,r+.12,e/2,.05,e?.4:.08,i+11.06,i+11.06+t);x(n,`#2f8fc4`,r+.02,0,.12,.9,i+8.1,i+9.1),x(n,`#a83a35`,r+.02,0,.14,2.9,i+7,i+7.45);for(let t of[-1,1]){for(let[a,o]of[[1.2,2.9],[4.7,6.4]])M(n,r,t*3.5,1.1,i+a,i+o,P,!1,e);M(n,r,t*.95,.95,i+4,i+6.4,ek,!1,e),x(n,ek,r+.7,t*1.9,.25,.25,i-.5,i+3.4),x(n,ek,r+2.6,t*5.2,.12,6.4,i+.55,i+.75),x(n,ek,r+2.6,t*5.2,.12,6.4,i+.1,i+.25);for(let e=0;e<12;e++)x(n,ek,r+2.6,t*(2.2+e*.55),.08,.2,i-.4,i+1);x(n,ek,r+2.2,t*6.6,.16,.16,i,i+11)}x(n,e,r,0,.2,2.1,i,i+2.7),x(n,ek,r+.7,0,1.7,4.4,i+3.3,i+3.6);for(let t=-4;t<=4;t++)x(n,e,r+1.5,t*.52,.07,.07,i+3.6,i+4.4);x(n,e,r+1.5,0,.09,4.4,i+4.4,i+4.5),N(n,r,t,i,1.2,2.9,P,e),N(n,r,t,i,4.7,6.4,P,e);let s=S(n,r-1.75,0,.32,8);b(`#c98d2b`,s,i+15,i+15.7);for(let e=0;e<4;e++)l(`#3f7d3a`,h(s[e*2],i+15.7),h(s[(e*2+3)%8],i+15.7),h(n(r-1.75,0),i+16.4));f(`Philipsburg Courthouse`,2200)}function I(){let e=11.2,{at:t,L:n,y:r}=A([[6509.8,1817.6],[6504.2,1837.6],e],5.6,10.2,`#96694a`,`#837a6e`,ek);j(t,n-1.3,1.9,r+9,r+12.2,r+15.2,`#e9e4d8`,`#9a7250`,ek),x(t,ak,n-.32,0,.1,.8,r+10.4,r+11.7),x(t,ek,n-1.3,0,.1,.1,r+15,r+16.6),x(t,ek,n-1.3,0,.1,.75,r+15.9,r+16.05);for(let e of[-1,1])M(t,n,e*3.7,1.15,r+3.3,r+5,P,!0,ek),M(t,n,e*3.7,1.2,r+.9,r+2.3,P,!1,ek);M(t,n,0,1.6,r+4,r+5.6,P,!0,ek),x(t,ek,n+.05,0,.2,2,r,r+2.5),x(t,ek,n+1.1,0,2.2,3.8,r+2.9,r+3.15);for(let e of[-1,1])x(t,ek,n+2,e*1.7,.18,.18,r-.5,r+2.9);for(let e=0;e<4;e++)x(t,tk,n+2.3+e*.35,0,.35,3.4,r-1,r-.1-e*.18);for(let e=-13;e<=13;e++)Math.abs(e)>2&&x(t,ek,n+5,e*.5,.08,.22,r-1.2,r+.5);N(t,n,e,r,1.4,4,P,ek,3.4),f(`Methodist Church`,2e3)}function ee(){let e=`#efe2b2`,t=`#b8534b`,n=`#a04a42`,i=13.3,{at:a,L:o,y:s}=A([[2639.4,-3149.4],[2628.9,-3125.4],i],6.6,10.4,e,t,t);for(let c of[-1,1]){let l=c*i/2,d=c*13.75,f=Math.min(r(...a(7,d)),r(...a(19,d)))-1;for(let t of[7.1,19.2])u(e,h(a(t,l),f),h(a(t,d),f),h(a(t,d),s+4.3),h(a(t,l),s+6));g(e,a(7.1,d),a(19.2,d),f,s+4.3),u(t,h(a(6.7,l),s+6.1),h(a(19.6,l),s+6.1),h(a(19.6,d+c*.4),s+4.3),h(a(6.7,d+c*.4),s+4.3));for(let e of[9.6,13.15,16.7])x(a,ek,e,d,1.5,.12,s+.9,s+3.3),x(a,n,e,d,1.25,.2,s+1,s+3.2);M(a,o,c*4.2,1.2,s+1.6,s+3.8,n,!0),m(a(13,d),7,s+6)}j(a,13.15,4.6,s+8,s+14,s+15.4,e,t,ek);for(let e of[-1,1])for(let t of[-.9,.9])x(a,ak,13.15+t,e*2.3,.9,.1,s+11.4,s+13),x(a,ak,13.15+e*2.3,t,.1,.9,s+11.4,s+13);M(a,o,0,2.2,s,s+3.1,`#3a2c28`,!0),x(a,`#59646a`,o+.1,0,.14,5,s+5.6,s+6.2);let c=Array.from({length:12},(e,t)=>[a(o+.12,.7*Math.cos(t*Math.PI/6)),s+7.9+.7*Math.sin(t*Math.PI/6)]);for(let e=0;e<12;e++)l(`#f4f1e6`,h(a(o+.12,0),s+7.9),h(...c[e]),h(...c[(e+1)%12]));x(a,ek,o,0,.14,.14,s+10.4,s+12),x(a,ek,o,0,.14,.9,s+11.3,s+11.45);for(let e=0;e<6;e++)x(a,tk,o+.6+e*.4,0,1.2,5.5-e*.1,s-3,s-.05-e*.17);f(`Église Saint-Martin de Tours`,2200)}function te(){for(let{loop:e,floorY:t,Htop:r,obb:i}of n.hangars?.value||[]){if(!i){let t=e=>e[0]<-646.8?[-686,-19]:[-604,-32],n=r+.08,i=r+5.6;e.forEach((r,a)=>{let o=e[(a+1)%e.length],s=t(r),c=t(o),d=[[r,o,c,n,n,i]];s[0]!==c[0]&&d.push([r,c,s,n,i,i]);let f=[`#a9b4bc seam`,`#a3aeb6 seam`,`#aeb8bf seam`];for(let[e,t,n,r,i,o]of d)l(f[a%3],h(e,r),h(t,i),h(n,o));let{at:p,length:m}=uk(r,o),g=Math.sign((s[0]-r[0])*(p(0,1)[0]-r[0])+(s[1]-r[1])*(p(0,1)[1]-r[1])),_=([e,t])=>{for(let[n,r,i,a,o,s]of d){let c=(r[1]-i[1])*(n[0]-i[0])+(i[0]-r[0])*(n[1]-i[1]),l=((r[1]-i[1])*(e-i[0])+(i[0]-r[0])*(t-i[1]))/c,u=((i[1]-n[1])*(e-i[0])+(n[0]-i[0])*(t-i[1]))/c;if(l>=0&&u>=0&&l+u<=1)return[e,l*a+u*o+(1-l-u)*s+.09,t]}};for(let e=4.6;e<m-4;e+=9.2)for(let t=3;t<40;t+=7){let n=[_(p(e,g*t)),_(p(e+.92,g*t)),_(p(e+.92,g*(t+3.4))),_(p(e,g*(t+3.4)))];n.every(Boolean)&&u(`#d3dfe0 glass`,...n)}})}e.forEach((n,i)=>{let{at:a,length:o}=uk(n,e[(i+1)%e.length]),s=(e,t,n,r,i,o)=>g(e,a(t,-r),a(t+n,-r),i,o);if(s(`#184257`,0,o,.14,r-1.54,r+.1),s(ok,0,o,.16,r-1.54,r-1.33),s(ik,0,o,.13,t-.5,t+.62),o<16)return;let c=Math.ceil(o/36),l=o/c;for(let e=0;e<c;e++){let n=e*l,i=(l-3)/6;s(ak,n+1,l-2,.24,t,r-1.6),x(a,ik,n+l/2,-.46,l-1,.9,r-1.95,r-1.58,ek);for(let e=0;e<6;e++){let o=n+1.5+i*e,c=.33+.09*Math.abs(e-2.5),l=e%2?`#a4b6bc rib`:`#c2ced1 rib`,d=a(o,-c),f=a(o+i-.12,-c);u(l,h(d,t+.12),h(d,t+2.1),h(f,t+2.1),h(f,t+.12),.5,1,1,.5),g(l,d,f,t+2.1,r-2.05),s(nk,o+.12,i-.35,c+.05,r-4.2,r-3.1),s(ik,o,i-.12,c+.05,t+.12,t+.41)}for(let e=0;e<3;e++)s(e===2?ok:ek,n+1.2+e*.84,.58,.24,r-1.1,r-.22);x(a,`#e6a22b`,n+.75,-.8,.29,.29,t-.2,t+1.35)}})}f(`Airport detail`,1550)}let ne;function re(){for(let[e,t]of C.pools||[])_(`#12586a`,e,t+.05);C.forEach(([e,t,n,r],i)=>{let a=Math.sin(i*12.9898+1)*43758.5453,o=a-Math.floor(a);o<.48||g(o>.93?`#9eaeb9`:o>.77?`#f2cca1`:o>.62?`#d29354`:`#93633f`,e,t,n,r)});let t=e(new wt({side:2,transparent:!0,forceSinglePass:!0,blending:2,depthWrite:!1,fog:!1}));t.onBeforeCompile=pn,ne=f(`Maho windows`,2200,t),ne.renderOrder=901}function ie({at:t,dark:n}){let r=e(new Je);r.setAttribute(`position`,new v(t,3)),r.setAttribute(`color`,new v(n.flatMap(e=>[0,0,0,e]),4)),r.computeBoundingSphere();let i=new X(r,e(new wt({vertexColors:!0,transparent:!0,forceSinglePass:!0,side:2,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));i.name=`Maho shade`,i.userData.range=700,i.renderOrder=1,o.add(i)}let ae=!1,L=!1,oe=!1,se=e=>{!ae&&(e||i===`sxm`)&&(C=wO({quad:u,panel:g,cap:_,sides:y,slab:b,box:x,tri:l,round:S,mark:m,axis:uk,pen:c,height:It(t.field,r,t.airport.ground),finish:f}),ie(C.shade),ae=!0),e&&!L&&(R(),T(),D(),O(Mt.causeway,!0),O(Mt.bascule,!1),k(),F(),I(),ee(),L=!0)},R=()=>{c.count()&&f(`Maho details`,260)};function z({x:e,z:t}){let n=C.fine,r=performance.now()+3;if(!(!n?.length||Math.hypot(e+1340,t+20)>420)){for(;n.length&&c.count()<6e4&&performance.now()<r;)n.pop()();(!n.length||c.count()>=6e4)&&R()}}return o.userData.prepare=se,o.userData.liner=(e,...t)=>{R();let n=[...s];E({length:0,at:(e,t)=>[e,t]},0,0,e,...t),s.clear();for(let[e,t]of n)s.set(e,t);let r=f(`Sailing ship`,9e3);return o.remove(r),r},o.userData.roofAt=(e,t)=>s.get(p(Math.floor(e/16),Math.floor(t/16)))||0,o.userData.update=(e,t,r,a)=>{(r||a>.1)&&se(r);let s=t>0||!r;s&&!oe&&(ae||a>.1)&&(R(),te(),oe=!0);let c=n.harbour?.value;c&&ne&&ne.material.color.setScalar(n.lampsOn.value),c&&ae&&!ne&&(R(),re());let l=r||t>1;t&&l&&z(e.position);for(let n of o.children){if(n===ne&&!c){n.visible=!1;continue}let a=n.geometry.boundingSphere,u=n.name===`Maho details`?t>0&&l&&(r||i===`sxm`):n.name===`Airport detail`?s:r||i===`sxm`&&n.name.startsWith(`Maho`);n.receiveShadow=o.receiveShadow&&n!==ne,n.geometry.userData.story&&n.geometry.setDrawRange(0,n.userData.count=r?n.userData.all:n.geometry.userData.story),n.castShadow=l&&n.receiveShadow&&!!n.geometry.userData.casting,n.visible=u&&e.position.distanceTo(a.center)<a.radius+n.userData.range*(t?1:.84)}},o}var fk=Math.PI*2,pk=e=>{let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)},mk=[[1250,420],[700,620],[-1330,330],[-1560,330],[-2170,-700],[6350,2060],[5900,2050],[6750,2230],[4750,2520],[2840,1900],[2280,-2900],[2010,-3250],[300,-2330],[3180,-5650],[5150,-6750],[5560,-7080],[7e3,-8250],[9150,-7050],[9480,-5700],[9320,-4720],[10230,-2050],[9700,-210],[900,-700],[1480,-860],[-3150,-900],[-2740,-3380]],hk=[[-2350,640],[-900,1350],[1500,2650],[3450,2700],[5050,4500],[4300,-7750],[2100,-6500],[2700,-8300],[6400,-9300],[10700,-5900],[11300,-3300],[-4300,-900]];function gk(e){let t=[],n=[],r=[],i=new Re,a=(e,r)=>(t.push(...e),i.set(r),n.push(i.r,i.g,i.b),t.length/3-1),o=(e,n,i)=>{let o=t.length/3,s=e.length;e.forEach(([e,t,r,o],c)=>{for(let l=0;l<n;l++){let u=(l+.5)/n*fk,d=Math.sin(u);a([r*Math.cos(u),t+o*d,e],i(d,c/(s-1),e))}});for(let e=0;e<s-1;e++)for(let t=0;t<n;t++){let i=o+e*n+t,a=o+e*n+(t+1)%n;r.push(i,a,i+n,a,a+n,i+n)}},s=(e,n,i,o)=>{let s=[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length),c=[-1,1].map(e=>a(s.map((t,n)=>t+(n===o?e*i:0)),n)),l=t.length/3;for(let t of e)a(t,n);e.forEach((t,n)=>{let i=l+n,a=l+(n+1)%e.length;r.push(c[0],a,i,c[1],i,a)})};if(e===`dolphin`){o([[-1.24,0,.03,.05],[-1.05,.01,.05,.095],[-.8,.02,.1,.145],[-.45,.03,.175,.21],[-.05,.04,.225,.255],[.3,.04,.23,.26],[.6,.035,.205,.23],[.84,.03,.165,.185],[.98,.025,.125,.15],[1.07,.005,.075,.085],[1.13,-.02,.048,.045],[1.25,-.03,.036,.032],[1.31,-.033,.012,.012]],12,(e,t,n)=>e>.55?`#4a5a68`:e>.05?`#6f8290`:e>-.45?`#9db0ba`:`#dfe6e4`),s([[0,.26,.16],[0,.4,.02],[0,.53,-.14],[0,.545,-.21],[0,.42,-.2],[0,.27,-.24]],`#43525f`,.028,0);for(let e of[-1,1]){s([[e*.17,-.08,.56],[e*.34,-.2,.42],[e*.46,-.28,.2],[e*.45,-.27,.15],[e*.3,-.18,.24],[e*.17,-.1,.36]],`#4a5a68`,.02,1),s([[0,0,-1.12],[e*.16,0,-1.18],[e*.34,0,-1.36],[e*.36,0,-1.43],[e*.17,0,-1.36],[0,0,-1.31]],`#43525f`,.022,1);let t=[e*.152,-.012,.9];s([[t[0],t[1]+.016,t[2]],[t[0],t[1],t[2]+.02],[t[0],t[1]-.016,t[2]],[t[0],t[1],t[2]-.02]],`#101418`,.012,0)}}else{o([[-.17,0,.009,.02],[-.13,0,.016,.026],[-.05,0,.034,.05],[.05,0,.042,.058],[.13,0,.038,.048],[.19,-.002,.024,.03],[.215,-.004,.008,.012]],8,(e,t)=>e>.5?`#48707a`:e>-.3?`#c4d2d3`:`#f2f3ee`),s([[0,0,-.155],[0,.07,-.255],[0,.052,-.24],[0,0,-.2],[0,-.052,-.24],[0,-.07,-.255]],`#8a9c94`,.004,0),s([[0,.05,.05],[0,.1,.015],[0,.05,0]],`#7f938e`,.003,0),s([[0,.044,-.05],[0,.085,-.085],[0,.034,-.1]],`#7f938e`,.003,0),s([[0,-.045,-.04],[0,-.08,-.08],[0,-.032,-.09]],`#c9cfc4`,.003,0);for(let e of[-1,1])s([[e*.036,.005,.12],[e*.085,0,.06],[e*.04,-.01,.085]],`#c9cfc4`,.003,1),s([[e*.027,.008,.186],[e*.027,.001,.194],[e*.028,-.006,.186],[e*.03,.001,.178]],`#101418`,.004,0)}let c=new O;return c.setAttribute(`position`,new v(t,3)),c.setAttribute(`color`,new v(n,3)),c.setIndex(r),c.computeVertexNormals(),c}var _k=`${un}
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
  }`,vk=`${_k}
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
  }`,yk=`uniform vec3 keyDir; varying vec3 vN, vTint, vLook; varying float vDeep;
  void main(){
    vec3 n = normalize(vN), look = normalize(vLook); if (!gl_FrontFacing) n = -n;
    vec3 lit = vTint * (vec3(.36, .42, .5) * (.65 + .35 * n.y) + vec3(1., .86, .66) * max(dot(n, keyDir), 0.)) + vec3(1., .95, .85) * .75 * pow(max(dot(reflect(-look, n), keyDir), 0.), 26.) + vec3(.55, .68, .8) * .3 * pow(1. - max(dot(n, look), 0.), 3.);   // wet skin
    float sunk = smoothstep(-.02, .06, vDeep);
    gl_FragColor = vec4(mix(lit, mix(lit * vec3(.3, .7, .75), vec3(.02, .17, .22), .55), sunk), mix(1., .75 * exp(-vDeep * 2.1), sunk));
    #include <colorspace_fragment>
  }`,bk=`${_k}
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
  }`,xk=`uniform sampler2D noiseMap; varying vec2 vQ; varying float vKind, vAge, vSeed, vDim;
  void main(){
    float r = length(vQ), a;
    if (vKind < .5) {
      float grain = texture2D(noiseMap, vQ * .32 + vSeed).r * .65 + texture2D(noiseMap, vQ * .9 - vSeed).r * .35;
      float patch_ = smoothstep(.95, .1, r) * smoothstep(.36 + .3 * vAge, .62 + .25 * vAge, grain + .22 * (1. - r)), rings = smoothstep(.09, 0., abs(r - .82)) * .4 + smoothstep(.07, 0., abs(r - .55)) * .3;
      a = (patch_ * 1.1 + rings * (1. - vAge)) * (1. - vAge) * smoothstep(0., .04, vAge);
    } else a = vKind > 1.5 ? smoothstep(1., .1, r) * .75 * (1. - vAge) * (1. - vAge) : smoothstep(1., .6, r) * (1. - vAge * vAge);
    gl_FragColor = vec4(mix(vec3(.8, .9, .94), vec3(1.), .5 + .5 * vQ.y * step(.5, vKind)), min(a, 1.) * vDim);
    #include <colorspace_fragment>
  }`;function Sk(e,t,n,r){let i=new G,{offshore:a,sway:o}=t.far;i.name=`Leapers`;let s={school:[],pod:[]};hk.forEach(([e,t],n)=>{if(a(e,t)<190)return;let r=85+30*pk(n),i=[];for(let a=0;a<9;a++)i.push([e,t,r+(a%3-1)*3.6+pk(n*9+a),a*.062+pk(a+n)*.03+n,5.6,7.6+1.7*pk(n*5+a*3),8+3.4*pk(a*7+n),pk(n*31+a),o(e,t)]);s.pod.push({x:e,z:t,spread:r+10,list:i})}),mk.forEach(([e,t],n)=>{if(a(e,t)<22)return;let r=8+6*pk(n+.4),i=[];for(let a=0;a<14;a++)i.push([e,t,3+5*pk(a+n*3.3),pk(n*7.7),2.5+.8*pk(a),4.4+1.6*pk(a*2.2+n),r,(a+.5)/140+pk(n)*.8,o(e,t)]);s.school.push({x:e,z:t,spread:14,list:i})});let c={clock:n.clock,keyDir:n.keyDir,noiseMap:{value:r}},l=(t,n,r,a,o,s)=>{for(let[e,t]of Object.entries({ring:4,beat:4,calm:1}))n.setAttribute(e,new ot(new Float32Array(o*t),t));n.instanceCount=0,n.boundingSphere=new A(new Z,1);let l=new X(e(n),e(new de({uniforms:{...c,reach:{value:s}},vertexShader:r,fragmentShader:a,side:2,transparent:!0,forceSinglePass:!0,...t===`splashes`?{depthWrite:!1}:cn})));return l.name=t,l.visible=l.matrixAutoUpdate=!1,i.add(l),l},u={pod:1100,school:300},d=new O,f=[],p=[];for(let e of[0,1])for(let[t,n]of[[0,1],[2,e?16:7],[1,e?16:7]])for(let r=0;r<n;r++)for(let[n,i]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])f.push(n,i,0),p.push(t,pk(r*3.1+t*17+e*5),e);d.setAttribute(`position`,new v(f,3)),d.setAttribute(`bit`,new v(p,3));let m={school:l(`mullet`,gk(`mullet`),vk,yk,42,u.school),pod:l(`dolphin pods`,gk(`dolphin`),vk,yk,18,u.pod)},h=l(`splashes`,d,bk,xk,60,u.pod);h.renderOrder=1;let g=new Z(1e9,0,0),_=(e,t,n)=>{let{ring:r,beat:i,calm:a}=e.attributes;r.setXYZW(t,n[0],n[1],n[2],n[3]),i.setXYZW(t,n[4],n[5],n[6],n[7]),a.setX(t,n[8])};return i.userData.update=(e,t)=>{i.visible=t;let n=e.position;if(!t||g.distanceToSquared(n)<900)return;g.copy(n);let r=0;for(let e of[`pod`,`school`]){let t=m[e].geometry,i=t.boundingSphere,a=s[e].map(e=>[Math.hypot(e.x-n.x,e.z-n.z,n.y)-e.spread,e]).filter(([t])=>t<u[e]).sort((e,t)=>e[0]-t[0]).slice(0,e===`pod`?2:3),o=0;for(let[,e]of a)for(let n of e.list)_(t,o++,n),_(d,r++,n);if(t.instanceCount=o,m[e].visible=o>0,o){i.center.set(a[0][1].x,0,a[0][1].z),i.radius=a.length>1?4e3:a[0][1].spread+12;for(let e of[`ring`,`beat`,`calm`])t.attributes[e].needsUpdate=!0}}d.instanceCount=r,h.visible=r>0,d.boundingSphere.radius=1e5;for(let e of[`ring`,`beat`,`calm`])d.attributes[e].needsUpdate=!0},i}function Ck(e,t,n){let r=e(new de({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{noiseMap:{value:t},depth:{value:0},travel:{value:0},aspect:{value:1},ahead:{value:new Te(.5,.5)},fold:{value:new Re},lit:{value:new Re}},vertexShader:`varying vec2 vUv;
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
      }`})),i=new X(e(new M(2,2)),r);return i.frustumCulled=!1,i.renderOrder=910,i}var wk=Math.PI/180,Tk=-.48,Ek=(e,...t)=>e.roundRect?e.roundRect(...t):e.rect(...t.slice(0,4)),Dk=[[-128,.05],[-88,.045],[-50,.036],[0,.026],[50,.036],[88,.045],[128,.05]],Ok=(e,t,n,r)=>i=>{let a=i*wk;return[e*Math.sin(a),t-n*(1-Math.cos(a)),-r*Math.cos(a)]},kk=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),Ak=e=>t=>{let n=1;for(;n<Dk.length-1&&t>Dk[n][0];)n++;let r=Dk[n-1][0],i=Dk[n][0];return kk(e(r),e(i),(t-r)/(i-r))},jk=Ak(Ok(1.34,-.2,.05,1.5)),Mk=Ak(Ok(1.06,.47,.03,1.02)),Nk={sxm:{posts:Dk,sill:jk,glass:-.23,bend:.1,tint:{TRIM:`#8d9499`,FRAME:`#565d61`,PAD:`#2f3437`},lip:[[-.225,-1.02],[-.231,-.93],[-.243,-.895],[-.262,-.878],[-.286,-.876],[-.306,-.888],[-.314,-.915]]},sfg:{posts:Dk.map(([e,t])=>[e,e?t*1.2:.05]),sill:Ak(Ok(1.34,-.265,.05,1.5)),glass:-.295,bend:.035,tint:{TRIM:`#a39c8d`,FRAME:`#6a665d`,PAD:`#33302b`},lip:[[-.268,-1.02],[-.27,-.92],[-.274,-.886],[-.283,-.872],[-.297,-.87],[-.308,-.88],[-.314,-.915]]}},Pk=`#0a0d0f`,Fk=`#ffc72c`,Ik=`#58d68d`,Lk=`#eef2f3`,Rk=`#7b868c`,zk=`#7fdcea`,Bk=2048,Vk=768,Hk=384,Uk=(e,t,n=600)=>{e.font=`${n} ${t}px Geist, system-ui, sans-serif`},Wk=(e,t,n,...r)=>{e.strokeStyle=t,e.lineWidth=n,e.beginPath();for(let t=0;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()},Gk=(e,t,n,r,i,a,o=`center`,s=700)=>{Uk(e,a,s),e.fillStyle=i,e.textAlign=o,e.fillText(t,n,r)};function Kk(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);t.width=Bk,t.height=Vk,n.fillStyle=`#363b3e`,n.fillRect(0,0,Bk,Vk);let r=n.createLinearGradient(0,0,0,430);r.addColorStop(0,`#2c3134`),r.addColorStop(.25,`#4a5054`),r.addColorStop(1,`#3d4346`),n.fillStyle=r,n.fillRect(0,0,Bk,430);for(let e of[.5,412,846,1200,1634,2047])Wk(n,`#23282a`,3,e,0,e,430);for(let[e,t]of Jk){let t=(e+1.02)/2.04*Bk;n.fillStyle=`#15181a`,n.beginPath(),Ek(n,t-15,40,331.1764705882353,336,20),n.fill(),n.strokeStyle=`#6b7377`,n.lineWidth=2.5,n.stroke();for(let e=0;e<5;e++)n.fillStyle=`#2b3033`,n.fillRect(t+24+e*223.1764705882353/4,382,30,15)}for(let[e,t]of[[424,18],[838,18],[1212,18],[1624,18],[424,412],[1624,412],[18,18],[2030,18]])n.fillStyle=`#1b1f21`,n.beginPath(),n.arc(e,t,7,0,7),n.fill(),Wk(n,`#7d868a`,2,e-4,t-4,e+4,t+4);Gk(n,`CAPT`,90,416,`#aeb8bc`,17),Gk(n,`F/O`,1958,416,`#aeb8bc`,17),Gk(n,`GEAR`,1022,408,`#c9d0d3`,18),n.fillStyle=`#23282b`,n.fillRect(0,436,Bk,130),n.fillStyle=`#3e4549`,n.beginPath(),Ek(n,330,444,1388,112,14),n.fill(),qk[e].forEach(([e],t)=>{let r=380+t*336;Gk(n,e,r,468,`#c9d0d3`,19,`left`),n.fillStyle=`#060809`,n.beginPath(),Ek(n,r,478,158,62,5),n.fill();for(let e of[0,1])n.fillStyle=`#191d1f`,n.fillRect(r+252,474+e*38,42,30),n.fillStyle=(t+e)%3?`#4d575b`:Ik,n.fillRect(r+260,482+e*38,26,4)}),n.fillStyle=`#4a5155`,n.fillRect(0,570,Bk,198);for(let e=0;e<3;e++)for(let t=0;t<27;t++){let r=22+t*75,i=588+e*60,a=(e*7+t*5)%11;t%7==6?Wk(n,`#2b3033`,5,r+24,i-10,r+24,i+50):a===3?(n.fillStyle=`#14181a`,n.beginPath(),n.arc(r+24,i+22,19,0,7),n.fill(),Wk(n,`#e3e8ea`,5,r+24,i+22,r+24+13*Math.sin(t),i+22-13*Math.cos(t))):(n.fillStyle=`#1d2123`,n.fillRect(r+2,i,44,42),n.fillStyle=`#dfe5e7`,n.fillRect(r+8,i-7,32,3),(a===1||a===6)&&(n.fillStyle=a===1?Ik:Fk,n.fillRect(r+9,i+27,30,6)))}let i=new De(t);return i.colorSpace=R,i.minFilter=ht,i.anisotropy=8,i}var qk={sxm:[[`SPD`,`140`],[`HDG`,`095`],[`ALT`,`2000`],[`V/S`,`-700`]],sfg:[[`SPD`,`85`],[`HDG`,`120`],[`ALT`,`1500`],[`V/S`,`-500`]]},Jk=[[-.86,0],[-.52,1],[-.15,2],[.22,1],[.56,0]],Yk=64;function Xk(e,t,n){let r=document.createElement(`canvas`),i=r.getContext(`2d`),a=Hk;r.width=a*3,r.height=448;let o=e.island.texture,s=document.createElement(`canvas`),c=s.getContext(`2d`,{willReadFrequently:!0});s.width=640,s.height=Math.round(640*(o.z1-o.z0)/(o.x1-o.x0)),c.drawImage(e.satellite.image,0,0,s.width,s.height),c.globalCompositeOperation=`multiply`,c.fillStyle=`#a4c9dc`,c.fillRect(0,0,s.width,s.height);let l=`rgb(${[...c.getImageData(2,2,1,1).data].slice(0,3)})`,u=new De(r);u.colorSpace=R,u.minFilter=Ye,u.generateMipmaps=!1;let d=(e,t,n,r,o,s)=>{i.save(),i.beginPath(),i.rect(e,34,t,316),i.clip(),i.fillStyle=`#20272bd9`,i.fillRect(e,34,t,316);let c=Math.floor(n/r)-4;for(let l=0;l<10;l++){let u=(c+l)*r,d=a/2-(u-n)/r*46;u<0||(Wk(i,Lk,2,o>0?e:e+t-9,d,o>0?e+9:e+t,d),s&&l%2!=0||Gk(i,String(u),o>0?e+t-5:e+t-14,d+7,Lk,19,`right`,600))}i.restore(),i.fillStyle=Pk,i.fillRect(e-2,a/2-21,t+4,42),i.strokeStyle=Fk,i.lineWidth=2.5,i.strokeRect(e-2,a/2-21,t+4,42),Gk(i,String(Math.round(n/(s?10:1))*(s?10:1)),e+t-5,201,Ik,25,`right`)};return u.userData.draw=e=>{let r=a*.47,c=a/2,f=a*.27;i.fillStyle=Pk,i.fillRect(0,0,a*3,a),i.save(),i.beginPath(),Ek(i,76.79999999999998,c-f*1.18,f*2,f*2.36,26),i.clip(),i.translate(r,c),i.rotate(e.roll),i.translate(0,e.pitch/wk*34/10),i.fillStyle=`#2b86c8`,i.fillRect(-384,-768,a*2,a*2),i.fillStyle=`#84552a`,i.fillRect(-384,0,a*2,a*2),Wk(i,Lk,3,-384,0,a,0);for(let e=-4;e<=4;e++)if(e){let t=e%2?20:38;Wk(i,Lk,2,-t,e*34/2*-1,t,e*34/2*-1)}i.restore(),Wk(i,Fk,7,106.47999999999999,c,150.48,c,150.48,204),Wk(i,Fk,7,254.48,c,210.48,c,210.48,204),i.fillStyle=Fk,i.fillRect(176.48,188,8,8);for(let e of[-45,-30,-20,-10,0,10,20,30,45]){let t=Math.sin(e*wk),n=-Math.cos(e*wk);Wk(i,Lk,2,r+t*f*1.22,c+n*f*1.22,r+t*f*1.32,c+n*f*1.32)}i.save(),i.translate(r,c),i.rotate(e.roll),i.fillStyle=Fk,i.beginPath(),i.moveTo(0,-124.416),i.lineTo(-8,-110.416),i.lineTo(8,-110.416),i.fill(),i.restore(),d(6,62,e.kt,20,-1),d(300,78,e.ft,100,1,!0);let p=(Math.round(e.heading/wk)%360+360)%360;Gk(i,String(p).padStart(3,`0`),r,374,Ik,25),Gk(i,`FD`,r,24,Ik,18),i.save(),i.beginPath(),i.rect(a,0,a,a),i.clip(),i.translate(a*1.5,a*.78);let m=a*.66/e.reach,h=s.width/(o.x1-o.x0);i.fillStyle=l,i.fillRect(-384,-384,a*2,a*2),i.save(),i.rotate(-e.heading),i.scale(m/h,m/h),i.drawImage(s,-(e.x-o.x0)*h,-(e.z-o.z0)*h),i.restore(),i.fillStyle=`#04121a66`,i.fillRect(-384,-384,a*2,a*2);for(let e of[.33,.66])i.strokeStyle=`#eef2f388`,i.lineWidth=1.5,i.setLineDash([5,7]),i.beginPath(),i.arc(0,0,a*e,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.setLineDash([]);for(let t=0;t<360;t+=10){let n=t*wk-e.heading,r=Math.sin(n),o=-Math.cos(n);o>-.35||(Wk(i,Lk,t%30?1.5:3,r*a*.66,o*a*.66,r*a*(t%30?.645:.63),o*a*(t%30?.645:.63)),t%30==0&&Gk(i,t%90?String(t/10):`NESW`[t/90],r*a*.59,o*a*.59+6,t%90?Lk:Fk,18))}i.fillStyle=Fk,i.beginPath(),i.moveTo(0,-17),i.lineTo(-12,12),i.lineTo(0,6),i.lineTo(12,12),i.fill(),i.restore(),Gk(i,`GS ${Math.round(e.kt)}`,396,26,Ik,19,`left`),Gk(i,`${Math.round(e.reach/1852)} NM`,a*2-12,26,zk,19,`right`);for(let n of[0,1]){let r=a*2+a*(.28+n*.44),o=a*.27,s=a*.145,c=.21+.75*e.power+n*.004,l=Math.PI*(.8+1.3*c);i.strokeStyle=Rk,i.lineWidth=4,i.beginPath(),i.arc(r,o,s,Math.PI*.8,Math.PI*2.1),i.stroke(),i.strokeStyle=`#e4573d`,i.beginPath(),i.arc(r,o,s,Math.PI*2.04,Math.PI*2.1),i.stroke(),i.strokeStyle=Ik,i.lineWidth=6,i.beginPath(),i.arc(r,o,s,Math.PI*.8,l),i.stroke(),Wk(i,Lk,4,r,o,r+Math.cos(l)*s,o+Math.sin(l)*s),Gk(i,(c*100).toFixed(1),r,183.36,Ik,25);let u=380+Math.round(330*e.power+n*4);t&&Gk(i,String(Math.round(76+20*e.power+n*.3)),r,a*.565,Ik,21),Gk(i,String(u),r,a*.66,Ik,25),i.fillStyle=`#273036`,i.fillRect(r-50,a*.69,100,9),i.fillStyle=Ik,i.fillRect(r-50,a*.69,u/8,9)}Gk(i,t?`TRQ`:`N1`,a*2.5,a*.3,Lk,19),t&&Gk(i,`PROP`,a*2.5,a*.565,Lk,19),Gk(i,t?`ITT`:`EGT`,a*2.5,a*.66,Lk,19),Wk(i,`#2d373c`,2,784,a*.77,a*3-16,a*.77);let g=e.gear>.5;for(let[e,t]of[[0,.3],[1,.5],[2,.7]])i.strokeStyle=g?Ik:Rk,i.lineWidth=3,i.strokeRect(a*(2+t)-27,a*(e===1?.8:.855),54,30),Gk(i,g?`DN`:`UP`,a*(2+t),a*(e===1?.8:.855)+23,g?Ik:Rk,20);let _=e.climb===void 0?n.map(e=>e[1]):[Math.round(e.kt),String(p).padStart(3,`0`),Math.round(e.ft/10)*10,Math.round(e.climb/50)*50];i.fillStyle=`#060809`,i.fillRect(0,a,a*3,Yk),_.forEach((e,t)=>Gk(i,String(e),a*.75*(t+1)-18,433,`#ffb347`,48,`right`)),u.needsUpdate=!0},u}var Zk=`attribute vec3 tone; attribute float open; varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 at;
  void main(){ vP = position + at; vN = normal; vTone = tone; vOpen = open; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Qk=`varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 sun; uniform float day, fade; uniform sampler2D map;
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
  }`;function $k(e,t,n){let r=new G,i={sun:{value:new Z(.4,.5,-.7)},day:{value:1},fade:{value:1}},a=new Z,o=new Z,s=new Z,c=new Re,l=Nk[n],{sill:u}=l,d=(t,n,r=new Z)=>e(new de({uniforms:{...i,map:{value:n},at:{value:r}},defines:{...t,GLASS:l.glass.toFixed(3),MIDDLE:(l.posts[3][1]*80).toFixed(2)},vertexShader:Zk,fragmentShader:Qk,transparent:!0,side:2,forceSinglePass:!0})),f=(t,n)=>{let i=[],l=[],u=[],d=[],f=[];return{quad(e,t,n,r,p,m=[0,0,0,0],h){s.crossVectors(a.fromArray(r).sub(o.fromArray(t)).clone(),a.fromArray(p).sub(o.fromArray(n))).normalize(),c.set(e);for(let[e,a]of[[t,0],[n,1],[r,2],[t,0],[r,2],[p,3]])i.push(...e),l.push(s.x,s.y,s.z),u.push(c.r,c.g,c.b),d.push(1-.8*m[a]),f.push(...h?h[a]:[0,0])},shape(e,t,n,r,o,p=0,m=0,h=.1){let g=t.index?t.toNonIndexed():t,_=g.attributes.position,v=g.attributes.normal,y=new Dt().makeRotationZ(m).multiply(new Dt().makeRotationX(p)).setPosition(n,r,o);c.set(e);for(let e=0;e<_.count;e++)a.fromBufferAttribute(_,e).applyMatrix4(y),s.fromBufferAttribute(v,e).transformDirection(y),i.push(a.x,a.y,a.z),l.push(s.x,s.y,s.z),u.push(c.r,c.g,c.b),d.push(1-h),f.push(0,0);t.dispose(),g!==t&&g.dispose()},mesh(a=r){let o=e(new Je);for(let[e,t,n]of[[`position`,i,3],[`normal`,l,3],[`tone`,u,3],[`open`,d,1],[`uv`,f,2]])o.setAttribute(e,new v(t,n));let s=new X(o,n);return s.renderOrder=t,s.frustumCulled=!1,s.onBeforeRender=e=>e.getContext().depthRange(0,.04),s.onAfterRender=e=>e.getContext().depthRange(0,1),a.add(s),s}}},p=f(2e3,d({})),{TRIM:m,FRAME:h,PAD:g}=l.tint,_=`#101315`,y=e=>l.bend*(e/1.1)**2,b=l.lip,x=b[0][0],S=e=>b.map(([t,n])=>[e,t,n+y(e)]),C=1.09,w=Math.asin(C/1.2)/wk;for(let e=0;e<64;e++){let t=-128+256*e/64,n=-128+256*(e+1)/64,r=e=>{let t=1.2*Math.sin(e*wk),n=(Math.abs(e)-w)/(128-w);return n<0?S(t)[0]:[Math.sign(e)*C,x-.03*Math.min(1,n*4),-1.02+y(C)+1.6*n]},i=e=>{let t=u(e);return[t[0]*1.03,t[1]-.035,t[2]*1.03]};p.quad(g,r(t),r(n),i(n),i(t),[0,0,.55,.55]);let a=(e,t,n)=>{let r=Mk(e);return[r[0]*t,r[1]+n,r[2]*t]};p.quad(_,a(t,1.05,-.012),a(n,1.05,-.012),a(n,.985,-.004),a(t,.985,-.004)),p.quad(h,a(t,.985,-.004),a(n,.985,-.004),a(n,.93,.035),a(t,.93,.035),[.1,.1,0,0]),p.quad(m,a(t,.93,.035),a(n,.93,.035),a(n,.74,.1),a(t,.74,.1),[0,0,.35,.35])}for(let[e,t]of l.posts){let n=u(e),r=Mk(e),i=[Math.cos(e*wk),0,Math.sin(e*wk)],a=(e,a,o)=>{let s=kk(n,r,e),c=t*(1+.7*Math.max(0,1-e*4)**2+.5*Math.max(0,e*5-4)**2)*a,l=1-o;return[s[0]*l+i[0]*c,s[1],s[2]*l+i[2]*c]};for(let e=0;e<10;e++){let t=-.12+1.16*e/10,n=-.12+1.16*(e+1)/10,r=e=>.6*Math.max(0,1-e*3.5)**2,i=[r(t),r(t),r(n),r(n)],o=(e,r,o,s,c)=>p.quad(e,a(t,r,o),a(t,s,c),a(n,s,c),a(n,r,o),i);o(_,-1.28,-.02,-1,0),o(h,-1,0,-.82,.05),o(m,-.82,.05,-.62,.066),o(h,-.62,.066,.62,.066),o(m,.62,.066,.82,.05),o(h,.82,.05,1,0),o(_,1,0,1.28,-.02)}}for(let e=0;e<32;e++){let t=S(-1.16+2.32*e/32),n=S(-1.16+2.32*(e+1)/32);for(let e=0;e<b.length-1;e++)p.quad(g,t[e+1],n[e+1],n[e],t[e],e>3?[.75,.75,.2,.2]:[0,0,0,0])}for(let e of[-1,1])for(let t=0;t<6;t++){let n=-1+t*.32,r=n+.32;e*C;let i=e=>x-.03*Math.min(1,(e+1)*2),a=(t,i,a,o,s,c)=>e<0?p.quad(t,[-i,a(r),r],[-i,a(n),n],[-o,s(n),n],[-o,s(r),r],c):p.quad(t,[i,a(n),n],[i,a(r),r],[o,s(r),r],[o,s(n),n],c);a(m,C,()=>-.52,C,i,[.3,.3,.1,.1]),a(g,.9900000000000001,()=>-.55,C,()=>-.52,[0,0,.3,.3]),a(h,.9900000000000001,()=>-1.12,.9900000000000001,()=>-.55,[.75,.75,.25,.25])}p.quad(`#1c2022`,[-1.09,-1.12,-.99],[C,-1.12,-.99],[C,x-.06,-.99],[-1.09,x-.06,-.99],[.6,.6,.6,.6]),p.quad(`#2a2e30`,[-1.2,-1.12,.9],[1.2,-1.12,.9],[1.2,-1.1,-.95],[-1.2,-1.1,-.95],[.3,.3,.8,.8]);let T=(e,t,n,r,i,a,o,s=.5)=>{let c=[s,s,0,0];p.quad(e,[t,r,o],[n,r,o],[n,i,o],[t,i,o],c),p.quad(e,[t,i,o],[n,i,o],[n,i,a],[t,i,a],[0,0,.5,.5]),p.quad(e,[t,r,a],[t,r,o],[t,i,o],[t,i,a],c),p.quad(e,[n,r,o],[n,r,a],[n,i,a],[n,i,o],c)};T(`#596064`,-.2,.2,-1.1,-.74,-.93,.1);for(let e of[-1,1]){let t=(t,n,r,i,a,o,s=.15)=>T(t,...e<0?[-1.09,n-C]:[C-n,C],r,i,a,o,s),n=(t,n,r,i,a)=>p.shape(t,new St(n,n,r,18),e*(C-r/2),i,a,0,Math.PI/2,.05),r=x-.045,i=-.505,a=-.93,o=-.2;for(let e of[r,i])t(h,.012,e-.012,e+.012,a,o);for(let e of[a,o])t(h,.012,i,r,e-.012,e+.012);for(let e of[r,i])for(let r of[a,o])n(`#8f9697`,.0065,.015,e,r),t(`#2a2d2e`,.0158,e-.0012,e+.0012,r-.005,r+.005,0);n(h,.05,.012,-.39,-.83),n(`#15181a`,.04,.02,-.39,-.83),n(`#7d8486`,.015,.03,-.39,-.83);for(let[e,n]of[[-.04,.04],[-.0035,.0035]])t(`#7d8486`,.024,-.39-n,-.39+n,-.83+(n>.01?-.0035:-.04),-.83+(n>.01?.0035:.04),0);t(`#b9b5a8`,.018,-.48,-.335,-.7,-.5),t(`#6f8894`,.028,-.48,-.35,-.66,-.44),t(`#a8945f`,.012,-.48,-.322,-.58,-.41),t(g,.045,-.495,-.4,-.72,-.38,.4),t(h,.049,-.408,-.398,-.725,-.375)}for(let e of[-.085,.085])T(`#0e1112`,e-.012,e+.012,-.745,-.738,-.78,-.5,0);for(let e=0;e<4;e++)for(let t of[-.13,0,.13])T(`#24292b`,t-.055,t+.055,-.742,-.734,-.38+e*.1,-.3+e*.1,0),p.shape(`#c3cacd`,new St(.012,.014,.02,10),t+.03,-.726,-.34+e*.1);if(n===`sfg`)for(let e of[-.032,.032])p.shape(`#9aa2a6`,new St(.008,.008,.17,8),e,-.665,-.6,-.35),p.shape(`#a8332b`,new St(.02,.02,.03,12),e,-.585,-.63,0,Math.PI/2);p.quad(m,[-.8,.57,-.72],[.8,.57,-.72],[.86,.72,.9],[-.86,.72,.9],[.35,.35,.7,.7]);for(let e of[-1,1])p.quad(m,...e<0?[[-.86,.72,.9],[-.8,.57,-.72],[-1.06,.44,.1],[-1.06,.44,.9]]:[[1.06,.44,.9],[1.06,.44,.1],[.8,.57,-.72],[.86,.72,.9]],[.6,.4,.2,.5]);p.quad(`#6d7478`,[1.2,-1.1,.9],[-1.2,-1.1,.9],[-1.06,.72,.9],[1.06,.72,.9],[.8,.8,.6,.6]),qk[n].forEach((e,t)=>{let n=-1.02+(380+t*336+205)/Bk*2.04;p.shape(`#1a1e20`,new St(.021,.024,.034,16),n,-.348,-.862+y(n),Math.PI/2-.25),p.shape(`#c9d0d3`,new St(.015,.015,.038,12),n,-.348,-.86+y(n),Math.PI/2-.25)}),p.shape(`#1b1f21`,new Me(.03,.05,5,12),0,.39,-1,0,Math.PI/2),p.shape(`#dfe5e7`,new St(.021,.021,.012,14),0,.39,-.968,Math.PI/2),p.shape(`#20272a`,new St(.008,.008,.09,8),.185,-.6,-.87,Math.PI/2-.5),p.shape(`#f0f3f4`,new St(.03,.03,.018,16),.185,-.578,-.83,0,Math.PI/2);let E=p.mesh(),D=f(2001,d({PRINT:``},e(Kk(n)))),O=(e,t)=>{let n=t/430;return[e,-.33-.42*n,-.955+.055*n+y(e)*.6]};for(let e=0;e<24;e++){let t=-1.02+2.04*e/24,n=-1.02+2.04*(e+1)/24,r=e/24,i=(e+1)/24;D.quad(`#ffffff`,O(t,430),O(n,430),O(n,0),O(t,0),[.55,.55,.75,.75],[[r,1-430/Vk],[i,1-430/Vk],[i,1],[r,1]]);let a=(e,t)=>[e,-.386+t*.078,-.87+y(e)-t*.018];D.quad(`#ffffff`,a(t,0),a(n,0),a(n,1),a(t,1),[.15,.15,.4,.4],[[r,1-564/Vk],[i,1-564/Vk],[i,1-438/Vk],[r,1-438/Vk]])}D.quad(`#ffffff`,[-.52,.52,-.86],[.52,.52,-.86],[.52,.6,-.5],[-.52,.6,-.5],[.1,.1,.3,.3],[[0,1-574/Vk],[1,1-574/Vk],[1,0],[0,0]]),D.mesh();let k=e(Xk(t,n===`sfg`,qk[n])),A=Yk/448,j=f(2002,d({GLOW:``},k));for(let[e,t]of Jk)j.quad(`#ffffff`,...[[e,366],[e+.3,366],[e+.3,50],[e,50]].map(e=>{let t=O(...e);return t[2]+=.006,t}),void 0,[[t/3,A],[(t+1)/3,A],[(t+1)/3,1],[t/3,1]]);qk[n].forEach((e,t)=>{let n=(e,t)=>{let n=-1.02+e/Bk*2.04,r=(564-t)/126;return[n,-.386+r*.078,-.866+y(n)-r*.018]},r=383+t*336,i=r+152;j.quad(`#ffffff`,n(r,537),n(i,537),n(i,481),n(r,481),void 0,[[t/4,0],[(t+1)/4,0],[(t+1)/4,A],[t/4,A]])}),j.mesh();let M=(e,t,n,i)=>{let a=new G;a.position.set(e,t,n),r.add(a);let o=f(2003,d({},null,new Z(e,t,n)));return i(o),o.mesh(a),a},N=e=>M(e,-.63,-.62,e=>{let t=`#23282b`;e.shape(t,new Me(.03,.16,6,14),0,0,0,0,Math.PI/2),e.shape(`#3a4145`,new St(.052,.052,.036,20),0,0,.012,Math.PI/2),e.shape(`#c9d0d3`,new St(.018,.018,.042,16),0,0,.012,Math.PI/2);for(let n of[-1,1])e.shape(t,new Me(.024,.13,6,14),n*.135,.06,0,0,n*-.22),e.shape(t,new Me(.021,.05,6,12),n*.128,.15,.006,.2,n*.75),e.shape(`#e4573d`,new St(.008,.008,.012,10),n*.15,.125,.024,Math.PI/2);e.shape(`#30363a`,new St(.03,.036,.55,14),0,-.28,-.05,.16,0,.5)}),P=[N(Tk),N(.48)],F=M(0,-.9,-.64,e=>{for(let t of[-.085,.085])e.shape(`#9aa2a6`,new St(.011,.011,.28,10),t,.15,0),e.shape(`#e6e2d6`,new Me(.024,.07,6,14),t,.3,0,0,Math.PI/2)});r.position.x=.48;let I=new G().add(r);return I.visible=!1,Object.assign(I.userData,{seat:Tk,body:E,fade(e){i.fade.value=e},day(e){i.day.value=e},light(e,t){i.sun.value.copy(e).applyQuaternion(t.clone().invert())},hands(e,t,n){for(let n of P)n.rotation.z=-e*.9,n.position.z=-.62+t*.05;F.rotation.x=.5-n*.95},draw:k.userData.draw}),I.userData.hands(0,0,.3),I.userData.draw({kt:0,ft:0,heading:0,pitch:0,roll:0,x:0,z:0,power:0,gear:1,reach:11e3}),I}var eA=18.05*Math.PI/180,tA=1.5;function nA(e,t,n=new Z){let r=(tA-e)*Math.PI/12,i=t*Math.PI/180,a=Math.sin(eA)*Math.sin(i)+Math.cos(eA)*Math.cos(i)*Math.cos(r);return n.set(-Math.cos(i)*Math.sin(r),a,-(Math.cos(eA)*Math.sin(i)-Math.sin(eA)*Math.cos(i)*Math.cos(r)))}var rA=nA(12.857,27.13),iA=[6.752,-16.72,-1.46,0,6.399,-52.7,-.74,1,5.278,46,.08,2,5.242,-8.2,.13,0,7.655,5.22,.34,1,5.919,7.41,.5,3,1.629,-57.24,.46,0,4.599,16.51,.86,3,7.755,28.03,1.14,3,7.577,31.89,1.58,0,5.419,6.35,1.64,0,5.438,28.61,1.65,0,5.604,-1.2,1.69,0,5.679,-1.94,1.77,0,5.533,-.3,2.23,0,5.796,-9.67,2.09,0,5.586,-5.91,2.77,0,5.585,9.93,3.33,0,3.405,49.86,1.79,2,6.378,-17.96,1.98,0,6.977,-28.97,1.5,0,7.14,-26.39,1.84,2,6.629,16.4,1.93,0,5.995,44.95,1.9,0,22.961,-29.62,1.16,1,20.69,45.28,1.25,0,19.846,8.87,.77,1,22.137,-46.96,1.74,0,22.711,-46.88,2.1,3,.438,-42.31,2.4,3,.727,-17.99,2.04,2,2.12,23.46,2,3,1.911,20.81,2.64,1,.14,29.09,2.06,0,1.162,35.62,2.05,3,2.065,42.33,2.1,3,.22,15.18,2.83,0,23.079,15.21,2.49,0,23.063,28.08,2.42,3,21.736,9.88,2.4,3,.153,59.15,2.27,1,.675,56.54,2.23,3,.945,60.72,2.47,0,1.43,60.24,2.68,1,1.907,63.67,3.37,0,2.53,89.26,1.98,2,3.136,40.96,2.12,0,3.715,47.79,3,0,3.08,53.51,2.93,2,3.964,40.01,2.89,0,3.902,31.88,2.85,0,3.791,24.11,2.87,0,3.755,24.11,3.7,0,3.763,24.37,3.87,0,3.819,24.05,3.63,0,3.772,23.95,4.1,0,3.747,24.29,4.3,0,4.33,15.63,3.65,2,4.382,17.54,3.76,2,4.477,19.18,3.53,2,4.478,15.87,3.4,1,5.627,21.14,3,0,3.038,4.09,2.53,3,2.722,3.24,3.47,1,2.971,-40.3,2.88,1,5.13,-5.09,2.79,1,3.967,-13.51,2.95,3,5.545,-17.82,2.58,1,5.471,-20.76,2.84,2,5.661,-34.07,2.64,0,5.849,-35.77,3.12,3,21.784,-16.13,2.81,1,21.526,-5.57,2.87,2,22.096,-.32,2.94,2,20.37,40.26,2.2,1,20.77,33.97,2.46,3,19.749,45.13,2.87,0,21.31,62.59,2.44,1,1.859,-61.57,2.86,1,.429,-77.25,2.8,2,.436,-63,2.86,2,2.327,49.23,4.2,1,5.278,2.86,3.2,1,4.949,33.17,2.69,3,5.992,37.21,2.62,0,6.248,22.51,3.28,3,6.383,22.51,2.88,3,6.732,25.13,3,2,1.395,-8.18,3.6,3,1.14,-10.18,3.45,3],aA=[[.76,.86,1],[.95,.97,1],[1,.93,.76],[1,.78,.55]];function oA(e,t){let n=[],r=[],i=[],a=new Z,o=(e,t)=>{if(a.y<.015)return;n.push(a.x*2e4,a.y*2e4,a.z*2e4);let o=Math.min(1,1.25*10**(-.16*e));r.push(...aA[t].map(e=>e*o)),i.push(Math.max(1.9,5.4-.95*e))};for(let e=0;e<iA.length;e+=4)nA(iA[e],iA[e+1],a),o(iA[e+2],iA[e+3]);for(let n=0,r=0;r<e&&n<e*6;n++){let e=t(n+5e3)*6.2832,i=t(n+7e3),s=Math.sqrt(1-i*i);a.set(Math.cos(e)*s,i,Math.sin(e)*s),t(n+3e3)>.22+.78*Math.exp(-7*a.dot(rA)**2)||(r++,o(3.3+2.6*Math.sqrt(t(n+9e3)),[0,1,1,2,3][Math.floor(t(n+4e3)*5)]))}return{at:n,tint:r,size:i}}var sA=`attribute vec3 tint; attribute float size; uniform float scale, lift, lampsOn; varying vec3 vTint; varying float vSoft;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    float far = max(-mv.z, 1.), px = size * scale / far;
    gl_PointSize = clamp(px, 1.6, 30.);
    vSoft = smoothstep(2., 9., gl_PointSize);
    vTint = tint * lampsOn * min(1., .45 + px) * exp(-far * .00011);   // a lamp smaller than a pixel is dimmer, not smaller
    mv.xyz *= 1. - min(.02, lift / far);                     // off the wall it hangs on
    gl_Position = projectionMatrix * mv;
  }`,cA=`varying vec3 vTint; varying float vSoft;
  void main(){
    float r = length(gl_PointCoord - .5) * 2.;
    float glow = mix(1. - smoothstep(.55, 1., r), exp(-r * r * 9.) + .22 * pow(max(0., 1. - r), 2.), vSoft);
    gl_FragColor = vec4(vTint * glow, 1.);
  }`,lA=`attribute vec3 at, tint; attribute vec2 lean; varying vec2 vP; varying vec3 vTint, vWorld; uniform float clock, reach;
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
  }`,uA=`varying vec2 vP; varying vec3 vTint, vWorld; uniform float clock, lampsOn;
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
  }`,dA=`uniform vec3 moon; varying vec3 vWorld; varying vec2 vAt;
  void main(){
    float eye = max(cameraPosition.y, 2.), at = eye * length(moon.xz) / moon.y, d = at * exp(position.y * 5.);
    vec2 dir = normalize(moon.xz); vAt = position.xy * vec2(2., 5.);
    vec3 w = vec3(cameraPosition.x, .6, cameraPosition.z); w.xz += dir * d + vec2(-dir.y, dir.x) * position.x * 2. * (d * .42 + 3.);
    vWorld = w; vec4 mv = viewMatrix * vec4(w, 1.); mv.xyz *= 1. - min(.02, 1.5 / max(-mv.z, 1.)); gl_Position = projectionMatrix * mv;
  }`,fA=`uniform sampler2D noiseMap, coast; uniform vec4 coastRect; uniform float clock, much; varying vec3 vWorld; varying vec2 vAt;
  void main(){
    vec2 p = vWorld.xz; float t = clock, wet = smoothstep(.036, .1, texture2D(coast, (p - coastRect.xy) / coastRect.zw).r);   // on the water only: the map knows the shore to 20 metres
    if (wet <= 0.) discard;
    float a = texture2D(noiseMap, p * .021 + vec2(t * .011, -t * .007)).r, b = texture2D(noiseMap, p * .047 + vec2(-t * .017, t * .013)).r, c = texture2D(noiseMap, p * .0031).r;
    float fine = texture2D(noiseMap, p * .19 + vec2(-t * .05, t * .037)).r, far = length(cameraPosition - vWorld), close = 1. - smoothstep(60., 420., far), near = 1. - smoothstep(25., 160., far);
    fine = mix(fine, texture2D(noiseMap, p * .83 + vec2(t * .11, -t * .08)).r, .55 * near);
    float there = exp(-vAt.x * vAt.x * 3.2) * exp(-(vAt.y - .35) * (vAt.y - .35) * .55) * smoothstep(1., .8, abs(vAt.x)), wave = mix(a * .6 + b * .4, .5, .5 * near) + (c - .5) * .3 + (fine - .5) * (.5 * close + .6 * near);
    gl_FragColor = vec4(vec3(.86, .88, .84) * much * wet * there * (.06 + .62 * smoothstep(.52, .9, wave + there * .1)), 1.);
  }`,pA=`attribute float size; attribute vec3 tint; varying vec3 vTint; uniform float ratio, clock, yaw, much; uniform sampler2D skyMap;
  void main(){
    vec3 r = normalize(position), c = texture2D(skyMap, vec2(atan(r.z, r.x) * .15915494 + .5 + yaw, 1. - acos(clamp(r.y, -1., 1.)) * .31830989 / .5298)).rgb;
    float seed = fract(sin(dot(r.xz, vec2(12.99, 78.23))) * 43758.5);
    float blink = 1. - (.12 + .4 * (1. - smoothstep(0., .5, r.y))) * (.5 + .5 * sin(clock * (3. + 5. * seed) + seed * 40.));
    vTint = tint * much * blink * (1. - .9 * smoothstep(.5, .8, c.r / max(c.b, .01))) * smoothstep(.0, .09, r.y);
    gl_PointSize = size * ratio; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,mA=`varying vec3 vTint;
  void main(){ float r = length(gl_PointCoord * 2. - 1.); gl_FragColor = vec4(vTint * 1.7 * (exp(-r * r * 3.6) + .2 * max(0., 1. - r)) * (1. - smoothstep(.8, 1., r)), 1.); }`,hA=`uniform float moonSize; void main(){ gl_PointSize = moonSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,gA=`uniform sampler2D noiseMap; uniform float much;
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
  }`,_A=e=>{let t=Math.sin(e*78.233+1.7)*43758.5453;return t-Math.floor(t)},vA=()=>({at:[],tint:[],size:[]}),yA=(e,t,n,r,i,a)=>{e.at.push(t,n,r),e.tint.push(...i),e.size.push(a)};function bA(e,t,n,r,i){let a=e(new Je);a.setAttribute(`position`,new v(t.at,3)),t.tint&&a.setAttribute(`tint`,new v(t.tint,3)),a.setAttribute(`size`,new v(t.size,1));let o=new At(a,e(new de({uniforms:i,vertexShader:n,fragmentShader:r,blending:2,transparent:!0,depthWrite:!1})));return o.frustumCulled=!1,o.renderOrder=902,o}function xA({keep:e,moon:t,noiseMap:n,clock:r,skyUniforms:i,coast:a,coastRect:o}){let s=new G,c={value:0},l={value:1},u={value:60},d={value:new mt(1,1,1,1)},f=new X(e(new M(2,2)),e(new de({uniforms:{dim:d},vertexShader:`void main(){ gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`uniform vec4 dim; void main(){ gl_FragColor = dim; }`,transparent:!0,depthFunc:6,depthWrite:!1,blending:5,blendSrc:208,blendDst:207})));f.frustumCulled=!1,f.renderOrder=900;let p=bA(e,oA(1500,_A),pA,mA,{ratio:l,clock:r,much:c,yaw:i.yaw,skyMap:i.skyMap});p.add(bA(e,{at:t.toArray().map(e=>e*2e4),size:[1]},hA,gA,{moonSize:u,much:c,noiseMap:{value:n}}));let m=new X(e(new M(1,1,8,40)),e(new de({uniforms:{clock:r,much:c,moon:{value:t},noiseMap:{value:n},coast:{value:a},coastRect:{value:o}},vertexShader:dA,fragmentShader:fA,blending:2,transparent:!0,depthWrite:!1,side:2})));return m.frustumCulled=!1,m.renderOrder=901,s.add(f,p,m),{group:s,set({veilR:e,veilG:t,veilB:n,stars:r}){d.value.set(e,t,n,1),c.value=r,f.visible=n<.999,p.visible=m.visible=r>0},update(e,t){p.position.copy(e.position),l.value=Math.max(1,t/900),u.value=t*3.9/e.fov}}}async function SA({keep:e,clock:t,wing:n,jet:r,land:i,size:[a],tier:o,height:s,lampsOn:c,signal:l,stands:u=[]}){let{n:d,at:f,kind:p}=Pa(await Gt(`lamps.bin`,l)),m=new G,h={value:1},g=vA(),_=[],v=[],y=[];for(let e=0;e<d;e++){let[t,n,r]=f.subarray(e*3,e*3+3),i=ja[p[e]&7],a=p[e]&8;yA(g,t,n,r,i,a?6.5:3.4),a&&(_.push(t,n-6.5,r),v.push(...i)),p[e]&16&&y.push(e)}for(let{x:e,z:t,angle:n}of u)for(let r of[-1,1]){let i=e+Math.cos(n)*r*13,a=t+Math.sin(n)*r*13,o=s(i,a);_.push(i,o+.2,a),v.push(1.5,1.4,1.2),r>0&&yA(g,e+Math.cos(n)*21,o+15,t+Math.sin(n)*21,[1,.95,.84],9)}for(let{runway:e}of Object.values(i.island.airports)){let t=Ut(e),n=(e,n,r,i)=>{let[a,,o]=t.world(e,n);yA(g,a,Math.max(s(a,o),0)+1,o,r,i)};for(let e=20;e<t.length;e+=40)for(let r of[-1,1])n(e,r*(t.width/2+1.5),t.length-e<600?[1,.78,.3]:[1,.97,.88],3.6);for(let e=-t.width/2;e<=t.width/2;e+=3)n(-2,e,[.1,1,.35],3.2),n(t.length+2,e,[1,.12,.06],3.2)}let b=vA(),x=Ut(i.island.airports.sxm.runway),S=[];for(let e of[-1,1])for(let t=0;t<4;t++){let[n,,r]=x.world(330,e*(x.width/2+15+(3-t)*9));yA(b,n,s(n,r)+1,r,[1,.1,.05],9),S.push([2.5,2.83,3.17,3.5][t])}let C={value:2600},w=(n,r,i)=>{let a=e(new O),o=e(new M(1,1,1,i.STREAK?6:1));a.setIndex(o.index),a.setAttribute(`position`,o.attributes.position),a.setAttribute(`at`,new ot(new Float32Array(n),3)),a.setAttribute(`tint`,new ot(new Float32Array(r),3));let s=new X(a,e(new de({uniforms:{clock:t,reach:C,lampsOn:c},defines:i,vertexShader:lA,fragmentShader:uA,blending:2,transparent:!0,depthWrite:!1,side:2})));return s.frustumCulled=!1,s.renderOrder=901,s},T=(e,t)=>e.slice(t*3,t*3+3),E=w(y.flatMap(e=>T(g.at,e)),y.flatMap(e=>T(g.tint,e)),{STREAK:1}),D=w(_,v,{}),k=new Float32Array(_.length/3*2),A=(e,t,n)=>Math.max(-.3,Math.min(.3,(s(_[n*3]+e,_[n*3+2]+t)-s(_[n*3]-e,_[n*3+2]-t))/16));for(let e=0;e<k.length/2;e++)k[e*2]=A(8,0,e),k[e*2+1]=A(0,8,e);D.geometry.setAttribute(`lean`,new ot(k,2));let j=bA(e,g,sA,cA,{scale:h,lampsOn:c,lift:{value:1.2}}),N=vA(),P=vA(),F=vA();yA(N,-n.x,n.y+.05,n.z,[1,.08,.05],2.2),yA(N,n.x,n.y+.05,n.z,[.1,1,.3],2.2),yA(N,0,.8,a,[1,1,1],2);for(let e of[-1,1])yA(P,e*(n.x+.1),n.y+.05,n.z+.4,[1,1,1],9);yA(F,0,-a*.115,0,[1,.1,.05],6),yA(F,0,a*.125,-a*.1,[1,.1,.05],6);for(let e=a>10?-.5:-.33;e<(a>10?.52:.25);e+=.05)for(let t of[-1,1])yA(N,t*a*.108,a*.022,e*a,[.6,.44,.24],.26);let I=bA(e,N,sA,cA,{scale:h,lampsOn:c,lift:{value:.6}}),ee=vA(),te={value:0},ne=Object.values(i.island.airports).map(e=>Ut(e.runway)),re=new Z;for(let[e,t,n]of a>10?[[-2.6,-1,-4.4],[2.6,-1,-4.4],[0,-2.5,-14.6]]:[[-6.6,1.42,-2],[6.6,1.42,-2]])yA(ee,e,t,n,[1,.96,.88],7);let ie=bA(e,ee,sA,cA,{scale:h,lampsOn:c,lift:{value:.6}}),ae=w([0,0,0],[.2,.185,.155],{BEAM:1}),L=w([0,0,0],[1,.92,.78],{BEAM:1});Object.assign(L.material,{blending:5,blendSrc:208,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}),ae.material.uniforms.lampsOn=L.material.uniforms.lampsOn=te,ae.rotation.order=`YXZ`,ae.rotation.x=-Math.PI/2,ae.scale.set(20,84,1),ae.add(L);let oe=bA(e,P,sA,cA,{scale:h,lampsOn:c,lift:{value:.6}}),se=bA(e,F,sA,cA,{scale:h,lampsOn:c,lift:{value:.3}}),R=bA(e,b,sA,cA,{scale:h,lampsOn:c,lift:{value:1.2}});m.add(E,D,j,R,ae);let z=[I,ie,oe,se],ce=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return r.add(...z),{group:m,counts:{lamps:d,pools:_.length/3,streaks:y.length},update(e,n,i){let s=m.visible=c.value>.02;for(let e of z)e.material.visible=s;if(!s)return;h.value=n/2/Math.tan(e.fov*Math.PI/360),C.value=o()?2600:800;let l=t.value;oe.material.visible=ce||l%1.3<.06||Math.abs(l%1.3-.19)<.03,se.material.visible=ce||l%1.05<.13,ie.material.visible=i&&r.position.y<914,re.set(0,0,-1).applyQuaternion(r.quaternion).setY(0).normalize();let u=r.position.x+re.x*(a+55),d=r.position.z+re.z*(a+55);if(te.value=0,o()&&ie.material.visible)for(let e of ne){let[t,n,i]=e.local(u,r.position.y,d);t<35||t>e.length||Math.abs(n)>e.width/2||(te.value=c.value*Math.min(1,(t-35)/60)*Math.max(0,1-Math.max(0,i-6)/54),ae.position.set(u,e.elevation+.1,d),ae.rotation.y=Math.atan2(-re.x,-re.z))}ae.visible=te.value>0;let[f,p]=x.local(e.position.x,0,e.position.z);if(R.visible=f<300){let t=Math.atan2(e.position.y-5,Math.hypot(330-f,p))*180/Math.PI,n=R.geometry.attributes.tint;S.forEach((e,r)=>n.setXYZ(r,1,t>e?.95:.1,t>e?.85:.05)),n.needsUpdate=!0}}}}var CA=`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,wA=`float speck(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z) - .5; }`,TA=`float luma(vec3 c){ return dot(c, vec3(.299, .587, .114)); }`,EA=`uniform float wet, wetTime, wetShape, glass; uniform vec2 wetAhead; uniform highp sampler2D depthMap;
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
  }`;function DA(e,t,n){let r=(t,n,r)=>{let i=e(new it(t,n,{colorSpace:R,minFilter:Ye,magFilter:Ye,depthBuffer:!1,...r}));return i.isXRRenderTarget=!0,i},i=r(2,2,{depthBuffer:!0,stencilBuffer:!0});i.depthTexture=e(new d(2,2,$e,void 0,void 0,void 0,void 0,void 0,void 0,m));let a=[r(2,2),r(2,2)],s=new L(-1,1,1,-1,0,1),c=new o,l=new X(new M(2,2));l.frustumCulled=!1,c.add(l),e(l.geometry);let u={map:{value:i.texture},glowMap:{value:a[0].texture},texel:{value:new Te},step_:{value:new Te},glow:{value:0},look:{value:new mt(1,1,1,0)},time:{value:0},lens:{value:new mt},wet:{value:0},wetTime:{value:0},wetAhead:{value:new Te(.5,.5)},wetShape:{value:1},glass:{value:0},depthMap:{value:i.depthTexture}},f=(t,n={})=>e(new de({uniforms:u,vertexShader:CA,fragmentShader:t,defines:n,depthTest:!1,depthWrite:!1})),p=f(`uniform sampler2D map; uniform vec2 texel; uniform vec4 look; varying vec2 vUv; ${TA}
    vec3 lit(vec2 o){ vec3 c = texture2D(map, vUv + o * texel).rgb; float l = max(c.r, max(c.g, c.b)), from = mix(.8, .42, look.w); return c * smoothstep(from, from + .3, l); }
    void main(){ gl_FragColor = vec4((lit(vec2(-2.)) + lit(vec2(2., -2.)) + lit(vec2(-2., 2.)) + lit(vec2(2.))) * .25, 1.); }`),h=f(`uniform sampler2D glowMap; uniform vec2 step_; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(glowMap, vUv).rgb * .2;
      c += (texture2D(glowMap, vUv + step_ * 1.4).rgb + texture2D(glowMap, vUv - step_ * 1.4).rgb) * .19;
      c += (texture2D(glowMap, vUv + step_ * 3.4).rgb + texture2D(glowMap, vUv - step_ * 3.4).rgb) * .125;
      c += (texture2D(glowMap, vUv + step_ * 6.2).rgb + texture2D(glowMap, vUv - step_ * 6.2).rgb) * .085;
      gl_FragColor = vec4(c, 1.);
    }`),g=[r(2,2),r(2,2)],_=new Dt,v=new Dt,y=new Dt,b=new Dt,x=new Dt,S=new Dt,C=new Z(1e9,0,0),w=new Te;Object.assign(u,{past:{value:g[1].texture},back:{value:_},toCraft:{value:v},craftPast:{value:y},boxMid:{value:new Z},boxHalf:{value:new Z},shift:{value:w},size:{value:new Te},fresh:{value:1},aboard:{value:0}});let T=f(`uniform sampler2D map, past; uniform highp sampler2D depthMap; uniform mat4 back, toCraft, craftPast; uniform vec3 boxMid, boxHalf; uniform vec2 shift, texel, size; uniform float fresh, aboard, time; varying vec2 vUv; ${TA} ${wA}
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
    }`),E=f(`uniform sampler2D map, glowMap; uniform vec2 texel; uniform float glow, time; uniform vec4 look, lens; varying vec2 vUv; ${TA} ${wA} ${EA}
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
    }`,{SHARPEN:n?`.35`:`.75`}),D=(e,t)=>{let n=1,r=0;for(;e;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r-.5},O=Array.from({length:16},(e,t)=>[D(t+1,2),D(t+1,3)]),k=-1,A=0,j=0,N=!1,P=0,F=0,I=(e,n)=>{l.material=e,t.setRenderTarget(n),t.render(c,s)};return{world:i,look:u.look.value,rain(e,t,n,r,i){let a=r.projectionMatrix.elements;u.wet.value=e,u.wetTime.value=t%3600,u.wetAhead.value.copy(n),u.wetShape.value=r.aspect,u.glass.value=i?(-a[10]*i+a[14])/i*.5+.5:0},get turn(){return N?j:0},focus(e,t,r){let i=r.projectionMatrix.elements;u.lens.value.set(k>0&&!n&&e>.01?e*.0052:0,t,i[10],i[14])},aim(e,t,n,r){if(!N)return;e.updateMatrixWorld(),t&&t.updateMatrixWorld();let a=e.projectionMatrix.elements;S.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_.copy(S).invert(),t?(v.copy(t.matrixWorld).invert().multiply(_),y.multiplyMatrices(x,b),b.copy(t.matrixWorld),n.getCenter(u.boxMid.value),n.getSize(u.boxHalf.value).multiplyScalar(.5).addScalar(.4),u.boxHalf.value.y-=.55):u.boxHalf.value.setScalar(-1),_.premultiply(x),x.copy(S);let o=C.distanceTo(e.position);C.copy(e.position),o>80&&(u.fresh.value=1),u.aboard.value=r?.3:0,j=(j+1)%55,[P,F]=O[A=(A+1)%O.length],w.set(P/i.width,F/i.height),a[8]-=P*2/i.width,a[9]-=F*2/i.height},settle(e){if(!N)return;let t=e.projectionMatrix.elements;t[8]+=P*2/i.width,t[9]+=F*2/i.height},resize(e,r,o){let{width:s,height:c}=t.domElement;if(e!==i.width||r!==i.height||o!==k||s!==g[0].width||c!==g[0].height){i.setSize(e,r);for(let t of a)t.setSize(Math.max(2,e>>3),Math.max(2,r>>3));u.texel.value.set(1/e,1/r),u.size.value.set(e,r),N=o>0&&!n,u.fresh.value=1;for(let e of g)e.setSize(N?s:2,N?c:2);o!==k&&(k=o,k?E.defines.GLOW=1:delete E.defines.GLOW,N?E.defines.GATHERED=1:delete E.defines.GATHERED,E.needsUpdate=!0)}},print(e,n){let r=t.autoClear;t.autoClear=!1,u.time.value=e/1e3%10,u.look.value.w=n,u.glow.value=.34+.4*n,k&&(I(p,a[0]),u.glowMap.value=a[0].texture,u.step_.value.set(1/a[0].width,0),I(h,a[1]),u.glowMap.value=a[1].texture,u.step_.value.set(0,1/a[0].height),I(h,a[0]),u.glowMap.value=a[0].texture),N?(u.past.value=g[1].texture,I(T,g[0]),g.reverse(),u.fresh.value=0,u.map.value=g[1].texture,u.texel.value.set(1/g[1].width,1/g[1].height),I(E,null),u.map.value=i.texture,u.texel.value.set(1/i.width,1/i.height)):I(E,null),t.autoClear=r},ahead(e,n,r){t.setRenderTarget(i);for(let i of e)t.compile(i,n,r);t.setRenderTarget(null)},async compile(e,n){t.setRenderTarget(i),await t.compileAsync(e,n),t.setRenderTarget(null)}}}var OA=[[1.2,-.91,-4.8,9.1],[4.7,-.74,-3.3,6.2],[6.1,-.66,-2.62,5.15],[11.7,-.18,.11,3.45],[15.8,.2,2.15,2.04],[17.9,.4,3.2,1.35]],kA={Flaps:[[.775,-.04],[.757,-.012],34],Slats:[[-.062,-.052],[0,-.004],-24]};function AA(e){let t=0;for(;t<OA.length-2&&e>OA[t+1][0];)t++;let[n,r]=[OA[t],OA[t+1]],i=ye.clamp((e-n[0])/(r[0]-n[0]),0,1);return n.map((e,t)=>e+(r[t]-e)*i)}function jA(e){let t=Object.keys(kA).map(t=>e.getObjectByName(t)).filter(Boolean).map(e=>{let{position:t,normal:n}=e.geometry.attributes,r=t.count,i=new Float32Array(r*6),a=new Z;e.updateMatrix();let o=t.clone(),s=n.array.slice();for(let n=0;n<r;n++)o.setXYZ(n,...a.fromBufferAttribute(t,n).applyMatrix4(e.matrix));t.array.set(o.array),e.position.set(0,0,0),e.quaternion.identity(),e.scale.set(1,1,1),e.geometry.computeBoundingSphere();for(let e=0;e<r;e++)i.set([o.getX(e),o.getY(e),o.getZ(e),s[e*3],s[e*3+1],s[e*3+2]],e*6);return{position:t,normal:n,rest:i,wing:Array.from({length:r},(e,t)=>AA(Math.abs(o.getX(t)))),part:kA[e.name]}}),n=1;return e=>{if(!(Math.abs(e-n)<.004&&e%1||e===n)){n=e;for(let{position:n,normal:r,rest:i,wing:a,part:[[o,s],[c,l],u]}of t){let t=ye.degToRad(u)*(1-e),d=Math.cos(t),f=Math.sin(t),p=ye.lerp(c,o,e),m=ye.lerp(l,s,e);for(let e=0;e<a.length;e++){let[,t,c,l]=a[e],u=e*6,h=i[u+1]-t-s*l,g=i[u+2]-c-o*l;n.setXYZ(e,i[u],t+m*l+g*f+h*d,c+p*l+g*d-h*f),r.setXYZ(e,i[u+3],i[u+5]*f+i[u+4]*d,i[u+5]*d-i[u+4]*f)}n.needsUpdate=r.needsUpdate=!0}}}}function MA(e,t,n,r){let i=[`PropL`,`PropR`].map(t=>e.getObjectByName(t)).filter(Boolean);if(!i.length)return i;let a=t(new ee(.2,1.34,48,1)),o=t(new de({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{fill:{value:n},sun:{value:r}},vertexShader:`uniform vec3 sun; varying vec2 vP, vSun; void main(){ vP = position.xy; vSun = (vec4(sun, 0.) * modelMatrix).xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 fill; varying vec2 vP, vSun;
      void main(){
        float r = length(vP), lobe = .5 + .5 * cos(3. * atan(vP.y, vP.x)), tip = smoothstep(1.19, 1.25, r) * .75;
        float glint = pow(abs(dot(vP / r, normalize(vSun + 1e-4))), 9.) * smoothstep(.7, .95, r) * (1. - smoothstep(.98, 1.12, r));
        float a = (.08 + .1 * lobe * lobe + .36 * glint) * smoothstep(.2, .34, r) * (1. - smoothstep(1.25, 1.33, r)) * (1. + .5 * tip);
        gl_FragColor = vec4(mix(mix(vec3(.3, .31, .33), vec3(1.5, 1.45, 1.35), glint), vec3(.7, .12, .06), tip) * fill, a);
        #include <colorspace_fragment>
      }`}));for(let e of i)e.add(new X(a,o));return i}Cn.lights_fragment_begin=Cn.lights_fragment_begin.replace(`directionalLightShadow.shadowIntensity,`,`directionalLightShadow.shadowIntensity * smoothstep( .01, .12, .5 - max( abs( vDirectionalShadowCoord[ i ].x - .5 ), abs( vDirectionalShadowCoord[ i ].y - .5 ) ) ),`);var NA=new Z(0,1,0),PA=[{size:0,extent:0},{size:1024,extent:300},{size:2048,extent:400}];function FA(e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=1,t.castShadow=!0;let r=t.shadow,i=r.camera;r.bias=-6e-5,r.normalBias=.5,r.radius=1.6,r.autoUpdate=!1,n.add(t.target);let a=[],o=-1,s=1,c=1,l=1,u=!1,d=new Z,f=new Z,p=new Z;return{receive(...e){a.push(...e)},tier(e){let t=PA[e];t.size!==o&&(o=t.size,r.mapSize.set(o||1,o||1),r.map?.dispose(),r.map=null),s=t.extent,c=0},follow(e,n,m,h=0){let g=s+(Math.min(s,62)-s)*h;g!==c&&(c=g,l=c*1.5+420,Object.assign(i,{left:-c,right:c,top:c,bottom:-c,near:8,far:l+c*1.4+160}),i.updateProjectionMatrix(),r.normalBias=.5-.42*h);let _=o?2*c/o:1;d.crossVectors(NA,n).normalize(),f.crossVectors(n,d);let v=e.dot(d),y=e.dot(f);if(p.copy(e).addScaledVector(d,Math.round(v/_)*_-v).addScaledVector(f,Math.round(y/_)*_-y),t.target.position.copy(p),t.position.copy(p).addScaledVector(n,l),u=!!o&&m,r.needsUpdate=u,u!==a[0]?.receiveShadow)for(let e of a)e.receiveShadow=u},get active(){return u},extent:()=>c}}function IA(e,t,n){let r=Math.sqrt((e?28e5:36e5)/n),i=e?[[.72,0],[1,0],[1.25,0],[1.5,1],[2,1]]:[...n>6e5?[[.58,0],[.5,1],[.58,1],[.65,1]]:[[.72,0]],[.72,1],[.85,1],[1,1],[1.25,2],[1.5,2]],a=[];for(let[e,n]of i){let i=Math.min(e,t,Math.max(r,.58)),o=a.at(-1);o&&o.ratio===i&&o.tier===n||a.push({ratio:i,tier:n})}return a}function LA(e,t){let n=t,r=16.7,i=0,a=-1e9,o=e-1,s=0,c=3e4,l=0,u=0,d=0;return{get level(){return n},get avg(){return r},fresh(t,f,p=e-1){n=Math.min(f,e-1),o=p,r=16.7,i=t+2500,a=-1e9,s=p<e-1?t+6e4:0,l=u=d=0,c=3e4},settle(e){i=Math.max(i,e+3e3),r=16.7},frame(f,p,m=!0,h=1){if(r+=(Math.min(p,40)-r)*.05,f<i)return!1;let g=Math.max(22,d*1.3);if(r>g&&n>0&&h>.1)return o=n-1,s=f+c,f-a<8e3&&(c*=2),u||=r,n--,l=0,i=f+1500,!0;if(u&&n===0){let e=r>u*.9&&r<40;if(d=e?r:0,u=0,e&&t>0)return n=t,o=Math.max(o,t),i=f+1500,!0}return r<=g&&n>0&&(u=0),f>s&&(o=e-1),l=r<18.5?l+p:0,l>2500&&n<o&&m?(n++,a=f,l=0,i=f+1e3,!0):!1}}}function RA(){let e=[],t=1e3/60,n=0,r=0;return{get beat(){return t},hear(i){if(!(i>3&&i<60)||(e[n++%48]=i,n%16))return;let a=[...e].sort((e,t)=>e-t)[e.length>>2],o=e.filter(e=>Math.abs(e-a)<a*.45),s=t;t=o.reduce((e,t)=>e+t,0)/o.length,Math.abs(t-s)>1&&(r=0)},even(e){if(e>250)return r=0,e;let n=Math.max(1,Math.round(e/t))*t;r+=e-n;let i=Math.max(-.1,Math.min(.1,r/n*.05))*n;return r-=i,n+i}}}var zA=new M(2,2),BA=new Re(1,1,1),VA=[1,.78,.46],HA=[1,.62,.3],UA=[[1,.8,.8,0,...VA,0,0],[1,.26,.26,0,1,.86,.6,0,0],[1,1.7,.022,2,1,.7,.38,0,0],[.55,.1,.1,1,1,.6,.28,0,0],[.2,.17,.17,1,.9,.75,.35,0,0],[-.3,.075,.075,1,1,.8,.45,0,0],[-.62,.24,.24,1,.85,.6,.3,0,0],[-1.05,.13,.13,1,.95,.7,.38,0,0],...[-.5,-.2,.1,.34,.6].map((e,t)=>[1,1.5,.07+t*.012,3,...HA,e+.3,t*1.9])],WA=UA.length-5;function GA(e,t,{clouds:n,cloudMat:r}){let i=new L(-1,1,1,-1,0,1),a=new o,s=e(new de({transparent:!0,depthWrite:!1,uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{MASK:1}})),c=new he(n.geometry,s,n.count);c.instanceMatrix=n.instanceMatrix,c.frustumCulled=!1,a.add(c);let l=e(new it(2,2,{depthBuffer:!1,minFilter:Ye,magFilter:Ye})),u=e(new it(2,2,{depthBuffer:!1,minFilter:Ye,magFilter:Ye})),d={maskMap:{value:l.texture},shaftMap:{value:u.texture},sun:{value:new Te},aspect:{value:1},horizon:{value:new Z},power:{value:0},rays:{value:0},vis:{value:1},time:{value:0},haveMask:{value:0},hue:{value:new Re}},f=new o;f.add(new X(zA,e(new de({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D maskMap; uniform vec2 sun; uniform float aspect; uniform vec3 horizon; varying vec2 vUv;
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
      }`})))),f.children[0].frustumCulled=!1;let p=new o,m={transparent:!0,blending:2,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},h=new X(zA,e(new de({...m,uniforms:d,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D shaftMap; uniform float rays, vis; uniform vec3 hue; varying vec2 vUv;
      void main(){
        float s = texture2D(shaftMap, vUv).r * rays * vis * .55; s /= 1. + 2. * s;  // never enough to burn the picture white
        float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor = vec4(vec3(1., .82, .6) * hue * s + n * .0035 * step(.0004, s), 0.);
      }`})));h.frustumCulled=!1;let g=e(zA.clone()),_=new ot(new Float32Array(UA.flatMap(e=>e.slice(0,4))),4);g.setAttribute(`slot`,_),g.setAttribute(`tint`,new ot(new Float32Array(UA.flatMap(e=>e.slice(4,7))),3)),g.setAttribute(`spin`,new ot(new Float32Array(UA.flatMap(e=>e.slice(7,9))),2));let v=new he(g,e(new de({...m,uniforms:d,vertexShader:`attribute vec4 slot; attribute vec3 tint; attribute vec2 spin; uniform vec2 sun; uniform float aspect, time;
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
      }`})),UA.length);v.frustumCulled=!1,p.add(h,v);let y=new Z,b=new Z,x=(e,t,n)=>b.set(t,n,.5).unproject(e).y-e.position.y,S=1,C=-9;return{mask:l,resize(e,t,n){let r=n>1?3:5;l.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r))),u.setSize(l.width,l.height),d.aspect.value=e/t},draw(e,r,o,{tier:s,cloudsOn:m,time:g,frame:_,colour:w,strength:T=1,shafts:E=!0}){let D=e.position;if(y.copy(r).multiplyScalar(8e3).add(D).applyMatrix4(e.matrixWorldInverse),y.z>=0)return;y.applyMatrix4(e.projectionMatrix);let O=ye.clamp(1.7-Math.max(Math.abs(y.x),Math.abs(y.y)),0,.7)/.7;if(O<=0||T<=0)return;if(_-C>=4){C=_;let e=Math.hypot(r.x,r.z)||1,t=r.x/e,n=r.z/e,i=-1;for(let e=25;e<9e3;e+=Math.max(25,e*.06))i=Math.max(i,(o(D.x+t*e,D.z+n*e)-D.y)/e);S+=(ye.smoothstep(r.y/e-i,-.004,.014)-S)*.5}d.sun.value.set(y.x*.5+.5,y.y*.5+.5),d.vis.value=S*O,d.time.value=g/1e3,d.power.value=T,d.rays.value=T*(s?1:.8),d.hue.value.copy(w).lerp(BA,.35);let k=x(e,0,0),A=b.distanceTo(D)||1;d.horizon.value.set((x(e,1,0)-k)/A,(x(e,0,1)-k)/A,k/A);let j=t.autoClear,M=t.getRenderTarget();if(t.autoClear=!1,s&&m){let n=t.getClearAlpha();t.setClearAlpha(0),t.setRenderTarget(l),t.clear(),t.setClearAlpha(n),t.render(a,e),E&&(t.setRenderTarget(u),t.render(f,i))}return t.setRenderTarget(M),d.haveMask.value=s&&m?1:0,h.visible=!!(s&&m&&E),v.count=s||!E?WA:UA.length,c.count=n.count,t.render(p,i),t.autoClear=j,{vis:d.vis.value,blocked:S,edge:O,sun:[y.x,y.y]}}}}var KA=26,qA=20;function JA(e,t,n,r,i){let a=new G,o=e(new Je),s=[],c=[];for(let e of[-1,1])for(let t=0;t<=qA;t++)for(let n of[-1,1])s.push(e,t/qA,n);for(let e=0;e<2;e++)for(let t=0;t<qA;t++){let n=(e*21+t)*2;c.push(n,n+1,n+2,n+1,n+3,n+2)}o.setAttribute(`position`,new we(new Float32Array(s),3)),o.setIndex(c);let l=new X(o,e(new de({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{tip:{value:t},reach:{value:n},show:{value:0},clock:i,grain:{value:r}},vertexShader:`uniform vec3 tip; uniform float reach, clock; varying vec2 way;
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
      }`})));l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=4;let u=new M(1,1),d=e(new O),f=new Float32Array(104);d.index=u.index,d.setAttribute(`position`,u.attributes.position);for(let e=0;e<KA;e++)f.set([e%2?1:-1,Math.random(),Math.random(),Math.random()],e*4);d.setAttribute(`seed`,new ot(f,4));let p=new X(d,e(new de({transparent:!0,depthWrite:!1,uniforms:{age:{value:9},wheel:{value:t.x*.19},size:{value:t.x/17},grain:{value:r}},vertexShader:`attribute vec4 seed; uniform float age, wheel, size; varying vec2 uvPuff; varying float life, own;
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
      }`})));p.frustumCulled=!1,p.visible=!1,p.renderOrder=5;let m=e(new O),h=new Float32Array(120).map(Math.random);m.index=u.index,m.setAttribute(`position`,u.attributes.position),m.setAttribute(`seed`,new ot(h,4));let g=new X(m,e(new de({transparent:!0,depthWrite:!1,uniforms:{show:{value:0},move:{value:new Z},clock:i,grain:{value:r}},vertexShader:`attribute vec4 seed; uniform vec3 move; uniform float clock; varying vec2 uvBit; varying float near, own;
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
      }`})));g.frustumCulled=!1,g.visible=!1,g.renderOrder=6;let _=new Z;a.add(l,p,g);let v=9;return{group:a,touch(e,t){v=0,p.position.set(e.position.x,t,e.position.z),p.quaternion.copy(e.quaternion)},since:()=>v,stream(e,t,n){let{move:r}=g.material.uniforms;r.value.subVectors(e.position,_).multiplyScalar(n?.03/n:0).clampLength(0,40),_.copy(e.position),g.visible=t>.01,g.material.uniforms.show.value=t},update(e,t,n){l.visible=t>.01,l.visible&&(l.material.uniforms.show.value=t,l.matrix.compose(e.position,e.quaternion,e.scale)),v=Math.min(9,v+n),p.visible=v<3.2,p.material.uniforms.age.value=v}}}var YA=e({LOOKS:()=>XA,start:()=>uj}),XA={a:{sand:`#9cdecb`,shallow:`#19bdbb`,teal:`#067d95`,deep:`#07385f`}},ZA={sxm:-3.02,sfg:3.05},QA=e=>.6056-.5-e/(2*Math.PI),$A=`uniform sampler2D skyMap; uniform float yaw, night, sunUp; uniform vec3 sunDir, moonDir, galaxy, zenith, horizon, glow, cloudLight, cloudMid, cloudShade, unveil;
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
  }`,ej={Porcelain:[`#e6e9ee`,.26,.08],Apricot:[`#e0512b`,.3,.1],Cinder:[`#9c2118`,.34,.1],Espresso:[`#2f3338`,.45,.2],Tint:[`#0c1218`,.05,.7],Machined:[`#bcc1c8`,.3,.9],Turbine:[`#3b3e44`,.34,.85],Tyre:[`#121212`,.92,0],Lagoon:[`#0f7f8c`,.3,.12],LampRed:[`#ff2a1a`,.3,0,1.6],LampGreen:[`#19ff6a`,.3,0,1.6],LampWhite:[`#fff1d0`,.3,0,1.2]},tj=[`Pin`,`Seam`,`Hatch`],nj=[`Tint`,`Rim`],rj=new Re(`#2a3640`),ij=`gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .005;`,aj=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`,oj=[[0,0,3,0,34,.36,.38],[.12,-1,7,0,38,.14,.14],[.24,-4,4,0,42,.08,.06],[.35,-3,-2,0,46,.05,.08],[.49,0,0,1,55,.03,.12],[.6,2,0,1,44,.12,.14],[.71,3,0,1,42,.12,.14],[.8,4,0,1,43,.12,.15],[.89,0,0,1,40,.06,.12],[.94,0,0,1,26,.12,.1],[1,0,0,1,46,0,.25]],sj=Zt?17:13,cj=.62,lj=[.95,.84,.77,.7,.6,.45,.35,.25,.18];async function uj(e,t,n,r,i,{free:a=!1,tell:s=()=>{}}={}){let c=new URLSearchParams(location.search),l=/^(localhost|127\.|192\.168\.)/.test(location.hostname),u=l&&c.has(`still`),d=l&&location.hash===`#debug`,f={...XA.a},p=(navigator.hardwareConcurrency||4)>=8&&(navigator.deviceMemory||8)>=8&&!Zt?2:1,m=d&&c.has(`tier`);m&&(p=+c.get(`tier`));let h=[],g=e=>(h.push(e),e),b=e.dataset.airport===`sfg`?`sfg`:`sxm`,x=ZA[b],S=b===`sfg`,C=new Aa({canvas:t,context:n});t.parentElement?.clientWidth&&C.setSize(t.parentElement.clientWidth,t.parentElement.clientHeight,!1),C.outputColorSpace=R,C.debug.checkShaderErrors=d,C.toneMapping=7;let w=async e=>{for(let t of e){if(r.aborted)return;C.initTexture(t),await new Promise(e=>setTimeout(e))}},E=new Za,D=0,O=null,k=null,A=null,N=e=>{let{runway:t}=e.airports[b],{a:n}=t,i=Bt(e.airports[b],Ut(t),()=>0),a=matchMedia(`(pointer: coarse)`).matches||!p,o=cD(g,C,e.texture,r,a?4:8),s=cD(g,C,e.texture,r,4,`close`);return{sharp:o,close:s,sharpen:()=>Promise.all([o.fill({x:(n[0]+i.x)/2,z:(n[1]+i.z)/2},1250),s.fill({x:i.x*.7+n[0]*.3,z:i.z*.7+n[1]*.3})])}},[P,I,ee,te,re,ie,ae,L,oe,se,z,ce]=await(e=>Promise.all(e.map(t=>t.then(t=>(s(.1+.32*++D/e.length),t)))))([Gt(S?`turbo.glb`:`plane.glb`,r).then(e=>E.parseAsync(e,``)),Xt(b,r,{map:e=>{A=e,k=N(e)},chart:e=>{O=$k(g,{island:A,satellite:e},b)},picture:e=>{w([e])}}),eO(b,r),QO(b,r),en(S?`shadow-turbo.webp`:`shadow.webp`,S?new URL(new URL(`shadow-turbo-C5A8vyy9.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`shadow-B8mQjT70.webp`,import.meta.url).href,``+import.meta.url).href,r,!0),...[`sky`,`env`,`water`,`sand`,`cumulus`].map(e=>en(e+`.webp`,new URL(Object.assign({"./tex/bark-n.webp":Fa,"./tex/bark.webp":Ia,"./tex/canopy.webp":La,"./tex/cumulus.webp":Ra,"./tex/detail.webp":za,"./tex/env.webp":Ba,"./tex/facade-m.webp":Va,"./tex/facade-n.webp":Ha,"./tex/facade.webp":Ua,"./tex/sand.webp":Wa,"./tex/sky.webp":Ga,"./tex/veg.webp":Ka,"./tex/water.webp":qa,"./tex/waves.webp":Ja})[`./tex/${e}.webp`],import.meta.url).href,r,e!==`env`).then(t=>(e===`sky`&&(t.colorSpace=R,t.wrapS=We,t.minFilter=ht),(e===`water`||e===`sand`)&&(t.wrapS=t.wrapT=We,t.anisotropy=4),(e===`sky`||e===`water`||e===`sand`)&&w([t]),t))),en(`waves.webp`,new URL(new URL(`waves-BmuSg3mA.webp`,import.meta.url).href,``+import.meta.url).href,r).then(e=>{let t=Rt(e.image);return e.dispose(),w([t]),t}),...S?[]:[Gt(`turbo.glb`,r).then(e=>E.parseAsync(e,``))]]);if(r.aborted){C.dispose();return}for(let e of[ie,ae,L,oe,se,z])g(e);let B=new o,V=Kt(d&&c.get(`time`)),H=nn(),U=new Z,W=new Z;H.set(sn(V.now(),U).height);let ue=document.createElement(`canvas`);ue.width=512,ue.height=256;let fe=Math.round(ye.euclideanModulo(QA(0),1)*512);for(let e of[-fe,512-fe])ue.getContext(`2d`).drawImage(ae.image,e,0);let pe=g(new De(ue));pe.mapping=303,pe.colorSpace=R,B.environment=pe;let me=new Z(Math.cos(.24)*Math.cos(x),Math.sin(.24),Math.cos(.24)*Math.sin(x)),ge=new Z(Math.cos(.54)*Math.cos(x),Math.sin(.54),Math.cos(.54)*Math.sin(x)),K=new y(40,1,1,6e4),q=1,_e=1,ve={sunPx:{value:new Z(0,0,1)},sunHaze:{value:new Re}},J={sunDir:{value:U},skyMap:{value:ie},yaw:{value:0},night:{value:0},sunUp:{value:1},moonDir:{value:me},galaxy:{value:rA},zenith:{value:H.zenith},horizon:{value:H.horizon},glow:{value:H.glow},cloudLight:{value:H.light},cloudMid:{value:H.mid},cloudShade:{value:H.shade},unveil:{value:H.unveil}},be=new X(g(new st(3e4,32,16)),g(new de({side:1,depthWrite:!1,fog:!1,uniforms:J,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = (projectionMatrix * modelViewMatrix * vec4(position,1.)).xyww; }`,fragmentShader:`${$A} varying vec3 vDir;
      void main(){
        gl_FragColor = vec4(skyAt(normalize(vDir)), 1.);
        #include <colorspace_fragment>
        ${ij}
      }`})));be.name=`sky`,be.renderOrder=3,B.add(be),B.fog=new j(`#a4c7de`,400,4e3);let xe=(()=>{let e=Float32Array.from({length:256},(e,t)=>Math.abs(Math.sin(t*12.9898+4.1)*43758.5453%1)),t=new Uint8Array(65536),n=(t,n)=>e[n%16*16+t%16];for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=r*16/256,a=e*16/256,o=i|0,s=a|0,c=i-o,l=a-s;c*=c*(3-2*c),l*=l*(3-2*l);let u=n(o,s)+(n(o+1,s)-n(o,s))*c,d=n(o,s+1)+(n(o+1,s+1)-n(o,s+1))*c;t[e*256+r]=255*(u+(d-u)*l)}let r=g(new yt(t,256,256,Ke));return r.wrapS=r.wrapT=We,r.minFilter=ht,r.magFilter=Ye,r.generateMipmaps=!0,r.needsUpdate=!0,r})(),Se=e=>[e.x0,e.z0,e.x1-e.x0,e.z1-e.z0],Y=[],Ce=()=>Y[p]??=g(qt(p)),we={value:[new mt,new mt]},Ee=new X(Ce(),g(new de({uniforms:{...J,sandy:{value:new Re},shallow:{value:new Re},deep:{value:new Re},teal:{value:new Re},air:{value:new Re},time:{value:0},glintCol:{value:new Re},foamLight:{value:1},wetLight:{value:new Re},noiseMap:{value:xe},waterMap:{value:L},waveMap:{value:z},farMap:{value:I.far.texture},nearMap:{value:I.near.texture},bedMap:{value:I.seabed},rings:we,farRect:{value:Se(I.far.rect)},nearRect:{value:Se(I.near.rect)},fogN:{value:600},fogF:{value:9e3},...ve},vertexShader:`${un}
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
      }`,fragmentShader:`${$A} ${un} uniform vec3 sandy, shallow, deep, teal, air, glintCol, wetLight; uniform float time, foamLight; varying vec3 vPos;
      ${aj}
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
        ${ij}
      }`})));Ee.rotation.x=-Math.PI/2,Ee.name=`sea`,Ee.renderOrder=2,Ee.frustumCulled=!1,B.add(Ee),g(I.far.texture),g(I.near.texture),g(I.seabed);let Oe=I.airport,ke=Ut(Oe.runway),Ae=Ht(I.field,Object.values(I.island.airports).map(e=>Ut(e.runway)),Pt(I.far,I.near)),je=It(I.field,Ae,Oe.ground),Me=7,Ne=()=>(Me=Me*16807%0x7fffffff)/0x7fffffff,Pe=[],Fe=new Je;{let e=Object.assign(document.createElement(`canvas`),{width:104,height:416}).getContext(`2d`,{willReadFrequently:!0});e.drawImage(se.image,0,0,104,416);let t=e.getImageData(0,0,104,416).data;for(let e=0;e<8;e++){let n=1,r=0,i=1,a=0,o=2,s=0,c=1,l=-1;for(let u=0;u<52;u++)for(let d=0;d<104;d++)if(t[((e*52+u)*104+d)*4+2]>18){let e=(d+.5)/104,t=(u+.5)/52;n=Math.min(n,e),r=Math.max(r,e),i=Math.min(i,t),a=Math.max(a,t),o=Math.min(o,e+t),s=Math.max(s,e+t),c=Math.min(c,e-t),l=Math.max(l,e-t)}let u=.04,d=.06,f=.1;n=Math.max(0,n-u),r=Math.min(1,r+u),i=Math.max(0,i-d),a=Math.min(1,a+d),o-=f,s+=f,c-=f,l+=f;for(let[e,t]of[[r,r-l],[r,s-r],[s-a,a],[a+c,a],[n,n-c],[n,o-n],[o-i,i],[l+i,i]])Pe.push(new Te(ye.clamp(e,0,1),ye.clamp(t,0,1)))}Fe.setAttribute(`position`,new v([0,1,2,3,4,5,6,7].flatMap(e=>[e,0,0]),3)),Fe.setIndex([1,2,3,4,5,6].flatMap(e=>[0,e,e+1]))}let Ie=g(new de({transparent:!0,depthWrite:!1,uniforms:{drift:{value:0},seconds:{value:0},sunDir:{value:U},noiseMap:{value:xe},map:{value:se},light:{value:H.light},mid:{value:H.mid},shade:{value:H.shade},haze:{value:H.fog},fade:{value:1},hulls:{value:Pe},sunPx:ve.sunPx,sunHaze:{value:H.sunHaze}},vertexShader:`attribute float row, close; uniform float drift, fade; uniform vec3 sunDir; uniform vec2 hulls[64]; varying vec2 vUv; varying float vDist, vRim, vLight, vSeed, vFade;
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
      ${aj}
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
        ${ij}
      }`})),Le=b===`sxm`?520:400,ze=g(new he(g(Fe),Ie,138));ze.name=`clouds`,ze.frustumCulled=!1,ze.renderOrder=905;let Be=new F;for(let e=0;e<138;e++){let t=e%4==0,n=t?330+Ne()*500:560+Ne()*1310;if(t){let e=(Ne()<.5?-1:1)*(730+Ne()*2300);Be.position.fromArray(ke.world(-1450-Ne()*4800,e,Le-90+Ne()*650))}else Be.position.set(-5500+Ne()*22300,930+Ne()*1850,-11400+Ne()*16900);Be.scale.set(n,n*(.38+Ne()*.29),1),Be.updateMatrix(),ze.setMatrixAt(e,Be.matrix)}let Ve=new Z,He=new Z(b===`sxm`?250:200,120,330);function Ue(e){Ve.copy(e);let{d:t,r:n}=ke;for(let r=0;r<16;r++){let i=r*2.4,a=Math.sqrt((r+.5)/16),o=Math.cos(i)*a*.8*He.x,s=Math.sin(i)*a*.9*He.z,c=330-120*a+r%3*60;Be.position.set(e.x+t[0]*o+n[0]*s,e.y+(.5-a)*80+26*Math.sin(r*1.7),e.z+t[1]*o+n[1]*s),Be.rotation.set(0,0,0),Be.scale.set(c,c*.62,1),Be.updateMatrix(),ze.setMatrixAt(r,Be.matrix)}ze.instanceMatrix.needsUpdate=!0}ze.geometry.setAttribute(`close`,new ot(Float32Array.from({length:138},(e,t)=>+(t<16)),1));function Ge(e){let t=e.x-Ve.x,n=e.z-Ve.z,{d:r,r:i}=ke;return 1-Tr(.55,1.02,Math.hypot((t*r[0]+n*r[1])/He.x,(t*i[0]+n*i[1])/He.z,(e.y-Ve.y)/He.y))}ze.geometry.setAttribute(`row`,new ot(Float32Array.from({length:138},(e,t)=>t<16?t%3:[0,7,2,1,6,5,3,4][t*5%8]+(t*7%3?0:.5)),1));let qe=Array.from({length:122},(e,t)=>{let n=ze.instanceMatrix.array,r=(t+16)*16,i=n[r+12],a=n[r+14],o=i*.031+a*.067;return{x:i,y:n[r+13],z:a,w:n[r],h:n[r+5],pace:.8+.4*(o-Math.floor(o))}});function Xe(e,t){let n=0;for(let r of qe){let i=Math.abs(e.y-r.y)/(r.h*.36),a=Math.abs(e.z-r.z)/(r.w*.36);if(i>1||a>1)continue;let o=ye.euclideanModulo(r.x-t*r.pace-e.x+11500,23e3)-11500;n=Math.max(n,1-Tr(.45,1,Math.hypot(o/(r.w*.36),i,a)))}return n}B.add(ze);let Ze=Ck(g,xe,ij);C.info.autoReset=!1;let Qe=GA(g,C,{clouds:ze,cloudMat:Ie}),$e=DA(g,C,Zt);B.add(Ze);let et=new ne(`#ffcf98`,2.4),nt=b===`sfg`?-1:1,rt=new Z,it=new le(`#d6edff`,`#ffe0bd`,1.16);B.add(et,it);let at=FA(C,et,B),ct=2*Math.floor(ke.length/40),lt=new he(g(new St(.07,.1,.34,8)),g(new wt({color:`#ffb347`,fog:!1})),ct);lt.frustumCulled=!1,lt.visible=!1,B.add(lt),r.addEventListener(`abort`,()=>{for(let e of h)e.dispose();lt.dispose(),ze.dispose(),C.dispose()},{once:!0});let ut=e=>{Object.assign(e.uniforms,ve),e.vertexShader=`attribute vec3 surf; varying vec3 vSurf;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vSurf = surf;`),e.fragmentShader=aj+`
varying vec3 vSurf;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vSurf.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vSurf.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * vSurf.z;`).replace(`#include <fog_fragment>`,Cn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`)).replace(`#include <dithering_fragment>`,ij)},dt=g(new _({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.85}));dt.onBeforeCompile=ut;let ft={value:0},pt={value:0},gt={value:!1},_t={get value(){return gt.value&&p>0}},vt=new Z,bt=new Dt;function xt(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=[],r=[],i=[];e.traverse(e=>{e.isMesh&&r.push(e)}),r.sort((e,t)=>tj.indexOf(e.material.name)-tj.indexOf(t.material.name));let a=0,o=0;for(let e of r){bt.multiplyMatrices(t,e.matrixWorld);let{position:r,normal:s}=e.geometry.attributes,c=r.count,l=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c*3),p=ej[e.material.name],m=p?new Re(p[0]):e.material.color,h=p?[p[1],p[2],p[3]||0]:[e.material.roughness,e.material.metalness,0];for(let e=0;e<c;e++)vt.fromBufferAttribute(r,e).applyMatrix4(bt).toArray(l,e*3),vt.fromBufferAttribute(s,e).transformDirection(bt).toArray(u,e*3),m.toArray(d,e*3),f.set(h,e*3);let g=new Je().setIndex(e.geometry.index);g.setAttribute(`position`,new v(l,3)),g.setAttribute(`normal`,new v(u,3)),g.setAttribute(`color`,new v(d,3)),g.setAttribute(`surf`,new v(f,3)),n.push(g),nj.includes(e.material.name)&&i.push([a,a+c,m]),a+=c,tj.includes(e.material.name)||(o+=g.index.count),e.geometry.dispose(),e.material.dispose()}let s=new X(g(jt(n)),dt);s.userData={glass:i,bare:o};for(let e of n)e.dispose();return s.name=e.name,s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.scale.copy(e.scale),s}let Ct=new G().add(...P.scene.children.slice().map(e=>xt(e)));Ct.rotation.order=`YXZ`;let Tt=ce?new G().add(...ce.scene.children.slice().map(e=>xt(e))):Ct,Et=Ct.getObjectByName(`Gear`)||new G,Ot=Ct.getObjectByName(`Airframe`),kt=S?.022:.036,At=jA(Ct),Mt=MA(Ct,g,H.fill,W);Ct.updateMatrixWorld(!0);let Nt=new tt().setFromObject(Ct),Ft=-Nt.min.y,Lt={...ve,clock:ft,treesEnd:{value:1e5},keyDir:{value:W},sunDir:{value:W},keyCol:{value:et.color},lampsOn:pt,flick:{value:0},shade:{value:1},dusk:{value:1},harbour:_t},Vt=Bt(Oe,ke,je),Wt=an(b,ke,Vt,Ft),Jt=.7;for(let e=Array(9);Jt<.9&&Wt(Jt,e)[1]-Ft-ke.elevation>.08;)Jt+=.002;let $t=[],cn=Array(9);Wt(.2,cn),Ue(new Z().fromArray(cn));let fn=O.userData.seat,pn=S?new Z(fn*.82,.74,-4.1):new Z(fn,1.22,-16.7);O.position.copy(pn),S&&O.scale.setScalar(.82);for(let e=0;e<=100;e++)$t.push(...Wt(e/100,cn).slice(3,6));let{sharp:vn,close:xn,sharpen:Sn}=k;Object.assign(Lt,vn.uniforms,xn.uniforms);let Q=0,wn=()=>new Promise(e=>setTimeout(()=>{!u&&!r.aborted&&Q<B.children.length&&($e.ahead(B.children.slice(Q),K,B),Q=B.children.length),e()}));await wn();let Tn=rn(g,I,Lt,xe,$t),En=await rO(g,b,ee,HD(I.field,Ae),Lt,pt,ZD(Wt),I.near.inland,Vt);s(.55);let Dn=lD(g,{jet:Ct,prop:Tt},En.userData.fleet,[`Apricot`,`Cinder`,`Lagoon`].map(e=>new Re(ej[e][0])));En.add(Dn);for(let e of Mt){let{index:t,attributes:{position:n}}=e.geometry,r=[];for(let e=0;e<t.count;e+=3){let i=[0,1,2].map(n=>t.getX(e+n));i.every(e=>Math.hypot(n.getX(e),n.getY(e))<.25)&&r.push(...i)}e.geometry=g(e.geometry.clone()).setIndex(r)}await wn();let On=Yt(g,b,I,ke,je),kn=await $O(g,b,I,je,Lt,ft,r,te);if(s(.62),await wn(),r.aborted){for(let e of h)e.dispose();return}Ct.add(O);let An=new Z,jn=new Z;Ct.updateMatrixWorld(!0);for(let e of Ct.children)if(e.isMesh)for(let t=0,n=e.geometry.attributes.position;t<n.count;t++)jn.fromBufferAttribute(n,t).applyMatrix4(e.matrix).x>An.x&&An.copy(jn);let Mn=JA(g,An,S?22:40,xe,ft);B.add(Mn.group);let Nn=await Tn;if(r.aborted){for(let e of h)e.dispose();return}B.add(Nn,En,...On,...kn.meshes,Ct);let Pn=En.getObjectByName(`buildings`);Pn.castShadow=!0,at.receive(Nn,...En.children.filter(e=>e.isMesh&&e.name!==`contact`),...Dn.children,...Ct.children.filter(e=>e!==O));let Fn=Et.position.y,In=Et.scale.y,Ln=-.956;await wn();let Rn=dk(g,I,Lt,je,b,{light:H,water:L,noise:xe});B.add(Rn),!u&&!a&&Rn.userData.prepare(!1);let zn=En.userData.roofs,Bn=(e,t)=>Math.max(Rn.userData.roofAt(e,t)+3,je(e,t)+3,je(e+12,t)+2,je(e-12,t)+2,je(e,t+12)+2,je(e,t-12)+2,(zn.get(Math.floor(e/16)+`,`+Math.floor(t/16))||0)+3);await wn();let Vn=zt(g,I,Lt,ke,b),Hn=Sk(g,I,Lt,xe);B.add(Vn,Hn);let Un=on(g,I.berths,Lt,ft,I.far.sway,xe),Wn=tn(g,Lt,xe);B.add(Un,Wn);let Gn=g(Qt()),Kn=I.island.places.find(e=>e.name===(b===`sxm`?`Maho Beach`:`Grand Case`)),qn=[];for(let e=90;e<900&&qn.length<7;e+=55)for(let t=e;t<e+6.28&&qn.length<7;t+=1.3){let n=Kn.x+Math.cos(t)*e,r=Kn.z+Math.sin(t)*e,i=I.near.offshore(n,r);i>45&&i<300&&qn.every(e=>Math.hypot(e[0]-n,e[1]-r)>90)&&qn.push([n,r,t*2.4])}let Jn=g(new he(Gn,dt,qn.length));Jn.frustumCulled=!1,B.add(Jn);let Yn=mD(g,ke,I,ft);B.add(Yn);let Xn=new X(g(new M(S?24:44,S?24:44)),g(new wt({color:`#10141c`,map:g(re),transparent:!0,depthWrite:!1})));Xn.rotation.x=-Math.PI/2,B.add(Xn),await wn();let Zn=Math.max(40,Math.min(190,Vt.wall)),Qn=_n(Vt,Zn,je,It(I.field,je,I.airport.ground)),$n=hn(g,ij,{...ve,glsl:aj},Zn,b,document.documentElement.lang,ut,H,{noiseMap:xe,lampsOn:pt,floor:Qn,wall:Vt}),er=$n.userData.front;$n.position.set(Vt.x,Vt.y,Vt.z),$n.rotation.y=Math.atan2(-Vt.n[1],Vt.n[0]),er.position.copy($n.position),er.rotation.copy($n.rotation);let tr=dn(g,Vt,Zn,b===`sfg`,{light:H,water:L,noise:xe,detail:I.detail},Lt,Qn);kn.stand(tr.userData.palms),B.add($n,er,tr),at.receive(er,Rn,...tr.children);let nr=new Float32Array(9),rr=new Z;function ir(e){return e.project(K),{x:(e.x+1)*q/2,y:(1-e.y)*_e/2,visible:Math.abs(e.x)<1&&Math.abs(e.y)<1&&Math.abs(e.z)<1}}function ar(e){return(e===`jet`||e===`tail`)&&!Dr?ir((e===`jet`?rr.set(0,0,S?-7:-19):rr.set(0,S?3:7.6,S?8:18)).applyQuaternion(Ct.quaternion).add(Ct.position)):e===`board`?[1,-1].map(e=>ir($n.localToWorld(rr.set(0,gn.y+e*gn.h/2,e*gn.w/2)))):null}let or=0,sr=-1,cr=0,lr=d?(()=>{let e=C.getContext(),t=e.getExtension(`EXT_disjoint_timer_query_webgl2`),n=[];return(r,i)=>{if(!t)return i();let a=e.createQuery();for(e.beginQuery(t.TIME_ELAPSED_EXT,a),i(),e.endQuery(t.TIME_ELAPSED_EXT),n.push([r+`|`+fr.off,a]);n.length&&e.getQueryParameter(n[0][1],e.QUERY_RESULT_AVAILABLE);){let[r,i]=n.shift(),a=(fr.gpu||={})[r]||=[];e.getParameter(t.GPU_DISJOINT_EXT)||(a.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e6),a.length>600&&a.shift()),e.deleteQuery(i)}}})():(e,t)=>t();if(d){let e=C.shadowMap.render.bind(C.shadowMap);C.shadowMap.render=(...t)=>et.shadow.needsUpdate?lr(`shadow`,()=>e(...t)):e(...t)}let ur=new Float32Array(oj[0].length-1);function dr(e){let t=0;for(;t<oj.length-2&&e>oj[t+1][0];)t++;or=t;let n=oj[t],r=oj[t+1],i=Tr(n[0],r[0],e);for(let e=1;e<n.length;e++)ur[e-1]=n[e]+(r[e]-n[e])*i;return ur}let fr={sunDir:U.toArray(),p:0,glow:1,off:``},pr=0,mr=0,hr=0,gr=0,_r=null,$=0,vr=0,yr=0,br=0,xr=new Z,Sr=new Z;new Re;let Cr=new Te(1,1),wr=ye.clamp,Tr=(e,t,n)=>{let r=wr((n-e)/(t-e),0,1);return r*r*(3-2*r)},Er=null,Dr=!1,Or=xA({keep:g,moon:me,noiseMap:xe,clock:ft,skyUniforms:J,coast:I.far.texture,coastRect:Se(I.far.rect)});B.add(Or.group);let kr=new Re(1,1,1),Ar=null,jr=1,Mr=-1,Nr=()=>Ar??=SA({keep:g,shared:Lt,clock:ft,wing:An,jet:Ct,land:I,size:S?[8,9]:[18,16],tier:()=>p,height:je,lampsOn:pt,signal:r,stands:En.userData.fleet.filter(e=>Math.hypot(e.x-Vt.x,e.z-Vt.z)>95)}).then(e=>{r.aborted||(B.add(e.group),Ar=e)},e=>{r.aborted||console.warn(`lamps: ${e.message}`)});function Pr(){V.step();let e=V.now().getTime();if(Math.abs(e-Mr)<1e3)return;if(Mr=e,H.set(sn(V.now(),U).height),H.night<.3){let e=Math.hypot(U.x,U.z)||1,t=Math.max(U.y,.12),n=Math.sqrt(1-t*t)/e;W.set(U.x*n,t,U.z*n)}else W.copy(ge);let t=Math.min(1,H.power/2.4);jr=t*(1-.7*H.night),Lt.shade.value=jr,Lt.dusk.value=Math.max(1,H.soft/1.16),pt.value=H.lamps,gt.value=H.lamps>.02,H.lamps>0&&Nr();let n=Math.atan2(U.z,U.x);J.yaw.value=QA(n),B.environmentRotation.y=-n,J.night.value=H.night,J.sunUp.value=Tr(-.03,.02,U.y),et.color.copy(H.key),it.color.copy(H.fill),it.groundColor.copy(H.ground),it.intensity=H.soft;let r=(e,t)=>e.copy(t).multiply(H.unveil).setRGB(Math.min(e.r,1),Math.min(e.g,1),Math.min(e.b,1));r(B.fog.color,H.fog),r(ve.sunHaze.value,H.sunHaze);let i=Ee.material.uniforms;i.glintCol.value.copy(H.key).multiplyScalar(1.7*J.sunUp.value),i.wetLight.value.copy(H.fill).multiplyScalar(.42).lerp(kr,Tr(.25,1,t)*(.42+.58*Tr(.02,.42,U.y))),i.foamLight.value=.55+.45*Math.min(1,H.power/3),Ze.material.uniforms.fold.value.copy(H.mid).multiplyScalar(.72),Ze.material.uniforms.lit.value.copy(H.light),Or.set(H)}let Fr=new Z,Ir=new T().setFromAxisAngle(new Z(1,0,0),-Math.PI/2),Lr=new T,Rr=new Z(0,1,0),zr=new Z;function Br(e,t,n){let{x:r,y:i,z:a}=Ct.position,o=0,s=r,c=a;for(let e=0;e<3;e++)s=r-(i-o)*W.x/W.y,c=a-(i-o)*W.z/W.y,o=Math.max(0,je(s,c));let l=i-o-Ft;Xn.visible=l<t,Xn.visible&&(zr.set(Math.max(0,je(s-9,c))-Math.max(0,je(s+9,c)),18,Math.max(0,je(s,c-9))-Math.max(0,je(s,c+9))).normalize(),Xn.position.set(s,o+.45,c),Xn.quaternion.setFromAxisAngle(Rr,e).multiply(Ir).premultiply(Lr.setFromUnitVectors(Rr,zr)),Xn.scale.setScalar(1+Math.max(0,l)*.001),Xn.material.opacity=.56*(1-Tr(8,t,l))*n)}let Vr=S?[9,2.4,-7]:[21,4.5,-27],Hr=new Z,Ur=new F,Wr=new T,Gr=1,Kr=!1;function qr(){fr.glide===void 0&&!Kr&&(Gr=Math.min(1,Gr+mr/3.4*(1+60*fr.p)));let e=fr.glide??Gr;if(e>=1)return;let t=1-e*e*e*(e*(6*e-15)+10);Ct.updateMatrixWorld();let n=Math.sign(rr.copy(K.position).applyMatrix4(Ur.matrix.copy(Ct.matrixWorld).invert()).x)||1;Hr.set(Vr[0]*n,Vr[1],Vr[2]).applyMatrix4(Ct.matrixWorld),Wr.copy(K.quaternion),Ur.position.copy(K.position).lerp(Hr,t),K.position.copy(Ur.position),K.lookAt(rr.set(0,S?.6:1,S?-2:-6).applyMatrix4(Ct.matrixWorld)),K.quaternion.slerp(Wr,1-Tr(0,.55,t))}let Jr=-1,Yr=0,Xr=new Z,Zr=new Te;function Qr(){Wt($,nr);let[e,t,n,r,i,a]=dr($);Ct.position.fromArray(nr),Ct.rotation.set(e*Math.PI/180,ke.yaw,t*nt*Math.PI/180);let o=ft.value,s=1+1.2*Math.max(0,Math.sin(o*.37)*Math.sin(o*.13+1))+.8*Tr(.18,.26,$)*(1-Tr(.34,.42,$)),c=u?0:(1-Tr(.7,.785,$))*s;Ct.position.y+=.19*c*(Math.sin(o*.83)+.5*Math.sin(o*2.1+1)),Ct.rotation.x+=.0035*c*Math.sin(o*1.07+2),Ct.rotation.z+=.012*c*(Math.sin(o*.71)+.4*Math.sin(o*1.9));let l=S?1:n;At(Tr(.14,.42,$)),Et.visible=l>.02,Et.scale.y=In*l,Et.position.y=Ln+(Fn-Ln)*l,xr.fromArray(nr,3),Sr.fromArray(nr,6);let f=Tr(.6,.67,$)*(1-Tr(.73,.79,$));xr.sub(Ct.position).multiply(rr.set(1+1.8*f,1,1+1.8*f)).add(Ct.position);let p=Tr(.605,.66,$)*(1-Tr(.74,.8,$)),m=Tr(.17,.2,$)*(1-Tr(.3,.36,$)),h=ye.lerp(r+(58-r)*m,2*Math.atan((S?14:24)/xr.distanceTo(Ct.position))*180/Math.PI,p);gr+=(Tr(.06,.5,Math.abs(pr))*(1-p)*(1-Tr(.8,.88,$))-gr)*(1-Math.exp(-mr/.22));let g=q/_e,_=$>.197&&$<.34?1-Tr(.292,.325,$):0;Dr=$>.197&&$<.297,O.visible=Dr;for(let e of Ct.children)e!==O&&e!==Et&&(e.visible=!Dr);if(Dr&&(Et.visible=!1),K.up.set(0,1,0),_){let e=4.5*Tr(.272,.3,$),r=.004*Ze.material.uniforms.depth.value+8e-4;Ct.updateMatrixWorld(),Fr.copy(pn),Fr.z-=e,Fr.x+=r*Math.sin(ft.value*23),Fr.y+=.3*Tr(.268,.285,$)+r*Math.sin(ft.value*31+1),xr.lerp(Fr.applyMatrix4(Ct.matrixWorld),_),Sr.lerp(Fr.copy(pn).setZ(pn.z-400).setY(pn.y-34).applyMatrix4(Ct.matrixWorld),_),K.up.applyQuaternion(Ct.quaternion).lerp(Rr,1-_).normalize(),O.userData.fade(Tr(.197,.207,$)*(1-Tr(.284,.296,$))),O.userData.light(U,Ct.quaternion),O.userData.day(1-.9*H.lamps),O.userData.hands(Math.sin(ft.value*.9)*.05-t*Math.PI/180*.6,0,.32),ft.value-Jr>.12&&(Jr=ft.value,O.userData.draw({kt:S?118-26*Tr(.2,.3,$):262-70*Tr(.2,.3,$),ft:fr.ft??Ct.position.y*3.281,heading:-ke.yaw,pitch:Ct.rotation.x,roll:Ct.rotation.z,x:Ct.position.x,z:Ct.position.z,power:.32,gear:n,reach:15e3}))}let v=Tr(.36,.46,$)*(1-Tr(.51,.6,$)),y=1-Tr(.58,1,g),b=y*(1-Tr(.06,.16,$));if(b&&xr.sub(Sr).multiplyScalar(1+.22*b).add(Sr),y&&v&&xr.sub(Sr).multiplyScalar(1+(S?.34:.24)*v*y).add(Sr),S&&y&&(xr.y+=7*y*Tr(.302,.325,$)*(1-Tr(.34,.385,$))),xr.y=Math.max(xr.y,Bn(xr.x,xr.z)),d&&fr.view&&(xr.fromArray(fr.view,0),Sr.fromArray(fr.view,3)),K.fov=Math.max(h,2*Math.atan(Math.tan(h*.45*Math.PI/180)/g)*180/Math.PI),gr>.002){let e=xr.distanceTo(Ct.position)/(S?26:46),t=1+Math.min(.5,Math.max(.14,e-1))*gr;K.fov=Math.min(100,2*Math.atan(Math.tan(K.fov*Math.PI/360)*t)*180/Math.PI),!_&&e>1.14&&(rr.copy(xr),xr.sub(Ct.position).divideScalar(t).add(Ct.position),xr.y=Math.max(xr.y,Bn(xr.x,xr.z)),Sr.add(xr).sub(rr))}if($>.9){let e=2*Math.tan(K.fov*Math.PI/360),t=Math.max(gn.w/(.94*g*e),gn.h/(.52*e)),n=xr.distanceTo(Sr);n<t&&xr.sub(Sr).multiplyScalar(ye.lerp(1,t/n,Tr(.9,.96,$))).add(Sr)}K.position.copy(xr),K.near=_?.32:wr(xr.distanceTo(Ct.position)*.03,.8,3),K.lookAt(Sr);let x=Math.atan2(Sr.x-xr.x,Sr.z-xr.z);if(mr&&_r!==null){let e=Math.atan2(Math.sin(x-_r),Math.cos(x-_r))/mr;hr+=(wr(-e*.16,-.07,.07)*(1-_)*(1-Tr(.86,.93,$))-hr)*(1-Math.exp(-mr/.28))}_r=x,K.rotateZ(hr);let C=Mn.since();C<1.2&&(K.position.y+=.16*Math.exp(-4.5*C)*Math.sin(C*27),K.rotateX(.004*Math.exp(-4*C)*Math.sin(C*31))),Br(ke.yaw,100,jr);let w=Tr(.03,.2,$)*(1-Tr(.82,.94,$));K.rotateY(vr*.018*w),K.rotateX(yr*.012*w);let T=Math.min(1,g)**2,E=g>1?.092*Tr(.9,.96,$):0;qr(),K.setViewOffset(q,_e,-i*T*q/2,(a/2+E)*_e,q,_e)}function $r(t=0){Pr();for(let e of Mt)e.rotation.z=t*.009;Er||Qr(),Mn.group.visible=!Er,Er||Mn.update(Ct,Dr?0:Tr(.34,.4,$)*(1-Tr(.74,.79,$))*(1-.85*H.night),mr),Er||Mn.stream(K,Dr?0:Tr(.02,.07,$)*(1-Tr(.5,.6,$)),mr),Er&&(Ct.visible?Br(Ct.rotation.y,420,jr):Xn.visible=!1),K.updateMatrixWorld(),be.position.copy(K.position),Ee.position.set(K.position.x,0,K.position.z),rr.copy(U.y>-.05?U:me).multiplyScalar(8e3).add(K.position).applyMatrix4(K.matrixWorldInverse),rr.z<0?(rr.applyMatrix4(K.projectionMatrix),ve.sunPx.value.set((rr.x+1)*Cr.x/2,(rr.y+1)*Cr.y/2,Cr.y)):ve.sunPx.value.set(-1e5,-1e5,Cr.y),B.fog.far=11e3+16*K.position.y,B.fog.near=500+2*K.position.y;let n=Ee.material.uniforms;n.fogN.value=B.fog.near,n.fogF.value=B.fog.far,n.air.value.copy(B.fog.color),n.sandy.value.set(f.sand),n.shallow.value.set(f.shallow),n.deep.value.set(f.deep),n.teal.value.set(f.teal),n.time.value=t/1600,ft.value=t/1e3,Rn.userData.update(K,p,!!Er,$),Vn.userData.update(K,p,!!Er,$,Er&&Ni.flight?.land),Hn.userData.update(K,p>0&&(!!Er||$>.22&&$<.81)),Wn.userData.update(K),Un.visible=!Er&&$>.12&&$<.92,Un.visible&&Un.userData.update(K),Jn.visible=!!Er||$>.3&&$<.8,Jn.visible&&(qn.forEach(([e,n,r],i)=>{Be.position.set(e,ln(e,n,ft.value)*.76,n),Be.rotation.set(.05*Math.sin(t/900+i*2),r,0),Be.scale.setScalar(1),Be.updateMatrix(),Jn.setMatrixAt(i,Be.matrix)}),Jn.instanceMatrix.needsUpdate=!0);let r=Er?0:Tr(.24,.5,$)*(1-Tr(.74,.89,$));if(et.intensity=fr.off.includes(`key`)?2.4:H.power+.2*r,Er?rt.copy(Ct.visible?Ct.position:K.position):rt.copy(Ct.position).lerp(Sr,Tr(.86,.95,$)),at.follow(rt,W,(Er||$>.5)&&!fr.off.includes(`shadow`),Er?0:Tr(.84,.92,$)),B.environmentIntensity=H.probe-.06*r,ze.visible=!!Er||$<.93,ze.visible){let e=Ie.uniforms;e.drift.value=ft.value*7,e.seconds.value=ft.value,e.fade.value=Er?1:1-Tr(.33,.4,$)}let i=Er?.62*(Ni.cloudy=Xe(K.position,ft.value*7)):$>.4?0:Ge(K.position);Yr+=(+(i>.12)-Yr)*(1-Math.exp(-mr/(i>.12?.7:2.2))),Xr.set(0,0,-400).applyMatrix4(Ct.matrixWorld).project(K),$e.rain(u||Yr<.01?0:Yr*(O.visible?1:.55),ft.value,Xr.z<1?Zr.set(ye.clamp(Xr.x*.5+.5,-.5,1.5),ye.clamp(Xr.y*.5+.5,-.5,1.5)):Zr.set(.5,.4),K,O.visible?5:0),Er?Ze.material.uniforms.ahead.value.copy(Zr):Ze.material.uniforms.ahead.value.set(.5,.5),Ze.visible=i>0,Ze.material.uniforms.depth.value=i,Ze.material.uniforms.travel.value=Er?ft.value*.9:$*90+t*22e-5,Ze.material.uniforms.aspect.value=q/_e;let a=$n.material.uniforms;a.lit.value=Math.max(.4*Tr(.55,.62,$),Tr(.78,.9,$)),a.flip.value=1-Tr(.86,.895,$)+Tr(.9,.985,$),$n.visible=!Er&&a.lit.value>0,$n.renderOrder=903,!Er&&$>.3&&(u||e.classList.contains(`live`))&&tr.userData.grow($>.8),er.visible=!Er&&$>.5,tr.visible=!Er&&$>.66,Yn.visible=!Er&&p>0&&$>.66&&$<.92,lt.visible=gt.value;let o=1+5*Tr(.84,.95,$)*(1-Tr(.95,1,$));if(lt.visible&&o!==br){br=o,Be.rotation.set(0,ke.yaw,0),Be.scale.set(1,1,o);for(let e=0;e<ct/2;e++)for(let t of[-1,1])Be.position.fromArray(ke.world((e+.5)*40,t*(ke.width/2+1.5),.6)),Be.updateMatrix(),lt.setMatrixAt(e*2+(t>0),Be.matrix);lt.instanceMatrix.needsUpdate=!0}if(lt.material.color.set(`#fff0d6`).multiplyScalar(.4+1.2*H.lamps),Nn.userData.update(K,p,!!Er),Dn.visible=En.userData.update(K),kn.update(K,p,{light:et,dir:W,sun:U,fog:B.fog.color,focus:rt,extent:at.extent()}),d&&(fr.sun=[ve.sunPx.value.x/Cr.x,1-ve.sunPx.value.y/Cr.y],U.toArray(fr.sunDir)),Ot.geometry.setDrawRange(0,!p&&2*K.position.distanceTo(Ct.position)*Math.tan(K.fov*Math.PI/360)/Cr.y>kt*1.4?Ot.userData.bare:1/0),Or.update(K,Cr.y),Ar?.update?.(K,Cr.y,!!Er||$<.95),C.info.reset(),C.setRenderTarget($e.world),$e.aim(K,Ct.visible?Ct:null,Nt,O.visible),Lt.flick.value=$e.turn,C.render(B,K),$e.settle(K),H.glare>0&&U.y>-.03&&!fr.off.includes(`flare`)&&lr(`fx`,()=>{let e=Qe.draw(K,U,Bn,{tier:p,cloudsOn:ze.visible,time:t,frame:cr++,strength:H.glare,colour:H.glow,shafts:!fr.off.includes(`rays`)});d&&(fr.fx=e)}),$e.focus(Er||u?0:.4*(1-Tr(.03,.08,$)),K.position.distanceTo(Ct.position),K),$e.print(t,H.lamps),!Er&&!u&&(sr!==$||$>.89||$>.2&&$<.62)){sr=$;let t=($-oj[or][0])/(oj[or+1][0]-oj[or][0]),n={p:$,beat:or,t,anchor:ar};e.dispatchEvent(new CustomEvent(`hero:progress`,{detail:n})),fr.ft=n.ft}}let ei=[],ti,ni=``,ri=-1,ii=0;function ai(e,t){if(ni!==`${e}x${t}@${devicePixelRatio}`){ni=`${e}x${t}@${devicePixelRatio}`,ei=IA(Zt,devicePixelRatio,e*t);let n=ti?ti.level:Zt?ei.findIndex(e=>e.ratio>=Math.min(1.5,ei.at(-1).ratio)):ei.findLastIndex(e=>e.tier<=p);ti=LA(ei.length,Math.min(Math.max(n,0),ei.length-1))}let n=ei[ti.level];return p=n.tier,n.ratio}function oi(){let e=t.parentElement;if(!e?.clientWidth||!e.clientHeight)return;let n=e.clientWidth,r=e.clientHeight,i=m?Math.min(devicePixelRatio,+c.get(`ratio`)||[.72,1,1.5][p]):ai(n,r);if(n===q&&r===_e&&i===ii&&p===ri)return;if(!p!=!ri){let{color:e}=Ot.geometry.attributes;for(let[t,n,r]of Ot.userData.glass)for(let i=t;i<n;i++)(p?r:rj).toArray(e.array,i*3);e.needsUpdate=!0}q=n,_e=r,ri=p,ii=i;let a=Math.min(devicePixelRatio,Math.max(i,Zt?1.5:1));a!==C.getPixelRatio()&&C.setPixelRatio(a),Ee.geometry=Ce(),ze.count=p?138:90,at.tier(p),(C.getSize(Cr).x!==q||Cr.y!==_e)&&C.setSize(q,_e,!1),Cr.set(Math.round(q*i),Math.round(_e*i)),$e.resize(Cr.x,Cr.y,p),Qe.resize(Cr.x,Cr.y,p),K.aspect=q/_e,K.updateProjectionMatrix()}let si=13.3,ci=!1,li=0,ui=async()=>{let e=1e3;for(let t=0,n=0;t<24&&!r.aborted;t++){let r=await new Promise(requestAnimationFrame);t&&r-n>3&&(e=Math.min(e,r-n)),n=r}return e},di=null;async function fi(e,t){if(m)return;si=await(di??=ui())>15?16.2:13.3;let n=C.getContext(),i=new Uint8Array(4),a=()=>n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,i),o=`sxmjobs.sharp.${b}${e}.${q}x${_e}`,s=ei.length-1,c=async i=>{ti.fresh(0,i,i),oi();let o=1e3;t(),a();for(let e=0;e<3;e++){let i=performance.now();for(let e=0;e<5;e++)t(),n.flush();if(a(),o=Math.min(o,(performance.now()-i)/5),await new Promise(requestAnimationFrame),o<si||o>si*(e?1.3:2)||r.aborted)break}return d&&(fr.costs??=[]).push([e+i,+o.toFixed(1)]),o},l=ti.level,u=null;try{u=sessionStorage.getItem(o)}catch{}if(u!==null&&+u<=s)l=+u;else{ci=!0,!Zt&&p===1&&(l=Math.max(0,ei.findIndex(e=>e.tier===1)));let e=l,t=await c(e),n=n=>t*(.5+.5*(ei[n].ratio/ei[e].ratio)**2)*1.4**(ei[n].tier-ei[e].tier);for(;l>0&&n(l)>si;)l--;for(;l<s&&n(l+1)<=si;)l++;if(l>e)for(t=await c(l),e=l;l>0&&n(l)>si;)l--;ci=!1;try{sessionStorage.setItem(o,l)}catch{}}li=l,ti.fresh(0,l,l),oi()}if(oi(),!u){s(.68),Pr(),await Ar;let e=$e.compile(B,K);s(.72),yn.on&&mn(),di??=ui();let t=new Set;B.traverse(e=>{for(let n of[e.material].flat())if(n)for(let e of[...Object.values(n),...Object.values(n.uniforms||{}).map(e=>e?.value)])e?.isTexture&&!e.isRenderTargetTexture&&t.add(e)});for(let e of t){if(r.aborted)return;C.initTexture(e),await wn()}if(await e,s(.8),!a)for(let e of lj){if(r.aborted)return;$=e,$r(),C.getContext().flush(),await new Promise(requestAnimationFrame)}if(s(.9),a||await fi(``,()=>{$=cj,$r()}),$=0,r.aborted)return;s(.97)}let pi={signal:r,passive:!0},mi=e.offsetHeight;if(addEventListener(`resize`,()=>{let t=mi,n=fr.p;mi=e.offsetHeight,t!==mi&&!Er&&n>0&&n<1&&scrollTo({top:e.offsetTop+n*(mi-innerHeight),behavior:`instant`}),oi()},pi),oi(),u&&!a){$=fr.p,$r(),e.classList.add(`live`),document.title=`still-ready`;return}let hi;a||(e.classList.add(`cine-on`),sf.registerPlugin(Eh),hi=Eh.create({trigger:e,start:`top top`,end:`bottom bottom`,onUpdate:e=>{fr.p=e.progress}}),$=fr.p=hi.progress,$<.02&&(Gr=0,Kr=!0),$r(),e.classList.add(`live`),addEventListener(`pointermove`,e=>{Er||e.pointerType!==`mouse`||(vr=1-2*e.clientX/innerWidth,yr=1-2*e.clientY/innerHeight)},pi));let gi=!0,_i=0,vi=16,yi=0,bi=0,xi=0,Si=!1,Ci=0,wi=0,Ti=15e3,Ei=RA(),Di=()=>document.timeline?.currentTime??sf.ticker.time*1e3;ti?.fresh(Di(),ti.level,ti.level);let Oi=new IntersectionObserver(([e])=>{gi=e.isIntersecting,_i=0});Oi.observe(e);let ki=C.getContext(),Ai=[];function ji(e){let t=Di();if(xi&&Ei.hear(t-xi),xi=t,ci||Si&&t-_i<Ei.beat*1.5)return;if(document.hidden){_i=0;return}if(!Er&&(!hi||!gi||document.documentElement.classList.contains(`flying`)))return;if(Ai.length>1){let t=ki.getSyncParameter(Ai[0],ki.SYNC_STATUS)!==ki.SIGNALED&&e-Ai.since<.5;if(bi+=(t-bi)*.05,t)return;ki.deleteSync(Ai.shift())}if(t===_i)return;let n=_i?Ei.even(t-_i):16;if(_i=t,vi+=(Math.min(n,50)-vi)*.05,Ci=!Si&&Ei.beat<20&&(m||ti?.level===0)&&vi>Ei.beat*1.3?Ci+n:0,Ci>3e3&&(Si=!0,Ci=wi=0),Si&&(wi+=n)>Ti&&(Si=!1,vi=Ei.beat,Ti=Math.min(Ti*2,24e4)),!m&&ti?.frame(t,n,Er?ti.level<li:Math.abs(fr.p-$)<4e-4,bi)&&oi(),yi=(m?p:ti?.level)===0&&vi>45?yi+n:0,yi>4e3&&!d&&!Er)return i();if(d&&Object.assign(fr,{frame:si,tier:p,ratio:ii,ms:vi,late:bi}),!Er){let e=Math.min(n,100)/1e3,t=$,r=$-fr.p,i=(pr+sj*r)*e,a=Math.exp(-sj*e);pr=(pr-sj*i)*a,$=wr(fr.p+(r+i)*a,0,1),Math.abs(fr.p-$)<1e-5&&Math.abs(pr)<5e-4&&($=fr.p,pr=0),t<Jt&&$>=Jt&&$-t<.2&&Mn.touch(Ct,ke.elevation),mr=e}try{Er&&Er(Math.min(n,100)/1e3,t),$r(t),Ai.push(ki.fenceSync(ki.SYNC_GPU_COMMANDS_COMPLETE,0)),Ai.since=e,ki.flush()}catch(e){i(),d&&console.error(e)}}function Mi(e){if(!(r.aborted||Er===e)){if(Er=e,yi=_i=0,Er){Xn.visible=!1,K.view=null,Dr=O.visible=!1,K.up.set(0,1,0);for(let e of Ct.children)e!==O&&(e.visible=!0)}else hi&&(Ct.visible=!0,Ct.scale.setScalar(1),O.scale.setScalar(S?.82:1),Ct.rotation.order=`YXZ`,$=fr.p=hi.progress,pr=hr=gr=0,_r=null,vr=yr=0,sr=-1);oi(),Si=!1,Ci=0,Ti=15e3,ti?.fresh(Di(),ti.level,ti.level)}}let Ni={hours:V,light:H,lampsOn:pt,scene:B,camera:K,renderer:C,print:$e,height:je,floorAt:Bn,landmarks:()=>Rn.userData.prepare(!0),land:Nn,shared:Lt,sunLight:et,geo:I,keep:g,jet:Ct,key:b,noiseMap:xe,veg:kn,dark:gt,sun:U,moon:me,wing:An,skyUniforms:J,tier:()=>p,setFree:Mi,resize:oi,frame:$r,tune:async(e,t)=>{await fi(e,t),ti?.fresh(Di(),ti.level,ti.level),_i=0},settle:()=>ti?.settle(Di()),stop:i,signal:r,rings:we.value,liner:Rn.userData.liner,roofAt:(e,t)=>Math.max(Rn.userData.roofAt(e,t),Ni.flight?.port.roofAt(e,t)??0),seat:pn,deck:O,wheels(e){At(e),Et.visible=e>.02&&!O.visible,Et.scale.y=In*e,Et.position.y=Ln+(Fn-Ln)*e},gearDrop:Ft,touch:Jt,sharp:vn,close:xn,sharpen:Sn,announce:()=>{sr=-1},open:()=>{Kr=!1}};return sf.ticker.add(ji),a||setTimeout(()=>{!Er&&!r.aborted&&(Ni.sharpened=Sn())},1200),r.addEventListener(`abort`,()=>{Oi.disconnect(),hi?.kill(),sf.ticker.remove(ji),d&&(delete self.heroState,delete self.heroScene,delete self.heroRenderer,delete self.heroStats)},{once:!0}),d&&(fr.handle=Ni,self.heroState=fr,fr.mask=Qe.mask,fr.print=$e,self.heroScene=B,self.heroRenderer=C,self.heroStats=()=>({terrain:Nn.userData.stats(),trees:kn.stats()}),bn(()=>import(`./debug-B9FFCLgt.js`).then(e=>{r.aborted||(e.panel({state:fr,look:f,signal:r}),fr.lamps=()=>e.placeLamps(Ni,Ni.flight.land.places))}),__vite__mapDeps([3,4]),import.meta.url)),Ni}export{XA as LOOKS,Na as n,uj as start,YA as t};