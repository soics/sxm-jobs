const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./debug-DlFbjcHY.js","./debug-D1olFxJD.css"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,Ar as r,At as i,B as a,Br as o,Bt as s,Cr as c,Ct as l,Dr as u,Dt as d,E as f,Er as p,Et as m,Fr as h,Ft as g,G as _,Gn as v,Gt as y,H as b,Hr as x,Ht as S,I as C,Ir as w,It as T,J as E,Jn as D,Jt as O,K as k,Kn as A,Kt as j,L as M,Lr as N,Lt as P,M as F,Mr as ee,Mt as te,N as ne,Nr as re,Nt as I,O as L,Or as ie,Ot as R,P as z,Pr as ae,Pt as B,Q as V,Qt as oe,R as H,Rr as U,Rt as se,S as ce,Sr as W,St as G,T as le,Tr as ue,Tt as de,U as fe,Un as pe,Ur as K,Ut as me,V as he,Vr as ge,Vt as _e,W as q,Wn as ve,Wr as ye,Wt as be,X as xe,Xn as Se,Xt as Ce,Y as we,Yn as Te,Yt as J,Z as Ee,Zt as De,_ as Oe,_r as Y,_t as ke,a as Ae,an as je,at as Me,b as Ne,br as Pe,bt as Fe,c as Ie,cn as Le,cr as Re,ct as ze,d as Be,dr as Ve,dt as He,en as Ue,f as We,fn as Ge,fr as Ke,ft as qe,gr as Je,gt as Ye,h as Xe,hr as Ze,i as Qe,in as $e,ir as et,it as tt,j as nt,jr as rt,jt as it,k as at,kr as ot,kt as st,l as ct,lr as lt,lt as ut,m as dt,mr as ft,mt as pt,n as mt,nn as ht,nr as gt,nt as _t,o as vt,on as yt,or as bt,ot as xt,p as St,pn as Ct,pr as wt,pt as Tt,q as Et,qn as Dt,qt as Ot,r as kt,rn as At,rr as jt,rt as Mt,s as Nt,tn as Pt,tr as Ft,tt as It,ur as Lt,ut as Rt,v as zt,vr as Bt,vt as Vt,w as Ht,wr as Ut,wt as Wt,x as Gt,xt as Kt,y as qt,yt as Jt,z as Yt,zr as Xt,zt as Zt}from"./boats-BT9Wneo6.js";import{t as Qt}from"./main-DY6ZNZw_.js";function $t(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function en(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var tn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new g},alphaMap:{value:null},alphaMapTransform:{value:new g},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new g}},envmap:{envMap:{value:null},envMapRotation:{value:new g},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new g}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new g}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new g},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new g},normalScale:{value:new p(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new g},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new g}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new g}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new g}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new g},alphaTest:{value:0},uvTransform:{value:new g}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new p(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new g},alphaMap:{value:null},alphaMapTransform:{value:new g},alphaTest:{value:0}}},nn={basic:{uniforms:ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:ge([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:ge([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new H(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:ge([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:ge([X.points,X.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:ge([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:ge([X.common,X.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:ge([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:ge([X.sprite,X.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new g},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new g}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distance:{uniforms:ge([X.common,X.displacementmap,{referencePosition:{value:new u},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distance_vert,fragmentShader:tn.distance_frag},shadow:{uniforms:ge([X.lights,X.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};nn.physical={uniforms:ge([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new g},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new g},clearcoatNormalScale:{value:new p(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new g},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new g},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new g},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new g},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new g},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new g},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new g},transmissionSamplerSize:{value:new p},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new g},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new g},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new g},anisotropyVector:{value:new p},anisotropyMap:{value:null},anisotropyMapTransform:{value:new g}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};var rn={r:0,b:0,g:0},an=new T,on=new g;on.set(-1,0,0,0,1,0,0,0,1);function sn(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new P(new F(1,1,1),new et({name:`BackgroundCubeMaterial`,uniforms:re(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(an.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(on),l.material.toneMapped=Yt.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new P(new Ue(2,2),new et({name:`BackgroundMaterial`,uniforms:re(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(rn,Xt(e)),n.buffers.color.setClear(rn.r,rn.g,rn.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function cn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ln(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function un(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(K(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function dn(e){let n=this,r=null,i=0,a=!1,o=!1,s=new t,c=new g,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||i!==0||a;return a=t,i=e.length,n},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(e,t){r=d(e,t,0)},this.setState=function(t,n,s){let c=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!a||c===null||c.length===0||o&&!p)o?d(null):u();else{let e=o?0:i,t=e*4,a=m.clippingState||null;l.value=a,a=d(c,n,t,s);for(let e=0;e!==t;++e)a[e]=r[e];m.clippingState=a,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function d(e,t,r,i){let a=e===null?0:e.length,o=null;if(a!==0){if(o=l.value,i!==!0||o===null){let n=r+a*4,i=t.matrixWorldInverse;c.getNormalMatrix(i),(o===null||o.length<n)&&(o=new Float32Array(n));for(let t=0,n=r;t!==a;++t,n+=4)s.copy(e[t]).applyMatrix4(i,c),s.normal.toArray(o,n),o[n+3]=s.constant}l.value=o,l.needsUpdate=!0}return n.numPlanes=a,n.numIntersection=0,o}}var fn=class extends rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new b(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new F(5,5,5),i=new et({name:`CubemapFromEquirect`,uniforms:re(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new P(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new a(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pn=256,mn=3,hn=20,gn=256,_n=16,vn=3,yn=new u,bn=new H,xn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new a(1,10,null),this._boxMesh=new P(new F(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:o=256,position:s=yn}=i,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,h=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,h===null&&(e.background=c.getClearColor(bn));let g=new a(n,r,u);return g.position.copy(s),g.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=En(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pn,N(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?pn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sn(e,!1,!1),n=Math.log2(e)-mn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=En()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wn(),this._integrationMaterial=Tn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_n);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Sn(e,t,n){return new fn(e,{minFilter:d,generateMipmaps:t,type:ut,colorSpace:st,depthBuffer:n})}function Cn(e,t,n){return new et({name:e,uniforms:t,vertexShader:tn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wn(){return Cn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gn}u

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
	`)}function Tn(){return Cn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_n}},`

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
	`)}function Z(){return Cn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hn}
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
	`)}function En(){return Cn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Dn(){return Cn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function On(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new fn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new xn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new xn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function kn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function An(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Je:Ze)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function jn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Mn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:w(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Nn(e,t,n){let r=new WeakMap,i=new ie;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let m=o.attributes.position.count*f,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),v=new _(g,m,h,u);v.type=Mt,v.needsUpdate=!0;let y=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new p(m,h)},r.set(o,d);function b(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,b)}o.addEventListener(`dispose`,b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Pn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Fn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function In(e,t,n,r,i,a){let o=new rt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new z;u.setAttribute(`position`,new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _t([0,2,0,0,2,0],2));let d=new v({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new P(u,d),p=new De(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new rt(t,n,{type:ut,depthBuffer:!1,stencilBuffer:!1}),c=new rt(t,n,{type:ut,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new we(t,n),a===!0&&(l.format=E,l.type=Pe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Yt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Fn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ln=new wt,Rn=new we(1,1),zn=new he(1),Bn=new _,Vn=new q,Hn=new b,Un=[],Wn=[],Gn=new Float32Array(16),Kn=new Float32Array(9),qn=new Float32Array(4);function Jn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Un[i];if(a===void 0&&(a=new Float32Array(i),Un[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Yn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Xn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Zn(e,t){let n=Wn[t];n===void 0&&(n=new Int32Array(t),Wn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Qn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yn(n,t))return;e.uniform2fv(this.addr,t),Xn(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Yn(n,t))return;e.uniform3fv(this.addr,t),Xn(n,t)}}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yn(n,t))return;e.uniform4fv(this.addr,t),Xn(n,t)}}function nr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xn(n,t)}else{if(Yn(n,r))return;qn.set(r),e.uniformMatrix2fv(this.addr,!1,qn),Xn(n,r)}}function rr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xn(n,t)}else{if(Yn(n,r))return;Kn.set(r),e.uniformMatrix3fv(this.addr,!1,Kn),Xn(n,r)}}function ir(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xn(n,t)}else{if(Yn(n,r))return;Gn.set(r),e.uniformMatrix4fv(this.addr,!1,Gn),Xn(n,r)}}function ar(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yn(n,t))return;e.uniform2iv(this.addr,t),Xn(n,t)}}function sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Yn(n,t))return;e.uniform3iv(this.addr,t),Xn(n,t)}}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yn(n,t))return;e.uniform4iv(this.addr,t),Xn(n,t)}}function lr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yn(n,t))return;e.uniform2uiv(this.addr,t),Xn(n,t)}}function dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Yn(n,t))return;e.uniform3uiv(this.addr,t),Xn(n,t)}}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yn(n,t))return;e.uniform4uiv(this.addr,t),Xn(n,t)}}function pr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?pr(Rn):Ln,n.setTexture2D(t||a,i)}function hr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Vn,i)}function gr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?pr(zn):Hn,n.setTextureCube(t||a,i)}function _r(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Bn,i)}function vr(e){switch(e){case 5126:return Qn;case 35664:return $n;case 35665:return er;case 35666:return tr;case 35674:return nr;case 35675:return rr;case 35676:return ir;case 5124:case 35670:return ar;case 35667:case 35671:return or;case 35668:case 35672:return sr;case 35669:case 35673:return cr;case 5125:return lr;case 36294:return ur;case 36295:return dr;case 36296:return fr;case 35678:case 36198:case 36298:case 36306:case 35682:return mr;case 35679:case 36299:case 36307:return hr;case 35680:case 36300:case 36308:case 36293:return gr;case 36289:case 36303:case 36311:case 36292:return _r}}function yr(e,t){e.uniform1fv(this.addr,t)}function br(e,t){let n=Jn(t,this.size,2);e.uniform2fv(this.addr,n)}function xr(e,t){let n=Jn(t,this.size,3);e.uniform3fv(this.addr,n)}function Sr(e,t){let n=Jn(t,this.size,4);e.uniform4fv(this.addr,n)}function Cr(e,t){let n=Jn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wr(e,t){let n=Jn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tr(e,t){let n=Jn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Er(e,t){e.uniform1iv(this.addr,t)}function Dr(e,t){e.uniform2iv(this.addr,t)}function Or(e,t){e.uniform3iv(this.addr,t)}function kr(e,t){e.uniform4iv(this.addr,t)}function Ar(e,t){e.uniform1uiv(this.addr,t)}function jr(e,t){e.uniform2uiv(this.addr,t)}function Mr(e,t){e.uniform3uiv(this.addr,t)}function Nr(e,t){e.uniform4uiv(this.addr,t)}function Pr(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?pr(Rn):Ln;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Fr(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Vn,a[e])}function Ir(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?pr(zn):Hn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Lr(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Bn,a[e])}function Rr(e){switch(e){case 5126:return yr;case 35664:return br;case 35665:return xr;case 35666:return Sr;case 35674:return Cr;case 35675:return wr;case 35676:return Tr;case 5124:case 35670:return Er;case 35667:case 35671:return Dr;case 35668:case 35672:return Or;case 35669:case 35673:return kr;case 5125:return Ar;case 36294:return jr;case 36295:return Mr;case 36296:return Nr;case 35678:case 36198:case 36298:case 36306:case 35682:return Pr;case 35679:case 36299:case 36307:return Fr;case 35680:case 36300:case 36308:case 36293:return Ir;case 36289:case 36303:case 36311:case 36292:return Lr}}var zr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vr(t.type)}},Br=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rr(t.type)}},Vr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Hr=/(\w+)(\])?(\[|\.)?/g;function Ur(e,t){e.seq.push(t),e.map[t.id]=t}function Wr(e,t,n){let r=e.name,i=r.length;for(Hr.lastIndex=0;;){let a=Hr.exec(r),o=Hr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ur(n,l===void 0?new zr(s,e,t):new Br(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Vr(s),Ur(n,e)),n=e}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Wr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Kr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var qr=37297,Jr=0;function Yr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Xr=new g;function Zr(e){Yt._getMatrix(Xr,Yt.workingColorSpace,e);let t=`mat3( ${Xr.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(e)){case i:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Qr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Yr(e.getShaderSource(t),r)}return i}function $r(e,t){let n=Zr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ei={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ti(e,t){let n=ei[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ni=new u;function ri(){return Yt.getLuminanceCoefficients(ni),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ni.x.toFixed(4)}, ${ni.y.toFixed(4)}, ${ni.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ii(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(si).join(`
`)}function ai(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function oi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function si(e){return e!==``}function ci(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function li(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ui=/^[ \t]*#include +<([\w\d./]+)>/gm;function di(e){return e.replace(ui,fi)}function fi(e,t){let n=tn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return di(n)}var pi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mi(e){return e.replace(pi,hi)}function hi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function gi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _i={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function vi(e){return _i[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var yi={302:`ENVMAP_MODE_REFRACTION`};function bi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:yi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var xi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Si(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:xi[e.combine]||`ENVMAP_BLENDING_NONE`}function Ci(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=vi(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=bi(n),d=Si(n),f=ii(n),p=ai(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(si).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(si).join(`
`),g.length>0&&(g+=`
`)):(h=[gi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(si).join(`
`),g=[gi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:tn.tonemapping_pars_fragment,n.toneMapping===0?``:ti(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,tn.colorspace_pars_fragment,$r(`linearToOutputTexel`,n.outputColorSpace),ri(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(si).join(`
`)),o=di(o),o=ci(o,n),o=li(o,n),s=di(s),s=ci(s,n),s=li(s,n),o=mi(o),s=mi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Kr(i,i.VERTEX_SHADER,v),x=Kr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Qr(i,b,`vertex`),n=Qr(i,x,`fragment`);w(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Gr(i,m),T=oi(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,qr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Jr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wi=0,Ti=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ei(e),t.set(e,n)),n}},Ei=class{constructor(e){this.id=wi++,this.code=e,this.usedTimes=0}};function Di(e){return e===1030||e===37490||e===36285}function Oi(e,t,n,r,i,a){let o=new Kt,s=new Ti,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=nn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,te=ee&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ie=!!i.displacementMap,R=!!i.emissiveMap,z=!!i.metalnessMap,ae=!!i.roughnessMap,B=i.anisotropy>0,V=i.clearcoat>0,oe=i.diffuseRoughness>0,H=i.dispersion>0,U=i.retroreflectivity>0,se=i.iridescence>0,ce=i.sheen>0,W=i.transmission>0,G=B&&!!i.anisotropyMap,le=V&&!!i.clearcoatMap,ue=V&&!!i.clearcoatNormalMap,de=V&&!!i.clearcoatRoughnessMap,fe=oe&&!!i.diffuseRoughnessMap,pe=se&&!!i.iridescenceMap,me=se&&!!i.iridescenceThicknessMap,he=ce&&!!i.sheenColorMap,ge=ce&&!!i.sheenRoughnessMap,_e=!!i.specularMap,q=!!i.specularColorMap,ve=!!i.specularIntensityMap,ye=W&&!!i.transmissionMap,be=W&&!!i.thicknessMap,xe=!!i.gradientMap,Se=!!i.alphaMap,Ce=i.alphaTest>0,we=!!i.alphaHash,Te=!!i.extensions,J=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(J=e.toneMapping);let Ee=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,De={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:te,envMapMaxLod:te?Ee.length-1:null,envMapSize:te?Ee[0].width:null,aoMap:ne,lightMap:re,bumpMap:I,normalMap:L,displacementMap:ie,emissiveMap:R,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&Di(i.normalMap.format),metalnessMap:z,roughnessMap:ae,anisotropy:B,anisotropyMap:G,clearcoat:V,clearcoatMap:le,clearcoatNormalMap:ue,clearcoatRoughnessMap:de,diffuseRoughness:oe,diffuseRoughnessMap:fe,dispersion:H,retroreflection:U,iridescence:se,iridescenceMap:pe,iridescenceThicknessMap:me,sheen:ce,sheenColorMap:he,sheenRoughnessMap:ge,specularMap:_e,specularColorMap:q,specularIntensityMap:ve,transmission:W,transmissionMap:ye,thicknessMap:be,gradientMap:xe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:G&&p(i.anisotropyMap.channel),clearcoatMapUv:le&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ue&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ge&&p(i.sheenRoughnessMap.channel),specularMapUv:_e&&p(i.specularMap.channel),specularColorMapUv:q&&p(i.specularColorMap.channel),specularIntensityMapUv:ve&&p(i.specularIntensityMap.channel),transmissionMapUv:ye&&p(i.transmissionMap.channel),thicknessMapUv:be&&p(i.thicknessMap.channel),alphaMapUv:Se&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(L||B),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Se),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Yt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Te&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=nn[t];n=Y.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ci(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ki(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ai(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ji(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Mi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ai),r.length>1&&r.sort(t||ji),i.length>1&&i.sort(t||ji)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ni(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Mi,e.set(t,[i])):n>=r.length?(i=new Mi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Pi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new u,color:new H};break;case`SpotLight`:n={position:new u,direction:new u,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new u,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new u,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new u,halfWidth:new u,halfHeight:new u}}return e[t.id]=n,n}}}function Fi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ii=0;function Li(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ri(e){let t=new Pi,n=Fi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new u);let i=new u,a=new T,o=new T;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Li);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ii++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function zi(e){let t=new Ri(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Bi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new zi(e),t.set(n,[a])):r>=i.length?(a=new zi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hi=`uniform sampler2D shadow_pass;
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
}`,Ui=[new u(1,0,0),new u(-1,0,0),new u(0,1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1)],Wi=[new u(0,-1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1),new u(0,-1,0),new u(0,-1,0)],Gi=new T,Ki=new u,qi=new u;function Ji(e,t,n){let r=new Me,i=new p,a=new p,o=new ie,c=new Zt,l=new s,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},h=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new p},radius:{value:4}},vertexShader:Vi,fragmentShader:Hi}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new z;_.setAttribute(`position`,new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new P(_,h),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,s){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=x!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let h=u.getFrameExtents();i.multiply(h),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,u.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new rt(i.x,i.y,{format:pe,type:ut,minFilter:m,magFilter:m,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new we(i.x,i.y,Mt),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=Et,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=y,u.map.depthTexture.magFilter=y}else l.isPointLight?(u.map=new fn(i.x),u.map.depthTexture=new he(i.x,W)):(u.map=new rt(i.x,i.y),u.map.depthTexture=new we(i.x,i.y,W)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=Et,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=m,u.map.depthTexture.magFilter=m):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=y,u.map.depthTexture.magFilter=y);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let _=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);let v=u.camera.layers.mask&0xfffffffe?u.camera.layers:s.layers;for(let t=0;t<_;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ki.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ki),qi.copy(e.position),qi.add(Ui[t]),e.up.copy(Wi[t]),e.lookAt(qi),e.updateMatrixWorld(),n.makeTranslation(-Ki.x,-Ki.y,-Ki.z),Gi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Gi,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=u.getFrustum(t),w(n,s,i,l,v,this.type)}u.isPointLightShadow!==!0&&this.type===3&&S(u,s),u.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(c,l,u)};function S(n,r){let a=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new rt(i.x,i.y,{format:pe,type:ut}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,g,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Yi(e,t){function n(){let t=!1,n=new ie,r=null,i=new ie(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Te[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,T=new H(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(ee)[1]),P=F>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new ie().fromArray(re),R=new ie().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),B(e.DEPTH_TEST),o.setFunc(3),ue(!1),de(1),B(e.CULL_FACE),G(0);function B(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function V(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function U(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let W={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function G(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(V(e.BLEND),g=!1);else if(g===!1&&(B(e.BLEND),g=!0),t!==5){if(t!==_||u!==D){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:w(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:w(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:w(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:w(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,T.set(0,0,0),E=0,_=t,D=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(W[r],W[i],W[o],W[s]),y=r,b=i,S=o,C=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),_=t,D=!1}function le(t,n){t.side===2?V(e.CULL_FACE):B(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ue(r),t.blending===1&&t.transparent===!1?G(0):G(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)}function ue(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function de(t){t===0?V(e.CULL_FACE):(B(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function fe(t){t!==A&&(P&&e.lineWidth(t),A=t)}function pe(t,n,r){t?(B(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):V(e.POLYGON_OFFSET_FILL)}function K(t){t?B(e.SCISSOR_TEST):V(e.SCISSOR_TEST)}function me(t){t===void 0&&(t=e.TEXTURE0+N-1),te!==t&&(e.activeTexture(t),te=t)}function he(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+N-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function ge(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function _e(){try{e.compressedTexImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function q(){try{e.compressedTexImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function ve(){try{e.texSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function ye(){try{e.texSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function be(){try{e.compressedTexSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function J(){try{e.texImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Ee(t){return d[t]===void 0?e.getParameter(t):d[t]}function De(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))}function Y(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function ke(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ae(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,T=new H(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:B,disable:V,bindFramebuffer:oe,drawBuffers:U,useProgram:se,setBlending:G,setMaterial:le,setFlipSided:ue,setCullFace:de,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:K,activeTexture:me,bindTexture:he,unbindTexture:ge,compressedTexImage2D:_e,compressedTexImage3D:q,texImage2D:we,texImage3D:J,pixelStorei:De,getParameter:Ee,updateUBOMapping:ke,uniformBlockBinding:Ae,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:ve,texSubImage3D:ye,compressedTexSubImage2D:be,compressedTexSubImage3D:xe,scissor:Oe,viewport:Y,reset:je}}function Xi(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new p,f=new WeakMap,g=new Set,_,v=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):h(`canvas`)}function T(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=C(n,a));let o=t?C(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function N(n,r,a,o,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;o&&(l=t.get(`EXT_texture_norm16`),l||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),r===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?i:Yt.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function P(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function F(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function ne(e){I(e.target)}function re(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,ne),te(e),ie(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&g.delete(e)}function L(e){e.removeEventListener(`dispose`,re),te(e),ae(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&z(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}function z(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],s.memory.textures--}function ae(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let B=0;function V(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&xe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function H(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[D]:e.REPEAT,[M]:e.CLAMP_TO_EDGE,[be]:e.MIRRORED_REPEAT},ce={[y]:e.NEAREST,[Ot]:e.NEAREST_MIPMAP_NEAREST,[j]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[R]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},W={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function G(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&K(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,W[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=V(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Yt.getPrimaries(Yt.workingColorSpace),r=i.colorSpace===``?null:Yt.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=T(i.image,!1,a.maxTextureSize);t=Se(i,t);let r=o.convert(i.format,i.colorSpace),f=o.convert(i.type),p=N(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);G(c,i);let m,h=i.mipmaps,_=i.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,b=F(i,t);if(i.isDepthTexture)p=P(i.format===E,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&de(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(_){if(y){if(i.layerUpdates.size>0){let t=U(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=U(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),g.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&v){let t=Ce(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(_){if(v){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(i)&&i.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,s){if(i.image.length!==6)return;let c=le(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Yt.getPrimaries(Yt.workingColorSpace),r=i.colorSpace===``?null:Yt.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(i.image[e],!0,a.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=o.convert(i.format,i.colorSpace),_=o.convert(i.type),v=N(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=F(i,h);G(e.TEXTURE_CUBE_MAP,i);let C;if(i.isDepthTexture){if(v=P(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(i)&&i.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=N(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=P(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=N(a.internalFormat,s,l,a.normalized,a.colorSpace);ye(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?H(i.depthTexture,0):oe(i.depthTexture,0);let u=s.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let q=[];function ve(e){return Math.min(a.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Yt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):w(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=B;return e>=a.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),B+=1,e},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(e){B=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=H,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=N(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),G(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),G(c,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),O(o)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),G(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(q.length=0,q.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&q.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,q))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}b.clear(),g.clear()}}function Zi(e,t){function n(n,r=``){let i,a=Yt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Qi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$i=`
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

}`,ea=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let r=new e(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:Qi,fragmentShader:$i,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ta=class extends V{constructor(t,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ea,v={},y=n.getContextAttributes(),b=null,x=null,S=[],C=[],w=new p,T=null,D=null,O=new oe;O.viewport=new ie;let k=new oe;k.viewport=new ie;let A=[O,k],j=new at,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new ee,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new ee,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new ee,S[e]=t),t.getHandSpace()};function P(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){i.removeEventListener(`select`,P),i.removeEventListener(`selectstart`,P),i.removeEventListener(`selectend`,P),i.removeEventListener(`squeeze`,P),i.removeEventListener(`squeezestart`,P),i.removeEventListener(`squeezeend`,P),i.removeEventListener(`end`,F),i.removeEventListener(`inputsourceschange`,te);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}M=null,N=null,_.reset();for(let e in v)delete v[e];if(t.setRenderTarget(b),m=null,f=null,d=null,i=null,x=null,R.stop(),r.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?m:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,n)),d},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(e){if(i=e,i!==null){if(b=t.getRenderTarget(),i.addEventListener(`select`,P),i.addEventListener(`selectstart`,P),i.addEventListener(`selectend`,P),i.addEventListener(`squeeze`,P),i.addEventListener(`squeezestart`,P),i.addEventListener(`squeezeend`,P),i.addEventListener(`end`,F),i.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let e=null,r=null,o=null;y.depth&&(o=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,e=y.stencil?E:Et,r=y.stencil?Pe:W);let s={colorFormat:n.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new rt(f.textureWidth,f.textureHeight,{format:Ge,type:Bt,depthTexture:new we(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,e),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,n,e),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new rt(m.framebufferWidth,m.framebufferHeight,{format:Ge,type:Bt,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),R.setContext(i),R.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(M!==j.near||N!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let r=e.parent,a=j.cameras;ne(j,r);for(let e=0;e<a.length;e++)ne(a[e],r);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),re(e,j,r)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Le*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||m!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let I=null;function L(n,a){if(u=a.getViewerPose(l||o),h=a,u!==null){let n=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let a=!1;n.length!==j.cameras.length&&(j.cameras.length=0,a=!0);for(let e=0;e<n.length;e++){let r=n[e],i=null;if(m!==null)i=m.getViewport(r);else{let n=d.getViewSubImage(f,r);i=n.viewport,e===0&&(t.setRenderTargetTextures(x,n.colorTexture,n.depthStencilTexture),t.setRenderTarget(x))}let o=A[e];o===void 0&&(o=new oe,o.layers.enable(e),o.viewport=new ie,A[e]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(i.x,i.y,i.width,i.height),e===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),a===!0&&j.cameras.push(o)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&g){d=r.getBinding();let e=d.getDepthInformation(n[0]);e&&e.isValid&&e.texture&&_.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&g){t.state.unbindTexture(),d=r.getBinding();for(let t=0;t<n.length;t++){let r=n[t].camera;if(r){let t=v[r];t||(t=new e,v[r]=t);let n=d.getCameraImage(r);t.sourceTexture=n}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,a,l||o)}I&&I(n,a),a.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:a}),h=null}let R=new $t;R.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},na=new T,ra=new g;ra.set(-1,0,0,0,1,0,0,0,1);function ia(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Xt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(na.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ra),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function aa(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var oa=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sa=null;function ca(){return sa===null&&(sa=new k(oa,16,16,pe,ut),sa.name=`DFG_LUT`,sa.minFilter=m,sa.magFilter=m,sa.wrapS=M,sa.wrapT=M,sa.generateMipmaps=!1,sa.needsUpdate=!0),sa}var la=class{constructor(e={}){let{canvas:t=ae(),context:n=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=Bt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=s;let y=_,b=new Set([Ct,ve,Dt]),S=new Set([Bt,W,ue,Pe,c,Ut]),C=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ee=null,te=null,ne=null;this._outputColorSpace=Ft;let re=0,I=0,L=null,R=-1,z=null,B=new ie,V=new ie,oe=null,U=new H(0),se=0,ce=t.width,G=t.height,le=1,de=null,fe=null,pe=new ie(0,0,ce,G),me=new ie(0,0,ce,G),he=!1,ge=new Me,_e=new xt,q=!1,ye=!1,be=new T,xe=new u,Se=new ie,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return L===null?le:1}let J=n;function Ee(e,n){return t.getContext(e,n)}let De,Oe,Y,ke,Ae,je,Ne,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe;try{let e={alpha:!0,depth:i,stencil:a,antialias:l,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,$e,!1),t.addEventListener(`webglcontextrestored`,et,!1),t.addEventListener(`webglcontextcreationerror`,tt,!1),J===null){let t=`webgl2`;if(J=Ee(t,e),J===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ze()}catch(e){throw t.removeEventListener(`webglcontextlost`,$e,!1),t.removeEventListener(`webglcontextrestored`,et,!1),t.removeEventListener(`webglcontextcreationerror`,tt,!1),w(`WebGLRenderer: `+e.message),e}function Ze(){De=new kn(J),De.init(),Je=new Zi(J,De),Oe=new un(J,De,e,Je),Y=new Yi(J,De),Oe.reversedDepthBuffer&&g&&Y.buffers.depth.setReversed(!0),ee=J.createFramebuffer(),te=J.createFramebuffer(),ne=J.createFramebuffer(),ke=new Mn(J),Ae=new ki,je=new Xi(J,De,Y,Ae,Oe,Je,ke),Ne=new On(N),Fe=new en(J),Ye=new cn(J,Fe),Ie=new An(J,Fe,ke,Ye),Le=new Pn(J,Ie,Fe,Ye,ke),Ge=new Nn(J,Oe,je),He=new dn(Ae),Re=new Oi(N,Ne,De,Oe,Ye,He),ze=new ia(N,Ae),Be=new Ni,Ve=new Bi(De),We=new sn(N,Ne,Y,Le,v,f),Ue=new Ji(N,Le,Oe),Xe=new aa(J,ke,Oe,Y),Ke=new ln(J,De,ke),qe=new jn(J,De,ke),ke.programs=Re.programs,N.capabilities=Oe,N.extensions=De,N.properties=Ae,N.renderLists=Be,N.shadowMap=Ue,N.state=Y,N.info=ke}y!==1009&&(M=new In(y,t.width,t.height,l,i,a));let Qe=new ta(N,J);this.xr=Qe,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let e=De.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=De.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(ce,G,!1))},this.getSize=function(e){return e.set(ce,G)},this.setSize=function(e,n,r=!0){Qe.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,G=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,G*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,G=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)w(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(B)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),Y.viewport(B.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),Y.scissor(V.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){Y.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=b.has(t)}if(e){let e=L.texture.type,t=S.has(e),n=We.getClearColor(),r=We.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,J.clearBufferuiv(J.COLOR,0,C)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,J.clearBufferiv(J.COLOR,0,E))}else r|=J.COLOR_BUFFER_BIT}t&&(r|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&J.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,$e,!1),t.removeEventListener(`webglcontextrestored`,et,!1),t.removeEventListener(`webglcontextcreationerror`,tt,!1),We.dispose(),Be.dispose(),Ve.dispose(),je.dispose(),Ae.dispose(),Ne.dispose(),Le.dispose(),Ie.dispose(),Ye.dispose(),Xe.dispose(),Re.dispose(),Qe.dispose(),Qe.removeEventListener(`sessionstart`,lt),Qe.removeEventListener(`sessionend`,dt),ft.stop()};function $e(e){e.preventDefault(),o(`WebGLRenderer: Context Lost.`),P=!0}function et(){o(`WebGLRenderer: Context Restored.`),P=!1;let e=ke.autoReset,t=Ue.enabled,n=Ue.autoUpdate,r=Ue.needsUpdate,i=Ue.type;Ze(),ke.autoReset=e,Ue.enabled=t,Ue.autoUpdate=n,Ue.needsUpdate=r,Ue.type=i}function tt(e){w(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nt(e){let t=e.target;t.removeEventListener(`dispose`,nt),it(t)}function it(e){at(e),Ae.remove(e)}function at(e){let t=Ae.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);Y.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ye.setup(i,r,s,n,c);let h,g=Ke;if(c!==null&&(h=Fe.get(c),g=qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(Y.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(J.LINES)):g.setMode(J.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),Y.setLineWidth(e*Te()),i.isLineSegments?g.setMode(J.LINES):i.isLineLoop?g.setMode(J.LINE_LOOP):g.setMode(J.LINE_STRIP)}else i.isPoints?g.setMode(J.POINTS):i.isSprite&&g.setMode(J.TRIANGLES);if(i.isBatchedMesh){if(De.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=Ae.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(J,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ot(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),q===!0&&He.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yt(e,t,r),e.side=0,e.needsUpdate=!0,yt(e,t,r),e.side=2):yt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=Ve.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),ye=this.localClippingEnabled,q=He.init(this.clippingPlanes,ye),q===!0&&He.setGlobalState(this.clippingPlanes,t),F!==null&&Ue.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ot(o,n,t,e),r.add(o)}else ot(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ae.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}De.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let st=null;function ct(e){st&&st(e)}function lt(){ft.stop()}function dt(){ft.start()}let ft=new $t;ft.setAnimationLoop(ct),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){st=e,Qe.setAnimationLoop(e),e===null?ft.stop():ft.start()},Qe.addEventListener(`sessionstart`,lt),Qe.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){w(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=Qe.enabled===!0&&Qe.isPresenting===!0,i=M!==null&&(L===null||n)&&M.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(t),t=Qe.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),k=Ve.get(e,j.length),k.init(t),k.state.textureUnits=je.getTextureUnits(),j.push(k),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,r,t.reversedDepth),ye=this.localClippingEnabled,q=He.init(this.clippingPlanes,ye),O=Be.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,Qe.enabled===!0&&Qe.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&pt(e,t,-1/0,N.sortObjects)}pt(e,t,0,N.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(de,fe),we=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,we&&We.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),q===!0&&He.beginShadows();let a=k.state.shadowsArray;if(Ue.render(a,e,t),q===!0&&He.endShadows(),(i&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ht(n,r,e,i[t]);we&&We.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mt(O,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),we&&We.render(e),mt(O,e,t)}L!==null&&I===0&&(je.updateMultisampleRenderTarget(L),je.updateRenderTargetMipmap(L)),i&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),Ye.resetDefaultState(),R=-1,z=null,j.pop(),j.length>0?(k=j[j.length-1],je.setTextureUnits(k.state.textureUnits),q===!0&&He.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=Le.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Le.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Se.z,s,t)}}else a.visible&&O.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pt(i[e],t,n,r)}function mt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),q===!0&&He.setGlobalState(N.clippingPlanes,n),r&&Y.viewport(B.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=De.has(`EXT_color_buffer_half_float`)||De.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new rt(1,1,{generateMipmaps:!0,type:e?ut:Bt,minFilter:d,samples:Math.max(4,Oe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],o=r.viewport||B;i.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(i),N.getClearColor(U),se=N.getClearAlpha(),se<1&&N.setClearColor(0xffffff,.5),N.clear(),we&&We.render(n);let u=N.toneMapping;N.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),q===!0&&He.setGlobalState(N.clippingPlanes,r),gt(e,n,r),je.updateMultisampleRenderTarget(i),je.updateRenderTargetMipmap(i),De.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(je.updateMultisampleRenderTarget(i),je.updateRenderTargetMipmap(i))}N.setRenderTarget(s,c,l),N.setClearColor(U,se),f!==void 0&&(r.viewport=f),N.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function vt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yt(e,t,n){t.isScene!==!0&&(t=Ce);let r=Ae.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ne.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Re.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=Re.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=He.uniform),wt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bt(e,t,n,r,i){let a=Ae.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function St(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Gr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=Ae.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Ce),je.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Yt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ne.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ae.get(r),y=k.state.lights;if(q===!0&&(ye===!0||e!==z)){let t=e===z&&r.id===R;He.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==He.numPlanes||v.numIntersection!==He.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?bt(r,t,i,s,h):yt(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(Y.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==R&&(R=r.id,w=!0),C||z!==e){Y.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(J,`projectionMatrix`,e.projectionMatrix),E.setValue(J,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(J,xe.setFromMatrixPosition(e.matrixWorld)),Oe.logarithmicDepthBuffer&&E.setValue(J,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(J,`isOrthographic`,e.isOrthographicCamera===!0),z!==e&&(z=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(J,`sunShadowMap`,y.state.sunShadowMap,je),y.state.directionalShadowMap.length>0&&E.setValue(J,`directionalShadowMap`,y.state.directionalShadowMap,je),y.state.spotShadowMap.length>0&&E.setValue(J,`spotShadowMap`,y.state.spotShadowMap,je),y.state.pointShadowMap.length>0&&E.setValue(J,`pointShadowMap`,y.state.pointShadowMap,je)),i.isSkinnedMesh){E.setOptional(J,i,`bindMatrix`),E.setOptional(J,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(J,`boneTexture`,e.boneTexture,je))}i.isBatchedMesh&&(E.setOptional(J,i,`batchingTexture`),E.setValue(J,`batchingTexture`,i._matricesTexture,je),E.setOptional(J,i,`batchingIdTexture`),E.setValue(J,`batchingIdTexture`,i._indirectTexture,je),E.setOptional(J,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(J,`batchingColorTexture`,i._colorsTexture,je));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ge.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(J,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ca()),w){if(E.setValue(J,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Et(O,T),a&&r.fog===!0&&ze.refreshFogUniforms(O,a),ze.refreshMaterialUniforms(O,r,le,G,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Gr.upload(J,St(v),O,je)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Gr.upload(J,St(v),O,je),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(J,`center`,i.center),E.setValue(J,`modelViewMatrix`,i.modelViewMatrix),E.setValue(J,`normalMatrix`,i.normalMatrix),E.setValue(J,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Xe.update(n,S),Xe.bind(n,S)}}return S}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=Ae.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ae.get(e.texture).__webglTexture=t,Ae.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ae.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,re=t,I=n;let r=null,i=!1,a=!1;if(e){let o=Ae.get(e);if(o.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(J.FRAMEBUFFER,o.__webglFramebuffer),B.copy(e.viewport),V.copy(e.scissor),oe=e.scissorTest,Y.viewport(B),Y.scissor(V),Y.setScissorTest(oe),R=-1;return}if(o.__webglFramebuffer===void 0)je.setupRenderTarget(e);else if(o.__hasExternalTextures)je.rebindTextures(e,Ae.get(e.texture).__webglTexture,Ae.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ae.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);je.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ae.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&je.useMultisampledRTT(e)===!1?Ae.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,B.copy(e.viewport),V.copy(e.scissor),oe=e.scissorTest}else B.copy(pe).multiplyScalar(le).floor(),V.copy(me).multiplyScalar(le).floor(),oe=he;if(n!==0&&(r=ee),Y.bindFramebuffer(J.FRAMEBUFFER,r)&&Y.drawBuffers(e,r),Y.viewport(B),Y.scissor(V),Y.setScissorTest(oe),i){let r=Ae.get(e.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ae.get(e.textures[t]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ae.get(e.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,t.__webglTexture,n)}R=-1};function kt(e){let t=Ae.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Oe.textureFormatReadable(e.format),t.__typeReadable=Oe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ae.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){Y.bindFramebuffer(J.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&J.readPixels(t,n,r,i,Je.convert(c),Je.convert(l),a)}finally{let e=L===null?null:Ae.get(L).__webglFramebuffer;Y.bindFramebuffer(J.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ae.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){Y.bindFramebuffer(J.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,f),J.bufferData(J.PIXEL_PACK_BUFFER,a.byteLength,J.STREAM_READ),J.readPixels(t,n,r,i,Je.convert(l),Je.convert(u),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let p=L===null?null:Ae.get(L).__webglFramebuffer;Y.bindFramebuffer(J.FRAMEBUFFER,p);let m=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await x(J,m,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,f),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,a),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(f),J.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;je.setTexture2D(e,0),J.copyTexSubImage2D(J.TEXTURE_2D,n,0,0,o,s,i,a),Y.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Je.convert(t.format),_=Je.convert(t.type),v;t.isData3DTexture?(je.setTexture3D(t,0),v=J.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(je.setTexture2DArray(t,0),v=J.TEXTURE_2D_ARRAY):(je.setTexture2D(t,0),v=J.TEXTURE_2D),Y.activeTexture(J.TEXTURE0),Y.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,t.flipY),Y.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),Y.pixelStorei(J.UNPACK_ALIGNMENT,t.unpackAlignment);let y=Y.getParameter(J.UNPACK_ROW_LENGTH),b=Y.getParameter(J.UNPACK_IMAGE_HEIGHT),x=Y.getParameter(J.UNPACK_SKIP_PIXELS),S=Y.getParameter(J.UNPACK_SKIP_ROWS),C=Y.getParameter(J.UNPACK_SKIP_IMAGES);Y.pixelStorei(J.UNPACK_ROW_LENGTH,h.width),Y.pixelStorei(J.UNPACK_IMAGE_HEIGHT,h.height),Y.pixelStorei(J.UNPACK_SKIP_PIXELS,l),Y.pixelStorei(J.UNPACK_SKIP_ROWS,u),Y.pixelStorei(J.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ae.get(e),r=Ae.get(t),h=Ae.get(n.__renderTarget),g=Ae.get(r.__renderTarget);Y.bindFramebuffer(J.READ_FRAMEBUFFER,h.__webglFramebuffer),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ae.get(e).__webglTexture,i,d+n),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ae.get(t).__webglTexture,a,m+n)),J.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,J.DEPTH_BUFFER_BIT,J.NEAREST);Y.bindFramebuffer(J.READ_FRAMEBUFFER,null),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ae.has(e)){let n=Ae.get(e),r=Ae.get(t);Y.bindFramebuffer(J.READ_FRAMEBUFFER,te),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,n.__webglTexture,i),T?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,r.__webglTexture,a),i===0?T?J.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):J.copyTexSubImage2D(v,a,f,p,l,u,o,s):J.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,J.COLOR_BUFFER_BIT,J.NEAREST);Y.bindFramebuffer(J.READ_FRAMEBUFFER,null),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?J.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?J.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):J.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):J.texSubImage2D(J.TEXTURE_2D,a,f,p,o,s,g,_,h);Y.pixelStorei(J.UNPACK_ROW_LENGTH,y),Y.pixelStorei(J.UNPACK_IMAGE_HEIGHT,b),Y.pixelStorei(J.UNPACK_SKIP_PIXELS,x),Y.pixelStorei(J.UNPACK_SKIP_ROWS,S),Y.pixelStorei(J.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&J.generateMipmap(v),Y.unbindTexture()},this.initRenderTarget=function(e){Ae.get(e).__webglFramebuffer===void 0&&je.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?je.setTextureCube(e,0):e.isData3DTexture?je.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?je.setTexture2DArray(e,0):je.setTexture2D(e,0),Y.unbindTexture()},this.resetState=function(){re=0,I=0,L=null,Y.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}},ua=new URL(`bark-n-n9Ge0UFl.webp`,import.meta.url).href,da=new URL(`bark-eYZfKNOh.webp`,import.meta.url).href,fa=new URL(`cumulus-HBm_ZZOR.webp`,import.meta.url).href,pa=new URL(`detail-DdmRSdVz.webp`,import.meta.url).href,ma=new URL(`env-CwgK2B60.webp`,import.meta.url).href,ha=new URL(`facade-m-DL5udF8y.webp`,import.meta.url).href,ga=new URL(`facade-n-QIzLe2I7.webp`,import.meta.url).href,_a=new URL(`facade-Dj5FoTZL.webp`,import.meta.url).href,va=new URL(`sand-DmWvCWXB.webp`,import.meta.url).href,ya=new URL(`sky-DT482un8.webp`,import.meta.url).href,ba=new URL(`veg-BTPKXa1_.webp`,import.meta.url).href,xa=new URL(`water-BthntCWC.webp`,import.meta.url).href;function Sa(e){let t=new Map,n=new Map,r=e.clone();return Ca(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Ca(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Ca(e.children[r],t.children[r],n)}var wa=class extends it{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ja(e)}),this.register(function(e){return new Ma(e)}),this.register(function(e){return new Na(e)}),this.register(function(e){return new Ha(e)}),this.register(function(e){return new Ua(e)}),this.register(function(e){return new Wa(e)}),this.register(function(e){return new Fa(e)}),this.register(function(e){return new Ia(e)}),this.register(function(e){return new La(e)}),this.register(function(e){return new Ra(e)}),this.register(function(e){return new Aa(e)}),this.register(function(e){return new za(e)}),this.register(function(e){return new Pa(e)}),this.register(function(e){return new Va(e)}),this.register(function(e){return new Ba(e)}),this.register(function(e){return new Oa(e)}),this.register(function(e){return new Ga(e,Da.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ga(e,Da.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ka(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=te.extractUrlBase(e);a=te.resolveURL(t,this.path)}else a=te.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new It(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===qa){try{a[Da.KHR_BINARY_GLTF]=new Xa(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Da.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Co(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Da.KHR_MATERIALS_UNLIT:a[t]=new ka;break;case Da.KHR_DRACO_MESH_COMPRESSION:a[t]=new Za(i,this.dracoLoader);break;case Da.KHR_TEXTURE_TRANSFORM:a[t]=new Qa;break;case Da.KHR_MESH_QUANTIZATION:a[t]=new $a;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Ta(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Ea(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Da={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Oa=class{constructor(e){this.parser=e,this.name=Da.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new H(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],st);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new xe(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Pt(s),o.distance=c;break;case`spot`:o=new Ke(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),ho(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ka=class{constructor(){this.name=Da.KHR_MATERIALS_UNLIT}getMaterialType(){return se}extendParams(e,t,n){let r=[];e.color=new H(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],st),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ft))}return Promise.all(r)}},Aa=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ja=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new p(e,e)}return Promise.all(r)}},Ma=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Na=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Pa=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Fa=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],st)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Ia=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},La=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(i[0],i[1],i[2],st),Promise.all(r)}},Ra=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_IOR}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},za=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(i[0],i[1],i[2],st),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ft)),Promise.all(r)}},Ba=class{constructor(e){this.parser=e,this.name=Da.EXT_MATERIALS_BUMP}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Va=class{constructor(e){this.parser=e,this.name=Da.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ea(this.parser,e,this.name)===null?null:S}extendMaterialParams(e,t){let n=Ea(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ha=class{constructor(e){this.parser=e,this.name=Da.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Ua=class{constructor(e){this.parser=e,this.name=Da.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Wa=class{constructor(e){this.parser=e,this.name=Da.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ga=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ka=class{constructor(e){this.name=Da.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==ro.TRIANGLES&&e.mode!==ro.TRIANGLE_STRIP&&e.mode!==ro.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new T,n=new u,a=new je,s=new u(1,1,1),c=new pt(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new qe(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new z,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new qe(t.array,t.itemSize,t.normalized))}J.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},qa=`glTF`,Ja=12,Ya={JSON:0x4e4f534a,BIN:5130562},Xa=class{constructor(e){this.name=Da.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qa)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Ja,i=new DataView(e,Ja),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Ya.JSON){let r=new Uint8Array(e,Ja+a,t);this.content=n.decode(r)}else if(r===Ya.BIN){let n=Ja+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Za=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Da.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=co[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=co[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=io[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,st,n)})})}},Qa=class{constructor(){this.name=Da.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$a=class{constructor(){this.name=Da.KHR_MESH_QUANTIZATION}},eo=class extends Vt{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},to=new je,no=class extends eo{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return to.fromArray(i).normalize().toArray(i),i}},ro={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ao={9728:y,9729:m,9984:Ot,9985:R,9986:j,9987:d},oo={33071:M,33648:be,10497:D},so={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},co={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},lo={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},uo={CUBICSPLINE:void 0,LINEAR:Fe,STEP:Jt},fo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function po(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new me({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function mo(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function ho(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function go(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function _o(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function vo(e){let t,n=e.extensions&&e.extensions[Da.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+yo(n.attributes):e.indices+`:`+yo(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+yo(e.targets[n]);return t}function yo(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function bo(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function xo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var So=new T,Co=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ta,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ft(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new He(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new It(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return mo(i,a,r),ho(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Da.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(te.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=so[r.type],t=io[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ne(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=so[r.type],o=io[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ye(f,u/s),t.cache.add(n,c)),p=new ke(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ne(f,a,d);if(r.sparse!==void 0){let t=so.SCALAR,n=io[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ne(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=ao[n.magFilter]||1006,t.minFilter=ao[n.minFilter]||1008,t.wrapS=oo[n.wrapS]||1e3,t.wrapT=oo[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new wt(e);t.needsUpdate=!0,n(t)}),t.load(te.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),ho(e,a),e.userData.mimeType=a.mimeType||xo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Da.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Da.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Da.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new At,I.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new l,I.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return me}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Da.KHR_MATERIALS_UNLIT]){let e=r[Da.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new H(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],st),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ft)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||fo.OPAQUE;if(l===fo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===fo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==se&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new p(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==se&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==se){let e=i.emissiveFactor;o.emissive=new H().setRGB(e[0],e[1],e[2],st)}return i.emissiveTexture!==void 0&&a!==se&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ft)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),ho(n,i),t.associations.set(n,{materials:e}),i.extensions&&mo(r,n,i),n})}createUniqueName(e){let t=$e.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Da.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return To(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=vo(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Da.KHR_DRACO_MESH_COMPRESSION]?i(o):To(new z,o,t),o.mode===ro.TRIANGLE_STRIP?e=e.then(e=>f(e,1)):o.mode===ro.TRIANGLE_FAN&&(e=e.then(e=>f(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?po(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===ro.TRIANGLES||u.mode===ro.TRIANGLE_STRIP||u.mode===ro.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new lt(l,f):new P(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===ro.LINES)d=new de(l,f);else if(u.mode===ro.LINE_STRIP)d=new G(l,f);else if(u.mode===ro.LINE_LOOP)d=new Wt(l,f);else if(u.mode===ro.POINTS)d=new ht(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&_o(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),ho(d,i),u.extensions&&mo(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&mo(r,c[0],i),c[0];let l=new ze;i.extensions&&mo(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new oe(B.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new De(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ho(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new T;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Re(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new L(i,void 0,l);return ho(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,So)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new u().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,r=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],o=a.name?i.createUniqueName(a.name):``,s=[],c=i._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return c&&s.push(c),a.camera!==void 0&&s.push(i.getDependency(`camera`,a.camera).then(function(e){return i._getNodeRef(i.cameraCache,a.camera,e)})),i._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){s.push(e)}),this.nodeCache[e]=Promise.all(s).then(function(t){let s;if(s=a.isBone===!0?new n:t.length>1?new ze:t.length===1?t[0]:new J,s!==t[0])for(let e=0,n=t.length;e<n;e++)s.add(t[e]);if(a.name&&(s.userData.name=a.name,s.name=o),ho(s,a),a.extensions&&mo(r,s,a),a.matrix!==void 0){let e=new T;e.fromArray(a.matrix),s.applyMatrix4(e)}else a.translation!==void 0&&s.position.fromArray(a.translation),a.rotation!==void 0&&s.quaternion.fromArray(a.rotation),a.scale!==void 0&&s.scale.fromArray(a.scale);if(!i.associations.has(s))i.associations.set(s,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){let e=i.associations.get(s);i.associations.set(s,{...e})}return i.associations.get(s).nodes=e,s}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ze;n.name&&(i.name=r.createUniqueName(n.name)),ho(i,n),n.extensions&&mo(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Sa(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof I||e instanceof wt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}lo[i.path]===lo.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(lo[i.path]){case lo.weights:l=O;break;case lo.rotation:l=yt;break;case lo.translation:case lo.scale:l=ot;break;default:l=n.itemSize===1?O:ot}let u=r.interpolation===void 0?Fe:uo[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+lo[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=bo(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof yt?no:eo)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wo(e,t,n){let r=t.attributes,i=new nt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new u(t[0],t[1],t[2]),new u(a[0],a[1],a[2])),e.normalized){let t=bo(io[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new u,t=new u;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=bo(io[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Lt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function To(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=co[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Yt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),ho(e,t),wo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:go(e,t.targets,n)})}function Eo(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function Do(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var Oo={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},ko={duration:.5,overwrite:!1,delay:0},Ao,jo,Mo,No=1e8,Po=1/No,Fo=Math.PI*2,Io=Fo/4,Lo=0,Ro=Math.sqrt,zo=Math.cos,Bo=Math.sin,Vo=function(e){return typeof e==`string`},Ho=function(e){return typeof e==`function`},Uo=function(e){return typeof e==`number`},Wo=function(e){return e===void 0},Go=function(e){return typeof e==`object`},Ko=function(e){return e!==!1},qo=function(){return typeof window<`u`},Jo=function(e){return Ho(e)||Vo(e)},Yo=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Xo=Array.isArray,Zo=/random\([^)]+\)/g,Qo=/,\s*/g,$o=/(?:-?\.?\d|\.)+/gi,es=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ts=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ns=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,rs=/[+-]=-?[.\d]+/,is=/[^,'"\[\]\s]+/gi,as=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,os,ss,cs,ls,us={},ds={},fs,ps=function(e){return(ds=Gs(e,us))&&uu},ms=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},hs=function(e,t){return!t&&console.warn(e)},gs=function(e,t){return e&&(us[e]=t)&&ds&&(ds[e]=t)||us},_s=function(){return 0},vs={suppressEvents:!0,isStart:!0,kill:!1},ys={suppressEvents:!0,kill:!1},bs={suppressEvents:!0},xs={},Ss=[],Cs={},ws,Ts={},Es={},Ds=30,Os=[],ks=``,As=function(e){var t=e[0],n,r;if(Go(t)||Ho(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Os.length;r--&&!Os[r].targetTest(t););n=Os[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new bl(e[r],n)))||e.splice(r,1);return e},js=function(e){return e._gsap||As(Oc(e))[0]._gsap},Ms=function(e,t,n){return(n=e[t])&&Ho(n)?e[t]():Wo(n)&&e.getAttribute&&e.getAttribute(t)||n},Ns=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Ps=function(e){return Math.round(e*1e5)/1e5||0},Fs=function(e){return Math.round(e*1e7)/1e7||0},Is=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Ls=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Rs=function(){var e=Ss.length,t=Ss.slice(0),n,r;for(Cs={},Ss.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},zs=function(e){return!!(e._initted||e._startAt||e.add)},Bs=function(e,t,n,r){Ss.length&&!jo&&Rs(),e.render(t,n,r||!!(jo&&t<0&&zs(e))),Ss.length&&!jo&&Rs()},Vs=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(is).length<2?t:Vo(e)?e.trim():e},Hs=function(e){return e},Us=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Ws=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Gs=function(e,t){for(var n in t)e[n]=t[n];return e},Ks=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Go(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},qs=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Js=function(e){var t=e.parent||os,n=e.keyframes?Ws(Xo(e.keyframes)):Us;if(Ko(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ys=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Xs=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Zs=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Qs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},$s=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ec=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},tc=function(e,t,n,r){return e._startAt&&(jo?e._startAt.revert(ys):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},nc=function e(t){return!t||t._ts&&e(t.parent)},rc=function(e){return e._repeat?ic(e._tTime,e=e.duration()+e._rDelay)*e:0},ic=function(e,t){var n=Math.floor(e=Fs(e/t));return e&&n===e?n-1:n},ac=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},oc=function(e){return e._end=Fs(e._start+(e._tDur/Math.abs(e._ts||e._rts||Po)||0))},sc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Fs(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),oc(e),n._dirty||$s(n,e)),e},cc=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ac(e.rawTime(),t),(!t._dur||Sc(0,t.totalDuration(),n)-t._tTime>Po)&&t.render(n,!0)),$s(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Po}},lc=function(e,t,n,r){return t.parent&&Qs(t),t._start=Fs((Uo(n)?n:!n&&pc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==os?yc(e,n,t):e._time)+t._delay),t._end=Fs(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Xs(e,t,`_first`,`_last`,e._sort?`_start`:0),pc(t)||(e._recent=t),r||cc(e,t),e._ts<0&&sc(e,e._tTime),e},uc=function(e,t){return(us.ScrollTrigger||ms(`scrollTrigger`,t))&&us.ScrollTrigger.create(t,e)},dc=function(e,t,n,r,i){if(kl(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!jo&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ws!==ol.frame)return Ss.push(e),e._lazy=[i,r],1},fc=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},pc=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},mc=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&fc(e)&&(e._initted||!pc(e))||(e._ts<0||e._dp._ts<0)&&!pc(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=Sc(0,e._tDur,t),l=ic(s,o),e._yoyo&&l&1&&(a=1-a),l!==ic(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||jo||r||e._zTime===Po||!t&&e._zTime){if(!e._initted&&dc(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?Po:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&tc(e,t,n,!0),e._onUpdate&&!n&&Gc(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Gc(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Qs(e,1),!n&&!jo&&(Gc(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},hc=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},gc=function(e,t,n,r){var i=e._repeat,a=Fs(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Fs(a*(i+1)+e._rDelay*i):a,o>0&&!r&&sc(e,e._tTime=e._tDur*o),e.parent&&oc(e),n||$s(e.parent,e),e},_c=function(e){return e instanceof Sl?$s(e):gc(e,e._dur)},vc={_start:0,endTime:_s,totalDuration:_s},yc=function e(t,n,r){var i=t.labels,a=t._recent||vc,o=t.duration()>=No?a.endTime(!1):t._dur,s,c,l;return Vo(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Xo(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},bc=function(e,t,n){var r=Uo(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Ko(s.vars.inherit)&&s.parent;a.immediateRender=Ko(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Il(t[0],a,t[i+1])},xc=function(e,t){return e||e===0?t(e):t},Sc=function(e,t,n){return n<e?e:n>t?t:n},Cc=function(e,t){return!Vo(e)||!(t=as.exec(e))?``:t[1]},wc=function(e,t,n){return xc(n,function(n){return Sc(e,t,n)})},Tc=[].slice,Ec=function(e,t){return e&&Go(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Go(e[0]))&&!e.nodeType&&e!==ss},Dc=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Vo(e)&&!t||Ec(e,1)?(r=n).push.apply(r,Oc(e)):n.push(e)})||n},Oc=function(e,t,n){return Mo&&!t&&Mo.selector?Mo.selector(e):Vo(e)&&!n&&(cs||!sl())?Tc.call((t||ls).querySelectorAll(e),0):Xo(e)?Dc(e,n):Ec(e)?Tc.call(e,0):e?[e]:[]},kc=function(e){return e=Oc(e)[0]||hs(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Oc(t,n.querySelectorAll?n:n===e?hs(`Invalid scope`)||ls.createElement(`div`):e)}},Ac=function(e){return e.sort(function(){return .5-Math.random()})},jc=function(e){if(Ho(e))return e;var t=Go(e)?e:{each:e},n=hl(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Vo(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,No])[1],!S){for(b=-No;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===No?0:s?f*u/S-.5:r/S|0,b=0,x=No,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):Ro(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&Ac(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=Cc(t.amount||t.each)||0,n=n&&f<0?ml(n):n}return f=(p[e]-p.min)/p.max||0,Fs(p.b+(n?n(f):f)*p.v)+p.u}},Mc=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Fs(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Uo(n)?0:Cc(n))}},Nc=function(e,t){var n=Xo(e),r,i;return!n&&Go(e)&&(r=n=e.radius||No,e.values?(e=Oc(e.values),(i=!Uo(e[0]))&&(r*=r)):e=Mc(e.increment)),xc(t,n?Ho(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=No,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Uo(t)?s:s+Cc(t)}:Mc(e))},Pc=function(e,t,n,r){return xc(Xo(e)?!t:n===!0?!!(n=0):!r,function(){return Xo(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Fc=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Ic=function(e,t){return function(n){return e(parseFloat(n))+(t||Cc(n))}},Lc=function(e,t,n){return Hc(e,t,0,1,n)},Rc=function(e,t,n){return xc(n,function(n){return e[~~t(n)]})},zc=function e(t,n,r){var i=n-t;return Xo(t)?Rc(t,e(0,t.length),n):xc(r,function(e){return(i+(e-t)%i)%i+t})},Bc=function e(t,n,r){var i=n-t,a=i*2;return Xo(t)?Rc(t,e(0,t.length-1),n):xc(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Vc=function(e){return e.replace(Zo,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Qo);return Pc(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Hc=function(e,t,n,r,i){var a=t-e,o=r-n;return xc(i,function(t){return n+((t-e)/a*o||0)})},Uc=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Vo(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Xo(t)&&!Xo(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Gs(Xo(t)?[]:{},t));if(!u){for(c in n)wl.call(s,t,c,`get`,n[c]);a=function(e){return Gl(e,s)||(o?t.p:t)}}}return xc(r,a)},Wc=function(e,t,n){var r=e.labels,i=No,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Gc=function(e,t,n){var r=e.vars,i=r[t],a=Mo,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&Ss.length&&Rs(),o&&(Mo=o),l=s?i.apply(c,s):i.call(c),Mo=a,l},Kc=function(e){return Qs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!jo),e.progress()<1&&Gc(e,`onInterrupt`),e},qc,Jc=[],Yc=function(e){if(e){if(e=!e.name&&e.default||e,qo()||e.headless){var t=e.name,n=Ho(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:_s,render:Gl,add:wl,kill:ql,modifier:Kl,rawVars:0},a={targetTest:0,get:0,getSetter:Vl,aliases:{},register:0};if(sl(),e!==r){if(Ts[t])return;Us(r,Us(qs(e,i),a)),Gs(r.prototype,Gs(i,qs(e,a))),Ts[r.prop=t]=r,e.targetTest&&(Os.push(r),xs[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}gs(t,r),e.register&&e.register(uu,r,Xl)}else Jc.push(e)}},Xc=255,Zc={aqua:[0,Xc,Xc],lime:[0,Xc,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Xc],navy:[0,0,128],white:[Xc,Xc,Xc],olive:[128,128,0],yellow:[Xc,Xc,0],orange:[Xc,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Xc,0,0],pink:[Xc,192,203],cyan:[0,Xc,Xc],transparent:[Xc,Xc,Xc,0]},Qc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Xc+.5|0},$c=function(e,t,n){var r=e?Uo(e)?[e>>16,e>>8&Xc,e&Xc]:0:Zc.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Zc[e])r=Zc[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Xc,r&Xc,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Xc,e&Xc]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match($o),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Qc(s+1/3,i,a),r[1]=Qc(s,i,a),r[2]=Qc(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(es),n&&r.length<4&&(r[3]=1),r}else r=e.match($o)||Zc.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Xc,a=r[1]/Xc,o=r[2]/Xc,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},el=function(e){var t=[],n=[],r=-1;return e.split(nl).forEach(function(e){var i=e.match(ts)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},tl=function(e,t,n){var r=``,i=(e+r).match(nl),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=$c(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=el(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(nl,`1`).split(ts),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(nl),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},nl=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Zc)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),rl=/hsl[a]?\(/,il=function(e){var t=e.join(` `),n;if(nl.lastIndex=0,nl.test(t))return n=rl.test(t),e[1]=tl(e[1],n),e[0]=tl(e[0],n,el(e[1])),!0},al,ol=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){fs&&(!cs&&qo()&&(ss=cs=window,ls=ss.document||{},us.gsap=uu,(ss.gsapVersions||(ss.gsapVersions=[])).push(uu.version),ps(ds||ss.GreenSockGlobals||!ss.gsap&&ss||{}),Jc.forEach(Yc)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},al=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),al=0,l=_s},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),sl(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),sl=function(){return!al&&ol.wake()},cl={},ll=/^[\d.\-M][\d.\-,\s]/,ul=/["']/g,dl=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(ul,``).trim():+c,r=s.substr(o+1).trim();return t},fl=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},pl=function(e){var t=(e+``).split(`(`),n=cl[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[dl(t[1])]:fl(e).split(`,`).map(Vs)):cl._CE&&ll.test(e)?cl._CE(``,e):n},ml=function(e){return function(t){return 1-e(1-t)}},hl=function(e,t){return e&&(Ho(e)?e:cl[e]||pl(e))||t},gl=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Ns(e,function(e){for(var t in cl[e]=us[e]=i,cl[a=e.toLowerCase()]=n,i)cl[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=cl[e+`.`+t]=i[t]}),i},_l=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},vl=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Fo*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Bo((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:_l(s);return a=Fo/a,c.config=function(n,r){return e(t,n,r)},c},yl=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:_l(r);return i.config=function(n){return e(t,n)},i};Ns(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;gl(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),cl.Linear.easeNone=cl.none=cl.Linear.easeIn,gl(`Elastic`,vl(`in`),vl(`out`),vl()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};gl(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),gl(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),gl(`Circ`,function(e){return-(Ro(1-e*e)-1)}),gl(`Sine`,function(e){return e===1?1:-zo(e*Io)+1}),gl(`Back`,yl(`in`),yl(`out`),yl()),cl.SteppedEase=cl.steps=us.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-Po;return function(e){return((r*Sc(0,a,e)|0)+i)*n}}},ko.ease=cl[`quad.out`],Ns(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return ks+=e+`,`+e+`Params,`});var bl=function(e,t){this.id=Lo++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ms,this.set=t?t.getSetter:Vl},xl=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,gc(this,+e.duration,1,1),this.data=e.data,Mo&&(this._ctx=Mo,Mo.data.push(this)),al||ol.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,gc(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(sl(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(sc(this,e),!n._dp||n.parent||cc(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&lc(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===Po||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Bs(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+rc(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+rc(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?ic(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-Po?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?ac(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-Po?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(Sc(-Math.abs(this._delay),i,n),t!==!1),oc(this),ec(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{sl(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==Po,r;if(n)for(this._tTime-=Po,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+Po){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Fs(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&lc(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Ko(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ac(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=bs);var t=jo;return jo=e,zs(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),jo=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,_c(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,_c(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(yc(this,e),Ko(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Ko(t)),this._dur||(this._zTime=-Po),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-Po:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Po,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-Po)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Ho(e)?e:Hs,a=function(){var e=t.then;t.then=null,n&&n(),Ho(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Kc(this)},e}();Us(xl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Po,_prom:0,_ps:!1,_rts:1});var Sl=function(e){Do(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Ko(t.sortChildren),os&&lc(t.parent||os,Eo(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&uc(Eo(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return bc(0,arguments,this),this},n.from=function(e,t,n){return bc(1,arguments,this),this},n.fromTo=function(e,t,n,r){return bc(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Js(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Il(e,t,yc(this,n),1),this},n.call=function(e,t,n){return lc(this,Il.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Il(e,n,yc(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Js(n).immediateRender=Ko(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Js(r).immediateRender=Ko(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Fs(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==os&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Fs(o%f),o===i?(d=this._repeat,c=a):(_=Fs(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=ic(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Fs(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Gc(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=hc(this,Fs(r),Fs(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Gc(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-Po);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||jo&&zs(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-Po:Po);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-Po)._zTime=c>=r?1:-1,this._ts))return this._start=g,oc(this),this.render(e,t,n);this._onUpdate&&!t&&Gc(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Qs(this,1),t||e<0&&!r||!o&&!r&&i||(Gc(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Uo(t)||(t=yc(this,t,e)),!(e instanceof xl)){if(Xo(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Vo(e))return this.addLabel(e,t);if(Ho(e))e=Il.delayedCall(0,e);else return this}return this===e?this:lc(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-No);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Il?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Vo(e)?this.removeLabel(e):Ho(e)?this.killTweensOf(e):(e.parent===this&&Zs(this,e),e===this._recent&&(this._recent=this._last),$s(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Fs(ol.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=yc(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Il.delayedCall(0,t||_s,n);return r.data=`isPause`,this._hasPause=1,lc(this,r,yc(this,e))},n.removePause=function(e){var t=this._first;for(e=yc(this,e);t;)t._start===e&&t.data===`isPause`&&Qs(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)Dl!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Oc(e),i=this._first,a=Uo(t),o;i;)i instanceof Il?Ls(i._targets,r)&&(a?(!Dl||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=yc(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Il.to(n,Us({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||Po,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&gc(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Us({startAt:{time:yc(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Wc(this,yc(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Wc(this,yc(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+Po)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Fs(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return $s(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),$s(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=No,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,lc(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Fs(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;gc(n,n===os&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(os._ts&&(Bs(os,ac(e,os)),ws=ol.frame),ol.frame>=Ds){Ds+=Oo.autoSleep||120;var t=os._first;if((!t||!t._ts)&&Oo.autoSleep&&ol._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||ol.sleep()}}},t}(xl);Us(Sl.prototype,{_lock:0,_hasPause:0,_forcing:0});var Cl=function(e,t,n,r,i,a,o){var s=new Xl(this._pt,e,t,0,1,Wl,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Vc(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(ns)||[];u=ns.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Is(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=ns.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(rs.test(r)||g)&&(s.e=0),this._pt=s,s},wl=function(e,t,n,r,i,a,o,s,c,l){Ho(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Ho(u)?c?e[t.indexOf(`set`)||!Ho(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Ho(u)?c?zl:Rl:Ll,p;if(Vo(r)&&(~r.indexOf(`random(`)&&(r=Vc(r)),r.charAt(1)===`=`&&(p=Is(d,r)+(Cc(d)||0),(p||p===0)&&(r=p))),!l||d!==r||Ol)return!isNaN(d*r)&&r!==``?(p=new Xl(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Ul:Hl,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&ms(t,r),Cl.call(this,e,t,d,r,f,s||Oo.stringFilter,c))},Tl=function(e,t,n,r,i){if(Ho(e)&&(e=Nl(e,i,t,n,r)),!Go(e)||e.style&&e.nodeType||Xo(e)||Yo(e))return Vo(e)?Nl(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=Nl(e[o],i,t,n,r);return a},El=function(e,t,n,r,i,a){var o,s,c,l;if(Ts[e]&&(o=new Ts[e]).init(i,o.rawVars?t[e]:Tl(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Xl(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==qc))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},Dl,Ol,kl=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!Ao,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=hl(a,ko.ease),t._rEase=x&&(hl(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?js(g[0]).harness:0,N=k&&i[k.prop],S=qs(i,xs),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?ys:vs),h._lazy=0),o){if(Qs(t._startAt=Il.set(g,Us({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Ko(c),startAt:null,delay:0,onUpdate:l&&function(){return Gc(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(jo||!s&&!p)&&t._startAt.revert(ys),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Us({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Ko(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),Qs(t._startAt=Il.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(jo?t._startAt.revert(ys):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,Po,Po);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Ko(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||As(g)[C]._gsap,t._ptLookup[C]=j={},Cs[O.id]&&Ss.length&&Rs(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Xl(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)Ts[w]&&(A=El(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=wl.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(Dl=t,os.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,Dl=0),t._pt&&c&&(Cs[O.id]=1)}D&&Yl(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(No,!0,!0)},Al=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Ol=1,e.vars[t]=`+=0`,kl(e,o),Ol=0,s?hs(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Ps(n)+Cc(u.e)),u.b&&(u.b=l.s+Cc(u.b))},jl=function(e,t){var n=e[0]?js(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Gs({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Ml=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Xo(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},Nl=function(e,t,n,r,i){return Ho(e)?e.call(t,n,r,i):Vo(e)&&~e.indexOf(`random(`)?Vc(e):e},Pl=ks+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Fl={};Ns(Pl+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Fl[e]=1}),Pl=Pl.split(`,`);var Il=function(e){Do(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Js(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||os,g=(Xo(t)||Yo(t)?Uo(t[0]):`length`in n)?[t]:Oc(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?As(g):hs(`GSAP target `+t+` not found. https://gsap.com`,!Oo.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Jo(s)||Jo(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Sl({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=Eo(a),_._start=0,u||Jo(s)||Jo(c)){if(b=g.length,C=u&&jc(u),Go(u))for(x in u)~Pl.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=qs(n,Fl),y.stagger=0,T&&(y.easeReverse=T),w&&Gs(y,w),S=g[v],y.duration=+Nl(s,Eo(a),v,S,g),y.delay=(+Nl(c,Eo(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=cl.none;_.duration()?s=c=0:a.timeline=0}else if(f){Js(Us(_.vars.defaults,{ease:`none`})),_._ease=hl(f.ease||n.ease||`none`);var E=0,D,O,k;if(Xo(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||Ml(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!Ao&&(Dl=Eo(a),os.killTweensOf(g),Dl=0),lc(h,Eo(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Fs(h._time)&&Ko(l)&&nc(Eo(a))&&h.data!==`nested`)&&(a._tTime=-Po,a.render(Math.max(0,-c)||0)),m&&uc(Eo(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-Po&&!o?i:e<Po?0:e,c,l,u,d,f,p,m,h;if(!a)mc(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Fs(s%d),s===i?(u=this._repeat,c=a):(f=Fs(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=ic(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Fs(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(dc(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Gc(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&tc(this,e,t,n),Gc(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Gc(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&tc(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Qs(this,1),!t&&(!o||r)&&(s||r||p)&&(Gc(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){al||ol.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||kl(this,a),o=this._ease(a/this._dur),Al(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(sc(this,0),this.parent||Xs(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Kc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!jo),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,Dl&&Dl.vars.overwrite!==!0)._first||Kc(this),this.parent&&n!==this.timeline.totalDuration()&&gc(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Oc(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Ys(r,i))return t===`all`&&(this._pt=0),Kc(this);for(s=this._op=this._op||[],t!==`all`&&(Vo(t)&&(d={},Ns(t,function(e){return d[e]=1}),t=d),t=jl(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||Zs(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Kc(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return bc(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return bc(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return os.killTweensOf(e,t,n)},t}(xl);Us(Il.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Ns(`staggerTo,staggerFrom,staggerFromTo`,function(e){Il[e]=function(){var t=new Sl,n=Tc.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Ll=function(e,t,n){return e[t]=n},Rl=function(e,t,n){return e[t](n)},zl=function(e,t,n,r){return e[t](r.fp,n)},Bl=function(e,t,n){return e.setAttribute(t,n)},Vl=function(e,t){return Ho(e[t])?Rl:Wo(e[t])&&e.setAttribute?Bl:Ll},Hl=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Ul=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Wl=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Gl=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Kl=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},ql=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Zs(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Jl=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Yl=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Xl=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Hl,this.d=o||this,this.set=s||Ll,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Jl,this.m=e,this.mt=n,this.tween=t},e}();Ns(ks+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return xs[e]=1}),us.TweenMax=us.TweenLite=Il,us.TimelineLite=us.TimelineMax=Sl,os=new Sl({sortChildren:!1,defaults:ko,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),Oo.stringFilter=il;var Zl=[],Ql={},$l=[],eu=0,tu=0,nu=function(e){return(Ql[e]||$l).map(function(e){return e()})},ru=function(){var e=Date.now(),t=[];e-eu>2&&(nu(`matchMediaInit`),Zl.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=ss.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),nu(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),eu=e,nu(`matchMedia`))},iu=function(){function e(e,t){this.selector=t&&kc(t),this.data=[],this._r=[],this.isReverted=!1,this.id=tu++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Ho(e)&&(n=t,t=e,e=Ho);var r=this,i=function(){var e=Mo,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=kc(n)),Mo=r,a=t.apply(r,arguments),Ho(a)&&r._r.push(a),Mo=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Ho?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=Mo;Mo=null,e(this),Mo=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Il&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Sl?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Il)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Zl.length;r--;)Zl[r].id===this.id&&Zl.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(ru):e.removeEventListener(`change`,ru)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),au=function(){function e(e){this.contexts=[],this.scope=e,Mo&&Mo.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Go(e)||(e={matches:e});var r=new iu(0,n||this.scope),i=r.conditions={},a,o,s;for(o in Mo&&!r.selector&&(r.selector=Mo.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=ss.matchMedia(e[o]),a&&(Zl.indexOf(r)<0&&Zl.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(ru):a.addEventListener(`change`,ru),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),ou={registerPlugin:function(){[...arguments].forEach(function(e){return Yc(e)})},timeline:function(e){return new Sl(e)},getTweensOf:function(e,t){return os.getTweensOf(e,t)},getProperty:function(e,t,n,r){Vo(e)&&(e=Oc(e)[0]);var i=js(e||{}).get,a=n?Hs:Vs;return n===`native`&&(n=``),e&&(t?a((Ts[t]&&Ts[t].get||i)(e,t,n,r)):function(t,n,r){return a((Ts[t]&&Ts[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Oc(e),e.length>1){var r=e.map(function(e){return uu.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=Ts[t],o=js(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;qc._pt=0,r.init(e,n?t+n:t,qc,0,[e]),r.render(1,r),qc._pt&&Gl(1,qc)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=uu.to(e,Us((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return os.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=hl(e.ease,ko.ease)),Ks(ko,e||{})},config:function(e){return Ks(Oo,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!Ts[e]&&!us[e]&&hs(t+` effect requires `+e+` plugin.`)}),Es[t]=function(e,t,r){return n(Oc(e),Us(t||{},i),r)},a&&(Sl.prototype[t]=function(e,n,r){return this.add(Es[t](e,Go(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){cl[e]=hl(t)},parseEase:function(e,t){return arguments.length?hl(e,t):cl},getById:function(e){return os.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Sl(e),r,i;for(n.smoothChildTiming=Ko(e.smoothChildTiming),os.remove(n),n._dp=0,n._time=n._tTime=os._time,r=os._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Il&&r.vars.onComplete===r._targets[0]))&&lc(n,r,r._start-r._delay),r=i;return lc(os,n,0),n},context:function(e,t){return e?new iu(e,t):Mo},matchMedia:function(e){return new au(e)},matchMediaRefresh:function(){return Zl.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ru()},addEventListener:function(e,t){var n=Ql[e]||(Ql[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ql[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:zc,wrapYoyo:Bc,distribute:jc,random:Pc,snap:Nc,normalize:Lc,getUnit:Cc,clamp:wc,splitColor:$c,toArray:Oc,selector:kc,mapRange:Hc,pipe:Fc,unitize:Ic,interpolate:Uc,shuffle:Ac},install:ps,effects:Es,ticker:ol,updateRoot:Sl.updateRoot,plugins:Ts,globalTimeline:os,core:{PropTween:Xl,globals:gs,Tween:Il,Timeline:Sl,Animation:xl,getCache:js,_removeLinkedListItem:Zs,reverting:function(){return jo},context:function(e){return e&&Mo&&(Mo.data.push(e),e._ctx=Mo),Mo},suppressOverwrites:function(e){return Ao=e}}};Ns(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return ou[e]=Il[e]}),ol.add(Sl.updateRoot),qc=ou.to({},{duration:0});var su=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},cu=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=su(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},lu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Vo(n)&&(r={},Ns(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}cu(e,n)}}}},uu=ou.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)jo?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},lu(`roundProps`,Mc),lu(`modifiers`),lu(`snap`,Nc))||ou;Il.version=Sl.version=uu.version=`3.15.1`,fs=1,qo()&&sl(),cl.Power0,cl.Power1,cl.Power2,cl.Power3,cl.Power4,cl.Linear,cl.Quad,cl.Cubic,cl.Quart,cl.Quint,cl.Strong,cl.Elastic,cl.Back,cl.SteppedEase,cl.Bounce,cl.Sine,cl.Expo,cl.Circ;var du,fu,pu,mu,hu,gu,_u,vu=function(){return typeof window<`u`},yu={},bu=180/Math.PI,xu=Math.PI/180,Su=Math.atan2,Cu=1e8,wu=/([A-Z])/g,Tu=/(left|right|width|margin|padding|x)/i,Eu=/[\s,\(]\S/,Du={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},Ou=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ku=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Au=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ju=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Mu=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Nu=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Pu=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Fu=function(e,t,n){return e.style[t]=n},Iu=function(e,t,n){return e.style.setProperty(t,n)},Lu=function(e,t,n){return e._gsap[t]=n},Ru=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},zu=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Bu=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Vu=`transform`,Hu=Vu+`Origin`,Uu=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in yu&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=Du[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=cd(i,e)}):this.tfm[t]=o.x?o[t]:cd(i,t),t===Hu&&(this.tfm.zOrigin=o.zOrigin);else return Du.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Vu)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Hu,n,``)),t=Vu}(a||n)&&this.props.push(t,n,a[t])},Wu=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Gu=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(wu,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=_u(),i&&i.isStart||n[Vu]||(Wu(n),r.zOrigin&&n[Hu]&&(n[Hu]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Ku=function(e,t){var n={target:e,props:[],revert:Gu,save:Uu};return e._gsap||uu.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},qu,Ju=function(e,t){var n=fu.createElementNS?fu.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):fu.createElement(e);return n&&n.style?n:fu.createElement(e)},Yu=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(wu,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Zu(n)||n,1)||``},Xu=`O,Moz,ms,Ms,Webkit`.split(`,`),Zu=function(e,t,n){var r=(t||hu).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Xu[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Xu[i]:``)+e},Qu=function(){vu()&&window.document&&(du=window,fu=du.document,pu=fu.documentElement,hu=Ju(`div`)||{style:{}},Ju(`div`),Vu=Zu(Vu),Hu=Vu+`Origin`,hu.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,qu=!!Zu(`perspective`),_u=uu.core.reverting,mu=1)},$u=function(e){var t=e.ownerSVGElement,n=Ju(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),pu.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),pu.removeChild(n),i},ed=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},td=function(e){var t,n;try{t=e.getBBox()}catch{t=$u(e),n=1}return t&&(t.width||t.height)||n||(t=$u(e)),t&&!t.width&&!t.x&&!t.y?{x:+ed(e,[`x`,`cx`,`x1`])||0,y:+ed(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},nd=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!td(e))},rd=function(e,t){if(t){var n=e.style,r;t in yu&&t!==Hu&&(t=Vu),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(wu,`-$1`).toLowerCase())):n.removeAttribute(t)}},id=function(e,t,n,r,i,a){var o=new Xl(e._pt,t,n,0,1,a?Pu:Nu);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},ad={deg:1,rad:1,turn:1},od={grid:1,flex:1},sd=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=hu.style,c=Tu.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||ad[i]||ad[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&nd(t),(p||o===`%`)&&(yu[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Ps(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==fu&&h.appendChild||(h=fu.body),g=h._gsap,g&&p&&g.width&&c&&g.time===ol.time&&!g.uncache)return Ps(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:rd(t,n)}else(p||o===`%`)&&!od[Yu(h,`display`)]&&(s.position=Yu(t,`position`)),h===t&&(s.position=`static`),h.appendChild(hu),m=hu[u],h.removeChild(hu),s.position=`absolute`;return c&&p&&(g=js(h),g.time=ol.time,g.width=h[u]),Ps(f?m*a/d:m&&a?d/m*a:0)},cd=function(e,t,n,r){var i;return mu||Qu(),t in Du&&t!==`transform`&&(t=Du[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),yu[t]&&t!==`transform`?(i=bd(e,r),i=t===`transformOrigin`?i.svg?i.origin:xd(Yu(e,Hu))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=pd[t]&&pd[t](e,t,n)||Yu(e,t)||Ms(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?sd(e,t,i,n)+n:i},ld=function(e,t,n,r){if(!n||n===`none`){var i=Zu(t,e,1),a=i&&Yu(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Yu(e,`borderTopColor`))}var o=new Xl(this._pt,e.style,t,0,1,Wl),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Yu(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Yu(e,t)||r,m?e.style[t]=m:rd(e,t)),l=[n,r],il(l),n=l[0],r=l[1],d=n.match(ts)||[],b=r.match(ts)||[],b.length){for(;u=ts.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Is(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=ts.lastIndex-v.length,v||(v=v||Oo.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=sd(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Pu:Nu;return rs.test(r)&&(o.e=0),this._pt=o,o},ud={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},dd=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=ud[n]||n,t[1]=ud[r]||r,t.join(` `)},fd=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],yu[o]&&(s=1,o=o===`transformOrigin`?Hu:Vu),rd(n,o);s&&(rd(n,Vu),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,bd(n,1),a.uncache=1,Wu(r)))}},pd={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Xl(e._pt,t,n,0,0,fd);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},md=[1,0,0,1,0,0],hd={},gd=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},_d=function(e){var t=Yu(e,Vu);return gd(t)?md:t.substr(7).match(es).map(Ps)},vd=function(e,t){var n=e._gsap||js(e),r=e.style,i=_d(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?md:i):(i===md&&!e.offsetParent&&e!==pu&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,pu.appendChild(e)),i=_d(e),s?r.display=s:rd(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):pu.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},yd=function(e,t,n,r,i,a){var o=e._gsap,s=i||vd(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==md&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=td(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Hu]=`0px 0px`,a&&(id(a,o,`xOrigin`,c,y),id(a,o,`yOrigin`,l,b),id(a,o,`xOffset`,u,o.xOffset),id(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},bd=function(e,t){var n=e._gsap||new bl(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Yu(e,Hu)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,ee,te,ne,re,I;return n.svg=!!(e.getCTM&&nd(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Vu]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Vu]===`none`?``:s[Vu])),r.scale=r.rotate=r.translate=`none`),S=vd(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),yd(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==md&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?Su(D,E)*bu:0,_=O||k?Su(O,k)*bu+m:0,_&&(p*=Math.abs(Math.cos(_*xu))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(I=S[6],ne=S[7],F=S[8],ee=S[9],te=S[10],re=S[11],l=S[12],u=S[13],d=S[14],C=Su(I,te),h=C*bu,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+F*T,N=j*w+ee*T,P=I*w+te*T,F=A*-T+F*w,ee=j*-T+ee*w,te=I*-T+te*w,re=ne*-T+re*w,A=M,j=N,I=P),C=Su(-O,te),g=C*bu,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-F*T,N=D*w-ee*T,P=O*w-te*T,re=k*T+re*w,E=M,D=N,O=P),C=Su(D,E),m=C*bu,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Ps(Math.sqrt(E*E+D*D+O*O)),p=Ps(Math.sqrt(j*j+I*I)),C=Su(A,j),_=Math.abs(C)>2e-4?C*bu:0,y=re?1/(re<0?-re:re):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!gd(Yu(e,Vu)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Ps(f),n.scaleY=Ps(p),n.rotation=Ps(m)+o,n.rotationX=Ps(h)+o,n.rotationY=Ps(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Hu]=xd(c)),n.xOffset=n.yOffset=0,n.force3D=Oo.force3D,n.renderTransform=n.svg?Od:qu?Dd:Cd,n.uncache=0,n},xd=function(e){return(e=e.split(` `))[0]+` `+e[1]},Sd=function(e,t,n){var r=Cc(t);return Ps(parseFloat(t)+parseFloat(sd(e,`x`,n+`px`,r)))+r},Cd=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,Dd(e,t)},wd=`0deg`,Td=`0px`,Ed=`) `,Dd=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==wd||l!==wd)){var x=parseFloat(l)*xu,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*xu,w=Math.cos(x),a=Sd(_,a,S*w*-v),o=Sd(_,o,-Math.sin(x)*-v),s=Sd(_,s,C*w*-v+v)}h!==Td&&(y+=`perspective(`+h+Ed),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Td||o!==Td||s!==Td)&&(y+=s!==Td||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+Ed),c!==wd&&(y+=`rotate(`+c+Ed),l!==wd&&(y+=`rotateY(`+l+Ed),u!==wd&&(y+=`rotateX(`+u+Ed),(d!==wd||f!==wd)&&(y+=`skew(`+d+`, `+f+Ed),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+Ed),_.style[Vu]=y||`translate(0, 0)`},Od=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=xu,c*=xu,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=xu,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Ps(b),x=Ps(x),S=Ps(S),C=Ps(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=sd(f,`x`,a,`px`),y=sd(f,`y`,o,`px`)),(p||m||h||g)&&(v=Ps(v+p-(p*b+m*S)+h),y=Ps(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Ps(v+r/100*w.width),y=Ps(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Vu]=w)},kd=function(e,t,n,r,i){var a=360,o=Vo(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?bu:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Cu)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Cu)%a-~~(s/a)*a)),e._pt=u=new Xl(e._pt,t,n,r,s,ku),u.e=c,u.u=`deg`,e._props.push(n),u},Ad=function(e,t){for(var n in t)e[n]=t[n];return e},jd=function(e,t,n){var r=Ad({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Vu]=t,o=bd(n,1),rd(n,Vu),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Vu],a[Vu]=t,o=bd(n,1),a[Vu]=c),yu)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=Cc(c),p=Cc(l),u=f===p?parseFloat(c):sd(n,s,c,p),d=parseFloat(l),e._pt=new Xl(e._pt,o,s,u,d-u,Ou),e._pt.u=p||0,e._props.push(s));Ad(o,r)};Ns(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});pd[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return cd(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var Md={name:`css`,register:Qu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in mu||Qu(),this.styles=this.styles||Ku(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(Ts[m]&&El(m,t,n,r,e,i)))){if(f=typeof l,p=pd[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Vc(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,nl.lastIndex=0,nl.test(c)||(h=Cc(c),g=Cc(l),g?h!==g&&(c=sd(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Vo(c)&&~c.indexOf(`random(`)&&(c=Vc(c)),Cc(c+``)||c===`auto`||(c+=Oo.units[m]||Cc(cd(e,m))||``),(c+``).charAt(1)===`=`&&(c=cd(e,m))):c=cd(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in Du&&(m===`autoAlpha`&&(d===1&&cd(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),id(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=Du[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in yu){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Yu(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Yu(e,`perspective`),T?e.style.perspective=T:rd(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||bd(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Xl(this._pt,o,Vu,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Xl(this._pt,b,`scaleY`,b.scaleY,(_?Is(b.scaleY,_+u):u)-b.scaleY||0,Ou),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Hu,0,o[Hu]),l=dd(l),b.svg?yd(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&id(this,b,`zOrigin`,b.zOrigin,g),id(this,o,m,xd(c),xd(l)));continue}else if(m===`svgOrigin`){yd(e,l,1,x,0,this);continue}else if(m in hd){kd(this,b,m,d,_?Is(d,_+l):l);continue}else if(m===`smoothOrigin`){id(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){jd(this,l,e);continue}}else m in o||(m=Zu(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Eu.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=Cc(l)||(m in Oo.units?Oo.units[m]:h),h!==g&&(d=sd(e,m,c,g)),this._pt=new Xl(this._pt,v?b:o,m,d,(_?Is(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Mu:Ou),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=ju):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=Au);else if(m in o)ld.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){ms(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Yl(this)},render:function(e,t){if(t.tween._time||!_u())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:cd,aliases:Du,getSetter:function(e,t,n){var r=Du[t];return r&&r.indexOf(`,`)<0&&(t=r),t in yu&&t!==Hu&&(e._gsap.x||cd(e,`x`))?n&&gu===n?t===`scale`?Ru:Lu:(gu=n||{})&&(t===`scale`?zu:Bu):e.style&&!Wo(e.style[t])?Fu:~t.indexOf(`-`)?Iu:Vl(e,t)},core:{_removeProperty:rd,_getMatrix:vd}};uu.utils.checkPrefix=Zu,uu.core.getStyleSaver=Ku,(function(e,t,n,r){var i=Ns(e+`,`+t+`,`+n,function(e){yu[e]=1});Ns(t,function(e){Oo.units[e]=`deg`,hd[e]=1}),Du[i[13]]=e+`,`+t,Ns(r,function(e){var t=e.split(`:`);Du[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),Ns(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){Oo.units[e]=`px`}),uu.registerPlugin(Md);var Nd=uu.registerPlugin(Md)||uu;Nd.core.Tween;function Pd(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function Fd(e,t,n){return t&&Pd(e.prototype,t),n&&Pd(e,n),e}var Id,Ld,Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd=function(){return Id||typeof window<`u`&&(Id=window.gsap)&&Id.registerPlugin&&Id},Xd=1,Zd=[],Qd=[],$d=[],ef=Date.now,tf=function(e,t){return t},nf=function(){var e=Wd.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Qd),r.push.apply(r,$d),Qd=n,$d=r,tf=function(e,n){return t[e](n)}},rf=function(e,t){return~$d.indexOf(e)&&$d[$d.indexOf(e)+1][t]},af=function(e){return!!~Gd.indexOf(e)},of=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},sf=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},cf=`scrollLeft`,lf=`scrollTop`,uf=function(){return Kd&&Kd.isPressed||Qd.cache++},df=function(e,t){var n=function n(r){if(r||r===0){Xd&&Rd.history.scrollRestoration!==`manual`&&(Rd.history.scrollRestoration=`manual`);var i=Kd&&Kd.isPressed;r=n.v=Math.round(r)||(Kd&&Kd.iOS?1:0),e(r),n.cacheID=Qd.cache,i&&tf(`ss`,r)}else(t||Qd.cache!==n.cacheID||tf(`ref`))&&(n.cacheID=Qd.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},ff={s:cf,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:df(function(e){return arguments.length?Rd.scrollTo(e,pf.sc()):Rd.pageXOffset||zd[cf]||Bd[cf]||Vd[cf]||0})},pf={s:lf,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:ff,sc:df(function(e){return arguments.length?Rd.scrollTo(ff.sc(),e):Rd.pageYOffset||zd[lf]||Bd[lf]||Vd[lf]||0})},mf=function(e,t){return(t&&t._ctx&&t._ctx.selector||Id.utils.toArray)(e)[0]||(typeof e==`string`&&Id.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},hf=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},gf=function(e,t){var n=t.s,r=t.sc;af(e)&&(e=zd.scrollingElement||Bd);var i=Qd.indexOf(e),a=r===pf.sc?1:2;!~i&&(i=Qd.push(e)-1),Qd[i+a]||of(e,`scroll`,uf);var o=Qd[i+a],s=o||(Qd[i+a]=df(rf(e,n),!0)||(af(e)?r:df(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=Id.getProperty(e,`scrollBehavior`)===`smooth`),s},_f=function(e,t,n){var r=e,i=e,a=ef(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=ef();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=ef();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},vf=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},yf=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},bf=function(){Wd=Id.core.globals().ScrollTrigger,Wd&&Wd.core&&nf()},xf=function(e){return Id=e||Yd(),!Ld&&Id&&typeof document<`u`&&document.body&&(Rd=window,zd=document,Bd=zd.documentElement,Vd=zd.body,Gd=[Rd,zd,Bd,Vd],Id.utils.clamp,Jd=Id.core.context||function(){},Ud=`onpointerenter`in Vd?`pointer`:`mouse`,Hd=Sf.isTouch=Rd.matchMedia&&Rd.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in Rd||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,qd=Sf.eventTypes=(`ontouchstart`in Bd?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in Bd?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Xd=0},500),Ld=1),Wd||bf(),Ld};ff.op=pf,Qd.cache=0;var Sf=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){Ld||xf(Id)||console.warn(`Please gsap.registerPlugin(Observer)`),Wd||bf();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,ee=e.onDisable,te=e.onClick,ne=e.scrollSpeed,re=e.capture,I=e.allowClicks,L=e.lockAxis,ie=e.onLockAxis;this.target=i=mf(i)||Bd,this.vars=e,u&&=Id.utils.toArray(u),t||=1e-9,n||=0,d||=1,ne||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(Rd.getComputedStyle(Vd).lineHeight)||22;var R,z,ae,B,V,oe,H,U=this,se=0,ce=0,W=e.passive||!s&&e.passive!==!1,G=gf(i,ff),le=gf(i,pf),ue=G(),de=le(),fe=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&qd[0]===`pointerdown`,pe=af(i),K=i.ownerDocument||zd,me=[0,0,0],he=[0,0,0],ge=0,_e=function(){return ge=ef()},q=function(e,t){return(U.event=e)&&u&&hf(e.target,u)||t&&fe&&e.pointerType!==`touch`||A&&A(e,t)},ve=function(){U._vx.reset(),U._vy.reset(),z.pause(),c&&c(U)},ye=function(){var e=U.deltaX=yf(me),n=U.deltaY=yf(he),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(U,e,n,me,he),r&&(v&&U.deltaX>0&&v(U),y&&U.deltaX<0&&y(U),S&&S(U),T&&U.deltaX<0!=se<0&&T(U),se=U.deltaX,me[0]=me[1]=me[2]=0),i&&(x&&U.deltaY>0&&x(U),b&&U.deltaY<0&&b(U),C&&C(U),E&&U.deltaY<0!=ce<0&&E(U),ce=U.deltaY,he[0]=he[1]=he[2]=0),(B||ae)&&(k&&k(U),ae&&=(p&&ae===1&&p(U),h&&h(U),0),B=!1),oe&&!(oe=!1)&&ie&&ie(U),V&&=(P(U),!1),R=0},be=function(e,t,n){me[n]+=e,he[n]+=t,U._vx.update(e),U._vy.update(t),o?R||=requestAnimationFrame(ye):ye()},xe=function(e,t){L&&!H&&(U.axis=H=Math.abs(e)>Math.abs(t)?`x`:`y`,oe=!0),H!==`y`&&(me[2]+=e,U._vx.update(e,!0)),H!==`x`&&(he[2]+=t,U._vy.update(t,!0)),o?R||=requestAnimationFrame(ye):ye()},Se=function(e){if(!q(e,1)){e=vf(e,s);var t=e.clientX,r=e.clientY,i=t-U.x,a=r-U.y,o=U.isDragging;U.x=t,U.y=r,(o||(i||a)&&(Math.abs(U.startX-t)>=n||Math.abs(U.startY-r)>=n))&&(ae||=o?2:1,o||(U.isDragging=!0),xe(i,a))}},Ce=U.onPress=function(e){q(e,1)||e&&e.button||(U.axis=H=null,z.pause(),U.isPressed=!0,e=vf(e),se=ce=0,U.startX=U.x=e.clientX,U.startY=U.y=e.clientY,U._vx.reset(),U._vy.reset(),of(j?i:K,qd[1],Se,W,!0),U.deltaX=U.deltaY=0,g&&g(U))},we=U.onRelease=function(e){if(!q(e,1)){sf(j?i:K,qd[1],Se,!0);var t=!isNaN(U.y-U.startY),n=U.isDragging,r=n&&(Math.abs(U.x-U.startX)>3||Math.abs(U.y-U.startY)>3),a=vf(e);!r&&t&&(U._vx.reset(),U._vy.reset(),s&&I&&Id.delayedCall(.08,function(){if(ef()-ge>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(K.createEvent){var t=K.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,Rd,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),U.isDragging=U.isGesturing=U.isPressed=!1,c&&n&&!j&&z.restart(!0),ae&&ye(),m&&n&&m(U),_&&_(U,r)}},Te=function(e){return e.touches&&e.touches.length>1&&(U.isGesturing=!0)&&M(e,U.isDragging)},J=function(){return(U.isGesturing=!1)||N(U)},Ee=function(e){if(!q(e)){var t=G(),n=le();be((t-ue)*ne,(n-de)*ne,1),ue=t,de=n,c&&z.restart(!0)}},De=function(e){if(!q(e)){e=vf(e,s),P&&(V=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?Rd.innerHeight:1)*d;be(e.deltaX*t,e.deltaY*t,0),c&&!j&&z.restart(!0)}},Oe=function(e){if(!q(e)){var t=e.clientX,n=e.clientY,r=t-U.x,i=n-U.y;U.x=t,U.y=n,B=!0,c&&z.restart(!0),(r||i)&&xe(r,i)}},Y=function(e){U.event=e,D(U)},ke=function(e){U.event=e,O(U)},Ae=function(e){return q(e)||vf(e,s)&&te(U)};z=U._dc=Id.delayedCall(l||.25,ve).pause(),U.deltaX=U.deltaY=0,U._vx=_f(0,50,!0),U._vy=_f(0,50,!0),U.scrollX=G,U.scrollY=le,U.isDragging=U.isGesturing=U.isPressed=!1,Jd(this),U.enable=function(e){return U.isEnabled||(of(pe?K:i,`scroll`,uf),r.indexOf(`scroll`)>=0&&of(pe?K:i,`scroll`,Ee,W,re),r.indexOf(`wheel`)>=0&&of(i,`wheel`,De,W,re),(r.indexOf(`touch`)>=0&&Hd||r.indexOf(`pointer`)>=0)&&(of(i,qd[0],Ce,W,re),of(K,qd[2],we),of(K,qd[3],we),I&&of(i,`click`,_e,!0,!0),te&&of(i,`click`,Ae),M&&of(K,`gesturestart`,Te),N&&of(K,`gestureend`,J),D&&of(i,Ud+`enter`,Y),O&&of(i,Ud+`leave`,ke),k&&of(i,Ud+`move`,Oe)),U.isEnabled=!0,U.isDragging=U.isGesturing=U.isPressed=B=ae=!1,U._vx.reset(),U._vy.reset(),ue=G(),de=le(),e&&e.type&&Ce(e),F&&F(U)),U},U.disable=function(){U.isEnabled&&(Zd.filter(function(e){return e!==U&&af(e.target)}).length||sf(pe?K:i,`scroll`,uf),U.isPressed&&(U._vx.reset(),U._vy.reset(),sf(j?i:K,qd[1],Se,!0)),sf(pe?K:i,`scroll`,Ee,re),sf(i,`wheel`,De,re),sf(i,qd[0],Ce,re),sf(K,qd[2],we),sf(K,qd[3],we),sf(i,`click`,_e,!0),sf(i,`click`,Ae),sf(K,`gesturestart`,Te),sf(K,`gestureend`,J),sf(i,Ud+`enter`,Y),sf(i,Ud+`leave`,ke),sf(i,Ud+`move`,Oe),U.isEnabled=U.isPressed=U.isDragging=!1,ee&&ee(U))},U.kill=U.revert=function(){U.disable();var e=Zd.indexOf(U);e>=0&&Zd.splice(e,1),Kd===U&&(Kd=0)},Zd.push(U),j&&af(i)&&(Kd=U),U.enable(f)},Fd(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();Sf.version=`3.15.1`,Sf.create=function(e){return new Sf(e)},Sf.register=xf,Sf.getAll=function(){return Zd.slice()},Sf.getById=function(e){return Zd.filter(function(t){return t.vars.id===e})[0]},Yd()&&Id.registerPlugin(Sf);var Q,Cf,wf,Tf,Ef,Df,Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np=1,rp=Date.now,ip=rp(),ap=0,op=0,sp=function(e,t,n){var r=Cp(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},cp=function(e,t){return t&&(!Cp(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},lp=function e(){return op&&requestAnimationFrame(e)},up=function(){return Ff=1},dp=function(){return Ff=0},fp=function(e){return e},pp=function(e){return Math.round(e*1e5)/1e5||0},mp=function(){return typeof window<`u`},hp=function(){return Q||mp()&&(Q=window.gsap)&&Q.registerPlugin&&Q},gp=function(e){return!!~Of.indexOf(e)},_p=function(e){return(e===`Height`?Qf:wf[`inner`+e])||Ef[`client`+e]||Df[`client`+e]},vp=function(e){return rf(e,`getBoundingClientRect`)||(gp(e)?function(){return Gm.width=wf.innerWidth,Gm.height=Qf,Gm}:function(){return Jp(e)})},yp=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=rf(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?_p(i):e[`client`+i])||0}},bp=function(e,t){return!t||~$d.indexOf(e)?vp(e):function(){return Gm}},xp=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=rf(e,n))?a()-vp(e)()[i]:gp(e)?(Ef[n]||Df[n])-_p(r):e[n]-e[`offset`+r])},Sp=function(e,t){for(var n=0;n<Bf.length;n+=3)(!t||~t.indexOf(Bf[n+1]))&&e(Bf[n],Bf[n+1],Bf[n+2])},Cp=function(e){return typeof e==`string`},wp=function(e){return typeof e==`function`},Tp=function(e){return typeof e==`number`},Ep=function(e){return typeof e==`object`},Dp=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},Op=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},kp=Math.abs,Ap=`left`,jp=`top`,Mp=`right`,Np=`bottom`,Pp=`width`,Fp=`height`,Ip=`Right`,Lp=`Left`,Rp=`Top`,zp=`Bottom`,Bp=`padding`,Vp=`margin`,Hp=`Width`,Up=`Height`,Wp=`px`,Gp=function(e){return wf.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Kp=function(e){var t=Gp(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},qp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Jp=function(e,t){var n=t&&Gp(e)[If]!==`matrix(1, 0, 0, 1, 0, 0)`&&Q.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Yp=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Xp=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Zp=function(e){return function(t){return Q.utils.snap(Xp(e),t)}},Qp=function(e){var t=Q.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},$p=function(e){return function(t,n){return Qp(Xp(e))(t,n.direction)}},em=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},tm=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},nm=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},rm=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},im={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},am={toggleActions:`play`,anticipatePin:0},om={top:0,left:0,center:.5,bottom:1,right:1},sm=function(e,t){if(Cp(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in om?om[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},cm=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=Tf.createElement(`div`),m=gp(n)||rf(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?Df:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===pf?Mp:Np)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],lm(p,0,r,_),p},lm=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+Hp]=1,i[`border`+o+Hp]=0,i[n.p]=t+`px`,Q.set(e,i)},um=[],dm={},fm,pm=function(){return rp()-ap>34&&(fm||=requestAnimationFrame(Im))},mm=function(){(!Wf||!Wf.isPressed||Wf.startX>Df.clientWidth)&&(Qd.cache++,Wf?fm||=requestAnimationFrame(Im):Im(),ap||bm(`scrollStart`),ap=rp())},hm=function(){qf=wf.innerWidth,Kf=wf.innerHeight},gm=function(e){Qd.cache++,(e===!0||!Pf&&!Uf&&!Tf.fullscreenElement&&!Tf.webkitFullscreenElement&&(!Gf||qf!==wf.innerWidth||Math.abs(wf.innerHeight-Kf)>wf.innerHeight*.25))&&kf.restart(!0)},_m={},vm=[],ym=function e(){return nm(Qm,`scrollEnd`,e)||Mm(!0)},bm=function(e){return _m[e]&&_m[e].map(function(e){return e()})||vm},xm=[],Sm=function(e){for(var t=0;t<xm.length;t+=5)(!e||xm[t+4]&&xm[t+4].query===e)&&(xm[t].style.cssText=xm[t+1],xm[t].getBBox&&xm[t].setAttribute(`transform`,xm[t+2]||``),xm[t+3].uncache=1)},Cm=function(){Qd.cache++,Qd.forEach(function(e){return wp(e)&&(e.rec=e())})},wm=function(e,t){var n;for(Lf=0;Lf<um.length;Lf++)n=um[Lf],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));$f=!0,t&&Sm(t),t||bm(`revert`)},Tm=function(e,t){Qd.cache++,(t||!Em)&&Qd.forEach(function(e){return wp(e)&&e.cacheID++&&(e.rec=0)}),Cp(e)&&(Xf=e,wf.history.scrollRestoration!==e&&(wf.history.scrollRestoration=e))},Em,Dm=0,Om,km=function(){if(Om!==Dm){var e=Om=Dm;requestAnimationFrame(function(){return e===Dm&&Mm(!0)})}},Am=function(){Df.appendChild(Zf),Qf=!Wf&&Zf.offsetHeight||wf.innerHeight,Df.removeChild(Zf)},jm=function(e){return Af(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},Mm=function(e,t){if(Ef=Tf.documentElement,Df=Tf.body,Of=[wf,Tf,Ef,Df],ap&&!e&&!$f)tm(Qm,`scrollEnd`,ym);else{Am(),Em=Qm.isRefreshing=!0,$f||Cm();var n=bm(`refreshInit`);Vf&&Qm.sort(),t||wm(),Qd.forEach(function(e){wp(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),um.slice(0).forEach(function(e){return e.refresh()}),$f=!1,um.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),ep=1,jm(!0),um.forEach(function(e){var t=xp(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),jm(!1),ep=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),Qd.forEach(function(e){wp(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),Tm(Xf,1),kf.pause(),Dm++,Em=2,Im(2),um.forEach(function(e){return wp(e.vars.onRefresh)&&e.vars.onRefresh(e)}),Em=Qm.isRefreshing=!1,bm(`refresh`)}},Nm=0,Pm=1,Fm,Im=function(e){if(e===2||!Em&&!$f){Qm.isUpdating=!0,Fm&&Fm.update(0);var t=um.length,n=rp(),r=n-ip>=50,i=t&&um[0].scroll();if(Pm=Nm>i?-1:1,Em||(Nm=i),r&&(ap&&!Ff&&n-ap>200&&(ap=0,bm(`scrollEnd`)),Mf=ip,ip=n),Pm<0){for(Lf=t;Lf-->0;)um[Lf]&&um[Lf].update(0,r);Pm=1}else for(Lf=0;Lf<t;Lf++)um[Lf]&&um[Lf].update(0,r);Qm.isUpdating=!1}fm=0},Lm=[Ap,jp,Np,Mp,Vp+zp,Vp+Ip,Vp+Rp,Vp+Lp,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],Rm=Lm.concat([Pp,Fp,`boxSizing`,`max`+Hp,`max`+Up,`position`,Vp,Bp,Bp+Rp,Bp+Ip,Bp+zp,Bp+Lp]),zm=function(e,t,n){Hm(n);var r=e._gsap;if(r.spacerIsNative)Hm(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},Bm=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=Lm.length,a=t.style,o=e.style,s;i--;)s=Lm[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[Np]=o[Mp]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[Pp]=Yp(e,ff)+Wp,a[Fp]=Yp(e,pf)+Wp,a[Bp]=o[Vp]=o[jp]=o[Ap]=`0`,Hm(r),o[Pp]=o[`max`+Hp]=n[Pp],o[Fp]=o[`max`+Up]=n[Fp],o[Bp]=n[Bp],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Vm=/([A-Z])/g,Hm=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||Q.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(Vm,`-$1`).toLowerCase())}},Um=function(e){for(var t=Rm.length,n=e.style,r=[],i=0;i<t;i++)r.push(Rm[i],n[Rm[i]]);return r.t=e,r},Wm=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},Gm={left:0,top:0},Km=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){wp(e)&&(e=e(s)),Cp(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?sm(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),Tp(e))f&&(e=Q.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&lm(o,n,r,!0);else{wp(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=mf(t,s)||Df,y=Jp(_)||{},y&&(y.left||y.top)||Gp(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Jp(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=sm(v[0],y[r.d]),x=sm(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&lm(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,lm(a,C,r,w&&C>20||!w&&(u?Math.max(Df[h],Ef[h]):a.parentNode[h])<=C+1),u&&(c=Jp(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Wp))}return f&&_&&(h=Jp(_),f.seek(d),g=Jp(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},qm=/(webkit|moz|length|cssText|inset)/i,Jm=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===Df){for(a in e._stOrig=i.cssText,o=Gp(e))!+a&&!qm.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;Q.core.getCache(e).uncache=1,t.appendChild(e)}},Ym=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},Xm=function(e,t,n){var r={};r[t.p]=`+=`+n,Q.set(e,r)},Zm=function(e,t){var n=gf(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=Ym(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){Qd.cache++,t.tween&&Im()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=Q.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},tm(e,`wheel`,n.wheelHandler),Qm.isTouch&&tm(e,`touchmove`,n.wheelHandler),i},Qm=function(){function e(t,n){Cf||e.register(Q)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Yf(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!op)this.update=this.refresh=this.kill=fp;else{t=qp(Cp(t)||Tp(t)||t.nodeType?{trigger:t}:t,am);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?ff:pf,T=!l&&l!==0,E=mf(t.scroller||wf),D=Q.core.getCache(E),O=gp(E),k=(`pinType`in t?t.pinType:rf(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:am.markers,N=O?0:parseFloat(Gp(E)[`border`+w.p2+Hp])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},ee=yp(E,O,w),te=bp(E,O),ne=0,re=0,I=0,L=gf(E,w),ie,R,z,ae,B,V,oe,H,U,se,ce,W,G,le,ue,de,fe,pe,K,me,he,ge,_e,q,ve,ye,be,xe,Se,Ce,we,Te,J,Ee,De,Oe,Y,ke,Ae;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):L,ae=L(),$f&&L.rec==null&&(L.rec=ae),P.vars=t,n||=t.animation,`refreshPriority`in t&&(Vf=1,t.refreshPriority===-9999&&(Fm=P)),D.tweenScroll=D.tweenScroll||{top:Zm(E,pf),left:Zm(E,ff)},P.tweenTo=ie=D.tweenScroll[w.p],P.scrubDuration=function(e){J=Tp(e)&&e,J?Te?Te.duration(e):Te=Q.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:J,paused:!0,onComplete:function(){return h&&h(P)}}):(Te&&Te.progress(1).kill(),Te=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),Ce=0,o||=n.vars.id),v&&((!Ep(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in Df.style&&Q.set(O?[Df,Ef]:E,{scrollBehavior:`auto`}),Qd.forEach(function(e){return wp(e)&&e.target===(O?Tf.scrollingElement||Ef:E)&&(e.smooth=!1)}),z=wp(v.snapTo)?v.snapTo:v.snapTo===`labels`?Zp(n):v.snapTo===`labelsDirectional`?$p(n):v.directional===!1?Q.utils.snap(v.snapTo):function(e,t){return Qp(v.snapTo)(e,rp()-re<500?0:t.direction)},Ee=v.duration||{min:.1,max:2},Ee=Ep(Ee)?jf(Ee.min,Ee.max):jf(Ee,Ee),De=Q.delayedCall(v.delay||J/2||.1,function(){var e=L(),t=rp()-re<500,r=ie.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!Ff&&ne!==e){var i=(e-V)/le,a=n&&!T?n.totalProgress():i,o=t?0:(a-we)/(rp()-Mf)*1e3||0,s=Q.utils.clamp(-i,1-i,kp(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=z(c,P),Tp(l)||(l=c),u=Math.max(0,Math.round(V+l*le)),e<=oe&&e>=V&&u!==e){if(r&&!r._initted&&r.data<=kp(u-e))return;v.inertia===!1&&(s=l-i),ie(u,{duration:Ee(kp(Math.max(kp(c-a),kp(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:kp(u-e),onInterrupt:function(){return De.restart(!0)&&p&&Op(P,p)},onComplete:function(){P.update(),ne=L(),n&&!T&&(Te?Te.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Ce=we=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&Op(P,m)}},e,s*le,u-e-s*le),f&&Op(P,f,ie.tween)}}else P.isActive&&ne!==e&&De.restart(!0)}).pause()),o&&(dm[o]=P),u=P.trigger=mf(u||d!==!0&&d),Ae=u&&u._gsap&&u._gsap.stRevert,Ae&&=Ae(P),d=d===!0?u:mf(d),Cp(a)&&(a={targets:u,className:a}),d&&(f===!1||f===Vp||(f=!f&&d.parentNode&&d.parentNode.style&&Gp(d.parentNode).display===`flex`?!1:Bp),P.pin=d,R=Q.core.getCache(d),R.spacer?ue=R.pinState:(b&&(b=mf(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),R.spacerIsNative=!!b,b&&(R.spacerState=Um(b))),R.spacer=pe=b||Tf.createElement(`div`),pe.classList.add(`pin-spacer`),o&&pe.classList.add(`pin-spacer-`+o),R.pinState=ue=Um(d)),t.force3D!==!1&&Q.set(d,{force3D:!0}),P.spacer=pe=R.spacer,Se=Gp(d),q=Se[f+w.os2],me=Q.getProperty(d),he=Q.quickSetter(d,w.a,Wp),Bm(d,pe,Se),fe=Um(d)),M){W=Ep(M)?qp(M,im):im,se=cm(`scroller-start`,o,E,w,W,0),ce=cm(`scroller-end`,o,E,w,W,0,se),K=se[`offset`+w.op.d2];var je=mf(rf(E,`content`)||E);H=this.markerStart=cm(`start`,o,je,w,W,K,0,x),U=this.markerEnd=cm(`end`,o,je,w,W,K,0,x),x&&(ke=Q.quickSetter([H,U],w.a,Wp)),!k&&!($d.length&&rf(E,`fixedMarkers`)===!0)&&(Kp(O?Df:E),Q.set([se,ce],{force3D:!0}),ye=Q.quickSetter(se,w.a,Wp),xe=Q.quickSetter(ce,w.a,Wp))}if(x){var Me=x.vars.onUpdate,Ne=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),Me&&Me.apply(x,Ne||[])})}if(P.previous=function(){return um[um.indexOf(P)-1]},P.next=function(){return um[um.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=Pf;r!==P.isReverted&&(r&&(Oe=Math.max(L(),P.scroll.rec||0),I=P.progress,Y=n&&n.progress()),H&&[H,U,se,ce].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(Pf=P,P.update(r)),!d||y&&P.isActive||(r?zm(d,pe,ue):Bm(d,pe,Gp(d),ve)),r||P.update(r),Pf=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!Pf&&P.enabled||i){if(d&&r&&ap)tm(e,`scrollEnd`,ym);else{!Em&&F&&F(P),Pf=P,ie.tween&&!a&&(ie.tween.kill(),ie.tween=0),Te&&Te.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=ee(),l=te(),m=x?x.duration():xp(E,w),h=le<=.01||!le,g=0,_=o||0,v=Ep(a)?a.end:t.end,b=t.endTrigger||u,S=Ep(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&mf(t.pinnedContainer,P),D=u&&Math.max(0,um.indexOf(P))||0,A=D,j,R,z,W,K,he,q,ye,xe,Se,Ce,we,J;for(M&&Ep(a)&&(we=Q.getProperty(se,w.p),J=Q.getProperty(ce,w.p));A-->0;)he=um[A],he.end||he.refresh(0,1)||(Pf=P),q=he.pin,q&&(q===u||q===d||q===C)&&!he.isReverted&&(Se||=[],Se.unshift(he),he.revert(!0,!0)),he!==um[A]&&(D--,A--);for(wp(S)&&(S=S(P)),S=sp(S,`start`,P),V=Km(S,u,s,w,L(),H,se,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),wp(v)&&(v=v(P)),Cp(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(Cp(S)?S.split(` `)[0]:``)+v:(g=sm(v.substr(2),s),v=Cp(S)?S:(x?Q.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,V):V)+g,b=u)),v=sp(v,`end`,P),oe=Math.max(V,Km(v||(b?`100% 0`:m),b,s,w,L()+g,U,ce,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)he=um[A]||{},q=he.pin,q&&he.start-he._pinPush<=V&&!x&&he.end>0&&(j=he.end-(P._startClamp?Math.max(0,he.start):he.start),(q===u&&he.start-he._pinPush<V||q===C)&&isNaN(S)&&(g+=j*(1-he.progress)),q===d&&(_+=j));if(V+=g,oe+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!Em&&(P._endClamp=oe||-.001,oe=Math.min(oe,xp(E,w))),le=oe-V||(V-=.01)&&.001,h&&(I=Q.utils.clamp(0,1,Q.utils.normalize(V,oe,Oe))),P._pinPush=_,H&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+L()),Q.set([H,U],j)),d&&!(ep&&P.end>=xp(E,w)))j=Gp(d),W=w===pf,z=L(),ge=parseFloat(me(w.a))+_,!m&&oe>1&&(Ce=(O?Tf.scrollingElement||Ef:E).style,Ce={style:Ce,value:Ce[`overflow`+w.a.toUpperCase()]},O&&Gp(Df)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(Ce.style[`overflow`+w.a.toUpperCase()]=`scroll`)),Bm(d,pe,j),fe=Um(d),R=Jp(d,!0),ye=k&&gf(E,W?ff:pf)(),f?(ve=[f+w.os2,le+_+Wp],ve.t=pe,A=f===Bp?Yp(d,w)+le+_:0,A&&(ve.push(w.d,A+Wp),pe.style.flexBasis!==`auto`&&(pe.style.flexBasis=A+Wp)),Hm(ve),C&&um.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&L(Oe)):(A=Yp(d,w),A&&pe.style.flexBasis!==`auto`&&(pe.style.flexBasis=A+Wp)),k&&(K={top:R.top+(W?z-V:ye)+Wp,left:R.left+(W?ye:z-V)+Wp,boxSizing:`border-box`,position:`fixed`},K[Pp]=K[`max`+Hp]=Math.ceil(R.width)+Wp,K[Fp]=K[`max`+Up]=Math.ceil(R.height)+Wp,K[Vp]=K[Vp+Rp]=K[Vp+Ip]=K[Vp+zp]=K[Vp+Lp]=`0`,K[Bp]=j[Bp],K[Bp+Rp]=j[Bp+Rp],K[Bp+Ip]=j[Bp+Ip],K[Bp+zp]=j[Bp+zp],K[Bp+Lp]=j[Bp+Lp],de=Wm(ue,K,y),Em&&L(0)),n?(xe=n._initted,Hf(1),n.render(n.duration(),!0,!0),_e=me(w.a)-ge+le+_,be=Math.abs(le-_e)>1,k&&be&&de.splice(de.length-2,2),n.render(0,!0,!0),xe||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Hf(0)):_e=le,Ce&&(Ce.value?Ce.style[`overflow`+w.a.toUpperCase()]=Ce.value:Ce.style.removeProperty(`overflow-`+w.a));else if(u&&L()&&!x)for(R=u.parentNode;R&&R!==Df;)R._pinOffset&&(V-=R._pinOffset,oe-=R._pinOffset),R=R.parentNode;Se&&Se.forEach(function(e){return e.revert(!1,!0)}),P.start=V,P.end=oe,ae=B=Em?Oe:L(),x||Em||$f||(ae<Oe&&L(Oe),P.scroll.rec=0),P.revert(!1,!0),re=rp(),De&&(ne=-1,De.restart(!0)),Pf=0,n&&T&&(n._initted||Y)&&n.progress()!==Y&&n.progress(Y||0,!0).render(n.time(),!0,!0),(h||I!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||I||n.vars.immediateRender!==!1)&&n.totalProgress(x&&V<-.001&&!I?Q.utils.normalize(V,oe,0):I,!0),P.progress=h||(ae-V)/le===I?0:I),d&&f&&(pe._pinOffset=Math.round(P.progress*_e)),Te&&Te.invalidate(),isNaN(we)||(we-=Q.getProperty(se,w.p),J-=Q.getProperty(ce,w.p),Xm(se,w,we),Xm(H,w,we-(o||0)),Xm(ce,w,J),Xm(U,w,J-(o||0))),h&&!Em&&P.update(),c&&!Em&&!G&&(G=!0,c(P),G=!1)}}},P.getVelocity=function(){return(L()-B)/(rp()-Mf)*1e3||0},P.endAnimation=function(){Dp(P.callbackAnimation),n&&(Te?Te.progress(1):n.paused()?T||Dp(n,P.direction<0,1):Dp(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(V||P.refresh()||V)+n.labels[e]/n.duration()*le||0},P.getTrailing=function(e){var t=um.indexOf(P),n=P.direction>0?um.slice(0,t).reverse():um.slice(t+1);return(Cp(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=V:e.start>=oe})},P.update=function(e,t,r){if(!x||r||e){var o=Em===!0?Oe:P.scroll(),c=e?0:(o-V)/le,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(B=ae,ae=x?L():o,v&&(we=Ce,Ce=n&&!T?n.totalProgress():u)),m&&d&&!Pf&&!np&&ap&&(!u&&V<o+(o-B)/(rp()-Mf)*m?u=1e-4:u===1&&oe>o+(o-B)/(rp()-Mf)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!Pf&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(wp(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Te&&!Pf&&!np?(Te._dp._time-Te._start!==Te._time&&Te.render(Te._dp._time-Te._start),Te.resetTo?Te.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Te.vars.totalProgress=u,Te.invalidate().restart())):n&&n.totalProgress(u,!!(Pf&&(re||e)))),d){if(e&&f&&(pe.style[f+w.os2]=q),!k)he(pp(ge+_e*u));else if(O){if(N=!e&&u>p&&oe+1>o&&o+1>=xp(E,w),y){if(!e&&(h||N)){var ee=Jp(d,!0),te=o-V;Jm(d,Df,ee.top+(w===pf?te:0)+Wp,ee.left+(w===pf?0:te)+Wp)}else Jm(d,pe)}Hm(h||N?de:fe),be&&u<1&&h||he(ge+(u===1&&!N?_e:0))}}v&&!ie.tween&&!Pf&&!np&&De.restart(!0),a&&(M||_&&u&&(u<1||!tp))&&Af(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!Pf?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!tp)&&(s&&M&&Op(P,s),A[b]&&Op(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&Op(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(Tp(S)?S:2500)&&(Dp(P.callbackAnimation),Te?Te.progress(1):Dp(n,D===`reverse`?1:!u,1))):T&&i&&!Pf&&i(P)}if(xe){var ne=x?o/x.duration()*(x._caScrollDist||0):o;ye(ne+ +!!se._isFlipped),xe(ne)}ke&&ke(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,tm(E,`resize`,gm),O||tm(E,`scroll`,mm),F&&tm(e,`refreshInit`,F),t!==!1&&(P.progress=I=0,ae=B=ne=L()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&ie?ie.tween:Te},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:cp(e,n&&!!P._startClamp),end:cp(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(ve&&e){var t=ve.indexOf(w.d)+1;ve[t]=parseFloat(ve[t])+e+Wp,ve[1]=parseFloat(ve[1])+e+Wp,Hm(ve)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||Te&&Te.pause(),Oe=0,R&&(R.uncache=1),F&&nm(e,`refreshInit`,F),De&&(De.pause(),ie.tween&&ie.tween.kill()&&(ie.tween=0)),!O)){for(var r=um.length;r--;)if(um[r].scroller===E&&um[r]!==P)return;nm(E,`resize`,gm),O||nm(E,`scroll`,mm)}},P.kill=function(e,r){P.disable(e,r),Te&&!r&&Te.kill(),o&&delete dm[o];var i=um.indexOf(P);i>=0&&um.splice(i,1),i===Lf&&Pm>0&&Lf--,i=0,um.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||Em||$f||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),H&&[H,U,se,ce].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),Fm===P&&(Fm=0),d&&(R&&(R.uncache=1),i=0,um.forEach(function(e){return e.pin===d&&i++}),i||(R.spacer=0)),t.onKill&&t.onKill(P)},um.push(P),P.enable(!1,!1),Ae&&Ae(P),n&&n.add&&!le){var Pe=P.update;P.update=function(){P.update=Pe,Qd.cache++,V||oe||P.refresh()},Q.delayedCall(.01,P.update),le=.01,V=oe=0}else P.refresh();d&&km()}},e.register=function(t){return Cf||=(Q=t||hp(),mp()&&window.document&&e.enable(),op)},e.defaults=function(e){if(e)for(var t in e)am[t]=e[t];return am},e.disable=function(e,t){op=0,um.forEach(function(n){return n[t?`kill`:`disable`](e)}),nm(wf,`wheel`,mm),nm(Tf,`scroll`,mm),clearInterval(Nf),nm(Tf,`touchcancel`,fp),nm(Df,`touchstart`,fp),em(nm,Tf,`pointerdown,touchstart,mousedown`,up),em(nm,Tf,`pointerup,touchend,mouseup`,dp),kf.kill(),Sp(nm);for(var n=0;n<Qd.length;n+=3)rm(nm,Qd[n],Qd[n+1]),rm(nm,Qd[n],Qd[n+2])},e.enable=function(){if(wf=window,Tf=document,Ef=Tf.documentElement,Df=Tf.body,Q){if(Af=Q.utils.toArray,jf=Q.utils.clamp,Yf=Q.core.context||fp,Hf=Q.core.suppressOverwrites||fp,Xf=wf.history.scrollRestoration||`auto`,Nm=wf.pageYOffset||0,Q.core.globals(`ScrollTrigger`,e),Df){op=1,Zf=document.createElement(`div`),Zf.style.height=`100vh`,Zf.style.position=`absolute`,Am(),lp(),Sf.register(Q),e.isTouch=Sf.isTouch,Jf=Sf.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Gf=Sf.isTouch===1,tm(wf,`wheel`,mm),Of=[wf,Tf,Ef,Df],Q.matchMedia?(e.matchMedia=function(e){var t=Q.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},Q.addEventListener(`matchMediaInit`,function(){Cm(),wm()}),Q.addEventListener(`matchMediaRevert`,function(){return Sm()}),Q.addEventListener(`matchMedia`,function(){Mm(0,1),bm(`matchMedia`)}),Q.matchMedia().add(`(orientation: portrait)`,function(){return hm(),hm})):console.warn(`Requires GSAP 3.11.0 or later`),hm(),tm(Tf,`scroll`,mm);var t=Df.hasAttribute(`style`),n=Df.style,r=n.borderTopStyle,i=Q.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Jp(Df),pf.m=Math.round(a.top+pf.sc())||0,ff.m=Math.round(a.left+ff.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(Df.setAttribute(`style`,``),Df.removeAttribute(`style`)),Nf=setInterval(pm,250),Q.delayedCall(.5,function(){return np=0}),tm(Tf,`touchcancel`,fp),tm(Df,`touchstart`,fp),em(tm,Tf,`pointerdown,touchstart,mousedown`,up),em(tm,Tf,`pointerup,touchend,mouseup`,dp),If=Q.utils.checkPrefix(`transform`),Rm.push(If),Cf=rp(),kf=Q.delayedCall(.2,Mm).pause(),Bf=[Tf,`visibilitychange`,function(){var e=wf.innerWidth,t=wf.innerHeight;Tf.hidden?(Rf=e,zf=t):(Rf!==e||zf!==t)&&gm()},Tf,`DOMContentLoaded`,Mm,wf,`load`,Mm,wf,`resize`,gm],Sp(tm),um.forEach(function(e){return e.enable(0,1)}),o=0;o<Qd.length;o+=3)rm(nm,Qd[o],Qd[o+1]),rm(nm,Qd[o],Qd[o+2])}else Tf&&Tf.addEventListener(`DOMContentLoaded`,function t(){e.enable(),Tf.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(tp=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(Nf)||(Nf=n)&&setInterval(pm,n),`ignoreMobileResize`in t&&(Gf=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(Sp(nm)||Sp(tm,t.autoRefreshEvents||`none`),Uf=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=mf(e),r=Qd.indexOf(n),i=gp(n);~r&&Qd.splice(r,i?6:2),t&&(i?$d.unshift(wf,t,Df,t,Ef,t):$d.unshift(n,t))},e.clearMatchMedia=function(e){um.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(Cp(e)?mf(e):e).getBoundingClientRect(),i=r[n?Pp:Fp]*t||0;return n?r.right-i>0&&r.left+i<wf.innerWidth:r.bottom-i>0&&r.top+i<wf.innerHeight},e.positionInViewport=function(e,t,n){Cp(e)&&(e=mf(e));var r=e.getBoundingClientRect(),i=r[n?Pp:Fp],a=t==null?i/2:t in om?om[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/wf.innerWidth:(r.top+a)/wf.innerHeight},e.killAll=function(e){if(um.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=_m.killAll||[];_m={},t.forEach(function(e){return e()})}},e}();Qm.version=`3.15.1`,Qm.saveStyles=function(e){return e?Af(e).forEach(function(e){if(e&&e.style){var t=xm.indexOf(e);t>=0&&xm.splice(t,5),xm.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),Q.core.getCache(e),Yf())}}):xm},Qm.revert=function(e,t){return wm(!e,t)},Qm.create=function(e,t){return new Qm(e,t)},Qm.refresh=function(e){return e?gm(!0):(Cf||Qm.register())&&Mm(!0)},Qm.update=function(e){return++Qd.cache&&Im(e===!0?2:0)},Qm.clearScrollMemory=Tm,Qm.maxScroll=function(e,t){return xp(e,t?ff:pf)},Qm.getScrollFunc=function(e,t){return gf(mf(e),t?ff:pf)},Qm.getById=function(e){return dm[e]},Qm.getAll=function(){return um.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Qm.isScrolling=function(){return!!ap},Qm.snapDirectional=Qp,Qm.addEventListener=function(e,t){var n=_m[e]||(_m[e]=[]);~n.indexOf(t)||n.push(t)},Qm.removeEventListener=function(e,t){var n=_m[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Qm.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=Q.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&wp(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return wp(a)&&(a=a(),tm(Qm,`refresh`,function(){return a=t.batchMax()})),Af(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Qm.create(t))}),n};var $m=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},eh=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(Sf.isTouch?` pinch-zoom`:``):`none`,t===Ef&&e(Df,n)},th={auto:1,scroll:1},nh=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||Q.core.getCache(i),o=rp(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==Df&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(th[(s=Gp(i)).overflowY]||th[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!gp(i)&&(th[(s=Gp(i)).overflowY]||th[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},rh=function(e,t,n,r){return Sf.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=nh,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&tm(Tf,Sf.eventTypes[0],oh,!1,!0)},onDisable:function(){return nm(Tf,Sf.eventTypes[0],oh,!0)}})},ih=/(input|label|select|textarea)/i,ah,oh=function(e){var t=ih.test(e.target.tagName);(t||ah)&&(e._gsapAllow=!0,ah=t)},sh=function(e){Ep(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=mf(e.target)||Ef,l=Q.core.globals().ScrollSmoother,u=l&&l.get(),d=Jf&&(e.content&&mf(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=gf(c,pf),p=gf(c,ff),m=1,h=(Sf.isTouch&&wf.visualViewport?wf.visualViewport.scale*wf.visualViewport.width:wf.outerWidth)/wf.innerWidth,g=0,_=wp(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=rh(c,e.type,!0,i),x=function(){return y=!1},S=fp,C=fp,w=function(){s=xp(c,pf),C=jf(+!!Jf,s),n&&(S=jf(0,xp(c,ff))),v=Dm},T=function(){d._gsap.y=pp(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=pp(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=pp((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=Qd.cache,Im()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&Q.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return Jf&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=pp((wf.visualViewport&&wf.visualViewport.scale||1)/h),D.pause(),e!==m&&eh(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=Dm},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{Qd.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=$m(p,i,o,xp(c,ff)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=$m(f,i,o,xp(c,pf)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(Jf&&D.vars.scrollY>=s||i>=s-1)&&Q.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),rp()-g>1e3&&(v=0,g=rp())},e.onChange=function(e,t,r,i,a){if(Dm!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&Im()},e.onEnable=function(){eh(c,!n&&`x`),Qm.addEventListener(`refresh`,j),tm(wf,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){eh(c,!0),nm(wf,`resize`,j),Qm.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new Sf(e),o.iOS=Jf,Jf&&!f()&&f(1),Jf&&Q.ticker.add(fp),A=o._dc,D=Q.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:Ym(f,f(),function(){return D.pause()})},onUpdate:Im,onComplete:A.vars.onComplete}),o};Qm.sort=function(e){if(wp(e))return um.sort(e);var t=wf.pageYOffset||0;return Qm.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+wf.innerHeight}),um.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Qm.observe=function(e){return new Sf(e)},Qm.normalizeScroll=function(e){if(e===void 0)return Wf;if(e===!0&&Wf)return Wf.enable();if(e===!1)Wf&&Wf.kill(),Wf=e;else{var t=e instanceof Sf?e:sh(e);return Wf&&Wf.target===t.target&&Wf.kill(),gp(t.target)&&(Wf=t),t}},Qm.core={_getVelocityProp:_f,_inputObserver:rh,_scrollers:Qd,_proxies:$d,bridge:{ss:function(){ap||bm(`scrollStart`),ap=rp()},ref:function(){return Pf}}},hp()&&Q.registerPlugin(Qm);var ch={w:16,h:9.5,y:10.5},lh={en:{title:`ARRIVALS`,open:`OPEN NOW`,cols:[`TYPE OF WORK`,`JOBS`]},nl:{title:`AANKOMST`,open:`NU OPEN`,cols:[`SOORT WERK`,`BANEN`]},es:{title:`LLEGADAS`,open:`ABIERTOS`,cols:[`TIPO`,`EMPLEOS`]},ht:{title:`ARIVE`,open:`OUVÈ`,cols:[`KALITE`,`TRAVAY`]},pap:{title:`YEGADA`,open:`HABRÍ`,cols:[`TIPO`,`TRABOU`]},fr:{title:`ARRIVÉES`,open:`EN COURS`,cols:[`DOMAINE`,`OFFRES`]}},uh={sxm:`SXM TNCM`,sfg:`SFG TFFG`},dh={w:1024,h:608,top:140,row:57},fh=8,ph=`ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono","DejaVu Sans Mono",monospace`;function mh(){return[...document.querySelectorAll(`.house`)].slice(0,fh).map(e=>({name:(e.querySelector(`span:not(.pane)`)?.firstChild?.textContent||``).trim().toUpperCase(),n:(e.querySelector(`.flap`)?.textContent||``).trim()}))}function hh(e,t,n,r,i){let a=lh[i]||lh.en,{w:o,h:s,top:c,row:l}=dh;e.fillStyle=`#0b0f12`,e.fillRect(0,0,o,s),e.fillStyle=`#171d21`,e.fillRect(8,8,o-16,s-16),e.textBaseline=`alphabetic`,e.fillStyle=`#ffffff`,e.font=`800 62px Unbounded, `+ph,e.fillText(a.title,34,84,650),e.textAlign=`right`,e.fillStyle=`#ffc72c`,e.font=`700 34px ${ph}`,e.fillText(uh[r],o-34,47),e.fillStyle=`#d2dde4`,e.font=`600 30px ${ph}`,n&&e.fillText(n+` `+a.open,o-34,84),e.textAlign=`left`,e.fillStyle=`#ffc72c`,e.fillRect(34,102,o-68,4),e.fillStyle=`#d2dde4`,e.font=`700 28px Geist, sans-serif`,e.fillText(a.cols[0],36,134),e.textAlign=`right`,e.fillText(a.cols[1],o-36,134),t.forEach((t,n)=>{let r=c+n*l;e.fillStyle=n%2?`#202a31`:`#2b353b`,e.fillRect(22,r,o-44,l-3),e.textAlign=`left`,e.fillStyle=`#ffffff`,e.font=`700 42px Geist, sans-serif`,e.fillText(t.name,36,r+42,820),e.textAlign=`right`,e.fillStyle=`#ffc72c`,e.font=`700 44px ${ph}`,e.fillText(t.n,o-36,r+43)}),e.textAlign=`left`}function gh(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=dh.w,o.height=dh.h;let s=o.getContext(`2d`),c=mh(),l=document.querySelector(`.cine`)?.dataset.open||``;hh(s,c,l,i,a);let u=e(new C(o));u.colorSpace=Ft,u.anisotropy=4,Promise.all([document.fonts?.load(`800 62px Unbounded`),document.fonts?.load(`700 42px Geist`)]).then(()=>{hh(s,c,l,i,a),u.needsUpdate=!0},()=>{});let d=document.createElement(`canvas`);d.width=1024,d.height=96;let f=d.getContext(`2d`),p=i===`sfg`,m=()=>{f.clearRect(0,0,1024,96),f.fillStyle=p?`#ffffff`:`#0a1422`,f.fillRect(0,0,1024,96),f.fillStyle=p?`#a32f22`:`#ffffff`,f.textAlign=`center`,f.textBaseline=`middle`,f.font=`800 42px Unbounded, `+ph,f.fillText(p?`GRAND CASE L'ESPÉRANCE`:`PRINCESS JULIANA AIRPORT`,512,50,980)};m();let h=e(new C(d));h.colorSpace=Ft,h.anisotropy=4,document.fonts?.load(`800 42px Unbounded`).then(()=>{m(),h.needsUpdate=!0},()=>{});let g=ch,_=[],v=[],y=[],b=r/2,x=(e,t)=>{for(let[n,r]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])_.push(...e(n,r)),v.push(n,r),y.push(t)},S=-4.7,w=p?15.6:16.3;x((e,t)=>[S+36*t,.5,-b-12+(r+24)*e],2),x((e,t)=>[S,.5+(w-.5)*t,b-r*e],1);for(let e=-b;e<=b+.1;e+=r/Math.round(r/(p?5.2:13))){let t=p?.11:.22,n=p?-1.6:-1.2;x((r,i)=>[n,.5+(w-.5)*i,e+t-2*t*r],4)}p?(x((e,t)=>[-.4-6.4*t,w+3.6*t,b+1-(r+2)*e],3),x((e,t)=>[-.4,w-.75+.75*t,b+1-(r+2)*e],6)):(x((e,t)=>[S+6.2*t,w,b-r*e],6),x((e,t)=>[1.5,w+1.5*t,b+.4-(r+.8)*e],3)),x((e,t)=>[-.9,3.2+1.5*t,8-16*e],5),x((e,t)=>[0,g.y-g.h/2-3+(g.h+6)*t,g.w/2+3-(g.w+6)*e],0);let T=e(new z);T.setAttribute(`position`,new _t(_,3)),T.setAttribute(`uv`,new _t(v,2)),T.setAttribute(`kind`,new _t(y,1));let E=[1-dh.top/dh.h,dh.row/dh.h],D=e(new et({transparent:!0,depthWrite:!1,fog:!0,side:2,uniforms:{map:{value:u},signMap:{value:h},creole:{value:+!!p},lit:{value:0},flip:{value:0},fogColor:{value:new H},fogNear:{value:1},fogFar:{value:2e3},sunPx:n.sunPx,sunHaze:n.sunHaze},vertexShader:`attribute float kind; varying vec2 vUv; varying float vKind, vFogDepth; varying vec3 vP, vEye;
      void main(){ vUv = uv; vKind = kind; vP = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
        vec4 mv = modelViewMatrix * vec4(position, 1.); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map, signMap; uniform float creole, lit, flip; uniform vec3 fogColor; uniform float fogNear, fogFar;
      ${n.glsl}
      varying vec2 vUv; varying float vKind, vFogDepth; varying vec3 vP, vEye;
      float hash(float n){ return fract(sin(n * 91.7 + 3.1) * 43758.5453); }
      // Anti-aliased "inside [-w, w]".
      float band(float d, float w){ float a = fwidth(d) + 1e-4; return 1. - smoothstep(w - a, w + a, abs(d)); }
      // The lit hall behind a window: ceiling strips, polished floor, shop fronts, columns and travellers.
      vec3 room(vec3 p, vec3 d, float y0, float y1){
        float depth = 11.;
        float tb = depth / max(-d.x, .05), ty = d.y > 0. ? (y1 - p.y) / max(d.y, 1e-4) : (y0 - p.y) / min(d.y, -1e-4);
        float t = min(tb, ty);
        vec3 q = p + d * t;
        float back = clamp((p.x - q.x) / depth, 0., 1.);
        vec3 c;
        if (ty < tb && d.y > 0.) c = mix(vec3(.6, .57, .52), vec3(1., .96, .86), band(fract(q.z / 3.2) - .5, .07) * band(fract(q.x / 2.4) - .5, .34));
        else if (ty < tb) c = mix(vec3(.5, .46, .4), vec3(.9, .84, .72), back * .5 + .5 * band(fract(q.z / 3.2) - .5, .1));
        else {
          float bay = floor(q.z / 4.3), k = hash(bay + y0);
          c = mix(vec3(.52, .45, .37), vec3(.93, .86, .72), k);
          if (k > .72) c = mix(vec3(.1, .34, .36), vec3(.3, .7, .68), smoothstep(y0, y0 + 3., q.y));
          c = mix(c, vec3(1., .93, .78), band(q.y - y0 - 3.4, .22) * band(fract(q.z / 4.3) - .5, .3));
          c *= .7 + .3 * smoothstep(y0, y0 + 1.6, q.y);
        }
        float tc = 5.5 / max(-d.x, .05);
        vec3 col = p + d * tc;
        if (tc < t) c = mix(c, vec3(.42, .4, .37), band(mod(col.z, 7.8) - 3.9, .28));
        float tp = 2.6 / max(-d.x, .05);
        vec3 m = p + d * tp;
        if (tp < t) {
          float cell = floor(m.z / 1.5), k = hash(cell + y0 * 7.);
          float u = (fract(m.z / 1.5) - .5) * 1.5 + (hash(cell * 3.) - .5) * .5, v = (m.y - y0) / (.9 + .2 * hash(cell * 5.));
          if (k > .55) {
            float head = 1. - smoothstep(.12, .15, length(vec2(u, v - 1.66)));
            float torso = band(u, .25 - .08 * smoothstep(1.2, 1.5, v)) * step(.72, v) * step(v, 1.48);
            float legs = band(abs(u) - .1, .065) * step(v, .74);
            c = mix(c, mix(vec3(.09, .05, .05), vec3(.35, .1, .06), step(.86, k)), max(head, max(torso, legs)));
          }
        }
        return c;
      }
      void main(){
        vec4 c;
        vec3 d = normalize(vP - vEye);
        float z = vP.z, y = vP.y;
        if (vKind < .5) {
          // Board metres from its centre, then the canvas UV of the inner board.
          vec2 m = (vUv - .5) * vec2(${(g.w+6).toFixed(1)}, ${(g.h+6).toFixed(1)});
          vec2 st = m / vec2(${g.w.toFixed(1)}, ${g.h.toFixed(1)}) + .5;
          vec2 e = abs(m) - vec2(${(g.w/2).toFixed(2)}, ${(g.h/2).toFixed(2)});
          float outD = length(max(e, 0.));
          if (outD <= 0.) {
            // Rows flip open top to bottom: each row's text unfolds about its hinge line.
            float r = (${E[0].toFixed(4)} - st.y) / ${E[1].toFixed(4)};
            if (r > 0. && r < ${fh.toFixed(1)}) {
              float k = clamp(flip * ${10 .toFixed(1)} - floor(r), 0., 1.);
              float f = fract(r) - .5;
              if (abs(f) > .5 * k) st.y = ${E[0].toFixed(4)} - (floor(r) + .02) * ${E[1].toFixed(4)};
              else st.y = ${E[0].toFixed(4)} - (floor(r) + .5 + f / max(k, .001)) * ${E[1].toFixed(4)};
            }
            c = texture2D(map, st, -.4);
            c.rgb *= .35 + .75 * lit;
          } else {
            // The board stands off the wall: a tight shadow and a little warm spill.
            c = vec4(.05, .025, .02, .55 * exp(-2.4 * outD));
          }
        } else if (vKind < 1.5) {
          float storey = y < 7.6 ? 0. : 1.;
          float y0 = storey > .5 ? 7.9 : .5, y1 = storey > .5 ? ${w.toFixed(1)} : 7.3;
          vec3 inside = room(vP, d, y0, y1) * (.45 + .6 * lit);
          // The sky in the glass, strongest high up.
          vec3 sky = mix(vec3(.66, .76, .82), vec3(.2, .44, .66), smoothstep(3., 15., y));
          if (creole < .5) {
            c.rgb = mix(inside, sky, .14 + .3 * smoothstep(6., 16., y));
            c.rgb *= 1. + .12 * band(fract((z + y * .55) / 17.) - .5, .09);  // a slant of glare
            float frame = max(band(fract(z / 2.6) - .5, .022), max(band(y - 4.1, .05), band(y - 12.2, .05)));
            c.rgb = mix(c.rgb, vec3(.11, .12, .14), frame * .92);
            float slab = band(y - 7.6, .34);
            c.rgb = mix(c.rgb, vec3(.86, .88, .87), slab);
            c.rgb += vec3(1., .76, .46) * band(y - 7.22, .06) * lit;
          } else {
            // Grand Case: clapboard walls, tall shuttered windows, white trim, a gallery rail upstairs.
            vec3 wall = vec3(.13, .44, .47) * (.86 + .14 * step(.18, fract(y * 3.2))) * mix(vec3(.75, .68, .72), vec3(1.05, .9, .8), smoothstep(0., 15., y));
            float u = mod(z + 2.6, 5.2) - 2.6, wy = storey > .5 ? y - 11.3 : y - 3.3;
            float open = band(u, .85) * band(wy, 2.3), trim = band(u, 1.02) * band(wy, 2.47) - open;
            float shut = band(abs(u) - 1.55, .46) * band(wy, 2.3);
            c.rgb = mix(wall, vec3(.93, .89, .82) * .85, trim);
            c.rgb = mix(c.rgb, vec3(.62, .15, .1) * (.7 + .3 * step(.3, fract(y * 6.))), shut);
            float mullion = max(band(u, .045), band(mod(wy + 2.3, 1.53) - .03, .045));
            c.rgb = mix(c.rgb, mix(inside, vec3(.9, .86, .78), mullion), open);
            float rail = step(7.7, y) * step(y, 9.) * max(band(mod(z, .42) - .21, .045), band(y - 8.93, .09));
            c.rgb = mix(c.rgb, vec3(.95, .91, .83) * .8, max(rail, band(y - 7.55, .3)));
          }
          // Paired sliding glass doors below the airport name, with a lit header and safety stripes.
          if (abs(z) < 5.4 && y < 3.2) {
            float jamb = band(mod(z + .9, 1.8) - .9, .055);
            vec3 glass = mix(inside, vec3(.04,.19,.23), .46);
            glass = mix(glass, vec3(.95,.61,.08), band(y - 1.57, .06));
            c.rgb = mix(glass, vec3(.85,.91,.93), max(jamb,band(y - 3.07,.12)));
          }
          c.a = lit;
        } else if (vKind < 2.5) {
          // Wet concrete: slab joints, the lit front smeared down it, and the stand's paint.
          float out_ = vP.x - ${S.toFixed(1)};
          vec3 base = mix(vec3(.4, .39, .37), vec3(.5, .49, .46), smoothstep(0., 30., out_));
          base *= .93 + .07 * hash(floor(z / 6.) + 17. * floor(vP.x / 6.));
          float joint = max(band(mod(z, 6.) - 3., .04), band(mod(vP.x, 6.) - 3., .04));
          base *= 1. - .3 * joint;
          float streak = .55 + .45 * hash(floor(z / .9)) * (.7 + .3 * sin(z * 2.1));
          base += vec3(.32, .27, .19) * streak * exp(-out_ / 8.) * lit * (creole > .5 ? .5 : .8);
          base = mix(base, vec3(.92, .66, .12) * .75, band(out_ - 17., .11));
          base = mix(base, vec3(.85, .82, .76) * .7, band(out_ - 6.5, .09) * step(.5, fract(z / 2.4)));
          c = vec4(base, lit * (1. - smoothstep(24., 36., out_)) * (1. - smoothstep(${(r/2).toFixed(1)}, ${(r/2+12).toFixed(1)}, abs(z))));
        } else if (vKind < 3.5) {
          if (creole > .5) {
            // Corrugated red tin.
            vec3 tin = vec3(.55, .13, .1) * (.72 + .28 * sin(z * 9.)) * (.8 + .45 * vUv.y);
            tin += vec3(.5, .25, .1) * pow(max(sin(z * 9. + 1.2), 0.), 6.) * .4;
            c = vec4(tin, lit);
          } else {
            vec3 metal = mix(vec3(.6, .53, .52), vec3(.93, .87, .83), vUv.y);
            metal = mix(metal, vec3(.95, .42, .2), band(vUv.y - .12, .05));
            c = vec4(metal * (.55 + .4 * lit), 1.);
          }
        } else if (vKind < 4.5) {
          vec3 post = creole > .5 ? vec3(.93, .89, .82) : vec3(.72, .7, .7);
          c = vec4(post * (.34 + .5 * lit * (1. - .6 * smoothstep(1., 14., y))) * (1. - .45 * abs(vUv.x - .65)), lit);
        } else if (vKind < 5.5) {
          c = texture2D(signMap, vUv);
          c.rgb *= .45 + .55 * lit; c.a = lit;
        } else if (creole > .5) {
          // Scalloped fretwork under the eave.
          float drop = .42 + .3 * abs(sin(z * 3.6));
          c = vec4(vec3(.94, .9, .82) * (.5 + .4 * lit), step(1. - vUv.y, drop) * (1. - band(length(vec2(fract(z * 1.146) - .5, (vUv.y - .7) * .75)), .13)) * lit);
        } else {
          // Canopy soffit: timber slats and downlights.
          vec3 wood = vec3(.34, .19, .11) * (.8 + .2 * step(.25, fract(vP.x * 3.)));
          float lamp = 1. - smoothstep(.1, .2, length(vec2(mod(z, 3.2) - 1.6, mod(vP.x, 2.6) - 1.3)));
          float pool = exp(-1.3 * length(vec2(mod(z, 3.2) - 1.6, mod(vP.x, 2.6) - 1.3)));
          c = vec4(wood + vec3(1., .78, .46) * (lamp + .35 * pool) * lit, 1.);
        }
        c.rgb = mix(c.rgb, mix(fogColor, sunHaze, hazeK()), smoothstep(fogNear, fogFar, vFogDepth) * .8);
        gl_FragColor = c;
        #include <colorspace_fragment>
        ${t}
      }`})),O=new P(T,D);O.frustumCulled=!1;let k=e(St(14,16)),A=e(new pt(k,e(new _e({vertexColors:!0,side:2})),6)),j=new J;[[2,13.9,1.32],[2,-14.2,1.4],[4.5,16,1.15],[1,-18.5,1.3],[1.5,25,1.6],[3,-28,1.5]].forEach(([e,t,n],r)=>{j.position.set(e,.5,t),j.rotation.set(0,r*2.2,0),j.scale.setScalar(n),j.updateMatrix(),A.setMatrixAt(r,j.matrix)}),A.frustumCulled=!1,O.add(A);let M=e(new pt(e(Ht(!0)),A.material,12));for(let e=0;e<M.count;e++){let t=e%2?1:-1;j.position.set(-.4+e*7%5*.67,.5,t*(1.6+Math.floor(e/2)*1.36)),j.rotation.set(0,t*(1.1+e%3),0),j.scale.setScalar(.91+e%4*.05),j.updateMatrix(),M.setMatrixAt(e,j.matrix),M.setColorAt(e,new H([0xffffff,0xffbf99,0x99eeff,0xff9988][e%4]))}return O.add(M),O}var _h=96,vh=`attribute vec4 at; attribute float dry; uniform float clock, level; uniform vec2 size; uniform vec4 strip, rect; uniform sampler2D groundMap;
  varying vec3 vCol;
  void main(){
    float cs = dot(cameraPosition.xz - strip.xy, strip.zw), s = at.x + ${_h}. * floor((cs - at.x) / ${_h}. + .5);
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
  }`.replace(`attribute float dry;`,`attribute float dry; attribute vec2 side;`),yh=`varying vec3 vCol;
  void main(){
    gl_FragColor = vec4(vCol * vec3(1.35, 1.25, 1.05), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function bh(e,t,n,r){let i=e=>{let t=Math.sin(e*12.9898+4.7)*43758.5453;return t-Math.floor(t)},a=[],o=[],s=[],c=(e,t,n,r,i)=>{a.push(e,t,n),o.push(-Math.sin(r)*i,Math.cos(r)*i)};for(let e=0;e<11;e++){let t=e*2.4,n=.5*i(e+.5)**.5,r=.06+.2*i(e+9),o=.2+.26*i(e+17),l=Math.cos(t)*n,u=Math.sin(t)*n,d=a.length/3,f=Math.cos(t*1.7)*r,p=Math.sin(t*1.7)*r;c(l,0,u,t,-.009),c(l,0,u,t,.009),c(l+f*.35,o*.6,u+p*.35,t,-.007),c(l+f*.35,o*.6,u+p*.35,t,.007),c(l+f,o,u+p,t,0),s.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}let l=[],u=[];for(let e=0;e<6500;e++){let n=_h*i(e+6e3),r=t.width/2+5.6+24*i(e+3e3)**1.4,a=(i(e+.3)>.5?1:-1)*r,o=Math.sin(n*Math.PI/12+a*.31)*Math.cos(a*.23+n*Math.PI/24);l.push(n,a,.55+.5*i(e+2e3)+.25*o,i(e+1e3)*6.28),u.push(Math.min(1,Math.max(0,.5-.35*o+.7*(i(e+4e3)-.5))))}let d=e(new Tt),f=n.airport.ground;d.setAttribute(`position`,new _t(a,3)),d.setAttribute(`side`,new _t(o,2)),d.setIndex(s),d.setAttribute(`at`,new qe(new Float32Array(l),4)),d.setAttribute(`dry`,new qe(new Float32Array(u),1));let m=new P(d,e(new et({vertexShader:vh,fragmentShader:yh,side:2,uniforms:{clock:r,groundMap:{value:n.groundMap},level:{value:n.airport.runway.elevation},size:{value:new p(t.length,t.width)},strip:{value:new ie(...t.a,...t.d)},rect:{value:new ie(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0)}}})));return m.frustumCulled=!1,m.name=`grass`,m}var xh={size:[1024,1152],cells:{frond:[0,0,512,128],frondB:[512,0,512,128],broadleaf:[0,128,256,256],seagrape:[256,128,256,256],flamboyant:[512,128,256,256],scrub:[768,128,256,256],mangrove:[0,384,256,256],bb_palm:[0,640,256,256],bb_broadleaf:[256,640,256,256],bb_seagrape:[512,640,256,256],bb_flamboyant:[768,640,256,256],bb_scrub:[0,896,256,256],bb_mangrove:[256,896,256,256]}},Sh=e=>new URL(Object.assign({"./tex/bark-n.webp":ua,"./tex/bark.webp":da,"./tex/cumulus.webp":fa,"./tex/detail.webp":pa,"./tex/env.webp":ma,"./tex/facade-m.webp":ha,"./tex/facade-n.webp":ga,"./tex/facade.webp":_a,"./tex/sand.webp":va,"./tex/sky.webp":ya,"./tex/veg.webp":ba,"./tex/water.webp":xa})[`./tex/${e}.webp`],import.meta.url).href,[Ch,wh]=xh.size,Th=e=>{let[t,n,r,i]=xh.cells[e];return new ie(t/Ch,n/wh,r/Ch,i/wh)},Eh=[`palm`,`seagrape`,`broadleaf`,`flamboyant`,`scrub`,`mangrove`],Dh=[[0,0,7.2,.3],[2.8,1.7,.9,.18],[4.8,4.2,4.2,.3],[6.2,2.6,4.6,.34],[1.5,.9,.1,.1],[3,1.8,1.3,.2]],Oh=[11,6.8,12.5,14,3.6,6.8],kh=[[50,230,1500],[60,220,700],[75,330,1700],[75,330,1700],[50,180,600],[60,220,900]],Ah=[6,4,7.5,9,2.5,4.5],jh=.12;function Mh(e){let t=le(e);for(let t of e)t.dispose();return t}function Nh(e,t,n,r,i,a,o,s){let c=new z,l=e.length/3;c.setAttribute(`position`,new _t(e,3)),c.setAttribute(`normal`,new _t(t,3)),c.setAttribute(`uv`,new _t(n,2));let u=e=>Float32Array.from({length:l},(t,n)=>typeof e==`function`?e(n):e);return c.setAttribute(`part`,new _t(u(i),1)),c.setAttribute(`along`,new _t(u(a),1)),c.setAttribute(`tip`,new _t(u(o),1)),c.setAttribute(`shade`,new _t(u(s),1)),r&&c.setIndex(r),c}function Ph(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[];for(let l=0;l<e;l++){let u=l/(e-1),d=(n+(r-n)*u)*(1+.5*Math.max(0,1-u*9)**2);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2;a.push(Math.cos(n)*d,0,Math.sin(n)*d),o.push(Math.cos(n),0,Math.sin(n)),s.push(e/t*.6,u*i/1.6),c.push(u)}}for(let n=0;n<e-1;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+1,a=r+t+1,o=a+1;l.push(r,a,i,i,a,o)}return Nh(a,o,s,l,0,e=>c[e],0,e=>.45+.55*c[e])}function Fh(e,t,n,r,i,a,o,s,c=1){let[l,u,d,f]=(({x:e,y:t,z:n,w:r})=>[e,t,n,r])(Th(s)),p=[],m=[],h=[],g=Math.cos(e),_=Math.sin(e);for(let e=0;e<=a;e++){let s=e/a,h=t*s,v=.3+n*Math.sin(s*Math.PI*.85)-r*s*s;for(let e of o?[-1,0,1]:[-1,1]){let t=e*i/2*(.18+.82*Math.sin(Math.PI*s)**.65)*(1.12-.32*s),n=Math.abs(t)*(.23+.55*s);p.push(g*h-_*t,v-n,_*h+g*t),m.push(l+d*Math.min(1,s*c),u+f*(e*.5+.5))}}let v=o?3:2;for(let e=0;e<a;e++)for(let t=0;t<v-1;t++){let n=e*v+t,r=n+1,i=n+v,a=i+1;h.push(n,i,r,r,i,a)}let y=Nh(p,p.map(()=>0),m,h,1,1,0,0),b=p.length/3;y.setAttribute(`tip`,new _t(Float32Array.from({length:b},(e,t)=>Math.floor(t/v)/a),1)),y.setAttribute(`shade`,new _t(Float32Array.from({length:b},(e,t)=>.55+.45*Math.floor(t/v)/a),1)),y.computeVertexNormals();let x=y.attributes.normal;for(let e=0;e<x.count;e++){let t=x.getY(e)<0?-.55:.55,n=x.getX(e)*t,r=x.getY(e)*t,i=x.getZ(e)*t,a=Math.hypot(n,r+.65,i);x.setXYZ(e,n/a,(r+.65)/a,i/a)}return y}function Ih(e){let t=[],n=(e,t)=>Array.from({length:e},(n,r)=>t(r/e,r));if(e===0){t.push(Ph(7,6,.235,.128,7.2)),n(18,(e,n)=>{let r=n*.618%1;t.push(Fh(e*Math.PI*2+n%3*.18,3+2.4*r,2.1-1.2*r,.8+2.6*r,1.85,4,!0,n%2?`frondB`:`frond`))});let e=new Ce(.17,0);for(let n=0;n<5;n++){let r=e.clone(),i=n/5*Math.PI*2,a=r.attributes.position.count;r.translate(Math.cos(i)*.3,-.2-n%2*.12,Math.sin(i)*.3),r.setAttribute(`uv`,new _t(new Float32Array(a*2),2));for(let[e,t]of[[`part`,2],[`along`,1],[`tip`,0],[`shade`,.6]])r.setAttribute(e,new _t(new Float32Array(a).fill(t),1));t.push(r)}}else t.push(Ph(3,4,.235,.128,7.2)),n(9,(e,n)=>{let r=n*.618%1;t.push(Fh(e*Math.PI*2,3.2+2*r,1.6-.8*r,.9+2.2*r,2.2,2,!1,n%2?`frondB`:`frond`))});return Mh(t.map(e=>e.index?e.toNonIndexed():e))}function Lh(e){let t=3,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[Ph(2,4,1,.75,4)];if(!e)for(let e=0;e<3;e++){let t=Ph(2,3,.49,.14,2),{position:n,part:i}=t.attributes;for(let t=0;t<n.count;t++)i.setX(t,-1),n.setY(t,e*2.094);r.push(t)}let i=e?9:24,a=[],o=[],s=[],c=[];for(let t=0;t<i;t++){let r=t<3,i=t%3,l=i*2.094+(n()-.5)*1.4,u=r?0:(t%2?-.36:.32)+n()*.36-i*.12,d=r?-.35+t*.4:e?u:.68*u,f=r?.09:(e?.44:.31)+.21*n(),p=[Math.cos(l)*f,d,Math.sin(l)*f],m=l+n()-.5,h=r?.16:.35+n()*.95,g=(e?1.14:.92)*(r?1.28:.9+n()*.24),_=[-Math.sin(m),0,Math.cos(m)],v=[-Math.sin(h)*Math.cos(m),Math.cos(h),-Math.sin(h)*Math.sin(m)],y=[Math.cos(m)*Math.cos(h),Math.sin(h),Math.sin(m)*Math.cos(h)];for(let[t,n]of[[0,0],[1,0],[0,1],[1,1]]){let r=e?0:t===n?-.22:.11,i=[0,1,2].map(e=>p[e]+(_[e]*(t-.5)+v[e]*(n-.5)+y[e]*r)*g),l=Math.hypot(...i)||1;a.push(...i),o.push(i[0]/l,i[1]/l,i[2]/l),s.push(t,1-n),c.push(.5+.5*Math.min(1,Math.max(0,(i[1]+.8)/1.6)))}}let l=[];for(let e=0;e<i;e++)l.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2);return r.push(Nh(a,o,s,l,1,1,e=>1,e=>c[e])),Mh(r.map(e=>e.index?e.toNonIndexed():e))}function Rh(){return Nh([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,1,1,0,0,1,0],[0,1,2,1,3,2],3,1,0,1)}var zh=`
  attribute vec4 iA, iB;                // x, y, z, scale; yaw, species, seed, fade (negative = the incoming half of a dissolve)
  attribute float part, along, tip, shade;
  uniform bool layered; uniform float clock; uniform vec3 eye; uniform vec4 shape[6]; uniform float board[6]; uniform vec4 cellB[6], cellA[6];
  #ifdef DEPTH
  uniform vec4 window;                  // the shadow window: x, z of its centre and the radius that holds it
  #endif
  uniform vec2 span;                    // Fly mode's patches: metres where cards give way to billboards, and where trees end
  varying vec2 vUv; varying vec3 vN, vWorld; varying float vPart, vFade, vShade, vSeed, vSp; varying float vFogDepth;
  void main(){
    float seed = iB.z, sc = iA.w * mix(.86, 1.18, fract(seed * 5.7)), phase = seed * 6.2832;
    int sp = int(iB.y + .5);
    vSp = iB.y; vSeed = seed; vFade = iB.w; vPart = part; vShade = shade; vUv = uv;
    #ifdef PATCH
    // A patch is planted once and never touched again: its level of detail is decided here, not on the processor.
    float away = distance(iA.xyz, eye), left = clamp((span.x * 1.12 - away) / (span.x * .24), 0., 1.);
    bool gone;
    if (part > 2.5) { vFade = left > 0. ? -left : 1.; sc *= 1. - smoothstep(span.y * .7, span.y, away); gone = left >= 1. || away > span.y; }
    else { vFade = left; gone = left <= 0.; }
    if (gone) { gl_Position = vec4(2., 2., 2., 1.); return; }
    #endif
    float gust = .65 + .35 * sin(clock * .31 + iA.x * .013 + iA.z * .009);
    float sway = (sin(clock * 1.15 + phase) * .6 + sin(clock * 1.93 + phase * 1.7) * .4) * gust;
    vec2 wind = vec2(-.85, -.53);        // the trades blow from the east north east
    mat2 R = mat2(cos(iB.x), sin(iB.x), -sin(iB.x), cos(iB.x));
    vec3 local, n = normal, world;
    if (part > 2.5) {
      // billboard: a square on its foot that turns about the vertical toward the camera
      float s = board[sp] * sc;
      vec3 base = iA.xyz; vec2 f = normalize(eye.xz - base.xz + 1e-4); vec3 right = vec3(f.y, 0., -f.x);
      world = base + right * (position.x + (seed - .5) * position.y * .26) * s
                   + vec3(0., position.y * s * (.88 + seed * .21), 0.);
      vec4 c = cellB[sp]; vUv = c.xy + uv * c.zw;
      #ifdef PATCH
      if (sp > 0) world.y -= s * .3;  // the crowns close into one canopy instead of standing on stems
      // The card is lit as the round crown it stands for: its sides and foot turn away from the light.
      n = normalize(vec3(f.x, 0., f.y) * .55 + right * position.x * 1.5 + vec3(0., position.y * 1.5 - .35, 0.));
      vShade = mix(.5, 1., smoothstep(.1, .85, position.y));
      #else
      n = vec3(f.x, .3, f.y);
      vShade = mix(.8, 1., position.y);
      #endif
    } else {
    #ifdef PALM
      float Hs = 7.2 * mix(.82, 1.25, fract(seed * 7.13)); int v = int(floor(seed * 3.));
      vec3 bp = v == 0 ? vec3(.9, 1.8, 0.) : v == 1 ? vec3(2.5, 1.5, 0.) : vec3(1.5, 2.2, .5);  // lean, curve, wiggle
      float t = part < .5 ? along : 1.;
      local = part < .5 ? vec3(position.x, along * Hs, position.z) : position + vec3(0., Hs, 0.);
      local.x += bp.x * pow(t, bp.y); local.z += bp.z * sin(t * 5.) * t;
      local.y -= bp.x * pow(t, bp.y) * .12 * t;
      float flutter = tip * tip;
      local += vec3(sin(clock * 3.1 + phase + position.x * 1.7) * .1, sin(clock * 2.3 + phase * 2. + position.z * 1.3) * .18, sin(clock * 2.7 + phase + position.y) * .1) * flutter * gust;
      world = vec3((R * local.xz).x, local.y, (R * local.xz).y);
      n = vec3((R * n.xz).x, n.y, (R * n.xz).y);
      world.xz += wind * sway * (.16 * t * t * Hs / 7.2 + .06 * flutter);
      world = iA.xyz + vec3(0., -.25, 0.) + world * sc;
    #else
      vec4 sh = shape[sp];
      if (part < .5) {
        local = vec3(position.x * sh.w, along * (sh.z + sh.y * .86), position.z * sh.w);
        #ifndef PATCH
        if (part < -.5) {
          local.y = mix(sh.z * .7, sh.z + sh.y, along);
          local.xz += vec2(cos(position.y),sin(position.y)) * along * sh.x * .56;
        }
        #endif
      }
      else {
        local = position * vec3(sh.x, sh.y, sh.x) + vec3(0., sh.z + sh.y * .8, 0.);
        local.xz *= vec2(.88 + .28 * seed, 1.08 - .21 * seed);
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
        local += vec3(sin(clock * 2.9 + phase + position.x * 6.), sin(clock * 2.2 + position.z * 5.), sin(clock * 2.6 + phase + position.y * 4.)) * .05 * sh.y * gust;
      }
      world = vec3((R * local.xz).x, local.y, (R * local.xz).y);
      n = vec3((R * n.xz).x, n.y, (R * n.xz).y);
      world.xz += wind * sway * .035 * (part < .5 ? 0. : sh.y);
      world = iA.xyz + vec3(0., -.15, 0.) + world * sc;
      #ifdef PATCH
      world.y -= sh.z * .8 * sc;
      #endif
    #endif
      if (part > .5 && part < 1.5) {
        #ifdef PALM
          vUv = uv;
        #else
          vec4 c = cellA[sp]; vUv = c.xy + uv * c.zw;
        #endif
      }
    }
    vN = n; vWorld = world;
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    #ifdef DEPTH
    // Billboards are the far level and a camera-facing card makes a wrong shadow: they cast none, nor does a tree outside the window.
    if (part > 2.5 || length(iA.xz - window.xy) > window.z) gl_Position = vec4(2., 2., 2., 1.);
    #endif
    #include <fog_vertex>
  }`,Bh=`
  uniform sampler2D atlas; varying vec2 vUv; varying float vPart, vFade;
  void main(){
    if (vFade < .999) {
      float b = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      if (vFade > 0. ? b > vFade : b < -vFade) discard;
    }
    if ((vPart > .5 && vPart < 1.5 || vPart > 2.5) && texture2D(atlas, vUv).a < .42) discard;
    gl_FragColor = vec4(1.);
  }`,Vh=`
  uniform sampler2D atlas, bark, barkN; uniform float canopy; uniform vec3 eye, keyDir, keyCol, ambCol, gndCol, sunDir; uniform float clock;
  uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }
  varying vec2 vUv; varying vec3 vN, vWorld; varying float vPart, vFade, vShade, vSeed, vSp;
  #include <fog_pars_fragment>
  void main(){
    if (vFade < .999) {
      float b = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      if (vFade > 0. ? b > vFade : b < -vFade) discard;
    }
    vec3 N = normalize(vN), albedo; float thin = 1.;
    if (vPart < .5) {
      albedo = texture2D(bark, vUv).rgb;
      vec3 bn = texture2D(barkN, vUv).xyz * 2. - 1., T = normalize(vec3(-N.z, 0., N.x + 1e-4));
      N = normalize(N + T * bn.x * .8 + vec3(0., 1., 0.) * bn.y * .8);
      albedo *= vec3(.8, .78, .74);
      thin = 0.;
    } else if (vPart < 2.5 && vPart > 1.5) { albedo = vec3(.3, .22, .1); thin = 0.; }
    else {
      vec4 c = texture2D(atlas, vUv);
      if (c.a < .42) discard;
      // Island foliage is olive, not lime. From the air it also has to sit in the photographed canopy (canopy = 1).
      albedo = mix(c.rgb, vec3(dot(c.rgb, vec3(.35, .55, .1))) * vec3(1.02, 1.06, .74), mix(.3, .42, canopy)) * mix(.92, .5, canopy);
      float k = fract(vSeed * 13.7);
      albedo *= mix(vec3(.9, .96, .86), vec3(1.1, 1.04, .92), k);  // each tree a little different
      #ifdef PATCH
      albedo *= mix(vec3(.72, .84, .7), vec3(1.5, 1.32, 1.05), fract(vSeed * 91.3));
      #endif
    }
    vec3 L = normalize(keyDir), V = normalize(vWorld - eye);
    float ndl = dot(N, L);
    float front = max(ndl, 0.) * (1. - .35 * thin) + .35 * thin * (ndl * .5 + .5), back = max(-ndl, 0.) * thin;
    float behind = pow(max(dot(V, normalize(sunDir)), 0.), 3.) * thin;  // the sun itself behind the leaf, seen from the camera
    vec3 amb = mix(gndCol, ambCol, N.y * .5 + .5);
    float sh = vShade * vShade;
    vec3 lit = albedo * (amb * sh + keyCol * .3183 * front * mix(.55, 1., vShade))
             + albedo * vec3(1., .9, .45) * keyCol * .3183 * (back * .6 + behind * mix(1.6, .8, canopy)) * vShade;
    #ifndef PATCH
    // glints: the odd leaf catching the sun straight back at the camera
    vec2 gc = floor(vUv * 40.);
    float spark = step(.93, fract(sin(dot(gc, vec2(12.9898, 78.233)) + vSeed * 9.) * 43758.5453));
    float gl = pow(max(dot(reflect(V, N), normalize(sunDir)), 0.), 28.) * spark * (.55 + .45 * sin(clock * 2.3 + dot(gc, vec2(1.7, 2.9))));
    lit += keyCol * .3183 * gl * thin * 1.3;
    // a warm edge where trunks and crowns turn toward the sun
    float rim = pow(1. - max(dot(N, -V), 0.), 2.2) * max(dot(N, normalize(sunDir)) + .25, 0.);
    lit += albedo * vec3(1., .66, .32) * keyCol * .3183 * rim * 1.05 * vShade;
    #endif
    gl_FragColor = vec4(lit, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    ${ct}
  }`,Hh=(e,t)=>Promise.all([zt(`trees_${e}.bin`,t),...[`veg`,`bark`,`bark-n`].map(e=>Xe(`${e}.webp`,Sh(e),t))]);async function Uh(e,t,n,r,i,a,o,s=Hh(t,o)){let c={value:0},[l,d,f,m]=await s;for(let t of[d,f,m])t.anisotropy=4,e(t);d.colorSpace=f.colorSpace=Ft,f.wrapS=f.wrapT=m.wrapS=m.wrapT=D;let h=l.byteLength/12,g=h,_=new Float32Array(g),v=new Float32Array(g),y=new Float32Array(g),b=new Uint8Array(g),x=new Float32Array(g),S=new Float32Array(g),C=new Float32Array(g),w=[],{x0:E,x1:O,z0:k,z1:A}=n.airport.ground,j=new DataView(l);for(let e=0;e<h;e++)_[e]=j.getFloat32(e*12,!0),y[e]=j.getFloat32(e*12+4,!0),b[e]=j.getUint8(e*12+8),S[e]=.8+j.getUint8(e*12+9)/255*.5,x[e]=j.getUint8(e*12+10)/255*6.2832,C[e]=j.getUint8(e*12+11)/255,v[e]=r(_[e],y[e]),_[e]>E&&_[e]<O&&y[e]>k&&y[e]<A&&w.push(e);let M={...Y.clone(X.fog),...i,atlas:{value:d},bark:{value:f},barkN:{value:m},layered:{value:!1},clock:a,canopy:c,span:{value:new p(150,800)},eye:{value:new u},keyDir:{value:new u(.5,.8,.35)},keyCol:{value:new H(1,.8,.6)},ambCol:{value:new H(.5,.55,.6)},gndCol:i.gndCol??{value:new H(.3,.25,.18)},shape:{value:Dh.map(e=>new ie(...e))},board:{value:Oh},cellA:{value:Eh.map(e=>Th(e===`palm`?`frond`:e===`seagrape`?`broadleaf`:e))},cellB:{value:Eh.map(e=>Th(`bb_`+(e===`seagrape`?`broadleaf`:e)))}},N=t=>e(new et({uniforms:M,vertexShader:zh,fragmentShader:Vh,side:2,fog:!0,defines:t})),F=N({PALM:1}),ee=N({}),te={value:new ie},ne=t=>e(new et({uniforms:{...M,window:te},vertexShader:zh,fragmentShader:Bh,defines:{...t,DEPTH:1}})),re=ne({PALM:1}),I=ne({}),L=[],R=(t,n,r,i)=>{let a=new Tt;a.index=t.index;for(let e of Object.keys(t.attributes))a.setAttribute(e,t.attributes[e]);let o=new qe(new Float32Array(g*4),4).setUsage(Ee),s=new qe(new Float32Array(g*4),4).setUsage(Ee);a.setAttribute(`iA`,o),a.setAttribute(`iB`,s),a.instanceCount=0,e(a);let c=new P(a,n);c.name=r,c.frustumCulled=!1,i<2&&(c.castShadow=!0,c.customDepthMaterial=n===F?re:I);let l={mesh:c,g:a,A:o,B:s,n:0,tris:(t.index?t.index.count:t.attributes.position.count)/3};return L.push(l),l},z=[Ih(0),Ih(1),Rh()].map((e,t)=>R(e,F,`palm${t}`,t)),ae=[Lh(0),Lh(1),Rh()].map((e,t)=>R(e,ee,`tree${t}`,t)),B=new Me,V=new T;new Lt;let oe=M.eye.value,U={total:h,drawn:0};function se(e,t,{light:n,dir:r,fog:i,focus:a,extent:o}){M.layered.value=t>0,oe.setFromMatrixPosition(e.matrixWorld),B.setFromProjectionMatrix(V.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),M.keyDir.value.copy(r),te.value.set(a.x,a.z,o*1.6,0),M.keyCol.value.copy(n.color).multiplyScalar(n.intensity),M.ambCol.value.copy(i).multiplyScalar(.62);let s=[.62,.85,1][t],l=t?h:Math.floor(h*.6);for(let e of L)e.n=0;let u=B.planes,d=c.value,f=d?w.length:l;for(let e=0;e<f;e++){let t=d?w[e]:e;if(t>=l)break;let n=b[t],r=kh[n],i=_[t]-oe.x,a=v[t]-oe.y,o=y[t]-oe.z,c=r[2]*s,f=Math.sqrt(i*i+a*a+o*o);if(f>c)continue;let p=Ah[n]*S[t],m=!0;for(let e=0;e<6;e++)if(u[e].normal.x*_[t]+u[e].normal.y*(v[t]+p*.5)+u[e].normal.z*y[t]+u[e].constant<-p){m=!1;break}if(!m)continue;let h=n?ae:z,g=r[0]*s,T=r[1]*s,E=(e,r)=>{let i=h[e],a=i.n++*4;i.A.array[a]=_[t],i.A.array[a+1]=v[t],i.A.array[a+2]=y[t],i.A.array[a+3]=S[t],i.B.array[a]=x[t],i.B.array[a+1]=n,i.B.array[a+2]=C[t],i.B.array[a+3]=r},D=(e,t,n)=>Math.min(1,Math.max(.001,(e-t)/(n-t))),O=e=>D(e*1.12-f,0,e*2*jh);f<g*1.12&&E(0,f<g*.88?1:O(g)),f>g*.88&&f<T*1.12&&E(1,f<g*1.12?-O(g):f<T*.88?1:O(T)),f>T*.88&&E(2,f<T*1.12?-O(T):f<c*.88?1:D(c-f,0,c*.12))}U.drawn=0;for(let e of L){e.g.instanceCount=e.n,e.mesh.visible=e.n>0,U.drawn+=e.n*e.tris;for(let t of[e.A,e.B])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}}let ce=N({PALM:1,PATCH:1}),W=N({PATCH:1});function G(t){let n=(t,n)=>{let r=e(new Tt),i=new P(r,n);r.index=t.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`])r.setAttribute(e,t.attributes[e]);return i.frustumCulled=i.matrixAutoUpdate=i.visible=!1,i},r=()=>[0,1].map(()=>new qe(new Float32Array(t*4),4)),i=r(),a=r(),o=n(ae[2].g,W),s=n(z[1].g,ce),c=n(ae[1].g,W);for(let[e,[t,n]]of[[o,i],[s,i],[c,a]])e.geometry.setAttribute(`iA`,t),e.geometry.setAttribute(`iB`,n);let l=0,u=0;return{meshes:[o,s,c],fill(e){e.sort((e,t)=>(e[5]>0)-(t[5]>0)),l=Math.min(e.length,t),u=0;for(let t=0;t<l;t++){let[n,r,a,o,s,c,l]=e[t];i[0].array.set([n,r,a,o],t*4),i[1].array.set([s,c,l,1],t*4),c||u++}a[0].array.set(i[0].array.subarray(u*4,l*4)),a[1].array.set(i[1].array.subarray(u*4,l*4));for(let e of[...i,...a])e.needsUpdate=!0;o.geometry.instanceCount=l,s.geometry.instanceCount=u,c.geometry.instanceCount=l-u},show(e,t){o.visible=e&&l>0,s.visible=e&&t&&u>0,c.visible=e&&t&&l>u}}}return{meshes:L.map(e=>e.mesh),update:se,canopy:c,patch:G,span:M.span.value,stats:()=>({instances:h,trianglesNow:U.drawn,X:_,Y:v,Z:y,SP:b})}}var Wh={grid:8,cell:128,gutter:2,cells:{W1:[0,3.2,3.2],W2:[1,3.2,3.2],W3:[2,3.2,3.2],W4:[3,3.2,3.2],SHOP:[4,3.2,3.2],BLANK:[5,3.2,3.2],CRE1:[6,3.2,3.2],CRE2:[7,3.2,3.2],CRE3:[8,3.2,3.2],ARCADE:[9,3.2,3.2],LOGGIA:[10,3.2,3.2],STAIR:[11,3.2,3.2],RAIL:[12,3.2,1.1],TRIM:[13,1.6,1.6],GINGER:[14,1.6,.6],TILE:[15,2.4,2.4],TIN:[16,2.4,2.4],FLAT:[17,4,4],PLINTH:[18,3.2,1.6],DECK:[19,2.4,2.4],HANGAR:[20,3.2,3.2],GLASSWALL:[21,3.2,3.2],SEAM:[22,2.4,2.4],AWNING:[23,1.2,1.2]}},Gh={sxm:{lanes:[[[-410.4,17.7],[-410.5,26.6],[-412.3,37.2],[-418.3,51.2],[-425.8,61.1],[-430.3,65.2],[-448.4,76.7]],[[-315.2,56.8],[-294.6,46.1],[-289.6,42.1],[-281.2,31.8],[-274.1,14.4],[-272.7,-3.1]],[[-272.7,-3.1],[-268.5,9.2],[-265.3,15],[-259.1,23],[-253.7,28.1],[-239.9,36.6],[-219.3,42.5]],[[-137.9,30.3],[-121.8,20],[-116.6,15.5],[-107.7,4.4],[-102,-8.9],[-99.9,-26.5]],[[-99.9,-26.5],[-92.3,-9.9],[-83.5,.3],[-76.8,5.6],[-68.8,9.9],[-59.5,13.3],[-43.3,16.1]],[[-1112,118],[-1002.1,149.9],[-985,153.3],[-968.3,154.4]],[[-482,-155.2],[-469.2,-153.9],[-456.7,-150.1],[-447,-142.2],[-438.5,-133],[-431.8,-119.4]],[[-422.3,-60.1],[-417.2,-50.4],[-411.5,-44.8],[-404,-40.9],[-392.4,-39],[-123,-80.3],[-90.2,-85],[-63,-87.6]],[[-232.9,-63.7],[-226.5,-66.2],[-220.8,-70.2],[-217.1,-75],[-214.5,-80.9],[-213.3,-90.8],[-219.9,-134.3],[-222,-141],[-230,-146.4],[-238,-148.6],[-248.3,-147.5],[-410.6,-123.1],[-424,-122],[-430.3,-125.2],[-438.5,-133]],[[-420.1,-176.2],[-427.8,-168.4],[-432.1,-160.2],[-434.4,-150],[-435,-139.9],[-414.7,-9.1]],[[-410.6,-123.1],[-416.5,-120.6],[-421.1,-116.4],[-424.7,-111.4],[-428.5,-99.5]],[[-213.3,-90.8],[-210.1,-84.3],[-205.2,-78.3],[-199.3,-73.8],[-191.6,-71],[-187.1,-70.3],[-182.2,-71]],[[-392.4,-39],[-399.5,-36.4],[-407.9,-29.2],[-412.7,-20.4],[-414.7,-9.1]],[[163.9,-97.8],[173.9,-29.8],[173.3,-24.9],[171.4,-20.7],[167.3,-16.4],[163.7,-14.8]],[[-800.8,66.3],[-804.8,57.3],[-814.4,47.6],[-824.1,43.1],[-834,41.4],[-840.1,41.5],[-1026.7,69.2],[-1047.2,74.9],[-1068.3,85.8],[-1105.3,113.4],[-1118.6,121.7],[-1125.8,129.4],[-1130.4,139.8],[-1131.5,144.6],[-1131,155.1],[-1126.6,166.2],[-1120.9,173.7],[-1109.7,180.6],[-1099,182.9],[-1089.6,181.6],[-1080.8,178.3],[-1070.5,169.5]],[[-279.4,-41.4],[-283.4,-47.8],[-288.4,-51.8],[-296.8,-54]],[[-106.3,-65.7],[-109.6,-73.7],[-114.3,-77.5],[-123,-80.3]],[[-106.3,-65.7],[-105.1,-71],[-102.2,-76.4],[-98.2,-80.6],[-90.2,-85]],[[-279.4,-41.4],[-274.1,-52.5],[-271.7,-55.2],[-266.9,-58]],[[-99.9,-26.5],[-106.3,-65.7]],[[-272.7,-3.1],[-279.4,-41.4]],[[-414.7,-9.1],[-410.4,17.7]],[[-410.4,17.7],[-406.5,30.2],[-400.2,39.6],[-394,46.5],[-387.4,51.9],[-378.5,57.1],[-372.1,59.2],[-352.7,62.4]],[[980.6,-136.8],[989.9,-139.7],[999.7,-145.5],[1091.3,-216.3],[1104,-215.1],[1113.5,-210.7],[1120.8,-205.2],[1129.2,-194.1],[1132.3,-184.5],[1132.7,-178],[1131.7,-167.5],[1128.8,-159],[1122.7,-150.4],[1113.6,-142.7],[1107.6,-139.1],[1099.5,-136.7],[1090.5,-136.5],[1083.9,-137.4],[1076.1,-140],[1069.1,-144.3],[1063.9,-149.3]],[[1043.7,-146.3],[1052,-144.9],[1056.8,-140.5],[1119.2,-63.9]],[[980.6,-136.8],[985.6,-134.7],[989.3,-130.7],[993.3,-116.2],[1003.2,-48.1]],[[-435.3,-168],[-343.4,-219]],[[-840.9,135.3],[-825.8,129.1],[-813.8,119.3],[-808.4,112.5],[-802.4,101],[-799.6,88.5],[-798.8,78.9],[-800.8,66.3]],[[-798.8,78.9],[-794,91.1],[-787.5,100.7],[-782.6,105.7],[-767.1,115.9],[-747.6,121.4]],[[-800.8,66.3],[-803.1,49.1],[-802.8,38.8],[-800.5,29.1],[-797.1,22],[-792.8,15.3],[-787.5,9.8]],[[-840.1,41.5],[-829.1,37.8],[-814.6,30.1],[-799.2,19.4],[-787.5,9.8]],[[-787.5,9.8],[-672.7,-85.5],[-626,-122.8],[-615.7,-129.7],[-595.4,-138.6],[-464.7,-157.4],[-450.5,-160.2],[-435.3,-168]],[[173.9,-29.8],[176.1,-24.9],[179.6,-21.3],[184.1,-18.8],[190.7,-18.8]],[[1129.6,-138.6],[1156.3,-112],[1165.9,-100.3],[1173.8,-87.7],[1177.6,-84.7],[1182.7,-83.8],[1249.1,-93.8],[1257.7,-94.2],[1262.2,-91.5],[1264.1,-88.2],[1267.9,-66.7]],[[1239.4,-62.5],[1236.4,-83.5],[1233.8,-87.5],[1227.9,-90.6]],[[1211.1,-58.3],[1207.8,-79.8],[1204.9,-84.2],[1199.4,-86.3]]],stands:{A1:[[-549.3,-145.3],[-566.1,-274.4]],A2:[[-476.6,-155.9],[-493.7,-285.7]],A3:[[-435,-139.9],[-437.5,-158.7],[-435.5,-171.9],[-413.6,-200.2],[-407.9,-213.3],[-405.4,-225.3],[-408.8,-240.7],[-415.1,-250.1],[-422.1,-297]],A4:[[-343.4,-219],[-333.3,-227],[-329.8,-237.4],[-329.8,-247],[-334.4,-257.2],[-340.4,-264.3],[-343.8,-266.8],[-350,-309.1]],B2:[[-637.4,-113.7],[-706.7,-203]],B3:[[-672.7,-85.5],[-739.6,-167.2]],B1:[[-615.7,-129.7],[-634.6,-235]],B5:[[-509.3,-151.2],[-500,-114.1],[-490.6,-52.2]],B4:[[-537.4,-44.7],[-553.2,-144.8]],C7:[[-357.7,-77.7],[-365.4,-129.9]],C8:[[-325.2,-82.6],[-333,-134.9]],C9:[[-292.1,-87.8],[-300.6,-140]],C10:[[-260.6,-92.3],[-268.2,-144.9]],C3:[[-270.2,-165.4],[-272.3,-178.4],[-270.8,-183],[-272.2,-185.6],[-276,-187.1],[-278.4,-186.4],[-280.7,-182.3],[-274.8,-144]],C5:[[-343.6,-180.6],[-336.8,-134.2]],C6:[[-370.1,-164.6],[-364.9,-130]],C4:[[-303.1,-160.6],[-305.4,-173.5],[-305.2,-179.2],[-307.8,-181.4],[-310.2,-181.5],[-312.2,-180.7],[-314.3,-177.5],[-306.7,-139]],C2:[[-238.1,-169.8],[-240.7,-189.2],[-243.2,-191.1],[-245.6,-191.2],[-247.8,-190.5],[-249.1,-188.8],[-242.9,-148.1]],C1:[[-222.1,-152.8],[-209.6,-170.3],[-210.1,-173.1],[-215.3,-175.2],[-235.9,-148]],C11:[[-168.7,-114.5],[-171,-123],[-173.4,-124.3],[-178.2,-122.1],[-178.6,-118.4],[-171.8,-72.6]],C12:[[-138.2,-118.7],[-138.5,-120.8],[-136.9,-124.9],[-137.3,-127.2],[-139.1,-128.3],[-140.8,-129.2],[-144.6,-128.4],[-146.9,-126.2],[-147.1,-124.1],[-139.7,-77.7]]},bridges:[[[-369.9,-318.3],[-367.2,-301],[-346.1,-283]],[[-444.4,-307.1],[-441.8,-287.7],[-418,-269.5]],[[-519.8,-295.7],[-516.8,-275.9],[-490.1,-258.5]],[[-586.2,-285.6],[-582.8,-263.9],[-562.8,-249]]]},sfg:{lanes:[[[6328.7,-6597],[6340.2,-6597.3],[6348.7,-6599.1],[6355.6,-6602.1],[6361.2,-6605.8],[6365.8,-6610.7],[6372,-6620.5]],[[6533.4,-6535.2],[6520.7,-6542.5],[6513.1,-6550.5],[6509.7,-6556.6],[6506.5,-6567.7],[6506.7,-6579.3]],[[6506.7,-6579.3],[6504.1,-6574],[6500,-6569.2],[6492.4,-6562.5],[6486.7,-6559.3],[6474,-6556.2],[6463,-6556.4]],[[6372,-6620.5],[6371.4,-6609.2],[6372.6,-6602.3],[6375,-6596.6],[6378,-6590.6],[6383.4,-6584.9],[6392.6,-6577.7]],[[6511.5,-6595.2],[6506.7,-6579.3]],[[6372,-6620.5],[6384.7,-6660.6],[6387,-6676.4],[6391.9,-6694.7]],[[6387,-6676.4],[6387.6,-6673.9],[6391.9,-6671.4],[6505.6,-6636.4],[6512.7,-6633.1],[6518.4,-6626.1],[6519,-6620.8],[6511.5,-6595.2]],[[6483.4,-6643.2],[6490.2,-6644],[6494.4,-6648.8],[6504.9,-6684],[6505.1,-6688.4],[6500.7,-6693.8],[6479,-6700.9],[6472.3,-6700.5],[6468,-6696.3],[6457.6,-6663.4],[6457.6,-6659],[6459.4,-6654.7],[6464.5,-6649]],[[6457.6,-6663.4],[6452.8,-6658.2],[6448,-6656.3],[6442.8,-6655.7]],[[6494.4,-6648.8],[6494.6,-6644.4],[6499.3,-6638.3]],[[6461.9,-6677.2],[6468.2,-6680.9],[6493.2,-6674.7],[6497.4,-6671.9],[6499.5,-6665.5]],[[6412.7,-6665],[6420.3,-6667.1],[6425.4,-6672.3],[6431.8,-6692.5]],[[6426.7,-6675.5],[6426.6,-6667.7],[6429.2,-6662.9],[6433.3,-6658.6]],[[6519,-6620.8],[6525.3,-6643.7],[6528.6,-6645.5],[6536.3,-6644.4],[6539.8,-6645.8],[6543,-6652.9],[6542,-6655.6],[6537.9,-6659.1],[6511.2,-6667.5],[6506.1,-6667.9],[6499.5,-6665.5]],[[6543,-6652.9],[6544.5,-6656.3],[6551.1,-6659.1],[6555.7,-6658.8],[6573.9,-6653.8],[6578.3,-6650.1],[6579.9,-6646.3],[6578.9,-6638.9],[6577.2,-6636.7],[6573.3,-6634.5],[6568.3,-6634.2],[6533.9,-6644.7]],[[6578.9,-6638.9],[6578.5,-6634.8],[6581.4,-6630.3],[6618,-6620.1]],[[6580,-6642.9],[6582.5,-6644.9],[6586.3,-6644.9],[6603.8,-6639.7],[6607.1,-6636.5],[6608,-6633.2]],[[6580,-6642.9],[6587.4,-6670.2],[6589,-6672.7],[6595.8,-6672.5],[6612.6,-6667.7],[6615,-6664],[6614.9,-6660.5],[6606.6,-6628],[6605.1,-6625.7],[6600.7,-6624.8]],[[6614.9,-6660.5],[6615.6,-6663.1],[6618.1,-6665.4],[6622.2,-6665.4],[6628.4,-6663.6]],[[6611.3,-6668.4],[6622.2,-6665.4]],[[6606.6,-6628],[6606.8,-6625.1],[6609.9,-6622.4]],[[6608,-6633.2],[6609.3,-6635.4],[6612.3,-6637],[6621.6,-6634.9]],[[6583.8,-6656.8],[6585.2,-6658.4],[6588.8,-6659.2],[6607.6,-6654.5],[6610.6,-6652.3],[6612,-6649]],[[6612,-6649],[6615.1,-6651.2],[6617.6,-6651.3],[6625,-6649.1]],[[6543.5,-6655],[6549,-6673.3],[6548.3,-6677.1],[6545.9,-6679.7],[6542.5,-6681.6],[6514.8,-6689.4],[6509.4,-6688.1],[6504.9,-6684]],[[6549,-6673.3],[6552,-6677.5],[6558.3,-6679.9],[6570.3,-6677.2],[6574.6,-6677.6],[6578.8,-6680.4],[6581.9,-6687.7],[6585.8,-6690.1],[6626.6,-6698.3],[6631,-6700.8],[6632.7,-6703],[6642.2,-6737.5],[6641,-6743.7],[6636.6,-6747.4],[6609.2,-6755.7],[6602.9,-6755.3],[6599.5,-6753.1],[6598.5,-6751.2],[6580.8,-6685.7]],[[6593.2,-6731.6],[6595.2,-6734.4],[6600,-6736.6],[6616.7,-6738.2]],[[6589,-6716.2],[6590.7,-6718.8],[6596.2,-6721.7],[6636.3,-6729.1],[6640.9,-6732.7]],[[6584.8,-6700.3],[6589.2,-6705.3],[6630.4,-6713.1],[6634.4,-6715.2],[6637,-6718.4]],[[6632.7,-6703],[6627.8,-6685.4],[6623.4,-6682.8],[6611.9,-6680.6]],[[6561.8,-6703.9],[6578.2,-6698.7],[6581.2,-6694.5],[6581.8,-6689.4]],[[6565.8,-6718.5],[6582.3,-6712.8],[6585.1,-6708.6],[6585.8,-6704.1]],[[6570,-6733.1],[6585.6,-6727.8],[6588.8,-6724.1],[6589.8,-6719.1]],[[6574,-6747.4],[6590.4,-6741.8],[6592.6,-6738.9],[6593.6,-6733.2]],[[6577.9,-6762.1],[6594.1,-6756.6],[6597.2,-6752],[6597.7,-6748.3]],[[6570.3,-6677.2],[6579.6,-6674.6],[6583.1,-6672.1],[6585.1,-6668.5],[6585.7,-6663.8]],[[6384.7,-6660.6],[6386.9,-6664],[6391,-6666.7],[6404.3,-6671.1],[6412.2,-6675.5],[6415.7,-6679.1],[6425,-6707.5]],[[6417.5,-6683.1],[6416,-6677.9],[6416.3,-6670.7],[6418.7,-6666.4],[6423.8,-6661.5]]],stands:{},bridges:[]}},Kh=`#f6f7f6`,qh=`#a8b7c4`,Jh=`#204657`,Yh=`#273443`,Xh=`#ffcb42`,Zh=[0,1,0],Qh=[0,-1,0],$h=(e,t)=>Math.atan2(e[0]-t[0],t[1]-e[1]),eg=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function tg(e,t,n,r,i=1){let a=Math.cos(r)*i,o=Math.sin(r)*i;return(r,s,c)=>[e+a*r-o*c,t+s*i,n+o*r+a*c]}function ng(e,t){let n=new Map;function r(r,i,a=Zh,o=`BLANK`,s=0){let c=i+o;if(!n.has(c)){let e=new H(i);n.set(c,{tint:e,accent:e,cells:t(o),seed:1})}let l=s?[[0,0],[s,0],[s,1],[0,1]]:[[.3,.3],[.7,.3],[.7,.7],[.3,.7]];if(r.length>4)for(let t=1;t<r.length-1;t++)e.poly([r[0],r[t],r[t+1]],l,[1,1,1],n.get(c),a);else e.poly(r,l,[1,1,1,1],n.get(c),a)}function i(e,t,n,i=`BLANK`){for(let a=0;a<e.length;a++){let o=(a+1)%e.length,s=e[a],c=e[o];r([s,c,t[o],t[a]],n,[c[2]-s[2],0,s[0]-c[0]],i,i===`GLASSWALL`?Math.max(1,Math.round(Math.hypot(c[2]-s[2],c[0]-s[0])/3)):0)}}function a(e,t,n,a,o,s,c,l,u){let d=n=>[e(t-o/2,n,a-c/2),e(t+o/2,n,a-c/2),e(t+o/2,n,a+c/2),e(t-o/2,n,a+c/2)],f=d(n),p=d(n+s);i(f,p,l,u),r(p,l),r(f,l,Qh)}return{face:r,sides:i,box:a}}function rg(e,t,n,r,i,a,o){let{face:s,box:c,sides:l}=ng(e,t),u=n===`sxm`?8:4,d=(e,t)=>Array.from({length:u},(n,s)=>{let c=Math.PI*(2*s+1)/u,l=t/Math.cos(Math.PI/u);return r(a*l*Math.cos(c),i+e,o*l*Math.sin(c))}),f=d(.1,1.43),p=d(4.1,1.44);l(d(-2.1,.93),d(-.4,1.35),qh),l(d(-.4,1.43),f,Kh),s(f,qh),l(d(.1,1.12),d(3.55,1.35),Jh,`GLASSWALL`),l(d(3.55,1.44),p,Kh),s(p,Kh),s(d(3.55,1.44),qh,Qh),c(r,0,i+4.1,0,4,1.2,3,qh);for(let e of[-2.9,0,2.9])c(r,e,i+4.1,0,.16,e?3.1:5.6,.16,Yh);return c(r,0,i+9.7,0,.48,.4,.48,`#fc4a28`),i+10.1}function ig(e,t,n,r,i,a){let{face:o,box:s}=ng(e,t),c=n===`sxm`;for(let{a:e,b:t,len:n,n:o}of r){if(n<9)continue;let r=tg(e[0],i,e[1],Math.atan2(t[1]-e[1],t[0]-e[0])),l=a-i,u=Math.max(1,Math.round(n/(c?10:5))),d=o[1]<0?3.8:1.35;s(r,n/2,l-.56,-d/2,n,.62,d+.18,c?Kh:`#2d9595`),c&&s(r,n/2,6.16,-.4,n,.48,.96,qh);for(let e=0;e<u;e++)s(r,(e+.5)*n/u,-.42,-d*.74,.45,l,.45,c?Kh:`#69bbc0`)}if(c)return a+.6;function l(e,t,n,r,i){for(let a of[-1,1])o([e(-t,0,a*n),e(t,0,a*n),e(0,r,a*n)],Kh,[0,0,a]),o([e(0,r,-n),e(0,r,n),e(a*t,0,n),e(a*t,0,-n)],i,Zh,`SEAM`,n/1.2)}return l(tg(6459,a,-6739,.266+Math.PI/2),13.8,33,4.2,`#d35e62`),l(tg(6473,a,-6746,.266),7,11,5.5,`#ade1bd`),a+5.5}function ag({face:e,box:t},n,r,i){let a=(e,t,r,i=0)=>Array.from({length:8},(a,o)=>{let s=o*Math.PI/4;return n(i+t*Math.cos(s),r+t*Math.sin(s),e)}),o=(t,n,r)=>{for(let i=0;i<8;i++){let a=(i+1)%8;e([t[i],t[a],n[a],n[i]],r,[0,0,0])}},s=[[-5,.16,3.45],[-4,1.14,3.65],[-1.4,1.98,4],[24,1.98,4],[33,.4,5.45]].map(e=>a(...e));for(let e=1;e<s.length;e++)o(s[e-1],s[e],Kh);e(s[0].reverse(),Kh,[0,0,0]),e(s.at(-1),qh,[0,0,0]);for(let s of[-1,1]){let c=i?5.4:3.25,l=[n(s*1.4,c,6),n(s*18,c+.9,i?7:13),n(s*18,c+.9,i?8.8:14.8),n(s*1.4,c,14)];if(e(l,`#d8e0e5`),e(l,qh,Qh),!i){let t=n(s*19,c+2.65,14.3);e([l[1],t,l[2]],r,Zh),e([l[1],t,l[2]],r,Qh)}let u=[n(0,5.8,25),n(s*6.6,6.6,29),n(s*6.6,6.6,30.4),n(0,5.8,30.4)];e(u,Kh),e(u,qh,Qh);let d=s*5.7,f=i?5:2,p=a(6,1.17,f,d),m=a(10,.9,f,d);o(p,m,r),e(p.reverse(),Yh,[0,0,0]),e(m,Yh,[0,0,0]),i&&(t(n,d-.1,1.7,5.8,.26,6.6,.18,Yh),t(n,d,4.86,5.8,6.6,.28,.18,Yh)),t(n,s*2.15,0,11,.58,c,1.24,Yh),t(n,s*1.94,4.17,12,.12,.39,24,Jh),t(n,s*1.18,4.32,-2.7,.73,.52,1.23,Jh),e([n(0,5.4,24),n(0,10.7,28.2),n(0,10.7,32.4),n(0,5.4,32)],r,[s,0,0]),e([n(0,10.7,28.2),n(0,12.4,29.5),n(0,12.4,32.5),n(0,10.7,32.4)],Kh,[s,0,0])}t(n,0,0,.35,.42,2.6,1,Yh)}function og(e,t,n,r,i){let a=ng(e,t),{face:o,box:s}=a,{bridges:c,lanes:l,stands:u}=Gh[n];function d(e,t,n,r){for(let a=Math.floor((e-r)/16);a<=Math.floor((e+r)/16);a++)for(let e=Math.floor((t-r)/16);e<=Math.floor((t+r)/16);e++)i.set(a+`,`+e,Math.max(n,i.get(a+`,`+e)||0))}for(let e of[...l,...Object.values(u)])for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t],a=eg(n,i);if(a<.2)continue;let s=tg(n[0],0,n[1],$h(n,i)),c=(e,t)=>{let n=s(e,0,t);return n[1]=r(n[0],n[2])+.09,n};for(let e=0;e<a;e+=7){let t=Math.min(a,e+7);o([c(-.18,e),c(.18,e),c(.18,t),c(-.18,t)],Xh)}}for(let[e,t,n]of c){let i=r(...t);for(let[r,a,o]of[[e,t,6.1],[t,n,5.25]]){let e=tg(r[0],i,r[1],$h(r,a)),t=eg(r,a);s(e,0,o,t/2,3.65,3.2,t+.33,Kh),s(e,0,o+.7,t/2,3.71,1.55,t,Jh);for(let n=2;n<t;n+=4)s(e,0,o,n,3.77,3.25,.17,qh);s(e,0,-1,t-2,1.05,o+1,1.8,qh),s(e,0,o-.45,t,4.12,4.09,3.95,Kh);for(let n=0;n<t+4;n+=4){let[t,,r]=e(0,0,n);d(t,r,i+o+3.7,3)}}}function f(e,t,n,i,o=!1){let s=$h(e,t),c=r(...e),l=tg(e[0],c,e[1],s,n);ag(a,l,i,o);for(let e of[3,12,23,30]){let[t,,r]=l(0,0,e);d(t,r,c+n*(e===30?12.5:6.6),(e===12?18:5)*n)}}if(n===`sxm`){for(let[e,t]of[[`A1`,`#318bb6`],[`A3`,`#df5935`],[`A4`,`#214d75`]]){let n=u[e].at(-1),r=c.find(([,,e])=>eg(e,n)<31)[2],i=u[e].at(-2),a=tg(r[0],0,r[1],$h(n,i)),[o,,s]=a(3.8,0,0),[l,,d]=a(3.8,0,10);f([o,s],[l,d],1,t)}for(let e of[`B3`,`C8`]){let[t,n]=u[e];f(n,t,.53,`#125583`,!0)}}else f([6413,-6708],[6404,-6676],.65,`#dc582d`,!0),f([6501,-6688],[6494,-6649],.67,`#2782a0`,!0),f([6540,-6663],[6534,-6645],.48,`#162c52`,!0)}var sg=new URL(new URL(`town-BWYC4Cbu.json`,import.meta.url).href,``+import.meta.url).href,cg=e=>new URL(Object.assign({"./tex/bark-n.webp":ua,"./tex/bark.webp":da,"./tex/cumulus.webp":fa,"./tex/detail.webp":pa,"./tex/env.webp":ma,"./tex/facade-m.webp":ha,"./tex/facade-n.webp":ga,"./tex/facade.webp":_a,"./tex/sand.webp":va,"./tex/sky.webp":ya,"./tex/veg.webp":ba,"./tex/water.webp":xa})[`./tex/${e}.webp`],import.meta.url).href,lg=e=>Wh.cells[e][0],ug=e=>Wh.cells[e],dg=Math.PI/180,fg={sxm:{walls:[`#f4f1ea`,`#ece3d2`,`#f2e6c9`,`#e9d3c0`,`#dbe6e8`,`#f0dfd9`,`#f7f3ea`,`#e8dcc6`,`#f1c9a8`,`#cfe3df`],roofs:[`#b5583b`,`#a64a30`,`#c26a4b`,`#9d4a36`],tin:[`#8e949a`,`#a9aeb2`,`#7f8a93`,`#b8432f`,`#6f8a7c`],flat:[`#f1f0eb`,`#e7e6e0`,`#dedbd2`,`#c98a70`],resort:[`#f7f5f0`,`#f4f1ea`,`#efe9dc`,`#f2e8d5`,`#f6efe3`,`#e8f0f0`,`#f3e4d4`],accent:[`#2e8f91`,`#2c6a4f`,`#264a73`,`#c9573a`,`#f4f1ea`,`#d9a432`]},sfg:{walls:[`#f2a48b`,`#8fd0c8`,`#f4d27a`,`#a9d8a0`,`#93c2e6`,`#f6b9a0`,`#f3efe6`,`#e98a78`,`#f08f5a`,`#f7e08e`],roofs:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#3f6f8f`,`#8c9298`,`#7a2f27`],tin:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#8c9298`,`#5f7f8e`,`#b8432f`],flat:[`#ece9e2`,`#d8d6cf`,`#c4c2bb`],resort:[`#f2a48b`,`#f4d27a`,`#f3efe6`],accent:[`#2f6f55`,`#1f5c8b`,`#b8432f`,`#e6b422`,`#f3efe6`,`#2a8f8a`,`#d9622b`]}},pg=[`#d9dcde`,`#cfd3d6`],mg=(e,t=0,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function hg(e){let t=Math.floor(e*4294967296)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var gg=(e,t)=>e[Math.floor(t()*e.length)%e.length],_g=(...e)=>{let t=e.map(lg);for(;t.length<4;)t.push(t[t.length-1]);return t[0]+32*t[1]+1024*t[2]+32768*t[3]},vg=(e,t)=>new H(e).offsetHSL(0,(t()-.5)*.05,(t()-.5)*.05);function yg(e,t){let n=e.dx/2,r=e.dz/2,i=new Map,a=(a,o)=>{let s=a*100003+o,c=i.get(s);return c===void 0&&i.set(s,c=t(e.x0+a*n,e.z0+o*r)),c},o=(t,i)=>{let o=(t-e.x0)/n,s=(i-e.z0)/r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=a(c,l),p=a(c+1,l),m=a(c,l+1),h=a(c+1,l+1);return u+d<=1?f+u*(p-f)+d*(m-f):h+(1-u)*(m-h)+(1-d)*(p-h)};return o.sx=n,o.sz=r,o.x0=e.x0,o.z0=e.z0,o}function bg(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[i],[s,c]=t[r];o>e[1]!=c>e[1]&&e[0]<a+(e[1]-o)/(c-o)*(s-a)&&(n=!n)}return n}var xg=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0)/2;function Sg(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[(r[1]-a[1])/s,-(r[0]-a[0])/s],u=[(o[1]-r[1])/c,-(o[0]-r[0])/c],d=l[0]+u[0],f=l[1]+u[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=t/Math.max(.35,d*l[0]+f*l[1]);return[r[0]-d*m,r[1]-f*m]})}function Cg(){let e={pos:[],nor:[],uv:[],col:[],acc:[],cel:[],idx:[]},t=0,n=(n,r,i,a,o)=>(e.pos.push(n[0],n[1],n[2]),e.nor.push(r[0],r[1],r[2]),e.uv.push(i[0],i[1]),e.col.push(a.tint.r,a.tint.g,a.tint.b),e.acc.push(a.accent.r,a.accent.g,a.accent.b,o),e.cel.push(a.cells,a.seed),t++);return{a:e,poly:(t,r,i,a,o)=>{let[s,c,l]=t,u=(c[1]-s[1])*(l[2]-s[2])-(c[2]-s[2])*(l[1]-s[1]),d=(c[2]-s[2])*(l[0]-s[0])-(c[0]-s[0])*(l[2]-s[2]),f=(c[0]-s[0])*(l[1]-s[1])-(c[1]-s[1])*(l[0]-s[0]),p=Math.hypot(u,d,f);if(p<1e-6)return;u/=p,d/=p,f/=p;let m=u*o[0]+d*o[1]+f*o[2]<0;m&&(u=-u,d=-d,f=-f);let h=t.map((e,t)=>n(e,[u,d,f],r[t],a,i[t]));for(let n=1;n<t.length-1;n++)e.idx.push(h[0],h[m?n+1:n],h[m?n:n+1])}}}var wg=150,Tg=520;function Eg(e,t){let{key:n,B:r,groundAt:i,eyes:a,inland:o,boardRow:s,props:c,roofs:l,decal:u}=t,[d,f,m,h,g,_,v,y,b,x,S,C,w,T,E]=e,D=[];for(let t=15;t<e.length;t+=2)D.push([e[t],e[t+1]]);let O=fg[n],k=hg(mg(_*.37,v*.41,d)),A=Math.cos(y),j=Math.sin(y),M=4*b*x*S/100,N=S>=(d>=2?94:86)&&e!==s,P=(e,t,n)=>[_+e*A-n*j,t,v+e*j+n*A],F=xg(D)>0?D:D.slice().reverse(),ee,te;N?(ee=[[-b,-x],[b,-x],[b,x],[-b,x]].map(([e,t])=>[_+e*A-t*j,v+e*j+t*A]),te=[E,C,T,w]):(ee=F,te=ee.map(()=>0));let ne=ee.map((e,t)=>{let n=ee[(t+1)%ee.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1e-6;return{a:e,b:n,len:r,n:[(n[1]-e[1])/r,-(n[0]-e[0])/r],clear:te[t],long:N?Math.abs((n[0]-e[0])*A+(n[1]-e[1])*j)>r*.7:r>6}}),re=1e9,I=-1e9,L=(e,t)=>{let n=i(e,t);n<re&&(re=n),n>I&&(I=n)};for(let e of ne)for(let t=0,n=Math.max(1,Math.ceil(e.len/2));t<=n;t++)L(e.a[0]+(e.b[0]-e.a[0])*t/n,e.a[1]+(e.b[1]-e.a[1])*t/n);let ie=ee.map(e=>e[0]),R=ee.map(e=>e[1]);for(let e=Math.ceil((Math.min(...ie)-i.x0)/i.sx)*i.sx+i.x0;e<Math.max(...ie);e+=i.sx)for(let t=Math.ceil((Math.min(...R)-i.z0)/i.sz)*i.sz+i.z0;t<Math.max(...R);t+=i.sz)bg([e,t],ee)&&L(e,t);L(_,v);let z=Math.max(re+(I-re)*.5+.15,I-1.5),ae=re-.5,B;B=d===2?`terminal`:d===3?`hangar`:d===4?`tower`:m===4?`chapel`:n===`sxm`?d===1&&M>300?`resort`:d===1||m===3&&M>200?`villa`:m===1?`restaurant`:m===2?`shop`:m===6||M>900&&f<10?`shed`:M>650?`block`:M>170?`villa`:`cottage`:d===1||m===3?`guesthouse`:m===1?`restaurant`:m===2?`shop`:m===6?`shed`:M>600?`block`:M>230&&k()<.35?`guesthouse`:`creole`;let V=1e9,oe=z+f/2;for(let e=0;e<a.length;e+=3)V=Math.min(V,(a[e]-_)**2+(a[e+1]-oe)**2+(a[e+2]-v)**2);V=Math.sqrt(V);let U=d>=2||V<wg?0:V<Tg?1:2,se=B===`terminal`?new H(gg(pg,k)):B===`tower`?new H(`#d9dcde`):B===`hangar`?new H(`#d3d8dc`):vg(gg(B===`resort`?O.resort:O.walls,k),k),ce=vg(gg(O.accent,k),k),W=Math.floor(k()*90)+1,G=(e,t=se,n=ce)=>({cells:_g(...e),tint:t,accent:n,seed:W,tw:ug(e[0])[1],th:ug(e[0])[2]}),le=G([`PLINTH`],se.clone().multiplyScalar(.88)),ue=G([`TRIM`],new H(`#ffffff`)),de=(...e)=>r.poly(...e),fe=[0,1,0],pe=(e,t,n,r,{vt:i=r.th,ao0:a=1,ao1:o=1,u0:s=0,v0:c=0}={})=>{let l=Math.max(1,Math.round(e.len/r.tw));de([[e.a[0],t,e.a[1]],[e.b[0],t,e.b[1]],[e.b[0],n,e.b[1]],[e.a[0],n,e.a[1]]],[[s,c],[s+l,c],[s+l,c+(n-t)/i],[s,c+(n-t)/i]],[a,a,o,o],r,[e.n[0],0,e.n[1]])},K=(e,t,n,r)=>de(e,e.map(r),e.map(()=>1),t,n),me=B===`hangar`||B===`tower`||B===`terminal`?1:Math.max(1,Math.floor(f/2.9+.3)),he=B===`hangar`||B===`terminal`||B===`tower`?f:Math.min(3.4,Math.max(2.7,f/me)),ge=e===s,_e=B===`tower`&&n===`sfg`?11.5:me*he,q=z+(ge?n===`sxm`?17:5.1:_e);n===`sxm`&&(d===3||_===-646.8&&v===-24.9)&&c.hangars.push({loop:ee,floorY:z,Htop:q,obb:N});let ve={resort:[`ARCADE`,`ARCADE`,`W3`,`ARCADE`],block:m===2?[`SHOP`,`SHOP`,`W4`,`W1`]:[`W1`,`W4`,`W2`,`W1`],villa:[`W3`,`W1`,`W2`,`W1`],cottage:[`W2`,`W1`,`W2`,`W3`],shop:[`SHOP`,`SHOP`,`W4`,`SHOP`],restaurant:[`W4`,n===`sfg`?`CRE3`:`W3`,`W4`,`W2`],creole:[`CRE1`,`CRE2`,`CRE1`,`CRE3`],guesthouse:[`CRE1`,`CRE3`,`CRE2`,`CRE1`],chapel:[`W1`,`W1`,`W3`,`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[B],ye={resort:U===0?[`W3`,`W1`,`W3`,`W4`]:[`LOGGIA`,`LOGGIA`,`W3`,`W1`],block:[`W1`,`W4`,`W1`,`W2`],villa:[`W2`,`W1`,`W3`,`W4`],cottage:[`W2`,`W1`,`W2`,`W1`],shop:[`W1`,`W4`,`W2`,`W1`],restaurant:[`W4`,`W2`,`W4`,`W1`],creole:[`CRE1`,`CRE3`,`CRE1`,`CRE2`],guesthouse:[`CRE1`,`CRE3`,`CRE1`,`CRE3`],chapel:[`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[B],be={resort:[`BLANK`,`W1`,`BLANK`,`STAIR`],block:[`BLANK`,`W1`],terminal:[`BLANK`],tower:[`BLANK`],shed:[`HANGAR`],hangar:[`HANGAR`]}[B],xe=G(ve),Se=G(ye),Ce=be&&G(be),we=G([`BLANK`]),Te=B!==`hangar`&&B!==`shed`&&B!==`tower`&&me>1||ge&&n===`sxm`,J=B===`terminal`?z+6.4:z+he,Ee=B===`terminal`||B===`hangar`||B===`shed`||B===`tower`?3.2:he,De=U===2||U===1&&z-re<.9;for(let e of ne){let t=e.long||!Ce,n=t?xe:Ce,r=t?Se:Ce,i=De?ae:z,a=De?{v0:(ae-z)/Ee}:{};De||pe(e,ae,z,le,{vt:1.6,ao0:.74,ao1:.96}),e.len<2.2?pe(e,z,q,we):Te?(pe(e,i,J,n,{vt:Ee,ao0:De?.68:.62,ao1:.97,...a}),pe(e,J,q,r,{vt:Ee,ao0:.97,ao1:1})):pe(e,i,q,n,{vt:Ee,ao0:De?.7:.66,ao1:1,...a})}let Oe=n===`sxm`,Y;Y=B===`terminal`||B===`tower`||B===`block`?`flat`:B===`hangar`||B===`shed`?`gable`:h===1?`flat`:h===3?`gable`:h===2||h===4?`hip`:{resort:`flat`,villa:k()<.5?`hip`:`flat`,shop:Oe?`flat`:`gable`,restaurant:Oe?`flat`:`hip`,cottage:k()<.5?`hip`:`gable`,creole:`gable`,chapel:`gable`,guesthouse:`hip`}[B],!N&&Y!==`flat`&&(Y=S>62?`pyr`:`flat`);let ke=!Oe||B===`shed`||B===`restaurant`||B===`cottage`&&k()<.4,Ae=vg(Y===`flat`?gg(O.flat,k):B===`hangar`||B===`shed`?`#aab0b6`:gg(ke?O.tin:O.roofs,k),k);ge&&Ae.set(Oe?`#ffffff`:`#ba5754`);let je=ge?`SEAM`:Y===`flat`?`FLAT`:B===`hangar`?`SEAM`:ke||B===`shed`?`TIN`:`TILE`,Me=G([je],Ae,Ae),Ne=ug(je)[1],Pe=new H(`#ffffff`),Fe=G([`BLANK`]),Ie=q,Le=U===2||!N?0:Math.max(0,Math.min(B===`creole`||B===`guesthouse`?.6:.45,g/2-.08));if(Y===`flat`){let e=U>0?0:B===`terminal`?.5:B===`tower`?.3:.6,t=e?Sg(ee,.2):ee,n=t.map(e=>new p(e[0],e[1]));for(let[e,r,i]of bt.triangulateShape(n,[]))K([[t[e][0],q,t[e][1]],[t[r][0],q,t[r][1]],[t[i][0],q,t[i][1]]],Me,fe,e=>[e[0]/Ne,e[2]/Ne]);if(e){let n=G([`BLANK`],Pe);for(let t of ne)pe(t,q,q+e,Fe,{vt:3.2,ao0:.96,ao1:1});t.forEach((r,i)=>{let a=(i+1)%t.length,o=t[a],s=ee[i],c=ee[a],l=Math.hypot(o[0]-r[0],o[1]-r[1])||1e-6,u=[-(o[1]-r[1])/l,0,(o[0]-r[0])/l];de([[r[0],q,r[1]],[o[0],q,o[1]],[o[0],q+e,o[1]],[r[0],q+e,r[1]]],[[0,0],[l/3.2,0],[l/3.2,e/3.2],[0,e/3.2]],[.62,.62,.92,.92],Fe,u),de([[s[0],q+e,s[1]],[c[0],q+e,c[1]],[o[0],q+e,o[1]],[r[0],q+e,r[1]]],[[0,0],[1,0],[1,1],[0,1]],[1,1,1,1],n,fe)}),Ie+=e}}else if(Y===`pyr`){let e=Math.min(3.4,.3*Math.sqrt(M)+.6),t=ee.reduce((e,t)=>[e[0]+t[0]/ee.length,e[1]+t[1]/ee.length],[0,0]),n=e*1.35;for(let r of ne)de([[r.a[0],q,r.a[1]],[r.b[0],q,r.b[1]],[t[0],q+e,t[1]]],[[0,0],[r.len/Ne,0],[r.len/2/Ne,n/Ne]],[1,1,1],Me,[r.n[0],.8,r.n[1]]);Ie+=e}else{let e=B===`hangar`?9:B===`shed`?12:B===`creole`||B===`chapel`?36:B===`guesthouse`?30:24,t=x,n=b,r=Math.min(Math.tan(e*dg),(B===`hangar`||B===`shed`?2.6:3.4)/t),i=Math.min(Le,.35),a=q-Le*r,o=q+t*r,s=Math.hypot(t+Le,o-a),c=(e,t,n)=>P(e,t,n);if(Y===`gable`){let e=(2*n+2*i)/Ne;for(let r of[-1,1])de([c(-n-i,a,r*(t+Le)),c(n+i,a,r*(t+Le)),c(n+i,o,0),c(-n-i,o,0)],[[0,0],[e,0],[e,s/Ne],[0,s/Ne]],[1,1,1,1],Me,[-j*r,.8,A*r]);for(let e of[-1,1])de([c(e*n,q,-t),c(e*n,q,t),c(e*n,o,0)],[[0,0],[2*t/3.2,0],[t/3.2,(o-q)/3.2]],[.95,.95,1],Fe,[A*e,0,j*e]);if(U===0&&i>0)for(let e of[-1,1])for(let r of[-1,1]){let s=c(e*(n+i),a,r*(t+Le)),l=c(e*(n+i),o,0);de([s,l,[l[0],l[1]-.2,l[2]],[s[0],s[1]-.2,s[2]]],[[0,0],[1,0],[1,.12],[0,.12]],[1,1,.85,.85],ue,[A*e,0,j*e])}}else{let e=Math.max(0,n-t),r=2*n+2*Le,i=2*t+2*Le,l=c(-e,o,0),u=c(e,o,0),d=[c(-n-Le,a,-t-Le),c(n+Le,a,-t-Le),c(n+Le,a,t+Le),c(-n-Le,a,t+Le)],f=(t+Le)/Ne,p=(r-t-Le)/Ne,m=s/Ne;de([d[0],d[1],u,l],[[0,0],[r/Ne,0],[p,m],[f,m]],[1,1,1,1],Me,[j,.8,-A]),de([d[3],d[2],u,l],[[0,0],[r/Ne,0],[p,m],[f,m]],[1,1,1,1],Me,[-j,.8,A]),de([d[1],d[2],u],[[0,0],[i/Ne,0],[i/2/Ne,m]],[1,1,1],Me,[A,.8,j]),de([d[0],d[3],l],[[0,0],[i/Ne,0],[i/2/Ne,m]],[1,1,1],Me,[-A,.8,-j])}if(U===0&&Le>.2)for(let e of[-1,1]){let r=c(-n-i,a,e*(t+Le)),o=c(n+i,a,e*(t+Le));de([r,o,[o[0],o[1]-.16,o[2]],[r[0],r[1]-.16,r[2]]],[[0,0],[2*n/1.6,0],[2*n/1.6,.1],[0,.1]],[1,1,.8,.8],ue,[-j*e,0,A*e])}Ie=o}let Re=ne.filter(e=>e.long),ze=()=>{if(!N||U===2)return;let e=G([`STAIR`]),t=G([`BLANK`]),n=vg(gg(O.roofs,k),k),r=G([`TILE`],n,n);for(let n of Re){if(n.clear<1.8||n.len<14)continue;let i=n.len>70?3:n.len>36?2:1,a=1.2,o=3.4,s=q+(Y===`flat`?1.5:.3);for(let c=0;c<i;c++){let l=(c+.5)/i,u=n.a[0]+(n.b[0]-n.a[0])*l,d=n.a[1]+(n.b[1]-n.a[1])*l,f=(n.b[0]-n.a[0])/n.len,p=(n.b[1]-n.a[1])/n.len,m=(e,t)=>[u+f*e+n.n[0]*t,d+p*e+n.n[1]*t],[h,g,_,v]=[m(-1.7,0),m(o/2,0),m(o/2,a),m(-1.7,a)],y=(e,t,n,r,i)=>de([[e[0],z,e[1]],[t[0],z,t[1]],[t[0],s,t[1]],[e[0],s,e[1]]],[[0,0],[i/3.2,0],[i/3.2,(s-z)/he],[0,(s-z)/he]],[.7,.7,1,1],n,r);y(v,_,e,[n.n[0],0,n.n[1]],o),y(h,v,t,[-f,0,-p],a),y(_,g,t,[f,0,p],a);let b=(h[0]+_[0])/2,x=(h[1]+_[1])/2,S=[h,g,_,v].map(e=>[b+(e[0]-b)*1.14,x+(e[1]-x)*1.14]);S.forEach((e,t)=>{let n=S[(t+1)%4];de([[e[0],s,e[1]],[n[0],s,n[1]],[b,s+1.7,x]],[[0,0],[1.5,0],[.75,1.2]],[1,1,1],r,[(e[0]+n[0])/2-b,.8,(e[1]+n[1])/2-x])})}}Ie=Math.max(Ie,q+3.4)},Be=()=>{if(U!==0||!N)return;let e=G([`RAIL`],Pe),t=G([`FLAT`],Pe),n=G([`BLANK`],Pe);for(let r of Re){if(r.clear<2.4||r.len<10)continue;let i=1.1,a=r.len-2,o=(r.b[0]-r.a[0])/r.len,s=(r.b[1]-r.a[1])/r.len;for(let c=1;c<me;c++){let l=z+c*he,u=[r.a[0]+o,r.a[1]+s],d=(e,t)=>[u[0]+o*e+r.n[0]*t,l,u[1]+s*e+r.n[1]*t];de([d(0,0),d(a,0),d(a,i),d(0,i)],[[0,0],[a/3.2,0],[a/3.2,i/3.2],[0,i/3.2]],[.8,.8,.9,.9],t,fe);let f=d(0,i),p=d(a,i);de([f,p,[p[0],l-.22,p[2]],[f[0],l-.22,f[2]]],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],n,[r.n[0],0,r.n[1]]),de([f,p,[p[0],l+1,p[2]],[f[0],l+1,f[2]]],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],e,[r.n[0],0,r.n[1]])}}},Ve=e=>{if(!N||U===2)return;let t=Re.filter(e=>e.clear>=2.6).sort((e,t)=>t.clear-e.clear)[0];if(!t)return;let n=Math.min(2.2,t.clear-.5),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=[t.a[0]+r*.5,t.a[1]+i*.5],o=t.len-1,s=G([`DECK`],Pe),c=G([`RAIL`],Pe),l=G([`GINGER`],Pe),u=(e,n,o)=>[a[0]+r*e+t.n[0]*n,o,a[1]+i*e+t.n[1]*n],d=[t.n[0],0,t.n[1]],f=G([`TIN`],Ae,Ae);for(let r=0;r<e;r++){let i=z+r*he+.02,a=z+(r+1)*he-.4,p=a-.4;de([u(0,0,i),u(o,0,i),u(o,n,i),u(0,n,i)],[[0,0],[o/2.4,0],[o/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],s,fe),r===0&&de([u(0,n,i),u(o,n,i),u(o,n,ae+.2),u(0,n,ae+.2)],[[0,0],[o/3.2,0],[o/3.2,(i-ae)/1.6],[0,(i-ae)/1.6]],[.85,.85,.5,.5],le,d),de([u(0,n,i),u(o,n,i),u(o,n,i+1),u(0,n,i+1)],[[0,0],[o/3.2,0],[o/3.2,1],[0,1]],[.9,.9,1,1],c,d),r===e-1&&(de([u(0,n,p-.45),u(o,n,p-.45),u(o,n,p),u(0,n,p)],[[0,0],[o/1.6,0],[o/1.6,1],[0,1]],[1,1,1,1],l,d),de([u(-.2,0,a),u(o+.2,0,a),u(o+.2,n+.25,p),u(-.2,n+.25,p)],[[0,0],[o/2.4,0],[o/2.4,(n+.25)/2.4],[0,(n+.25)/2.4]],[1,1,1,1],f,[t.n[0]*.5,1,t.n[1]*.5]))}let p=Math.max(2,Math.round(o/2.8)),m=z+.02,h=z+e*he-.8;for(let e=0;e<=p;e++){let r=o*e/p,i=.1;for(let[e,a]of[[u(r-i,n,0),u(r+i,n,0)],[u(r,n-i,0),u(r,n+i,0)]])de([[e[0],m,e[2]],[a[0],m,a[2]],[a[0],h,a[2]],[e[0],h,e[2]]],[[0,0],[.2,0],[.2,(h-m)/1.6],[0,(h-m)/1.6]],[.9,.9,1,1],ue,[t.n[0],0,t.n[1]])}},He=()=>{if(U!==0||!N)return;let e=G([`AWNING`],Pe);for(let t of Re){if(t.clear<2.2||t.len<4)continue;let n=(t.b[0]-t.a[0])/t.len,r=(t.b[1]-t.a[1])/t.len,i=z+2.7,a=1.4,o=[t.a[0]+n*.4,t.a[1]+r*.4],s=t.len-.8,c=(e,i,a)=>[o[0]+n*e+t.n[0]*i,a,o[1]+r*e+t.n[1]*i];de([c(0,0,i),c(s,0,i),c(s,a,i-.45),c(0,a,i-.45)],[[0,0],[s/1.2,0],[s/1.2,a/1.2],[0,a/1.2]],[1,1,.85,.85],e,[t.n[0]*.5,1,t.n[1]*.5]);break}},Ue=()=>{if(U===2||!N)return;let e=Re.filter(e=>e.clear>=3.2).sort((e,t)=>o(e.a[0]+e.n[0]*9,e.a[1]+e.n[1]*9)-o(t.a[0]+t.n[0]*9,t.a[1]+t.n[1]*9))[0];if(!e)return;let t=e,n=Math.min(3.4,t.clear-.6),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=t.len-.6,s=[t.a[0]+r*.3,t.a[1]+i*.3],c=z+.03,l=(e,n,a)=>[s[0]+r*e+t.n[0]*n,a,s[1]+i*e+t.n[1]*n];de([l(0,0,c),l(a,0,c),l(a,n,c),l(0,n,c)],[[0,0],[a/2.4,0],[a/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],G([`DECK`],Pe),fe),de([l(0,n,c),l(a,n,c),l(a,n,ae+.1),l(0,n,ae+.1)],[[0,0],[a/3.2,0],[a/3.2,(c-ae)/1.6],[0,(c-ae)/1.6]],[.85,.85,.5,.5],le,[t.n[0],0,t.n[1]]),de([l(0,n,c),l(a,n,c),l(a,n,c+1),l(0,n,c+1)],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],G([`RAIL`],Pe),[t.n[0],0,t.n[1]])};if(B===`resort`)ze(),Be();else if(B===`creole`)Ve(1);else if(B===`guesthouse`)Ve(me>1?2:1);else if(B===`villa`&&Y!==`flat`&&n===`sfg`)Ve(1);else if(B===`shop`||B===`block`&&m===2)He();else if(B===`restaurant`)Ue(),He();else if(B===`block`)ze();else if(ge)Ie=ig(r,_g,n,ne,z,q);else if(B===`terminal`&&N&&e!==s){let e=Re.filter(e=>e.clear>=4).sort((e,t)=>t.len-e.len)[0];if(e){let t=3.2,n=q-.45,r=(e.b[0]-e.a[0])/e.len,i=(e.b[1]-e.a[1])/e.len,a=(t,n,a)=>[e.a[0]+r*t+e.n[0]*n,a,e.a[1]+i*t+e.n[1]*n];de([a(0,0,n),a(e.len,0,n),a(e.len,t,n),a(0,t,n)],[[0,0],[e.len/4,0],[e.len/4,t/4],[0,t/4]],[1,1,1,1],G([`FLAT`],new H(`#e9e8e4`)),fe),de([a(0,t,n),a(e.len,t,n),a(e.len,t,n-.35),a(0,t,n-.35)],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],G([`BLANK`],new H(`#f1f0ec`)),[e.n[0],0,e.n[1]])}}else B===`tower`&&(Ie=rg(r,_g,n,P,q,b,x));if(Y===`flat`&&U<2&&N&&(B===`resort`||B===`block`||B===`villa`||B===`shed`)){let e=B===`resort`?Math.min(5,1+Math.floor(M/400)):+(k()<.6);for(let t=0;t<e;t++){let e=P((k()*2-1)*(b-2.2),q,(k()*2-1)*(x-2.2));(k()<.55?c.ac:c.tank).push([e[0],q,e[2],k()*6.28,.85+k()*.5,k()])}}if(U===0||U===1&&M>120){let e=Sg(ee,-(B===`resort`||B===`terminal`?3:1.8));ee.forEach((t,n)=>{let r=(n+1)%ee.length,a=ee[r],o=e[n],s=e[r],c=(o[0]+s[0]-t[0]-a[0])/2,l=(o[1]+s[1]-t[1]-a[1])/2,d=Math.hypot(c,l)||1,f=(e,t,n)=>(u.pos.push(e,i(e,t)+.14,t),u.col.push(.03,.03,.035,n),u.out.push(c/d,l/d),u.n++),p=f(t[0],t[1],.42),m=f(a[0],a[1],.42),h=f(s[0],s[1],0),g=f(o[0],o[1],0);u.idx.push(p,h,g,p,m,h)})}let We=ee.map(e=>e[0]),Ge=ee.map(e=>e[1]);for(let e=Math.floor(Math.min(...We)/16);e<=Math.floor(Math.max(...We)/16);e++)for(let t=Math.floor(Math.min(...Ge)/16);t<=Math.floor(Math.max(...Ge)/16);t++)l.set(e+`,`+t,Math.max(Ie,l.get(e+`,`+t)||0));return U}async function Dg(e,t,n,{eyes:r,inland:i,site:a}){let o=Cg(),s={ac:[],tank:[],hangars:[]},c=new Map,l={pos:[],col:[],out:[],idx:[],n:0},u=e.filter(e=>e[0]===2),d=a&&u.length?u.reduce((e,t)=>Math.hypot(t[5]-a.x,t[6]-a.z)<Math.hypot(e[5]-a.x,e[6]-a.z)?t:e):null,f=[0,0,0],p=[0,0,0];for(let[a,u]of e.entries()){let e=o.a.idx.length/3,m=Eg(u,{key:t,B:o,groundAt:n,eyes:r,inland:i,boardRow:d,props:s,roofs:c,decal:l});f[m]++,p[m]+=o.a.idx.length/3-e,a%80==79&&await new Promise(e=>setTimeout(e))}let m=o.a.idx.length;return d&&og(o,_g,t,n,c),{B:o,props:s,roofs:c,decal:l,lods:f,lodTris:p,mainIndices:m}}function Og(e){let t=[],n=new Float32Array(9);for(let r=0;r<=200;r++)e(r/200,n),t.push(n[3],n[4],n[5]),t.push(n[0]+(n[3]-n[0])*2.8,n[4],n[2]+(n[5]-n[2])*2.8);return t}async function kg(e,t){let{bitmap:n}=await Qt(async()=>{let{bitmap:e}=await import(`./boats-BT9Wneo6.js`).then(e=>e.g);return{bitmap:e}},[],import.meta.url),[r,i,a,o]=await Promise.all([fetch(sg,{signal:t}),...[`facade`,`facade-n`,`facade-m`].map(e=>n(e+`.webp`,cg(e),t,!0))]);if(!r.ok)throw Error(`town ${r.status}`);i.colorSpace=Ft;for(let e of[i,a,o])e.anisotropy=4;let s=(await r.json())[e],c=e===`sxm`?[`-1163.6,0.7`,`-1252.4,13`,`-1147.2,-75.5`]:[];return{rows:s.filter(e=>!c.includes(e[5]+`,`+e[6])),albedo:i,nrm:a,mask:o}}var Ag=tn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`),jg=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`;async function Mg(e,t,n,r,i,a,o,s,c){let{B:l,props:d,roofs:f,decal:p,lods:m,mainIndices:h}=await Dg(n.rows,t,r,{eyes:o,inland:s,site:c});i.hangars={value:d.hangars};let g=l.a,_=e(new z);_.setAttribute(`position`,new _t(g.pos,3)),_.setAttribute(`normal`,new _t(g.nor,3)),_.setAttribute(`uv`,new _t(g.uv,2)),_.setAttribute(`color`,new _t(g.col,3)),_.setAttribute(`acc`,new _t(g.acc,4)),_.setAttribute(`cel`,new _t(g.cel,2)),_.setIndex(new Je(g.idx,1)),_.computeBoundingSphere(),i.sunDir||={value:new u(-.7,.14,-.7)};let v={dusk:a,facadeMap:{value:n.albedo},facadeNrm:{value:n.nrm},facadeMask:{value:n.mask},nStrength:{value:1.5}};for(let t of[n.albedo,n.nrm,n.mask])e(t);let y=e(new me({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.95}));y.onBeforeCompile=e=>{Object.assign(e.uniforms,i,v),e.vertexShader=`attribute vec4 acc; attribute vec2 cel; varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAcc = acc; vCel = cel; vUvT = uv;`),e.fragmentShader=`${jg}
      uniform sampler2D facadeMap, facadeNrm, facadeMask; uniform float dusk, nStrength; uniform vec3 sunDir;
      varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT;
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
        totalEmissiveRadiance += vec3(1., .6, .28) * fMsk.r * lit * dusk * 1.6;
        vec3 Nw = inverseTransformDirection(normal, viewMatrix), Vw = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
        float sunK = smoothstep(.1, .9, dot(Nw, sunDir));
        diffuseColor.rgb *= mix(vec3(1.), vec3(1.07, .985, .86), sunK);
        // Sunlight on the glass: a pane flashes when it throws the sun back at the camera (each pane a little different),
        // and a faint warm edge glows on walls that turn toward the sun.
        float sd = max(dot(reflect(-Vw, Nw), sunDir), 0.), pane = .55 + .45 * h21(floor(uvT) + vCel.y * 3.3);
        totalEmissiveRadiance += vec3(1., .8, .52) * fMsk.r * (pow(sd, 70.) * 4.5 + pow(sd, 9.) * .35) * pane * (1. - .6 * dusk);
        totalEmissiveRadiance += vec3(1., .62, .3) * pow(1. - max(dot(Nw, Vw), 0.), 3.) * max(dot(Nw, sunDir), 0.) * .22 * (1. - fMsk.r) * (1. - dusk);`).replace(`#include <fog_fragment>`,Ag)};let b=new P(_,y);b.name=`buildings`;let x=new ze;if(x.name=`town`,x.add(b),p.n){let t=e(new z);t.setAttribute(`position`,new _t(p.pos,3)),t.setAttribute(`color`,new _t(p.col,4)),t.setAttribute(`away`,new _t(p.out,2)),t.setIndex(new Je(p.idx,1));let n=e(new se({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));n.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute vec2 away; uniform vec3 keyDir; varying float vBounce;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBounce = max(dot(away, normalize(keyDir.xz + 1e-4)), 0.);`),e.fragmentShader=`varying float vBounce;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(vColor.rgb, vec3(.95, .6, .3), vBounce * .8); diffuseColor.a *= vColor.a * mix(1., .55, vBounce);`)};let r=new P(t,n);r.name=`contact`,r.renderOrder=1,x.add(r)}let S=(t,n,r)=>{if(!n.length)return;let a=e(new me({color:r,roughness:.7,metalness:.1,envMapIntensity:.8}));a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.fragmentShader=jg+`
`+e.fragmentShader.replace(`#include <fog_fragment>`,Ag)};let o=new pt(e(t),a,n.length),s=new T,c=new H;n.forEach(([e,t,n,r,i,a],l)=>{s.makeRotationY(r).scale({x:i,y:i,z:i}).setPosition(e,t,n),o.setMatrixAt(l,s),o.setColorAt(l,c.set(`#ffffff`).multiplyScalar(.8+a*.25))}),o.computeBoundingSphere(),x.add(o)};return S(new F(1.1,.9,.8).translate(0,.45,0),d.ac,`#c9ccd0`),S(new fe(.62,.62,1.5,10).translate(0,.75,0),d.tank,`#e8e8e4`),x.userData={roofs:f,lods:m,update:e=>{let t=e.position,n=(t.x-c.x)**2+(t.z-c.z)**2+t.y**2<2400**2;_.setDrawRange(0,n?_.index.count:h)},tris:(g.idx.length+p.idx.length)/3},x}var $=`#fff9ed`,Ng=`#d7d0c0`,Pg=`#275469`,Fg=`#2479a9`,Ig=`#556776`,Lg=`#253244`,Rg=`#f6bf44`,zg=`#928371`,Bg=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],Vg=(e,t,n,r)=>[[e-n/2,t-r/2],[e+n/2,t-r/2],[e+n/2,t+r/2],[e-n/2,t+r/2]];function Hg([e,t],[n,r]){let i=Math.hypot(n-e,r-t),a=(n-e)/i,o=(r-t)/i;return{length:i,at:(n,r)=>[e+a*n-o*r,t+o*n+a*r]}}function Ug(e,t,n,r,i){let a=new ze,o=new Map,s=new Map,c=e(new _e({vertexColors:!0,side:2})),l=[],u=[];function d(t,n,r=c){let i=e(new z);i.setAttribute(`position`,new _t(l,3)),i.setAttribute(`color`,new _t(u,3)),r===c&&i.computeVertexNormals(),i.computeBoundingSphere();let o=new P(i,r);return o.name=t,o.userData.range=n,a.add(o),l=[],u=[],o}let f=(e,t)=>e*65536+t;function m([e,t],n,r){for(let i=Math.floor((e-n)/16);i<=Math.floor((e+n)/16);i++)for(let e=Math.floor((t-n)/16);e<=Math.floor((t+n)/16);e++){let t=f(i,e);s.set(t,Math.max(s.get(t)||0,r))}}function h(e,t,n,r){o.has(e)||o.set(e,new H(e).toArray());let i=o.get(e);l.push(t[0],t[1],t[2],n[0],n[1],n[2],r[0],r[1],r[2]);let[a,s,c]=i;u.push(a,s,c,a,s,c,a,s,c)}let g=([e,t],n)=>[e,n,t];function _(e,t,n,r,i){h(e,t,n,r),h(e,t,r,i)}function v(e,t,n,r,i){_(e,g(t,r),g(t,i),g(n,i),g(n,r))}function y(e,t,n){let r=t.map(([e,t])=>new p(e,t));for(let[i,a,o]of bt.triangulateShape(r,[]))h(e,g(t[i],n),g(t[o],n),g(t[a],n))}function b(e,t,n,r){for(let i=0;i<t.length;i++)v(e,t[i],t[(i+1)%t.length],n,r)}function x(e,t,n,r,i=e){b(e,t,n,r),y(i,t,r)}function S(e,t,n,r,i,a,o,s,c=t){let[l,u,d,f]=Vg(n,r,i,a).map(([t,n])=>e(t,n));b(t,[l,u,d,f],o,s),_(c,g(l,s),g(f,s),g(d,s),g(u,s))}function C(e,t,n,r,i=10){return Array.from({length:i},(a,o)=>e(t+r*Math.cos(2*Math.PI*o/i),n+r*Math.sin(2*Math.PI*o/i)))}let w=[10,5,7,2];function T(){let e=[`#fbf6ef`,`#ffc692`,`#ffdfac`,`#e7c68e`],t=[`#e8e2d9`,`#b45c41`,`#eee2c8`,`#8c453c`];for(let[n,i]of Ie.hotels.entries()){let a=Math.max(...i.map(e=>r(...e)))+.35,o=n===3?5.5:3.4,s=a+w[n]*o;x(e[n],i,-1,s,t[n]);for(let t=0;t<i.length;t++){let{length:r,at:c}=Hg(i[t],i[(t+1)%i.length]);for(let e=0;e<r;e+=10)m(c(e,3),16,s+2.5);if(v($,c(0,0),c(r,0),s,s+.65),r<5)continue;let l=Math.max(1,Math.floor(r/4.3));for(let e=0;e<w[n];e++){let t=a+e*o,i=e&&n!==3?1.45:.45,s=c(.3,-i),l=c(r-.3,-i);v(e?Pg:Lg,c(.45,-.07),c(r-.45,-.07),t+.17,t+o-.39),v(n===3?`#aa4137`:$,s,l,t,t+.25),_(Ng,g(s,t+.25),g(c(.3,0),t+.25),g(c(r-.3,0),t+.25),g(l,t+.25)),i>1&&(v(n?`#e6c7a8`:`#90c2c9`,s,l,t+.25,t+1.16),v($,s,l,t+1.16,t+1.25))}for(let t=0;t<=l;t++){let i=.38+(r-.76)*t/l,o=n===3?-.56:-1.52,u=n===3?.46:.16;v(e[n],c(i-u,o),c(i+u,o),a,s),v(Ng,c(i,o),c(i,0),a,s)}if(r>32){S(c,Ng,r*.45,4,8,4,s,s+2,$);for(let e=0;e<4;e++)S(c,Ig,r*.45-3+2*e,4,1.4,1.4,s+2,s+2.3)}}if(n===3){let{at:e,length:t}=Hg(i[0],i[1]);S(e,`#823232`,t/2,-3,24,7,a+4.8,a+5.6,Rg);for(let n of[-10,-6,6,10])S(e,$,t/2+n,-5.6,.65,.65,0,a+4.8);continue}let c=Ie.pools[n],l=n===2?s+.25:Math.max(...c.map(e=>r(...e)))+.4;x(`#c6c4b8`,c,n===2?s:-1,l,`#32c5d6`),c.forEach((e,t)=>{let{at:n,length:r}=Hg(e,c[(t+1)%c.length]);if(S(n,$,r/2,-.34,r+.1,.72,l-.15,l+.12),r<4||t%2)return;S(n,Ng,r/2,-1.85,.12,.12,l-.6,l+2.2);let i=C(n,r/2,-1.85,1.6,8);for(let e=0;e<8;e++)h(e%2?$:Fg,g(i[e],l+2),g(i[(e+1)%8],l+2),g(n(r/2,-1.85),l+2.7))})}d(`Maho resorts`,3200)}function E(){for(let e of Ie.piers){x(`#848e91`,e,-1,2.7,`#c8bdab`);for(let t=0;t<e.length;t++){let{at:n,length:r}=Hg(e[t],e[(t+1)%e.length]);if(!(r<100))for(let e=7;e<r-5;e+=28)S(n,Lg,e,0,2,1,.25,2.8),S(n,Rg,e,1.2,1,.8,2.7,3.3),m(n(e,6),15,3.3)}}let[e,t,n,r]=Ie.piers[0],[i,a,o,s]=Ie.piers[1];D(Hg(Bg(t,n),Bg(e,r)),.57,-31,1,`#183555`,`#ff8c31`,Fg),d(`Philipsburg cruise terminal`,9e3),D(Hg(Bg(i,a),Bg(o,s)),.52,31,.885,`#f4f5f3`,`#f6bf44`,`#b3392c`),d(`Second ship`,9e3)}function D(e,t,n,r,i,a,o){let s=(i,a)=>e.at(e.length*t+i*r,n+a*r),c=(e,t)=>[[-131,-t*.8],[-118,-t],[e-63,-t],[e-28,-t*.75],[e-8,-t*.37],[e,0],[e-8,t*.37],[e-28,t*.75],[e-63,t],[-118,t],[-131,t*.8],[-134,0]].map(([e,t])=>s(e,t)),l=c(147,17.6),u=c(160,19);b(`#a74332`,l,-2,1);for(let e=0;e<u.length;e++){let t=(e+1)%u.length;_(i,g(l[e],1),g(l[t],1),g(u[t],13),g(u[e],13))}x($,u,13,16,`#cfa77c`),S(s,$,-5,0,230,32,16,41);for(let e of[-1,1]){for(let t=0;t<7;t++){let n=20+t*3;v(t===6?Ig:Pg,s(-117+t,e*16.1),s(106,e*16.1),n,n+2.32),v(Ng,s(-117+t,e*16.2),s(106,e*16.2),n+1.83,n+1.94)}for(let t=-110;t<105;t+=4)v($,s(t,e*16.25),s(t+.31,e*16.25),20,39),v(Ig,s(t,e*19.2),s(t+1,e*19.2),13.9,14.9);for(let t=0;t<10;t++){let n=-84+t*18,r=e*17.7;S(s,a,n,r,12,3.4,15,17.15),S(s,Lg,n,r,10,3,17.15,18,$)}for(let t=0;t<4;t++)S(s,Ng,-65+t*24,e*11,17,4,41,41.7,$)}S(s,$,99,0,22,43,38,41),S(s,Pg,99,0,23,43.2,39,40.55),S(s,$,70,0,51,28,41,45),S(s,Ng,-18,0,45,15,41,41.8,`#28bfd3`),S(s,$,84,0,1,1,45,57);for(let e of[51,55])S(s,Ig,84,0,.55,12,e,e+.45);for(let e=-44;e<8;e+=2.6)for(let t of[-11.5,-9.6,9.6,11.5])S(s,e%5<2.6?`#f2efe6`:`#3f93a8`,e,t,1.9,.75,41.8,42.15);for(let e of[-1,1]){v(`#7fb4c4`,s(-52,e*15.8),s(58,e*15.8),41,43.1);for(let t=-110;t<106;t+=9)S(s,$,t,e*17.4,.5,3.2,18.4,19.2);S(s,$,112,e*18.6,7,5,41,43.4),S(s,Pg,112,e*18.6,7.2,5.2,42,43)}S(s,`#3d7d56`,-58,0,20,13,41.2,41.5);for(let e of[-6.5,6.5])v(Ig,s(-68,e),s(-48,e),41.5,46);for(let e=0;e<14;e++){let t=e*.52,n=(e+1)*.52,r=5.2;_(e%2?Rg:`#ea6a3e`,g(s(30+r*Math.cos(t),r*Math.sin(t)),53-e*.8),g(s(30+r*Math.cos(n),r*Math.sin(n)),52.2-e*.8),g(s(30+6.800000000000001*Math.cos(n),6.800000000000001*Math.sin(n)),52.6-e*.8),g(s(30+6.800000000000001*Math.cos(t),6.800000000000001*Math.sin(t)),53.4-e*.8))}x($,C(s,30,0,.8),41,53.5);for(let e of[-9,9]){for(let[t,n]of[[45,2.5],[47,3.5],[49,2.8],[50,1.6]])x($,C(s,64,e,n),t,t+2);S(s,o,-82,e,14,6,41,52),S(s,Lg,-84,e,18,6.4,52,54),S(s,$,-80,e,14.3,6.3,48,49)}for(let e=-124;e<=150;e+=14)m(s(e,0),24,e>45&&e<115||e<-68?57.5:43)}function O(){let e=[[7817.4,2517.3],[7888.8,2520.4],[7887.6,2574.5],[7817.6,2573.8]],t=[[7826,2524.5],[7886,2526],[7885,2566.5],[7826,2566]],n=(e,t)=>e.forEach((n,i)=>{let{at:a,length:o}=Hg(n,e[(i+1)%4]),s=Math.ceil(o/6);for(let e=0;e<s;e++){let n=a(o*e/s,0),i=a(o*(e+1)/s,0);t(n,i,r(...n),r(...i),e)}});n(e,(e,t,n,r)=>{_(`#cfc8ba`,g(e,n-2),g(e,n+5.2),g(t,r+5.2),g(t,r-2)),_(`#a9a294`,g(e,n+5.2),g(e,n+5.6),g(t,r+5.6),g(t,r+5.2));for(let i=0;i<4;i++){let a=Bg(e,t),o=i/4,s=e[0]+(t[0]-e[0])*o,c=e[1]+(t[1]-e[1])*o,l=n+(r-n)*o;h(`#b9c0c3`,[s,l+5.6,c],[s+(a[0]-e[0])*.25,l+6.5,c+(a[1]-e[1])*.25],[s+(a[0]-e[0])*.5,l+5.6,c+(a[1]-e[1])*.5])}m(e,6,Math.max(n,r)+6.5)}),n(t,(e,t,n,r,i)=>{i%2==0&&S((t,n)=>[e[0]+t,e[1]+n],Ig,0,0,.22,.22,n-.5,n+4.4);for(let i of[1,2.1,3.2,4.2])_(`#98a3a8`,g(e,n+i),g(e,n+i+.09),g(t,r+i+.09),g(t,r+i))});let i=(e,t)=>[e,t];for(let[e,t]of[[7810.5,2511],[7894.5,2583.5]]){let n=r(e,t);S(i,`#d9d3c5`,e,t,4.2,4.2,n-2,n+9),S(i,$,e,t,6.4,6.4,n+9,n+9.5),S(i,Pg,e,t,5,5,n+9.5,n+11.9),S(i,$,e,t,6.6,6.6,n+11.9,n+12.4,`#8d3b30`);for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])S(i,$,e+r*2.5,t+a*2.5,.3,.3,n+9.5,n+11.9);m([e,t],5,n+12.5)}for(let[e,t]of[[7819,2546],[7853,2518.5],[7853,2573],[7886,2560]]){let n=r(e,t);S(i,Ig,e,t,.35,.35,n,n+13),S(i,`#fff6d8`,e,t,2.6,.5,n+12.6,n+13.4)}let a=r(7887,2549);S(i,`#3e5a66`,7887.8,2549,1.2,8,a-.5,a+4.6),S(i,$,7888.6,2549,.4,10,a+4.6,a+6,Fg),d(`Point Blanche Prison`,2600)}function k(e,t){let n=t?7.65:3.4,r=t?12:11;for(let i=1;i<e.length;i++){let{at:a,length:o}=Hg(e[i-1],e[i]),s=!t||i===2;S(a,`#0d3b45`,o/2,r*.35,o,r+5,.03,.08),S(a,s?Fg:Ng,o/2,0,o+.06,r,t?6.2:2.4,n,Ig);for(let e=0;e<o;e+=8)S(a,$,e+1.6,0,3.2,.18,n+.01,n+.04),m(a(e,0),10,n+6.5);if(t&&s)x(Ng,C(a,o/2,0,6.4,14),-1,6.25),S(a,$,o/2,7,5,4,5.5,10.5),S(a,Pg,o/2,7,5.5,4.4,10.5,13.4),S(a,Fg,o/2,7,6,5,13.4,13.75);else{let e=t?Math.round(o/31):2;for(let i=0;i<=e;i++)(t||i!==1)&&S(a,Ng,i*o/e,0,3,r+1,-3,n-.58)}for(let e of[-1,1]){let i=e*(r/2-.3);S(a,!t&&s?`#9ccbe6`:$,o/2,i,o,.6,n,n+1),S(a,s?Fg:Ig,o/2,i,o,.22,n+1,n+1.3);for(let r=10;r<o;r+=35)S(a,t?Ig:$,r,i,.19,.19,n,n+6),S(a,$,r,i-e*.75,.25,1.6,n+5.86,n+6.1)}if(s)for(let e of[-1,1]){let i=o/2+e*(t?22:10);if(S(a,Lg,i,0,.6,r,n+.015,n+.06),S(a,`#e03d35`,i,e*4,.29,.29,n,n+3.2),!t)for(let e of[-1,1])S(a,Fg,i,e*(r/2+1.3),3.4,2,n-1.6,n+2.3,`#1d5f8a`)}}d(t?`Simpson Bay Causeway`:`Simpson Bay Bridge`,t?9e3:6e3)}function A(){let[e,t]=Ie.fort,n=(n,r)=>[e+n,t+r],i=[[-23,5],[-11,-10],[8,-9],[26,6],[23,22],[9,31],[-9,23],[-21,26]].map(([e,t])=>n(e,t)),a=Math.max(...i.map(e=>r(...e)),r(e,t),r(e+7,t+17))+.5;x(zg,i,Math.min(...i.map(e=>r(...e)))-4,a,`#bbac84`);for(let e=0;e<i.length;e++){let t=Hg(i[e],i[(e+1)%i.length]),n=t.length;for(let e=0;e<n;e+=4){let r=Math.min(4,n-e);S(t.at,e%8?`#958669`:`#a5967b`,e+r/2,.6,r,1.25,a,a+(e%12?.85:1.55))}e!==3&&e!==4&&(S(t.at,`#735037`,n/2,2,1.8,3.2,a,a+.8),S(t.at,Lg,n/2,1.2,.62,4.6,a+.8,a+1.38))}S(n,$,1,5,.24,.24,a,a+15),[`#15317b`,$,`#e53340`].forEach((e,t)=>{v(e,n(1+2*t,5+.6*Math.sin(t)),n(3+2*t,5+.6*Math.sin(t+1)),a+11,a+15)}),m(n(0,11),29,a+4),m(n(1,5),6,a+15),d(`Fort Louis`,2500)}function j([e,t,n],i,a,o,s,c){let l=Hg(e,t),u=l.length,d=l.at,f=[d(0,-n/2),d(0,n/2),d(u,-n/2),d(u,n/2)],p=Math.max(...f.map(e=>r(...e)))+.4,v=Math.min(...f.map(e=>r(...e)))-1,y=(a-i)/(n/2),b=.45,x=p+i-b*y;S(d,o,u/2,0,u,n,v,p+i);for(let e of[0,u])h(o,g(d(e,-n/2),p+i),g(d(e,n/2),p+i),g(d(e,0),p+a));for(let e of[-1,1]){_(s,g(d(-.45,e*(n/2+b)),x),g(d(u+b,e*(n/2+b)),x),g(d(u+b,0),p+a+.05),g(d(-.45,0),p+a+.05));for(let t of[-.45,u+b])_(c,g(d(t,e*(n/2+b)),x-.3),g(d(t,e*(n/2+b)),x),g(d(t,0),p+a+.05),g(d(t,0),p+a-.25))}return m(d(u/2,0),u/2,p+a),{at:d,L:u,y:p}}function M(e,t,n,r,i,a,o,s,c){S(e,o,t,0,n,n,r,i),S(e,c,t,0,n+.5,n+.5,i-.15,i+.1);let l=Vg(t,0,n+.5,n+.5).map(t=>e(...t));for(let n=0;n<4;n++)h(s,g(l[n],i+.1),g(l[(n+1)%4],i+.1),g(e(t,0),a));m(e(t,0),4,a+1)}function N(e,t,n,r,i,a,o,s,c){if(S(e,$,t,n,.12,r+.35,i-.15,a+.1),S(e,o,t+.06,n,.12,r,i,a),s)for(let[i,s,c]of[[$,.18,.1],[o,0,.13]])h(i,g(e(t+c,n-r/2-s),a),g(e(t+c,n+r/2+s),a),g(e(t+c,n),a+r*.8+s));if(c)for(let o of[-1,1])S(e,c,t+.05,n+o*(r*.78+.2),.1,r*.5,i,a+(s?r*.3:0))}function F(e,t,n,r,i,a,o,s,c=3.6){for(let l of[-1,1])for(let u=2.4;u<t-1.5;u+=c)if(S(e,$,u,l*n/2,1.3,.14,r+i-.1,r+a+.1),S(e,o,u,l*n/2,1.05,.22,r+i,r+a),s)for(let t of[-1,1])S(e,s,u+t*.95,l*n/2,.6,.18,r+i,r+a)}let ee=`#2b4650`;function te(){let e=`#2f7a68`,t=10.4,{at:n,L:r,y:i}=j([[6703.7,1882.8],[6696.1,1908.7],t],7.6,11.2,$,`#6f6a60`,e);for(let a=0;a<13;a++)for(let o of[-1,1])S(n,e,r-(a%2?.3:.5)+.06,o*(t/2-(a%2?.3:.5)+.06),a%2?.6:1,a%2?.6:1,i+a*.58,i+a*.58+.46);M(n,r-1.75,3.4,i+9,i+13.4,i+15.2,$,`#6f6a60`,e);for(let t=0;t<7;t++)for(let a of[-1,1])for(let o of[-1,1])S(n,e,r-1.75+o*1.55,a*1.55,.46,.46,i+9.9+t*.5,i+9.9+t*.5+.34);S(n,e,r,0,.16,1.3,i+11.9,i+13.1);let a=Array.from({length:12},(e,t)=>n(r+.09,.72*Math.cos(t*Math.PI/6))),o=e=>[a[e][0],i+11.1+.72*Math.sin(e*Math.PI/6),a[e][1]];for(let e=0;e<12;e++)h(`#f4f4ee`,g(n(r+.09,0),i+11.1),o(e),o((e+1)%12));for(let[e,t]of[[0,.55],[.3,.12]])S(n,Lg,r+.12,e/2,.05,e?.4:.08,i+11.06,i+11.06+t);S(n,`#2f8fc4`,r+.02,0,.12,.9,i+8.1,i+9.1),S(n,`#a83a35`,r+.02,0,.14,2.9,i+7,i+7.45);for(let t of[-1,1]){for(let[a,o]of[[1.2,2.9],[4.7,6.4]])N(n,r,t*3.5,1.1,i+a,i+o,ee,!1,e);N(n,r,t*.95,.95,i+4,i+6.4,$,!1,e),S(n,$,r+.7,t*1.9,.25,.25,i-.5,i+3.4),S(n,$,r+2.6,t*5.2,.12,6.4,i+.55,i+.75),S(n,$,r+2.6,t*5.2,.12,6.4,i+.1,i+.25);for(let e=0;e<12;e++)S(n,$,r+2.6,t*(2.2+e*.55),.08,.2,i-.4,i+1);S(n,$,r+2.2,t*6.6,.16,.16,i,i+11)}S(n,e,r,0,.2,2.1,i,i+2.7),S(n,$,r+.7,0,1.7,4.4,i+3.3,i+3.6);for(let t=-4;t<=4;t++)S(n,e,r+1.5,t*.52,.07,.07,i+3.6,i+4.4);S(n,e,r+1.5,0,.09,4.4,i+4.4,i+4.5),F(n,r,t,i,1.2,2.9,ee,e),F(n,r,t,i,4.7,6.4,ee,e);let s=C(n,r-1.75,0,.32,8);x(`#c98d2b`,s,i+15,i+15.7);for(let e=0;e<4;e++)h(`#3f7d3a`,g(s[e*2],i+15.7),g(s[(e*2+3)%8],i+15.7),g(n(r-1.75,0),i+16.4));d(`Philipsburg Courthouse`,2200)}function ne(){let e=11.2,{at:t,L:n,y:r}=j([[6509.8,1817.6],[6504.2,1837.6],e],5.6,10.2,`#96694a`,`#837a6e`,$);M(t,n-1.3,1.9,r+9,r+12.2,r+15.2,`#e9e4d8`,`#9a7250`,$),S(t,Lg,n-.32,0,.1,.8,r+10.4,r+11.7),S(t,$,n-1.3,0,.1,.1,r+15,r+16.6),S(t,$,n-1.3,0,.1,.75,r+15.9,r+16.05);for(let e of[-1,1])N(t,n,e*3.7,1.15,r+3.3,r+5,ee,!0,$),N(t,n,e*3.7,1.2,r+.9,r+2.3,ee,!1,$);N(t,n,0,1.6,r+4,r+5.6,ee,!0,$),S(t,$,n+.05,0,.2,2,r,r+2.5),S(t,$,n+1.1,0,2.2,3.8,r+2.9,r+3.15);for(let e of[-1,1])S(t,$,n+2,e*1.7,.18,.18,r-.5,r+2.9);for(let e=0;e<4;e++)S(t,Ng,n+2.3+e*.35,0,.35,3.4,r-1,r-.1-e*.18);for(let e=-13;e<=13;e++)Math.abs(e)>2&&S(t,$,n+5,e*.5,.08,.22,r-1.2,r+.5);F(t,n,e,r,1.4,4,ee,$,3.4),d(`Methodist Church`,2e3)}function re(){let e=`#efe2b2`,t=`#b8534b`,n=`#a04a42`,i=13.3,{at:a,L:o,y:s}=j([[2639.4,-3149.4],[2628.9,-3125.4],i],6.6,10.4,e,t,t);for(let c of[-1,1]){let l=c*i/2,u=c*13.75,d=Math.min(r(...a(7,u)),r(...a(19,u)))-1;for(let t of[7.1,19.2])_(e,g(a(t,l),d),g(a(t,u),d),g(a(t,u),s+4.3),g(a(t,l),s+6));v(e,a(7.1,u),a(19.2,u),d,s+4.3),_(t,g(a(6.7,l),s+6.1),g(a(19.6,l),s+6.1),g(a(19.6,u+c*.4),s+4.3),g(a(6.7,u+c*.4),s+4.3));for(let e of[9.6,13.15,16.7])S(a,$,e,u,1.5,.12,s+.9,s+3.3),S(a,n,e,u,1.25,.2,s+1,s+3.2);N(a,o,c*4.2,1.2,s+1.6,s+3.8,n,!0),m(a(13,u),7,s+6)}M(a,13.15,4.6,s+8,s+14,s+15.4,e,t,$);for(let e of[-1,1])for(let t of[-.9,.9])S(a,Lg,13.15+t,e*2.3,.9,.1,s+11.4,s+13),S(a,Lg,13.15+e*2.3,t,.1,.9,s+11.4,s+13);N(a,o,0,2.2,s,s+3.1,`#3a2c28`,!0),S(a,`#59646a`,o+.1,0,.14,5,s+5.6,s+6.2);let c=Array.from({length:12},(e,t)=>[a(o+.12,.7*Math.cos(t*Math.PI/6)),s+7.9+.7*Math.sin(t*Math.PI/6)]);for(let e=0;e<12;e++)h(`#f4f1e6`,g(a(o+.12,0),s+7.9),g(...c[e]),g(...c[(e+1)%12]));S(a,$,o,0,.14,.14,s+10.4,s+12),S(a,$,o,0,.14,.9,s+11.3,s+11.45);for(let e=0;e<6;e++)S(a,Ng,o+.6+e*.4,0,1.2,5.5-e*.1,s-3,s-.05-e*.17);d(`Église Saint-Martin de Tours`,2200)}function I(){for(let{loop:e,floorY:t,Htop:r,obb:i}of n.hangars?.value||[]){if(!i){let t=e=>g(e[0]<-646.8?[-686,-19]:[-604,-32],r+5.6);e.forEach((n,i)=>{let a=e[(i+1)%e.length];h(`#a9b4bc`,g(n,r+.08),g(a,r+.08),t(a)),t(n)[0]!==t(a)[0]&&h(`#a9b4bc`,g(n,r+.08),t(a),t(n))})}e.forEach((n,i)=>{let{at:a,length:o}=Hg(n,e[(i+1)%e.length]),s=(e,t,n,r,i,o)=>v(e,a(t,-r),a(t+n,-r),i,o);if(s(`#184257`,0,o,.14,r-1.54,r+.1),s(Rg,0,o,.16,r-1.54,r-1.33),s(Ig,0,o,.13,t-.5,t+.62),o<16)return;let c=Math.ceil(o/36),l=o/c;for(let e=0;e<c;e++){let n=e*l,o=(l-3)/6;s(Lg,n+1,l-2,.24,t,r-1.6),S(a,Ig,n+l/2,-.46,l-1,.9,r-1.95,r-1.58,$);for(let c=0;c<6;c++){let l=n+1.5+o*c,u=.33+.09*Math.abs(c-2.5);s(c%2?`#a4b6bc`:`#c2ced1`,l,o-.12,u,t+.12,r-2.05),s(Pg,l+.12,o-.35,u+.05,r-4.2,r-3.1),s(Ig,l,o-.12,u+.05,t+.12,t+.41),h(`#948678`,g(a(l+.34,-u-.06),r-2.1),g(a(l+.62,-u-.06),r-2.1),g(a(l+.4,-u-.06),r-2.4-(i+e+c*3)%7*.08))}for(let e=0;e<3;e++)s(e===2?Rg:$,n+1.2+e*.84,.58,.24,r-1.1,r-.22);S(a,`#e6a22b`,n+.75,-.8,.29,.29,t-.2,t+1.35)}})}for(let[e,t]of Ie.hotels.slice(0,3).entries()){let n=Math.max(...t.map(e=>r(...e)))+.35,i=w[e],a=n+3.4*i;t.forEach((r,o)=>{let{at:s,length:c}=Hg(r,t[(o+1)%t.length]);if(c<9)return;let l=Math.floor(c/4.3),u=(c-.76)/l;S(s,e===1?`#ab563f`:$,c/2,-.68,c,2.34,a+.56,a+.92);for(let t=0;t<l;t++){let r=.38+t*u;t%4==0&&S(s,e===0?`#e6eae9`:`#c46b52`,r,-.96,.45,1.92,n,a+1.25);for(let e=1;e<i;e++){let i=n+e*3.4;v((t+e*3)%5?`#458092`:`#b7d1d6`,s(r+.22,-.19),s(r+u*.43,-.19),i+.31,i+2.92),v(Ig,s(r+.2,-1.52),s(r+u-.2,-1.52),i+.29,i+.43),(t+2*e+o)%4==0&&(S(s,`#a45336`,r+u*.55,-1.59,1.78,.48,i+1.09,i+1.44),S(s,`#487434`,r+u*.55,-1.59,1.97,.58,i+1.44,i+1.84))}}})}d(`Airport detail`,1550)}let L;function ie(){for(let[e,t]of Ie.hotels.entries()){let n=Math.max(...t.map(e=>r(...e)))+.35,i=e===3?5.5:3.4;t.forEach((r,a)=>{let{at:o,length:s}=Hg(r,t[(a+1)%t.length]);if(s<5)return;let c=Math.max(1,Math.floor(s/4.3)),l=(s-.76)/c;for(let t=0;t<w[e];t++)for(let r=0;r<c;r++){let s=Math.sin(e*97+a*17+t*37+r*11+1)*43758.5453,c=s-Math.floor(s);if(t&&c<.48)continue;let u=.38+r*l,d=n+t*i,f=c>.93?`#9eaeb9`:c>.77?`#f2cca1`:c>.62?`#d29354`:`#93633f`,p=d+(t&&e!==3?1.18:.4),m=d+i-.56,h=e===3?.54:.31;(!t||c>.68)&&v(f,o(u+h,-.28),o(u+l*.48,-.28),p,m),v(f,o(u+l*.52,-.28),o(u+l-h,-.28),p,m)}})}L=d(`Maho windows`,2200,e(new se({vertexColors:!0,side:2,transparent:!0,forceSinglePass:!0,blending:2,depthWrite:!1,fog:!1}))),L.renderOrder=901}let R=!1,ae=!1,B=!1,V=e=>{!R&&(e||i===`sxm`)&&(T(),R=!0),e&&!ae&&(E(),O(),k(Ie.causeway,!0),k(Ie.bascule,!1),A(),te(),ne(),re(),ae=!0)};return a.userData.prepare=V,a.userData.roofAt=(e,t)=>s.get(f(Math.floor(e/16),Math.floor(t/16)))||0,a.userData.update=(e,t,r,o)=>{(r||o>.1)&&V(r),t&&R&&!B&&(I(),B=!0);let s=r&&n.harbour?.value;s&&!L&&ie();for(let n of a.children){if(n===L&&!s){n.visible=!1;continue}let a=n.geometry.boundingSphere;n.visible=(n.name===`Airport detail`?t>0&&(r||i===`sxm`):r||i===`sxm`&&n.name===`Maho resorts`)&&e.position.distanceTo(a.center)<a.radius+n.userData.range*(t?1:.84)}},a}var Wg=0,Gg=1,Kg=2,qg=3,Jg=4,Yg=5,Xg=6,Zg=2*Math.PI;function Qg(e){let t=[],n=[],r=new H;function i(e,i,a,o,s){r.setHex(e);for(let e of s?[i,a,o,i,o,s]:[i,a,o])t.push(...e),n.push(r.r,r.g,r.b)}function a(e,t,n,r=8){let a;for(let[o,s,c,l]of n){let n=[];for(let e=0;e<r;e++)n.push([c*Math.cos(e*Zg/r),s+l*Math.sin(e*Zg/r),o]);if(a)for(let o=0;o<r;o++){let s=(o+1)%r;i(o<r/2?e:t,a[o],n[o],n[s],a[s])}a=n}}function o(e){for(let t of[-1,1]){let n,r;for(let[a,o,s,c,l]of e){let e=[a*t,o,s],u=[a*t,o,c];n&&i(l,n,r,u,e),n=e,r=u}}}if(e<=Kg){let n=e===Wg,r=e===Gg,i=1581619,s=n?7629153:r?i:0xbcc8cd,c=n?0xffedba:2302506,l=n?5721160:r?3156019:0xfffdf2,u=n?0xe6b865:r?9410712:0xc9583a;a(s,l,[[-.45,.02,.01,.01],[-.17,0,.112,.1],[.085,0,.126,.127],[.21,.03,.072,.089],[.24,.08,.046,.052]]),a(c,r?0xb53223:l,[[.13,.09,.04,.06],[.22,.126,.079,.074],[.3,.117,.061,.063],[.34,.11,.022,.022]]),a(u,n?0x9b6445:u,[[.29,.1,.058,.041],[.38,.092,.041,n?.062:.022],[n?.675:.471,.065,.006,.009]],6);let d=r?1.15:1.09;if(n){o([[.04,.04,.118,-.225],[.41,.11,.139,-.237,s],[.72,.075,.083,-.233,5525068],[.962,.038,-.006,-.207,i]]);for(let e=0;e<6;e++){let t=-.03-e*.033;o([[.88,.054,t+.064,t-.029],[1.153-.009*e*e,.079-e*.004,t-.072,t-.095,i]])}}else o([[.035,.028,.105,-.167],[.36,.112,.096,-.15,s],[.62,.19,.206,-.035,s],[.88,.069,.035,-.163,s],[d,-.024,-.24,-.253,i]]);if(o([[0,.02,-.25,r?-.37:-.57],[.093,.028,-.31,r?-.565:-.566,s],[r?.185:.15,.039,r?-.756:-.545,r?-.815:-.55,s]]),e===Kg)for(let e=0;e<t.length;e++)t[e]*=.57}else if(e===qg)a(7828018,0xe1b773,[[-.57,0,.016,.012],[-.34,.035,.31,.126],[.04,.061,.411,.182],[.375,.049,.29,.104],[.49,.02,.08,.04]],10),a(6909500,0xdcbb75,[[.405,.01,.078,.056],[.584,.032,.095,.083],[.703,.017,.049,.036],[.721,0,.01,.01]]),o([[.198,0,.37,.213],[.482,.022,.387,.212,6582858],[.694,0,.219,.073,8819534],[.903,0,-.099,-.116,5661756]]),o([[.159,0,-.21,-.406],[.34,.012,-.34,-.536,6976839],[.4,0,-.55,-.601,5661756]]);else if(e===Jg)a(3426388,0xbbcebd,[[-.49,0,.03,.01],[-.05,0,.251,.108],[.371,.019,.173,.069],[.522,.049,.087,.027],[.55,.053,.01,.01]]),o([[0,.012,.392,-.459],[.272,0,.33,-.409,3426388],[.624,.031,.163,-.281,4150109],[.94,.09,-.172,-.213,2570562]]),a(2504256,4608082,[[-1.86,.03,.007,.005],[-.74,0,.017,.015],[-.32,.01,.052,.042]],4);else if(e===Yg){a(1534345,0xcee6da,[[-.175,0,.012,.016],[-.014,0,.064,.095],[.118,.009,.044,.058],[.188,0,.006,.006]],6);for(let e of[-1,1])i(0xe4c14a,[0,0,-.13],[0,e*.094,-.27],[0,0,-.205])}else a(5402240,0xbac9cd,[[-1.12,0,.064,.041],[-.684,.04,.115,.126],[-.132,.094,.228,.223],[.428,.082,.225,.222],[.784,.088,.167,.167],[.923,.06,.109,.089],[1.121,.042,.051,.039],[1.15,.05,.006,.008]],10),o([[.14,0,.482,.252],[.404,-.124,.192,.056,4805991],[.512,-.17,-.047,-.062,3493217]]),o([[0,0,-.966,-1.179],[.197,0,-1.045,-1.214,4545897],[.375,.02,-1.272,-1.287,3426649]]),i(3888483,[0,.276,.133],[0,.292,-.338],[0,.41,-.248],[0,.569,-.32]);let s=t.length/3;if(e===Wg||e===Xg)for(let e=0;e<28;e++){let t=e*Zg/28,n=.8+.34*Math.cos(e*2.7),r=n*Math.sin(t),a=n*Math.cos(t),o=.2+e%4*.47/3;i(0xf1fffe,[r-.085*a,o,a+.085*r],[r+.085*a,o,a-.085*r],[r*1.2,o+.155,a*1.2])}let c=new Tt,l=new Float32Array(t.length/3);return l.fill(1,s),c.setAttribute(`spray`,new _t(l,1)),c.setAttribute(`position`,new _t(t,3)),c.setAttribute(`color`,new _t(n,3)),c.computeVertexNormals(),c}var $g=`
  uniform float clock;
  uniform vec3 sunDir;
  uniform int kind;
  attribute vec4 track;
  attribute vec2 rhythm;
  attribute float spray;
  varying vec3 paint;
  void main(){
    float t = clock + dot(modelMatrix[3].xz, vec2(.009,-.023));
    float a = track.z + t * track.w;
    float phase = rhythm.x;
    float lift = track.y, bank = .0, pitch = .0;
    vec3 p = position * rhythm.y;
    if (spray > .5) {
      float age = kind == 0 ? mod(t + phase * 2.4 - 7.96,18.) : mod(t - phase - 4.47,10.);
      float at = a - age * track.w;
      vec3 impact = modelMatrix[3].xyz + track.x*vec3(cos(at),0.,sin(at));
      float f = min(1.,age/.63);
      p.xz *= .25 + 1.35*f;
      p.y *= 4.*f*(1.-f);
      p *= 1.-smoothstep(.65,1.,f);
      paint = color;
      gl_Position = projectionMatrix * viewMatrix * vec4(impact+p,1.);
      return;
    }
    float span = abs(p.x);
    if (kind <= 2) {
      bank = sign(track.w) * (.23 + .08*sin(t+phase));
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
      float reach = max(0.,span-.09);
      p.y += reach * (.064 + flap*.48*sin(stroke - .85*span));
      p.z -= reach * flap*.07*cos(stroke);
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
    } else {
      float jump = mod(t - phase,10.) - 4.;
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
    vec3 n = turn*normal;
    paint = color * (vec3(.51,.58,.69) + vec3(.78,.69,.56)*abs(dot(n,sunDir)));
    float depth = max(0.,-world.y);
    if (depth > .0) {
      // The water is drawn first without a depth buffer. Match its absorption on submerged surfaces.
      vec3 view = normalize(cameraPosition-world);
      float scatter = 1.-exp(-depth*.69/max(.18,view.y));
      vec3 water = kind == 6 ? vec3(.006,.065,.153) : vec3(.009,.307,.335);
      paint = mix(paint*vec3(.41,.91,.82),water,scatter);
    }
    vec4 eye = viewMatrix * vec4(world,1.);
    paint = mix(paint,vec3(.42,.59,.75),smoothstep(170.,640.,-eye.z)*.72);
    gl_Position = projectionMatrix * eye;
  }`,e_=`
  varying vec3 paint;
  void main(){
    gl_FragColor = vec4(paint,1.);
    #include <colorspace_fragment>
  }`;function t_(e,t,n,r){let i=e(Qg(n));i.setAttribute(`track`,new qe(Float32Array.from(r.flatMap(e=>e.slice(0,4))),4)),i.setAttribute(`rhythm`,new qe(Float32Array.from(r.flatMap(e=>e.slice(4))),2)),i.instanceCount=r.length;let a=Math.max(...r.map(([e,t])=>Math.hypot(e,t)))+13;i.boundingSphere=new Lt(new u,a);let o=e(new et({side:2,vertexColors:!0,uniforms:{clock:t.clock,sunDir:t.sunDir,kind:{value:n}},vertexShader:$g,fragmentShader:e_}));return(e,t,r)=>{let a=new P(i,o);return a.position.set(e,t,r),a.name=[`pelicans`,`frigatebirds`,`gulls`,`turtles`,`rays`,`fish`,`dolphins`][n],a}}var n_=[[-1320,146],[5450,-6800],[-2e3,-550],[-2150,-1400],[-2850,-900],[-500,750],[1e3,280],[2550,1900],[4450,2550],[6210,1980],[6820,2180],[9830,-4400],[9260,-5550],[10100,-7500],[7350,-9070],[3150,-5700],[2020,-3370],[5750,-7200]],r_=[[-1800,250],[-3150,-500],[800,380],[4750,-7850],[5250,-7050],[1550,-3140]];function i_(e,t,n,r,i){let a=new ze;a.name=`Wildlife`;let o=t_(e,n,Wg,[[32,1.4,.1,.283,0,1.04],[29,2,.45,.283,1.4,.92],[35,1.8,.86,.283,4.5,1],[31,2.6,1.22,.283,3,1.05],[33,2.1,1.62,.283,5.2,.96]]),s=t_(e,n,Gg,[[41,4,0,-.249,2,1],[34,0,1.2,-.31,0,.94],[51,9,2.7,-.221,4,.98],[32,6,3.4,-.262,2.7,1.06]]),c=t_(e,n,Kg,Array.from({length:8},(e,t)=>[15+3*t,5+t*1.8,t*1.15,8.5/(15+3*t),t,1-t%3*.04])),l=t_(e,n,qg,[[9,-.52,.8,.064,2,.94],[13,-.82,2.25,.052,5,.71]]),u=t_(e,n,Jg,[[14,-.81,1,-.12,1,1],[17,-1.05,1.14,-.12,1.5,.82]]),d=t_(e,n,Yg,Array.from({length:32},(e,t)=>[8+Math.sin(t*2.4)*1.5,-.49-.21*Math.sin(t*1.7),.03*t,.205,2.7*t,.86+.2*Math.cos(t)])),f=t_(e,n,Xg,[[88,0,0,.076,0,1],[83,0,-.05,.076,.36,.86],[87,0,-.098,.076,.84,.97]]);for(let[e,[n,r]]of n_.entries()){if(t.far.offshore(n,r)<39)continue;let i=new ze;i.position.set(n,0,r),(e<2||e%3)&&i.add(o(0,0,0)),(e<2||e%2)&&i.add(c(0,0,0)),(e<2||e%4==0)&&i.add(s(0,46,0)),i.add(d(12,0,-9)),(e<2||e%2)&&i.add(l(15,0,9)),(e<2||e%2==0)&&i.add(u(-8,0,0)),a.add(i)}for(let[e,n]of r_)t.far.offshore(e,n)>115&&a.add(f(e,0,n));for(let[e,t]of i===`sxm`?[[-3330,505],[-1080,113],[-411,46]]:[[-2600,384],[-925,106],[-528,53]]){let[n,,o]=r.world(e,i===`sxm`?-74:74);a.add(s(n,t,o))}return a.updateMatrixWorld(!0),a.traverse(e=>{e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1}),a.userData.update=(e,t,n,r)=>{if(a.visible=n||r>.22&&r<.81,!a.visible)return;let i=t?520:430;for(let n of a.children){let r=e.position.distanceToSquared(n.position);if(n.matrixWorldAutoUpdate=n.visible=r<i*i,n.visible)for(let e of n.children){let n=e.material.uniforms.kind.value<=Kg?i:t?200:148;e.visible=r<n*n}}},a}function a_(e,t,n){let r=e(new et({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{noiseMap:{value:t},depth:{value:0},travel:{value:0},aspect:{value:1},ahead:{value:new p(.5,.5)}},vertexShader:`varying vec2 vUv;
      void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform sampler2D noiseMap; uniform float depth,travel,aspect; uniform vec2 ahead; varying vec2 vUv;
      void main(){
        vec2 q=(vUv-ahead)*vec2(aspect,1.);
        float r=length(q)+.02;
        // Rags of vapour on a tunnel: they grow as they come, as things do that we fly through.
        vec2 dir=q/r;
        float far=.32/r;
        float n=0.;
        for(int i=0;i<2;i++){
          float k=fract(travel*.5+float(i)*.5), zoom=mix(1.9,.35,k), w=1.-abs(2.*k-1.);
          vec2 p=q*zoom+dir*.05+float(i)*3.7;
          n+=w*(.62*texture2D(noiseMap,p*.21,1.5).r+.38*texture2D(noiseMap,p*.53+.4).r);
        }
        float body=smoothstep(0.,1.,depth*1.9-.62*(1.-n)-.12*min(far,1.));
        float opacity=max(body,smoothstep(.72,1.,depth));
        vec3 fold=vec3(.66,.70,.75), lit=vec3(.95,.955,.95);
        vec3 c=mix(fold,lit,clamp(.18+.75*n+.35*vUv.y,0.,1.));
        gl_FragColor=vec4(c,opacity);
        ${n}
      }`})),i=new P(e(new Ue(2,2)),r);return i.frustumCulled=!1,i.renderOrder=10,i}var o_=Math.PI/180,s_=(e,...t)=>e.roundRect?e.roundRect(...t):e.rect(...t.slice(0,4)),c_=e=>[1.32*Math.sin(e),-.21-.05*(1-Math.cos(e)),-1.5*Math.cos(e)],l_=e=>[1.05*Math.sin(e),.47-.03*(1-Math.cos(e)),-1.02*Math.cos(e)],u_=[[0,2.2],[-41,2.6],[41,2.6],[-78,3.4],[78,3.4]],d_=`#0c0f11`,f_=`#ffc72c`,p_=`#58d68d`,m_=`#eef2f3`,h_=`#6f7a80`,g_=2048,__=1024;function v_(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);t.width=g_,t.height=__,n.fillStyle=`#2b2f31`,n.fillRect(0,0,g_,__);let r=(e,t=600)=>{n.font=`${t} ${e}px Geist, system-ui, sans-serif`},i=(e,t,...r)=>{n.strokeStyle=e,n.lineWidth=t,n.beginPath();for(let e=0;e<r.length;e+=2)n.lineTo(r[e],r[e+1]);n.stroke()},a=(e,t,r,i,a)=>{n.fillStyle=`#17191b`,n.beginPath(),s_(n,e-16,t-16,r+32,i+32,16),n.fill(),n.strokeStyle=`#454b4e`,n.lineWidth=3,n.stroke(),n.save(),n.beginPath(),s_(n,e,t,r,i,6),n.clip(),n.fillStyle=d_,n.fillRect(e,t,r,i),n.translate(e,t),a(r,i),n.restore()},o=(t,a)=>{let o=t*.45,s=a*.5,c=t*.27;n.save(),n.beginPath(),s_(n,o-c,s-c*1.1,c*2,c*2.2,22),n.clip(),n.translate(o,s),n.rotate(-4*o_),n.fillStyle=`#2f8fd0`,n.fillRect(-t,-a,2*t,a+14),n.fillStyle=`#8a5a2b`,n.fillRect(-t,14,2*t,a),i(m_,4,-t,14,t,14);for(let e of[-2,-1,1,2])i(m_,3,-(e%2?22:44),14+e*38,e%2?22:44,14+e*38);n.restore(),i(f_,8,o-86,s,o-34,s,o-34,s+14),i(f_,8,o+86,s,o+34,s,o+34,s+14),n.fillStyle=f_,n.fillRect(o-5,s-5,10,10);for(let[i,o,c]of[[10,[280,260,240,220,200],`250`],[t-92,[10400,10200,1e4,9800,9600],e?`9880`:`4500`]])n.fillStyle=`#23292c`,n.fillRect(i,26,82,a-52),r(22),n.textAlign=`center`,n.fillStyle=m_,o.forEach((t,r)=>n.fillText(e||t<1e3?t:t-5400,i+41,62+r*(a-108)/4)),n.fillStyle=d_,n.fillRect(i-2,s-24,88,48),n.strokeStyle=f_,n.lineWidth=3,n.strokeRect(i-2,s-24,88,48),n.fillStyle=p_,r(27,700),n.fillText(c,i+42,s+10);r(20,700),n.fillStyle=p_,n.textAlign=`center`,n.fillText(e?`LOC 10`:`LOC 12`,o,24)},s=(t,a)=>{let o=t/2,s=a*.86;n.strokeStyle=h_,n.lineWidth=2;for(let e of[.34,.56,.78])n.beginPath(),n.arc(o,s,a*e,Math.PI*1.08,Math.PI*1.92),n.stroke();for(let e=-70;e<=70;e+=10){let t=Math.sin(e*o_),n=-Math.cos(e*o_),r=a*.78;i(m_,e%30?2:4,o+t*r,s+n*r,o+t*(r-(e%30?8:16)),s+n*(r-(e%30?8:16)))}n.fillStyle=`#1f5a43`,n.beginPath(),[[-.3,.5],[-.12,.6],[.02,.55],[.1,.68],[.26,.74],[.34,.6],[.27,.47],[.1,.42],[-.08,.45],[-.2,.42]].forEach(([e,r])=>n.lineTo(o+e*t,s-r*a)),n.closePath(),n.fill(),i(p_,5,o,s-14,o,s-a*.3,o-t*.06,s-a*.47),n.fillStyle=m_,n.fillRect(o-t*.1,s-a*.5,t*.1,6),r(22,700),n.textAlign=`left`,n.fillText(e?`TNCM`:`TFFG`,o+8,s-a*.47),n.fillStyle=f_,n.beginPath(),n.moveTo(o,s-18),n.lineTo(o-13,s+12),n.lineTo(o+13,s+12),n.fill(),r(20),n.fillStyle=p_,n.fillText(`GS 262`,14,28),n.textAlign=`right`,n.fillText(e?`9 NM`:`4 NM`,t-14,28)};a(44,46,372,372,o),a(478,46,372,372,s),a(912,46,330,372,(e,t)=>{for(let[a,o]of[e*.27,e*.73].entries())for(let[e,s]of[t*.27,t*.66].entries()){let c=[.58,.46][e]+a*.01,l=t*.155;n.strokeStyle=h_,n.lineWidth=5,n.beginPath(),n.arc(o,s,l,Math.PI*.8,Math.PI*2.1),n.stroke(),n.strokeStyle=p_,n.lineWidth=7,n.beginPath(),n.arc(o,s,l,Math.PI*.8,Math.PI*(.8+1.3*c)),n.stroke();let u=Math.PI*(.8+1.3*c);i(p_,5,o,s,o+Math.cos(u)*l,s+Math.sin(u)*l),r(25,700),n.textAlign=`center`,n.fillStyle=p_,n.fillText((c*100).toFixed(1),o,s+l*.95)}r(20),n.fillStyle=m_,n.textAlign=`center`,n.fillText(`N1`,e/2,t*.3),n.fillText(`EGT`,e/2,t*.68),n.textAlign=`left`,n.fillStyle=p_,n.fillText(`FLAPS 1    GEAR UP    SEAT BELTS`,18,t-16)}),a(1304,46,300,372,s),a(1660,46,344,372,o),n.fillStyle=`#33383a`,n.fillRect(0,470,g_,160),[[`SPD`,`250`],[`HDG`,e?`095`:`118`],[`ALT`,e?`02000`:`01500`],[`V/S`,`-1800`]].forEach(([e,t],i)=>{let a=560+i*244;r(20),n.fillStyle=`#c9d0d3`,n.textAlign=`left`,n.fillText(e,a,504),n.fillStyle=`#090b0c`,n.fillRect(a,514,142,50),r(38,700),n.fillStyle=`#ffb347`,n.fillText(t,a+12,553),n.fillStyle=`#15181a`,n.beginPath(),n.arc(a+188,540,27,0,7),n.fill(),n.fillStyle=`#5c6468`,n.beginPath(),n.arc(a+184,535,18,0,7),n.fill(),n.fillStyle=`#1b1f21`,n.fillRect(a+20,580,100,34),n.fillStyle=i%3?`#3b4245`:p_,n.fillRect(a+36,604,68,4)}),n.fillStyle=`#3a3f41`,n.fillRect(0,640,g_,384);for(let e=0;e<5;e++)for(let t=0;t<26;t++){let r=30+t*77,a=662+e*72,o=(e*7+t*5)%11;t%7==6?i(`#23272a`,4,r+26,a-8,r+26,a+60):o===3?(n.fillStyle=`#14171a`,n.beginPath(),n.arc(r+26,a+26,22,0,7),n.fill(),i(`#d9dfe1`,5,r+26,a+26,r+26+14*Math.sin(t),a+26-14*Math.cos(t))):(n.fillStyle=`#1a1d20`,n.fillRect(r,a,52,52),n.fillStyle=`#c8cfd2`,n.fillRect(r+8,a-8,36,3),(o===1||o===6)&&(n.fillStyle=o===1?p_:f_,n.fillRect(r+10,a+32,32,6)))}let c=new C(t);return c.colorSpace=Ft,c.minFilter=d,c.anisotropy=8,c}function y_(e,t){let n=[],r=[],i=new u(-.35,.75,-.55).normalize(),a=new u,o=new u,s=new u,c=new H,l=(e,t,l,u,d,f=[0,0,0,0])=>{s.crossVectors(a.fromArray(l).sub(o.fromArray(t)).clone(),a.fromArray(d).sub(o.fromArray(t))).normalize();let p=.42+.62*Math.max(0,s.dot(i))+.2*Math.max(0,s.y)+.1*Math.max(0,s.z);c.set(e);for(let[e,i]of[[t,0],[l,1],[u,2],[t,0],[u,2],[d,3]]){n.push(...e);let t=p*(1-.7*f[i]);r.push(c.r*t,c.g*t,c.b*t)}},d=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),f=`#b3b1a8`,p=`#3b3e40`,m=`#55575a`,h=118*o_,g=e=>{let t=.1*(e/1.1)**2;return[[e,-.235,-.98+t],[e,-.25,-.9+t],[e,-.285,-.875+t],[e,-.325,-.89+t],[e,-.335,-.93+t]]};for(let e=0;e<44;e++){let t=-h+2*h*e/44,n=-h+2*h*(e+1)/44,r=e=>{let t=Math.max(-1.2,Math.min(1.2,1.24*Math.sin(e)));return Math.cos(e)>.2?g(t)[0]:[Math.sign(e)*1.02,-.3,-1.2*Math.cos(e)]};l(p,r(t),r(n),c_(n),c_(t),[.1,.1,.5,.5]);let i=e=>[.8*Math.sin(e),.56,-.66*Math.cos(e)],a=(e,t)=>{let n=l_(e);return[n[0]*(1+t),n[1]+t*.3,n[2]*(1+t)]};l(f,l_(t),l_(n),i(n),i(t),[0,0,.5,.5]),l(m,a(t,.05),a(n,.05),l_(n),l_(t))}for(let[e,t]of u_){let n=(e-t)*o_,r=(e+t)*o_,i=(e,t)=>[e[0]*t,e[1],e[2]*t],[a,o,s,c]=[c_(n),c_(r),l_(n),l_(r)],u=[i(a,.93),i(o,.93)],p=[i(s,.93),i(c,.93)];for(let e=0;e<6;e++){let t=e/6,n=(e+1)/6,r=[.45*(1-t)**2,.45*(1-t)**2,.45*(1-n)**2,.45*(1-n)**2];l(f,d(u[0],p[0],t),d(u[1],p[1],t),d(u[1],p[1],n),d(u[0],p[0],n),r),l(m,d(a,s,t),d(u[0],p[0],t),d(u[0],p[0],n),d(a,s,n),r),l(m,d(u[1],p[1],t),d(o,c,t),d(o,c,n),d(u[1],p[1],n),r)}}for(let e=0;e<24;e++){let t=g(-1.1+2.2*e/24),n=g(-1.1+2.2*(e+1)/24);for(let e=0;e<4;e++)l(p,t[e+1],n[e+1],n[e],t[e],e===3?[.8,.8,.3,.3]:[0,0,0,0])}l(`#4c4e4e`,[-1.25,-1.05,-.86],[1.25,-1.05,-.86],[1.25,-.33,-.95],[-1.25,-.33,-.95],[.7,.7,.75,.75]),l(`#2a2c2e`,[-1.4,-1.06,.6],[1.4,-1.06,.6],[1.4,-1.04,-.9],[-1.4,-1.04,-.9],[.2,.2,.7,.7]),l(`#55585a`,[-.24,-.86,.1],[.24,-.86,.1],[.24,-.8,-.88],[-.24,-.8,-.88],[.3,.3,.6,.6]);for(let e of[-1,1]){let t=[[e*1.12,-.34,-.95],[e*1.12,-.34,.4],[e*1.12,-1.1,.4],[e*1.12,-1.1,-.95]];l(`#5d5d59`,...e<0?[t[3],t[0],t[1],t[2]]:[t[2],t[1],t[0],t[3]],[.6,.2,.2,.6])}let _=(e,t,n,r,i,a,o)=>{l(e,[t,r,o],[n,r,o],[n,i,o],[t,i,o]),l(e,[t,i,o],[n,i,o],[n,i,a],[t,i,a]),l(e,[t,r,a],[t,r,o],[t,i,o],[t,i,a]),l(e,[n,r,o],[n,r,a],[n,i,a],[n,i,o])};for(let e of[-.075,.015])_(`#17191a`,e,e+.06,-.82,-.66,-.6,-.57),_(`#d7d4cb`,e-.008,e+.068,-.68,-.62,-.63,-.55);l(`#6b6a65`,[-.8,.56,-.66],[.8,.56,-.66],[.8,.66,.5],[-.8,.66,.5],[.4,.4,.7,.7]);let v=e(new z);v.setAttribute(`position`,new _t(n,3)),v.setAttribute(`color`,new _t(r,3));let y=e(new se({vertexColors:!0,transparent:!0,side:2,forceSinglePass:!0,fog:!1})),b=e(v_(t)),x=e(new se({map:b,transparent:!0,side:2,forceSinglePass:!0,fog:!1})),S=e(new z),C=[],w=[],T=(e,t,n,r,i,a)=>{C.push(...e,...t,...n,...e,...n,...r);let[o,s]=[1-a/__,1-i/__];w.push(0,o,1,o,1,s,0,o,1,s,0,s)};T([-1.02,-.79,-.885],[1.02,-.79,-.885],[1.02,-.345,-.94],[-1.02,-.345,-.94],0,460),T([-.95,-.318,-.868],[.95,-.318,-.868],[.95,-.25,-.876],[-.95,-.25,-.876],474,630),T([-.5,.468,-.985],[.5,.468,-.985],[.4,.548,-.69],[-.4,.548,-.69],640,1024),S.setAttribute(`position`,new _t(C,3)),S.setAttribute(`uv`,new _t(w,2));let E=new ze().add(new P(v,y),new P(S,x));E.children[0].renderOrder=11,E.children[1].renderOrder=12;for(let e of E.children)e.frustumCulled=!1;return E.visible=!1,E.userData.fade=e=>{y.opacity=x.opacity=e},E}var b_=new u(0,1,0),x_=[{size:0,extent:0},{size:1024,extent:300},{size:2048,extent:400}];function S_(e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=1,t.castShadow=!0;let r=t.shadow,i=r.camera;r.bias=-6e-5,r.normalBias=.5,r.radius=1.6,r.autoUpdate=!1,n.add(t.target);let a=[],o=-1,s=1,c=1,l=!1,d=new u,f=new u,p=new u;return{receive(...e){a.push(...e)},tier(e){let t=x_[e];t.size!==o&&(o=t.size,r.mapSize.set(o||1,o||1),r.map?.dispose(),r.map=null),s=t.extent,c=s*1.5+420,Object.assign(i,{left:-s,right:s,top:s,bottom:-s,near:8,far:c+s*1.4+160}),i.updateProjectionMatrix()},follow(e,n,i){let u=o?2*s/o:1;d.crossVectors(b_,n).normalize(),f.crossVectors(n,d);let m=e.dot(d),h=e.dot(f);if(p.copy(e).addScaledVector(d,Math.round(m/u)*u-m).addScaledVector(f,Math.round(h/u)*u-h),t.target.position.copy(p),t.position.copy(p).addScaledVector(n,c),l=!!o&&i,r.needsUpdate=l,l!==a[0]?.receiveShadow)for(let e of a)e.receiveShadow=l},get active(){return l},extent:()=>s}}function C_(e,t,n){let r=Math.sqrt((e?28e5:36e5)/n),i=e?[[.72,0],[1,0],[1.25,0],[1.5,1],[2,1]]:[...n>6e5?[[.58,0]]:[],[.72,0],[1,1],[1.5,2]],a=[];for(let[e,n]of i){let i=Math.min(e,t,Math.max(r,.58)),o=a.at(-1);o&&o.ratio===i&&o.tier===n||a.push({ratio:i,tier:n})}return a}function w_(e,t){let n=t,r=16.7,i=0,a=-1e9,o=e-1,s=0,c=3e4,l=0,u=0,d=0;return{get level(){return n},get avg(){return r},fresh(t,f,p=e-1){n=Math.min(f,e-1),o=p,r=16.7,i=t+2500,a=-1e9,s=p<e-1?t+6e4:0,l=u=d=0,c=3e4},frame(f,p,m=!0,h=1){if(r+=(Math.min(p,40)-r)*.05,f<i)return!1;let g=Math.max(22,d*1.3);if(r>g&&n>0&&h>.1)return o=n-1,s=f+c,f-a<8e3&&(c*=2),u||=r,n--,l=0,i=f+1500,!0;if(u&&n===0){let e=r>u*.9&&r<40;if(d=e?r:0,u=0,e&&t>0)return n=t,o=Math.max(o,t),i=f+1500,!0}return r<=g&&n>0&&(u=0),f>s&&(o=e-1),l=r<18.5?l+p:0,l>2500&&n<o&&m?(n++,a=f,l=0,i=f+1e3,!0):!1}}}var T_=new Ue(2,2),E_=[1,.78,.46],D_=[1,.62,.3],O_=[[1,.8,.8,0,...E_,0,0],[1,.26,.26,0,1,.86,.6,0,0],[1,1.7,.022,2,1,.7,.38,0,0],[.55,.1,.1,1,1,.6,.28,0,0],[.2,.17,.17,1,.9,.75,.35,0,0],[-.3,.075,.075,1,1,.8,.45,0,0],[-.62,.24,.24,1,.85,.6,.3,0,0],[-1.05,.13,.13,1,.95,.7,.38,0,0],...[-.5,-.2,.1,.34,.6].map((e,t)=>[1,1.5,.07+t*.012,3,...D_,e+.3,t*1.9])],k_=O_.length-5;function A_(e,t,{clouds:n,cloudMat:r}){let i=new De(-1,1,1,-1,0,1),a=new jt,o=e(new et({transparent:!0,depthWrite:!1,uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{MASK:1}})),s=new pt(n.geometry,o,n.count);s.instanceMatrix=n.instanceMatrix,s.frustumCulled=!1,a.add(s);let c=e(new rt(2,2,{depthBuffer:!1,minFilter:m,magFilter:m})),l=e(new rt(2,2,{depthBuffer:!1,minFilter:m,magFilter:m})),d={maskMap:{value:c.texture},shaftMap:{value:l.texture},sun:{value:new p},aspect:{value:1},horizon:{value:new u},power:{value:0},rays:{value:0},vis:{value:1},time:{value:0},haveMask:{value:0}},f=new jt;f.add(new P(T_,e(new et({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D maskMap; uniform vec2 sun; uniform float aspect; uniform vec3 horizon; varying vec2 vUv;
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
        gl_FragColor = vec4(vec3(acc / sum * exp(-dist * 1.35) * smoothstep(.02, .2, cloud / sum)), 1.);
      }`})))),f.children[0].frustumCulled=!1;let h=new jt,g={transparent:!0,blending:2,depthTest:!1,depthWrite:!1},_=new P(T_,e(new et({...g,uniforms:d,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D shaftMap; uniform float rays, vis; varying vec2 vUv;
      void main(){
        float s = texture2D(shaftMap, vUv).r * rays * vis * 1.6;
        float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor = vec4(vec3(1., .74, .42) * s + n * .0035 * step(.0004, s), 1.);
      }`})));_.frustumCulled=!1;let v=e(T_.clone()),y=new qe(new Float32Array(O_.flatMap(e=>e.slice(0,4))),4);v.setAttribute(`slot`,y),v.setAttribute(`tint`,new qe(new Float32Array(O_.flatMap(e=>e.slice(4,7))),3)),v.setAttribute(`spin`,new qe(new Float32Array(O_.flatMap(e=>e.slice(7,9))),2));let b=new pt(v,e(new et({...g,uniforms:d,vertexShader:`attribute vec4 slot; attribute vec3 tint; attribute vec2 spin; uniform vec2 sun; uniform float aspect, time;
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
      }`,fragmentShader:`uniform sampler2D maskMap; uniform vec2 sun; uniform float power, rays, vis, haveMask;
      varying vec2 vP; varying vec3 vTint; varying float vKind, vLife;
      void main(){
        float r = length(vP), a, seen = 1.;
        if (haveMask > .5 && vKind < 2.5) {      // the cloud over the sun, a few taps so its edge is soft
          float c = texture2D(maskMap, sun).a * .4 + (texture2D(maskMap, sun + vec2(.03, 0.)).a + texture2D(maskMap, sun - vec2(.03, 0.)).a
            + texture2D(maskMap, sun + vec2(0., .03)).a + texture2D(maskMap, sun - vec2(0., .03)).a) * .15;
          seen = 1. - smoothstep(.1, .8, c);
        }
        if (vKind < .5) a = pow(max(1. - r, 0.), 2.4) * .8;
        else if (vKind < 1.5) a = smoothstep(1., .7, r) * (.14 + .86 * smoothstep(.5, .94, r)) * .2;
        else if (vKind < 2.5) a = pow(max(1. - abs(vP.x), 0.), 2.2) * exp(-abs(vP.y) * 7.) * .8;
        else a = pow(max(1. - (vP.x * .5 + .5), 0.), 1.7) * pow(max(1. - abs(vP.y), 0.), 2.) * .11 * vLife * rays * step(2.5, vKind);
        gl_FragColor = vec4(vTint * a * (vKind > 2.5 ? vis : power * vis * seen), 1.);
      }`})),O_.length);b.frustumCulled=!1,h.add(_,b);let x=new u,S=new u,C=(e,t,n)=>S.set(t,n,.5).unproject(e).y-e.position.y,w=1,T=-9;return{mask:c,resize(e,t,n){let r=n>1?3:5;c.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r))),l.setSize(c.width,c.height),d.aspect.value=e/t},draw(e,r,o,{tier:u,cloudsOn:p,time:m,frame:g,dusk:v,strength:y=1,shafts:E=!0}){let D=e.position;if(x.copy(r).multiplyScalar(8e3).add(D).applyMatrix4(e.matrixWorldInverse),x.z>=0)return;x.applyMatrix4(e.projectionMatrix);let O=B.clamp(1.7-Math.max(Math.abs(x.x),Math.abs(x.y)),0,.7)/.7;if(O<=0||y<=0)return;if(g-T>=4){T=g;let e=Math.hypot(r.x,r.z)||1,t=r.x/e,n=r.z/e,i=-1;for(let e=25;e<9e3;e+=Math.max(25,e*.06))i=Math.max(i,(o(D.x+t*e,D.z+n*e)-D.y)/e);w+=(B.smoothstep(r.y/e-i,-.004,.014)-w)*.5}d.sun.value.set(x.x*.5+.5,x.y*.5+.5),d.vis.value=w*O,d.time.value=m/1e3;let k=1-.35*v;d.power.value=y*k,d.rays.value=y*k*(u?1:.8);let A=C(e,0,0),j=S.distanceTo(D)||1;d.horizon.value.set((C(e,1,0)-A)/j,(C(e,0,1)-A)/j,A/j);let M=t.autoClear,N=t.getRenderTarget();if(t.autoClear=!1,u&&p){let n=t.getClearAlpha();t.setClearAlpha(0),t.setRenderTarget(c),t.clear(),t.setClearAlpha(n),t.render(a,e),E&&(t.setRenderTarget(l),t.render(f,i))}return t.setRenderTarget(N),d.haveMask.value=u&&p?1:0,_.visible=!!(u&&p&&E),b.count=u||!E?k_:O_.length,s.count=n.count,t.render(h,i),t.autoClear=M,{vis:d.vis.value,blocked:w,edge:O,sun:[x.x,x.y]}}}}var j_=26,M_=20;function N_(e,t,n,r,i){let a=new ze,o=e(new z),s=[],c=[];for(let e of[-1,1])for(let t=0;t<=M_;t++)for(let n of[-1,1])s.push(e,t/M_,n);for(let e=0;e<2;e++)for(let t=0;t<M_;t++){let n=(e*21+t)*2;c.push(n,n+1,n+2,n+1,n+3,n+2)}o.setAttribute(`position`,new ne(new Float32Array(s),3)),o.setIndex(c);let l=new P(o,e(new et({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{tip:{value:t},reach:{value:n},show:{value:0},clock:i,grain:{value:r}},vertexShader:`uniform vec3 tip; uniform float reach, clock; varying vec2 way;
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
      }`})));l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=4;let d=new Ue(1,1),f=e(new Tt),p=new Float32Array(104);f.index=d.index,f.setAttribute(`position`,d.attributes.position);for(let e=0;e<j_;e++)p.set([e%2?1:-1,Math.random(),Math.random(),Math.random()],e*4);f.setAttribute(`seed`,new qe(p,4));let m=new P(f,e(new et({transparent:!0,depthWrite:!1,uniforms:{age:{value:9},wheel:{value:t.x*.19},size:{value:t.x/17},grain:{value:r}},vertexShader:`attribute vec4 seed; uniform float age, wheel, size; varying vec2 uvPuff; varying float life, own;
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
      }`})));m.frustumCulled=!1,m.visible=!1,m.renderOrder=5;let h=e(new Tt),g=new Float32Array(120).map(Math.random);h.index=d.index,h.setAttribute(`position`,d.attributes.position),h.setAttribute(`seed`,new qe(g,4));let _=new P(h,e(new et({transparent:!0,depthWrite:!1,uniforms:{show:{value:0},move:{value:new u},clock:i,grain:{value:r}},vertexShader:`attribute vec4 seed; uniform vec3 move; uniform float clock; varying vec2 uvBit; varying float near, own;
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
        near *= w / (w + reach * .35);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform float show; uniform sampler2D grain; varying vec2 uvBit; varying float near, own;
      void main(){
        float n = texture2D(grain, uvBit * vec2(.16, .1) + own * 5.).r, a = 1. - smoothstep(.1, 1., length(uvBit) + (.5 - n) * 1.3);
        gl_FragColor = vec4(1., .985, .96, a * near * show * .34);
        #include <colorspace_fragment>
      }`})));_.frustumCulled=!1,_.visible=!1,_.renderOrder=6;let v=new u;a.add(l,m,_);let y=9;return{group:a,touch(e,t){y=0,m.position.set(e.position.x,t,e.position.z),m.quaternion.copy(e.quaternion)},since:()=>y,stream(e,t,n){let{move:r}=_.material.uniforms;r.value.subVectors(e.position,v).multiplyScalar(n?.03/n:0).clampLength(0,40),v.copy(e.position),_.visible=t>.01,_.material.uniforms.show.value=t},update(e,t,n){l.visible=t>.01,l.visible&&(l.material.uniforms.show.value=t,l.matrix.compose(e.position,e.quaternion,e.scale)),y=Math.min(9,y+n),m.visible=y<3.2,m.material.uniforms.age.value=y}}}var P_={a:{haze:`#a4c7de`,sand:`#9cdecb`,shallow:`#19bdbb`,teal:`#067d95`,deep:`#07385f`,cloud:`#fffdf4`,cloudMid:`#e3ebed`,cloudShade:`#8198b5`}},F_=`#6d5560`,I_=`#e9c285`,L_={sxm:-3.02,sfg:3.05},R_=31*Math.PI/180,z_=e=>.6056-.5-e/(2*Math.PI),B_=`uniform sampler2D skyMap; uniform float yaw, dusk; uniform vec3 sunDir;
  vec3 skyAt(vec3 r){
    float u = atan(r.z, r.x) * .15915494 + .5 + yaw;
    float t = min(acos(clamp(r.y, -1., 1.)) * .31830989, .5297);
    vec3 c = texture2D(skyMap, vec2(u, 1. - t / .5298)).rgb;
    // Suppress the photograph's low sun. The new solar disc and halo use the light's world direction.
    float h = max(0., r.y), toward = max(0., dot(r, sunDir));
    float oldDisc = (1. - smoothstep(.018, .095, abs(fract(u) - .6056))) * (1. - smoothstep(.14, .38, h));
    vec3 sky = mix(vec3(.64,.79,.91), vec3(.048,.302,.655), smoothstep(-.1,.73,sqrt(h)));
    c = mix(sky, c * vec3(1.12,1.19,1.22), (.65 + .17*h) * (1. - oldDisc));
    c += vec3(1.,.87,.64) * (.34 * pow(toward, 14.) + .56 * pow(toward, 255.) + smoothstep(.99994,.99998,toward));
    return mix(c, c * vec3(.66, .44, .42) + vec3(.014, .008, .02), dusk);
  }`,V_={Porcelain:[`#e6e9ee`,.26,.08],Apricot:[`#e0512b`,.3,.1],Cinder:[`#9c2118`,.34,.1],Espresso:[`#2f3338`,.45,.2],Tint:[`#0c1218`,.05,.7],Machined:[`#bcc1c8`,.3,.9],Turbine:[`#3b3e44`,.34,.85],Tyre:[`#121212`,.92,0],Lagoon:[`#0f7f8c`,.3,.12],LampRed:[`#ff2a1a`,.3,0,1.6],LampGreen:[`#19ff6a`,.3,0,1.6],LampWhite:[`#fff1d0`,.3,0,1.2]},H_=`gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .005;`,U_=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`,W_=[[0,0,3,0,34,.36,.38,0],[.12,-1,7,0,38,.14,.14,0],[.24,-4,4,0,42,.08,.06,0],[.35,-3,-2,0,46,.05,.08,0],[.49,0,0,1,55,.03,.12,0],[.6,2,0,1,44,.12,.14,0],[.71,3,0,1,42,.12,.14,.05],[.8,4,0,1,43,.12,.15,.14],[.89,0,0,1,40,.06,.12,.34],[.94,0,0,1,26,.12,.1,.7],[1,0,0,1,46,0,.25,.8]],G_=Oe?17:13,K_=.62,q_=[.95,.84,.77,.7,.6,.45,.35,.25,.18];async function J_(e,t,n,r,i,{free:a=!1,tell:o=()=>{}}={}){let s=new URLSearchParams(location.search),c=s.has(`still`),l=location.hash===`#debug`&&/^(localhost|127\.|192\.168\.)/.test(location.hostname),f={...P_.a},h=(navigator.hardwareConcurrency||4)>=8&&(navigator.deviceMemory||8)>=8&&!Oe?2:1,g=l&&s.has(`tier`);g&&(h=+s.get(`tier`));let _=[],v=e=>(_.push(e),e),y=e.dataset.airport===`sfg`?`sfg`:`sxm`,b=L_[y],x=y===`sfg`,S=new wa,[w,E,O,j,M,N,ee,te,ne,re]=await Promise.all([zt(x?`turbo.glb`:`plane.glb`,r).then(e=>S.parseAsync(e,``)),We(y,r),kg(y,r),Hh(y,r),Xe(x?`shadow-turbo.webp`:`shadow.webp`,x?new URL(new URL(`shadow-turbo-C5A8vyy9.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`shadow-B8mQjT70.webp`,import.meta.url).href,``+import.meta.url).href,r,!0),...[`sky`,`env`,`water`,`sand`,`cumulus`].map(e=>Xe(e+`.webp`,new URL(Object.assign({"./tex/bark-n.webp":ua,"./tex/bark.webp":da,"./tex/cumulus.webp":fa,"./tex/detail.webp":pa,"./tex/env.webp":ma,"./tex/facade-m.webp":ha,"./tex/facade-n.webp":ga,"./tex/facade.webp":_a,"./tex/sand.webp":va,"./tex/sky.webp":ya,"./tex/veg.webp":ba,"./tex/water.webp":xa})[`./tex/${e}.webp`],import.meta.url).href,r,e!==`env`))]);if(r.aborted)return;o(.3);for(let e of[N,ee,te,ne,re])v(e);N.colorSpace=Ft,N.wrapS=D,N.generateMipmaps=!1,N.minFilter=m,te.wrapS=te.wrapT=ne.wrapS=ne.wrapT=D,te.anisotropy=ne.anisotropy=4;let I=new la({canvas:t,context:n});I.outputColorSpace=Ft,I.debug.checkShaderErrors=l,I.toneMapping=7;let L=new jt,R=document.createElement(`canvas`);R.width=512,R.height=256;let ae=Math.round(B.euclideanModulo(z_(b),1)*512);for(let e of[-ae,512-ae])R.getContext(`2d`).drawImage(ee.image,e,0);let V=v(new C(R));V.mapping=303,V.colorSpace=Ft,L.environment=V;let U=new u(Math.cos(R_)*Math.cos(b),Math.sin(R_),Math.cos(R_)*Math.sin(b)),W=new oe(40,1,1,6e4),G=1,ue=1,de={sunPx:{value:new u(0,0,1)},sunHaze:{value:new H}},fe={sunDir:{value:U},skyMap:{value:N},yaw:{value:z_(b)},dusk:{value:0}},pe=new P(v(new Ve(3e4,32,16)),v(new et({side:1,depthWrite:!1,fog:!1,uniforms:fe,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`${B_} varying vec3 vDir;
      void main(){
        gl_FragColor = vec4(skyAt(normalize(vDir)), 1.);
        #include <colorspace_fragment>
        ${H_}
      }`})));pe.renderOrder=-2,L.add(pe),L.fog=new tt(f.haze,400,4e3);let K=(()=>{let e=Float32Array.from({length:256},(e,t)=>Math.abs(Math.sin(t*12.9898+4.1)*43758.5453%1)),t=new Uint8Array(65536),n=(t,n)=>e[n%16*16+t%16];for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=r*16/256,a=e*16/256,o=i|0,s=a|0,c=i-o,l=a-s;c*=c*(3-2*c),l*=l*(3-2*l);let u=n(o,s)+(n(o+1,s)-n(o,s))*c,d=n(o,s+1)+(n(o+1,s+1)-n(o,s+1))*c;t[e*256+r]=255*(u+(d-u)*l)}let r=v(new k(t,256,256,A));return r.wrapS=r.wrapT=D,r.minFilter=d,r.magFilter=m,r.generateMipmaps=!0,r.needsUpdate=!0,r})(),he=e=>[e.x0,e.z0,e.x1-e.x0,e.z1-e.z0],ge=[],_e=()=>ge[h]??=v(vt(h)),q={value:[new ie,new ie]},ve=new P(_e(),v(new et({depthWrite:!1,uniforms:{...fe,sandy:{value:new H},shallow:{value:new H},deep:{value:new H},teal:{value:new H},air:{value:new H},time:{value:0},noiseMap:{value:K},waterMap:{value:te},farMap:{value:E.far.texture},nearMap:{value:E.near.texture},bedMap:{value:E.seabed},rings:q,farRect:{value:he(E.far.rect)},nearRect:{value:he(E.near.rect)},fogN:{value:600},fogF:{value:9e3},...de},vertexShader:`${Ae}
      varying vec3 vPos;
      uniform sampler2D farMap;
      uniform vec4 farRect;
      uniform float time;
      void main() {
        vPos = (modelMatrix * vec4(position,1.)).xyz;
        vec2 coast = texture2D(farMap, (vPos.xz - farRect.xy) / farRect.zw).rg;
        float strength = (1. - .92 * coast.g) * smoothstep(.025,.27,coast.r);
        float meshFade = 1. - smoothstep(110.,280.,length(position.xy));
        vPos.y += dot(amplitude, sin(phases(vPos.xz, time * 1.6))) * meshFade * strength;
        gl_Position = projectionMatrix * viewMatrix * vec4(vPos,1.);
      }`,fragmentShader:`${B_} ${Ae} uniform vec3 sandy, shallow, deep, teal, air; uniform float time; varying vec3 vPos;
      ${U_}
      uniform sampler2D noiseMap, waterMap, farMap, nearMap, bedMap; uniform vec4 farRect, nearRect, rings[2]; uniform float fogN, fogF;
      float noise(vec2 p){ return texture2D(noiseMap, p / 16.).r; }
      float edge(float d, float e){ float w = max(.15, fwidth(d)); return 1. - smoothstep(e - w, e + w, d); }
      void main(){
        vec2 uv = vPos.xz;
        vec3 toCam = cameraPosition - vPos;
        float dist = length(toCam);
        vec3 v = toCam / dist;
        vec2 uvN = (uv - nearRect.xy) / nearRect.zw, e = min(uvN, 1. - uvN) * nearRect.zw;
        float fine = smoothstep(0., 80., min(e.x, e.y));
        vec2 shore = texture2D(farMap, (uv - farRect.xy) / farRect.zw).rg;
        float vf = shore.r, vn = texture2D(nearMap, uvN).r, openSea = 1. - shore.g;
        float off = 600. * mix(vf * vf, vn * vn, fine);  // metres offshore
        if (vf < .001 && abs(shore.g - .5) < .02 && vn * fine < .001) {
          // Under the island. Far off, the simplified shore dips below the sea here and there: what shows through is wet shore.
          gl_FragColor = vec4(mix(vec3(.17, .165, .12), mix(air, sunHaze, hazeK()), .88 * smoothstep(fogN + 300., fogF, dist)), 1.);
          #include <colorspace_fragment>
          return;
        }
        vec2 a = texture2D(waterMap, uv / 47. - vec2(.074, .031) * time).xy * 2. - 1.;
        // The small ripples lie at an angle and fade with height: from the air their 14 m repeat would show as a weave.
        vec2 b = (texture2D(waterMap, vec2(dot(uv, vec2(.6,.8)), dot(uv, vec2(-.8,.6))) / 14. - vec2(.16, .07) * time).xy * 2. - 1.) * (1. - .8 * smoothstep(70., 300., dist));
        vec2 c2 = texture2D(waterMap, uv / 260. - vec2(.021, -.008) * time).xy * 2. - 1.;
        float near = 1. / (1. + dist / 500.);
        vec2 slope = (a * .2 * (.3 + .7 * near) + b * .14 * near + c2 * .09) * (.35 + .65 * smoothstep(0., 40., off));
        // The derivative of the displaced waves drives reflections even beyond the grid's last fine ring.
        vec3 phase = phases(uv, time * 1.6);
        vec3 resolved = 1. - smoothstep(vec3(.55), vec3(3.), fwidth(phase));
        vec3 swell = amplitude * cos(phase) * resolved;
        slope += vec2(dot(kx,swell),dot(kz,swell)) * smoothstep(0.,22.,off);
        slope *= .28 + .72 * openSea;
        float stir = 0.;
        for (int i = 0; i < 2; i++) if (rings[i].w > .001) {
          vec2 from = uv - rings[i].xy; float r = length(from), age = rings[i].z, front = age < 0. ? 46. : 9. + 12. * age;
          float wave = (1. - smoothstep(front * .75, front, r)) * smoothstep(0., 3., r) * rings[i].w / (1. + r * .035) * (age < 0. ? 1. : exp(-age * .28));
          slope += from / max(r, .01) * sin(r * (age < 0. ? 1.9 : 1.15) - time * 9.) * .34 * wave;
          stir += wave * (age < 0. ? .3 * smoothstep(.5, .8, noise(uv * 1.7 + time)) : (smoothstep(.36, .74, .5 * noise(uv * .7 - time * .2) + .5 * noise(uv * 2.1 + time * .3)) * exp(-age * .16) * 1.5 + .9 * exp(-abs(r - front * .8) * .5) * exp(-age * .5)));
        }
        vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
        vec3 r = reflect(-v, n);
        r.y = abs(r.y);
        float fresnel = min(.02 + .98 * pow(1. - max(dot(n, v), 0.), 5.), .55);
        vec2 bed = uv + 2.6 * slope;
        float reef = noise(bed * .006 + .2*c2);
        float d = off * (.68 + .87 * reef) + 16. * (noise(uv * .016) - .5);
        vec3 body = mix(sandy, shallow, smoothstep(1., 18., d));
        body = mix(body, teal, smoothstep(18., 92., d));
        body = mix(body, deep, smoothstep(80., 325., d));
        vec3 lagoon = mix(vec3(.095,.36,.28), vec3(.013,.105,.115), smoothstep(0.,150.,d));
        body = mix(lagoon, body, openSea) * (.82 + .34 * reef + .17 * slope.x);
        // The photographed bottom: reefs, sand and seagrass where they really are, fading into open water.
        vec2 bedUv = (bed - farRect.xy) / farRect.zw, rim = min(bedUv, 1. - bedUv);
        vec3 floorCol = texture2D(bedMap, bedUv).rgb;
        body = mix(body, floorCol * (.7 + .2 * reef + .4 * noise(bed * .064)), .8 * smoothstep(0., .04, min(rim.x, rim.y)));
        body *= (1. - .45 * dusk) * (.96 + .15*swell.x + .29*slope.y);
        vec3 c = mix(body, skyAt(r) * vec3(.82, .94, 1.), fresnel);
        float shine = max(dot(r, sunDir), 0.);
        float glint = pow(shine, 162.) + 2.4 * pow(shine, 1100.);
        glint += .38 * smoothstep(.39,.59,length(slope)) * max(0.,dot(normalize(sunDir.xz),-v.xz));
        c += vec3(1., .66, .34) * glint * (1.85 * (1. - .6 * dusk));
        // Lines travel towards the beach. Broken white water hangs behind each crest.
        float foam = 0.;
        if (off < 45.) {
          float ragged = noise(uv * vec2(.16,.22) + vec2(time * .16,0.));
          float chop = .54*ragged + .46*noise(uv * .67 - time * .24);
          float wash = off + 3.2*(ragged-.5) + 1.7*sin(time*1.4);
          float breaker = abs(fract((wash + time * 3.7 + 3.*c2.x) / 14.) - .5) * 14.;
          foam = (edge(wash, 2.25) + edge(breaker, 1.2) * (1.-smoothstep(8.,41.,off))) * smoothstep(.25,.68,chop) * mix(.55,1.,fine);
        }
        // Sunlight gathered by the ripples dances on a shallow bottom.
        if (off < 80. && dist < 420.) {
          float web = 1. - 5. * abs(noise(bed * .34 + time * .5) - noise(bed.yx * .41 - time * .43));
          c += vec3(.55,.62,.5) * pow(max(web, 0.), 3.) * smoothstep(1.,7.,off) * (1. - smoothstep(20.,80.,off)) * (1. - smoothstep(120.,420.,dist)) * mix(.08, .22, openSea);  // ponds and marinas are murky
        }
        // Whitecaps: short torn streaks lying across the wind, in patches where a gust passes. Noise places them, so no
        // pattern shows from the air; where they grow smaller than a pixel they fade into a paler sea.
        vec2 wq = vec2(dot(uv, vec2(.85,.53)), dot(uv, vec2(-.53,.85))) + 2.5 * c2;
        float gust = smoothstep(.42,.68, noise(uv * .0061 - vec2(time * .03, 0.)));
        float cap = .62 * noise(wq * vec2(.62,.21) - vec2(time * .42,0.)) + .38 * noise(wq * vec2(1.5,.55) - vec2(time * .7,0.));  // a few metres long, as at sea
        float tiny = smoothstep(.6, 3.5, fwidth(wq.x) * 1.5);
        // Each cap is thick at its heart and dissolves into lace at the rim: the finer noise eats away what is thin.
        float thick = smoothstep(.61,.86,cap + .035 * dot(sin(phase) * resolved, vec3(.52,.31,.17)));
        float lace = .6 * noise(uv * 2.3 - time * .1) + .4 * noise(uv.yx * 5.3);
        foam += mix(smoothstep(1. - thick, 1.55 - thick, lace) * (.3 + .7 * thick), .035, tiny) * gust * smoothstep(70.,280.,off) * .7;  // open water only: the bays lie sheltered
        foam = foam * openSea + stir;
        c = mix(c, vec3(.82, .87, .86) * (1. - .5 * dusk), clamp(foam, 0., 1.));
        c = mix(c, mix(air, sunHaze, hazeK()), .88 * smoothstep(fogN + 300., fogF, dist));
        c = mix(c, skyAt(normalize(vec3(-v.x, .004, -v.z))), smoothstep(fogF * .7, fogF * 1.5, dist));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
        ${H_}
      }`})));ve.rotation.x=-Math.PI/2,ve.renderOrder=-1,ve.frustumCulled=!1,L.add(ve),v(E.far.texture),v(E.near.texture),v(E.seabed);let ye=E.airport,be=Gt(ye.runway),Ce=ce(E.field,Object.values(E.island.airports).map(e=>Gt(e.runway)),E.near.inland),we=7,Te=()=>(we=we*16807%0x7fffffff)/0x7fffffff,Ee=v(new et({transparent:!0,depthWrite:!1,uniforms:{drift:{value:0},sunDir:{value:U},noiseMap:{value:K},map:{value:re},light:{value:new H},mid:{value:new H},shade:{value:new H},haze:{value:new H},fade:{value:1},...de},vertexShader:`attribute float row, close; uniform float drift; uniform vec3 sunDir; varying vec2 vUv; varying float vDist, vRim, vLight, vClose;
      void main(){
        vClose = close;
        vec3 sun = mat3(viewMatrix) * sunDir;
        vUv = vec2(uv.x, (uv.y + row) / 3.);
        vRim = max(0., -sun.z);
        vLight = sun.x * .5 + .5;
        vec4 centre = viewMatrix * modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
        centre.xyz += mat3(viewMatrix) * vec3(drift,0.,drift*.24) * (1. - close);
        centre.xy += position.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        vDist = -centre.z;
        gl_Position = projectionMatrix * centre;
      }`,fragmentShader:`uniform sampler2D map, noiseMap; uniform vec3 light, mid, shade, haze; uniform float fade; varying vec2 vUv; varying float vDist, vRim, vLight, vClose;
      ${U_}
      void main(){
        // Two octaves of noise bend the lookup and eat the edges, so the painted shapes read as vapour.
        vec2 p = vUv * vec2(1., 3.);
        float n = texture2D(noiseMap, p * .35, 1.).r * .7 + texture2D(noiseMap, p * .9, 1.).r * .3;
        vec4 t = texture2D(map, vUv + (vec2(n, texture2D(noiseMap, p * .55 + .5, 1.).r) - .5) * vec2(.052,.029), .65);
        float alpha = smoothstep(.06,1.1,t.b*(.57+.78*n)) * smoothstep(mix(130.,25.,vClose),mix(620.,190.,vClose),vDist)
          * (1.-smoothstep(5700.,11100.,vDist)) * fade * .89;
        if (alpha < .01) discard;
        #ifdef MASK
        gl_FragColor = vec4(1., 1., 1., alpha); return;
        #endif
        float lit = clamp(mix(t.r,t.g,vLight) + (n-.5)*.18 + vRim*(.84-t.b)*.54,0.,1.);
        vec3 c = mix(mix(shade, mid, smoothstep(.26, .63, lit)), light, smoothstep(.57, .88, lit));
        c = mix(c, mix(haze, sunHaze, hazeK()), smoothstep(900., 5800., vDist) * .65);
        gl_FragColor = vec4(c, alpha);
        #include <colorspace_fragment>
        ${H_}
      }`})),De=y===`sxm`?520:400,Y=v(new pt(v(new Ue(1,1)),Ee,138));Y.frustumCulled=!1;let ke=new J;for(let e=0;e<138;e++){let t=e%4==0,n=t?330+Te()*500:560+Te()*1310;if(t){let e=(Te()<.5?-1:1)*(730+Te()*2300);ke.position.fromArray(be.world(-1450-Te()*4800,e,De-90+Te()*650))}else ke.position.set(-5500+Te()*22300,930+Te()*1850,-11400+Te()*16900);ke.scale.set(n,n*(.38+Te()*.29),1),ke.updateMatrix(),Y.setMatrixAt(e,ke.matrix)}let Me=new u,Pe=new u(y===`sxm`?250:200,120,330);function Fe(e){Me.copy(e);let{d:t,r:n}=be;for(let r=0;r<16;r++){let i=r*2.4,a=Math.sqrt((r+.5)/16),o=Math.cos(i)*a*.8*Pe.x,s=Math.sin(i)*a*.9*Pe.z,c=330-120*a+r%3*60;ke.position.set(e.x+t[0]*o+n[0]*s,e.y+(.5-a)*80+26*Math.sin(r*1.7),e.z+t[1]*o+n[1]*s),ke.rotation.set(0,0,0),ke.scale.set(c,c*.62,1),ke.updateMatrix(),Y.setMatrixAt(r,ke.matrix)}Y.instanceMatrix.needsUpdate=!0}Y.geometry.setAttribute(`close`,new qe(Float32Array.from({length:138},(e,t)=>+(t<16)),1));function Ie(e){let t=e.x-Me.x,n=e.z-Me.z,{d:r,r:i}=be;return 1-Pn(.55,1.02,Math.hypot((t*r[0]+n*r[1])/Pe.x,(t*i[0]+n*i[1])/Pe.z,(e.y-Me.y)/Pe.y))}Y.geometry.setAttribute(`row`,new qe(Float32Array.from({length:138},(e,t)=>t%3),1)),L.add(Y);let Le=a_(v,K,H_);I.info.autoReset=!1;let Re=A_(v,I,{clouds:Y,cloudMat:Ee});L.add(Le);let He=new xe(`#ffcf98`,2.4),Ge=y===`sfg`?-1:1,Ke=U,Je=new u,Ye=new Rt(`#d6edff`,`#ffe0bd`,1.16);L.add(He,Ye);let Ze=S_(I,He,L),$e=2*Math.floor(be.length/40),rt=new pt(v(new F(.6,.4,.6)),v(new se({color:`#ffb347`,fog:!1})),$e);rt.frustumCulled=!1,rt.visible=!1,L.add(rt),r.addEventListener(`abort`,()=>{for(let e of _)e.dispose();rt.dispose(),Y.dispose(),I.dispose()},{once:!0});let it=e=>{Object.assign(e.uniforms,de),e.vertexShader=`attribute vec3 surf; varying vec3 vSurf;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vSurf = surf;`),e.fragmentShader=U_+`
varying vec3 vSurf;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vSurf.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vSurf.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * vSurf.z;`).replace(`#include <fog_fragment>`,tn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`)).replace(`#include <dithering_fragment>`,H_)},at=v(new me({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.85}));at.onBeforeCompile=it;let ot={value:0},st={value:0},ct={value:0},lt=new u,ut=new T;function ft(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=[];e.traverse(e=>{if(!e.isMesh)return;ut.multiplyMatrices(t,e.matrixWorld);let{position:r,normal:i}=e.geometry.attributes,a=r.count,o=new Float32Array(a*3),s=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),u=V_[e.material.name],d=u?new H(u[0]):e.material.color,f=u?[u[1],u[2],u[3]||0]:[e.material.roughness,e.material.metalness,0];for(let e=0;e<a;e++)lt.fromBufferAttribute(r,e).applyMatrix4(ut).toArray(o,e*3),lt.fromBufferAttribute(i,e).transformDirection(ut).toArray(s,e*3),d.toArray(c,e*3),l.set(f,e*3);let p=new z().setIndex(e.geometry.index);p.setAttribute(`position`,new _t(o,3)),p.setAttribute(`normal`,new _t(s,3)),p.setAttribute(`color`,new _t(c,3)),p.setAttribute(`surf`,new _t(l,3)),n.push(p),e.geometry.dispose(),e.material.dispose()});let r=new P(v(le(n)),at);for(let e of n)e.dispose();return r.name=e.name,r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),r}let ht=new ze().add(...w.scene.children.slice().map(e=>ft(e)));ht.rotation.order=`YXZ`;let gt=ht.getObjectByName(`Gear`)||new ze,yt=[`PropL`,`PropR`].map(e=>ht.getObjectByName(e)).filter(Boolean);if(yt.length){let e=v(new Se(.24,1.31,40)),t=v(new se({color:`#d5dae2`,transparent:!0,opacity:.13,depthWrite:!1,side:2,forceSinglePass:!0}));for(let n of yt)n.add(new P(e,t))}ht.updateMatrixWorld(!0);let bt=-new nt().setFromObject(ht).min.y,xt={...de,clock:st,keyDir:{value:Ke},sunDir:{value:U}},St=qt(ye,be,Ce),Ct=Ne(y,be,St,bt),wt=.7;for(let e=Array(9);wt<.9&&Ct(wt,e)[1]-bt-be.elevation>.08;)wt+=.002;let Tt=[],Et=Array(9);Ct(.2,Et),Fe(new u().fromArray(Et));let Dt=x?new u(0,.74,-4.1):new u(0,1.22,-16.7),Ot=y_(v,!x);Ot.position.copy(Dt),x&&Ot.scale.setScalar(.82);for(let e=0;e<=100;e++)Tt.push(...Ct(e/100,Et).slice(3,6));let At=()=>new Promise(e=>setTimeout(e));await At();let Mt=dt(v,E,Ce,xt,K,Tt,h);await At();let Pt=await Mg(v,y,O,yg(E.field,Ce),xt,ct,Og(Ct),E.near.inland,St);await At();let It=Be(v,y,E,be,Ce,ot,st),Lt=await Uh(v,y,E,Ce,xt,st,r,j);if(await At(),r.aborted){for(let e of _)e.dispose();return}ht.add(Ot);let Bt=new u,Vt=new u;ht.updateMatrixWorld(!0);for(let e of ht.children)if(e.isMesh)for(let t=0,n=e.geometry.attributes.position;t<n.count;t++)Vt.fromBufferAttribute(n,t).applyMatrix4(e.matrix).x>Bt.x&&Bt.copy(Vt);let Ht=N_(v,Bt,x?22:40,K,st);L.add(Ht.group),L.add(Mt,Pt,...It,...Lt.meshes,ht);let Ut=Pt.getObjectByName(`buildings`);Ut.castShadow=!0,Ze.receive(Mt,...Pt.children.filter(e=>e.name!==`contact`),...ht.children.filter(e=>e!==Ot));let Wt=gt.position.y,Kt=gt.scale.y,Jt=-.956;await At();let Yt=Ug(v,E,xt,Ce,y);L.add(Yt);let Xt=Pt.userData.roofs,Zt=(e,t)=>Math.max(Yt.userData.roofAt(e,t)+3,Ce(e,t)+3,Ce(e+12,t)+2,Ce(e-12,t)+2,Ce(e,t+12)+2,Ce(e,t-12)+2,(Xt.get(Math.floor(e/16)+`,`+Math.floor(t/16))||0)+3);await At();let $t=i_(v,E,xt,be,y);L.add($t);let en=kt(v,E.berths,xt,st),X=mt(v,xt,K);L.add(en,X);let nn=v(Qe()),rn=E.island.places.find(e=>e.name===(y===`sxm`?`Maho Beach`:`Grand Case`)),an=[];for(let e=90;e<900&&an.length<7;e+=55)for(let t=e;t<e+6.28&&an.length<7;t+=1.3){let n=rn.x+Math.cos(t)*e,r=rn.z+Math.sin(t)*e,i=E.near.offshore(n,r);i>45&&i<300&&an.every(e=>Math.hypot(e[0]-n,e[1]-r)>90)&&an.push([n,r,t*2.4])}let on=v(new pt(nn,at,an.length));on.frustumCulled=!1,L.add(on);let sn=bh(v,be,E,st);L.add(sn);let cn=new P(v(new Ue(x?24:44,x?24:44)),v(new se({color:`#10141c`,map:v(M),transparent:!0,depthWrite:!1})));cn.rotation.x=-Math.PI/2,L.add(cn),await At();let ln=gh(v,H_,{...de,glsl:U_},Math.max(40,Math.min(190,St.wall)),y,document.documentElement.lang);ln.position.set(St.x,St.y,St.z),ln.rotation.y=Math.atan2(-St.n[1],St.n[0]),L.add(ln);let un=new Float32Array(9),dn=new u;function fn(e){return e.project(W),{x:(e.x+1)*G/2,y:(1-e.y)*ue/2,visible:Math.abs(e.x)<1&&Math.abs(e.y)<1&&Math.abs(e.z)<1}}function pn(e){return e===`jet`&&!Ln?fn(dn.set(0,0,x?-7:-19).applyQuaternion(ht.quaternion).add(ht.position)):null}let mn=0,hn=-1,gn=0,_n=l?(()=>{let e=I.getContext(),t=e.getExtension(`EXT_disjoint_timer_query_webgl2`),n=[];return(r,i)=>{if(!t)return i();let a=e.createQuery();for(e.beginQuery(t.TIME_ELAPSED_EXT,a),i(),e.endQuery(t.TIME_ELAPSED_EXT),n.push([r+`|`+bn.off,a]);n.length&&e.getQueryParameter(n[0][1],e.QUERY_RESULT_AVAILABLE);){let[r,i]=n.shift(),a=(bn.gpu||={})[r]||=[];e.getParameter(t.GPU_DISJOINT_EXT)||(a.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e6),a.length>600&&a.shift()),e.deleteQuery(i)}}})():(e,t)=>t();if(l){let e=I.shadowMap.render.bind(I.shadowMap);I.shadowMap.render=(...t)=>He.shadow.needsUpdate?_n(`shadow`,()=>e(...t)):e(...t)}let vn=new Float32Array(W_[0].length-1);function yn(e){let t=0;for(;t<W_.length-2&&e>W_[t+1][0];)t++;mn=t;let n=W_[t],r=W_[t+1],i=Pn(n[0],r[0],e);for(let e=1;e<n.length;e++)vn[e-1]=n[e]+(r[e]-n[e])*i;return vn}let bn={sunDir:U.toArray(),p:0,glow:1,off:``},xn=0,Sn=0,Cn=0,wn=0,Tn=null,Z=0,En=0,Dn=0,On=0,kn=new u,An=new u,jn=new H,Mn=new p(1,1),Nn=B.clamp,Pn=(e,t,n)=>{let r=Nn((n-e)/(t-e),0,1);return r*r*(3-2*r)},Fn=(e,t,n,r)=>e.set(t).lerp(jn.set(n),r),In=null,Ln=!1,Rn={value:!1},zn=new u,Bn=new je().setFromAxisAngle(new u(1,0,0),-Math.PI/2),Vn=new je,Hn=new u(0,1,0),Un=new u;function Wn(e,t,n){let{x:r,y:i,z:a}=ht.position,o=0,s=r,c=a;for(let e=0;e<3;e++)s=r-(i-o)*Ke.x/Ke.y,c=a-(i-o)*Ke.z/Ke.y,o=Math.max(0,Ce(s,c));let l=i-o-bt;cn.visible=l<t,cn.visible&&(Un.set(Math.max(0,Ce(s-9,c))-Math.max(0,Ce(s+9,c)),18,Math.max(0,Ce(s,c-9))-Math.max(0,Ce(s,c+9))).normalize(),cn.position.set(s,o+.45,c),cn.quaternion.setFromAxisAngle(Hn,e).multiply(Bn).premultiply(Vn.setFromUnitVectors(Hn,Un)),cn.scale.setScalar(1+Math.max(0,l)*.001),cn.material.opacity=.56*(1-Pn(8,t,l))*n)}function Gn(){Ct(Z,un);let[e,t,n,r,i,a,o]=yn(Z),s=o*.3;ht.position.fromArray(un),ht.rotation.set(e*Math.PI/180,be.yaw,t*Ge*Math.PI/180);let u=c?0:1-Pn(.7,.785,Z),d=st.value;ht.position.y+=.16*u*(Math.sin(d*.83)+.5*Math.sin(d*2.1+1)),ht.rotation.x+=.0035*u*Math.sin(d*1.07+2),ht.rotation.z+=.009*u*(Math.sin(d*.71)+.4*Math.sin(d*1.9));let f=x?1:n;gt.visible=f>.02,gt.scale.y=Kt*f,gt.position.y=Jt+(Wt-Jt)*f,kn.fromArray(un,3),An.fromArray(un,6);let p=Pn(.6,.67,Z)*(1-Pn(.73,.79,Z));kn.sub(ht.position).multiply(dn.set(1+1.8*p,1,1+1.8*p)).add(ht.position);let m=Pn(.605,.66,Z)*(1-Pn(.74,.8,Z)),h=Pn(.17,.2,Z)*(1-Pn(.3,.36,Z)),g=B.lerp(r+(58-r)*h,2*Math.atan((x?14:24)/kn.distanceTo(ht.position))*180/Math.PI,m);wn+=(Pn(.06,.5,Math.abs(xn))*(1-m)*(1-Pn(.8,.88,Z))-wn)*(1-Math.exp(-Sn/.22));let _=G/ue,v=Z>.197&&Z<.34?1-Pn(.292,.325,Z):0;Ln=Z>.197&&Z<.297,Ot.visible=Ln;for(let e of ht.children)e!==Ot&&e!==gt&&(e.visible=!Ln);if(Ln&&(gt.visible=!1),W.up.set(0,1,0),v){let e=4.5*Pn(.272,.3,Z),t=.004*Le.material.uniforms.depth.value+8e-4;ht.updateMatrixWorld(),zn.copy(Dt),zn.z-=e,zn.x+=-.42*Pn(.255,.28,Z)+t*Math.sin(st.value*23),zn.y+=t*Math.sin(st.value*31+1),kn.lerp(zn.applyMatrix4(ht.matrixWorld),v),An.lerp(zn.copy(Dt).setZ(Dt.z-400).setY(Dt.y-34).applyMatrix4(ht.matrixWorld),v),W.up.applyQuaternion(ht.quaternion).lerp(Hn,1-v).normalize(),Ot.userData.fade(Pn(.197,.207,Z))}let y=Pn(.36,.46,Z)*(1-Pn(.51,.6,Z)),b=1-Pn(.58,1,_);if(b&&y&&kn.sub(An).multiplyScalar(1+(x?.34:.24)*y*b).add(An),kn.y=Math.max(kn.y,Zt(kn.x,kn.z)),l&&bn.view&&(kn.fromArray(bn.view,0),An.fromArray(bn.view,3)),W.fov=Math.max(g,2*Math.atan(Math.tan(g*.45*Math.PI/180)/_)*180/Math.PI),wn>.002){let e=kn.distanceTo(ht.position)/(x?26:46),t=1+Math.min(.5,Math.max(.14,e-1))*wn;W.fov=Math.min(100,2*Math.atan(Math.tan(W.fov*Math.PI/360)*t)*180/Math.PI),!v&&e>1.14&&(dn.copy(kn),kn.sub(ht.position).divideScalar(t).add(ht.position),kn.y=Math.max(kn.y,Zt(kn.x,kn.z)),An.add(kn).sub(dn))}if(Z>.9){let e=2*Math.tan(W.fov*Math.PI/360),t=Math.max(ch.w/(.94*_*e),ch.h/(.52*e)),n=kn.distanceTo(An);n<t&&kn.sub(An).multiplyScalar(B.lerp(1,t/n,Pn(.9,.96,Z))).add(An)}W.position.copy(kn),W.near=v?.32:Nn(kn.distanceTo(ht.position)*.03,.8,3),W.lookAt(An);let S=Math.atan2(An.x-kn.x,An.z-kn.z);if(Sn&&Tn!==null){let e=Math.atan2(Math.sin(S-Tn),Math.cos(S-Tn))/Sn;Cn+=(Nn(-e*.16,-.07,.07)*(1-v)*(1-Pn(.86,.93,Z))-Cn)*(1-Math.exp(-Sn/.28))}Tn=S,W.rotateZ(Cn);let C=Ht.since();C<1.2&&(W.position.y+=.16*Math.exp(-4.5*C)*Math.sin(C*27),W.rotateX(.004*Math.exp(-4*C)*Math.sin(C*31))),Wn(be.yaw,100,1-s*.7);let w=Pn(.03,.2,Z)*(1-Pn(.82,.94,Z));W.rotateY(En*.018*w),W.rotateX(Dn*.012*w);let T=Math.min(1,_)**2,E=_>1?.07*Pn(.9,.96,Z):0;return W.setViewOffset(G,ue,-i*T*G/2,(a/2+E)*ue,G,ue),s}function Kn(t=0){for(let e of yt)e.rotation.z=t*.031;let n=In?0:Gn();Ht.group.visible=!In,In||Ht.update(ht,Ln?0:Pn(.34,.4,Z)*(1-Pn(.74,.79,Z)),Sn),In||Ht.stream(W,Ln?0:Pn(.02,.07,Z)*(1-Pn(.5,.6,Z)),Sn),In&&(ht.visible?Wn(ht.rotation.y,420,1):cn.visible=!1),W.updateMatrixWorld(),pe.position.copy(W.position),ve.position.set(W.position.x,0,W.position.z),dn.copy(U).multiplyScalar(8e3).add(W.position).applyMatrix4(W.matrixWorldInverse),dn.z<0?(dn.applyMatrix4(W.projectionMatrix),de.sunPx.value.set((dn.x+1)*Mn.x/2,(dn.y+1)*Mn.y/2,Mn.y)):de.sunPx.value.set(-1e5,-1e5,Mn.y),fe.dusk.value=n,Fn(L.fog.color,f.haze,F_,n),Fn(de.sunHaze.value,I_,`#c4643c`,n),L.fog.far=11e3+16*W.position.y,L.fog.near=500+2*W.position.y;let r=ve.material.uniforms;r.fogN.value=L.fog.near,r.fogF.value=L.fog.far,ct.value=Rn.value?1:n,r.air.value.copy(L.fog.color),r.sandy.value.set(f.sand),r.shallow.value.set(f.shallow),r.deep.value.set(f.deep),r.teal.value.set(f.teal),r.time.value=t/1600,st.value=t/1e3,ot.value=In?0:Pn(.62,.67,Z)*(1-Pn(.76,.82,Z)),Yt.userData.update(W,h,!!In,Z),$t.userData.update(W,h,!!In,Z),X.userData.update(W),en.visible=!In&&Z>.12&&Z<.92,en.visible&&en.userData.update(W),on.visible=!!In||Z>.3&&Z<.8,on.visible&&(an.forEach(([e,n,r],i)=>{ke.position.set(e,Nt(e,n,st.value)*.76,n),ke.rotation.set(.05*Math.sin(t/900+i*2),r,0),ke.scale.setScalar(1),ke.updateMatrix(),on.setMatrixAt(i,ke.matrix)}),on.instanceMatrix.needsUpdate=!0);let i=In?0:Pn(.24,.5,Z)*(1-Pn(.74,.89,Z));if(He.intensity=(bn.off.includes(`key`)?2.4:3.7+.3*i)*(1-.55*n),In?Je.copy(ht.visible?ht.position:W.position):Je.copy(ht.position).lerp(An,Pn(.86,.95,Z)),Ze.follow(Je,Ke,(In||Z>.5)&&!bn.off.includes(`shadow`)),Ye.intensity=1.16*(1-.78*n),Fn(He.color,`#ffebc9`,`#ff7a45`,n),L.environmentIntensity=(bn.off.includes(`key`)?1:.86-.06*i)-.45*n,Y.visible=!!In||Z<.5,Y.visible){let e=Ee.uniforms;e.drift.value=240*Math.sin(t*18e-6),e.light.value.set(f.cloud),e.mid.value.set(f.cloudMid),e.shade.value.set(f.cloudShade),e.haze.value.copy(L.fog.color),e.fade.value=In?1:1-Pn(.4,.47,Z)}let a=In||Z>.4?0:Ie(W.position);Le.visible=a>0,Le.material.uniforms.depth.value=a,Le.material.uniforms.travel.value=Z*90+t*22e-5,Le.material.uniforms.aspect.value=G/ue;let o=ln.material.uniforms;o.lit.value=Pn(.78,.9,Z),o.flip.value=Pn(.9,.985,Z),ln.visible=!In&&o.lit.value>0,sn.visible=!In&&h>0&&Z>.66&&Z<.92,rt.visible=n>.05;let s=1+5*Pn(.84,.95,Z)*(1-Pn(.95,1,Z));if(rt.visible&&s!==On){On=s,ke.rotation.set(0,be.yaw,0),ke.scale.set(1,1,s);for(let e=0;e<$e/2;e++)for(let t of[-1,1])ke.position.fromArray(be.world(e*40+20,t*(be.width/2+1.5),.6)),ke.updateMatrix(),rt.setMatrixAt(e*2+(t>0),ke.matrix);rt.instanceMatrix.needsUpdate=!0}if(rt.material.color.set(`#ffb347`).multiplyScalar(.7+.8*n),Mt.userData.update(W,h,!!In),Pt.userData.update?.(W),Lt.update(W,h,{light:He,dir:Ke,fog:L.fog.color,focus:Je,extent:Ze.extent()}),l&&(bn.sun=[de.sunPx.value.x/Mn.x,1-de.sunPx.value.y/Mn.y],U.toArray(bn.sunDir)),I.info.reset(),I.render(L,W),!Rn.value&&!bn.off.includes(`flare`)&&_n(`fx`,()=>{let e=Re.draw(W,U,Zt,{tier:h,cloudsOn:Y.visible,time:t,frame:gn++,dusk:n,shafts:!bn.off.includes(`rays`)});l&&(bn.fx=e)}),!In&&!c&&(hn!==Z||Z>.89||Z>.2&&Z<.62)){hn=Z;let t=(Z-W_[mn][0])/(W_[mn+1][0]-W_[mn][0]);e.dispatchEvent(new CustomEvent(`hero:progress`,{detail:{p:Z,beat:mn,t,anchor:pn}}))}}let qn=[],Jn,Yn=``,Xn=-1;function Zn(e,t){if(Yn!==`${e}x${t}@${devicePixelRatio}`){Yn=`${e}x${t}@${devicePixelRatio}`,qn=C_(Oe,devicePixelRatio,e*t);let n=Jn?Jn.level:Oe?qn.findIndex(e=>e.ratio>=Math.min(1.5,qn.at(-1).ratio)):qn.findLastIndex(e=>e.tier<=h);Jn=w_(qn.length,Math.min(Math.max(n,0),qn.length-1))}let n=qn[Jn.level];return h=n.tier,n.ratio}function Qn(){let e=t.parentElement;if(!e?.clientWidth||!e.clientHeight)return;let n=e.clientWidth,r=e.clientHeight,i=g?Math.min(devicePixelRatio,[.72,1,1.5][h]):Zn(n,r);(n!==G||r!==ue||i!==I.getPixelRatio()||h!==Xn)&&(G=n,ue=r,Xn=h,i!==I.getPixelRatio()&&I.setPixelRatio(i),ve.geometry=_e(),Y.count=h?138:90,Ze.tier(h),(I.getSize(Mn).x!==G||Mn.y!==ue)&&I.setSize(G,ue,!1),I.getDrawingBufferSize(Mn),Re.resize(Mn.x,Mn.y,h),W.aspect=G/ue,W.updateProjectionMatrix())}if(Qn(),!c){o(.5),await I.compileAsync(L,W),o(.65);let e=new Set;L.traverse(t=>{for(let n of[t.material].flat())if(n)for(let t of[...Object.values(n),...Object.values(n.uniforms||{}).map(e=>e?.value)])t?.isTexture&&!t.isRenderTargetTexture&&e.add(t)});for(let t of e){if(r.aborted)return;I.initTexture(t),await At()}if(o(.75),!a)for(let e of q_){if(r.aborted)return;Z=e,Kn(),I.getContext().flush(),await new Promise(requestAnimationFrame)}if(o(.9),!a&&!g){let e=I.getContext(),t=new Uint8Array(4),n=()=>e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t),i=async e=>{Jn.fresh(0,e,e),Qn();let t=1e3;for(let e=0;e<3;e++){Z=K_,Kn(),n();let e=performance.now();if(Kn(),n(),t=Math.min(t,performance.now()-e),await new Promise(requestAnimationFrame),t<15||r.aborted)break}return l&&(bn.costs??=[]).push([e,+t.toFixed(1)]),t},a=`sxmjobs.sharp.${y}.${G}x${ue}`,o=qn.length-1,s=Jn.level,c=null;try{c=sessionStorage.getItem(a)}catch{}if(c!==null&&+c<=o)Jn.fresh(0,+c,+c);else{let e=await i(s);if(e<15)for(;s<o&&!r.aborted&&await i(s+1)<=27;)s++;else for(;e>27&&s>0&&!r.aborted;){let t=await i(s-1);if(t>e*.87)break;e=t,s--}Jn.fresh(0,s,s);try{sessionStorage.setItem(a,s)}catch{}}Qn()}if(Z=0,r.aborted)return;o(1)}let $n={signal:r,passive:!0},er=e.offsetHeight;if(addEventListener(`resize`,()=>{let t=er,n=bn.p;er=e.offsetHeight,t!==er&&!In&&n>0&&n<1&&scrollTo({top:e.offsetTop+n*(er-innerHeight),behavior:`instant`}),Qn()},$n),Qn(),c&&!a){Z=bn.p,Kn(),e.classList.add(`live`),document.title=`still-ready`;return}let tr;a||(e.classList.add(`cine-on`),Nd.registerPlugin(Qm),tr=Qm.create({trigger:e,start:`top top`,end:`bottom bottom`,onUpdate:e=>{bn.p=e.progress}}),Z=bn.p=tr.progress,Kn(),e.classList.add(`live`),addEventListener(`pointermove`,e=>{In||e.pointerType!==`mouse`||(En=1-2*e.clientX/innerWidth,Dn=1-2*e.clientY/innerHeight)},$n));let nr=!0,rr=0,ir=16,ar=0,or=0;Jn?.fresh(Nd.ticker.time*1e3,Jn.level,Jn.level);let sr=new IntersectionObserver(([e])=>{nr=e.isIntersecting,rr=0});sr.observe(e);let cr=I.getContext(),lr=[];function ur(e){let t=e*1e3;if(document.hidden){rr=0;return}if(!In&&(!tr||!nr))return;if(lr.length>1){let t=cr.getSyncParameter(lr[0],cr.SYNC_STATUS)!==cr.SIGNALED&&e-lr.since<.5;if(or+=(t-or)*.05,t)return;cr.deleteSync(lr.shift())}let n=rr?t-rr:16;if(rr=t,ir+=(Math.min(n,50)-ir)*.05,!g&&Jn?.frame(t,n,!!In||Math.abs(bn.p-Z)<4e-4,or)&&Qn(),ar=(g?h:Jn?.level)===0&&ir>45?ar+n:0,ar>4e3&&!l&&!In)return i();if(l&&Object.assign(bn,{tier:h,ratio:I.getPixelRatio(),ms:ir,late:or}),!In){let e=Math.min(n,100)/1e3,t=Z,r=Z-bn.p,i=(xn+G_*r)*e,a=Math.exp(-G_*e);xn=(xn-G_*i)*a,Z=Nn(bn.p+(r+i)*a,0,1),Math.abs(bn.p-Z)<1e-5&&Math.abs(xn)<5e-4&&(Z=bn.p,xn=0),t<wt&&Z>=wt&&Z-t<.2&&Ht.touch(ht,be.elevation),Sn=e}try{In&&In(Math.min(n,100)/1e3,t),Kn(t),lr.push(cr.fenceSync(cr.SYNC_GPU_COMMANDS_COMPLETE,0)),lr.since=e,cr.flush()}catch(e){i(),l&&console.error(e)}}function dr(e){if(!(r.aborted||In===e)){if(In=e,ar=rr=0,In){cn.visible=!1,W.view=null,Ln=Ot.visible=!1,W.up.set(0,1,0);for(let e of ht.children)e!==Ot&&(e.visible=!0)}else tr&&(ht.visible=!0,ht.scale.setScalar(1),ht.rotation.order=`YXZ`,Z=bn.p=tr.progress,xn=Cn=wn=0,Tn=null,En=Dn=0,hn=-1);Qn(),Jn?.fresh(Nd.ticker.time*1e3,In&&Oe?qn.length-1:Jn.level),Qn()}}let fr={scene:L,camera:W,renderer:I,height:Ce,floorAt:Zt,land:Mt,shared:xt,sunLight:He,geo:E,keep:v,jet:ht,key:y,noiseMap:K,veg:Lt,dark:Rn,sun:U,tier:()=>h,setFree:dr,resize:Qn,stop:i,signal:r,rings:q.value,roofAt:Yt.userData.roofAt,wheels(e){gt.visible=e>.02,gt.scale.y=Kt*e,gt.position.y=Jt+(Wt-Jt)*e},gearDrop:bt,announce:()=>{hn=-1}};return Nd.ticker.add(ur),r.addEventListener(`abort`,()=>{sr.disconnect(),tr?.kill(),Nd.ticker.remove(ur),l&&(delete self.heroState,delete self.heroScene,delete self.heroRenderer,delete self.heroStats)},{once:!0}),l&&(bn.handle=fr,self.heroState=bn,bn.mask=Re.mask,self.heroScene=L,self.heroRenderer=I,self.heroStats=()=>({terrain:Mt.userData.stats(),trees:Lt.stats()}),Qt(()=>import(`./debug-DlFbjcHY.js`).then(e=>{r.aborted||e.panel({state:bn,look:f,signal:r})}),__vite__mapDeps([0,1]),import.meta.url)),fr}export{P_ as LOOKS,J_ as start};