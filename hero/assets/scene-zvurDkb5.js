const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./debug-DlFbjcHY.js","./debug-D1olFxJD.css"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$t as n,A as r,Ar as i,At as a,Br as o,Bt as s,C as c,Ct as l,D as u,Dr as d,Dt as f,Er as p,Et as m,F as h,Fr as g,Ft as _,G as v,Gr as y,Gt as b,H as x,Hr as S,Ht as C,I as w,Ir as T,It as E,J as D,Jn as O,Jr as k,Jt as A,K as j,Kr as M,Kt as N,Lr as P,Lt as ee,M as te,Mr as F,Mt as ne,N as re,Nr as ie,Nt as I,O as L,Or as ae,Ot as oe,P as R,Pr as se,Pt as z,Q as ce,Qn as B,Qt as V,R as le,Rr as ue,Rt as de,S as fe,Sr as pe,St as me,T as he,Tt as ge,U as H,Ur as _e,Ut as ve,V as ye,Vr as be,Vt as xe,W as U,Wr as Se,Wt as Ce,X as we,Xn as Te,Xt as Ee,Y as De,Yn as Oe,Yt as ke,Z as Ae,Zn as je,Zt as W,_ as Me,_n as Ne,_r as Pe,_t as G,a as Fe,an as K,at as q,b as Ie,br as Le,c as Re,cn as ze,cr as Be,ct as Ve,d as He,dn as Ue,en as We,er as Ge,et as Ke,f as qe,fr as Je,ft as Ye,g as Xe,gr as Ze,h as Qe,hr as $e,ht as et,i as tt,in as nt,it as rt,j as it,jr as J,jt as at,kr as ot,kt as st,l as ct,ln as lt,lr as ut,lt as dt,m as ft,mr as Y,mt as pt,n as mt,nn as ht,o as gt,on as _t,or as vt,ot as yt,pn as bt,pr as xt,pt as St,q as Ct,qr as wt,qt as Tt,r as Et,rn as Dt,rt as Ot,s as kt,sn as At,sr as jt,st as Mt,tn as Nt,tr as Pt,tt as Ft,un as It,ur as Lt,ut as Rt,v as zt,vn as Bt,vr as Vt,vt as Ht,w as Ut,wr as Wt,wt as Gt,x as Kt,xr as qt,xt as Jt,yr as Yt,yt as Xt,z as Zt,zr as Qt,zt as $t}from"./boats-r4_o-m6D.js";import{t as en}from"./main-CPAGBk-G.js";function tn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var rn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new x(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new s},alphaMap:{value:null},alphaMapTransform:{value:new s},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new s}},envmap:{envMap:{value:null},envMapRotation:{value:new s},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new s}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new s}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new s},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new s},normalScale:{value:new i(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new s},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new s}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new s}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new s}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new x(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new x(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new s},alphaTest:{value:0},uvTransform:{value:new s}},sprite:{diffuse:{value:new x(0xffffff)},opacity:{value:1},center:{value:new i(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new s},alphaMap:{value:null},alphaMapTransform:{value:new s},alphaTest:{value:0}}},an={basic:{uniforms:y([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:rn.meshbasic_vert,fragmentShader:rn.meshbasic_frag},lambert:{uniforms:y([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new x(0)},envMapIntensity:{value:1}}]),vertexShader:rn.meshlambert_vert,fragmentShader:rn.meshlambert_frag},phong:{uniforms:y([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new x(0)},specular:{value:new x(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rn.meshphong_vert,fragmentShader:rn.meshphong_frag},standard:{uniforms:y([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new x(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rn.meshphysical_vert,fragmentShader:rn.meshphysical_frag},toon:{uniforms:y([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new x(0)}}]),vertexShader:rn.meshtoon_vert,fragmentShader:rn.meshtoon_frag},matcap:{uniforms:y([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:rn.meshmatcap_vert,fragmentShader:rn.meshmatcap_frag},points:{uniforms:y([X.points,X.fog]),vertexShader:rn.points_vert,fragmentShader:rn.points_frag},dashed:{uniforms:y([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rn.linedashed_vert,fragmentShader:rn.linedashed_frag},depth:{uniforms:y([X.common,X.displacementmap]),vertexShader:rn.depth_vert,fragmentShader:rn.depth_frag},normal:{uniforms:y([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:rn.meshnormal_vert,fragmentShader:rn.meshnormal_frag},sprite:{uniforms:y([X.sprite,X.fog]),vertexShader:rn.sprite_vert,fragmentShader:rn.sprite_frag},background:{uniforms:{uvTransform:{value:new s},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rn.background_vert,fragmentShader:rn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new s}},vertexShader:rn.backgroundCube_vert,fragmentShader:rn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rn.cube_vert,fragmentShader:rn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rn.equirect_vert,fragmentShader:rn.equirect_frag},distance:{uniforms:y([X.common,X.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rn.distance_vert,fragmentShader:rn.distance_frag},shadow:{uniforms:y([X.lights,X.fog,{color:{value:new x(0)},opacity:{value:1}}]),vertexShader:rn.shadow_vert,fragmentShader:rn.shadow_frag}};an.physical={uniforms:y([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new s},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new s},clearcoatNormalScale:{value:new i(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new s},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new s},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new s},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new s},sheen:{value:0},sheenColor:{value:new x(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new s},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new s},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new s},transmissionSamplerSize:{value:new i},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new s},attenuationDistance:{value:0},attenuationColor:{value:new x(0)},specularColor:{value:new x(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new s},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new s},anisotropyVector:{value:new i},anisotropyMap:{value:null},anisotropyMapTransform:{value:new s}}]),vertexShader:rn.meshphysical_vert,fragmentShader:rn.meshphysical_frag};var on={r:0,b:0,g:0},sn=new xe,cn=new s;cn.set(-1,0,0,0,1,0,0,0,1);function ln(e,t,n,r,i,a){let o=new x(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new C(new R(1,1,1),new ut({name:`BackgroundCubeMaterial`,uniforms:P(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cn),l.material.toneMapped=H.getTransfer(i.colorSpace)!==jt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new C(new K(2,2),new ut({name:`BackgroundMaterial`,uniforms:P(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=H.getTransfer(i.colorSpace)!==jt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(on,_e(e)),n.buffers.color.setClear(on.r,on.g,on.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function un(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function dn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(wt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&wt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&wt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function pn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nt,c=new s,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=d(e,t,0)},this.setState=function(t,o,s){let c=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||c===null||c.length===0||a&&!p)a?d(null):u();else{let e=a?0:r,t=e*4,i=m.clippingState||null;l.value=i,i=d(c,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,s=null;if(a!==0){if(s=l.value,i!==!0||s===null){let t=r+a*4,i=n.matrixWorldInverse;c.getNormalMatrix(i),(s===null||s.length<t)&&(s=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,c),o.normal.toArray(s,n),s[n+3]=o.constant}l.value=s,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,s}}var mn=class extends g{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new j(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new R(5,5,5),i=new ut({name:`CubemapFromEquirect`,uniforms:P(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new C(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=at),new U(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hn=256,gn=3,_n=20,vn=256,yn=16,bn=3,xn=new J,Sn=new x,Cn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new U(1,10,null),this._boxMesh=new C(new R(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sn));let h=new U(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hn,be(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wn(e,!1,!1),n=Math.log2(e)-gn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=kn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Z()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=En(),this._integrationMaterial=Dn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/yn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=On());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function wn(e,t,n){return new mn(e,{minFilter:ne,generateMipmaps:t,type:St,colorSpace:z,depthBuffer:n})}function Tn(e,t,n){return new ut({name:e,uniforms:t,vertexShader:rn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function En(){return Tn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vn}u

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
	`)}function Dn(){return Tn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yn}},`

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
	`)}function On(){return Tn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_n}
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
	`)}function Z(){return Tn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function kn(){return Tn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function An(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new mn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Cn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Cn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function jn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&k(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Mn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Le:Yt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Nn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Pn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:o(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Fn(e,t,n){let r=new WeakMap,a=new F;function o(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new De(g,m,h,d);_.type=Mt,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],i=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(a.fromBufferAttribute(r,t),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),n===!0&&(a.fromBufferAttribute(i,t),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),o===!0&&(a.fromBufferAttribute(s,t),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}f={count:d,texture:_,size:new i(m,h)},r.set(s,f);function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:o}}function In(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ln={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Rn(t,n,r,i,a,o){let s=new g(n,r,{type:t,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new w;d.setAttribute(`position`,new yt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new yt([0,2,0,0,2,0],2));let f=new Te({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new C(d,f),m=new ht(-1,1,1,-1,0,1),h=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(t){x=t,S=x.length>0&&x[0].isRenderPass===!0;let n=s.width,r=s.height;x.length>0&&c===null&&(c=new g(n,r,{type:St,depthBuffer:!1,stencilBuffer:!1}),l=new g(n,r,{type:St,depthBuffer:!1,stencilBuffer:!1}));let i=a===!0&&x.some(e=>e.needsDepthTexture===!0);i!==(s.depthTexture!==null)&&(i===!0&&u===null&&(u=new e(n,r),o===!0&&(u.format=ce,u.type=Wt)),s.dispose(),s.depthTexture=i?u:null,s.resolveDepthBuffer=i,s.storeMultisampledDepthBuffer=i);for(let e=0;e<x.length;e++){let t=x[e];t.setSize&&t.setSize(n,r),i&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=s,r=c;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(h!==e.outputColorSpace||_!==e.toneMapping){h=e.outputColorSpace,_=e.toneMapping,f.defines={},H.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Ln[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var zn=new Pe,Bn=new e(1,1),Vn=new v(1),Hn=new De,Un=new D,Wn=new j,Gn=[],Kn=[],qn=new Float32Array(16),Jn=new Float32Array(9),Yn=new Float32Array(4);function Xn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Gn[i];if(a===void 0&&(a=new Float32Array(i),Gn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Zn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Qn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function $n(e,t){let n=Kn[t];n===void 0&&(n=new Int32Array(t),Kn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function er(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zn(n,t))return;e.uniform2fv(this.addr,t),Qn(n,t)}}function nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Zn(n,t))return;e.uniform3fv(this.addr,t),Qn(n,t)}}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zn(n,t))return;e.uniform4fv(this.addr,t),Qn(n,t)}}function ir(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qn(n,t)}else{if(Zn(n,r))return;Yn.set(r),e.uniformMatrix2fv(this.addr,!1,Yn),Qn(n,r)}}function ar(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qn(n,t)}else{if(Zn(n,r))return;Jn.set(r),e.uniformMatrix3fv(this.addr,!1,Jn),Qn(n,r)}}function or(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qn(n,t)}else{if(Zn(n,r))return;qn.set(r),e.uniformMatrix4fv(this.addr,!1,qn),Qn(n,r)}}function sr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zn(n,t))return;e.uniform2iv(this.addr,t),Qn(n,t)}}function lr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zn(n,t))return;e.uniform3iv(this.addr,t),Qn(n,t)}}function ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zn(n,t))return;e.uniform4iv(this.addr,t),Qn(n,t)}}function dr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zn(n,t))return;e.uniform2uiv(this.addr,t),Qn(n,t)}}function pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zn(n,t))return;e.uniform3uiv(this.addr,t),Qn(n,t)}}function mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zn(n,t))return;e.uniform4uiv(this.addr,t),Qn(n,t)}}function hr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?hr(Bn):zn,n.setTexture2D(t||a,i)}function _r(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Un,i)}function vr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?hr(Vn):Wn,n.setTextureCube(t||a,i)}function yr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Hn,i)}function br(e){switch(e){case 5126:return er;case 35664:return tr;case 35665:return nr;case 35666:return rr;case 35674:return ir;case 35675:return ar;case 35676:return or;case 5124:case 35670:return sr;case 35667:case 35671:return cr;case 35668:case 35672:return lr;case 35669:case 35673:return ur;case 5125:return dr;case 36294:return fr;case 36295:return pr;case 36296:return mr;case 35678:case 36198:case 36298:case 36306:case 35682:return gr;case 35679:case 36299:case 36307:return _r;case 35680:case 36300:case 36308:case 36293:return vr;case 36289:case 36303:case 36311:case 36292:return yr}}function xr(e,t){e.uniform1fv(this.addr,t)}function Sr(e,t){let n=Xn(t,this.size,2);e.uniform2fv(this.addr,n)}function Cr(e,t){let n=Xn(t,this.size,3);e.uniform3fv(this.addr,n)}function wr(e,t){let n=Xn(t,this.size,4);e.uniform4fv(this.addr,n)}function Tr(e,t){let n=Xn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Er(e,t){let n=Xn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Dr(e,t){let n=Xn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Or(e,t){e.uniform1iv(this.addr,t)}function kr(e,t){e.uniform2iv(this.addr,t)}function Ar(e,t){e.uniform3iv(this.addr,t)}function jr(e,t){e.uniform4iv(this.addr,t)}function Mr(e,t){e.uniform1uiv(this.addr,t)}function Nr(e,t){e.uniform2uiv(this.addr,t)}function Pr(e,t){e.uniform3uiv(this.addr,t)}function Fr(e,t){e.uniform4uiv(this.addr,t)}function Ir(e,t,n){let r=this.cache,i=t.length,a=$n(n,i);Zn(r,a)||(e.uniform1iv(this.addr,a),Qn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?hr(Bn):zn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Lr(e,t,n){let r=this.cache,i=t.length,a=$n(n,i);Zn(r,a)||(e.uniform1iv(this.addr,a),Qn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Un,a[e])}function Rr(e,t,n){let r=this.cache,i=t.length,a=$n(n,i);Zn(r,a)||(e.uniform1iv(this.addr,a),Qn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?hr(Vn):Wn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function zr(e,t,n){let r=this.cache,i=t.length,a=$n(n,i);Zn(r,a)||(e.uniform1iv(this.addr,a),Qn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Hn,a[e])}function Br(e){switch(e){case 5126:return xr;case 35664:return Sr;case 35665:return Cr;case 35666:return wr;case 35674:return Tr;case 35675:return Er;case 35676:return Dr;case 5124:case 35670:return Or;case 35667:case 35671:return kr;case 35668:case 35672:return Ar;case 35669:case 35673:return jr;case 5125:return Mr;case 36294:return Nr;case 36295:return Pr;case 36296:return Fr;case 35678:case 36198:case 36298:case 36306:case 35682:return Ir;case 35679:case 36299:case 36307:return Lr;case 35680:case 36300:case 36308:case 36293:return Rr;case 36289:case 36303:case 36311:case 36292:return zr}}var Vr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=br(t.type)}},Hr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Br(t.type)}},Ur=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Wr=/(\w+)(\])?(\[|\.)?/g;function Gr(e,t){e.seq.push(t),e.map[t.id]=t}function Kr(e,t,n){let r=e.name,i=r.length;for(Wr.lastIndex=0;;){let a=Wr.exec(r),o=Wr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Gr(n,l===void 0?new Vr(s,e,t):new Hr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ur(s),Gr(n,e)),n=e}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Kr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Jr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Yr=37297,Xr=0;function Zr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Qr=new s;function $r(e){H._getMatrix(Qr,H.workingColorSpace,e);let t=`mat3( ${Qr.elements.map(e=>e.toFixed(4))} )`;switch(H.getTransfer(e)){case _:return[t,`LinearTransferOETF`];case jt:return[t,`sRGBTransferOETF`];default:return wt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ei(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Zr(e.getShaderSource(t),r)}return i}function ti(e,t){let n=$r(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ni={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ri(e,t){let n=ni[t];return n===void 0?(wt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ii=new J;function ai(){return H.getLuminanceCoefficients(ii),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ii.x.toFixed(4)}, ${ii.y.toFixed(4)}, ${ii.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function oi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(li).join(`
`)}function si(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ci(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function li(e){return e!==``}function ui(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function di(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fi=/^[ \t]*#include +<([\w\d./]+)>/gm;function pi(e){return e.replace(fi,mi)}function mi(e,t){let n=rn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return pi(n)}var hi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gi(e){return e.replace(hi,_i)}function _i(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var yi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function bi(e){return yi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var xi={302:`ENVMAP_MODE_REFRACTION`};function Si(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:xi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ci={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function wi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ci[e.combine]||`ENVMAP_BLENDING_NONE`}function Ti(e,t,n,r){let i=e.getContext(),a=n.defines,s=n.vertexShader,c=n.fragmentShader,l=bi(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=Si(n),f=wi(n),p=oi(n),m=si(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(li).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(li).join(`
`),_.length>0&&(_+=`
`)):(g=[vi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(li).join(`
`),_=[vi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rn.tonemapping_pars_fragment,n.toneMapping===0?``:ri(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rn.colorspace_pars_fragment,ti(`linearToOutputTexel`,n.outputColorSpace),ai(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(li).join(`
`)),s=pi(s),s=ui(s,n),s=di(s,n),c=pi(c),c=ui(c,n),c=di(c,n),s=gi(s),c=gi(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=Jr(i,i.VERTEX_SHADER,y),S=Jr(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,s=n.trim(),c=r.trim(),l=a.trim(),u=!0,d=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ei(i,x,`vertex`),n=ei(i,S,`fragment`);o(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(d=!1):wt(`WebGLProgram: Program Info Log:`,s);d&&(t.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new qr(i,h),T=ci(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Yr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Xr++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Ei=0,Di=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oi(e),t.set(e,n)),n}},Oi=class{constructor(e){this.id=Ei++,this.code=e,this.usedTimes=0}};function ki(e){return e===1030||e===37490||e===36285}function Ai(e,t,n,r,i,a){let o=new m,s=new Di,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&wt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=an[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,F=te&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,z=i.clearcoat>0,ce=i.diffuseRoughness>0,B=i.dispersion>0,V=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=se&&!!i.anisotropyMap,pe=z&&!!i.clearcoatMap,me=z&&!!i.clearcoatNormalMap,he=z&&!!i.clearcoatRoughnessMap,ge=ce&&!!i.diffuseRoughnessMap,_e=le&&!!i.iridescenceMap,ve=le&&!!i.iridescenceThicknessMap,ye=ue&&!!i.sheenColorMap,be=ue&&!!i.sheenRoughnessMap,xe=!!i.specularMap,U=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=de&&!!i.transmissionMap,we=de&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,Ae=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let je=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,W={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:H.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:F,envMapMaxLod:F?je.length-1:null,envMapSize:F?je[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:I,displacementMap:L,emissiveMap:ae,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&ki(i.normalMap.format),metalnessMap:oe,roughnessMap:R,anisotropy:se,anisotropyMap:fe,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:ce,diffuseRoughnessMap:ge,dispersion:B,retroreflection:V,iridescence:le,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:U,specularIntensityMap:Se,transmission:de,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:U&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(I||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&H.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&H.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=f[e.type],n;if(t){let e=an[t];n=qt.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Ti(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ji(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Mi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ni(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Pi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Mi),r.length>1&&r.sort(t||Ni),i.length>1&&i.sort(t||Ni)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Fi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Pi,e.set(t,[i])):n>=r.length?(i=new Pi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ii(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new x};break;case`SpotLight`:n={position:new J,direction:new J,color:new x,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new x,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new x,groundColor:new x};break;case`RectAreaLight`:n={color:new x,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Li(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ri=0;function zi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Bi(e){let t=new Ii,n=Li(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new xe,o=new xe;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(zi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ri++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Vi(e){let t=new Bi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Hi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Vi(e),t.set(n,[a])):r>=i.length?(a=new Vi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ui=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wi=`uniform sampler2D shadow_pass;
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
}`,Gi=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Ki=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],qi=new xe,Ji=new J,Yi=new J;function Xi(t,n,r){let a=new dt,o=new i,s=new i,c=new F,l=new Ce,u=new b,d={},f=r.maxTextureSize,m={0:1,1:0,2:2},_=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i},radius:{value:4}},vertexShader:Ui,fragmentShader:Wi}),y=_.clone();y.defines.HORIZONTAL_PASS=1;let x=new w;x.setAttribute(`position`,new h(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new C(x,_),T=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let E=this.type;this.render=function(n,r,i){if(T.enabled===!1||T.autoUpdate===!1&&T.needsUpdate===!1||n.length===0)return;this.type===2&&(wt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=E!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=n.length;l<u;l++){let u=n[l],d=u.shadow;if(d===void 0){wt(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let _=d.getFrameExtents();o.multiply(_),s.copy(d.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(s.x=Math.floor(f/_.x),o.x=s.x*_.x,d.mapSize.x=s.x),o.y>f&&(s.y=Math.floor(f/_.y),o.y=s.y*_.y,d.mapSize.y=s.y));let y=t.state.buffers.depth.getReversed();if(d.camera._reversedDepth=y,d.map===null||h===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){wt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new g(o.x,o.y,{format:O,type:St,minFilter:at,magFilter:at,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new e(o.x,o.y,Mt),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=Ae,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ee,d.map.depthTexture.magFilter=Ee}else u.isPointLight?(d.map=new mn(o.x),d.map.depthTexture=new v(o.x,p)):(d.map=new g(o.x,o.y),d.map.depthTexture=new e(o.x,o.y,p)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=Ae,this.type===1?(d.map.depthTexture.compareFunction=y?518:515,d.map.depthTexture.minFilter=at,d.map.depthTexture.magFilter=at):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ee,d.map.depthTexture.magFilter=Ee);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let b=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,i);let x=d.camera.layers.mask&0xfffffffe?d.camera.layers:i.layers;for(let e=0;e<b;e++){let n=d.getCamera(e);if(u.isPointLight){let t=d.camera,n=d.matrix,r=u.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),Ji.setFromMatrixPosition(u.matrixWorld),t.position.copy(Ji),Yi.copy(t.position),Yi.add(Gi[e]),t.up.copy(Ki[e]),t.lookAt(Yi),t.updateMatrixWorld(),n.makeTranslation(-Ji.x,-Ji.y,-Ji.z),qi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),d._frustum.setFromProjectionMatrix(qi,t.coordinateSystem,t.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)t.setRenderTarget(d.map,e),t.clear();else{e===0&&(t.setRenderTarget(d.map),t.clear());let n=d.getViewport(e);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}a=d.getFrustum(e),A(r,i,n,u,x,this.type)}d.isPointLightShadow!==!0&&this.type===3&&D(d,i),d.needsUpdate=!1}E=this.type,T.needsUpdate=!1,t.setRenderTarget(l,u,d)};function D(e,r){let i=n.update(S);_.defines.VSM_SAMPLES!==e.blurSamples&&(_.defines.VSM_SAMPLES=e.blurSamples,y.defines.VSM_SAMPLES=e.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),e.mapPass===null?e.mapPass=new g(o.x,o.y,{format:O,type:St}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),_.uniforms.shadow_pass.value=e.map.depthTexture,_.uniforms.resolution.value.set(e.map.width,e.map.height),_.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,_,S,null),y.uniforms.shadow_pass.value=e.mapPass.texture,y.uniforms.resolution.value.set(e.map.width,e.map.height),y.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,y,S,null)}function k(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,j)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function A(e,r,i,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(a))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let a=n.update(e),s=e.material;if(Array.isArray(s)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=k(e,d,o,c);e.onBeforeShadow(t,e,r,i,a,n,u),t.renderBufferDirect(i,null,a,n,e,u),e.onAfterShadow(t,e,r,i,a,n,u)}}}else if(s.visible){let n=k(e,s,o,c);e.onBeforeShadow(t,e,r,i,a,n,null),t.renderBufferDirect(i,null,a,n,e,null),e.onAfterShadow(t,e,r,i,a,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)A(l[e],r,i,o,s,c)}function j(e){e.target.removeEventListener(`dispose`,j);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Zi(e,t){function n(){let t=!1,n=new F,r=null,i=new F(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ge[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,s=new r,c=new i,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,S=null,C=null,w=null,T=null,E=new x(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,N=null,P=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ee=te>=1);let re=null,ie={},I=e.getParameter(e.SCISSOR_BOX),L=e.getParameter(e.VIEWPORT),ae=new F().fromArray(I),oe=new F().fromArray(L);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),c.setClear(0),z(e.DEPTH_TEST),s.setFunc(3),me(!1),he(1),z(e.CULL_FACE),fe(0);function z(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function ce(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function B(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function V(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return g!==t&&(e.useProgram(t),g=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,s,c,l,u,d){if(t===0)_===!0&&(ce(e.BLEND),_=!1);else if(_===!1&&(z(e.BLEND),_=!0),t!==5){if(t!==v||d!==O){if((y!==100||C!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,C=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:o(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:o(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:o(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:o(`WebGLState: Invalid blending: `,t)}b=null,S=null,w=null,T=null,E.set(0,0,0),D=0,v=t,O=d}}else a||=n,s||=r,c||=i,(n!==y||a!==C)&&(e.blendEquationSeparate(ue[n],ue[a]),y=n,C=a),(r!==b||i!==S||s!==w||c!==T)&&(e.blendFuncSeparate(de[r],de[i],de[s],de[c]),b=r,S=i,w=s,T=c),(l.equals(E)===!1||u!==D)&&(e.blendColor(l.r,l.g,l.b,u),E.copy(l),D=u),v=t,O=!1}function pe(t,n){t.side===2?ce(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),H(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){k!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),k=t)}function he(t){t===0?ce(e.CULL_FACE):(z(e.CULL_FACE),t!==A&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),A=t}function ge(t){t!==j&&(ee&&e.lineWidth(t),j=t)}function H(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(M!==n||N!==r)&&(M=n,N=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function _e(t){t?z(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+P-1),re!==t&&(e.activeTexture(t),re=t)}function ye(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+P-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function be(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){o(`WebGLState:`,e)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(e){o(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){o(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){o(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){o(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){o(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){o(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){o(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){o(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){o(`WebGLState:`,e)}}function Ae(t){return f[t]===void 0?e.getParameter(t):f[t]}function je(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function W(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Me(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ne(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function G(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},re=null,ie={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,S=null,C=null,w=null,T=null,E=new x(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,N=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),c.reset()}return{buffers:{color:a,depth:s,stencil:c},enable:z,disable:ce,bindFramebuffer:B,drawBuffers:V,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:H,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:U,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:W,viewport:Me,reset:G}}function Qi(e,n,r,a,s,c,l){let u=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new i,p=new WeakMap,m=new Set,h,g=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):Qt(`canvas`)}function C(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=x(n,a));let o=t?x(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),wt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&wt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(t,r,i,a,o,s=!1){if(t!==null){if(e[t]!==void 0)return e[t];wt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let c;a&&(c=n.get(`EXT_texture_norm16`),c||wt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_:H.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&n.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,wt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);a.get(e).__ref=t,v.add(t),y.register(e,t,t)}function j(e){let t=a.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function M(e){P(e.target)}function N(e){ee(e.target)}function P(e){e.removeEventListener(`dispose`,M),j(e),te(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ee(e){e.removeEventListener(`dispose`,N),j(e),re(e)}function te(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=g.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&F(e),Object.keys(r).length===0&&g.delete(n)}a.remove(e)}function F(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=g.get(r);delete i[n.__cacheKey],l.memory.textures--}function re(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&P(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),a.remove(i[t])}a.remove(t)}let ie=0;function L(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,n){let i=a.get(t);if(t.isVideoTexture&&U(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)wt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)wt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(i,t,n);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let i=a.get(t);t.version>0&&i.__version!==t.version?pe(i,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+n)}let R={[t]:e.REPEAT,[ye]:e.CLAMP_TO_EDGE,[ke]:e.MIRRORED_REPEAT},se={[Ee]:e.NEAREST,[V]:e.NEAREST_MIPMAP_NEAREST,[W]:e.NEAREST_MIPMAP_LINEAR,[at]:e.LINEAR,[I]:e.LINEAR_MIPMAP_NEAREST,[ne]:e.LINEAR_MIPMAP_LINEAR},z={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function B(t,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,R[r.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,R[r.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,R[r.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,se[r.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,se[r.minFilter]),r.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,z[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=n.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,s.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),A(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=L(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=ue(r.start,n.width,4),c=ue(t.start,n.width,4);r.start<=i+1&&a===c&&ue(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,n,i){let o=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(o=e.TEXTURE_3D);let l=le(t,n),u=n.source;r.bindTexture(o,t.__webglTexture,e.TEXTURE0+i);let d=a.get(u);if(u.version!==d.__version||l===!0){if(r.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=H.getPrimaries(H.workingColorSpace),i=n.colorSpace===``?null:H.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=C(n.image,!1,s.maxTextureSize);t=Se(n,t);let a=c.convert(n.format,n.colorSpace),f=c.convert(n.type),p=D(n.internalFormat,a,f,n.normalized,n.colorSpace,n.isVideoTexture);B(o,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,b=k(n,t);if(n.isDepthTexture)p=O(n.format===ce,n.type),v&&(_?r.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,a,f,null));else if(n.isDataTexture){if(g.length>0){_&&v&&r.texStorage2D(e.TEXTURE_2D,b,p,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,f,h.data):r.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,a,f,h.data);n.generateMipmaps=!1}else _?(v&&r.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&de(n,t,a,f)):r.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,a,f,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&r.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,g[0].width,g[0].height,t.depth);for(let i=0,o=g.length;i<o;i++)if(h=g[i],n.format!==1023){if(a!==null){if(_){if(y){if(n.layerUpdates.size>0){let t=S(h.width,h.height,n.format,n.type);for(let o of n.layerUpdates){let n=h.data.subarray(o*t/h.data.BYTES_PER_ELEMENT,(o+1)*t/h.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,h.width,h.height,1,a,n)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,a,h.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,h.width,h.height,t.depth,0,h.data,0,0)}else wt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,a,f,h.data):r.texImage3D(e.TEXTURE_2D_ARRAY,i,p,h.width,h.height,t.depth,0,a,f,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&r.texStorage2D(e.TEXTURE_2D,b,p,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],n.format===1023?_?y&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,f,h.data):r.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,a,f,h.data):a===null?wt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,h.data):r.compressedTexImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&r.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(n.layerUpdates.size>0){let i=S(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,a,f,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,a,f,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,a,f,t.data)}else if(n.isData3DTexture)_?(v&&r.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,a,f,t.data)):r.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,a,f,t.data);else if(n.isFramebufferTexture){if(v){if(_)r.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let n=t.width,i=t.height;for(let t=0;t<b;t++)r.texImage2D(e.TEXTURE_2D,t,p,n,i,0,a,f,null),n>>=1,i>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),m.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ce(g[0]);r.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,a,f,h):r.texImage2D(e.TEXTURE_2D,t,p,a,f,h);n.generateMipmaps=!1}else if(_){if(v){let n=Ce(t);r.texStorage2D(e.TEXTURE_2D,b,p,n.width,n.height)}y&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,a,f,t)}else r.texImage2D(e.TEXTURE_2D,0,p,a,f,t);w(n)&&n.mipmapsAutoUpdate===!0&&T(o),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function pe(t,n,i){if(n.image.length!==6)return;let o=le(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let u=a.get(l);if(l.version!==u.__version||o===!0){r.activeTexture(e.TEXTURE0+i);let t=H.getPrimaries(H.workingColorSpace),a=n.colorSpace===``?null:H.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(n.image[e],!0,s.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=Se(n,m[e]);let h=m[0],g=c.convert(n.format,n.colorSpace),_=c.convert(n.type),v=D(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=u.__version===void 0||o===!0,x=l.dataReady,S=k(n,h);B(e.TEXTURE_CUBE_MAP,n);let E;if(n.isDepthTexture){if(v=O(n.format===ce,n.type),b){if(y)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&r.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let i=0;i<E.length;i++){let a=E[i];n.format===1023?y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?wt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(E=n.mipmaps,y&&b){E.length>0&&S++;let t=Ce(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<E.length;n++){let i=E[n].image[t].image;y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,g,_,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let n=0;n<E.length;n++){let i=E[n];y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,i.image[t])}}}w(n)&&n.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function me(t,n,i,o,s,l){let d=c.convert(i.format,i.colorSpace),f=c.convert(i.type),p=D(i.internalFormat,d,f,i.normalized,i.colorSpace),m=a.get(n),h=a.get(i);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),i=Math.max(1,n.height>>l);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?r.texImage3D(s,l,p,t,i,n.depth,0,d,f,null):r.texImage2D(s,l,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),xe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(n)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,l),r.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=c.convert(a.format,a.colorSpace),s=c.convert(a.type),l=D(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,n,i){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?oe(n.depthTexture,0):ae(n.depthTexture,0);let l=s.__webglTexture,d=be(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)xe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)xe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let n=a.get(t),i=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)ge(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(n.__webglFramebuffer[0],t,0):ge(n.__webglFramebuffer,t,0)}else if(i){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),he(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),he(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function be(e){return Math.min(s.maxSamples,e.samples)}function xe(e){let t=a.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function U(e){let t=l.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(H.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&wt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):o(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=ie;return e>=s.maxTextures&&wt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+s.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?fe(i,t,n):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?fe(i,t,n):r.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=oe,this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&me(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&_e(t)},this.setupRenderTarget=function(t){let n=t.texture,i=a.get(t),o=a.get(n);t.addEventListener(`dispose`,N),A(t);let s=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=s.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,l.memory.textures++),u){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)i.__webglFramebuffer[t][r]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=s.length;t<n;t++){let n=a.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&xe(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=c.convert(r.format,r.colorSpace),o=c.convert(r.type),l=D(r.internalFormat,a,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),he(i.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),B(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)me(i.__webglFramebuffer[r][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,a);else me(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);w(n)?T(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=s.length;n<o;n++){let o=s[n],c=a.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(l,c.__webglTexture),B(l,o),me(i.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,l,0),w(o)&&T(l)}r.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(a,o.__webglTexture),B(a,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)me(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,a,r);else me(i.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);w(n)?T(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,i=t.length;n<i;n++){let i=t[n];if(w(i)&&i.mipmapsAutoUpdate===!0){let t=E(e),n=a.get(i).__webglTexture;r.bindTexture(t,n),T(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let n=t.textures,i=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let t=a.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,o,0,0,i,o,s,e.NEAREST),d===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let i=a.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):P(t))}v.clear(),m.clear()}}function $i(e,t){function n(n,r=``){let i,a=H.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ea=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ta=`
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

}`,na=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rt(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:ea,fragmentShader:ta,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C(new K(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ra=class extends Ot{constructor(t,n){super();let r=this,a=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,m=null,h=null,_=null,v=typeof XRWebGLBinding<`u`,y=new na,b={},x=n.getContextAttributes(),S=null,C=null,w=[],E=[],D=new i,O=null,k=null,A=new Dt;A.viewport=new F;let j=new Dt;j.viewport=new F;let M=[A,j],N=new it,P=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new T,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new T,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new T,w[e]=t),t.getHandSpace()};function te(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){a.removeEventListener(`select`,te),a.removeEventListener(`selectstart`,te),a.removeEventListener(`selectend`,te),a.removeEventListener(`squeeze`,te),a.removeEventListener(`squeezestart`,te),a.removeEventListener(`squeezeend`,te),a.removeEventListener(`end`,ne),a.removeEventListener(`inputsourceschange`,re);for(let e=0;e<w.length;e++){let t=E[e];t!==null&&(E[e]=null,w[e].disconnect(t))}P=null,ee=null,y.reset();for(let e in b)delete b[e];if(t.setRenderTarget(S),h=null,m=null,f=null,a=null,C=null,oe.stop(),r.isPresenting=!1,t.setPixelRatio(O),t.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,r.isPresenting===!0&&wt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,r.isPresenting===!0&&wt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(a,n)),f},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(i){if(a=i,a!==null){if(S=t.getRenderTarget(),a.addEventListener(`select`,te),a.addEventListener(`selectstart`,te),a.addEventListener(`selectend`,te),a.addEventListener(`squeeze`,te),a.addEventListener(`squeezestart`,te),a.addEventListener(`squeezeend`,te),a.addEventListener(`end`,ne),a.addEventListener(`inputsourceschange`,re),x.xrCompatible!==!0&&await n.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(D),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,i=null,s=null;x.depth&&(s=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,r=x.stencil?ce:Ae,i=x.stencil?Wt:p);let c={colorFormat:n.RGBA8,depthFormat:s,scaleFactor:o};f=this.getBinding(),m=f.createProjectionLayer(c),a.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new g(m.textureWidth,m.textureHeight,{format:Ne,type:pe,depthTexture:new e(m.textureWidth,m.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let e={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(a,n,e),a.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new g(h.framebufferWidth,h.framebufferHeight,{format:Ne,type:pe,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await a.requestReferenceSpace(c),oe.setContext(a),oe.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(P!==N.near||ee!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,ee=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let r=e.parent,i=N.cameras;ie(N,r);for(let e=0;e<i.length;e++)ie(i[e],r);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),I(e,N,r)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=bt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(m!==null||h!==null)return l},this.setFoveation=function(e){l=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(N)},this.getCameraTexture=function(e){return b[e]};let L=null;function ae(e,n){if(d=n.getViewerPose(u||s),_=n,d!==null){let e=d.views;h!==null&&(t.setRenderTargetFramebuffer(C,h.framebuffer),t.setRenderTarget(C));let n=!1;e.length!==N.cameras.length&&(N.cameras.length=0,n=!0);for(let r=0;r<e.length;r++){let i=e[r],a=null;if(h!==null)a=h.getViewport(i);else{let e=f.getViewSubImage(m,i);a=e.viewport,r===0&&(t.setRenderTargetTextures(C,e.colorTexture,e.depthStencilTexture),t.setRenderTarget(C))}let o=M[r];o===void 0&&(o=new Dt,o.layers.enable(r),o.viewport=new F,M[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),n===!0&&N.cameras.push(o)}let i=a.enabledFeatures;if(i&&i.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&v){f=r.getBinding();let t=f.getDepthInformation(e[0]);t&&t.isValid&&t.texture&&y.init(t,a.renderState)}if(i&&i.includes(`camera-access`)&&v){t.state.unbindTexture(),f=r.getBinding();for(let t=0;t<e.length;t++){let n=e[t].camera;if(n){let e=b[n];e||(e=new rt,b[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=E[e],r=w[e];t!==null&&r!==void 0&&r.update(t,n,u||s)}L&&L(e,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),_=null}let oe=new tn;oe.setAnimationLoop(ae),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},ia=new xe,aa=new s;aa.set(-1,0,0,0,1,0,0,0,1);function oa(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_e(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ia.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(aa),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function sa(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?wt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):wt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ca=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),la=null;function ua(){return la===null&&(la=new we(ca,16,16,O,St),la.name=`DFG_LUT`,la.minFilter=at,la.magFilter=at,la.wrapS=ye,la.wrapT=ye,la.generateMipmaps=!1,la.needsUpdate=!0),la}var da=class{constructor(e={}){let{canvas:t=ue(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:h=pe}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let v=h,y=new Set([Bt,Oe,B]),b=new Set([pe,p,ot,Wt,d,ae]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,E=null,D=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,N=null,P=null,ee=null,te=null;this._outputColorSpace=vt;let re=0,ie=0,I=null,L=-1,oe=null,R=new F,z=new F,ce=null,V=new x(0),le=0,de=t.width,fe=t.height,me=1,he=null,ge=null,_e=new F(0,0,de,fe),ve=new F(0,0,de,fe),ye=!1,be=new dt,U=new Rt,Ce=!1,we=!1,Te=new xe,Ee=new J,De=new F,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return I===null?me:1}let W=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,G,Fe,K,q,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),W===null){let t=`webgl2`;if(W=Me(t,e),W===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),o(`WebGLRenderer: `+e.message),e}function $e(){Ne=new jn(W),Ne.init(),Xe=new $i(W,Ne),Pe=new fn(W,Ne,e,Xe),G=new Zi(W,Ne),Pe.reversedDepthBuffer&&m&&G.buffers.depth.setReversed(!0),P=W.createFramebuffer(),ee=W.createFramebuffer(),te=W.createFramebuffer(),Fe=new Pn(W),K=new ji,q=new Qi(W,Ne,G,K,Pe,Xe,Fe),Ie=new An(A),Le=new nn(W),Ze=new un(W,Le),Re=new Mn(W,Le,Fe,Ze),ze=new In(W,Re,Le,Ze,Fe),qe=new Fn(W,Pe,q),We=new pn(K),Be=new Ai(A,Ie,Ne,Pe,Ze,We),Ve=new oa(A,K),He=new Fi,Ue=new Hi(Ne),Ke=new ln(A,Ie,G,ze,_,c),Ge=new Xi(A,ze,Pe),Qe=new sa(W,Fe,Pe,G),Je=new dn(W,Ne,Fe),Ye=new Nn(W,Ne,Fe),Fe.programs=Be.programs,A.capabilities=Pe,A.extensions=Ne,A.properties=K,A.renderLists=He,A.shadowMap=Ge,A.state=G,A.info=Fe}v!==1009&&(k=new Rn(v,t.width,t.height,s,r,i));let et=new ra(A,W);this.xr=et,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){et.isPresenting?wt(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*me,fe*me).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)o(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){wt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),G.viewport(R.copy(_e).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),G.scissor(z.copy(ve).multiplyScalar(je()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){G.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=y.has(t)}if(e){let e=I.texture.type,t=b.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,W.clearBufferuiv(W.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,W.clearBufferiv(W.COLOR,0,C))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ke.dispose(),He.dispose(),Ue.dispose(),q.dispose(),K.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),Ze.dispose(),Qe.dispose(),Be.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,ft),et.removeEventListener(`sessionend`,Y),pt.stop()};function tt(e){e.preventDefault(),Se(`WebGLRenderer: Context Lost.`),j=!0}function nt(){Se(`WebGLRenderer: Context Restored.`),j=!1;let e=Fe.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;$e(),Fe.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function rt(e){o(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),at(t)}function at(e){st(e),K.remove(e)}function st(e){let t=K.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Je;if(c!==null&&(h=Le.get(c),g=Ye,g.setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*je()),g.setMode(W.LINES)):g.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*je()),i.isLineSegments?g.setMode(W.LINES):i.isLineLoop?g.setMode(W.LINE_LOOP):g.setMode(W.LINE_STRIP)}else i.isPoints?g.setMode(W.POINTS):i.isSprite&&g.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=K.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ct(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ce===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),E=Ue.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),we=this.localClippingEnabled,Ce=We.init(this.clippingPlanes,we),Ce===!0&&We.setGlobalState(this.clippingPlanes,t),N!==null&&Ge.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ct(o,n,t,e),r.add(o)}else ct(i,n,t,e),r.add(i)}}),E=O.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=K.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lt=null;function ut(e){lt&&lt(e)}function ft(){pt.stop()}function Y(){pt.start()}let pt=new tn;pt.setAnimationLoop(ut),typeof self<`u`&&pt.setContext(self),this.setAnimationLoop=function(e){lt=e,et.setAnimationLoop(e),e===null?pt.stop():pt.start()},et.addEventListener(`sessionstart`,ft),et.addEventListener(`sessionend`,Y),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){o(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;N!==null&&N.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=k!==null&&(I===null||n)&&k.begin(A,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,I),E=Ue.get(e,O.length),E.init(t),E.state.textureUnits=q.getTextureUnits(),O.push(E),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?U.setFromArrayCamera(t):be.setFromProjectionMatrix(Te,se,t.reversedDepth),we=this.localClippingEnabled,Ce=We.init(this.clippingPlanes,we),T=He.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,A.sortObjects)}mt(e,t,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(he,ge),Ae=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ae&&Ke.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&We.beginShadows();let i=E.state.shadowsArray;if(Ge.render(i,e,t),Ce===!0&&We.endShadows(),(r&&k.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gt(n,r,e,i[t]);Ae&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(T,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),Ae&&Ke.render(e),ht(T,e,t)}I!==null&&ie===0&&(q.updateMultisampleRenderTarget(I),q.updateRenderTargetMipmap(I)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),Ze.resetDefaultState(),L=-1,oe=null,O.pop(),O.length>0?(E=O[O.length-1],q.setTextureUnits(E.state.textureUnits),Ce===!0&&We.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,N!==null&&N.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?U:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=ze.update(e),a=e.material;a.visible&&T.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?U:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,De.z,s,t)}}else a.visible&&T.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),Ce===!0&&We.setGlobalState(A.clippingPlanes,n),r&&G.viewport(R.copy(r)),i.length>0&&_t(i,t,n),a.length>0&&_t(a,t,n),o.length>0&&_t(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new g(1,1,{generateMipmaps:!0,type:e?St:pe,minFilter:ne,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:H.workingColorSpace})}let a=E.state.transmissionRenderTarget[r.id],o=r.viewport||R;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(V),le=A.getClearAlpha(),le<1&&A.setClearColor(0xffffff,.5),A.clear(),Ae&&Ke.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),Ce===!0&&We.setGlobalState(A.clippingPlanes,r),_t(e,n,r),q.updateMultisampleRenderTarget(a),q.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(q.updateMultisampleRenderTarget(a),q.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(V,le),d!==void 0&&(r.viewport=d),A.toneMapping=u}function _t(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=ke);let r=K.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Be.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,A),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Et(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=K.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=qr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=K.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ke),q.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?A.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:H.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=K.get(r),y=E.state.lights;if(Ce===!0&&(we===!0||e!==oe)){let t=e===oe&&r.id===L;We.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ct(r,t,i,s,h):xt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(G.useProgram(S.program)&&(C=!0,T=!0,D=!0),r.id!==L&&(L=r.id,T=!0),C||oe!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(W,`projectionMatrix`,e.projectionMatrix),O.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(W,Ee.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&O.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,T=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(W,`sunShadowMap`,y.state.sunShadowMap,q),y.state.directionalShadowMap.length>0&&O.setValue(W,`directionalShadowMap`,y.state.directionalShadowMap,q),y.state.spotShadowMap.length>0&&O.setValue(W,`spotShadowMap`,y.state.spotShadowMap,q),y.state.pointShadowMap.length>0&&O.setValue(W,`pointShadowMap`,y.state.pointShadowMap,q)),i.isSkinnedMesh){O.setOptional(W,i,`bindMatrix`),O.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(W,`boneTexture`,e.boneTexture,q))}i.isBatchedMesh&&(O.setOptional(W,i,`batchingTexture`),O.setValue(W,`batchingTexture`,i._matricesTexture,q),O.setOptional(W,i,`batchingIdTexture`),O.setValue(W,`batchingIdTexture`,i._indirectTexture,q),O.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(W,`batchingColorTexture`,i._colorsTexture,q));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&qe.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=ua()),T){if(O.setValue(W,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Ot(k,D),a&&r.fog===!0&&Ve.refreshFogUniforms(k,a),Ve.refreshMaterialUniforms(k,r,me,fe,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}qr.upload(W,Tt(v),k,q)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(qr.upload(W,Tt(v),k,q),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(W,`center`,i.center),O.setValue(W,`modelViewMatrix`,i.modelViewMatrix),O.setValue(W,`normalMatrix`,i.normalMatrix),O.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Qe.update(n,S),Qe.bind(n,S)}}return S}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=K.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),K.get(e.texture).__webglTexture=t,K.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=K.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=K.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),z.copy(e.scissor),ce=e.scissorTest,G.viewport(R),G.scissor(z),G.setScissorTest(ce),L=-1;return}if(o.__webglFramebuffer===void 0)q.setupRenderTarget(e);else if(o.__hasExternalTextures)q.rebindTextures(e,K.get(e.texture).__webglTexture,K.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&K.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);q.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=K.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&q.useMultisampledRTT(e)===!1?K.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),z.copy(e.scissor),ce=e.scissorTest}else R.copy(_e).multiplyScalar(me).floor(),z.copy(ve).multiplyScalar(me).floor(),ce=ye;if(n!==0&&(r=P),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(R),G.scissor(z),G.setScissorTest(ce),i){let r=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=K.get(e.textures[t]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}L=-1};function At(e){let t=K.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,s,c=0){if(!(e&&e.isWebGLRenderTarget)){o(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let l=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s],Array.isArray(l)&&(l=l[0])),l){G.bindFramebuffer(W.FRAMEBUFFER,l);try{let s=e.textures[c],l=s.format,u=s.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+c);let d=At(s);if(d.__formatReadable===!1){o(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){o(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),a)}finally{let e=I===null?null:K.get(I).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(W.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let p=I===null?null:K.get(I).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,p);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await M(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(f),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;q.setTexture2D(e,0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(q.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(q.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(q.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=K.get(e),r=K.get(t),h=K.get(n.__renderTarget),g=K.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||K.has(e)){let n=K.get(e),r=K.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,ee),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){K.get(e).__webglFramebuffer===void 0&&q.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?q.setTextureCube(e,0):e.isData3DTexture?q.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?q.setTexture2DArray(e,0):q.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){re=0,ie=0,I=null,G.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return se}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=H._getDrawingBufferColorSpace(e),t.unpackColorSpace=H._getUnpackColorSpace()}},fa=new URL(`bark-n-n9Ge0UFl.webp`,import.meta.url).href,pa=new URL(`bark-eYZfKNOh.webp`,import.meta.url).href,ma=new URL(`cumulus-MIZ9-lTE.webp`,import.meta.url).href,ha=new URL(`detail-DdmRSdVz.webp`,import.meta.url).href,ga=new URL(`env-CwgK2B60.webp`,import.meta.url).href,_a=new URL(`facade-m-DL5udF8y.webp`,import.meta.url).href,va=new URL(`facade-n-QIzLe2I7.webp`,import.meta.url).href,ya=new URL(`facade-Dj5FoTZL.webp`,import.meta.url).href,ba=new URL(`sand-DmWvCWXB.webp`,import.meta.url).href,xa=new URL(`sky-DT482un8.webp`,import.meta.url).href,Sa=new URL(`veg-BirXQI7I.webp`,import.meta.url).href,Ca=new URL(`water-BthntCWC.webp`,import.meta.url).href;function wa(e){let t=new Map,n=new Map,r=e.clone();return Ta(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Ta(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Ta(e.children[r],t.children[r],n)}var Ea=class extends E{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Na(e)}),this.register(function(e){return new Pa(e)}),this.register(function(e){return new Fa(e)}),this.register(function(e){return new Wa(e)}),this.register(function(e){return new Ga(e)}),this.register(function(e){return new Ka(e)}),this.register(function(e){return new La(e)}),this.register(function(e){return new Ra(e)}),this.register(function(e){return new za(e)}),this.register(function(e){return new Ba(e)}),this.register(function(e){return new Ma(e)}),this.register(function(e){return new Va(e)}),this.register(function(e){return new Ia(e)}),this.register(function(e){return new Ua(e)}),this.register(function(e){return new Ha(e)}),this.register(function(e){return new Aa(e)}),this.register(function(e){return new qa(e,ka.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new qa(e,ka.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ja(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ee.extractUrlBase(e);a=ee.resolveURL(t,this.path)}else a=ee.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new q(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ya){try{a[ka.KHR_BINARY_GLTF]=new Qa(e)}catch(e){r&&r(e);return}i=JSON.parse(a[ka.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new To(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case ka.KHR_MATERIALS_UNLIT:a[t]=new ja;break;case ka.KHR_DRACO_MESH_COMPRESSION:a[t]=new $a(i,this.dracoLoader);break;case ka.KHR_TEXTURE_TRANSFORM:a[t]=new eo;break;case ka.KHR_MESH_QUANTIZATION:a[t]=new to;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Da(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Oa(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var ka={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Aa=class{constructor(e){this.parser=e,this.name=ka.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new x(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],z);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Ke(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new _t(s),o.distance=c;break;case`spot`:o=new Ze(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),_o(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ja=class{constructor(){this.name=ka.KHR_MATERIALS_UNLIT}getMaterialType(){return ve}extendParams(e,t,n){let r=[];e.color=new x(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],z),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,vt))}return Promise.all(r)}},Ma=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Na=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new i(e,e)}return Promise.all(r)}},Pa=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Fa=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Ia=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},La=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_SHEEN}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new x(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],z)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,vt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Ra=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},za=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_VOLUME}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new x().setRGB(i[0],i[1],i[2],z),Promise.all(r)}},Ba=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_IOR}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Va=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new x().setRGB(i[0],i[1],i[2],z),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,vt)),Promise.all(r)}},Ha=class{constructor(e){this.parser=e,this.name=ka.EXT_MATERIALS_BUMP}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Ua=class{constructor(e){this.parser=e,this.name=ka.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Oa(this.parser,e,this.name)===null?null:Tt}extendMaterialParams(e,t){let n=Oa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Wa=class{constructor(e){this.parser=e,this.name=ka.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Ga=class{constructor(e){this.parser=e,this.name=ka.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ka=class{constructor(e){this.parser=e,this.name=ka.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},qa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ja=class{constructor(e){this.name=ka.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==ao.TRIANGLES&&e.mode!==ao.TRIANGLE_STRIP&&e.mode!==ao.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new xe,n=new J,a=new It,s=new J(1,1,1),c=new Xt(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new G(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new w,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new G(t.array,t.itemSize,t.normalized))}We.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ya=`glTF`,Xa=12,Za={JSON:0x4e4f534a,BIN:5130562},Qa=class{constructor(e){this.name=ka.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ya)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Xa,i=new DataView(e,Xa),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Za.JSON){let r=new Uint8Array(e,Xa+a,t);this.content=n.decode(r)}else if(r===Za.BIN){let n=Xa+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},$a=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=ka.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=uo[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=uo[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=oo[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,z,n)})})}},eo=class{constructor(){this.name=ka.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},to=class{constructor(){this.name=ka.KHR_MESH_QUANTIZATION}},no=class extends l{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},ro=new It,io=class extends no{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return ro.fromArray(i).normalize().toArray(i),i}},ao={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},so={9728:Ee,9729:at,9984:V,9985:I,9986:W,9987:ne},co={33071:ye,33648:ke,10497:t},lo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uo={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},fo={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},po={CUBICSPLINE:void 0,LINEAR:ge,STEP:Gt},mo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ho(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new A({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function go(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function _o(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function vo(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function yo(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function bo(e){let t,n=e.extensions&&e.extensions[ka.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+xo(n.attributes):e.indices+`:`+xo(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+xo(e.targets[n]);return t}function xo(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function So(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Co(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var wo=new xe,To=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Da,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Vt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new et(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new q(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return go(i,a,r),_o(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ka.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ee.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=lo[r.type],t=oo[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new h(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=lo[r.type],o=oo[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Jt(f,u/s),t.cache.add(n,c)),p=new me(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new h(f,a,d);if(r.sparse!==void 0){let t=lo.SCALAR,n=oo[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new h(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=so[n.magFilter]||1006,t.minFilter=so[n.minFilter]||1008,t.wrapS=co[n.wrapS]||1e3,t.wrapT=co[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Pe(e);t.needsUpdate=!0,n(t)}),t.load(ee.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),_o(e,a),e.userData.mimeType=a.mimeType||Co(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[ka.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[ka.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[ka.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ze,de.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new oe,de.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return A}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],o,s={},c=a.extensions||{},l=[];if(c[ka.KHR_MATERIALS_UNLIT]){let e=r[ka.KHR_MATERIALS_UNLIT];o=e.getMaterialType(),l.push(e.extendParams(s,a,t))}else{let n=a.pbrMetallicRoughness||{};if(s.color=new x(1,1,1),s.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;s.color.setRGB(e[0],e[1],e[2],z),s.opacity=e[3]}n.baseColorTexture!==void 0&&l.push(t.assignTexture(s,`map`,n.baseColorTexture,vt)),s.metalness=n.metallicFactor===void 0?1:n.metallicFactor,s.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,`metalnessMap`,n.metallicRoughnessTexture)),l.push(t.assignTexture(s,`roughnessMap`,n.metallicRoughnessTexture))),o=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,s)})))}a.doubleSided===!0&&(s.side=2);let u=a.alphaMode||mo.OPAQUE;if(u===mo.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===mo.MASK&&(s.alphaTest=a.alphaCutoff===void 0?.5:a.alphaCutoff)),a.normalTexture!==void 0&&o!==ve&&(l.push(t.assignTexture(s,`normalMap`,a.normalTexture)),s.normalScale=new i(1,1),a.normalTexture.scale!==void 0)){let e=a.normalTexture.scale;s.normalScale.set(e,e)}if(a.occlusionTexture!==void 0&&o!==ve&&(l.push(t.assignTexture(s,`aoMap`,a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==ve){let e=a.emissiveFactor;s.emissive=new x().setRGB(e[0],e[1],e[2],z)}return a.emissiveTexture!==void 0&&o!==ve&&l.push(t.assignTexture(s,`emissiveMap`,a.emissiveTexture,vt)),Promise.all(l).then(function(){let n=new o(s);return a.name&&(n.name=a.name),_o(n,a),t.associations.set(n,{materials:e}),a.extensions&&go(r,n,a),n})}createUniqueName(e){let t=lt.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[ka.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Do(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=bo(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[ka.KHR_DRACO_MESH_COMPRESSION]?i(o):Do(new w,o,t),o.mode===ao.TRIANGLE_STRIP?e=e.then(e=>L(e,1)):o.mode===ao.TRIANGLE_FAN&&(e=e.then(e=>L(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],o=i.primitives,s=[];for(let e=0,t=o.length;e<t;e++){let t=o[e].material===void 0?ho(this.cache):this.getDependency(`material`,o[e].material);s.push(t)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(n){let s=n.slice(0,n.length-1),c=n[n.length-1],l=[];for(let n=0,u=c.length;n<u;n++){let u=c[n],d=o[n],p,m=s[n];if(d.mode===ao.TRIANGLES||d.mode===ao.TRIANGLE_STRIP||d.mode===ao.TRIANGLE_FAN||d.mode===void 0){let e=i.isSkinnedMesh===!0,t=u.hasAttribute(`skinIndex`)&&u.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),p=e&&t?new xt(u,m):new C(u,m),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(d.mode===ao.LINES)p=new a(u,m);else if(d.mode===ao.LINE_STRIP)p=new f(u,m);else if(d.mode===ao.LINE_LOOP)p=new st(u,m);else if(d.mode===ao.POINTS)p=new At(u,m);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(p.geometry.morphAttributes).length>0&&yo(p,i),p.name=t.createUniqueName(i.name||`mesh_`+e),_o(p,i),d.extensions&&go(r,p,d),t.assignFinalMaterial(p),l.push(p)}for(let n=0,r=l.length;n<r;n++)t.associations.set(l[n],{meshes:e,primitives:n});if(l.length===1)return i.extensions&&go(r,l[0],i),l[0];let u=new Ye;i.extensions&&go(r,u,i),t.associations.set(u,{meshes:e});for(let e=0,t=l.length;e<t;e++)u.add(l[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Dt($t.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ht(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_o(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new xe;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Je(i,a)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],a=i.name?i.name:`animation_`+e,o=[],s=[],c=[],l=[],u=[];for(let e=0,t=i.channels.length;e<t;e++){let t=i.channels[e],n=i.samplers[t.sampler],r=t.target,a=r.node,d=i.parameters===void 0?n.input:i.parameters[n.input],f=i.parameters===void 0?n.output:i.parameters[n.output];r.node!==void 0&&(o.push(this.getDependency(`node`,a)),s.push(this.getDependency(`accessor`,d)),c.push(this.getDependency(`accessor`,f)),l.push(n),u.push(r))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(e){let t=e[0],o=e[1],s=e[2],c=e[3],l=e[4],u=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=o[e],a=s[e],d=c[e],f=l[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,a,d,f);if(p)for(let e=0;e<p.length;e++)u.push(p[e])}let d=new r(a,void 0,u);return _o(d,i),d})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,wo)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new J().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new te:t.length>1?new Ye:t.length===1?t[0]:new We,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),_o(o,i),i.extensions&&go(n,o,i),i.matrix!==void 0){let e=new xe;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Ye;n.name&&(i.name=r.createUniqueName(n.name)),_o(i,n),n.extensions&&go(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(wa(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof de||e instanceof Pe)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,r,i,a){let o=[],s=e.name?e.name:e.uuid,c=[];function l(e){e.morphTargetInfluences&&c.push(e.name?e.name:e.uuid)}fo[a.path]===fo.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(s);let u;switch(fo[a.path]){case fo.weights:u=n;break;case fo.rotation:u=Ue;break;case fo.translation:case fo.scale:u=ie;break;default:u=r.itemSize===1?n:ie}let d=i.interpolation===void 0?ge:po[i.interpolation],f=this._getArrayFromAccessor(r);for(let e=0,n=c.length;e<n;e++){let n=new u(c[e]+`.`+fo[a.path],t.array,f,d);i.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),o.push(n)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=So(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ue?io:no)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Eo(e,t,n){let r=t.attributes,i=new re;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new J(t[0],t[1],t[2]),new J(a[0],a[1],a[2])),e.normalized){let t=So(oo[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new J,t=new J;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=So(oo[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Y;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Do(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=uo[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return H.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${H.workingColorSpace}" not supported.`),_o(e,t),Eo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:vo(e,t.targets,n)})}function Oo(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function ko(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var Ao={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},jo={duration:.5,overwrite:!1,delay:0},Mo,No,Po,Fo=1e8,Io=1/Fo,Lo=Math.PI*2,Ro=Lo/4,zo=0,Bo=Math.sqrt,Vo=Math.cos,Ho=Math.sin,Uo=function(e){return typeof e==`string`},Wo=function(e){return typeof e==`function`},Go=function(e){return typeof e==`number`},Ko=function(e){return e===void 0},qo=function(e){return typeof e==`object`},Jo=function(e){return e!==!1},Yo=function(){return typeof window<`u`},Xo=function(e){return Wo(e)||Uo(e)},Zo=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Qo=Array.isArray,$o=/random\([^)]+\)/g,es=/,\s*/g,ts=/(?:-?\.?\d|\.)+/gi,ns=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,rs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,is=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,as=/[+-]=-?[.\d]+/,os=/[^,'"\[\]\s]+/gi,ss=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,cs,ls,us,ds,fs={},ps={},ms,hs=function(e){return(ps=qs(e,fs))&&fu},gs=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},_s=function(e,t){return!t&&console.warn(e)},vs=function(e,t){return e&&(fs[e]=t)&&ps&&(ps[e]=t)||fs},ys=function(){return 0},bs={suppressEvents:!0,isStart:!0,kill:!1},xs={suppressEvents:!0,kill:!1},Ss={suppressEvents:!0},Cs={},ws=[],Ts={},Es,Ds={},Os={},ks=30,As=[],js=``,Ms=function(e){var t=e[0],n,r;if(qo(t)||Wo(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=As.length;r--&&!As[r].targetTest(t););n=As[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Sl(e[r],n)))||e.splice(r,1);return e},Ns=function(e){return e._gsap||Ms(Ac(e))[0]._gsap},Ps=function(e,t,n){return(n=e[t])&&Wo(n)?e[t]():Ko(n)&&e.getAttribute&&e.getAttribute(t)||n},Fs=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Is=function(e){return Math.round(e*1e5)/1e5||0},Ls=function(e){return Math.round(e*1e7)/1e7||0},Rs=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},zs=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Bs=function(){var e=ws.length,t=ws.slice(0),n,r;for(Ts={},ws.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Vs=function(e){return!!(e._initted||e._startAt||e.add)},Hs=function(e,t,n,r){ws.length&&!No&&Bs(),e.render(t,n,r||!!(No&&t<0&&Vs(e))),ws.length&&!No&&Bs()},Us=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(os).length<2?t:Uo(e)?e.trim():e},Ws=function(e){return e},Gs=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Ks=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},qs=function(e,t){for(var n in t)e[n]=t[n];return e},Js=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=qo(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Ys=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Xs=function(e){var t=e.parent||cs,n=e.keyframes?Ks(Qo(e.keyframes)):Gs;if(Jo(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Zs=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Qs=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},$s=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},ec=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},tc=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},nc=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},rc=function(e,t,n,r){return e._startAt&&(No?e._startAt.revert(xs):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},ic=function e(t){return!t||t._ts&&e(t.parent)},ac=function(e){return e._repeat?oc(e._tTime,e=e.duration()+e._rDelay)*e:0},oc=function(e,t){var n=Math.floor(e=Ls(e/t));return e&&n===e?n-1:n},sc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},cc=function(e){return e._end=Ls(e._start+(e._tDur/Math.abs(e._ts||e._rts||Io)||0))},lc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ls(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),cc(e),n._dirty||tc(n,e)),e},uc=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=sc(e.rawTime(),t),(!t._dur||wc(0,t.totalDuration(),n)-t._tTime>Io)&&t.render(n,!0)),tc(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Io}},dc=function(e,t,n,r){return t.parent&&ec(t),t._start=Ls((Go(n)?n:!n&&hc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==cs?xc(e,n,t):e._time)+t._delay),t._end=Ls(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Qs(e,t,`_first`,`_last`,e._sort?`_start`:0),hc(t)||(e._recent=t),r||uc(e,t),e._ts<0&&lc(e,e._tTime),e},fc=function(e,t){return(fs.ScrollTrigger||gs(`scrollTrigger`,t))&&fs.ScrollTrigger.create(t,e)},pc=function(e,t,n,r,i){if(jl(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!No&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Es!==cl.frame)return ws.push(e),e._lazy=[i,r],1},mc=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},hc=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},gc=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&mc(e)&&(e._initted||!hc(e))||(e._ts<0||e._dp._ts<0)&&!hc(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=wc(0,e._tDur,t),l=oc(s,o),e._yoyo&&l&1&&(a=1-a),l!==oc(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||No||r||e._zTime===Io||!t&&e._zTime){if(!e._initted&&pc(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?Io:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&rc(e,t,n,!0),e._onUpdate&&!n&&qc(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&qc(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&ec(e,1),!n&&!No&&(qc(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},_c=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},vc=function(e,t,n,r){var i=e._repeat,a=Ls(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Ls(a*(i+1)+e._rDelay*i):a,o>0&&!r&&lc(e,e._tTime=e._tDur*o),e.parent&&cc(e),n||tc(e.parent,e),e},yc=function(e){return e instanceof wl?tc(e):vc(e,e._dur)},bc={_start:0,endTime:ys,totalDuration:ys},xc=function e(t,n,r){var i=t.labels,a=t._recent||bc,o=t.duration()>=Fo?a.endTime(!1):t._dur,s,c,l;return Uo(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Qo(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Sc=function(e,t,n){var r=Go(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Jo(s.vars.inherit)&&s.parent;a.immediateRender=Jo(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Rl(t[0],a,t[i+1])},Cc=function(e,t){return e||e===0?t(e):t},wc=function(e,t,n){return n<e?e:n>t?t:n},Tc=function(e,t){return!Uo(e)||!(t=ss.exec(e))?``:t[1]},Ec=function(e,t,n){return Cc(n,function(n){return wc(e,t,n)})},Dc=[].slice,Oc=function(e,t){return e&&qo(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&qo(e[0]))&&!e.nodeType&&e!==ls},kc=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Uo(e)&&!t||Oc(e,1)?(r=n).push.apply(r,Ac(e)):n.push(e)})||n},Ac=function(e,t,n){return Po&&!t&&Po.selector?Po.selector(e):Uo(e)&&!n&&(us||!ll())?Dc.call((t||ds).querySelectorAll(e),0):Qo(e)?kc(e,n):Oc(e)?Dc.call(e,0):e?[e]:[]},jc=function(e){return e=Ac(e)[0]||_s(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Ac(t,n.querySelectorAll?n:n===e?_s(`Invalid scope`)||ds.createElement(`div`):e)}},Mc=function(e){return e.sort(function(){return .5-Math.random()})},Nc=function(e){if(Wo(e))return e;var t=qo(e)?e:{each:e},n=_l(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Uo(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,Fo])[1],!S){for(b=-Fo;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===Fo?0:s?f*u/S-.5:r/S|0,b=0,x=Fo,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):Bo(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&Mc(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=Tc(t.amount||t.each)||0,n=n&&f<0?gl(n):n}return f=(p[e]-p.min)/p.max||0,Ls(p.b+(n?n(f):f)*p.v)+p.u}},Pc=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Ls(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Go(n)?0:Tc(n))}},Fc=function(e,t){var n=Qo(e),r,i;return!n&&qo(e)&&(r=n=e.radius||Fo,e.values?(e=Ac(e.values),(i=!Go(e[0]))&&(r*=r)):e=Pc(e.increment)),Cc(t,n?Wo(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=Fo,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Go(t)?s:s+Tc(t)}:Pc(e))},Ic=function(e,t,n,r){return Cc(Qo(e)?!t:n===!0?!!(n=0):!r,function(){return Qo(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Lc=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Rc=function(e,t){return function(n){return e(parseFloat(n))+(t||Tc(n))}},zc=function(e,t,n){return Wc(e,t,0,1,n)},Bc=function(e,t,n){return Cc(n,function(n){return e[~~t(n)]})},Vc=function e(t,n,r){var i=n-t;return Qo(t)?Bc(t,e(0,t.length),n):Cc(r,function(e){return(i+(e-t)%i)%i+t})},Hc=function e(t,n,r){var i=n-t,a=i*2;return Qo(t)?Bc(t,e(0,t.length-1),n):Cc(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Uc=function(e){return e.replace($o,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(es);return Ic(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Wc=function(e,t,n,r,i){var a=t-e,o=r-n;return Cc(i,function(t){return n+((t-e)/a*o||0)})},Gc=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Uo(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Qo(t)&&!Qo(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=qs(Qo(t)?[]:{},t));if(!u){for(c in n)El.call(s,t,c,`get`,n[c]);a=function(e){return ql(e,s)||(o?t.p:t)}}}return Cc(r,a)},Kc=function(e,t,n){var r=e.labels,i=Fo,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},qc=function(e,t,n){var r=e.vars,i=r[t],a=Po,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&ws.length&&Bs(),o&&(Po=o),l=s?i.apply(c,s):i.call(c),Po=a,l},Jc=function(e){return ec(e),e.scrollTrigger&&e.scrollTrigger.kill(!!No),e.progress()<1&&qc(e,`onInterrupt`),e},Yc,Xc=[],Zc=function(e){if(e){if(e=!e.name&&e.default||e,Yo()||e.headless){var t=e.name,n=Wo(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ys,render:ql,add:El,kill:Yl,modifier:Jl,rawVars:0},a={targetTest:0,get:0,getSetter:Ul,aliases:{},register:0};if(ll(),e!==r){if(Ds[t])return;Gs(r,Gs(Ys(e,i),a)),qs(r.prototype,qs(i,Ys(e,a))),Ds[r.prop=t]=r,e.targetTest&&(As.push(r),Cs[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}vs(t,r),e.register&&e.register(fu,r,Ql)}else Xc.push(e)}},Qc=255,$c={aqua:[0,Qc,Qc],lime:[0,Qc,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Qc],navy:[0,0,128],white:[Qc,Qc,Qc],olive:[128,128,0],yellow:[Qc,Qc,0],orange:[Qc,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Qc,0,0],pink:[Qc,192,203],cyan:[0,Qc,Qc],transparent:[Qc,Qc,Qc,0]},el=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Qc+.5|0},tl=function(e,t,n){var r=e?Go(e)?[e>>16,e>>8&Qc,e&Qc]:0:$c.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),$c[e])r=$c[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Qc,r&Qc,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Qc,e&Qc]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(ts),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=el(s+1/3,i,a),r[1]=el(s,i,a),r[2]=el(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(ns),n&&r.length<4&&(r[3]=1),r}else r=e.match(ts)||$c.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Qc,a=r[1]/Qc,o=r[2]/Qc,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},nl=function(e){var t=[],n=[],r=-1;return e.split(il).forEach(function(e){var i=e.match(rs)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},rl=function(e,t,n){var r=``,i=(e+r).match(il),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=tl(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=nl(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(il,`1`).split(rs),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(il),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},il=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in $c)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),al=/hsl[a]?\(/,ol=function(e){var t=e.join(` `),n;if(il.lastIndex=0,il.test(t))return n=al.test(t),e[1]=rl(e[1],n),e[0]=rl(e[0],n,nl(e[1])),!0},sl,cl=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){ms&&(!us&&Yo()&&(ls=us=window,ds=ls.document||{},fs.gsap=fu,(ls.gsapVersions||(ls.gsapVersions=[])).push(fu.version),hs(ps||ls.GreenSockGlobals||!ls.gsap&&ls||{}),Xc.forEach(Zc)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},sl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),sl=0,l=ys},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),ll(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),ll=function(){return!sl&&cl.wake()},ul={},dl=/^[\d.\-M][\d.\-,\s]/,fl=/["']/g,pl=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(fl,``).trim():+c,r=s.substr(o+1).trim();return t},ml=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},hl=function(e){var t=(e+``).split(`(`),n=ul[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[pl(t[1])]:ml(e).split(`,`).map(Us)):ul._CE&&dl.test(e)?ul._CE(``,e):n},gl=function(e){return function(t){return 1-e(1-t)}},_l=function(e,t){return e&&(Wo(e)?e:ul[e]||hl(e))||t},vl=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Fs(e,function(e){for(var t in ul[e]=fs[e]=i,ul[a=e.toLowerCase()]=n,i)ul[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=ul[e+`.`+t]=i[t]}),i},yl=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},bl=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Lo*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Ho((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:yl(s);return a=Lo/a,c.config=function(n,r){return e(t,n,r)},c},xl=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:yl(r);return i.config=function(n){return e(t,n)},i};Fs(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;vl(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),ul.Linear.easeNone=ul.none=ul.Linear.easeIn,vl(`Elastic`,bl(`in`),bl(`out`),bl()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};vl(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),vl(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),vl(`Circ`,function(e){return-(Bo(1-e*e)-1)}),vl(`Sine`,function(e){return e===1?1:-Vo(e*Ro)+1}),vl(`Back`,xl(`in`),xl(`out`),xl()),ul.SteppedEase=ul.steps=fs.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-Io;return function(e){return((r*wc(0,a,e)|0)+i)*n}}},jo.ease=ul[`quad.out`],Fs(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return js+=e+`,`+e+`Params,`});var Sl=function(e,t){this.id=zo++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ps,this.set=t?t.getSetter:Ul},Cl=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,vc(this,+e.duration,1,1),this.data=e.data,Po&&(this._ctx=Po,Po.data.push(this)),sl||cl.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,vc(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(ll(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(lc(this,e),!n._dp||n.parent||uc(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&dc(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===Io||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Hs(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+ac(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+ac(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?oc(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-Io?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?sc(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-Io?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(wc(-Math.abs(this._delay),i,n),t!==!1),cc(this),nc(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ll(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==Io,r;if(n)for(this._tTime-=Io,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+Io){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Ls(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&dc(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Jo(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?sc(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=Ss);var t=No;return No=e,Vs(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),No=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,yc(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,yc(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(xc(this,e),Jo(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Jo(t)),this._dur||(this._zTime=-Io),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-Io:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Io,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-Io)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Wo(e)?e:Ws,a=function(){var e=t.then;t.then=null,n&&n(),Wo(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Jc(this)},e}();Gs(Cl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Io,_prom:0,_ps:!1,_rts:1});var wl=function(e){ko(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Jo(t.sortChildren),cs&&dc(t.parent||cs,Oo(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&fc(Oo(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Sc(0,arguments,this),this},n.from=function(e,t,n){return Sc(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Sc(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Xs(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Rl(e,t,xc(this,n),1),this},n.call=function(e,t,n){return dc(this,Rl.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Rl(e,n,xc(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Xs(n).immediateRender=Jo(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Xs(r).immediateRender=Jo(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Ls(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==cs&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Ls(o%f),o===i?(d=this._repeat,c=a):(_=Ls(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=oc(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Ls(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&qc(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=_c(this,Ls(r),Ls(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(qc(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-Io);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||No&&Vs(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-Io:Io);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-Io)._zTime=c>=r?1:-1,this._ts))return this._start=g,cc(this),this.render(e,t,n);this._onUpdate&&!t&&qc(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&ec(this,1),t||e<0&&!r||!o&&!r&&i||(qc(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Go(t)||(t=xc(this,t,e)),!(e instanceof Cl)){if(Qo(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Uo(e))return this.addLabel(e,t);if(Wo(e))e=Rl.delayedCall(0,e);else return this}return this===e?this:dc(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-Fo);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Rl?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Uo(e)?this.removeLabel(e):Wo(e)?this.killTweensOf(e):(e.parent===this&&$s(this,e),e===this._recent&&(this._recent=this._last),tc(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ls(cl.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=xc(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Rl.delayedCall(0,t||ys,n);return r.data=`isPause`,this._hasPause=1,dc(this,r,xc(this,e))},n.removePause=function(e){var t=this._first;for(e=xc(this,e);t;)t._start===e&&t.data===`isPause`&&ec(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)kl!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Ac(e),i=this._first,a=Go(t),o;i;)i instanceof Rl?zs(i._targets,r)&&(a?(!kl||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=xc(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Rl.to(n,Gs({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||Io,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&vc(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Gs({startAt:{time:xc(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Kc(this,xc(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Kc(this,xc(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+Io)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Ls(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return tc(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),tc(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=Fo,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,dc(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Ls(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;vc(n,n===cs&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(cs._ts&&(Hs(cs,sc(e,cs)),Es=cl.frame),cl.frame>=ks){ks+=Ao.autoSleep||120;var t=cs._first;if((!t||!t._ts)&&Ao.autoSleep&&cl._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||cl.sleep()}}},t}(Cl);Gs(wl.prototype,{_lock:0,_hasPause:0,_forcing:0});var Tl=function(e,t,n,r,i,a,o){var s=new Ql(this._pt,e,t,0,1,Kl,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Uc(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(is)||[];u=is.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Rs(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=is.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(as.test(r)||g)&&(s.e=0),this._pt=s,s},El=function(e,t,n,r,i,a,o,s,c,l){Wo(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Wo(u)?c?e[t.indexOf(`set`)||!Wo(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Wo(u)?c?Vl:Bl:zl,p;if(Uo(r)&&(~r.indexOf(`random(`)&&(r=Uc(r)),r.charAt(1)===`=`&&(p=Rs(d,r)+(Tc(d)||0),(p||p===0)&&(r=p))),!l||d!==r||Al)return!isNaN(d*r)&&r!==``?(p=new Ql(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Gl:Wl,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&gs(t,r),Tl.call(this,e,t,d,r,f,s||Ao.stringFilter,c))},Dl=function(e,t,n,r,i){if(Wo(e)&&(e=Fl(e,i,t,n,r)),!qo(e)||e.style&&e.nodeType||Qo(e)||Zo(e))return Uo(e)?Fl(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=Fl(e[o],i,t,n,r);return a},Ol=function(e,t,n,r,i,a){var o,s,c,l;if(Ds[e]&&(o=new Ds[e]).init(i,o.rawVars?t[e]:Dl(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Ql(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Yc))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},kl,Al,jl=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!Mo,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=_l(a,jo.ease),t._rEase=x&&(_l(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?Ns(g[0]).harness:0,N=k&&i[k.prop],S=Ys(i,Cs),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?xs:bs),h._lazy=0),o){if(ec(t._startAt=Rl.set(g,Gs({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Jo(c),startAt:null,delay:0,onUpdate:l&&function(){return qc(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(No||!s&&!p)&&t._startAt.revert(xs),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Gs({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Jo(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),ec(t._startAt=Rl.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(No?t._startAt.revert(xs):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,Io,Io);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Jo(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||Ms(g)[C]._gsap,t._ptLookup[C]=j={},Ts[O.id]&&ws.length&&Bs(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Ql(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)Ds[w]&&(A=Ol(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=El.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(kl=t,cs.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,kl=0),t._pt&&c&&(Ts[O.id]=1)}D&&Zl(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(Fo,!0,!0)},Ml=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Al=1,e.vars[t]=`+=0`,jl(e,o),Al=0,s?_s(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Is(n)+Tc(u.e)),u.b&&(u.b=l.s+Tc(u.b))},Nl=function(e,t){var n=e[0]?Ns(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=qs({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Pl=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Qo(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},Fl=function(e,t,n,r,i){return Wo(e)?e.call(t,n,r,i):Uo(e)&&~e.indexOf(`random(`)?Uc(e):e},Il=js+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Ll={};Fs(Il+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Ll[e]=1}),Il=Il.split(`,`);var Rl=function(e){ko(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Xs(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||cs,g=(Qo(t)||Zo(t)?Go(t[0]):`length`in n)?[t]:Ac(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?Ms(g):_s(`GSAP target `+t+` not found. https://gsap.com`,!Ao.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Xo(s)||Xo(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new wl({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=Oo(a),_._start=0,u||Xo(s)||Xo(c)){if(b=g.length,C=u&&Nc(u),qo(u))for(x in u)~Il.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Ys(n,Ll),y.stagger=0,T&&(y.easeReverse=T),w&&qs(y,w),S=g[v],y.duration=+Fl(s,Oo(a),v,S,g),y.delay=(+Fl(c,Oo(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=ul.none;_.duration()?s=c=0:a.timeline=0}else if(f){Xs(Gs(_.vars.defaults,{ease:`none`})),_._ease=_l(f.ease||n.ease||`none`);var E=0,D,O,k;if(Qo(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||Pl(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!Mo&&(kl=Oo(a),cs.killTweensOf(g),kl=0),dc(h,Oo(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Ls(h._time)&&Jo(l)&&ic(Oo(a))&&h.data!==`nested`)&&(a._tTime=-Io,a.render(Math.max(0,-c)||0)),m&&fc(Oo(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-Io&&!o?i:e<Io?0:e,c,l,u,d,f,p,m,h;if(!a)gc(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Ls(s%d),s===i?(u=this._repeat,c=a):(f=Ls(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=oc(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Ls(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(pc(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(qc(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&rc(this,e,t,n),qc(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&qc(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&rc(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&ec(this,1),!t&&(!o||r)&&(s||r||p)&&(qc(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){sl||cl.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||jl(this,a),o=this._ease(a/this._dur),Ml(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(lc(this,0),this.parent||Qs(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Jc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!No),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,kl&&kl.vars.overwrite!==!0)._first||Jc(this),this.parent&&n!==this.timeline.totalDuration()&&vc(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Ac(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Zs(r,i))return t===`all`&&(this._pt=0),Jc(this);for(s=this._op=this._op||[],t!==`all`&&(Uo(t)&&(d={},Fs(t,function(e){return d[e]=1}),t=d),t=Nl(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||$s(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Jc(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Sc(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Sc(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return cs.killTweensOf(e,t,n)},t}(Cl);Gs(Rl.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Fs(`staggerTo,staggerFrom,staggerFromTo`,function(e){Rl[e]=function(){var t=new wl,n=Dc.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var zl=function(e,t,n){return e[t]=n},Bl=function(e,t,n){return e[t](n)},Vl=function(e,t,n,r){return e[t](r.fp,n)},Hl=function(e,t,n){return e.setAttribute(t,n)},Ul=function(e,t){return Wo(e[t])?Bl:Ko(e[t])&&e.setAttribute?Hl:zl},Wl=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Gl=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Kl=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},ql=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Jl=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Yl=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?$s(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Xl=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Zl=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Ql=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Wl,this.d=o||this,this.set=s||zl,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Xl,this.m=e,this.mt=n,this.tween=t},e}();Fs(js+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return Cs[e]=1}),fs.TweenMax=fs.TweenLite=Rl,fs.TimelineLite=fs.TimelineMax=wl,cs=new wl({sortChildren:!1,defaults:jo,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),Ao.stringFilter=ol;var $l=[],eu={},tu=[],nu=0,ru=0,iu=function(e){return(eu[e]||tu).map(function(e){return e()})},au=function(){var e=Date.now(),t=[];e-nu>2&&(iu(`matchMediaInit`),$l.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=ls.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),iu(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),nu=e,iu(`matchMedia`))},ou=function(){function e(e,t){this.selector=t&&jc(t),this.data=[],this._r=[],this.isReverted=!1,this.id=ru++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Wo(e)&&(n=t,t=e,e=Wo);var r=this,i=function(){var e=Po,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=jc(n)),Po=r,a=t.apply(r,arguments),Wo(a)&&r._r.push(a),Po=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Wo?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=Po;Po=null,e(this),Po=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Rl&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof wl?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Rl)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=$l.length;r--;)$l[r].id===this.id&&$l.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(au):e.removeEventListener(`change`,au)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),su=function(){function e(e){this.contexts=[],this.scope=e,Po&&Po.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){qo(e)||(e={matches:e});var r=new ou(0,n||this.scope),i=r.conditions={},a,o,s;for(o in Po&&!r.selector&&(r.selector=Po.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=ls.matchMedia(e[o]),a&&($l.indexOf(r)<0&&$l.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(au):a.addEventListener(`change`,au),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),cu={registerPlugin:function(){[...arguments].forEach(function(e){return Zc(e)})},timeline:function(e){return new wl(e)},getTweensOf:function(e,t){return cs.getTweensOf(e,t)},getProperty:function(e,t,n,r){Uo(e)&&(e=Ac(e)[0]);var i=Ns(e||{}).get,a=n?Ws:Us;return n===`native`&&(n=``),e&&(t?a((Ds[t]&&Ds[t].get||i)(e,t,n,r)):function(t,n,r){return a((Ds[t]&&Ds[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Ac(e),e.length>1){var r=e.map(function(e){return fu.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=Ds[t],o=Ns(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Yc._pt=0,r.init(e,n?t+n:t,Yc,0,[e]),r.render(1,r),Yc._pt&&ql(1,Yc)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=fu.to(e,Gs((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return cs.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=_l(e.ease,jo.ease)),Js(jo,e||{})},config:function(e){return Js(Ao,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!Ds[e]&&!fs[e]&&_s(t+` effect requires `+e+` plugin.`)}),Os[t]=function(e,t,r){return n(Ac(e),Gs(t||{},i),r)},a&&(wl.prototype[t]=function(e,n,r){return this.add(Os[t](e,qo(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){ul[e]=_l(t)},parseEase:function(e,t){return arguments.length?_l(e,t):ul},getById:function(e){return cs.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new wl(e),r,i;for(n.smoothChildTiming=Jo(e.smoothChildTiming),cs.remove(n),n._dp=0,n._time=n._tTime=cs._time,r=cs._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Rl&&r.vars.onComplete===r._targets[0]))&&dc(n,r,r._start-r._delay),r=i;return dc(cs,n,0),n},context:function(e,t){return e?new ou(e,t):Po},matchMedia:function(e){return new su(e)},matchMediaRefresh:function(){return $l.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||au()},addEventListener:function(e,t){var n=eu[e]||(eu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=eu[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Vc,wrapYoyo:Hc,distribute:Nc,random:Ic,snap:Fc,normalize:zc,getUnit:Tc,clamp:Ec,splitColor:tl,toArray:Ac,selector:jc,mapRange:Wc,pipe:Lc,unitize:Rc,interpolate:Gc,shuffle:Mc},install:hs,effects:Os,ticker:cl,updateRoot:wl.updateRoot,plugins:Ds,globalTimeline:cs,core:{PropTween:Ql,globals:vs,Tween:Rl,Timeline:wl,Animation:Cl,getCache:Ns,_removeLinkedListItem:$s,reverting:function(){return No},context:function(e){return e&&Po&&(Po.data.push(e),e._ctx=Po),Po},suppressOverwrites:function(e){return Mo=e}}};Fs(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return cu[e]=Rl[e]}),cl.add(wl.updateRoot),Yc=cu.to({},{duration:0});var lu=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},uu=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=lu(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},du=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Uo(n)&&(r={},Fs(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}uu(e,n)}}}},fu=cu.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)No?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},du(`roundProps`,Pc),du(`modifiers`),du(`snap`,Fc))||cu;Rl.version=wl.version=fu.version=`3.15.1`,ms=1,Yo()&&ll(),ul.Power0,ul.Power1,ul.Power2,ul.Power3,ul.Power4,ul.Linear,ul.Quad,ul.Cubic,ul.Quart,ul.Quint,ul.Strong,ul.Elastic,ul.Back,ul.SteppedEase,ul.Bounce,ul.Sine,ul.Expo,ul.Circ;var pu,mu,hu,gu,_u,vu,yu,bu=function(){return typeof window<`u`},xu={},Su=180/Math.PI,Cu=Math.PI/180,wu=Math.atan2,Tu=1e8,Eu=/([A-Z])/g,Du=/(left|right|width|margin|padding|x)/i,Ou=/[\s,\(]\S/,ku={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},Au=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ju=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Mu=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Nu=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Pu=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Fu=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Iu=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Lu=function(e,t,n){return e.style[t]=n},Ru=function(e,t,n){return e.style.setProperty(t,n)},zu=function(e,t,n){return e._gsap[t]=n},Bu=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Vu=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Hu=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Uu=`transform`,Wu=Uu+`Origin`,Gu=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in xu&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=ku[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=ud(i,e)}):this.tfm[t]=o.x?o[t]:ud(i,t),t===Wu&&(this.tfm.zOrigin=o.zOrigin);else return ku.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Uu)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Wu,n,``)),t=Uu}(a||n)&&this.props.push(t,n,a[t])},Ku=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},qu=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Eu,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=yu(),i&&i.isStart||n[Uu]||(Ku(n),r.zOrigin&&n[Wu]&&(n[Wu]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Ju=function(e,t){var n={target:e,props:[],revert:qu,save:Gu};return e._gsap||fu.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Yu,Xu=function(e,t){var n=mu.createElementNS?mu.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):mu.createElement(e);return n&&n.style?n:mu.createElement(e)},Zu=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Eu,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,$u(n)||n,1)||``},Qu=`O,Moz,ms,Ms,Webkit`.split(`,`),$u=function(e,t,n){var r=(t||_u).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Qu[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Qu[i]:``)+e},ed=function(){bu()&&window.document&&(pu=window,mu=pu.document,hu=mu.documentElement,_u=Xu(`div`)||{style:{}},Xu(`div`),Uu=$u(Uu),Wu=Uu+`Origin`,_u.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Yu=!!$u(`perspective`),yu=fu.core.reverting,gu=1)},td=function(e){var t=e.ownerSVGElement,n=Xu(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),hu.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),hu.removeChild(n),i},nd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},rd=function(e){var t,n;try{t=e.getBBox()}catch{t=td(e),n=1}return t&&(t.width||t.height)||n||(t=td(e)),t&&!t.width&&!t.x&&!t.y?{x:+nd(e,[`x`,`cx`,`x1`])||0,y:+nd(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},id=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!rd(e))},ad=function(e,t){if(t){var n=e.style,r;t in xu&&t!==Wu&&(t=Uu),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Eu,`-$1`).toLowerCase())):n.removeAttribute(t)}},od=function(e,t,n,r,i,a){var o=new Ql(e._pt,t,n,0,1,a?Iu:Fu);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},sd={deg:1,rad:1,turn:1},cd={grid:1,flex:1},ld=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=_u.style,c=Du.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||sd[i]||sd[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&id(t),(p||o===`%`)&&(xu[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Is(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==mu&&h.appendChild||(h=mu.body),g=h._gsap,g&&p&&g.width&&c&&g.time===cl.time&&!g.uncache)return Is(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:ad(t,n)}else(p||o===`%`)&&!cd[Zu(h,`display`)]&&(s.position=Zu(t,`position`)),h===t&&(s.position=`static`),h.appendChild(_u),m=_u[u],h.removeChild(_u),s.position=`absolute`;return c&&p&&(g=Ns(h),g.time=cl.time,g.width=h[u]),Is(f?m*a/d:m&&a?d/m*a:0)},ud=function(e,t,n,r){var i;return gu||ed(),t in ku&&t!==`transform`&&(t=ku[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),xu[t]&&t!==`transform`?(i=Sd(e,r),i=t===`transformOrigin`?i.svg?i.origin:Cd(Zu(e,Wu))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=hd[t]&&hd[t](e,t,n)||Zu(e,t)||Ps(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?ld(e,t,i,n)+n:i},dd=function(e,t,n,r){if(!n||n===`none`){var i=$u(t,e,1),a=i&&Zu(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Zu(e,`borderTopColor`))}var o=new Ql(this._pt,e.style,t,0,1,Kl),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Zu(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Zu(e,t)||r,m?e.style[t]=m:ad(e,t)),l=[n,r],ol(l),n=l[0],r=l[1],d=n.match(rs)||[],b=r.match(rs)||[],b.length){for(;u=rs.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Rs(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=rs.lastIndex-v.length,v||(v=v||Ao.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=ld(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Iu:Fu;return as.test(r)&&(o.e=0),this._pt=o,o},fd={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},pd=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=fd[n]||n,t[1]=fd[r]||r,t.join(` `)},md=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],xu[o]&&(s=1,o=o===`transformOrigin`?Wu:Uu),ad(n,o);s&&(ad(n,Uu),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,Sd(n,1),a.uncache=1,Ku(r)))}},hd={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Ql(e._pt,t,n,0,0,md);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},gd=[1,0,0,1,0,0],_d={},vd=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},yd=function(e){var t=Zu(e,Uu);return vd(t)?gd:t.substr(7).match(ns).map(Is)},bd=function(e,t){var n=e._gsap||Ns(e),r=e.style,i=yd(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?gd:i):(i===gd&&!e.offsetParent&&e!==hu&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,hu.appendChild(e)),i=yd(e),s?r.display=s:ad(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):hu.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},xd=function(e,t,n,r,i,a){var o=e._gsap,s=i||bd(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==gd&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=rd(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Wu]=`0px 0px`,a&&(od(a,o,`xOrigin`,c,y),od(a,o,`yOrigin`,l,b),od(a,o,`xOffset`,u,o.xOffset),od(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},Sd=function(e,t){var n=e._gsap||new Sl(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Zu(e,Wu)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,ee,te,F,ne,re,ie;return n.svg=!!(e.getCTM&&id(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Uu]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Uu]===`none`?``:s[Uu])),r.scale=r.rotate=r.translate=`none`),S=bd(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),xd(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==gd&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?wu(D,E)*Su:0,_=O||k?wu(O,k)*Su+m:0,_&&(p*=Math.abs(Math.cos(_*Cu))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(ie=S[6],ne=S[7],ee=S[8],te=S[9],F=S[10],re=S[11],l=S[12],u=S[13],d=S[14],C=wu(ie,F),h=C*Su,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+ee*T,N=j*w+te*T,P=ie*w+F*T,ee=A*-T+ee*w,te=j*-T+te*w,F=ie*-T+F*w,re=ne*-T+re*w,A=M,j=N,ie=P),C=wu(-O,F),g=C*Su,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-ee*T,N=D*w-te*T,P=O*w-F*T,re=k*T+re*w,E=M,D=N,O=P),C=wu(D,E),m=C*Su,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Is(Math.sqrt(E*E+D*D+O*O)),p=Is(Math.sqrt(j*j+ie*ie)),C=wu(A,j),_=Math.abs(C)>2e-4?C*Su:0,y=re?1/(re<0?-re:re):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!vd(Zu(e,Uu)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Is(f),n.scaleY=Is(p),n.rotation=Is(m)+o,n.rotationX=Is(h)+o,n.rotationY=Is(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Wu]=Cd(c)),n.xOffset=n.yOffset=0,n.force3D=Ao.force3D,n.renderTransform=n.svg?Ad:Yu?kd:Td,n.uncache=0,n},Cd=function(e){return(e=e.split(` `))[0]+` `+e[1]},wd=function(e,t,n){var r=Tc(t);return Is(parseFloat(t)+parseFloat(ld(e,`x`,n+`px`,r)))+r},Td=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,kd(e,t)},Ed=`0deg`,Dd=`0px`,Od=`) `,kd=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Ed||l!==Ed)){var x=parseFloat(l)*Cu,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Cu,w=Math.cos(x),a=wd(_,a,S*w*-v),o=wd(_,o,-Math.sin(x)*-v),s=wd(_,s,C*w*-v+v)}h!==Dd&&(y+=`perspective(`+h+Od),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Dd||o!==Dd||s!==Dd)&&(y+=s!==Dd||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+Od),c!==Ed&&(y+=`rotate(`+c+Od),l!==Ed&&(y+=`rotateY(`+l+Od),u!==Ed&&(y+=`rotateX(`+u+Od),(d!==Ed||f!==Ed)&&(y+=`skew(`+d+`, `+f+Od),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+Od),_.style[Uu]=y||`translate(0, 0)`},Ad=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Cu,c*=Cu,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Cu,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Is(b),x=Is(x),S=Is(S),C=Is(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=ld(f,`x`,a,`px`),y=ld(f,`y`,o,`px`)),(p||m||h||g)&&(v=Is(v+p-(p*b+m*S)+h),y=Is(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Is(v+r/100*w.width),y=Is(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Uu]=w)},jd=function(e,t,n,r,i){var a=360,o=Uo(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?Su:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Tu)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Tu)%a-~~(s/a)*a)),e._pt=u=new Ql(e._pt,t,n,r,s,ju),u.e=c,u.u=`deg`,e._props.push(n),u},Md=function(e,t){for(var n in t)e[n]=t[n];return e},Nd=function(e,t,n){var r=Md({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Uu]=t,o=Sd(n,1),ad(n,Uu),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Uu],a[Uu]=t,o=Sd(n,1),a[Uu]=c),xu)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=Tc(c),p=Tc(l),u=f===p?parseFloat(c):ld(n,s,c,p),d=parseFloat(l),e._pt=new Ql(e._pt,o,s,u,d-u,Au),e._pt.u=p||0,e._props.push(s));Md(o,r)};Fs(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});hd[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return ud(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var Pd={name:`css`,register:ed,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in gu||ed(),this.styles=this.styles||Ju(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(Ds[m]&&Ol(m,t,n,r,e,i)))){if(f=typeof l,p=hd[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Uc(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,il.lastIndex=0,il.test(c)||(h=Tc(c),g=Tc(l),g?h!==g&&(c=ld(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Uo(c)&&~c.indexOf(`random(`)&&(c=Uc(c)),Tc(c+``)||c===`auto`||(c+=Ao.units[m]||Tc(ud(e,m))||``),(c+``).charAt(1)===`=`&&(c=ud(e,m))):c=ud(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in ku&&(m===`autoAlpha`&&(d===1&&ud(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),od(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=ku[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in xu){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Zu(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Zu(e,`perspective`),T?e.style.perspective=T:ad(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Sd(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Ql(this._pt,o,Uu,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Ql(this._pt,b,`scaleY`,b.scaleY,(_?Rs(b.scaleY,_+u):u)-b.scaleY||0,Au),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Wu,0,o[Wu]),l=pd(l),b.svg?xd(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&od(this,b,`zOrigin`,b.zOrigin,g),od(this,o,m,Cd(c),Cd(l)));continue}else if(m===`svgOrigin`){xd(e,l,1,x,0,this);continue}else if(m in _d){jd(this,b,m,d,_?Rs(d,_+l):l);continue}else if(m===`smoothOrigin`){od(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){Nd(this,l,e);continue}}else m in o||(m=$u(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Ou.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=Tc(l)||(m in Ao.units?Ao.units[m]:h),h!==g&&(d=ld(e,m,c,g)),this._pt=new Ql(this._pt,v?b:o,m,d,(_?Rs(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Pu:Au),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=Nu):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=Mu);else if(m in o)dd.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){gs(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Zl(this)},render:function(e,t){if(t.tween._time||!yu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ud,aliases:ku,getSetter:function(e,t,n){var r=ku[t];return r&&r.indexOf(`,`)<0&&(t=r),t in xu&&t!==Wu&&(e._gsap.x||ud(e,`x`))?n&&vu===n?t===`scale`?Bu:zu:(vu=n||{})&&(t===`scale`?Vu:Hu):e.style&&!Ko(e.style[t])?Lu:~t.indexOf(`-`)?Ru:Ul(e,t)},core:{_removeProperty:ad,_getMatrix:bd}};fu.utils.checkPrefix=$u,fu.core.getStyleSaver=Ju,(function(e,t,n,r){var i=Fs(e+`,`+t+`,`+n,function(e){xu[e]=1});Fs(t,function(e){Ao.units[e]=`deg`,_d[e]=1}),ku[i[13]]=e+`,`+t,Fs(r,function(e){var t=e.split(`:`);ku[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),Fs(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){Ao.units[e]=`px`}),fu.registerPlugin(Pd);var Fd=fu.registerPlugin(Pd)||fu;Fd.core.Tween;function Id(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function Ld(e,t,n){return t&&Id(e.prototype,t),n&&Id(e,n),e}var Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,Xd,Zd=function(){return Rd||typeof window<`u`&&(Rd=window.gsap)&&Rd.registerPlugin&&Rd},Qd=1,$d=[],ef=[],tf=[],nf=Date.now,rf=function(e,t){return t},af=function(){var e=Kd.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,ef),r.push.apply(r,tf),ef=n,tf=r,rf=function(e,n){return t[e](n)}},of=function(e,t){return~tf.indexOf(e)&&tf[tf.indexOf(e)+1][t]},sf=function(e){return!!~qd.indexOf(e)},cf=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},lf=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},uf=`scrollLeft`,df=`scrollTop`,ff=function(){return Jd&&Jd.isPressed||ef.cache++},pf=function(e,t){var n=function n(r){if(r||r===0){Qd&&Bd.history.scrollRestoration!==`manual`&&(Bd.history.scrollRestoration=`manual`);var i=Jd&&Jd.isPressed;r=n.v=Math.round(r)||(Jd&&Jd.iOS?1:0),e(r),n.cacheID=ef.cache,i&&rf(`ss`,r)}else(t||ef.cache!==n.cacheID||rf(`ref`))&&(n.cacheID=ef.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},mf={s:uf,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:pf(function(e){return arguments.length?Bd.scrollTo(e,hf.sc()):Bd.pageXOffset||Vd[uf]||Hd[uf]||Ud[uf]||0})},hf={s:df,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:mf,sc:pf(function(e){return arguments.length?Bd.scrollTo(mf.sc(),e):Bd.pageYOffset||Vd[df]||Hd[df]||Ud[df]||0})},gf=function(e,t){return(t&&t._ctx&&t._ctx.selector||Rd.utils.toArray)(e)[0]||(typeof e==`string`&&Rd.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},_f=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},vf=function(e,t){var n=t.s,r=t.sc;sf(e)&&(e=Vd.scrollingElement||Hd);var i=ef.indexOf(e),a=r===hf.sc?1:2;!~i&&(i=ef.push(e)-1),ef[i+a]||cf(e,`scroll`,ff);var o=ef[i+a],s=o||(ef[i+a]=pf(of(e,n),!0)||(sf(e)?r:pf(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=Rd.getProperty(e,`scrollBehavior`)===`smooth`),s},yf=function(e,t,n){var r=e,i=e,a=nf(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=nf();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=nf();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},bf=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},xf=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Sf=function(){Kd=Rd.core.globals().ScrollTrigger,Kd&&Kd.core&&af()},Cf=function(e){return Rd=e||Zd(),!zd&&Rd&&typeof document<`u`&&document.body&&(Bd=window,Vd=document,Hd=Vd.documentElement,Ud=Vd.body,qd=[Bd,Vd,Hd,Ud],Rd.utils.clamp,Xd=Rd.core.context||function(){},Gd=`onpointerenter`in Ud?`pointer`:`mouse`,Wd=wf.isTouch=Bd.matchMedia&&Bd.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in Bd||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Yd=wf.eventTypes=(`ontouchstart`in Hd?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in Hd?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Qd=0},500),zd=1),Kd||Sf(),zd};mf.op=hf,ef.cache=0;var wf=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){zd||Cf(Rd)||console.warn(`Please gsap.registerPlugin(Observer)`),Kd||Sf();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,ee=e.onEnable,te=e.onDisable,F=e.onClick,ne=e.scrollSpeed,re=e.capture,ie=e.allowClicks,I=e.lockAxis,L=e.onLockAxis;this.target=i=gf(i)||Hd,this.vars=e,u&&=Rd.utils.toArray(u),t||=1e-9,n||=0,d||=1,ne||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(Bd.getComputedStyle(Ud).lineHeight)||22;var ae,oe,R,se,z,ce,B,V=this,le=0,ue=0,de=e.passive||!s&&e.passive!==!1,fe=vf(i,mf),pe=vf(i,hf),me=fe(),he=pe(),ge=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&Yd[0]===`pointerdown`,H=sf(i),_e=i.ownerDocument||Vd,ve=[0,0,0],ye=[0,0,0],be=0,xe=function(){return be=nf()},U=function(e,t){return(V.event=e)&&u&&_f(e.target,u)||t&&ge&&e.pointerType!==`touch`||A&&A(e,t)},Se=function(){V._vx.reset(),V._vy.reset(),oe.pause(),c&&c(V)},Ce=function(){var e=V.deltaX=xf(ve),n=V.deltaY=xf(ye),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(V,e,n,ve,ye),r&&(v&&V.deltaX>0&&v(V),y&&V.deltaX<0&&y(V),S&&S(V),T&&V.deltaX<0!=le<0&&T(V),le=V.deltaX,ve[0]=ve[1]=ve[2]=0),i&&(x&&V.deltaY>0&&x(V),b&&V.deltaY<0&&b(V),C&&C(V),E&&V.deltaY<0!=ue<0&&E(V),ue=V.deltaY,ye[0]=ye[1]=ye[2]=0),(se||R)&&(k&&k(V),R&&=(p&&R===1&&p(V),h&&h(V),0),se=!1),ce&&!(ce=!1)&&L&&L(V),z&&=(P(V),!1),ae=0},we=function(e,t,n){ve[n]+=e,ye[n]+=t,V._vx.update(e),V._vy.update(t),o?ae||=requestAnimationFrame(Ce):Ce()},Te=function(e,t){I&&!B&&(V.axis=B=Math.abs(e)>Math.abs(t)?`x`:`y`,ce=!0),B!==`y`&&(ve[2]+=e,V._vx.update(e,!0)),B!==`x`&&(ye[2]+=t,V._vy.update(t,!0)),o?ae||=requestAnimationFrame(Ce):Ce()},Ee=function(e){if(!U(e,1)){e=bf(e,s);var t=e.clientX,r=e.clientY,i=t-V.x,a=r-V.y,o=V.isDragging;V.x=t,V.y=r,(o||(i||a)&&(Math.abs(V.startX-t)>=n||Math.abs(V.startY-r)>=n))&&(R||=o?2:1,o||(V.isDragging=!0),Te(i,a))}},De=V.onPress=function(e){U(e,1)||e&&e.button||(V.axis=B=null,oe.pause(),V.isPressed=!0,e=bf(e),le=ue=0,V.startX=V.x=e.clientX,V.startY=V.y=e.clientY,V._vx.reset(),V._vy.reset(),cf(j?i:_e,Yd[1],Ee,de,!0),V.deltaX=V.deltaY=0,g&&g(V))},Oe=V.onRelease=function(e){if(!U(e,1)){lf(j?i:_e,Yd[1],Ee,!0);var t=!isNaN(V.y-V.startY),n=V.isDragging,r=n&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),a=bf(e);!r&&t&&(V._vx.reset(),V._vy.reset(),s&&ie&&Rd.delayedCall(.08,function(){if(nf()-be>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(_e.createEvent){var t=_e.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,Bd,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,c&&n&&!j&&oe.restart(!0),R&&Ce(),m&&n&&m(V),_&&_(V,r)}},ke=function(e){return e.touches&&e.touches.length>1&&(V.isGesturing=!0)&&M(e,V.isDragging)},Ae=function(){return(V.isGesturing=!1)||N(V)},je=function(e){if(!U(e)){var t=fe(),n=pe();we((t-me)*ne,(n-he)*ne,1),me=t,he=n,c&&oe.restart(!0)}},W=function(e){if(!U(e)){e=bf(e,s),P&&(z=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?Bd.innerHeight:1)*d;we(e.deltaX*t,e.deltaY*t,0),c&&!j&&oe.restart(!0)}},Me=function(e){if(!U(e)){var t=e.clientX,n=e.clientY,r=t-V.x,i=n-V.y;V.x=t,V.y=n,se=!0,c&&oe.restart(!0),(r||i)&&Te(r,i)}},Ne=function(e){V.event=e,D(V)},Pe=function(e){V.event=e,O(V)},G=function(e){return U(e)||bf(e,s)&&F(V)};oe=V._dc=Rd.delayedCall(l||.25,Se).pause(),V.deltaX=V.deltaY=0,V._vx=yf(0,50,!0),V._vy=yf(0,50,!0),V.scrollX=fe,V.scrollY=pe,V.isDragging=V.isGesturing=V.isPressed=!1,Xd(this),V.enable=function(e){return V.isEnabled||(cf(H?_e:i,`scroll`,ff),r.indexOf(`scroll`)>=0&&cf(H?_e:i,`scroll`,je,de,re),r.indexOf(`wheel`)>=0&&cf(i,`wheel`,W,de,re),(r.indexOf(`touch`)>=0&&Wd||r.indexOf(`pointer`)>=0)&&(cf(i,Yd[0],De,de,re),cf(_e,Yd[2],Oe),cf(_e,Yd[3],Oe),ie&&cf(i,`click`,xe,!0,!0),F&&cf(i,`click`,G),M&&cf(_e,`gesturestart`,ke),N&&cf(_e,`gestureend`,Ae),D&&cf(i,Gd+`enter`,Ne),O&&cf(i,Gd+`leave`,Pe),k&&cf(i,Gd+`move`,Me)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=se=R=!1,V._vx.reset(),V._vy.reset(),me=fe(),he=pe(),e&&e.type&&De(e),ee&&ee(V)),V},V.disable=function(){V.isEnabled&&($d.filter(function(e){return e!==V&&sf(e.target)}).length||lf(H?_e:i,`scroll`,ff),V.isPressed&&(V._vx.reset(),V._vy.reset(),lf(j?i:_e,Yd[1],Ee,!0)),lf(H?_e:i,`scroll`,je,re),lf(i,`wheel`,W,re),lf(i,Yd[0],De,re),lf(_e,Yd[2],Oe),lf(_e,Yd[3],Oe),lf(i,`click`,xe,!0),lf(i,`click`,G),lf(_e,`gesturestart`,ke),lf(_e,`gestureend`,Ae),lf(i,Gd+`enter`,Ne),lf(i,Gd+`leave`,Pe),lf(i,Gd+`move`,Me),V.isEnabled=V.isPressed=V.isDragging=!1,te&&te(V))},V.kill=V.revert=function(){V.disable();var e=$d.indexOf(V);e>=0&&$d.splice(e,1),Jd===V&&(Jd=0)},$d.push(V),j&&sf(i)&&(Jd=V),V.enable(f)},Ld(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();wf.version=`3.15.1`,wf.create=function(e){return new wf(e)},wf.register=Cf,wf.getAll=function(){return $d.slice()},wf.getById=function(e){return $d.filter(function(t){return t.vars.id===e})[0]},Zd()&&Rd.registerPlugin(wf);var Q,Tf,Ef,Df,Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip=1,ap=Date.now,op=ap(),sp=0,cp=0,lp=function(e,t,n){var r=Tp(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},up=function(e,t){return t&&(!Tp(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},dp=function e(){return cp&&requestAnimationFrame(e)},fp=function(){return Lf=1},pp=function(){return Lf=0},mp=function(e){return e},hp=function(e){return Math.round(e*1e5)/1e5||0},gp=function(){return typeof window<`u`},_p=function(){return Q||gp()&&(Q=window.gsap)&&Q.registerPlugin&&Q},vp=function(e){return!!~Af.indexOf(e)},yp=function(e){return(e===`Height`?ep:Ef[`inner`+e])||Of[`client`+e]||kf[`client`+e]},bp=function(e){return of(e,`getBoundingClientRect`)||(vp(e)?function(){return qm.width=Ef.innerWidth,qm.height=ep,qm}:function(){return Xp(e)})},xp=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=of(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?yp(i):e[`client`+i])||0}},Sp=function(e,t){return!t||~tf.indexOf(e)?bp(e):function(){return qm}},Cp=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=of(e,n))?a()-bp(e)()[i]:vp(e)?(Of[n]||kf[n])-yp(r):e[n]-e[`offset`+r])},wp=function(e,t){for(var n=0;n<Hf.length;n+=3)(!t||~t.indexOf(Hf[n+1]))&&e(Hf[n],Hf[n+1],Hf[n+2])},Tp=function(e){return typeof e==`string`},Ep=function(e){return typeof e==`function`},Dp=function(e){return typeof e==`number`},Op=function(e){return typeof e==`object`},kp=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},Ap=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},jp=Math.abs,Mp=`left`,Np=`top`,Pp=`right`,Fp=`bottom`,Ip=`width`,Lp=`height`,Rp=`Right`,zp=`Left`,Bp=`Top`,Vp=`Bottom`,Hp=`padding`,Up=`margin`,Wp=`Width`,Gp=`Height`,Kp=`px`,qp=function(e){return Ef.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Jp=function(e){var t=qp(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},Yp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Xp=function(e,t){var n=t&&qp(e)[Rf]!==`matrix(1, 0, 0, 1, 0, 0)`&&Q.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Zp=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Qp=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},$p=function(e){return function(t){return Q.utils.snap(Qp(e),t)}},em=function(e){var t=Q.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},tm=function(e){return function(t,n){return em(Qp(e))(t,n.direction)}},nm=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},rm=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},im=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},am=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},om={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},sm={toggleActions:`play`,anticipatePin:0},cm={top:0,left:0,center:.5,bottom:1,right:1},lm=function(e,t){if(Tp(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in cm?cm[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},um=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=Df.createElement(`div`),m=vp(n)||of(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?kf:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===hf?Pp:Fp)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],dm(p,0,r,_),p},dm=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+Wp]=1,i[`border`+o+Wp]=0,i[n.p]=t+`px`,Q.set(e,i)},fm=[],pm={},mm,hm=function(){return ap()-sp>34&&(mm||=requestAnimationFrame(Rm))},gm=function(){(!Kf||!Kf.isPressed||Kf.startX>kf.clientWidth)&&(ef.cache++,Kf?mm||=requestAnimationFrame(Rm):Rm(),sp||Sm(`scrollStart`),sp=ap())},_m=function(){Yf=Ef.innerWidth,Jf=Ef.innerHeight},vm=function(e){ef.cache++,(e===!0||!If&&!Gf&&!Df.fullscreenElement&&!Df.webkitFullscreenElement&&(!qf||Yf!==Ef.innerWidth||Math.abs(Ef.innerHeight-Jf)>Ef.innerHeight*.25))&&jf.restart(!0)},ym={},bm=[],xm=function e(){return im(eh,`scrollEnd`,e)||Pm(!0)},Sm=function(e){return ym[e]&&ym[e].map(function(e){return e()})||bm},Cm=[],wm=function(e){for(var t=0;t<Cm.length;t+=5)(!e||Cm[t+4]&&Cm[t+4].query===e)&&(Cm[t].style.cssText=Cm[t+1],Cm[t].getBBox&&Cm[t].setAttribute(`transform`,Cm[t+2]||``),Cm[t+3].uncache=1)},Tm=function(){ef.cache++,ef.forEach(function(e){return Ep(e)&&(e.rec=e())})},Em=function(e,t){var n;for(zf=0;zf<fm.length;zf++)n=fm[zf],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));tp=!0,t&&wm(t),t||Sm(`revert`)},Dm=function(e,t){ef.cache++,(t||!Om)&&ef.forEach(function(e){return Ep(e)&&e.cacheID++&&(e.rec=0)}),Tp(e)&&(Qf=e,Ef.history.scrollRestoration!==e&&(Ef.history.scrollRestoration=e))},Om,km=0,Am,jm=function(){if(Am!==km){var e=Am=km;requestAnimationFrame(function(){return e===km&&Pm(!0)})}},Mm=function(){kf.appendChild($f),ep=!Kf&&$f.offsetHeight||Ef.innerHeight,kf.removeChild($f)},Nm=function(e){return Mf(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},Pm=function(e,t){if(Of=Df.documentElement,kf=Df.body,Af=[Ef,Df,Of,kf],sp&&!e&&!tp)rm(eh,`scrollEnd`,xm);else{Mm(),Om=eh.isRefreshing=!0,tp||Tm();var n=Sm(`refreshInit`);Uf&&eh.sort(),t||Em(),ef.forEach(function(e){Ep(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),fm.slice(0).forEach(function(e){return e.refresh()}),tp=!1,fm.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),np=1,Nm(!0),fm.forEach(function(e){var t=Cp(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),Nm(!1),np=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),ef.forEach(function(e){Ep(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),Dm(Qf,1),jf.pause(),km++,Om=2,Rm(2),fm.forEach(function(e){return Ep(e.vars.onRefresh)&&e.vars.onRefresh(e)}),Om=eh.isRefreshing=!1,Sm(`refresh`)}},Fm=0,Im=1,Lm,Rm=function(e){if(e===2||!Om&&!tp){eh.isUpdating=!0,Lm&&Lm.update(0);var t=fm.length,n=ap(),r=n-op>=50,i=t&&fm[0].scroll();if(Im=Fm>i?-1:1,Om||(Fm=i),r&&(sp&&!Lf&&n-sp>200&&(sp=0,Sm(`scrollEnd`)),Pf=op,op=n),Im<0){for(zf=t;zf-->0;)fm[zf]&&fm[zf].update(0,r);Im=1}else for(zf=0;zf<t;zf++)fm[zf]&&fm[zf].update(0,r);eh.isUpdating=!1}mm=0},zm=[Mp,Np,Fp,Pp,Up+Vp,Up+Rp,Up+Bp,Up+zp,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],Bm=zm.concat([Ip,Lp,`boxSizing`,`max`+Wp,`max`+Gp,`position`,Up,Hp,Hp+Bp,Hp+Rp,Hp+Vp,Hp+zp]),Vm=function(e,t,n){Wm(n);var r=e._gsap;if(r.spacerIsNative)Wm(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},Hm=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=zm.length,a=t.style,o=e.style,s;i--;)s=zm[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[Fp]=o[Pp]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[Ip]=Zp(e,mf)+Kp,a[Lp]=Zp(e,hf)+Kp,a[Hp]=o[Up]=o[Np]=o[Mp]=`0`,Wm(r),o[Ip]=o[`max`+Wp]=n[Ip],o[Lp]=o[`max`+Gp]=n[Lp],o[Hp]=n[Hp],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Um=/([A-Z])/g,Wm=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||Q.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(Um,`-$1`).toLowerCase())}},Gm=function(e){for(var t=Bm.length,n=e.style,r=[],i=0;i<t;i++)r.push(Bm[i],n[Bm[i]]);return r.t=e,r},Km=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},qm={left:0,top:0},Jm=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){Ep(e)&&(e=e(s)),Tp(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?lm(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),Dp(e))f&&(e=Q.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&dm(o,n,r,!0);else{Ep(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=gf(t,s)||kf,y=Xp(_)||{},y&&(y.left||y.top)||qp(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Xp(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=lm(v[0],y[r.d]),x=lm(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&dm(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,dm(a,C,r,w&&C>20||!w&&(u?Math.max(kf[h],Of[h]):a.parentNode[h])<=C+1),u&&(c=Xp(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Kp))}return f&&_&&(h=Xp(_),f.seek(d),g=Xp(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},Ym=/(webkit|moz|length|cssText|inset)/i,Xm=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===kf){for(a in e._stOrig=i.cssText,o=qp(e))!+a&&!Ym.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;Q.core.getCache(e).uncache=1,t.appendChild(e)}},Zm=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},Qm=function(e,t,n){var r={};r[t.p]=`+=`+n,Q.set(e,r)},$m=function(e,t){var n=vf(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=Zm(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){ef.cache++,t.tween&&Rm()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=Q.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},rm(e,`wheel`,n.wheelHandler),eh.isTouch&&rm(e,`touchmove`,n.wheelHandler),i},eh=function(){function e(t,n){Tf||e.register(Q)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Zf(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!cp)this.update=this.refresh=this.kill=mp;else{t=Yp(Tp(t)||Dp(t)||t.nodeType?{trigger:t}:t,sm);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?mf:hf,T=!l&&l!==0,E=gf(t.scroller||Ef),D=Q.core.getCache(E),O=vp(E),k=(`pinType`in t?t.pinType:of(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:sm.markers,N=O?0:parseFloat(qp(E)[`border`+w.p2+Wp])||0,P=this,ee=t.onRefreshInit&&function(){return t.onRefreshInit(P)},te=xp(E,O,w),F=Sp(E,O),ne=0,re=0,ie=0,I=vf(E,w),L,ae,oe,R,se,z,ce,B,V,le,ue,de,fe,pe,me,he,ge,H,_e,ve,ye,be,xe,U,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,W,Me,Ne,Pe,G;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):I,R=I(),tp&&I.rec==null&&(I.rec=R),P.vars=t,n||=t.animation,`refreshPriority`in t&&(Uf=1,t.refreshPriority===-9999&&(Lm=P)),D.tweenScroll=D.tweenScroll||{top:$m(E,hf),left:$m(E,mf)},P.tweenTo=L=D.tweenScroll[w.p],P.scrubDuration=function(e){Ae=Dp(e)&&e,Ae?ke?ke.duration(e):ke=Q.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Ae,paused:!0,onComplete:function(){return h&&h(P)}}):(ke&&ke.progress(1).kill(),ke=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),De=0,o||=n.vars.id),v&&((!Op(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in kf.style&&Q.set(O?[kf,Of]:E,{scrollBehavior:`auto`}),ef.forEach(function(e){return Ep(e)&&e.target===(O?Df.scrollingElement||Of:E)&&(e.smooth=!1)}),oe=Ep(v.snapTo)?v.snapTo:v.snapTo===`labels`?$p(n):v.snapTo===`labelsDirectional`?tm(n):v.directional===!1?Q.utils.snap(v.snapTo):function(e,t){return em(v.snapTo)(e,ap()-re<500?0:t.direction)},je=v.duration||{min:.1,max:2},je=Op(je)?Nf(je.min,je.max):Nf(je,je),W=Q.delayedCall(v.delay||Ae/2||.1,function(){var e=I(),t=ap()-re<500,r=L.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!Lf&&ne!==e){var i=(e-z)/pe,a=n&&!T?n.totalProgress():i,o=t?0:(a-Oe)/(ap()-Pf)*1e3||0,s=Q.utils.clamp(-i,1-i,jp(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=oe(c,P),Dp(l)||(l=c),u=Math.max(0,Math.round(z+l*pe)),e<=ce&&e>=z&&u!==e){if(r&&!r._initted&&r.data<=jp(u-e))return;v.inertia===!1&&(s=l-i),L(u,{duration:je(jp(Math.max(jp(c-a),jp(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:jp(u-e),onInterrupt:function(){return W.restart(!0)&&p&&Ap(P,p)},onComplete:function(){P.update(),ne=I(),n&&!T&&(ke?ke.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),De=Oe=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&Ap(P,m)}},e,s*pe,u-e-s*pe),f&&Ap(P,f,L.tween)}}else P.isActive&&ne!==e&&W.restart(!0)}).pause()),o&&(pm[o]=P),u=P.trigger=gf(u||d!==!0&&d),G=u&&u._gsap&&u._gsap.stRevert,G&&=G(P),d=d===!0?u:gf(d),Tp(a)&&(a={targets:u,className:a}),d&&(f===!1||f===Up||(f=!f&&d.parentNode&&d.parentNode.style&&qp(d.parentNode).display===`flex`?!1:Hp),P.pin=d,ae=Q.core.getCache(d),ae.spacer?me=ae.pinState:(b&&(b=gf(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),ae.spacerIsNative=!!b,b&&(ae.spacerState=Gm(b))),ae.spacer=H=b||Df.createElement(`div`),H.classList.add(`pin-spacer`),o&&H.classList.add(`pin-spacer-`+o),ae.pinState=me=Gm(d)),t.force3D!==!1&&Q.set(d,{force3D:!0}),P.spacer=H=ae.spacer,Ee=qp(d),U=Ee[f+w.os2],ve=Q.getProperty(d),ye=Q.quickSetter(d,w.a,Kp),Hm(d,H,Ee),ge=Gm(d)),M){de=Op(M)?Yp(M,om):om,le=um(`scroller-start`,o,E,w,de,0),ue=um(`scroller-end`,o,E,w,de,0,le),_e=le[`offset`+w.op.d2];var Fe=gf(of(E,`content`)||E);B=this.markerStart=um(`start`,o,Fe,w,de,_e,0,x),V=this.markerEnd=um(`end`,o,Fe,w,de,_e,0,x),x&&(Pe=Q.quickSetter([B,V],w.a,Kp)),!k&&!(tf.length&&of(E,`fixedMarkers`)===!0)&&(Jp(O?kf:E),Q.set([le,ue],{force3D:!0}),Ce=Q.quickSetter(le,w.a,Kp),Te=Q.quickSetter(ue,w.a,Kp))}if(x){var K=x.vars.onUpdate,q=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),K&&K.apply(x,q||[])})}if(P.previous=function(){return fm[fm.indexOf(P)-1]},P.next=function(){return fm[fm.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=If;r!==P.isReverted&&(r&&(Me=Math.max(I(),P.scroll.rec||0),ie=P.progress,Ne=n&&n.progress()),B&&[B,V,le,ue].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(If=P,P.update(r)),!d||y&&P.isActive||(r?Vm(d,H,me):Hm(d,H,qp(d),Se)),r||P.update(r),If=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!If&&P.enabled||i){if(d&&r&&sp)rm(e,`scrollEnd`,xm);else{!Om&&ee&&ee(P),If=P,L.tween&&!a&&(L.tween.kill(),L.tween=0),ke&&ke.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=te(),l=F(),m=x?x.duration():Cp(E,w),h=pe<=.01||!pe,g=0,_=o||0,v=Op(a)?a.end:t.end,b=t.endTrigger||u,S=Op(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&gf(t.pinnedContainer,P),D=u&&Math.max(0,fm.indexOf(P))||0,A=D,j,ae,oe,de,_e,ye,U,Ce,Te,Ee,De,Oe,Ae;for(M&&Op(a)&&(Oe=Q.getProperty(le,w.p),Ae=Q.getProperty(ue,w.p));A-->0;)ye=fm[A],ye.end||ye.refresh(0,1)||(If=P),U=ye.pin,U&&(U===u||U===d||U===C)&&!ye.isReverted&&(Ee||=[],Ee.unshift(ye),ye.revert(!0,!0)),ye!==fm[A]&&(D--,A--);for(Ep(S)&&(S=S(P)),S=lp(S,`start`,P),z=Jm(S,u,s,w,I(),B,le,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),Ep(v)&&(v=v(P)),Tp(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(Tp(S)?S.split(` `)[0]:``)+v:(g=lm(v.substr(2),s),v=Tp(S)?S:(x?Q.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,z):z)+g,b=u)),v=lp(v,`end`,P),ce=Math.max(z,Jm(v||(b?`100% 0`:m),b,s,w,I()+g,V,ue,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)ye=fm[A]||{},U=ye.pin,U&&ye.start-ye._pinPush<=z&&!x&&ye.end>0&&(j=ye.end-(P._startClamp?Math.max(0,ye.start):ye.start),(U===u&&ye.start-ye._pinPush<z||U===C)&&isNaN(S)&&(g+=j*(1-ye.progress)),U===d&&(_+=j));if(z+=g,ce+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!Om&&(P._endClamp=ce||-.001,ce=Math.min(ce,Cp(E,w))),pe=ce-z||(z-=.01)&&.001,h&&(ie=Q.utils.clamp(0,1,Q.utils.normalize(z,ce,Me))),P._pinPush=_,B&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+I()),Q.set([B,V],j)),d&&!(np&&P.end>=Cp(E,w)))j=qp(d),de=w===hf,oe=I(),be=parseFloat(ve(w.a))+_,!m&&ce>1&&(De=(O?Df.scrollingElement||Of:E).style,De={style:De,value:De[`overflow`+w.a.toUpperCase()]},O&&qp(kf)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(De.style[`overflow`+w.a.toUpperCase()]=`scroll`)),Hm(d,H,j),ge=Gm(d),ae=Xp(d,!0),Ce=k&&vf(E,de?mf:hf)(),f?(Se=[f+w.os2,pe+_+Kp],Se.t=H,A=f===Hp?Zp(d,w)+pe+_:0,A&&(Se.push(w.d,A+Kp),H.style.flexBasis!==`auto`&&(H.style.flexBasis=A+Kp)),Wm(Se),C&&fm.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&I(Me)):(A=Zp(d,w),A&&H.style.flexBasis!==`auto`&&(H.style.flexBasis=A+Kp)),k&&(_e={top:ae.top+(de?oe-z:Ce)+Kp,left:ae.left+(de?Ce:oe-z)+Kp,boxSizing:`border-box`,position:`fixed`},_e[Ip]=_e[`max`+Wp]=Math.ceil(ae.width)+Kp,_e[Lp]=_e[`max`+Gp]=Math.ceil(ae.height)+Kp,_e[Up]=_e[Up+Bp]=_e[Up+Rp]=_e[Up+Vp]=_e[Up+zp]=`0`,_e[Hp]=j[Hp],_e[Hp+Bp]=j[Hp+Bp],_e[Hp+Rp]=j[Hp+Rp],_e[Hp+Vp]=j[Hp+Vp],_e[Hp+zp]=j[Hp+zp],he=Km(me,_e,y),Om&&I(0)),n?(Te=n._initted,Wf(1),n.render(n.duration(),!0,!0),xe=ve(w.a)-be+pe+_,we=Math.abs(pe-xe)>1,k&&we&&he.splice(he.length-2,2),n.render(0,!0,!0),Te||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Wf(0)):xe=pe,De&&(De.value?De.style[`overflow`+w.a.toUpperCase()]=De.value:De.style.removeProperty(`overflow-`+w.a));else if(u&&I()&&!x)for(ae=u.parentNode;ae&&ae!==kf;)ae._pinOffset&&(z-=ae._pinOffset,ce-=ae._pinOffset),ae=ae.parentNode;Ee&&Ee.forEach(function(e){return e.revert(!1,!0)}),P.start=z,P.end=ce,R=se=Om?Me:I(),x||Om||tp||(R<Me&&I(Me),P.scroll.rec=0),P.revert(!1,!0),re=ap(),W&&(ne=-1,W.restart(!0)),If=0,n&&T&&(n._initted||Ne)&&n.progress()!==Ne&&n.progress(Ne||0,!0).render(n.time(),!0,!0),(h||ie!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||ie||n.vars.immediateRender!==!1)&&n.totalProgress(x&&z<-.001&&!ie?Q.utils.normalize(z,ce,0):ie,!0),P.progress=h||(R-z)/pe===ie?0:ie),d&&f&&(H._pinOffset=Math.round(P.progress*xe)),ke&&ke.invalidate(),isNaN(Oe)||(Oe-=Q.getProperty(le,w.p),Ae-=Q.getProperty(ue,w.p),Qm(le,w,Oe),Qm(B,w,Oe-(o||0)),Qm(ue,w,Ae),Qm(V,w,Ae-(o||0))),h&&!Om&&P.update(),c&&!Om&&!fe&&(fe=!0,c(P),fe=!1)}}},P.getVelocity=function(){return(I()-se)/(ap()-Pf)*1e3||0},P.endAnimation=function(){kp(P.callbackAnimation),n&&(ke?ke.progress(1):n.paused()?T||kp(n,P.direction<0,1):kp(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(z||P.refresh()||z)+n.labels[e]/n.duration()*pe||0},P.getTrailing=function(e){var t=fm.indexOf(P),n=P.direction>0?fm.slice(0,t).reverse():fm.slice(t+1);return(Tp(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=z:e.start>=ce})},P.update=function(e,t,r){if(!x||r||e){var o=Om===!0?Me:P.scroll(),c=e?0:(o-z)/pe,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,ee;if(t&&(se=R,R=x?I():o,v&&(Oe=De,De=n&&!T?n.totalProgress():u)),m&&d&&!If&&!ip&&sp&&(!u&&z<o+(o-se)/(ap()-Pf)*m?u=1e-4:u===1&&ce>o+(o-se)/(ap()-Pf)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!If&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],ee=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||ee)&&(ee||l||!n)&&(Ep(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(ke&&!If&&!ip?(ke._dp._time-ke._start!==ke._time&&ke.render(ke._dp._time-ke._start),ke.resetTo?ke.resetTo(`totalProgress`,u,n._tTime/n._tDur):(ke.vars.totalProgress=u,ke.invalidate().restart())):n&&n.totalProgress(u,!!(If&&(re||e)))),d){if(e&&f&&(H.style[f+w.os2]=U),!k)ye(hp(be+xe*u));else if(O){if(N=!e&&u>p&&ce+1>o&&o+1>=Cp(E,w),y){if(!e&&(h||N)){var te=Xp(d,!0),F=o-z;Xm(d,kf,te.top+(w===hf?F:0)+Kp,te.left+(w===hf?0:F)+Kp)}else Xm(d,H)}Wm(h||N?he:ge),we&&u<1&&h||ye(be+(u===1&&!N?xe:0))}}v&&!L.tween&&!If&&!ip&&W.restart(!0),a&&(M||_&&u&&(u<1||!rp))&&Mf(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!If?(T&&(ee&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!rp)&&(s&&M&&Ap(P,s),A[b]&&Ap(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&Ap(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(Dp(S)?S:2500)&&(kp(P.callbackAnimation),ke?ke.progress(1):kp(n,D===`reverse`?1:!u,1))):T&&i&&!If&&i(P)}if(Te){var ne=x?o/x.duration()*(x._caScrollDist||0):o;Ce(ne+ +!!le._isFlipped),Te(ne)}Pe&&Pe(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,rm(E,`resize`,vm),O||rm(E,`scroll`,gm),ee&&rm(e,`refreshInit`,ee),t!==!1&&(P.progress=ie=0,R=se=ne=I()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&L?L.tween:ke},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:up(e,n&&!!P._startClamp),end:up(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(Se&&e){var t=Se.indexOf(w.d)+1;Se[t]=parseFloat(Se[t])+e+Kp,Se[1]=parseFloat(Se[1])+e+Kp,Wm(Se)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||ke&&ke.pause(),Me=0,ae&&(ae.uncache=1),ee&&im(e,`refreshInit`,ee),W&&(W.pause(),L.tween&&L.tween.kill()&&(L.tween=0)),!O)){for(var r=fm.length;r--;)if(fm[r].scroller===E&&fm[r]!==P)return;im(E,`resize`,vm),O||im(E,`scroll`,gm)}},P.kill=function(e,r){P.disable(e,r),ke&&!r&&ke.kill(),o&&delete pm[o];var i=fm.indexOf(P);i>=0&&fm.splice(i,1),i===zf&&Im>0&&zf--,i=0,fm.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||Om||tp||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),B&&[B,V,le,ue].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),Lm===P&&(Lm=0),d&&(ae&&(ae.uncache=1),i=0,fm.forEach(function(e){return e.pin===d&&i++}),i||(ae.spacer=0)),t.onKill&&t.onKill(P)},fm.push(P),P.enable(!1,!1),G&&G(P),n&&n.add&&!pe){var Ie=P.update;P.update=function(){P.update=Ie,ef.cache++,z||ce||P.refresh()},Q.delayedCall(.01,P.update),pe=.01,z=ce=0}else P.refresh();d&&jm()}},e.register=function(t){return Tf||=(Q=t||_p(),gp()&&window.document&&e.enable(),cp)},e.defaults=function(e){if(e)for(var t in e)sm[t]=e[t];return sm},e.disable=function(e,t){cp=0,fm.forEach(function(n){return n[t?`kill`:`disable`](e)}),im(Ef,`wheel`,gm),im(Df,`scroll`,gm),clearInterval(Ff),im(Df,`touchcancel`,mp),im(kf,`touchstart`,mp),nm(im,Df,`pointerdown,touchstart,mousedown`,fp),nm(im,Df,`pointerup,touchend,mouseup`,pp),jf.kill(),wp(im);for(var n=0;n<ef.length;n+=3)am(im,ef[n],ef[n+1]),am(im,ef[n],ef[n+2])},e.enable=function(){if(Ef=window,Df=document,Of=Df.documentElement,kf=Df.body,Q){if(Mf=Q.utils.toArray,Nf=Q.utils.clamp,Zf=Q.core.context||mp,Wf=Q.core.suppressOverwrites||mp,Qf=Ef.history.scrollRestoration||`auto`,Fm=Ef.pageYOffset||0,Q.core.globals(`ScrollTrigger`,e),kf){cp=1,$f=document.createElement(`div`),$f.style.height=`100vh`,$f.style.position=`absolute`,Mm(),dp(),wf.register(Q),e.isTouch=wf.isTouch,Xf=wf.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),qf=wf.isTouch===1,rm(Ef,`wheel`,gm),Af=[Ef,Df,Of,kf],Q.matchMedia?(e.matchMedia=function(e){var t=Q.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},Q.addEventListener(`matchMediaInit`,function(){Tm(),Em()}),Q.addEventListener(`matchMediaRevert`,function(){return wm()}),Q.addEventListener(`matchMedia`,function(){Pm(0,1),Sm(`matchMedia`)}),Q.matchMedia().add(`(orientation: portrait)`,function(){return _m(),_m})):console.warn(`Requires GSAP 3.11.0 or later`),_m(),rm(Df,`scroll`,gm);var t=kf.hasAttribute(`style`),n=kf.style,r=n.borderTopStyle,i=Q.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Xp(kf),hf.m=Math.round(a.top+hf.sc())||0,mf.m=Math.round(a.left+mf.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(kf.setAttribute(`style`,``),kf.removeAttribute(`style`)),Ff=setInterval(hm,250),Q.delayedCall(.5,function(){return ip=0}),rm(Df,`touchcancel`,mp),rm(kf,`touchstart`,mp),nm(rm,Df,`pointerdown,touchstart,mousedown`,fp),nm(rm,Df,`pointerup,touchend,mouseup`,pp),Rf=Q.utils.checkPrefix(`transform`),Bm.push(Rf),Tf=ap(),jf=Q.delayedCall(.2,Pm).pause(),Hf=[Df,`visibilitychange`,function(){var e=Ef.innerWidth,t=Ef.innerHeight;Df.hidden?(Bf=e,Vf=t):(Bf!==e||Vf!==t)&&vm()},Df,`DOMContentLoaded`,Pm,Ef,`load`,Pm,Ef,`resize`,vm],wp(rm),fm.forEach(function(e){return e.enable(0,1)}),o=0;o<ef.length;o+=3)am(im,ef[o],ef[o+1]),am(im,ef[o],ef[o+2])}else Df&&Df.addEventListener(`DOMContentLoaded`,function t(){e.enable(),Df.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(rp=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(Ff)||(Ff=n)&&setInterval(hm,n),`ignoreMobileResize`in t&&(qf=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(wp(im)||wp(rm,t.autoRefreshEvents||`none`),Gf=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=gf(e),r=ef.indexOf(n),i=vp(n);~r&&ef.splice(r,i?6:2),t&&(i?tf.unshift(Ef,t,kf,t,Of,t):tf.unshift(n,t))},e.clearMatchMedia=function(e){fm.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(Tp(e)?gf(e):e).getBoundingClientRect(),i=r[n?Ip:Lp]*t||0;return n?r.right-i>0&&r.left+i<Ef.innerWidth:r.bottom-i>0&&r.top+i<Ef.innerHeight},e.positionInViewport=function(e,t,n){Tp(e)&&(e=gf(e));var r=e.getBoundingClientRect(),i=r[n?Ip:Lp],a=t==null?i/2:t in cm?cm[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/Ef.innerWidth:(r.top+a)/Ef.innerHeight},e.killAll=function(e){if(fm.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=ym.killAll||[];ym={},t.forEach(function(e){return e()})}},e}();eh.version=`3.15.1`,eh.saveStyles=function(e){return e?Mf(e).forEach(function(e){if(e&&e.style){var t=Cm.indexOf(e);t>=0&&Cm.splice(t,5),Cm.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),Q.core.getCache(e),Zf())}}):Cm},eh.revert=function(e,t){return Em(!e,t)},eh.create=function(e,t){return new eh(e,t)},eh.refresh=function(e){return e?vm(!0):(Tf||eh.register())&&Pm(!0)},eh.update=function(e){return++ef.cache&&Rm(e===!0?2:0)},eh.clearScrollMemory=Dm,eh.maxScroll=function(e,t){return Cp(e,t?mf:hf)},eh.getScrollFunc=function(e,t){return vf(gf(e),t?mf:hf)},eh.getById=function(e){return pm[e]},eh.getAll=function(){return fm.filter(function(e){return e.vars.id!==`ScrollSmoother`})},eh.isScrolling=function(){return!!sp},eh.snapDirectional=em,eh.addEventListener=function(e,t){var n=ym[e]||(ym[e]=[]);~n.indexOf(t)||n.push(t)},eh.removeEventListener=function(e,t){var n=ym[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},eh.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=Q.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&Ep(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return Ep(a)&&(a=a(),rm(eh,`refresh`,function(){return a=t.batchMax()})),Mf(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(eh.create(t))}),n};var th=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},nh=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(wf.isTouch?` pinch-zoom`:``):`none`,t===Of&&e(kf,n)},rh={auto:1,scroll:1},ih=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||Q.core.getCache(i),o=ap(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==kf&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(rh[(s=qp(i)).overflowY]||rh[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!vp(i)&&(rh[(s=qp(i)).overflowY]||rh[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},ah=function(e,t,n,r){return wf.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=ih,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&rm(Df,wf.eventTypes[0],ch,!1,!0)},onDisable:function(){return im(Df,wf.eventTypes[0],ch,!0)}})},oh=/(input|label|select|textarea)/i,sh,ch=function(e){var t=oh.test(e.target.tagName);(t||sh)&&(e._gsapAllow=!0,sh=t)},lh=function(e){Op(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=gf(e.target)||Of,l=Q.core.globals().ScrollSmoother,u=l&&l.get(),d=Xf&&(e.content&&gf(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=vf(c,hf),p=vf(c,mf),m=1,h=(wf.isTouch&&Ef.visualViewport?Ef.visualViewport.scale*Ef.visualViewport.width:Ef.outerWidth)/Ef.innerWidth,g=0,_=Ep(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=ah(c,e.type,!0,i),x=function(){return y=!1},S=mp,C=mp,w=function(){s=Cp(c,hf),C=Nf(+!!Xf,s),n&&(S=Nf(0,Cp(c,mf))),v=km},T=function(){d._gsap.y=hp(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=hp(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=hp((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=ef.cache,Rm()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&Q.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return Xf&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=hp((Ef.visualViewport&&Ef.visualViewport.scale||1)/h),D.pause(),e!==m&&nh(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=km},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{ef.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=th(p,i,o,Cp(c,mf)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=th(f,i,o,Cp(c,hf)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(Xf&&D.vars.scrollY>=s||i>=s-1)&&Q.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),ap()-g>1e3&&(v=0,g=ap())},e.onChange=function(e,t,r,i,a){if(km!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&Rm()},e.onEnable=function(){nh(c,!n&&`x`),eh.addEventListener(`refresh`,j),rm(Ef,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){nh(c,!0),im(Ef,`resize`,j),eh.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new wf(e),o.iOS=Xf,Xf&&!f()&&f(1),Xf&&Q.ticker.add(mp),A=o._dc,D=Q.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:Zm(f,f(),function(){return D.pause()})},onUpdate:Rm,onComplete:A.vars.onComplete}),o};eh.sort=function(e){if(Ep(e))return fm.sort(e);var t=Ef.pageYOffset||0;return eh.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Ef.innerHeight}),fm.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},eh.observe=function(e){return new wf(e)},eh.normalizeScroll=function(e){if(e===void 0)return Kf;if(e===!0&&Kf)return Kf.enable();if(e===!1)Kf&&Kf.kill(),Kf=e;else{var t=e instanceof wf?e:lh(e);return Kf&&Kf.target===t.target&&Kf.kill(),vp(t.target)&&(Kf=t),t}},eh.core={_getVelocityProp:yf,_inputObserver:ah,_scrollers:ef,_proxies:tf,bridge:{ss:function(){sp||Sm(`scrollStart`),sp=ap()},ref:function(){return If}}},_p()&&Q.registerPlugin(eh);var uh={w:16,h:9.5,y:10.5},dh={en:{title:`ARRIVALS`,open:`OPEN NOW`,cols:[`TYPE OF WORK`,`JOBS`]},nl:{title:`AANKOMST`,open:`NU OPEN`,cols:[`SOORT WERK`,`BANEN`]},es:{title:`LLEGADAS`,open:`ABIERTOS`,cols:[`TIPO`,`EMPLEOS`]},ht:{title:`ARIVE`,open:`OUVÈ`,cols:[`KALITE`,`TRAVAY`]},fr:{title:`ARRIVÉES`,open:`EN COURS`,cols:[`DOMAINE`,`OFFRES`]}},fh={sxm:`SXM TNCM`,sfg:`SFG TFFG`},ph={w:1024,h:608,top:140,row:57},mh=8,hh=`ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono","DejaVu Sans Mono",monospace`;function gh(){return[...document.querySelectorAll(`.house`)].slice(0,mh).map(e=>({name:(e.querySelector(`span:not(.pane)`)?.firstChild?.textContent||``).trim().toUpperCase(),n:(e.querySelector(`.flap`)?.textContent||``).trim()}))}function _h(e,t,n,r,i){let a=dh[i]||dh.en,{w:o,h:s,top:c,row:l}=ph;e.fillStyle=`#0b0f12`,e.fillRect(0,0,o,s),e.fillStyle=`#171d21`,e.fillRect(8,8,o-16,s-16),e.textBaseline=`alphabetic`,e.fillStyle=`#ffffff`,e.font=`800 62px Unbounded, `+hh,e.fillText(a.title,34,84,650),e.textAlign=`right`,e.fillStyle=`#ffc72c`,e.font=`700 34px ${hh}`,e.fillText(fh[r],o-34,47),e.fillStyle=`#d2dde4`,e.font=`600 30px ${hh}`,n&&e.fillText(n+` `+a.open,o-34,84),e.textAlign=`left`,e.fillStyle=`#ffc72c`,e.fillRect(34,102,o-68,4),e.fillStyle=`#d2dde4`,e.font=`700 28px Geist, sans-serif`,e.fillText(a.cols[0],36,134),e.textAlign=`right`,e.fillText(a.cols[1],o-36,134),t.forEach((t,n)=>{let r=c+n*l;e.fillStyle=n%2?`#202a31`:`#2b353b`,e.fillRect(22,r,o-44,l-3),e.textAlign=`left`,e.fillStyle=`#ffffff`,e.font=`700 42px Geist, sans-serif`,e.fillText(t.name,36,r+42,820),e.textAlign=`right`,e.fillStyle=`#ffc72c`,e.font=`700 44px ${hh}`,e.fillText(t.n,o-36,r+43)}),e.textAlign=`left`}function vh(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=ph.w,o.height=ph.h;let s=o.getContext(`2d`),c=gh(),l=document.querySelector(`.cine`)?.dataset.open||``;_h(s,c,l,i,a);let u=e(new le(o));u.colorSpace=vt,u.anisotropy=4,Promise.all([document.fonts?.load(`800 62px Unbounded`),document.fonts?.load(`700 42px Geist`)]).then(()=>{_h(s,c,l,i,a),u.needsUpdate=!0},()=>{});let d=document.createElement(`canvas`);d.width=1024,d.height=96;let f=d.getContext(`2d`),p=i===`sfg`,m=()=>{f.clearRect(0,0,1024,96),f.fillStyle=p?`#ffffff`:`#0a1422`,f.fillRect(0,0,1024,96),f.fillStyle=p?`#a32f22`:`#ffffff`,f.textAlign=`center`,f.textBaseline=`middle`,f.font=`800 42px Unbounded, `+hh,f.fillText(p?`GRAND CASE L'ESPÉRANCE`:`PRINCESS JULIANA AIRPORT`,512,50,980)};m();let h=e(new le(d));h.colorSpace=vt,h.anisotropy=4,document.fonts?.load(`800 42px Unbounded`).then(()=>{m(),h.needsUpdate=!0},()=>{});let g=uh,_=[],v=[],y=[],b=r/2,S=(e,t)=>{for(let[n,r]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])_.push(...e(n,r)),v.push(n,r),y.push(t)},T=-4.7,E=p?15.6:16.3;S((e,t)=>[T+36*t,.5,-b-12+(r+24)*e],2),S((e,t)=>[T,.5+(E-.5)*t,b-r*e],1);for(let e=-b;e<=b+.1;e+=r/Math.round(r/(p?5.2:13))){let t=p?.11:.22,n=p?-1.6:-1.2;S((r,i)=>[n,.5+(E-.5)*i,e+t-2*t*r],4)}p?(S((e,t)=>[-.4-6.4*t,E+3.6*t,b+1-(r+2)*e],3),S((e,t)=>[-.4,E-.75+.75*t,b+1-(r+2)*e],6)):(S((e,t)=>[T+6.2*t,E,b-r*e],6),S((e,t)=>[1.5,E+1.5*t,b+.4-(r+.8)*e],3)),S((e,t)=>[-.9,3.2+1.5*t,8-16*e],5),S((e,t)=>[0,g.y-g.h/2-3+(g.h+6)*t,g.w/2+3-(g.w+6)*e],0);let D=e(new w);D.setAttribute(`position`,new yt(_,3)),D.setAttribute(`uv`,new yt(v,2)),D.setAttribute(`kind`,new yt(y,1));let O=[1-ph.top/ph.h,ph.row/ph.h],k=e(new ut({transparent:!0,depthWrite:!1,fog:!0,side:2,uniforms:{map:{value:u},signMap:{value:h},creole:{value:+!!p},lit:{value:0},flip:{value:0},fogColor:{value:new x},fogNear:{value:1},fogFar:{value:2e3},sunPx:n.sunPx,sunHaze:n.sunHaze},vertexShader:`attribute float kind; varying vec2 vUv; varying float vKind, vFogDepth; varying vec3 vP, vEye;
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
            float r = (${O[0].toFixed(4)} - st.y) / ${O[1].toFixed(4)};
            if (r > 0. && r < ${mh.toFixed(1)}) {
              float k = clamp(flip * ${10 .toFixed(1)} - floor(r), 0., 1.);
              float f = fract(r) - .5;
              if (abs(f) > .5 * k) st.y = ${O[0].toFixed(4)} - (floor(r) + .02) * ${O[1].toFixed(4)};
              else st.y = ${O[0].toFixed(4)} - (floor(r) + .5 + f / max(k, .001)) * ${O[1].toFixed(4)};
            }
            c = texture2D(map, st, -.4);
            c.rgb *= .35 + .75 * lit;
          } else {
            // The board stands off the wall: a tight shadow and a little warm spill.
            c = vec4(.05, .025, .02, .55 * exp(-2.4 * outD));
          }
        } else if (vKind < 1.5) {
          float storey = y < 7.6 ? 0. : 1.;
          float y0 = storey > .5 ? 7.9 : .5, y1 = storey > .5 ? ${E.toFixed(1)} : 7.3;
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
          float out_ = vP.x - ${T.toFixed(1)};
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
      }`})),A=new C(D,k);A.frustumCulled=!1;let j=e(Xe(14,16)),M=e(new Xt(j,e(new N({vertexColors:!0,side:2})),6)),P=new We;return[[2,13.9,1.32],[2,-14.2,1.4],[4.5,16,1.15],[1,-18.5,1.3],[1.5,25,1.6],[3,-28,1.5]].forEach(([e,t,n],r)=>{P.position.set(e,.5,t),P.rotation.set(0,r*2.2,0),P.scale.setScalar(n),P.updateMatrix(),M.setMatrixAt(r,P.matrix)}),M.frustumCulled=!1,A.add(M),A}var yh=96,bh=`attribute vec4 at; attribute float dry; uniform float clock, level; uniform vec2 size; uniform vec4 strip, rect; uniform sampler2D groundMap;
  varying vec3 vCol;
  void main(){
    float cs = dot(cameraPosition.xz - strip.xy, strip.zw), s = at.x + ${yh}. * floor((cs - at.x) / ${yh}. + .5);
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
  }`.replace(`attribute float dry;`,`attribute float dry; attribute vec2 side;`),xh=`varying vec3 vCol;
  void main(){
    gl_FragColor = vec4(vCol * vec3(1.35, 1.25, 1.05), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Sh(e,t,n,r){let a=e=>{let t=Math.sin(e*12.9898+4.7)*43758.5453;return t-Math.floor(t)},o=[],s=[],c=[],l=(e,t,n,r,i)=>{o.push(e,t,n),s.push(-Math.sin(r)*i,Math.cos(r)*i)};for(let e=0;e<11;e++){let t=e*2.4,n=.5*a(e+.5)**.5,r=.06+.2*a(e+9),i=.2+.26*a(e+17),s=Math.cos(t)*n,u=Math.sin(t)*n,d=o.length/3,f=Math.cos(t*1.7)*r,p=Math.sin(t*1.7)*r;l(s,0,u,t,-.009),l(s,0,u,t,.009),l(s+f*.35,i*.6,u+p*.35,t,-.007),l(s+f*.35,i*.6,u+p*.35,t,.007),l(s+f,i,u+p,t,0),c.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}let u=[],d=[];for(let e=0;e<6500;e++){let n=yh*a(e+6e3),r=t.width/2+5.6+24*a(e+3e3)**1.4,i=(a(e+.3)>.5?1:-1)*r,o=Math.sin(n*Math.PI/12+i*.31)*Math.cos(i*.23+n*Math.PI/24);u.push(n,i,.55+.5*a(e+2e3)+.25*o,a(e+1e3)*6.28),d.push(Math.min(1,Math.max(0,.5-.35*o+.7*(a(e+4e3)-.5))))}let f=e(new Ht),p=n.airport.ground;f.setAttribute(`position`,new yt(o,3)),f.setAttribute(`side`,new yt(s,2)),f.setIndex(c),f.setAttribute(`at`,new G(new Float32Array(u),4)),f.setAttribute(`dry`,new G(new Float32Array(d),1));let m=new C(f,e(new ut({vertexShader:bh,fragmentShader:xh,side:2,uniforms:{clock:r,groundMap:{value:n.groundMap},level:{value:n.airport.runway.elevation},size:{value:new i(t.length,t.width)},strip:{value:new F(...t.a,...t.d)},rect:{value:new F(p.x0,p.z0,p.x1-p.x0,p.z1-p.z0)}}})));return m.frustumCulled=!1,m.name=`grass`,m}var Ch={size:[1024,1152],cells:{frond:[0,0,512,128],frondB:[512,0,512,128],broadleaf:[0,128,256,256],seagrape:[256,128,256,256],flamboyant:[512,128,256,256],scrub:[768,128,256,256],mangrove:[0,384,256,256],umbrella:[256,384,256,256],bougain:[512,384,256,256],bb_bougain:[768,384,256,256],bb_palm:[0,640,256,256],bb_broadleaf:[256,640,256,256],bb_seagrape:[512,640,256,256],bb_flamboyant:[768,640,256,256],bb_scrub:[0,896,256,256],bb_mangrove:[256,896,256,256],bb_umbrella:[512,896,256,256],bb_royal:[768,896,256,256]}},wh=e=>new URL(Object.assign({"./tex/bark-n.webp":fa,"./tex/bark.webp":pa,"./tex/cumulus.webp":ma,"./tex/detail.webp":ha,"./tex/env.webp":ga,"./tex/facade-m.webp":_a,"./tex/facade-n.webp":va,"./tex/facade.webp":ya,"./tex/sand.webp":ba,"./tex/sky.webp":xa,"./tex/veg.webp":Sa,"./tex/water.webp":Ca})[`./tex/${e}.webp`],import.meta.url).href,[Th,Eh]=Ch.size,Dh=e=>{let[t,n,r,i]=Ch.cells[e];return new F(t/Th,n/Eh,r/Th,i/Eh)},Oh=[`palm`,`seagrape`,`broadleaf`,`flamboyant`,`scrub`,`mangrove`,`royal`,`umbrella`,`bougain`],kh=[[0,0,7.2,.3],[2.8,1.7,.9,.18],[4.8,4.2,4.2,.3],[6.2,2.6,4.6,.34],[1.5,.9,.1,.1],[3,1.8,1.3,.2],[0,0,13,.3],[7.6,2,4.4,.42],[1.7,1.3,.3,.1]],Ah=[11,6.8,12.5,14,3.6,6.8,17,17,4],jh=[[50,230,1500],[60,220,700],[75,330,1700],[75,330,1700],[50,180,600],[60,220,900]],Mh=[6,4,7.5,9,2.5,4.5],Nh=.12;function Ph(e){let t=u(e);for(let t of e)t.dispose();return t}function Fh(e,t,n,r,i,a,o,s){let c=new w,l=e.length/3;c.setAttribute(`position`,new yt(e,3)),c.setAttribute(`normal`,new yt(t,3)),c.setAttribute(`uv`,new yt(n,2));let u=e=>Float32Array.from({length:l},(t,n)=>typeof e==`function`?e(n):e);return c.setAttribute(`part`,new yt(u(i),1)),c.setAttribute(`along`,new yt(u(a),1)),c.setAttribute(`tip`,new yt(u(o),1)),c.setAttribute(`shade`,new yt(u(s),1)),r&&c.setIndex(r),c}function Ih(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[];for(let l=0;l<e;l++){let u=l/(e-1),d=(n+(r-n)*u)*(1+.5*Math.max(0,1-u*9)**2);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2;a.push(Math.cos(n)*d,0,Math.sin(n)*d),o.push(Math.cos(n),0,Math.sin(n)),s.push(e/t*.6,u*i/1.6),c.push(u)}}for(let n=0;n<e-1;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+1,a=r+t+1,o=a+1;l.push(r,a,i,i,a,o)}return Fh(a,o,s,l,0,e=>c[e],0,e=>.45+.55*c[e])}function Lh(e,t,n,r,i,a,o,s,c=1){let[l,u,d,f]=(({x:e,y:t,z:n,w:r})=>[e,t,n,r])(Dh(s)),p=[],m=[],h=[],g=Math.cos(e),_=Math.sin(e);for(let e=0;e<=a;e++){let s=e/a,h=t*s,v=.3+n*Math.sin(s*Math.PI*.85)-r*s*s;for(let e of o?[-1,0,1]:[-1,1]){let t=e*i/2*(.18+.82*Math.sin(Math.PI*s)**.65)*(1.12-.32*s),n=Math.abs(t)*(.23+.55*s);p.push(g*h-_*t,v-n,_*h+g*t),m.push(l+d*Math.min(1,s*c),u+f*(e*.5+.5))}}let v=o?3:2;for(let e=0;e<a;e++)for(let t=0;t<v-1;t++){let n=e*v+t,r=n+1,i=n+v,a=i+1;h.push(n,i,r,r,i,a)}let y=Fh(p,p.map(()=>0),m,h,1,1,0,0),b=p.length/3;y.setAttribute(`tip`,new yt(Float32Array.from({length:b},(e,t)=>Math.floor(t/v)/a),1)),y.setAttribute(`shade`,new yt(Float32Array.from({length:b},(e,t)=>.55+.45*Math.floor(t/v)/a),1)),y.computeVertexNormals();let x=y.attributes.normal;for(let e=0;e<x.count;e++){let t=x.getY(e)<0?-.55:.55,n=x.getX(e)*t,r=x.getY(e)*t,i=x.getZ(e)*t,a=Math.hypot(n,r+.65,i);x.setXYZ(e,n/a,(r+.65)/a,i/a)}return y}function Rh(e){let t=[],n=(e,t)=>Array.from({length:e},(n,r)=>t(r/e,r));if(e===0){t.push(Ih(7,6,.235,.128,7.2)),n(18,(e,n)=>{let r=n*.618%1;t.push(Lh(e*Math.PI*2+n%3*.18,3+2.4*r,2.1-1.2*r,.8+2.6*r,1.85,4,!0,n%2?`frondB`:`frond`))});let e=new Nt(.17,0);for(let n=0;n<5;n++){let r=e.clone(),i=n/5*Math.PI*2,a=r.attributes.position.count;r.translate(Math.cos(i)*.3,-.2-n%2*.12,Math.sin(i)*.3),r.setAttribute(`uv`,new yt(new Float32Array(a*2),2));for(let[e,t]of[[`part`,2],[`along`,1],[`tip`,0],[`shade`,.6]])r.setAttribute(e,new yt(new Float32Array(a).fill(t),1));t.push(r)}}else t.push(Ih(3,4,.235,.128,7.2)),n(9,(e,n)=>{let r=n*.618%1;t.push(Lh(e*Math.PI*2,3.2+2*r,1.6-.8*r,.9+2.2*r,2.2,2,!1,n%2?`frondB`:`frond`))});return Ph(t.map(e=>e.index?e.toNonIndexed():e))}function zh(e){let t=3,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[Ih(2,4,1,.75,4)];if(!e)for(let e=0;e<3;e++){let t=Ih(2,3,.49,.14,2),{position:n,part:i}=t.attributes;for(let t=0;t<n.count;t++)i.setX(t,-1),n.setY(t,e*2.094);r.push(t)}let i=e?17:24,a=[],o=[],s=[],c=[];for(let t=0;t<i;t++){if(e){let e=1-(t+.5)/i*1.55,r=t*2.39996,l=Math.sqrt(1-e*e),u=1.02+n()*.3,d=[l*Math.cos(r),e,l*Math.sin(r)],f=[d[0]+(n()-.5)*.9,d[1]+.25+(n()-.5)*.7,d[2]+(n()-.5)*.9],p=Math.hypot(...f),m=f.map(e=>e/p),h=Math.hypot(m[0],m[2])||1,g=[-m[2]/h,0,m[0]/h],_=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]].map(e=>h?e:0),v=_[1]<0?-1:1,y=.5+.12*n();for(let[e,t]of[[0,0],[1,0],[0,1],[1,1]]){let n=[0,1,2].map(n=>d[n]*y+(g[n]*(e-.5)+_[n]*v*(t-.5))*u),r=Math.hypot(...n)||1;a.push(...n),o.push(n[0]/r,n[1]/r,n[2]/r),s.push(e,1-t),c.push(.42+.58*Math.min(1,Math.max(0,(n[1]+.75)/1.5)))}continue}let r=t<3,l=t%3,u=l*2.094+(n()-.5)*1.4,d=r?0:(t%2?-.36:.32)+n()*.36-l*.12,f=r?-.35+t*.4:.68*d,p=r?.09:.31+.21*n(),m=[Math.cos(u)*p,f,Math.sin(u)*p],h=u+n()-.5,g=r?.16:.35+n()*.95,_=.92*(r?1.28:.9+n()*.24),v=[-Math.sin(h),0,Math.cos(h)],y=[-Math.sin(g)*Math.cos(h),Math.cos(g),-Math.sin(g)*Math.sin(h)],b=[Math.cos(h)*Math.cos(g),Math.sin(g),Math.sin(h)*Math.cos(g)];for(let[e,t]of[[0,0],[1,0],[0,1],[1,1]]){let n=e===t?-.22:.11,r=[0,1,2].map(r=>m[r]+(v[r]*(e-.5)+y[r]*(t-.5)+b[r]*n)*_),i=Math.hypot(...r)||1;a.push(...r),o.push(r[0]/i,r[1]/i,r[2]/i),s.push(e,1-t),c.push(.5+.5*Math.min(1,Math.max(0,(r[1]+.8)/1.6)))}}let l=[];for(let e=0;e<i;e++)l.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2);return r.push(Fh(a,o,s,l,1,1,e=>1,e=>c[e])),Ph(r.map(e=>e.index?e.toNonIndexed():e))}function Bh(){return Fh([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,1,1,0,0,1,0],[0,1,2,1,3,2],3,1,0,1)}var Vh=`
  #ifdef PATCH
  ${qe} varying float vSun;
  #endif
  attribute vec4 iA, iB;                // x, y, z, scale; yaw, species, seed, fade (negative = the incoming half of a dissolve)
  attribute float part, along, tip, shade;
  uniform bool layered; uniform float clock; uniform vec3 eye; uniform vec4 shape[9]; uniform float board[9]; uniform vec4 cellB[9], cellA[9];
  #ifdef DEPTH
  uniform vec4 window;                  // the shadow window: x, z of its centre and the radius that holds it
  #endif
  uniform vec2 span;                    // Fly mode's patches: metres where cards give way to billboards, and where trees end
  varying vec2 vUv; varying vec3 vN, vWorld; varying float vPart, vFade, vShade, vSeed, vSp; varying float vFogDepth;
  void main(){
    float seed = iB.z, sc = iA.w * mix(.86, 1.18, fract(seed * 5.7)), phase = seed * 6.2832, sunk = iB.w;
    int sp = int(iB.y + .5);
    vSp = iB.y; vSeed = seed; vFade = iB.w; vPart = part; vShade = shade; vUv = uv;
    #ifdef PATCH
    // A patch is planted once and never touched again: its level of detail is decided here, not on the processor.
    float away = distance(iA.xyz, eye), left = clamp((span.x * 1.04 - away) / (span.x * .08), 0., 1.);
    bool gone;
    if (part > 2.5) { vFade = left > 0. ? -left : 1.; sc *= 1. - smoothstep(span.y * .7, span.y, away); gone = left >= 1. || away > span.y; }
    else { vFade = left; gone = left <= 0.; }
    if (gone) { gl_Position = vec4(2., 2., 2., 1.); return; }
    #endif
    // The gust reaches neighbouring trunks in sequence. Individual fronds answer faster.
    float gust = .68 + .32 * sin(clock * .62 + iA.x * .074 + iA.z * .046);
    float sway = (sin(clock * 1.15 + phase) * .6 + sin(clock * 1.93 + phase * 1.7) * .4) * gust;
    vec2 wind = vec2(-.85, -.53);        // the trades blow from the east north east
    mat2 R = mat2(cos(iB.x), sin(iB.x), -sin(iB.x), cos(iB.x));
    vec3 local, n = normal, world;
    if (part > 2.5) {
      // billboard: a square on its foot that turns about the vertical toward the camera
      float s = board[sp] * sc;
      vec3 base = iA.xyz; vec2 f = normalize(eye.xz - base.xz + 1e-4); vec3 right = vec3(f.y, 0., -f.x);
      world = base + right * (position.x + (seed - .5) * position.y * (sp == 6 ? .02 : .26)) * s
                   + vec3(0., position.y * s * (.88 + seed * .21), 0.);
      vec4 c = cellB[sp]; vUv = c.xy + uv * c.zw;
      #ifdef PATCH
      if (sp > 0 && sp != 6) {
        // Seen from above, the card leans back toward the eye about the middle of its crown, so a tree stays round and not a flat oval.
        vec3 to = normalize(eye - base), up = normalize(vec3(0., 1., 0.) - to * to.y);
        float high = s * (.88 + seed * .21);
        world = mix(world, base + vec3(0., .58 * high, 0.) + right * position.x * s + up * (position.y - .58) * high, smoothstep(.12, .4, to.y));
      }
      if (sp > 0 && sp != 6) world.y -= s * .3 * sunk;  // in the forest the crowns close into one canopy instead of standing on stems
      // The card is lit as the round crown it stands for: its sides and foot turn away from the light.
      n = normalize(vec3(f.x, 0., f.y) * .55 + right * position.x * 1.5 + vec3(0., position.y * 1.5 - .35, 0.));
      vShade = mix(.5, 1., smoothstep(.1, .85, position.y));
      #else
      n = vec3(f.x, .3, f.y);
      vShade = mix(.8, 1., position.y);
      #endif
    } else {
    #ifdef PALM
      float Hs = 7.2 * mix(.66, 1.36, fract(seed * 7.13)); int v = int(floor(seed * 3.));
      vec3 bp = v == 0 ? vec3(.9, 1.8, 0.) : v == 1 ? vec3(2.5, 1.5, 0.) : vec3(1.5, 2.2, .5);  // lean, curve, wiggle
      #ifdef PATCH
      if (sp == 6) { Hs = 11. + 5. * fract(seed * 7.13); bp = vec3(.12, 1.5, 0.); }  // a royal palm stands as straight as a column
      #endif
      float t = part < .5 ? along : 1.;
      local = part < .5 ? vec3(position.x, along * Hs, position.z) * (sp == 6 ? vec3(1.3, 1., 1.3) : vec3(1.)) : position * (sp == 6 ? vec3(.86, .74, .86) : vec3(1.)) + vec3(0., Hs, 0.);
      local.x += bp.x * pow(t, bp.y); local.z += bp.z * sin(t * 5.) * t;
      local.y -= bp.x * pow(t, bp.y) * .12 * t;
      float flutter = tip * tip;
      local += vec3(sin(clock * 3.1 + phase + position.x * 1.7) * .1, sin(clock * 2.3 + phase * 2. + position.z * 1.3) * .18, sin(clock * 2.7 + phase + position.y) * .1) * flutter * gust;
      world = vec3((R * local.xz).x, local.y, (R * local.xz).y);
      n = vec3((R * n.xz).x, n.y, (R * n.xz).y);
      world.xz += wind * sway * (.28 * t * t * Hs / 7.2 + .12 * flutter);
      world = iA.xyz + vec3(0., -.25, 0.) + world * sc;
    #else
      vec4 sh = shape[sp];
      // Sea grape and buttonwood-like scrub branch low. Flamboyants spread horizontally.
      float age = fract(seed*7.13);
      if (sp == 1 || sp == 4) sh.yz *= vec2(.72+.53*age,.43+.55*age);
      if (sp == 3) sh.xy *= vec2(1.13,.83);
      if (sp == 2) sh.z *= .65+.62*age;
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
      world.xz += wind * sway * .065 * sh.y * (part < .5 ? along*along : 1.);
      world = iA.xyz + vec3(0., -.15, 0.) + world * sc;
      #ifdef PATCH
      world.y -= sh.z * .8 * sunk * sc;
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
  }`,Hh=`
  uniform sampler2D atlas; varying vec2 vUv; varying float vPart, vFade;
  void main(){
    if (vFade < .999) {
      float b = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      if (vFade > 0. ? b > vFade : b < -vFade) discard;
    }
    if ((vPart > .5 && vPart < 1.5 || vPart > 2.5) && texture2D(atlas, vUv).a < .42) discard;
    gl_FragColor = vec4(1.);
  }`,Uh=`
  uniform sampler2D atlas, bark, barkN; uniform float canopy; uniform vec3 eye, keyDir, keyCol, ambCol, gndCol, sunDir; uniform float clock;
  uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }
  varying vec2 vUv; varying vec3 vN, vWorld; varying float vPart, vFade, vShade, vSeed, vSp;
  #include <fog_pars_fragment>
  #ifdef PATCH
  varying float vSun;
  #endif
  void main(){
    if (vFade < .999) {
      float b = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      if (vFade > 0. ? b > vFade : b < -vFade) discard;
    }
    vec3 N = normalize(vN), albedo; float thin = 1., sits = max(canopy, smoothstep(90., 420., vFogDepth));
    if (vPart < .5) {
      albedo = texture2D(bark, vUv).rgb;
      vec3 bn = texture2D(barkN, vUv).xyz * 2. - 1., T = normalize(vec3(-N.z, 0., N.x + 1e-4));
      N = normalize(N + T * bn.x * .8 + vec3(0., 1., 0.) * bn.y * .8);
      albedo *= vec3(.8, .78, .74);
      #ifdef PATCH
      if (vSp > 5.5 && vSp < 6.5) albedo = mix(vec3(.42, .4, .36) * (.8 + albedo), vec3(.2, .33, .09), smoothstep(.88, .9, vShade));  // pale and smooth, with a green shaft under the crown
      #endif
      thin = 0.;
    } else if (vPart < 2.5 && vPart > 1.5) { albedo = vec3(.3, .22, .1); thin = 0.; }
    else {
      vec4 c = texture2D(atlas, vUv);
      float cut = .42;
      #ifdef PATCH
      // A spray of leaves seen from its edge is a plank: it thins out as it turns away from the eye.
      #ifdef PALM
      const float edge = .5;  // a frond is feathers on a rib: it may stay when seen from its side
      #else
      const float edge = 1.01;
      #endif
      if (vPart < 1.5) cut = mix(edge, .42, smoothstep(.12, .42, abs(dot(normalize(cross(dFdx(vWorld), dFdy(vWorld))), normalize(vWorld - eye)))));
      #endif
      if (c.a < cut) discard;
      // Island foliage is olive, not lime. From the air, and far off, it also has to sit in the photographed canopy (sits = 1).
      albedo = mix(c.rgb, vec3(dot(c.rgb, vec3(.35, .55, .1))) * vec3(1.02, 1.06, .74), mix(.3, .42, sits)) * mix(.92, .5, sits);
      float petal = smoothstep(.02, .16, c.r - c.g);  // blossom keeps its own colour
      albedo = mix(albedo, c.rgb * .85, petal);
      float k = fract(vSeed * 13.7);
      albedo *= mix(vec3(.9, .96, .86), vec3(1.1, 1.04, .92), k);  // each tree a little different
      #ifndef PATCH
      // Russet young leaves above the green canopy of mature sea grapes.
      if (vSp == 1.) albedo *= mix(vec3(.84,1.05,.89),vec3(1.7,.76,.54),smoothstep(.69,.98,k*vShade));
      #endif
      #ifdef PATCH
      albedo *= mix(vec3(.72, .84, .7), vec3(1.5, 1.32, 1.05), fract(vSeed * 91.3));
      #endif
    }
    vec3 sunlight = keyCol;
    #ifdef PATCH
    sunlight *= vSun;
    #endif
    vec3 L = normalize(keyDir), V = normalize(vWorld - eye);
    float ndl = dot(N, L);
    float front = max(ndl, 0.) * (1. - .35 * thin) + .35 * thin * (ndl * .5 + .5), back = max(-ndl, 0.) * thin;
    float behind = pow(max(dot(V, normalize(sunDir)), 0.), 3.) * thin;  // the sun itself behind the leaf, seen from the camera
    vec3 amb = mix(gndCol, ambCol, N.y * .5 + .5);
    float sh = vShade * vShade;
    vec3 lit = albedo * (amb * sh + sunlight * .3183 * front * mix(.55, 1., vShade))
             + albedo * vec3(1., .9, .45) * sunlight * .3183 * (back * .6 + behind * mix(1.6, .8, sits)) * vShade;
    #ifndef PATCH
    // glints: the odd leaf catching the sun straight back at the camera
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
    ${He}
  }`,Wh=(e,t)=>Promise.all([Kt(`trees_${e}.bin`,t),...[`veg`,`bark`,`bark-n`].map(e=>zt(`${e}.webp`,wh(e),t))]);async function Gh(e,n,r,a,o,s,c,l=Wh(n,c)){let u={value:0},[d,f,p,m]=await l;for(let t of[f,p,m])t.anisotropy=4,e(t);f.colorSpace=p.colorSpace=vt,p.wrapS=p.wrapT=m.wrapS=m.wrapT=t;let h=d.byteLength/12,g=h,_=new Float32Array(g),v=new Float32Array(g),y=new Float32Array(g),b=new Uint8Array(g),S=new Float32Array(g),w=new Float32Array(g),T=new Float32Array(g),E=[],{x0:D,x1:O,z0:k,z1:A}=r.airport.ground,j=new DataView(d);for(let e=0;e<h;e++)_[e]=j.getFloat32(e*12,!0),y[e]=j.getFloat32(e*12+4,!0),b[e]=j.getUint8(e*12+8),w[e]=.8+j.getUint8(e*12+9)/255*.5,S[e]=j.getUint8(e*12+10)/255*6.2832,T[e]=j.getUint8(e*12+11)/255,v[e]=a(_[e],y[e]),_[e]>D&&_[e]<O&&y[e]>k&&y[e]<A&&E.push(e);let M={...qt.clone(X.fog),...o,atlas:{value:f},bark:{value:p},barkN:{value:m},layered:{value:!1},clock:s,canopy:u,span:{value:new i(150,800)},eye:{value:new J},keyDir:{value:new J(.5,.8,.35)},keyCol:{value:new x(1,.8,.6)},ambCol:{value:new x(.5,.55,.6)},gndCol:o.gndCol??{value:new x(.3,.25,.18)},shape:{value:kh.map(e=>new F(...e))},board:{value:Ah},cellA:{value:Oh.map(e=>Dh(e===`palm`||e===`royal`?`frond`:e))},cellB:{value:Oh.map(e=>Dh(`bb_`+e))}},N=t=>e(new ut({uniforms:M,vertexShader:Vh,fragmentShader:Uh,side:2,fog:!0,defines:t})),P=N({PALM:1}),ee=N({}),te={value:new F},ne=t=>e(new ut({uniforms:{...M,window:te},vertexShader:Vh,fragmentShader:Hh,defines:{...t,DEPTH:1}})),re=ne({PALM:1}),ie=ne({}),I=[],L=(t,n,r,i)=>{let a=new Ht;a.index=t.index;for(let e of Object.keys(t.attributes))a.setAttribute(e,t.attributes[e]);let o=new G(new Float32Array(g*4),4).setUsage(Ft),s=new G(new Float32Array(g*4),4).setUsage(Ft);a.setAttribute(`iA`,o),a.setAttribute(`iB`,s),a.instanceCount=0,e(a);let c=new C(a,n);c.name=r,c.frustumCulled=!1,i<2&&(c.castShadow=!0,c.customDepthMaterial=n===P?re:ie);let l={mesh:c,g:a,A:o,B:s,n:0,tris:(t.index?t.index.count:t.attributes.position.count)/3};return I.push(l),l},ae=[Rh(0),Rh(1),Bh()].map((e,t)=>L(e,P,`palm${t}`,t)),oe=[zh(0),zh(1),Bh()].map((e,t)=>L(e,ee,`tree${t}`,t)),R=new dt,se=new xe;new Y;let z=M.eye.value,ce={total:h,drawn:0};function B(e,t,{light:n,dir:r,fog:i,focus:a,extent:o}){M.layered.value=t>0,z.setFromMatrixPosition(e.matrixWorld),R.setFromProjectionMatrix(se.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),M.keyDir.value.copy(r),te.value.set(a.x,a.z,o*1.6,0),M.keyCol.value.copy(n.color).multiplyScalar(n.intensity),M.ambCol.value.copy(i).multiplyScalar(.62);let s=[.62,.85,1][t],c=t?h:Math.floor(h*.6);for(let e of I)e.n=0;let l=R.planes,d=u.value,f=d?E.length:c;for(let e=0;e<f;e++){let t=d?E[e]:e;if(t>=c)break;let n=b[t],r=jh[n],i=_[t]-z.x,a=v[t]-z.y,o=y[t]-z.z,u=r[2]*s,f=Math.sqrt(i*i+a*a+o*o);if(f>u)continue;let p=Mh[n]*w[t],m=!0;for(let e=0;e<6;e++)if(l[e].normal.x*_[t]+l[e].normal.y*(v[t]+p*.5)+l[e].normal.z*y[t]+l[e].constant<-p){m=!1;break}if(!m)continue;let h=n?oe:ae,g=r[0]*s,x=r[1]*s,C=(e,r)=>{let i=h[e],a=i.n++*4;i.A.array[a]=_[t],i.A.array[a+1]=v[t],i.A.array[a+2]=y[t],i.A.array[a+3]=w[t],i.B.array[a]=S[t],i.B.array[a+1]=n,i.B.array[a+2]=T[t],i.B.array[a+3]=r},D=(e,t,n)=>Math.min(1,Math.max(.001,(e-t)/(n-t))),O=e=>D(e*1.12-f,0,e*2*Nh);f<g*1.12&&C(0,f<g*.88?1:O(g)),f>g*.88&&f<x*1.12&&C(1,f<g*1.12?-O(g):f<x*.88?1:O(x)),f>x*.88&&C(2,f<x*1.12?-O(x):f<u*.88?1:D(u-f,0,u*.12))}ce.drawn=0;for(let e of I){e.g.instanceCount=e.n,e.mesh.visible=e.n>0,ce.drawn+=e.n*e.tris;for(let t of[e.A,e.B])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}}let V=N({PALM:1,PATCH:1}),le=N({PATCH:1});function ue(t){let n=(t,n)=>{let r=e(new Ht),i=new C(r,n);r.index=t.index;for(let e of[`position`,`normal`,`uv`,`part`,`along`,`tip`,`shade`])r.setAttribute(e,t.attributes[e]);return i.frustumCulled=i.matrixAutoUpdate=i.visible=!1,i},r=()=>[0,1].map(()=>new G(new Float32Array(t*4),4)),i=r(),a=r(),o=n(oe[2].g,le),s=n(ae[1].g,V),c=n(oe[1].g,le);for(let[e,[t,n]]of[[o,i],[s,i],[c,a]])e.geometry.setAttribute(`iA`,t),e.geometry.setAttribute(`iB`,n);let l=0,u=0;return{meshes:[o,s,c],fill(e){let n=e=>e[5]%6>0;e.sort((e,t)=>n(e)-n(t)),l=Math.min(e.length,t),u=0;for(let t=0;t<l;t++){let[n,r,a,o,s,c,l,d]=e[t];i[0].array.set([n,r,a,o],t*4),i[1].array.set([s,c,l,d],t*4),c%6==0&&u++}a[0].array.set(i[0].array.subarray(u*4,l*4)),a[1].array.set(i[1].array.subarray(u*4,l*4));for(let e of[...i,...a])e.needsUpdate=!0;o.geometry.instanceCount=l,s.geometry.instanceCount=u,c.geometry.instanceCount=l-u},show(e,t){o.visible=e&&l>0,s.visible=e&&t&&u>0,c.visible=e&&t&&l>u}}}return{meshes:I.map(e=>e.mesh),update:B,canopy:u,patch:ue,span:M.span.value,stats:()=>({instances:h,trianglesNow:ce.drawn,X:_,Y:v,Z:y,SP:b})}}var Kh={grid:8,cell:128,gutter:2,cells:{W1:[0,3.2,3.2],W2:[1,3.2,3.2],W3:[2,3.2,3.2],W4:[3,3.2,3.2],SHOP:[4,3.2,3.2],BLANK:[5,3.2,3.2],CRE1:[6,3.2,3.2],CRE2:[7,3.2,3.2],CRE3:[8,3.2,3.2],ARCADE:[9,3.2,3.2],LOGGIA:[10,3.2,3.2],STAIR:[11,3.2,3.2],RAIL:[12,3.2,1.1],TRIM:[13,1.6,1.6],GINGER:[14,1.6,.6],TILE:[15,2.4,2.4],TIN:[16,2.4,2.4],FLAT:[17,4,4],PLINTH:[18,3.2,1.6],DECK:[19,2.4,2.4],HANGAR:[20,3.2,3.2],GLASSWALL:[21,3.2,3.2],SEAM:[22,2.4,2.4],AWNING:[23,1.2,1.2]}},qh={sxm:{lanes:[[[-410.4,17.7],[-410.5,26.6],[-412.3,37.2],[-418.3,51.2],[-425.8,61.1],[-430.3,65.2],[-448.4,76.7]],[[-315.2,56.8],[-294.6,46.1],[-289.6,42.1],[-281.2,31.8],[-274.1,14.4],[-272.7,-3.1]],[[-272.7,-3.1],[-268.5,9.2],[-265.3,15],[-259.1,23],[-253.7,28.1],[-239.9,36.6],[-219.3,42.5]],[[-137.9,30.3],[-121.8,20],[-116.6,15.5],[-107.7,4.4],[-102,-8.9],[-99.9,-26.5]],[[-99.9,-26.5],[-92.3,-9.9],[-83.5,.3],[-76.8,5.6],[-68.8,9.9],[-59.5,13.3],[-43.3,16.1]],[[-1112,118],[-1002.1,149.9],[-985,153.3],[-968.3,154.4]],[[-482,-155.2],[-469.2,-153.9],[-456.7,-150.1],[-447,-142.2],[-438.5,-133],[-431.8,-119.4]],[[-422.3,-60.1],[-417.2,-50.4],[-411.5,-44.8],[-404,-40.9],[-392.4,-39],[-123,-80.3],[-90.2,-85],[-63,-87.6]],[[-232.9,-63.7],[-226.5,-66.2],[-220.8,-70.2],[-217.1,-75],[-214.5,-80.9],[-213.3,-90.8],[-219.9,-134.3],[-222,-141],[-230,-146.4],[-238,-148.6],[-248.3,-147.5],[-410.6,-123.1],[-424,-122],[-430.3,-125.2],[-438.5,-133]],[[-420.1,-176.2],[-427.8,-168.4],[-432.1,-160.2],[-434.4,-150],[-435,-139.9],[-414.7,-9.1]],[[-410.6,-123.1],[-416.5,-120.6],[-421.1,-116.4],[-424.7,-111.4],[-428.5,-99.5]],[[-213.3,-90.8],[-210.1,-84.3],[-205.2,-78.3],[-199.3,-73.8],[-191.6,-71],[-187.1,-70.3],[-182.2,-71]],[[-392.4,-39],[-399.5,-36.4],[-407.9,-29.2],[-412.7,-20.4],[-414.7,-9.1]],[[163.9,-97.8],[173.9,-29.8],[173.3,-24.9],[171.4,-20.7],[167.3,-16.4],[163.7,-14.8]],[[-800.8,66.3],[-804.8,57.3],[-814.4,47.6],[-824.1,43.1],[-834,41.4],[-840.1,41.5],[-1026.7,69.2],[-1047.2,74.9],[-1068.3,85.8],[-1105.3,113.4],[-1118.6,121.7],[-1125.8,129.4],[-1130.4,139.8],[-1131.5,144.6],[-1131,155.1],[-1126.6,166.2],[-1120.9,173.7],[-1109.7,180.6],[-1099,182.9],[-1089.6,181.6],[-1080.8,178.3],[-1070.5,169.5]],[[-279.4,-41.4],[-283.4,-47.8],[-288.4,-51.8],[-296.8,-54]],[[-106.3,-65.7],[-109.6,-73.7],[-114.3,-77.5],[-123,-80.3]],[[-106.3,-65.7],[-105.1,-71],[-102.2,-76.4],[-98.2,-80.6],[-90.2,-85]],[[-279.4,-41.4],[-274.1,-52.5],[-271.7,-55.2],[-266.9,-58]],[[-99.9,-26.5],[-106.3,-65.7]],[[-272.7,-3.1],[-279.4,-41.4]],[[-414.7,-9.1],[-410.4,17.7]],[[-410.4,17.7],[-406.5,30.2],[-400.2,39.6],[-394,46.5],[-387.4,51.9],[-378.5,57.1],[-372.1,59.2],[-352.7,62.4]],[[980.6,-136.8],[989.9,-139.7],[999.7,-145.5],[1091.3,-216.3],[1104,-215.1],[1113.5,-210.7],[1120.8,-205.2],[1129.2,-194.1],[1132.3,-184.5],[1132.7,-178],[1131.7,-167.5],[1128.8,-159],[1122.7,-150.4],[1113.6,-142.7],[1107.6,-139.1],[1099.5,-136.7],[1090.5,-136.5],[1083.9,-137.4],[1076.1,-140],[1069.1,-144.3],[1063.9,-149.3]],[[1043.7,-146.3],[1052,-144.9],[1056.8,-140.5],[1119.2,-63.9]],[[980.6,-136.8],[985.6,-134.7],[989.3,-130.7],[993.3,-116.2],[1003.2,-48.1]],[[-435.3,-168],[-343.4,-219]],[[-840.9,135.3],[-825.8,129.1],[-813.8,119.3],[-808.4,112.5],[-802.4,101],[-799.6,88.5],[-798.8,78.9],[-800.8,66.3]],[[-798.8,78.9],[-794,91.1],[-787.5,100.7],[-782.6,105.7],[-767.1,115.9],[-747.6,121.4]],[[-800.8,66.3],[-803.1,49.1],[-802.8,38.8],[-800.5,29.1],[-797.1,22],[-792.8,15.3],[-787.5,9.8]],[[-840.1,41.5],[-829.1,37.8],[-814.6,30.1],[-799.2,19.4],[-787.5,9.8]],[[-787.5,9.8],[-672.7,-85.5],[-626,-122.8],[-615.7,-129.7],[-595.4,-138.6],[-464.7,-157.4],[-450.5,-160.2],[-435.3,-168]],[[173.9,-29.8],[176.1,-24.9],[179.6,-21.3],[184.1,-18.8],[190.7,-18.8]],[[1129.6,-138.6],[1156.3,-112],[1165.9,-100.3],[1173.8,-87.7],[1177.6,-84.7],[1182.7,-83.8],[1249.1,-93.8],[1257.7,-94.2],[1262.2,-91.5],[1264.1,-88.2],[1267.9,-66.7]],[[1239.4,-62.5],[1236.4,-83.5],[1233.8,-87.5],[1227.9,-90.6]],[[1211.1,-58.3],[1207.8,-79.8],[1204.9,-84.2],[1199.4,-86.3]]],stands:{A1:[[-549.3,-145.3],[-566.1,-274.4]],A2:[[-476.6,-155.9],[-493.7,-285.7]],A3:[[-435,-139.9],[-437.5,-158.7],[-435.5,-171.9],[-413.6,-200.2],[-407.9,-213.3],[-405.4,-225.3],[-408.8,-240.7],[-415.1,-250.1],[-422.1,-297]],A4:[[-343.4,-219],[-333.3,-227],[-329.8,-237.4],[-329.8,-247],[-334.4,-257.2],[-340.4,-264.3],[-343.8,-266.8],[-350,-309.1]],B2:[[-637.4,-113.7],[-706.7,-203]],B3:[[-672.7,-85.5],[-739.6,-167.2]],B1:[[-615.7,-129.7],[-634.6,-235]],B5:[[-509.3,-151.2],[-500,-114.1],[-490.6,-52.2]],B4:[[-537.4,-44.7],[-553.2,-144.8]],C7:[[-357.7,-77.7],[-365.4,-129.9]],C8:[[-325.2,-82.6],[-333,-134.9]],C9:[[-292.1,-87.8],[-300.6,-140]],C10:[[-260.6,-92.3],[-268.2,-144.9]],C3:[[-270.2,-165.4],[-272.3,-178.4],[-270.8,-183],[-272.2,-185.6],[-276,-187.1],[-278.4,-186.4],[-280.7,-182.3],[-274.8,-144]],C5:[[-343.6,-180.6],[-336.8,-134.2]],C6:[[-370.1,-164.6],[-364.9,-130]],C4:[[-303.1,-160.6],[-305.4,-173.5],[-305.2,-179.2],[-307.8,-181.4],[-310.2,-181.5],[-312.2,-180.7],[-314.3,-177.5],[-306.7,-139]],C2:[[-238.1,-169.8],[-240.7,-189.2],[-243.2,-191.1],[-245.6,-191.2],[-247.8,-190.5],[-249.1,-188.8],[-242.9,-148.1]],C1:[[-222.1,-152.8],[-209.6,-170.3],[-210.1,-173.1],[-215.3,-175.2],[-235.9,-148]],C11:[[-168.7,-114.5],[-171,-123],[-173.4,-124.3],[-178.2,-122.1],[-178.6,-118.4],[-171.8,-72.6]],C12:[[-138.2,-118.7],[-138.5,-120.8],[-136.9,-124.9],[-137.3,-127.2],[-139.1,-128.3],[-140.8,-129.2],[-144.6,-128.4],[-146.9,-126.2],[-147.1,-124.1],[-139.7,-77.7]]},bridges:[[[-369.9,-318.3],[-367.2,-301],[-346.1,-283]],[[-444.4,-307.1],[-441.8,-287.7],[-418,-269.5]],[[-519.8,-295.7],[-516.8,-275.9],[-490.1,-258.5]],[[-586.2,-285.6],[-582.8,-263.9],[-562.8,-249]]]},sfg:{lanes:[[[6328.7,-6597],[6340.2,-6597.3],[6348.7,-6599.1],[6355.6,-6602.1],[6361.2,-6605.8],[6365.8,-6610.7],[6372,-6620.5]],[[6533.4,-6535.2],[6520.7,-6542.5],[6513.1,-6550.5],[6509.7,-6556.6],[6506.5,-6567.7],[6506.7,-6579.3]],[[6506.7,-6579.3],[6504.1,-6574],[6500,-6569.2],[6492.4,-6562.5],[6486.7,-6559.3],[6474,-6556.2],[6463,-6556.4]],[[6372,-6620.5],[6371.4,-6609.2],[6372.6,-6602.3],[6375,-6596.6],[6378,-6590.6],[6383.4,-6584.9],[6392.6,-6577.7]],[[6511.5,-6595.2],[6506.7,-6579.3]],[[6372,-6620.5],[6384.7,-6660.6],[6387,-6676.4],[6391.9,-6694.7]],[[6387,-6676.4],[6387.6,-6673.9],[6391.9,-6671.4],[6505.6,-6636.4],[6512.7,-6633.1],[6518.4,-6626.1],[6519,-6620.8],[6511.5,-6595.2]],[[6483.4,-6643.2],[6490.2,-6644],[6494.4,-6648.8],[6504.9,-6684],[6505.1,-6688.4],[6500.7,-6693.8],[6479,-6700.9],[6472.3,-6700.5],[6468,-6696.3],[6457.6,-6663.4],[6457.6,-6659],[6459.4,-6654.7],[6464.5,-6649]],[[6457.6,-6663.4],[6452.8,-6658.2],[6448,-6656.3],[6442.8,-6655.7]],[[6494.4,-6648.8],[6494.6,-6644.4],[6499.3,-6638.3]],[[6461.9,-6677.2],[6468.2,-6680.9],[6493.2,-6674.7],[6497.4,-6671.9],[6499.5,-6665.5]],[[6412.7,-6665],[6420.3,-6667.1],[6425.4,-6672.3],[6431.8,-6692.5]],[[6426.7,-6675.5],[6426.6,-6667.7],[6429.2,-6662.9],[6433.3,-6658.6]],[[6519,-6620.8],[6525.3,-6643.7],[6528.6,-6645.5],[6536.3,-6644.4],[6539.8,-6645.8],[6543,-6652.9],[6542,-6655.6],[6537.9,-6659.1],[6511.2,-6667.5],[6506.1,-6667.9],[6499.5,-6665.5]],[[6543,-6652.9],[6544.5,-6656.3],[6551.1,-6659.1],[6555.7,-6658.8],[6573.9,-6653.8],[6578.3,-6650.1],[6579.9,-6646.3],[6578.9,-6638.9],[6577.2,-6636.7],[6573.3,-6634.5],[6568.3,-6634.2],[6533.9,-6644.7]],[[6578.9,-6638.9],[6578.5,-6634.8],[6581.4,-6630.3],[6618,-6620.1]],[[6580,-6642.9],[6582.5,-6644.9],[6586.3,-6644.9],[6603.8,-6639.7],[6607.1,-6636.5],[6608,-6633.2]],[[6580,-6642.9],[6587.4,-6670.2],[6589,-6672.7],[6595.8,-6672.5],[6612.6,-6667.7],[6615,-6664],[6614.9,-6660.5],[6606.6,-6628],[6605.1,-6625.7],[6600.7,-6624.8]],[[6614.9,-6660.5],[6615.6,-6663.1],[6618.1,-6665.4],[6622.2,-6665.4],[6628.4,-6663.6]],[[6611.3,-6668.4],[6622.2,-6665.4]],[[6606.6,-6628],[6606.8,-6625.1],[6609.9,-6622.4]],[[6608,-6633.2],[6609.3,-6635.4],[6612.3,-6637],[6621.6,-6634.9]],[[6583.8,-6656.8],[6585.2,-6658.4],[6588.8,-6659.2],[6607.6,-6654.5],[6610.6,-6652.3],[6612,-6649]],[[6612,-6649],[6615.1,-6651.2],[6617.6,-6651.3],[6625,-6649.1]],[[6543.5,-6655],[6549,-6673.3],[6548.3,-6677.1],[6545.9,-6679.7],[6542.5,-6681.6],[6514.8,-6689.4],[6509.4,-6688.1],[6504.9,-6684]],[[6549,-6673.3],[6552,-6677.5],[6558.3,-6679.9],[6570.3,-6677.2],[6574.6,-6677.6],[6578.8,-6680.4],[6581.9,-6687.7],[6585.8,-6690.1],[6626.6,-6698.3],[6631,-6700.8],[6632.7,-6703],[6642.2,-6737.5],[6641,-6743.7],[6636.6,-6747.4],[6609.2,-6755.7],[6602.9,-6755.3],[6599.5,-6753.1],[6598.5,-6751.2],[6580.8,-6685.7]],[[6593.2,-6731.6],[6595.2,-6734.4],[6600,-6736.6],[6616.7,-6738.2]],[[6589,-6716.2],[6590.7,-6718.8],[6596.2,-6721.7],[6636.3,-6729.1],[6640.9,-6732.7]],[[6584.8,-6700.3],[6589.2,-6705.3],[6630.4,-6713.1],[6634.4,-6715.2],[6637,-6718.4]],[[6632.7,-6703],[6627.8,-6685.4],[6623.4,-6682.8],[6611.9,-6680.6]],[[6561.8,-6703.9],[6578.2,-6698.7],[6581.2,-6694.5],[6581.8,-6689.4]],[[6565.8,-6718.5],[6582.3,-6712.8],[6585.1,-6708.6],[6585.8,-6704.1]],[[6570,-6733.1],[6585.6,-6727.8],[6588.8,-6724.1],[6589.8,-6719.1]],[[6574,-6747.4],[6590.4,-6741.8],[6592.6,-6738.9],[6593.6,-6733.2]],[[6577.9,-6762.1],[6594.1,-6756.6],[6597.2,-6752],[6597.7,-6748.3]],[[6570.3,-6677.2],[6579.6,-6674.6],[6583.1,-6672.1],[6585.1,-6668.5],[6585.7,-6663.8]],[[6384.7,-6660.6],[6386.9,-6664],[6391,-6666.7],[6404.3,-6671.1],[6412.2,-6675.5],[6415.7,-6679.1],[6425,-6707.5]],[[6417.5,-6683.1],[6416,-6677.9],[6416.3,-6670.7],[6418.7,-6666.4],[6423.8,-6661.5]]],stands:{},bridges:[]}},Jh=`#f6f7f6`,Yh=`#a8b7c4`,Xh=`#204657`,Zh=`#273443`,Qh=`#ffcb42`,$h=[0,1,0],eg=[0,-1,0],tg=(e,t)=>Math.atan2(e[0]-t[0],t[1]-e[1]),ng=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function rg(e,t,n,r,i=1){let a=Math.cos(r)*i,o=Math.sin(r)*i;return(r,s,c)=>[e+a*r-o*c,t+s*i,n+o*r+a*c]}function ig(e,t){let n=new Map;function r(r,i,a=$h,o=`BLANK`,s=0){let c=i+o;if(!n.has(c)){let e=new x(i);n.set(c,{tint:e,accent:e,cells:t(o),seed:1})}let l=s?[[0,0],[s,0],[s,1],[0,1]]:[[.3,.3],[.7,.3],[.7,.7],[.3,.7]];if(r.length>4)for(let t=1;t<r.length-1;t++)e.poly([r[0],r[t],r[t+1]],l,[1,1,1],n.get(c),a);else e.poly(r,l,[1,1,1,1],n.get(c),a)}function i(e,t,n,i=`BLANK`){for(let a=0;a<e.length;a++){let o=(a+1)%e.length,s=e[a],c=e[o];r([s,c,t[o],t[a]],n,[c[2]-s[2],0,s[0]-c[0]],i,i===`GLASSWALL`?Math.max(1,Math.round(Math.hypot(c[2]-s[2],c[0]-s[0])/3)):0)}}function a(e,t,n,a,o,s,c,l,u){let d=n=>[e(t-o/2,n,a-c/2),e(t+o/2,n,a-c/2),e(t+o/2,n,a+c/2),e(t-o/2,n,a+c/2)],f=d(n),p=d(n+s);i(f,p,l,u),r(p,l),r(f,l,eg)}return{face:r,sides:i,box:a}}function ag(e,t,n,r,i,a,o){let{face:s,box:c,sides:l}=ig(e,t),u=n===`sxm`?8:4,d=(e,t)=>Array.from({length:u},(n,s)=>{let c=Math.PI*(2*s+1)/u,l=t/Math.cos(Math.PI/u);return r(a*l*Math.cos(c),i+e,o*l*Math.sin(c))}),f=d(.1,1.43),p=d(4.1,1.44);l(d(-2.1,.93),d(-.4,1.35),Yh),l(d(-.4,1.43),f,Jh),s(f,Yh),l(d(.1,1.12),d(3.55,1.35),Xh,`GLASSWALL`),l(d(3.55,1.44),p,Jh),s(p,Jh),s(d(3.55,1.44),Yh,eg),c(r,0,i+4.1,0,4,1.2,3,Yh);for(let e of[-2.9,0,2.9])c(r,e,i+4.1,0,.16,e?3.1:5.6,.16,Zh);return c(r,0,i+9.7,0,.48,.4,.48,`#fc4a28`),i+10.1}function og(e,t,n,r,i,a){let{face:o,box:s}=ig(e,t),c=n===`sxm`;for(let{a:e,b:t,len:n,n:o}of r){if(n<9)continue;let r=rg(e[0],i,e[1],Math.atan2(t[1]-e[1],t[0]-e[0])),l=a-i,u=Math.max(1,Math.round(n/(c?10:5))),d=o[1]<0?3.8:1.35;s(r,n/2,l-.56,-d/2,n,.62,d+.18,c?Jh:`#2d9595`),c&&s(r,n/2,6.16,-.4,n,.48,.96,Yh);for(let e=0;e<u;e++)s(r,(e+.5)*n/u,-.42,-d*.74,.45,l,.45,c?Jh:`#69bbc0`)}if(c)return a+.6;function l(e,t,n,r,i){for(let a of[-1,1])o([e(-t,0,a*n),e(t,0,a*n),e(0,r,a*n)],Jh,[0,0,a]),o([e(0,r,-n),e(0,r,n),e(a*t,0,n),e(a*t,0,-n)],i,$h,`SEAM`,n/1.2)}return l(rg(6459,a,-6739,.266+Math.PI/2),13.8,33,4.2,`#d35e62`),l(rg(6473,a,-6746,.266),7,11,5.5,`#ade1bd`),a+5.5}function sg({face:e,box:t},n,r,i){let a=(e,t,r,i=0)=>Array.from({length:8},(a,o)=>{let s=o*Math.PI/4;return n(i+t*Math.cos(s),r+t*Math.sin(s),e)}),o=(t,n,r)=>{for(let i=0;i<8;i++){let a=(i+1)%8;e([t[i],t[a],n[a],n[i]],r,[0,0,0])}},s=[[-5,.16,3.45],[-4,1.14,3.65],[-1.4,1.98,4],[24,1.98,4],[33,.4,5.45]].map(e=>a(...e));for(let e=1;e<s.length;e++)o(s[e-1],s[e],Jh);e(s[0].reverse(),Jh,[0,0,0]),e(s.at(-1),Yh,[0,0,0]);for(let s of[-1,1]){let c=i?5.4:3.25,l=[n(s*1.4,c,6),n(s*18,c+.9,i?7:13),n(s*18,c+.9,i?8.8:14.8),n(s*1.4,c,14)];if(e(l,`#d8e0e5`),e(l,Yh,eg),!i){let t=n(s*19,c+2.65,14.3);e([l[1],t,l[2]],r,$h),e([l[1],t,l[2]],r,eg)}let u=[n(0,5.8,25),n(s*6.6,6.6,29),n(s*6.6,6.6,30.4),n(0,5.8,30.4)];e(u,Jh),e(u,Yh,eg);let d=s*5.7,f=i?5:2,p=a(6,1.17,f,d),m=a(10,.9,f,d);o(p,m,r),e(p.reverse(),Zh,[0,0,0]),e(m,Zh,[0,0,0]),i&&(t(n,d-.1,1.7,5.8,.26,6.6,.18,Zh),t(n,d,4.86,5.8,6.6,.28,.18,Zh)),t(n,s*2.15,0,11,.58,c,1.24,Zh),t(n,s*1.94,4.17,12,.12,.39,24,Xh),t(n,s*1.18,4.32,-2.7,.73,.52,1.23,Xh),e([n(0,5.4,24),n(0,10.7,28.2),n(0,10.7,32.4),n(0,5.4,32)],r,[s,0,0]),e([n(0,10.7,28.2),n(0,12.4,29.5),n(0,12.4,32.5),n(0,10.7,32.4)],Jh,[s,0,0])}t(n,0,0,.35,.42,2.6,1,Zh)}function cg(e,t,n,r,i){let a=ig(e,t),{face:o,box:s}=a,{bridges:c,lanes:l,stands:u}=qh[n];function d(e,t,n,r){for(let a=Math.floor((e-r)/16);a<=Math.floor((e+r)/16);a++)for(let e=Math.floor((t-r)/16);e<=Math.floor((t+r)/16);e++)i.set(a+`,`+e,Math.max(n,i.get(a+`,`+e)||0))}for(let e of[...l,...Object.values(u)])for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t],a=ng(n,i);if(a<.2)continue;let s=rg(n[0],0,n[1],tg(n,i)),c=(e,t)=>{let n=s(e,0,t);return n[1]=r(n[0],n[2])+.09,n};for(let e=0;e<a;e+=7){let t=Math.min(a,e+7);o([c(-.18,e),c(.18,e),c(.18,t),c(-.18,t)],Qh)}}for(let[e,t,n]of c){let i=r(...t);for(let[r,a,o]of[[e,t,6.1],[t,n,5.25]]){let e=rg(r[0],i,r[1],tg(r,a)),t=ng(r,a);s(e,0,o,t/2,3.65,3.2,t+.33,Jh),s(e,0,o+.7,t/2,3.71,1.55,t,Xh);for(let n=2;n<t;n+=4)s(e,0,o,n,3.77,3.25,.17,Yh);s(e,0,-1,t-2,1.05,o+1,1.8,Yh),s(e,0,o-.45,t,4.12,4.09,3.95,Jh);for(let n=0;n<t+4;n+=4){let[t,,r]=e(0,0,n);d(t,r,i+o+3.7,3)}}}function f(e,t,n,i,o=!1){let s=tg(e,t),c=r(...e),l=rg(e[0],c,e[1],s,n);sg(a,l,i,o);for(let e of[3,12,23,30]){let[t,,r]=l(0,0,e);d(t,r,c+n*(e===30?12.5:6.6),(e===12?18:5)*n)}}if(n===`sxm`){for(let[e,t]of[[`A1`,`#318bb6`],[`A3`,`#df5935`],[`A4`,`#214d75`]]){let n=u[e].at(-1),r=c.find(([,,e])=>ng(e,n)<31)[2],i=u[e].at(-2),a=rg(r[0],0,r[1],tg(n,i)),[o,,s]=a(3.8,0,0),[l,,d]=a(3.8,0,10);f([o,s],[l,d],1,t)}for(let e of[`B3`,`C8`]){let[t,n]=u[e];f(n,t,.53,`#125583`,!0)}}else f([6413,-6708],[6404,-6676],.65,`#dc582d`,!0),f([6501,-6688],[6494,-6649],.67,`#2782a0`,!0),f([6540,-6663],[6534,-6645],.48,`#162c52`,!0)}var lg=new URL(new URL(`town-BWYC4Cbu.json`,import.meta.url).href,``+import.meta.url).href,ug=e=>new URL(Object.assign({"./tex/bark-n.webp":fa,"./tex/bark.webp":pa,"./tex/cumulus.webp":ma,"./tex/detail.webp":ha,"./tex/env.webp":ga,"./tex/facade-m.webp":_a,"./tex/facade-n.webp":va,"./tex/facade.webp":ya,"./tex/sand.webp":ba,"./tex/sky.webp":xa,"./tex/veg.webp":Sa,"./tex/water.webp":Ca})[`./tex/${e}.webp`],import.meta.url).href,dg=e=>Kh.cells[e][0],fg=e=>Kh.cells[e],pg=Math.PI/180,mg={sxm:{walls:[`#f4f1ea`,`#ece3d2`,`#f2e6c9`,`#e9d3c0`,`#dbe6e8`,`#f0dfd9`,`#f7f3ea`,`#e8dcc6`,`#f1c9a8`,`#cfe3df`],roofs:[`#b5583b`,`#a64a30`,`#c26a4b`,`#9d4a36`],tin:[`#8e949a`,`#a9aeb2`,`#7f8a93`,`#b8432f`,`#6f8a7c`],flat:[`#f1f0eb`,`#e7e6e0`,`#dedbd2`,`#c98a70`],resort:[`#f7f5f0`,`#f4f1ea`,`#efe9dc`,`#f2e8d5`,`#f6efe3`,`#e8f0f0`,`#f3e4d4`],accent:[`#2e8f91`,`#2c6a4f`,`#264a73`,`#c9573a`,`#f4f1ea`,`#d9a432`]},sfg:{walls:[`#f2a48b`,`#8fd0c8`,`#f4d27a`,`#a9d8a0`,`#93c2e6`,`#f6b9a0`,`#f3efe6`,`#e98a78`,`#f08f5a`,`#f7e08e`],roofs:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#3f6f8f`,`#8c9298`,`#7a2f27`],tin:[`#a93b2c`,`#b8432f`,`#2f6f55`,`#8c9298`,`#5f7f8e`,`#b8432f`],flat:[`#ece9e2`,`#d8d6cf`,`#c4c2bb`],resort:[`#f2a48b`,`#f4d27a`,`#f3efe6`],accent:[`#2f6f55`,`#1f5c8b`,`#b8432f`,`#e6b422`,`#f3efe6`,`#2a8f8a`,`#d9622b`]}},hg=[`#d9dcde`,`#cfd3d6`],gg=(e,t=0,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function _g(e){let t=Math.floor(e*4294967296)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var vg=(e,t)=>e[Math.floor(t()*e.length)%e.length],yg=(...e)=>{let t=e.map(dg);for(;t.length<4;)t.push(t[t.length-1]);return t[0]+32*t[1]+1024*t[2]+32768*t[3]},bg=(e,t)=>new x(e).offsetHSL(0,(t()-.5)*.05,(t()-.5)*.05);function xg(e,t){let n=e.dx/2,r=e.dz/2,i=new Map,a=(a,o)=>{let s=a*100003+o,c=i.get(s);return c===void 0&&i.set(s,c=t(e.x0+a*n,e.z0+o*r)),c},o=(t,i)=>{let o=(t-e.x0)/n,s=(i-e.z0)/r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=a(c,l),p=a(c+1,l),m=a(c,l+1),h=a(c+1,l+1);return u+d<=1?f+u*(p-f)+d*(m-f):h+(1-u)*(m-h)+(1-d)*(p-h)};return o.sx=n,o.sz=r,o.x0=e.x0,o.z0=e.z0,o}function Sg(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[i],[s,c]=t[r];o>e[1]!=c>e[1]&&e[0]<a+(e[1]-o)/(c-o)*(s-a)&&(n=!n)}return n}var Cg=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0)/2;function wg(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[(r[1]-a[1])/s,-(r[0]-a[0])/s],u=[(o[1]-r[1])/c,-(o[0]-r[0])/c],d=l[0]+u[0],f=l[1]+u[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=t/Math.max(.35,d*l[0]+f*l[1]);return[r[0]-d*m,r[1]-f*m]})}function Tg(){let e={pos:[],nor:[],uv:[],col:[],acc:[],cel:[],idx:[]},t=0,n=(n,r,i,a,o)=>(e.pos.push(n[0],n[1],n[2]),e.nor.push(r[0],r[1],r[2]),e.uv.push(i[0],i[1]),e.col.push(a.tint.r,a.tint.g,a.tint.b),e.acc.push(a.accent.r,a.accent.g,a.accent.b,o),e.cel.push(a.cells,a.seed),t++);return{a:e,poly:(t,r,i,a,o)=>{let[s,c,l]=t,u=(c[1]-s[1])*(l[2]-s[2])-(c[2]-s[2])*(l[1]-s[1]),d=(c[2]-s[2])*(l[0]-s[0])-(c[0]-s[0])*(l[2]-s[2]),f=(c[0]-s[0])*(l[1]-s[1])-(c[1]-s[1])*(l[0]-s[0]),p=Math.hypot(u,d,f);if(p<1e-6)return;u/=p,d/=p,f/=p;let m=u*o[0]+d*o[1]+f*o[2]<0;m&&(u=-u,d=-d,f=-f);let h=t.map((e,t)=>n(e,[u,d,f],r[t],a,i[t]));for(let n=1;n<t.length-1;n++)e.idx.push(h[0],h[m?n+1:n],h[m?n:n+1])}}}var Eg=150,Dg=520;function Og(e,t){let{key:n,B:r,groundAt:a,eyes:o,inland:s,boardRow:c,props:l,roofs:u,decal:d}=t,[f,p,m,h,g,_,v,y,b,S,C,w,T,E,D]=e,O=[];for(let t=15;t<e.length;t+=2)O.push([e[t],e[t+1]]);let k=mg[n],A=_g(gg(_*.37,v*.41,f)),j=Math.cos(y),M=Math.sin(y),N=4*b*S*C/100,P=C>=(f>=2?94:86)&&e!==c,ee=(e,t,n)=>[_+e*j-n*M,t,v+e*M+n*j],te=Cg(O)>0?O:O.slice().reverse(),F,ne;P?(F=[[-b,-S],[b,-S],[b,S],[-b,S]].map(([e,t])=>[_+e*j-t*M,v+e*M+t*j]),ne=[D,w,E,T]):(F=te,ne=F.map(()=>0));let re=F.map((e,t)=>{let n=F[(t+1)%F.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1e-6;return{a:e,b:n,len:r,n:[(n[1]-e[1])/r,-(n[0]-e[0])/r],clear:ne[t],long:P?Math.abs((n[0]-e[0])*j+(n[1]-e[1])*M)>r*.7:r>6}}),ie=1e9,I=-1e9,L=(e,t)=>{let n=a(e,t);n<ie&&(ie=n),n>I&&(I=n)};for(let e of re)for(let t=0,n=Math.max(1,Math.ceil(e.len/2));t<=n;t++)L(e.a[0]+(e.b[0]-e.a[0])*t/n,e.a[1]+(e.b[1]-e.a[1])*t/n);let ae=F.map(e=>e[0]),oe=F.map(e=>e[1]);for(let e=Math.ceil((Math.min(...ae)-a.x0)/a.sx)*a.sx+a.x0;e<Math.max(...ae);e+=a.sx)for(let t=Math.ceil((Math.min(...oe)-a.z0)/a.sz)*a.sz+a.z0;t<Math.max(...oe);t+=a.sz)Sg([e,t],F)&&L(e,t);L(_,v);let R=Math.max(ie+(I-ie)*.5+.15,I-1.5),se=ie-.5,z;z=f===2?`terminal`:f===3?`hangar`:f===4?`tower`:m===4?`chapel`:n===`sxm`?f===1&&N>300?`resort`:f===1||m===3&&N>200?`villa`:m===1?`restaurant`:m===2?`shop`:m===6||N>900&&p<10?`shed`:N>650?`block`:N>170?`villa`:`cottage`:f===1||m===3?`guesthouse`:m===1?`restaurant`:m===2?`shop`:m===6?`shed`:N>600?`block`:N>230&&A()<.35?`guesthouse`:`creole`;let ce=1e9,B=R+p/2;for(let e=0;e<o.length;e+=3)ce=Math.min(ce,(o[e]-_)**2+(o[e+1]-B)**2+(o[e+2]-v)**2);ce=Math.sqrt(ce);let V=f>=2||ce<Eg?0:ce<Dg?1:2,le=z===`terminal`?new x(vg(hg,A)):z===`tower`?new x(`#d9dcde`):z===`hangar`?new x(`#d3d8dc`):bg(vg(z===`resort`?k.resort:k.walls,A),A),ue=bg(vg(k.accent,A),A),de=Math.floor(A()*90)+1,fe=(e,t=le,n=ue)=>({cells:yg(...e),tint:t,accent:n,seed:de,tw:fg(e[0])[1],th:fg(e[0])[2]}),pe=fe([`PLINTH`],le.clone().multiplyScalar(.88)),me=fe([`TRIM`],new x(`#ffffff`)),he=(...e)=>r.poly(...e),ge=[0,1,0],H=(e,t,n,r,{vt:i=r.th,ao0:a=1,ao1:o=1,u0:s=0,v0:c=0}={})=>{let l=Math.max(1,Math.round(e.len/r.tw));he([[e.a[0],t,e.a[1]],[e.b[0],t,e.b[1]],[e.b[0],n,e.b[1]],[e.a[0],n,e.a[1]]],[[s,c],[s+l,c],[s+l,c+(n-t)/i],[s,c+(n-t)/i]],[a,a,o,o],r,[e.n[0],0,e.n[1]])},_e=(e,t,n,r)=>he(e,e.map(r),e.map(()=>1),t,n),ve=z===`hangar`||z===`tower`||z===`terminal`?1:Math.max(1,Math.floor(p/2.9+.3)),ye=z===`hangar`||z===`terminal`||z===`tower`?p:Math.min(3.4,Math.max(2.7,p/ve)),be=e===c,xe=z===`tower`&&n===`sfg`?11.5:ve*ye,U=R+(be?n===`sxm`?17:5.1:xe);n===`sxm`&&(f===3||_===-646.8&&v===-24.9)&&l.hangars.push({loop:F,floorY:R,Htop:U,obb:P});let Se={resort:[`ARCADE`,`ARCADE`,`W3`,`ARCADE`],block:m===2?[`SHOP`,`SHOP`,`W4`,`W1`]:[`W1`,`W4`,`W2`,`W1`],villa:[`W3`,`W1`,`W2`,`W1`],cottage:[`W2`,`W1`,`W2`,`W3`],shop:[`SHOP`,`SHOP`,`W4`,`SHOP`],restaurant:[`W4`,n===`sfg`?`CRE3`:`W3`,`W4`,`W2`],creole:[`CRE1`,`CRE2`,`CRE1`,`CRE3`],guesthouse:[`CRE1`,`CRE3`,`CRE2`,`CRE1`],chapel:[`W1`,`W1`,`W3`,`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[z],Ce={resort:V===0?[`W3`,`W1`,`W3`,`W4`]:[`LOGGIA`,`LOGGIA`,`W3`,`W1`],block:[`W1`,`W4`,`W1`,`W2`],villa:[`W2`,`W1`,`W3`,`W4`],cottage:[`W2`,`W1`,`W2`,`W1`],shop:[`W1`,`W4`,`W2`,`W1`],restaurant:[`W4`,`W2`,`W4`,`W1`],creole:[`CRE1`,`CRE3`,`CRE1`,`CRE2`],guesthouse:[`CRE1`,`CRE3`,`CRE1`,`CRE3`],chapel:[`W1`],shed:[`HANGAR`],hangar:[`HANGAR`],terminal:[`GLASSWALL`],tower:[`BLANK`]}[z],we={resort:[`BLANK`,`W1`,`BLANK`,`STAIR`],block:[`BLANK`,`W1`],terminal:[`BLANK`],tower:[`BLANK`],shed:[`HANGAR`],hangar:[`HANGAR`]}[z],Te=fe(Se),Ee=fe(Ce),De=we&&fe(we),Oe=fe([`BLANK`]),ke=z!==`hangar`&&z!==`shed`&&z!==`tower`&&ve>1||be&&n===`sxm`,Ae=z===`terminal`?R+6.4:R+ye,je=z===`terminal`||z===`hangar`||z===`shed`||z===`tower`?3.2:ye,W=V===2||V===1&&R-ie<.9;for(let e of re){let t=e.long||!De,n=t?Te:De,r=t?Ee:De,i=W?se:R,a=W?{v0:(se-R)/je}:{};W||H(e,se,R,pe,{vt:1.6,ao0:.74,ao1:.96}),e.len<2.2?H(e,R,U,Oe):ke?(H(e,i,Ae,n,{vt:je,ao0:W?.68:.62,ao1:.97,...a}),H(e,Ae,U,r,{vt:je,ao0:.97,ao1:1})):H(e,i,U,n,{vt:je,ao0:W?.7:.66,ao1:1,...a})}let Me=n===`sxm`,Ne;Ne=z===`terminal`||z===`tower`||z===`block`?`flat`:z===`hangar`||z===`shed`?`gable`:h===1?`flat`:h===3?`gable`:h===2||h===4?`hip`:{resort:`flat`,villa:A()<.5?`hip`:`flat`,shop:Me?`flat`:`gable`,restaurant:Me?`flat`:`hip`,cottage:A()<.5?`hip`:`gable`,creole:`gable`,chapel:`gable`,guesthouse:`hip`}[z],!P&&Ne!==`flat`&&(Ne=C>62?`pyr`:`flat`);let Pe=!Me||z===`shed`||z===`restaurant`||z===`cottage`&&A()<.4,G=bg(Ne===`flat`?vg(k.flat,A):z===`hangar`||z===`shed`?`#aab0b6`:vg(Pe?k.tin:k.roofs,A),A);be&&G.set(Me?`#ffffff`:`#ba5754`);let Fe=be?`SEAM`:Ne===`flat`?`FLAT`:z===`hangar`?`SEAM`:Pe||z===`shed`?`TIN`:`TILE`,K=fe([Fe],G,G),q=fg(Fe)[1],Ie=new x(`#ffffff`),Le=fe([`BLANK`]),Re=U,ze=V===2||!P?0:Math.max(0,Math.min(z===`creole`||z===`guesthouse`?.6:.45,g/2-.08));if(Ne===`flat`){let e=V>0?0:z===`terminal`?.5:z===`tower`?.3:.6,t=e?wg(F,.2):F,n=t.map(e=>new i(e[0],e[1]));for(let[e,r,i]of Lt.triangulateShape(n,[]))_e([[t[e][0],U,t[e][1]],[t[r][0],U,t[r][1]],[t[i][0],U,t[i][1]]],K,ge,e=>[e[0]/q,e[2]/q]);if(e){let n=fe([`BLANK`],Ie);for(let t of re)H(t,U,U+e,Le,{vt:3.2,ao0:.96,ao1:1});t.forEach((r,i)=>{let a=(i+1)%t.length,o=t[a],s=F[i],c=F[a],l=Math.hypot(o[0]-r[0],o[1]-r[1])||1e-6,u=[-(o[1]-r[1])/l,0,(o[0]-r[0])/l];he([[r[0],U,r[1]],[o[0],U,o[1]],[o[0],U+e,o[1]],[r[0],U+e,r[1]]],[[0,0],[l/3.2,0],[l/3.2,e/3.2],[0,e/3.2]],[.62,.62,.92,.92],Le,u),he([[s[0],U+e,s[1]],[c[0],U+e,c[1]],[o[0],U+e,o[1]],[r[0],U+e,r[1]]],[[0,0],[1,0],[1,1],[0,1]],[1,1,1,1],n,ge)}),Re+=e}}else if(Ne===`pyr`){let e=Math.min(3.4,.3*Math.sqrt(N)+.6),t=F.reduce((e,t)=>[e[0]+t[0]/F.length,e[1]+t[1]/F.length],[0,0]),n=e*1.35;for(let r of re)he([[r.a[0],U,r.a[1]],[r.b[0],U,r.b[1]],[t[0],U+e,t[1]]],[[0,0],[r.len/q,0],[r.len/2/q,n/q]],[1,1,1],K,[r.n[0],.8,r.n[1]]);Re+=e}else{let e=z===`hangar`?9:z===`shed`?12:z===`creole`||z===`chapel`?36:z===`guesthouse`?30:24,t=S,n=b,r=Math.min(Math.tan(e*pg),(z===`hangar`||z===`shed`?2.6:3.4)/t),i=Math.min(ze,.35),a=U-ze*r,o=U+t*r,s=Math.hypot(t+ze,o-a),c=(e,t,n)=>ee(e,t,n);if(Ne===`gable`){let e=(2*n+2*i)/q;for(let r of[-1,1])he([c(-n-i,a,r*(t+ze)),c(n+i,a,r*(t+ze)),c(n+i,o,0),c(-n-i,o,0)],[[0,0],[e,0],[e,s/q],[0,s/q]],[1,1,1,1],K,[-M*r,.8,j*r]);for(let e of[-1,1])he([c(e*n,U,-t),c(e*n,U,t),c(e*n,o,0)],[[0,0],[2*t/3.2,0],[t/3.2,(o-U)/3.2]],[.95,.95,1],Le,[j*e,0,M*e]);if(V===0&&i>0)for(let e of[-1,1])for(let r of[-1,1]){let s=c(e*(n+i),a,r*(t+ze)),l=c(e*(n+i),o,0);he([s,l,[l[0],l[1]-.2,l[2]],[s[0],s[1]-.2,s[2]]],[[0,0],[1,0],[1,.12],[0,.12]],[1,1,.85,.85],me,[j*e,0,M*e])}}else{let e=Math.max(0,n-t),r=2*n+2*ze,i=2*t+2*ze,l=c(-e,o,0),u=c(e,o,0),d=[c(-n-ze,a,-t-ze),c(n+ze,a,-t-ze),c(n+ze,a,t+ze),c(-n-ze,a,t+ze)],f=(t+ze)/q,p=(r-t-ze)/q,m=s/q;he([d[0],d[1],u,l],[[0,0],[r/q,0],[p,m],[f,m]],[1,1,1,1],K,[M,.8,-j]),he([d[3],d[2],u,l],[[0,0],[r/q,0],[p,m],[f,m]],[1,1,1,1],K,[-M,.8,j]),he([d[1],d[2],u],[[0,0],[i/q,0],[i/2/q,m]],[1,1,1],K,[j,.8,M]),he([d[0],d[3],l],[[0,0],[i/q,0],[i/2/q,m]],[1,1,1],K,[-j,.8,-M])}if(V===0&&ze>.2)for(let e of[-1,1]){let r=c(-n-i,a,e*(t+ze)),o=c(n+i,a,e*(t+ze));he([r,o,[o[0],o[1]-.16,o[2]],[r[0],r[1]-.16,r[2]]],[[0,0],[2*n/1.6,0],[2*n/1.6,.1],[0,.1]],[1,1,.8,.8],me,[-M*e,0,j*e])}Re=o}let Be=re.filter(e=>e.long),Ve=()=>{if(!P||V===2)return;let e=fe([`STAIR`]),t=fe([`BLANK`]),n=bg(vg(k.roofs,A),A),r=fe([`TILE`],n,n);for(let n of Be){if(n.clear<1.8||n.len<14)continue;let i=n.len>70?3:n.len>36?2:1,a=1.2,o=3.4,s=U+(Ne===`flat`?1.5:.3);for(let c=0;c<i;c++){let l=(c+.5)/i,u=n.a[0]+(n.b[0]-n.a[0])*l,d=n.a[1]+(n.b[1]-n.a[1])*l,f=(n.b[0]-n.a[0])/n.len,p=(n.b[1]-n.a[1])/n.len,m=(e,t)=>[u+f*e+n.n[0]*t,d+p*e+n.n[1]*t],[h,g,_,v]=[m(-1.7,0),m(o/2,0),m(o/2,a),m(-1.7,a)],y=(e,t,n,r,i)=>he([[e[0],R,e[1]],[t[0],R,t[1]],[t[0],s,t[1]],[e[0],s,e[1]]],[[0,0],[i/3.2,0],[i/3.2,(s-R)/ye],[0,(s-R)/ye]],[.7,.7,1,1],n,r);y(v,_,e,[n.n[0],0,n.n[1]],o),y(h,v,t,[-f,0,-p],a),y(_,g,t,[f,0,p],a);let b=(h[0]+_[0])/2,x=(h[1]+_[1])/2,S=[h,g,_,v].map(e=>[b+(e[0]-b)*1.14,x+(e[1]-x)*1.14]);S.forEach((e,t)=>{let n=S[(t+1)%4];he([[e[0],s,e[1]],[n[0],s,n[1]],[b,s+1.7,x]],[[0,0],[1.5,0],[.75,1.2]],[1,1,1],r,[(e[0]+n[0])/2-b,.8,(e[1]+n[1])/2-x])})}}Re=Math.max(Re,U+3.4)},He=()=>{if(V!==0||!P)return;let e=fe([`RAIL`],Ie),t=fe([`FLAT`],Ie),n=fe([`BLANK`],Ie);for(let r of Be){if(r.clear<2.4||r.len<10)continue;let i=1.1,a=r.len-2,o=(r.b[0]-r.a[0])/r.len,s=(r.b[1]-r.a[1])/r.len;for(let c=1;c<ve;c++){let l=R+c*ye,u=[r.a[0]+o,r.a[1]+s],d=(e,t)=>[u[0]+o*e+r.n[0]*t,l,u[1]+s*e+r.n[1]*t];he([d(0,0),d(a,0),d(a,i),d(0,i)],[[0,0],[a/3.2,0],[a/3.2,i/3.2],[0,i/3.2]],[.8,.8,.9,.9],t,ge);let f=d(0,i),p=d(a,i);he([f,p,[p[0],l-.22,p[2]],[f[0],l-.22,f[2]]],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],n,[r.n[0],0,r.n[1]]),he([f,p,[p[0],l+1,p[2]],[f[0],l+1,f[2]]],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],e,[r.n[0],0,r.n[1]])}}},Ue=e=>{if(!P||V===2)return;let t=Be.filter(e=>e.clear>=2.6).sort((e,t)=>t.clear-e.clear)[0];if(!t)return;let n=Math.min(2.2,t.clear-.5),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=[t.a[0]+r*.5,t.a[1]+i*.5],o=t.len-1,s=fe([`DECK`],Ie),c=fe([`RAIL`],Ie),l=fe([`GINGER`],Ie),u=(e,n,o)=>[a[0]+r*e+t.n[0]*n,o,a[1]+i*e+t.n[1]*n],d=[t.n[0],0,t.n[1]],f=fe([`TIN`],G,G);for(let r=0;r<e;r++){let i=R+r*ye+.02,a=R+(r+1)*ye-.4,p=a-.4;he([u(0,0,i),u(o,0,i),u(o,n,i),u(0,n,i)],[[0,0],[o/2.4,0],[o/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],s,ge),r===0&&he([u(0,n,i),u(o,n,i),u(o,n,se+.2),u(0,n,se+.2)],[[0,0],[o/3.2,0],[o/3.2,(i-se)/1.6],[0,(i-se)/1.6]],[.85,.85,.5,.5],pe,d),he([u(0,n,i),u(o,n,i),u(o,n,i+1),u(0,n,i+1)],[[0,0],[o/3.2,0],[o/3.2,1],[0,1]],[.9,.9,1,1],c,d),r===e-1&&(he([u(0,n,p-.45),u(o,n,p-.45),u(o,n,p),u(0,n,p)],[[0,0],[o/1.6,0],[o/1.6,1],[0,1]],[1,1,1,1],l,d),he([u(-.2,0,a),u(o+.2,0,a),u(o+.2,n+.25,p),u(-.2,n+.25,p)],[[0,0],[o/2.4,0],[o/2.4,(n+.25)/2.4],[0,(n+.25)/2.4]],[1,1,1,1],f,[t.n[0]*.5,1,t.n[1]*.5]))}let p=Math.max(2,Math.round(o/2.8)),m=R+.02,h=R+e*ye-.8;for(let e=0;e<=p;e++){let r=o*e/p,i=.1;for(let[e,a]of[[u(r-i,n,0),u(r+i,n,0)],[u(r,n-i,0),u(r,n+i,0)]])he([[e[0],m,e[2]],[a[0],m,a[2]],[a[0],h,a[2]],[e[0],h,e[2]]],[[0,0],[.2,0],[.2,(h-m)/1.6],[0,(h-m)/1.6]],[.9,.9,1,1],me,[t.n[0],0,t.n[1]])}},We=()=>{if(V!==0||!P)return;let e=fe([`AWNING`],Ie);for(let t of Be){if(t.clear<2.2||t.len<4)continue;let n=(t.b[0]-t.a[0])/t.len,r=(t.b[1]-t.a[1])/t.len,i=R+2.7,a=1.4,o=[t.a[0]+n*.4,t.a[1]+r*.4],s=t.len-.8,c=(e,i,a)=>[o[0]+n*e+t.n[0]*i,a,o[1]+r*e+t.n[1]*i];he([c(0,0,i),c(s,0,i),c(s,a,i-.45),c(0,a,i-.45)],[[0,0],[s/1.2,0],[s/1.2,a/1.2],[0,a/1.2]],[1,1,.85,.85],e,[t.n[0]*.5,1,t.n[1]*.5]);break}},Ge=()=>{if(V===2||!P)return;let e=Be.filter(e=>e.clear>=3.2).sort((e,t)=>s(e.a[0]+e.n[0]*9,e.a[1]+e.n[1]*9)-s(t.a[0]+t.n[0]*9,t.a[1]+t.n[1]*9))[0];if(!e)return;let t=e,n=Math.min(3.4,t.clear-.6),r=(t.b[0]-t.a[0])/t.len,i=(t.b[1]-t.a[1])/t.len,a=t.len-.6,o=[t.a[0]+r*.3,t.a[1]+i*.3],c=R+.03,l=(e,n,a)=>[o[0]+r*e+t.n[0]*n,a,o[1]+i*e+t.n[1]*n];he([l(0,0,c),l(a,0,c),l(a,n,c),l(0,n,c)],[[0,0],[a/2.4,0],[a/2.4,n/2.4],[0,n/2.4]],[.8,.8,1,1],fe([`DECK`],Ie),ge),he([l(0,n,c),l(a,n,c),l(a,n,se+.1),l(0,n,se+.1)],[[0,0],[a/3.2,0],[a/3.2,(c-se)/1.6],[0,(c-se)/1.6]],[.85,.85,.5,.5],pe,[t.n[0],0,t.n[1]]),he([l(0,n,c),l(a,n,c),l(a,n,c+1),l(0,n,c+1)],[[0,0],[a/3.2,0],[a/3.2,1],[0,1]],[1,1,1,1],fe([`RAIL`],Ie),[t.n[0],0,t.n[1]])};if(z===`resort`)Ve(),He();else if(z===`creole`)Ue(1);else if(z===`guesthouse`)Ue(ve>1?2:1);else if(z===`villa`&&Ne!==`flat`&&n===`sfg`)Ue(1);else if(z===`shop`||z===`block`&&m===2)We();else if(z===`restaurant`)Ge(),We();else if(z===`block`)Ve();else if(be)Re=og(r,yg,n,re,R,U);else if(z===`terminal`&&P&&e!==c){let e=Be.filter(e=>e.clear>=4).sort((e,t)=>t.len-e.len)[0];if(e){let t=3.2,n=U-.45,r=(e.b[0]-e.a[0])/e.len,i=(e.b[1]-e.a[1])/e.len,a=(t,n,a)=>[e.a[0]+r*t+e.n[0]*n,a,e.a[1]+i*t+e.n[1]*n];he([a(0,0,n),a(e.len,0,n),a(e.len,t,n),a(0,t,n)],[[0,0],[e.len/4,0],[e.len/4,t/4],[0,t/4]],[1,1,1,1],fe([`FLAT`],new x(`#e9e8e4`)),ge),he([a(0,t,n),a(e.len,t,n),a(e.len,t,n-.35),a(0,t,n-.35)],[[0,0],[1,0],[1,.1],[0,.1]],[1,1,.8,.8],fe([`BLANK`],new x(`#f1f0ec`)),[e.n[0],0,e.n[1]])}}else z===`tower`&&(Re=ag(r,yg,n,ee,U,b,S));if(Ne===`flat`&&V<2&&P&&(z===`resort`||z===`block`||z===`villa`||z===`shed`)){let e=z===`resort`?Math.min(5,1+Math.floor(N/400)):+(A()<.6);for(let t=0;t<e;t++){let e=ee((A()*2-1)*(b-2.2),U,(A()*2-1)*(S-2.2));(A()<.55?l.ac:l.tank).push([e[0],U,e[2],A()*6.28,.85+A()*.5,A()])}}if(V===0||V===1&&N>120){let e=wg(F,-(z===`resort`||z===`terminal`?3:1.8));F.forEach((t,n)=>{let r=(n+1)%F.length,i=F[r],o=e[n],s=e[r],c=(o[0]+s[0]-t[0]-i[0])/2,l=(o[1]+s[1]-t[1]-i[1])/2,u=Math.hypot(c,l)||1,f=(e,t,n)=>(d.pos.push(e,a(e,t)+.14,t),d.col.push(.03,.03,.035,n),d.out.push(c/u,l/u),d.n++),p=f(t[0],t[1],.42),m=f(i[0],i[1],.42),h=f(s[0],s[1],0),g=f(o[0],o[1],0);d.idx.push(p,h,g,p,m,h)})}let Ke=F.map(e=>e[0]),qe=F.map(e=>e[1]);for(let e=Math.floor(Math.min(...Ke)/16);e<=Math.floor(Math.max(...Ke)/16);e++)for(let t=Math.floor(Math.min(...qe)/16);t<=Math.floor(Math.max(...qe)/16);t++)u.set(e+`,`+t,Math.max(Re,u.get(e+`,`+t)||0));return V}async function kg(e,t,n,{eyes:r,inland:i,site:a}){let o=Tg(),s={ac:[],tank:[],hangars:[]},c=new Map,l={pos:[],col:[],out:[],idx:[],n:0},u=e.filter(e=>e[0]===2),d=a&&u.length?u.reduce((e,t)=>Math.hypot(t[5]-a.x,t[6]-a.z)<Math.hypot(e[5]-a.x,e[6]-a.z)?t:e):null,f=[0,0,0],p=[0,0,0];for(let[a,u]of e.entries()){let e=o.a.idx.length/3,m=Og(u,{key:t,B:o,groundAt:n,eyes:r,inland:i,boardRow:d,props:s,roofs:c,decal:l});f[m]++,p[m]+=o.a.idx.length/3-e,a%80==79&&await new Promise(e=>setTimeout(e))}let m=o.a.idx.length;return d&&cg(o,yg,t,n,c),{B:o,props:s,roofs:c,decal:l,lods:f,lodTris:p,mainIndices:m}}function Ag(e){let t=[],n=new Float32Array(9);for(let r=0;r<=200;r++)e(r/200,n),t.push(n[3],n[4],n[5]),t.push(n[0]+(n[3]-n[0])*2.8,n[4],n[2]+(n[5]-n[2])*2.8);return t}async function jg(e,t){let{bitmap:n}=await en(async()=>{let{bitmap:e}=await import(`./boats-r4_o-m6D.js`).then(e=>e.y);return{bitmap:e}},[],import.meta.url),[r,i,a,o]=await Promise.all([fetch(lg,{signal:t}),...[`facade`,`facade-n`,`facade-m`].map(e=>n(e+`.webp`,ug(e),t,!0))]);if(!r.ok)throw Error(`town ${r.status}`);i.colorSpace=vt;for(let e of[i,a,o])e.anisotropy=4;let s=(await r.json())[e],c=e===`sxm`?[`-1163.6,0.7`,`-1252.4,13`,`-1147.2,-75.5`]:[];return{rows:s.filter(e=>!c.includes(e[5]+`,`+e[6])),albedo:i,nrm:a,mask:o}}var Mg=rn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`),Ng=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`;async function Pg(e,t,n,r,i,a,o,s,c){let{B:l,props:u,roofs:d,decal:f,lods:p,mainIndices:m}=await kg(n.rows,t,r,{eyes:o,inland:s,site:c});i.hangars={value:u.hangars};let h=l.a,g=e(new w);g.setAttribute(`position`,new yt(h.pos,3)),g.setAttribute(`normal`,new yt(h.nor,3)),g.setAttribute(`uv`,new yt(h.uv,2)),g.setAttribute(`color`,new yt(h.col,3)),g.setAttribute(`acc`,new yt(h.acc,4)),g.setAttribute(`cel`,new yt(h.cel,2)),g.setIndex(new Le(h.idx,1)),g.computeBoundingSphere(),i.sunDir||={value:new J(-.7,.14,-.7)};let _={dusk:a,facadeMap:{value:n.albedo},facadeNrm:{value:n.nrm},facadeMask:{value:n.mask},nStrength:{value:1.5}};for(let t of[n.albedo,n.nrm,n.mask])e(t);let v=e(new A({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.95}));v.onBeforeCompile=e=>{Object.assign(e.uniforms,i,_),e.vertexShader=`attribute vec4 acc; attribute vec2 cel; varying vec4 vAcc; flat varying vec2 vCel; varying vec2 vUvT;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAcc = acc; vCel = cel; vUvT = uv;`),e.fragmentShader=`${Ng}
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
        totalEmissiveRadiance += vec3(1., .62, .3) * pow(1. - max(dot(Nw, Vw), 0.), 3.) * max(dot(Nw, sunDir), 0.) * .22 * (1. - fMsk.r) * (1. - dusk);`).replace(`#include <fog_fragment>`,Mg)};let y=new C(g,v);y.name=`buildings`;let b=new Ye;if(b.name=`town`,b.add(y),f.n){let t=e(new w);t.setAttribute(`position`,new yt(f.pos,3)),t.setAttribute(`color`,new yt(f.col,4)),t.setAttribute(`away`,new yt(f.out,2)),t.setIndex(new Le(f.idx,1));let n=e(new ve({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));n.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute vec2 away; uniform vec3 keyDir; varying float vBounce;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBounce = max(dot(away, normalize(keyDir.xz + 1e-4)), 0.);`),e.fragmentShader=`varying float vBounce;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(vColor.rgb, vec3(.95, .6, .3), vBounce * .8); diffuseColor.a *= vColor.a * mix(1., .55, vBounce);`)};let r=new C(t,n);r.name=`contact`,r.renderOrder=1,b.add(r)}let S=(t,n,r)=>{if(!n.length)return;let a=e(new A({color:r,roughness:.7,metalness:.1,envMapIntensity:.8}));a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.fragmentShader=Ng+`
`+e.fragmentShader.replace(`#include <fog_fragment>`,Mg)};let o=new Xt(e(t),a,n.length),s=new xe,c=new x;n.forEach(([e,t,n,r,i,a],l)=>{s.makeRotationY(r).scale({x:i,y:i,z:i}).setPosition(e,t,n),o.setMatrixAt(l,s),o.setColorAt(l,c.set(`#ffffff`).multiplyScalar(.8+a*.25))}),o.computeBoundingSphere(),b.add(o)};return S(new R(1.1,.9,.8).translate(0,.45,0),u.ac,`#c9ccd0`),S(new Ct(.62,.62,1.5,10).translate(0,.75,0),u.tank,`#e8e8e4`),b.userData={roofs:d,lods:p,update:e=>{let t=e.position,n=(t.x-c.x)**2+(t.z-c.z)**2+t.y**2<2400**2;g.setDrawRange(0,n?g.index.count:m)},tris:(h.idx.length+f.idx.length)/3},b}var $=`#fff9ed`,Fg=`#d7d0c0`,Ig=`#275469`,Lg=`#2479a9`,Rg=`#556776`,zg=`#253244`,Bg=`#f6bf44`,Vg=`#928371`,Hg=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],Ug=(e,t,n,r)=>[[e-n/2,t-r/2],[e+n/2,t-r/2],[e+n/2,t+r/2],[e-n/2,t+r/2]];function Wg([e,t],[n,r]){let i=Math.hypot(n-e,r-t),a=(n-e)/i,o=(r-t)/i;return{length:i,at:(n,r)=>[e+a*n-o*r,t+o*n+a*r]}}function Gg(e,t,n,r,a){let o=new Ye,s=new Map,c=new Map,l=e(new N({vertexColors:!0,side:2})),u=[],d=[];function f(t,n,r=l){let i=e(new w);i.setAttribute(`position`,new yt(u,3)),i.setAttribute(`color`,new yt(d,3)),r===l&&i.computeVertexNormals(),i.computeBoundingSphere();let a=new C(i,r);return a.name=t,a.userData.range=n,o.add(a),u=[],d=[],a}let p=(e,t)=>e*65536+t;function m([e,t],n,r){for(let i=Math.floor((e-n)/16);i<=Math.floor((e+n)/16);i++)for(let e=Math.floor((t-n)/16);e<=Math.floor((t+n)/16);e++){let t=p(i,e);c.set(t,Math.max(c.get(t)||0,r))}}function h(e,t,n,r){s.has(e)||s.set(e,new x(e).toArray());let i=s.get(e);u.push(t[0],t[1],t[2],n[0],n[1],n[2],r[0],r[1],r[2]);let[a,o,c]=i;d.push(a,o,c,a,o,c,a,o,c)}let g=([e,t],n)=>[e,n,t];function _(e,t,n,r,i){h(e,t,n,r),h(e,t,r,i)}function v(e,t,n,r,i){_(e,g(t,r),g(t,i),g(n,i),g(n,r))}function y(e,t,n){let r=t.map(([e,t])=>new i(e,t));for(let[i,a,o]of Lt.triangulateShape(r,[]))h(e,g(t[i],n),g(t[o],n),g(t[a],n))}function b(e,t,n,r){for(let i=0;i<t.length;i++)v(e,t[i],t[(i+1)%t.length],n,r)}function S(e,t,n,r,i=e){b(e,t,n,r),y(i,t,r)}function T(e,t,n,r,i,a,o,s,c=t){let[l,u,d,f]=Ug(n,r,i,a).map(([t,n])=>e(t,n));b(t,[l,u,d,f],o,s),_(c,g(l,s),g(f,s),g(d,s),g(u,s))}function E(e,t,n,r,i=10){return Array.from({length:i},(a,o)=>e(t+r*Math.cos(2*Math.PI*o/i),n+r*Math.sin(2*Math.PI*o/i)))}let D=[10,5,7,2];function O(){let e=[`#fbf6ef`,`#ffc692`,`#ffdfac`,`#e7c68e`],t=[`#e8e2d9`,`#b45c41`,`#eee2c8`,`#8c453c`];for(let[n,i]of Re.hotels.entries()){let a=Math.max(...i.map(e=>r(...e)))+.35,o=n===3?5.5:3.4,s=a+D[n]*o;S(e[n],i,-1,s,t[n]);for(let t=0;t<i.length;t++){let{length:r,at:c}=Wg(i[t],i[(t+1)%i.length]);for(let e=0;e<r;e+=10)m(c(e,3),16,s+2.5);if(v($,c(0,0),c(r,0),s,s+.65),r<5)continue;let l=Math.max(1,Math.floor(r/4.3));for(let e=0;e<D[n];e++){let t=a+e*o,i=e&&n!==3?1.45:.45,s=c(.3,-i),l=c(r-.3,-i);v(e?Ig:zg,c(.45,-.07),c(r-.45,-.07),t+.17,t+o-.39),v(n===3?`#aa4137`:$,s,l,t,t+.25),_(Fg,g(s,t+.25),g(c(.3,0),t+.25),g(c(r-.3,0),t+.25),g(l,t+.25)),i>1&&(v(n?`#e6c7a8`:`#90c2c9`,s,l,t+.25,t+1.16),v($,s,l,t+1.16,t+1.25))}for(let t=0;t<=l;t++){let i=.38+(r-.76)*t/l,o=n===3?-.56:-1.52,u=n===3?.46:.16;v(e[n],c(i-u,o),c(i+u,o),a,s),v(Fg,c(i,o),c(i,0),a,s)}if(r>32){T(c,Fg,r*.45,4,8,4,s,s+2,$);for(let e=0;e<4;e++)T(c,Rg,r*.45-3+2*e,4,1.4,1.4,s+2,s+2.3)}}if(n===3){let{at:e,length:t}=Wg(i[0],i[1]);T(e,`#823232`,t/2,-3,24,7,a+4.8,a+5.6,Bg);for(let n of[-10,-6,6,10])T(e,$,t/2+n,-5.6,.65,.65,0,a+4.8);continue}let c=Re.pools[n],l=n===2?s+.25:Math.max(...c.map(e=>r(...e)))+.4;S(`#c6c4b8`,c,n===2?s:-1,l,`#32c5d6`),c.forEach((e,t)=>{let{at:n,length:r}=Wg(e,c[(t+1)%c.length]);if(T(n,$,r/2,-.34,r+.1,.72,l-.15,l+.12),r<4||t%2)return;T(n,Fg,r/2,-1.85,.12,.12,l-.6,l+2.2);let i=E(n,r/2,-1.85,1.6,8);for(let e=0;e<8;e++)h(e%2?$:Lg,g(i[e],l+2),g(i[(e+1)%8],l+2),g(n(r/2,-1.85),l+2.7))})}f(`Maho resorts`,3200)}function k(){for(let e of Re.piers){S(`#848e91`,e,-1,2.7,`#c8bdab`);for(let t=0;t<e.length;t++){let{at:n,length:r}=Wg(e[t],e[(t+1)%e.length]);if(!(r<100))for(let e=7;e<r-5;e+=28)T(n,zg,e,0,2,1,.25,2.8),T(n,Bg,e,1.2,1,.8,2.7,3.3),m(n(e,6),15,3.3)}}let[e,t,n,r]=Re.piers[0],[i,a,o,s]=Re.piers[1];A(Wg(Hg(t,n),Hg(e,r)),.57,-31,1,`#183555`,`#ff8c31`,Lg),f(`Philipsburg cruise terminal`,9e3),A(Wg(Hg(i,a),Hg(o,s)),.52,31,.885,`#f4f5f3`,`#f6bf44`,`#b3392c`),f(`Second ship`,9e3)}function A(e,t,n,r,i,a,o){let s=(i,a)=>e.at(e.length*t+i*r,n+a*r),c=(e,t)=>[[-131,-t*.8],[-118,-t],[e-63,-t],[e-28,-t*.75],[e-8,-t*.37],[e,0],[e-8,t*.37],[e-28,t*.75],[e-63,t],[-118,t],[-131,t*.8],[-134,0]].map(([e,t])=>s(e,t)),l=c(147,17.6),u=c(160,19);b(`#a74332`,l,-2,1);for(let e=0;e<u.length;e++){let t=(e+1)%u.length;_(i,g(l[e],1),g(l[t],1),g(u[t],13),g(u[e],13))}S($,u,13,16,`#cfa77c`),T(s,$,-5,0,230,32,16,41);for(let e of[-1,1]){for(let t=0;t<7;t++){let n=20+t*3;v(t===6?Rg:Ig,s(-117+t,e*16.1),s(106,e*16.1),n,n+2.32),v(Fg,s(-117+t,e*16.2),s(106,e*16.2),n+1.83,n+1.94)}for(let t=-110;t<105;t+=4)v($,s(t,e*16.25),s(t+.31,e*16.25),20,39),v(Rg,s(t,e*19.2),s(t+1,e*19.2),13.9,14.9);for(let t=0;t<10;t++){let n=-84+t*18,r=e*17.7;T(s,a,n,r,12,3.4,15,17.15),T(s,zg,n,r,10,3,17.15,18,$)}for(let t=0;t<4;t++)T(s,Fg,-65+t*24,e*11,17,4,41,41.7,$)}T(s,$,99,0,22,43,38,41),T(s,Ig,99,0,23,43.2,39,40.55),T(s,$,70,0,51,28,41,45),T(s,Fg,-18,0,45,15,41,41.8,`#28bfd3`),T(s,$,84,0,1,1,45,57);for(let e of[51,55])T(s,Rg,84,0,.55,12,e,e+.45);for(let e=-44;e<8;e+=2.6)for(let t of[-11.5,-9.6,9.6,11.5])T(s,e%5<2.6?`#f2efe6`:`#3f93a8`,e,t,1.9,.75,41.8,42.15);for(let e of[-1,1]){v(`#7fb4c4`,s(-52,e*15.8),s(58,e*15.8),41,43.1);for(let t=-110;t<106;t+=9)T(s,$,t,e*17.4,.5,3.2,18.4,19.2);T(s,$,112,e*18.6,7,5,41,43.4),T(s,Ig,112,e*18.6,7.2,5.2,42,43)}T(s,`#3d7d56`,-58,0,20,13,41.2,41.5);for(let e of[-6.5,6.5])v(Rg,s(-68,e),s(-48,e),41.5,46);for(let e=0;e<14;e++){let t=e*.52,n=(e+1)*.52,r=5.2;_(e%2?Bg:`#ea6a3e`,g(s(30+r*Math.cos(t),r*Math.sin(t)),53-e*.8),g(s(30+r*Math.cos(n),r*Math.sin(n)),52.2-e*.8),g(s(30+6.800000000000001*Math.cos(n),6.800000000000001*Math.sin(n)),52.6-e*.8),g(s(30+6.800000000000001*Math.cos(t),6.800000000000001*Math.sin(t)),53.4-e*.8))}S($,E(s,30,0,.8),41,53.5);for(let e of[-9,9]){for(let[t,n]of[[45,2.5],[47,3.5],[49,2.8],[50,1.6]])S($,E(s,64,e,n),t,t+2);T(s,o,-82,e,14,6,41,52),T(s,zg,-84,e,18,6.4,52,54),T(s,$,-80,e,14.3,6.3,48,49)}for(let e=-124;e<=150;e+=14)m(s(e,0),24,e>45&&e<115||e<-68?57.5:43)}function j(){let e=[[7817.4,2517.3],[7888.8,2520.4],[7887.6,2574.5],[7817.6,2573.8]],t=[[7826,2524.5],[7886,2526],[7885,2566.5],[7826,2566]],n=(e,t)=>e.forEach((n,i)=>{let{at:a,length:o}=Wg(n,e[(i+1)%4]),s=Math.ceil(o/6);for(let e=0;e<s;e++){let n=a(o*e/s,0),i=a(o*(e+1)/s,0);t(n,i,r(...n),r(...i),e)}});n(e,(e,t,n,r)=>{_(`#cfc8ba`,g(e,n-2),g(e,n+5.2),g(t,r+5.2),g(t,r-2)),_(`#a9a294`,g(e,n+5.2),g(e,n+5.6),g(t,r+5.6),g(t,r+5.2));for(let i=0;i<4;i++){let a=Hg(e,t),o=i/4,s=e[0]+(t[0]-e[0])*o,c=e[1]+(t[1]-e[1])*o,l=n+(r-n)*o;h(`#b9c0c3`,[s,l+5.6,c],[s+(a[0]-e[0])*.25,l+6.5,c+(a[1]-e[1])*.25],[s+(a[0]-e[0])*.5,l+5.6,c+(a[1]-e[1])*.5])}m(e,6,Math.max(n,r)+6.5)}),n(t,(e,t,n,r,i)=>{i%2==0&&T((t,n)=>[e[0]+t,e[1]+n],Rg,0,0,.22,.22,n-.5,n+4.4);for(let i of[1,2.1,3.2,4.2])_(`#98a3a8`,g(e,n+i),g(e,n+i+.09),g(t,r+i+.09),g(t,r+i))});let i=(e,t)=>[e,t];for(let[e,t]of[[7810.5,2511],[7894.5,2583.5]]){let n=r(e,t);T(i,`#d9d3c5`,e,t,4.2,4.2,n-2,n+9),T(i,$,e,t,6.4,6.4,n+9,n+9.5),T(i,Ig,e,t,5,5,n+9.5,n+11.9),T(i,$,e,t,6.6,6.6,n+11.9,n+12.4,`#8d3b30`);for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])T(i,$,e+r*2.5,t+a*2.5,.3,.3,n+9.5,n+11.9);m([e,t],5,n+12.5)}for(let[e,t]of[[7819,2546],[7853,2518.5],[7853,2573],[7886,2560]]){let n=r(e,t);T(i,Rg,e,t,.35,.35,n,n+13),T(i,`#fff6d8`,e,t,2.6,.5,n+12.6,n+13.4)}let a=r(7887,2549);T(i,`#3e5a66`,7887.8,2549,1.2,8,a-.5,a+4.6),T(i,$,7888.6,2549,.4,10,a+4.6,a+6,Lg),f(`Point Blanche Prison`,2600)}function M(e,t){let n=t?7.65:3.4,r=t?12:11;for(let i=1;i<e.length;i++){let{at:a,length:o}=Wg(e[i-1],e[i]),s=!t||i===2;T(a,`#0d3b45`,o/2,r*.35,o,r+5,.03,.08),T(a,s?Lg:Fg,o/2,0,o+.06,r,t?6.2:2.4,n,Rg);for(let e=0;e<o;e+=8)T(a,$,e+1.6,0,3.2,.18,n+.01,n+.04),m(a(e,0),10,n+6.5);if(t&&s)S(Fg,E(a,o/2,0,6.4,14),-1,6.25),T(a,$,o/2,7,5,4,5.5,10.5),T(a,Ig,o/2,7,5.5,4.4,10.5,13.4),T(a,Lg,o/2,7,6,5,13.4,13.75);else{let e=t?Math.round(o/31):2;for(let i=0;i<=e;i++)(t||i!==1)&&T(a,Fg,i*o/e,0,3,r+1,-3,n-.58)}for(let e of[-1,1]){let i=e*(r/2-.3);T(a,!t&&s?`#9ccbe6`:$,o/2,i,o,.6,n,n+1),T(a,s?Lg:Rg,o/2,i,o,.22,n+1,n+1.3);for(let r=10;r<o;r+=35)T(a,t?Rg:$,r,i,.19,.19,n,n+6),T(a,$,r,i-e*.75,.25,1.6,n+5.86,n+6.1)}if(s)for(let e of[-1,1]){let i=o/2+e*(t?22:10);if(T(a,zg,i,0,.6,r,n+.015,n+.06),T(a,`#e03d35`,i,e*4,.29,.29,n,n+3.2),!t)for(let e of[-1,1])T(a,Lg,i,e*(r/2+1.3),3.4,2,n-1.6,n+2.3,`#1d5f8a`)}}f(t?`Simpson Bay Causeway`:`Simpson Bay Bridge`,t?9e3:6e3)}function P(){let[e,t]=Re.fort,n=(n,r)=>[e+n,t+r],i=[[-23,5],[-11,-10],[8,-9],[26,6],[23,22],[9,31],[-9,23],[-21,26]].map(([e,t])=>n(e,t)),a=Math.max(...i.map(e=>r(...e)),r(e,t),r(e+7,t+17))+.5;S(Vg,i,Math.min(...i.map(e=>r(...e)))-4,a,`#bbac84`);for(let e=0;e<i.length;e++){let t=Wg(i[e],i[(e+1)%i.length]),n=t.length;for(let e=0;e<n;e+=4){let r=Math.min(4,n-e);T(t.at,e%8?`#958669`:`#a5967b`,e+r/2,.6,r,1.25,a,a+(e%12?.85:1.55))}e!==3&&e!==4&&(T(t.at,`#735037`,n/2,2,1.8,3.2,a,a+.8),T(t.at,zg,n/2,1.2,.62,4.6,a+.8,a+1.38))}T(n,$,1,5,.24,.24,a,a+15),[`#15317b`,$,`#e53340`].forEach((e,t)=>{v(e,n(1+2*t,5+.6*Math.sin(t)),n(3+2*t,5+.6*Math.sin(t+1)),a+11,a+15)}),m(n(0,11),29,a+4),m(n(1,5),6,a+15),f(`Fort Louis`,2500)}function ee([e,t,n],i,a,o,s,c){let l=Wg(e,t),u=l.length,d=l.at,f=[d(0,-n/2),d(0,n/2),d(u,-n/2),d(u,n/2)],p=Math.max(...f.map(e=>r(...e)))+.4,v=Math.min(...f.map(e=>r(...e)))-1,y=(a-i)/(n/2),b=.45,x=p+i-b*y;T(d,o,u/2,0,u,n,v,p+i);for(let e of[0,u])h(o,g(d(e,-n/2),p+i),g(d(e,n/2),p+i),g(d(e,0),p+a));for(let e of[-1,1]){_(s,g(d(-.45,e*(n/2+b)),x),g(d(u+b,e*(n/2+b)),x),g(d(u+b,0),p+a+.05),g(d(-.45,0),p+a+.05));for(let t of[-.45,u+b])_(c,g(d(t,e*(n/2+b)),x-.3),g(d(t,e*(n/2+b)),x),g(d(t,0),p+a+.05),g(d(t,0),p+a-.25))}return m(d(u/2,0),u/2,p+a),{at:d,L:u,y:p}}function te(e,t,n,r,i,a,o,s,c){T(e,o,t,0,n,n,r,i),T(e,c,t,0,n+.5,n+.5,i-.15,i+.1);let l=Ug(t,0,n+.5,n+.5).map(t=>e(...t));for(let n=0;n<4;n++)h(s,g(l[n],i+.1),g(l[(n+1)%4],i+.1),g(e(t,0),a));m(e(t,0),4,a+1)}function F(e,t,n,r,i,a,o,s,c){if(T(e,$,t,n,.12,r+.35,i-.15,a+.1),T(e,o,t+.06,n,.12,r,i,a),s)for(let[i,s,c]of[[$,.18,.1],[o,0,.13]])h(i,g(e(t+c,n-r/2-s),a),g(e(t+c,n+r/2+s),a),g(e(t+c,n),a+r*.8+s));if(c)for(let o of[-1,1])T(e,c,t+.05,n+o*(r*.78+.2),.1,r*.5,i,a+(s?r*.3:0))}function ne(e,t,n,r,i,a,o,s,c=3.6){for(let l of[-1,1])for(let u=2.4;u<t-1.5;u+=c)if(T(e,$,u,l*n/2,1.3,.14,r+i-.1,r+a+.1),T(e,o,u,l*n/2,1.05,.22,r+i,r+a),s)for(let t of[-1,1])T(e,s,u+t*.95,l*n/2,.6,.18,r+i,r+a)}let re=`#2b4650`;function ie(){let e=`#2f7a68`,t=10.4,{at:n,L:r,y:i}=ee([[6703.7,1882.8],[6696.1,1908.7],t],7.6,11.2,$,`#6f6a60`,e);for(let a=0;a<13;a++)for(let o of[-1,1])T(n,e,r-(a%2?.3:.5)+.06,o*(t/2-(a%2?.3:.5)+.06),a%2?.6:1,a%2?.6:1,i+a*.58,i+a*.58+.46);te(n,r-1.75,3.4,i+9,i+13.4,i+15.2,$,`#6f6a60`,e);for(let t=0;t<7;t++)for(let a of[-1,1])for(let o of[-1,1])T(n,e,r-1.75+o*1.55,a*1.55,.46,.46,i+9.9+t*.5,i+9.9+t*.5+.34);T(n,e,r,0,.16,1.3,i+11.9,i+13.1);let a=Array.from({length:12},(e,t)=>n(r+.09,.72*Math.cos(t*Math.PI/6))),o=e=>[a[e][0],i+11.1+.72*Math.sin(e*Math.PI/6),a[e][1]];for(let e=0;e<12;e++)h(`#f4f4ee`,g(n(r+.09,0),i+11.1),o(e),o((e+1)%12));for(let[e,t]of[[0,.55],[.3,.12]])T(n,zg,r+.12,e/2,.05,e?.4:.08,i+11.06,i+11.06+t);T(n,`#2f8fc4`,r+.02,0,.12,.9,i+8.1,i+9.1),T(n,`#a83a35`,r+.02,0,.14,2.9,i+7,i+7.45);for(let t of[-1,1]){for(let[a,o]of[[1.2,2.9],[4.7,6.4]])F(n,r,t*3.5,1.1,i+a,i+o,re,!1,e);F(n,r,t*.95,.95,i+4,i+6.4,$,!1,e),T(n,$,r+.7,t*1.9,.25,.25,i-.5,i+3.4),T(n,$,r+2.6,t*5.2,.12,6.4,i+.55,i+.75),T(n,$,r+2.6,t*5.2,.12,6.4,i+.1,i+.25);for(let e=0;e<12;e++)T(n,$,r+2.6,t*(2.2+e*.55),.08,.2,i-.4,i+1);T(n,$,r+2.2,t*6.6,.16,.16,i,i+11)}T(n,e,r,0,.2,2.1,i,i+2.7),T(n,$,r+.7,0,1.7,4.4,i+3.3,i+3.6);for(let t=-4;t<=4;t++)T(n,e,r+1.5,t*.52,.07,.07,i+3.6,i+4.4);T(n,e,r+1.5,0,.09,4.4,i+4.4,i+4.5),ne(n,r,t,i,1.2,2.9,re,e),ne(n,r,t,i,4.7,6.4,re,e);let s=E(n,r-1.75,0,.32,8);S(`#c98d2b`,s,i+15,i+15.7);for(let e=0;e<4;e++)h(`#3f7d3a`,g(s[e*2],i+15.7),g(s[(e*2+3)%8],i+15.7),g(n(r-1.75,0),i+16.4));f(`Philipsburg Courthouse`,2200)}function I(){let e=11.2,{at:t,L:n,y:r}=ee([[6509.8,1817.6],[6504.2,1837.6],e],5.6,10.2,`#96694a`,`#837a6e`,$);te(t,n-1.3,1.9,r+9,r+12.2,r+15.2,`#e9e4d8`,`#9a7250`,$),T(t,zg,n-.32,0,.1,.8,r+10.4,r+11.7),T(t,$,n-1.3,0,.1,.1,r+15,r+16.6),T(t,$,n-1.3,0,.1,.75,r+15.9,r+16.05);for(let e of[-1,1])F(t,n,e*3.7,1.15,r+3.3,r+5,re,!0,$),F(t,n,e*3.7,1.2,r+.9,r+2.3,re,!1,$);F(t,n,0,1.6,r+4,r+5.6,re,!0,$),T(t,$,n+.05,0,.2,2,r,r+2.5),T(t,$,n+1.1,0,2.2,3.8,r+2.9,r+3.15);for(let e of[-1,1])T(t,$,n+2,e*1.7,.18,.18,r-.5,r+2.9);for(let e=0;e<4;e++)T(t,Fg,n+2.3+e*.35,0,.35,3.4,r-1,r-.1-e*.18);for(let e=-13;e<=13;e++)Math.abs(e)>2&&T(t,$,n+5,e*.5,.08,.22,r-1.2,r+.5);ne(t,n,e,r,1.4,4,re,$,3.4),f(`Methodist Church`,2e3)}function L(){let e=`#efe2b2`,t=`#b8534b`,n=`#a04a42`,i=13.3,{at:a,L:o,y:s}=ee([[2639.4,-3149.4],[2628.9,-3125.4],i],6.6,10.4,e,t,t);for(let c of[-1,1]){let l=c*i/2,u=c*13.75,d=Math.min(r(...a(7,u)),r(...a(19,u)))-1;for(let t of[7.1,19.2])_(e,g(a(t,l),d),g(a(t,u),d),g(a(t,u),s+4.3),g(a(t,l),s+6));v(e,a(7.1,u),a(19.2,u),d,s+4.3),_(t,g(a(6.7,l),s+6.1),g(a(19.6,l),s+6.1),g(a(19.6,u+c*.4),s+4.3),g(a(6.7,u+c*.4),s+4.3));for(let e of[9.6,13.15,16.7])T(a,$,e,u,1.5,.12,s+.9,s+3.3),T(a,n,e,u,1.25,.2,s+1,s+3.2);F(a,o,c*4.2,1.2,s+1.6,s+3.8,n,!0),m(a(13,u),7,s+6)}te(a,13.15,4.6,s+8,s+14,s+15.4,e,t,$);for(let e of[-1,1])for(let t of[-.9,.9])T(a,zg,13.15+t,e*2.3,.9,.1,s+11.4,s+13),T(a,zg,13.15+e*2.3,t,.1,.9,s+11.4,s+13);F(a,o,0,2.2,s,s+3.1,`#3a2c28`,!0),T(a,`#59646a`,o+.1,0,.14,5,s+5.6,s+6.2);let c=Array.from({length:12},(e,t)=>[a(o+.12,.7*Math.cos(t*Math.PI/6)),s+7.9+.7*Math.sin(t*Math.PI/6)]);for(let e=0;e<12;e++)h(`#f4f1e6`,g(a(o+.12,0),s+7.9),g(...c[e]),g(...c[(e+1)%12]));T(a,$,o,0,.14,.14,s+10.4,s+12),T(a,$,o,0,.14,.9,s+11.3,s+11.45);for(let e=0;e<6;e++)T(a,Fg,o+.6+e*.4,0,1.2,5.5-e*.1,s-3,s-.05-e*.17);f(`Église Saint-Martin de Tours`,2200)}function ae(){for(let{loop:e,floorY:t,Htop:r,obb:i}of n.hangars?.value||[]){if(!i){let t=e=>g(e[0]<-646.8?[-686,-19]:[-604,-32],r+5.6);e.forEach((n,i)=>{let a=e[(i+1)%e.length];h(`#a9b4bc`,g(n,r+.08),g(a,r+.08),t(a)),t(n)[0]!==t(a)[0]&&h(`#a9b4bc`,g(n,r+.08),t(a),t(n))})}e.forEach((n,i)=>{let{at:a,length:o}=Wg(n,e[(i+1)%e.length]),s=(e,t,n,r,i,o)=>v(e,a(t,-r),a(t+n,-r),i,o);if(s(`#184257`,0,o,.14,r-1.54,r+.1),s(Bg,0,o,.16,r-1.54,r-1.33),s(Rg,0,o,.13,t-.5,t+.62),o<16)return;let c=Math.ceil(o/36),l=o/c;for(let e=0;e<c;e++){let n=e*l,o=(l-3)/6;s(zg,n+1,l-2,.24,t,r-1.6),T(a,Rg,n+l/2,-.46,l-1,.9,r-1.95,r-1.58,$);for(let c=0;c<6;c++){let l=n+1.5+o*c,u=.33+.09*Math.abs(c-2.5);s(c%2?`#a4b6bc`:`#c2ced1`,l,o-.12,u,t+.12,r-2.05),s(Ig,l+.12,o-.35,u+.05,r-4.2,r-3.1),s(Rg,l,o-.12,u+.05,t+.12,t+.41),h(`#948678`,g(a(l+.34,-u-.06),r-2.1),g(a(l+.62,-u-.06),r-2.1),g(a(l+.4,-u-.06),r-2.4-(i+e+c*3)%7*.08))}for(let e=0;e<3;e++)s(e===2?Bg:$,n+1.2+e*.84,.58,.24,r-1.1,r-.22);T(a,`#e6a22b`,n+.75,-.8,.29,.29,t-.2,t+1.35)}})}for(let[e,t]of Re.hotels.slice(0,3).entries()){let n=Math.max(...t.map(e=>r(...e)))+.35,i=D[e],a=n+3.4*i;t.forEach((r,o)=>{let{at:s,length:c}=Wg(r,t[(o+1)%t.length]);if(c<9)return;let l=Math.floor(c/4.3),u=(c-.76)/l;T(s,e===1?`#ab563f`:$,c/2,-.68,c,2.34,a+.56,a+.92);for(let t=0;t<l;t++){let r=.38+t*u;t%4==0&&T(s,e===0?`#e6eae9`:`#c46b52`,r,-.96,.45,1.92,n,a+1.25);for(let e=1;e<i;e++){let i=n+e*3.4;v((t+e*3)%5?`#458092`:`#b7d1d6`,s(r+.22,-.19),s(r+u*.43,-.19),i+.31,i+2.92),v(Rg,s(r+.2,-1.52),s(r+u-.2,-1.52),i+.29,i+.43),(t+2*e+o)%4==0&&(T(s,`#a45336`,r+u*.55,-1.59,1.78,.48,i+1.09,i+1.44),T(s,`#487434`,r+u*.55,-1.59,1.97,.58,i+1.44,i+1.84))}}})}f(`Airport detail`,1550)}let oe;function R(){for(let[e,t]of Re.hotels.entries()){let n=Math.max(...t.map(e=>r(...e)))+.35,i=e===3?5.5:3.4;t.forEach((r,a)=>{let{at:o,length:s}=Wg(r,t[(a+1)%t.length]);if(s<5)return;let c=Math.max(1,Math.floor(s/4.3)),l=(s-.76)/c;for(let t=0;t<D[e];t++)for(let r=0;r<c;r++){let s=Math.sin(e*97+a*17+t*37+r*11+1)*43758.5453,c=s-Math.floor(s);if(t&&c<.48)continue;let u=.38+r*l,d=n+t*i,f=c>.93?`#9eaeb9`:c>.77?`#f2cca1`:c>.62?`#d29354`:`#93633f`,p=d+(t&&e!==3?1.18:.4),m=d+i-.56,h=e===3?.54:.31;(!t||c>.68)&&v(f,o(u+h,-.28),o(u+l*.48,-.28),p,m),v(f,o(u+l*.52,-.28),o(u+l-h,-.28),p,m)}})}oe=f(`Maho windows`,2200,e(new ve({vertexColors:!0,side:2,transparent:!0,forceSinglePass:!0,blending:2,depthWrite:!1,fog:!1}))),oe.renderOrder=901}let se=!1,z=!1,ce=!1,B=e=>{!se&&(e||a===`sxm`)&&(O(),se=!0),e&&!z&&(k(),j(),M(Re.causeway,!0),M(Re.bascule,!1),P(),ie(),I(),L(),z=!0)};return o.userData.prepare=B,o.userData.roofAt=(e,t)=>c.get(p(Math.floor(e/16),Math.floor(t/16)))||0,o.userData.update=(e,t,r,i)=>{(r||i>.1)&&B(r),t&&se&&!ce&&(ae(),ce=!0);let s=r&&n.harbour?.value;s&&!oe&&R();for(let n of o.children){if(n===oe&&!s){n.visible=!1;continue}let i=n.geometry.boundingSphere;n.visible=(n.name===`Airport detail`?t>0&&(r||a===`sxm`):r||a===`sxm`&&n.name===`Maho resorts`)&&e.position.distanceTo(i.center)<i.radius+n.userData.range*(t?1:.84)}},o}var Kg=0,qg=1,Jg=2,Yg=3,Xg=4,Zg=5,Qg=6,$g=7,e_=8,t_=9,n_=10,r_=11,i_=12,a_=13,o_=2*Math.PI;function s_(e,t=!0){let n=[],r=[],i=new x;function a(e,t,a,o,s){i.setHex(e);for(let e of s?[t,a,o,t,o,s]:[t,a,o])n.push(...e),r.push(i.r,i.g,i.b)}function o(e,t,n,r=8){let i;for(let[o,s,c,l]of n){let n=[];for(let e=0;e<r;e++)n.push([c*Math.cos(e*o_/r),s+l*Math.sin(e*o_/r),o]);if(i)for(let o=0;o<r;o++){let s=(o+1)%r;a(o<r/2?e:t,i[o],n[o],n[s],i[s])}i=n}}function s(e){for(let t of[-1,1]){let n,r;for(let[i,o,s,c,l]of e){let e=[i*t,o,s],u=[i*t,o,c];n&&a(l,n,r,u,e),n=e,r=u}}}function c(e,t,n,r,i=r){let o=n[1]-t[1],s=n[2]-t[2],c=Math.hypot(o,s)||1,l=([e,t,n],r)=>[[e+r,t,n],[e,t-r*s/c,n+r*o/c],[e-r,t,n],[e,t+r*s/c,n-r*o/c]],u=l(t,r),d=l(n,i);for(let t=0;t<4;t++)a(e,u[t],u[(t+1)%4],d[(t+1)%4],d[t])}if(e===e_){let e=0xb87d46,t=0xeee5d8,n=3615527;o(e,t,[[-.49,.56,.05,.08],[-.34,.55,.167,.185],[.07,.544,.19,.215],[.32,.57,.133,.17],[.39,.61,.062,.11]]),c(e,[0,.57,.22],[0,.89,.407],.17,.095),o(n,e,[[.34,.88,.044,.05],[.46,.891,.111,.123],[.635,.824,.066,.063],[.68,.82,.043,.04]]),c(t,[0,.68,-.39],[0,.81,-.53],.045,.024);for(let t of[-1,1]){let r=t*.107;for(let t of[-.31,.245]){let i=[r,.23,t+Math.sign(t)*.048];c(e,[r,.55,t],i,.083,.04),c(n,i,[r,-.05,t],.04,.029)}c(0xd1b490,[r*.53,.96,.446],[r*.78,1.134,.346],.035,.017),c(n,[r*.78,1.134,.346],[r,1.18,.275],.018,.001),a(e,[r*.6,.96,.419],[r*2,.813,.329],[r*.76,.9,.51])}}else if(e===i_){let e=0x9a6a45,t=0xe9dcc8,n=3089954;o(e,t,[[-1.02,1.02,.1,.14],[-.86,1.02,.29,.32],[-.3,.98,.36,.38],[.35,.98,.34,.38],[.72,1.06,.23,.31],[.9,1.12,.14,.2]],10),c(e,[0,1.1,.75],[0,1.34,1.14],.25,.15),o(e,t,[[1.02,1.36,.09,.1],[1.18,1.38,.15,.16],[1.42,1.27,.1,.115],[1.58,1.19,.085,.08],[1.62,1.18,.05,.05]]),c(e,[0,1.2,-.98],[0,.5,-1.12],.03,.022),c(n,[0,.5,-1.12],[0,.36,-1.12],.05,.02);for(let r of[-1,1]){let i=r*.21;for(let t of[-.76,.56])c(e,[i,.85,t],[i,.42,t+.02],.13,.065),c(e,[i,.42,t+.02],[i,.08,t],.06,.05),c(n,[i,.1,t],[i,-.05,t+.02],.065,.07);c(t,[r*.1,1.5,1.14],[r*.27,1.64,1.18],.03,.008),a(e,[r*.12,1.46,1.1],[r*.36,1.4,1.06],[r*.14,1.38,1.16])}}else if(e===a_){let e=0xd98f35,t=0xc8241c;o(0xa2481d,5974552,[[-.15,.27,.03,.04],[-.06,.24,.085,.085],[.06,.23,.085,.09],[.14,.27,.05,.06]]),c(e,[0,.27,.11],[0,.42,.17],.06,.036),o(e,e,[[.12,.43,.02,.03],[.17,.44,.038,.042],[.225,.435,.02,.02]],6),c(0xe0b050,[0,.435,.215],[0,.42,.27],.014,.002),a(t,[0,.47,.12],[0,.545,.15],[0,.475,.215]),a(t,[0,.42,.2],[0,.36,.2],[0,.41,.17]);for(let e=0;e<5;e++){let t=e/4,n=(e-2)*.014;a(1519659,[n,.27,-.1],[n+.012,.4+.1*Math.sin(t*3),-.2-.06*t],[n,.44-.22*t,-.3+.03*t])}for(let e of[-.035,.035])c(0xd9a53a,[e,.18,.01],[e,-.02,.03],.014,.011)}else if(e===t_){o(6127931,0xb6bf66,[[-1.01,0,.004,.003],[-.5,.066,.034,.039],[-.27,.098,.071,.071],[.03,.113,.109,.1],[.25,.119,.078,.073],[.328,.155,.085,.084],[.468,.137,.046,.032]]);for(let e=0;e<21;e++){let t=.26-e*.034,n=.204-.32*Math.max(0,-t-.04);a(3426613,[0,n-.045,t],[0,n+.1-e*.004,t-.031],[0,n-.045,t-.04])}a(0xd18738,[0,.14,.39],[0,.012,.309],[0,.09,.184]);for(let e of[-1,1])for(let t of[-.17,.2])c(5465907,[e*.056,.1,t],[e*.17,.059,t+.065],.04,.031),c(7902531,[e*.17,.059,t+.065],[e*.182,-.028,t-.024],.033,.02)}else if(e===$g){let e=0xf2f3eb;o(e,0xc9d7df,[[-.35,.04,.01,.02],[-.05,0,.084,.082],[.176,.03,.069,.073],[.26,.115,.045,.047]]),c(e,[0,.09,.22],[0,.158,.13],.054,.032),c(e,[0,.155,.13],[0,.19,.295],.041,.047),c(0xefab24,[0,.19,.29],[0,.18,.47],.026,.002);for(let e of[-.026,.026])c(3224366,[e,-.04,0],[e,-.073,-.56],.014,.009);s([[.04,.03,.11,-.152],[.34,.123,.18,-.165,e],[.61,.04,.056,-.179,e],[.74,0,-.096,-.167,0xcbd3dd]])}else if(e<=Jg){let t=e===Kg,r=e===qg,i=1581619,a=t?7629153:r?i:0xbcc8cd,l=t?0xffedba:2302506,u=t?5721160:r?3156019:0xfffdf2,d=t?0xe6b865:r?9410712:0xc9583a;o(a,u,[[-.45,.02,.01,.01],[-.17,0,.112,.1],[.085,0,.126,.127],[.21,.03,.072,.089],[.24,.08,.046,.052]]),o(l,r?0xb53223:u,[[.13,.09,.04,.06],[.22,.126,.079,.074],[.3,.117,.061,.063],[.34,.11,.022,.022]]),o(d,t?0x9b6445:d,[[.29,.1,.058,.041],[.38,.092,.041,t?.062:.022],[t?.675:.471,.065,.006,.009]],6);let f=r?1.15:1.09;if(t){c(0xdfd5bb,[0,.13,.189],[0,.055,.078],.067,.057),o(0xb47547,9983288,[[.28,.073,.04,.02],[.362,.034,.044,.054],[.604,.066,.009,.009]],6),s([[.13,.07,.09,-.064],[.41,.12,.108,-.073,0xafa9a0],[.715,.083,.071,-.097,9867661]]),s([[.04,.04,.118,-.225],[.41,.11,.139,-.237,a],[.72,.075,.083,-.233,5525068],[.962,.038,-.006,-.207,i]]);for(let e=0;e<6;e++){let t=-.03-e*.033;s([[.88,.054,t+.064,t-.029],[1.153-.009*e*e,.079-e*.004,t-.072,t-.095,i]])}}else s([[.035,.028,.105,-.167],[.36,.112,.096,-.15,a],[.62,.19,.206,-.035,a],[.88,.069,.035,-.163,a],[f,-.024,-.24,-.253,i]]);if(s([[0,.02,-.25,r?-.37:-.57],[.093,.028,-.31,r?-.565:-.566,a],[r?.185:.15,.039,r?-.756:-.545,r?-.815:-.55,a]]),e===Jg)for(let e=0;e<n.length;e++)n[e]*=.57}else if(e===Yg){o(7828018,0xe1b773,[[-.57,0,.016,.012],[-.34,.035,.31,.126],[.04,.061,.411,.182],[.375,.049,.29,.104],[.49,.02,.08,.04]],10),o(6909500,0xdcbb75,[[.405,.01,.078,.056],[.584,.032,.095,.083],[.703,.017,.049,.036],[.721,0,.01,.01]]);for(let e=-2;e<=2;e++){let t=e*.133,n=.247-.68*(t-.04)**2;a(5265712,[0,n,t-.067],[.103,n-.013,t],[0,n,t+.066],[-.103,n-.013,t])}s([[.198,0,.37,.213],[.482,.022,.387,.212,6582858],[.694,0,.219,.073,8819534],[.903,0,-.099,-.116,5661756]]),s([[.159,0,-.21,-.406],[.34,.012,-.34,-.536,6976839],[.4,0,-.55,-.601,5661756]])}else if(e===Xg)o(3426388,0xbbcebd,[[-.49,0,.03,.01],[-.05,0,.251,.108],[.371,.019,.173,.069],[.522,.049,.087,.027],[.55,.053,.01,.01]]),s([[0,.012,.392,-.459],[.272,0,.33,-.409,3426388],[.624,.031,.163,-.281,4150109],[.94,.09,-.172,-.213,2570562]]),o(2504256,4608082,[[-1.86,.03,.007,.005],[-.74,0,.017,.015],[-.32,.01,.052,.042]],4);else if(e===n_){let e=2832964,t=0xd5dedd;o(e,6122868,[[-6.1,.1,.1,.14],[-4.6,.12,.42,.52],[-2.6,.08,.98,1.02],[-.4,0,1.42,1.42]],14),o(e,t,[[-.4,0,1.42,1.42],[1.5,-.05,1.5,1.5],[3.2,-.02,1.32,1.24],[4.7,.05,.98,.8],[5.8,.1,.56,.42],[6.4,.12,.16,.12]],14);for(let e=0;e<7;e++){let t=3.6+e*.38,n=.98-e*.135;for(let e of[-.34,0,.34])c(4609630,[e,n-.05-Math.abs(e)*.4,t],[e,n+.12-Math.abs(e)*.4,t+.03],.09,.03)}for(let e=0;e<7;e++){let t=(e-3)*.3,n=Math.sqrt(Math.max(0,1-(t/1.5)**2));c(9411742,[t,-1.5*n-.03,1.2],[t*.75,-.98*n+.02,4.2],.035,.03)}a(e,[0,1,-2],[0,1.78,-2.75],[0,1.02,-3.1]);for(let n of[-1,1]){let r=(e,t,r)=>[n*(1.2+e),t,r];a(t,r(0,-.5,2.2),r(2,-.75,1.5),r(1.9,-.75,.6),r(0,-.5,.9)),a(e,r(2,-.75,1.5),r(4,-1,.2),r(3.6,-1,-.35),r(1.9,-.75,.6));let i=(e,t)=>[n*e,.12,t];a(e,i(0,-5.6),i(1.5,-6.3),i(1.25,-7.1),i(0,-6.75)),a(e,i(1.5,-6.3),i(2.5,-7.35),i(1.25,-7.1))}}else if(e===r_)o(5661802,0xd6dcd6,[[-1.05,.03,.02,.03],[-.62,.01,.085,.1],[0,0,.19,.19],[.5,0,.18,.16],[.9,.02,.12,.08],[1.1,.03,.02,.02]],8),s([[.1,-.06,.42,.12],[.62,-.14,.04,-.14,4872286]]),s([[.05,-.04,-.45,-.62],[.2,-.08,-.62,-.7,4872286]]),a(4872286,[0,.17,.2],[0,.5,-.1],[0,.17,-.18]),a(4872286,[0,.03,-.95],[0,.42,-1.42],[0,.02,-1.12]),a(4872286,[0,.03,-1],[0,-.2,-1.28],[0,0,-1.12]);else if(e===Zg){o(1534345,0xcee6da,[[-.175,0,.012,.016],[-.014,0,.064,.095],[.118,.009,.044,.058],[.188,0,.006,.006]],6),a(2187644,[0,.047,-.12],[0,.155,-.052],[0,.082,.059]),s([[.04,.018,.058,-.052],[.135,-.01,-.052,-.105,0xe4c14a]]);for(let e of[-1,1])a(0xe4c14a,[0,0,-.13],[0,e*.094,-.27],[0,0,-.205])}else o(5402240,0xbac9cd,[[-1.12,0,.064,.041],[-.684,.04,.115,.126],[-.132,.094,.228,.223],[.428,.082,.225,.222],[.784,.088,.167,.167],[.923,.06,.109,.089],[1.121,.042,.051,.039],[1.15,.05,.006,.008]],10),s([[.14,0,.482,.252],[.404,-.124,.192,.056,4805991],[.512,-.17,-.047,-.062,3493217]]),s([[0,0,-.966,-1.179],[.197,0,-1.045,-1.214,4545897],[.375,.02,-1.272,-1.287,3426649]]),a(3888483,[0,.276,.133],[0,.292,-.338],[0,.41,-.248],[0,.569,-.32]);let l=n.length/3,u=[];if(e===n_)for(let e=0;e<340;e++){let t=e>=280,i=t=>{let n=Math.sin(e*t)*43758.5;return n-Math.floor(n)},a=i(12.99),o=i(78.23),s=6.283*i(37.7),c=t?(.1+1.1*a)*o:1.2+4.2*a,l=t?.12+.6*a:.14+.95*i(5.1)**3,d=[c*Math.sin(s),t?5*a:.2+5.4*o*o*(1.2-a),t?3.4+c*Math.cos(s):1.6*c*Math.cos(s)];for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])n.push(...d),r.push(1,1,1),u.push(e,t,l)}else if(t&&(e===Kg||e===Qg))for(let e=0;e<28;e++){let t=e*o_/28,n=.8+.34*Math.cos(e*2.7),r=n*Math.sin(t),i=n*Math.cos(t),o=.2+e%4*.47/3;a(0xf1fffe,[r-.085*i,o,i+.085*r],[r+.085*i,o,i-.085*r],[r*1.2,o+.155,i*1.2])}let d=new Ht,f=new Float32Array(n.length/3);return f.fill(1,l),e===n_&&f.fill(2,f.length-360),d.setAttribute(`spray`,new yt(f,1)),d.setAttribute(`position`,new yt(n,3)),d.setAttribute(`color`,new yt(r,3)),d.computeVertexNormals(),u.length&&(d.attributes.normal.array.set(u,l*3),d.addGroup(0,l,0),d.addGroup(l,1/0,1)),d}var c_=`
  uniform float clock;
  uniform vec3 sunDir;
  uniform int kind;
  attribute vec4 track;
  attribute vec2 rhythm;
  attribute float spray;
  varying vec3 paint, puff;  // puff: place on a flake of spray, and how solid it is
  void main(){
    puff = vec3(0., 0., 1.);
    float t = clock + dot(modelMatrix[3].xz, vec2(.009,-.023));
    bool landed = kind == 8 || kind == 9 || kind > 11;
    float a = track.z + (landed ? dot(modelMatrix[3].xz,vec2(.31,.41)) : t * track.w);
    float phase = rhythm.x;
    float lift = track.y, bank = .0, pitch = .0;
    vec3 p = position * rhythm.y;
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
      float age = kind == 0 ? mod(t + phase * 2.4 - 7.96,18.) : mod(t - phase - 2.47,6.);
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
    if (kind == 12 || kind == 13) {
      // A cow takes its time over a mouthful, a hen pecks three times in a row.
      vec2 hinge = kind == 12 ? vec2(1.12, .72) : vec2(.25, .08);
      float nod = kind == 12 ? 1.05 * smoothstep(-.5, .4, sin(.33*t + phase)) + .05*sin(2.6*t) : 1.35 * smoothstep(.2,.9,sin(7.*t + phase)) * step(.1, sin(.8*t + phase));
      nod *= smoothstep(hinge.y, hinge.y + (kind == 12 ? .3 : .05), position.z);
      vec2 neck = p.yz - rhythm.y * hinge;
      p.yz += mat2(cos(nod)-1.,sin(nod),-sin(nod),cos(nod)-1.) * neck;
      if (kind == 12) p.x += .16 * max(0., 1.1 - position.y) * smoothstep(-1., -1.08, position.z) * sin(1.7*t + phase);
    } else if (kind == 10) {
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
    } else if (kind == 8) {
      // Grazing turns the head and neck about the shoulders.
      float nod = 1.12 * smoothstep(-.35,.6,sin(.91*t+phase)) * smoothstep(.65,.78,position.y);
      vec2 neck = p.yz - rhythm.y*vec2(.59,.24);
      p.yz += mat2(cos(nod)-1.,sin(nod),-sin(nod),cos(nod)-1.) * neck;
    } else if (kind == 9) {
      p.x += .19*max(0.,-p.z-.26)*sin(2.*t + phase + 4.*p.z);
      p.y += .019*smoothstep(.16,.37,p.z)*sin(3.8*t+phase);
    } else if (kind <= 2 || kind == 7) {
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
    vec3 n = turn*normal;
    vec3 pigment = color;
    if (kind == 5) pigment *= mix(vec3(.45,.9,1.),vec3(2.1,1.25,.45),fract(phase));
    if (kind == 8) pigment *= mix(vec3(.52,.41,.34),vec3(1.24),fract(phase));
    paint = pigment * (vec3(.51,.58,.69) + vec3(.78,.69,.56)*abs(dot(n,sunDir)));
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
    paint = mix(paint,vec3(.42,.59,.75),smoothstep(170.,kind == 10 ? 2600. : 640.,-eye.z)*.72);
    gl_Position = projectionMatrix * eye;
  }`,l_=`
  varying vec3 paint, puff;
  void main(){
    gl_FragColor = vec4(paint, puff.z * (1. - smoothstep(.25, 1., length(puff.xy))));
    #include <colorspace_fragment>
  }`;function u_(e,t,n,r,i=n){let a=e(s_(i,i===n));a.setAttribute(`track`,new G(Float32Array.from(r.flatMap(e=>e.slice(0,4))),4)),a.setAttribute(`rhythm`,new G(Float32Array.from(r.flatMap(e=>e.slice(4))),2)),a.instanceCount=r.length;let o=Math.max(...r.map(([e,t])=>Math.hypot(e,t)))+13;a.boundingSphere=new Y(new J,o);let s=r=>e(new ut({depthWrite:!r,side:2,vertexColors:!0,transparent:n===n_,forceSinglePass:!0,uniforms:{clock:t.clock,sunDir:t.sunDir,kind:{value:n}},vertexShader:c_,fragmentShader:l_})),c=n===n_?[s(),s(!0)]:s();return(e,t,r)=>{let i=new C(a,c);return i.position.set(e,t,r),i.name=[`pelicans`,`frigatebirds`,`gulls`,`turtles`,`rays`,`fish`,`dolphins`,`egrets`,`goats`,`iguanas`,`whales`,`sharks`,`cows`,`hens`][n],i.userData.high=n<=Jg||n===$g,i}}var d_=[[-1320,146],[5450,-6800],[-2e3,-550],[-2150,-1400],[-2850,-900],[-500,750],[1e3,280],[2550,1900],[4450,2550],[6210,1980],[6820,2180],[9830,-4400],[9260,-5550],[10100,-7500],[7350,-9070],[3150,-5700],[2020,-3370],[5750,-7200]],f_=[[-1800,250],[-3150,-500],[800,380],[4750,-7850],[5250,-7050],[1550,-3140]],p_=[[-2300,1150],[2600,3300],[5e3,-8300],[11600,-5200]];function m_(e,t,n,r,i){let a=new Ye;a.name=`Wildlife`;let o=u_(e,n,Kg,[[32,1.4,.1,.283,0,1.04],[29,2,.45,.283,1.4,.92],[35,1.8,.86,.283,4.5,1],[31,2.6,1.22,.283,3,1.05],[33,2.1,1.62,.283,5.2,.96]]),s=u_(e,n,qg,[[41,4,0,-.249,2,1],[34,0,1.2,-.31,0,.94],[51,9,2.7,-.221,4,.98],[32,6,3.4,-.262,2.7,1.06]]),c=u_(e,n,Jg,Array.from({length:8},(e,t)=>[15+3*t,5+t*1.8,t*1.15,8.5/(15+3*t),t,1-t%3*.04])),l=u_(e,n,$g,[[24,3.5,.1,.31,.3,1],[26,4,.28,.31,2.1,.94],[27,3.6,.47,.31,3.6,1]]),u=u_(e,n,Yg,[[9,-.52,.8,.064,2,.94],[13,-.82,2.25,.052,5,.71]]),d=u_(e,n,Xg,[[14,-.81,1,-.12,1,1],[17,-1.05,1.14,-.12,1.5,.82]]),f=u_(e,n,Zg,Array.from({length:32},(e,t)=>[8+Math.sin(t*2.4)*1.5,-.49-.21*Math.sin(t*1.7),.03*t,.205,2.7*t,.86+.2*Math.cos(t)])),p=u_(e,n,Zg,Array.from({length:18},(e,t)=>[15+Math.sin(t*2.1)*2.5,-.62-.25*Math.sin(t*1.3),.085*t,-.13,1.9*t,2.3+.5*Math.cos(t*1.7)])),m=u_(e,n,r_,[[27,-.62,.3,.045,0,1],[33,-.7,2.6,-.04,2.2,.82]]),h=u_(e,n,$g,Array.from({length:6},(e,t)=>[62-.5*t,2.4+.1*t,-.052*t,.17,-.42*t,1.05-.02*t]),Kg),g=u_(e,n,n_,[[150,0,0,.017,0,1]]),_=u_(e,n,Qg,[[88,0,0,.076,0,1],[83,0,-.05,.076,1.3,.86],[87,0,-.098,.076,2.9,.97]]);for(let[e,[n,r]]of d_.entries()){if(t.far.offshore(n,r)<39)continue;let i=new Ye;i.position.set(n,0,r),(e<2||e%3)&&i.add(o(0,0,0)),(e<2||e%2)&&i.add(c(0,0,0)),(e<2||e%4==0)&&i.add(s(0,46,0)),(e===1||e%3==0)&&i.add(l(0,0,0)),i.add(f(12,0,-9)),e%3!=1&&i.add(p(-14,0,6)),e%3==2&&i.add(m(6,0,4)),(e<2||e%4==1)&&i.add(h(0,0,0)),(e<2||e%2)&&i.add(u(15,0,9)),(e<2||e%2==0)&&i.add(d(-8,0,0)),a.add(i)}i===`sxm`&&a.add(h(-1990,84,235),s(-1900,60,120));for(let[e,n]of f_)t.far.offshore(e,n)>115&&a.add(_(e,0,n));for(let[e,n]of p_)t.far.offshore(e,n)>350&&a.add(g(e,0,n));for(let[e,t]of i===`sxm`?[[-3330,505],[-1080,113],[-411,46]]:[[-2600,384],[-925,106],[-528,53]]){let[n,,o]=r.world(e,i===`sxm`?-74:74);a.add(s(n,t,o))}let v=!1;function y(r){let i=u_(e,n,e_,[[0,0,.37,1,2.72,1]]),o=u_(e,n,t_,[[0,0,.18,1,.56,1]]),s=u_(e,n,i_,[[0,0,.5,1,1.3,1]]),c=u_(e,n,a_,[[0,0,.9,1,.4,1.25]]);for(let[e,n,l]of[[4740,-5010],[6850,-5830],[8190,-2680],[1630,-2220],[3500,540],[8600,-6500],[2740,-3850],[5470,-6220],[4300,-3300,s],[7300,-3900,s],[6400,-900,s],[9e3,-1500,s],[5e3,60,c],[5600,-6350,c],[1900,-420,c],[9150,-5900,c]]){let s=0;for(let c=1;c<=80&&s<5;c++){let u=e+Math.cos(c*2.4)*c,d=n+Math.sin(c*2.4)*c,f=r.ground(u,d);if(f<3||t.far.offshore(u,d)>0||r.onRoad(u,d,3)||r.building(u,d,3)>0||Math.abs(r.ground(u+1,d)-f)+Math.abs(r.ground(u,d+1)-f)>.115)continue;let p=(l||(s%3?i:o))(u,f,d);s++,p.visible=!1,a.add(p)}}a.updateMatrixWorld(!0),v=!0}return a.updateMatrixWorld(!0),a.traverse(e=>{e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1}),a.userData.update=(e,t,n,r,i)=>{if(n&&i&&!v&&y(i),a.visible=n||r>.22&&r<.81,!a.visible)return;let o=t?520:430;for(let r of a.children){let i=e.position.distanceToSquared(r.position);if(r.name===`goats`||r.name===`iguanas`||r.name===`cows`||r.name===`hens`)r.visible=!!n&&i<15625;else if(r.name===`whales`)r.visible=i<576e4;else if(r.matrixWorldAutoUpdate=r.visible=i<o*o,r.visible)for(let e of r.children){let n=e.userData.high?o:t?200:148;e.visible=i<n*n}}},a}function h_(e,t,n){let r=e(new ut({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{noiseMap:{value:t},depth:{value:0},travel:{value:0},aspect:{value:1},ahead:{value:new i(.5,.5)}},vertexShader:`varying vec2 vUv;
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
          vec2 p=q*zoom+dir*.05+float(i)*3.7+vec2(.007,-.014)*travel;
          float billow=texture2D(noiseMap,p*.21,1.5).r;
          n+=w*(.58*billow+.42*texture2D(noiseMap,p*.72+billow*.13+.4).r);
        }
        float body=smoothstep(0.,1.,depth*1.9-.62*(1.-n)-.12*min(far,1.));
        float opacity=max(body,smoothstep(.72,1.,depth));
        vec3 fold=vec3(.66,.70,.75), lit=vec3(.95,.955,.95);
        vec3 c=mix(fold,lit,clamp(.18+.75*n+.35*vUv.y,0.,1.));
        gl_FragColor=vec4(c,opacity);
        ${n}
      }`})),a=new C(e(new K(2,2)),r);return a.frustumCulled=!1,a.renderOrder=10,a}var g_=Math.PI/180,__=-.48,v_=(e,...t)=>e.roundRect?e.roundRect(...t):e.rect(...t.slice(0,4)),y_=[[-128,.05],[-88,.045],[-50,.036],[0,.026],[50,.036],[88,.045],[128,.05]],b_=(e,t,n,r)=>i=>{let a=i*g_;return[e*Math.sin(a),t-n*(1-Math.cos(a)),-r*Math.cos(a)]},x_=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),S_=e=>t=>{let n=1;for(;n<y_.length-1&&t>y_[n][0];)n++;let r=y_[n-1][0],i=y_[n][0];return x_(e(r),e(i),(t-r)/(i-r))},C_=S_(b_(1.34,-.2,.05,1.5)),w_=S_(b_(1.06,.47,.03,1.02)),T_=`#0a0d0f`,E_=`#ffc72c`,D_=`#58d68d`,O_=`#eef2f3`,k_=`#7b868c`,A_=`#7fdcea`,j_=2048,M_=768,N_=384,P_=(e,t,n=600)=>{e.font=`${n} ${t}px Geist, system-ui, sans-serif`},F_=(e,t,n,...r)=>{e.strokeStyle=t,e.lineWidth=n,e.beginPath();for(let t=0;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()},I_=(e,t,n,r,i,a,o=`center`,s=700)=>{P_(e,a,s),e.fillStyle=i,e.textAlign=o,e.fillText(t,n,r)};function L_(){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=j_,e.height=M_,t.fillStyle=`#363b3e`,t.fillRect(0,0,j_,M_);let n=t.createLinearGradient(0,0,0,430);n.addColorStop(0,`#2c3134`),n.addColorStop(.25,`#4a5054`),n.addColorStop(1,`#3d4346`),t.fillStyle=n,t.fillRect(0,0,j_,430);for(let e of[.5,412,846,1200,1634,2047])F_(t,`#23282a`,3,e,0,e,430);for(let[e,n]of z_){let n=(e+1.02)/2.04*j_;t.fillStyle=`#15181a`,t.beginPath(),v_(t,n-15,40,331.1764705882353,336,20),t.fill(),t.strokeStyle=`#6b7377`,t.lineWidth=2.5,t.stroke();for(let e=0;e<5;e++)t.fillStyle=`#2b3033`,t.fillRect(n+24+e*223.1764705882353/4,382,30,15)}for(let[e,n]of[[424,18],[838,18],[1212,18],[1624,18],[424,412],[1624,412],[18,18],[2030,18]])t.fillStyle=`#1b1f21`,t.beginPath(),t.arc(e,n,7,0,7),t.fill(),F_(t,`#7d868a`,2,e-4,n-4,e+4,n+4);I_(t,`CAPT`,90,416,`#aeb8bc`,17),I_(t,`F/O`,1958,416,`#aeb8bc`,17),I_(t,`GEAR`,1022,408,`#c9d0d3`,18),t.fillStyle=`#23282b`,t.fillRect(0,436,j_,130),t.fillStyle=`#3e4549`,t.beginPath(),v_(t,330,444,1388,112,14),t.fill(),R_.forEach(([e,n],r)=>{let i=380+r*336;I_(t,e,i,468,`#c9d0d3`,19,`left`),t.fillStyle=`#060809`,t.beginPath(),v_(t,i,478,158,62,5),t.fill(),I_(t,n,i+146,524,`#ffb347`,46,`right`);for(let e of[0,1])t.fillStyle=`#191d1f`,t.fillRect(i+252,474+e*38,42,30),t.fillStyle=(r+e)%3?`#4d575b`:D_,t.fillRect(i+260,482+e*38,26,4)}),t.fillStyle=`#4a5155`,t.fillRect(0,570,j_,198);for(let e=0;e<3;e++)for(let n=0;n<27;n++){let r=22+n*75,i=588+e*60,a=(e*7+n*5)%11;n%7==6?F_(t,`#2b3033`,5,r+24,i-10,r+24,i+50):a===3?(t.fillStyle=`#14181a`,t.beginPath(),t.arc(r+24,i+22,19,0,7),t.fill(),F_(t,`#e3e8ea`,5,r+24,i+22,r+24+13*Math.sin(n),i+22-13*Math.cos(n))):(t.fillStyle=`#1d2123`,t.fillRect(r+2,i,44,42),t.fillStyle=`#dfe5e7`,t.fillRect(r+8,i-7,32,3),(a===1||a===6)&&(t.fillStyle=a===1?D_:E_,t.fillRect(r+9,i+27,30,6)))}let r=new le(e);return r.colorSpace=vt,r.minFilter=ne,r.anisotropy=8,r}var R_=[[`SPD`,`140`],[`HDG`,`095`],[`ALT`,`2000`],[`V/S`,`-700`]],z_=[[-.86,0],[-.52,1],[-.15,2],[.22,1],[.56,0]];function B_(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=N_;t.width=r*3,t.height=r;let i=e.island.texture,a=document.createElement(`canvas`),o=a.getContext(`2d`);a.width=640,a.height=Math.round(640*(i.z1-i.z0)/(i.x1-i.x0)),o.drawImage(e.satellite.image,0,0,a.width,a.height),o.globalCompositeOperation=`multiply`,o.fillStyle=`#8fd6b4`,o.fillRect(0,0,a.width,a.height);let s=`rgb(${[...o.getImageData(2,2,1,1).data].slice(0,3)})`,c=new le(t);c.colorSpace=vt,c.minFilter=at,c.generateMipmaps=!1;let l=(e,t,i,a,o,s)=>{n.save(),n.beginPath(),n.rect(e,34,t,316),n.clip(),n.fillStyle=`#20272bd9`,n.fillRect(e,34,t,316);let c=Math.floor(i/a)-4;for(let l=0;l<10;l++){let u=(c+l)*a,d=r/2-(u-i)/a*46;u<0||(F_(n,O_,2,o>0?e:e+t-9,d,o>0?e+9:e+t,d),s&&l%2!=0||I_(n,String(u),o>0?e+t-5:e+t-14,d+7,O_,19,`right`,600))}n.restore(),n.fillStyle=T_,n.fillRect(e-2,r/2-21,t+4,42),n.strokeStyle=E_,n.lineWidth=2.5,n.strokeRect(e-2,r/2-21,t+4,42),I_(n,String(Math.round(i/(s?10:1))*(s?10:1)),e+t-5,201,D_,25,`right`)};return c.userData.draw=e=>{let t=r*.47,o=r/2,u=r*.27;n.fillStyle=T_,n.fillRect(0,0,r*3,r),n.save(),n.beginPath(),v_(n,76.79999999999998,o-u*1.18,u*2,u*2.36,26),n.clip(),n.translate(t,o),n.rotate(e.roll),n.translate(0,e.pitch/g_*34/10),n.fillStyle=`#2b86c8`,n.fillRect(-384,-768,r*2,r*2),n.fillStyle=`#84552a`,n.fillRect(-384,0,r*2,r*2),F_(n,O_,3,-384,0,r,0);for(let e=-4;e<=4;e++)if(e){let t=e%2?20:38;F_(n,O_,2,-t,e*34/2*-1,t,e*34/2*-1)}n.restore(),F_(n,E_,7,106.47999999999999,o,150.48,o,150.48,204),F_(n,E_,7,254.48,o,210.48,o,210.48,204),n.fillStyle=E_,n.fillRect(176.48,188,8,8);for(let e of[-45,-30,-20,-10,0,10,20,30,45]){let r=Math.sin(e*g_),i=-Math.cos(e*g_);F_(n,O_,2,t+r*u*1.22,o+i*u*1.22,t+r*u*1.32,o+i*u*1.32)}n.save(),n.translate(t,o),n.rotate(e.roll),n.fillStyle=E_,n.beginPath(),n.moveTo(0,-124.416),n.lineTo(-8,-110.416),n.lineTo(8,-110.416),n.fill(),n.restore(),l(6,62,e.kt,20,-1),l(300,78,e.ft,100,1,!0);let d=(Math.round(e.heading/g_)%360+360)%360;I_(n,String(d).padStart(3,`0`),t,374,D_,25),I_(n,`FD`,t,24,D_,18),n.save(),n.beginPath(),n.rect(r,0,r,r),n.clip(),n.translate(r*1.5,r*.78);let f=r*.66/e.reach,p=a.width/(i.x1-i.x0);n.fillStyle=s,n.fillRect(-384,-384,r*2,r*2),n.save(),n.rotate(-e.heading),n.scale(f/p,f/p),n.drawImage(a,-(e.x-i.x0)*p,-(e.z-i.z0)*p),n.restore(),n.fillStyle=`#04121a66`,n.fillRect(-384,-384,r*2,r*2);for(let e of[.33,.66])n.strokeStyle=`#eef2f388`,n.lineWidth=1.5,n.setLineDash([5,7]),n.beginPath(),n.arc(0,0,r*e,Math.PI*1.08,Math.PI*1.92),n.stroke(),n.setLineDash([]);for(let t=0;t<360;t+=10){let i=t*g_-e.heading,a=Math.sin(i),o=-Math.cos(i);o>-.35||(F_(n,O_,t%30?1.5:3,a*r*.66,o*r*.66,a*r*(t%30?.645:.63),o*r*(t%30?.645:.63)),t%30==0&&I_(n,t%90?String(t/10):`NESW`[t/90],a*r*.59,o*r*.59+6,t%90?O_:E_,18))}n.fillStyle=E_,n.beginPath(),n.moveTo(0,-17),n.lineTo(-12,12),n.lineTo(0,6),n.lineTo(12,12),n.fill(),n.restore(),I_(n,`GS ${Math.round(e.kt)}`,396,26,D_,19,`left`),I_(n,`${Math.round(e.reach/1852)} NM`,r*2-12,26,A_,19,`right`);for(let t of[0,1]){let i=r*2+r*(.28+t*.44),a=r*.27,o=r*.145,s=.21+.75*e.power+t*.004,c=Math.PI*(.8+1.3*s);n.strokeStyle=k_,n.lineWidth=4,n.beginPath(),n.arc(i,a,o,Math.PI*.8,Math.PI*2.1),n.stroke(),n.strokeStyle=`#e4573d`,n.beginPath(),n.arc(i,a,o,Math.PI*2.04,Math.PI*2.1),n.stroke(),n.strokeStyle=D_,n.lineWidth=6,n.beginPath(),n.arc(i,a,o,Math.PI*.8,c),n.stroke(),F_(n,O_,4,i,a,i+Math.cos(c)*o,a+Math.sin(c)*o),I_(n,(s*100).toFixed(1),i,183.36,D_,25);let l=380+Math.round(330*e.power+t*4);I_(n,String(l),i,r*.66,D_,25),n.fillStyle=`#273036`,n.fillRect(i-50,r*.69,100,9),n.fillStyle=D_,n.fillRect(i-50,r*.69,l/8,9)}I_(n,`N1`,r*2.5,r*.3,O_,19),I_(n,`EGT`,r*2.5,r*.66,O_,19),F_(n,`#2d373c`,2,784,r*.77,r*3-16,r*.77);let m=e.gear>.5;for(let[e,t]of[[0,.3],[1,.5],[2,.7]])n.strokeStyle=m?D_:k_,n.lineWidth=3,n.strokeRect(r*(2+t)-27,r*(e===1?.8:.855),54,30),I_(n,m?`DN`:`UP`,r*(2+t),r*(e===1?.8:.855)+23,m?D_:k_,20);c.needsUpdate=!0},c}var V_=`attribute vec3 tone; attribute float open; varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 at;
  void main(){ vP = position + at; vN = normal; vTone = tone; vOpen = open; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,H_=`varying vec3 vP, vN, vTone; varying float vOpen; varying vec2 vUv; uniform vec3 sun; uniform float day, fade; uniform sampler2D map;
  float shine(vec3 p, vec3 n){
    float face = dot(n, sun); if (face <= 0.) return 0.;
    vec2 a = p.xz * vec2(1. / 1.24, 1. / 1.3), b = sun.xz * vec2(1. / 1.24, 1. / 1.3);
    float bb = max(dot(b, b), 1e-4), ab = dot(a, b), t = (-ab + sqrt(max(ab * ab - bb * (dot(a, a) - 1.), 0.))) / bb;
    vec3 hit = p + sun * t; float edge = .012 + .03 * t;
    float gap = smoothstep(-.23 - edge, -.23 + edge, hit.y) * (1. - smoothstep(.44 - edge, .44 + edge, hit.y));
    float deg = abs(degrees(atan(hit.x, -hit.z))), post = min(min(deg / 2.1, abs(deg - 50.) / 2.4), min(abs(deg - 88.) / 3., max(0., 128. - deg) / 3.));
    return face * gap * smoothstep(1. - edge * 12., 1. + edge * 12., post);
  }
  void main(){
    vec3 n = normalize(vN), tone = vTone;
    #ifdef PRINT
      tone *= texture2D(map, vUv).rgb;
    #endif
    #ifdef GLOW
      vec3 c = texture2D(map, vUv).rgb * mix(.8, 1., day);
      c += vec3(.55, .6, .62) * smoothstep(.02, .0, abs(vUv.y * 1.2 + fract(vUv.x * 3.) * .5 - 1.35) - .05) * .035 * day;   // the window mirrored in the glass
    #else
      float sky = .72 + .75 * max(n.y, 0.) + .3 * max(-n.z, 0.) + .2 * max(n.z, 0.);
      float grain = fract(sin(dot(floor(vP * 900.), vec3(12.99, 78.23, 37.72))) * 43758.5) - .5;
      vec3 c = tone * (vec3(.92, .98, 1.05) * sky * vOpen * day + vec3(2.6, 2.35, 1.95) * shine(vP, n) * day * day + vec3(.3, .33, .3) * (1. - day)) * (1. + grain * .05);
      #ifdef PRINT
        c += tone * (1. - day) * .5;   // the lettering is lit from behind at night
      #endif
    #endif
    gl_FragColor = vec4(c, fade);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function U_(e,t){let n=new Ye,r={sun:{value:new J(.4,.5,-.7)},day:{value:1},fade:{value:1}},i=new J,a=new J,o=new J,s=new x,c=(t,n,i=new J)=>e(new ut({uniforms:{...r,map:{value:n},at:{value:i}},defines:t,vertexShader:V_,fragmentShader:H_,transparent:!0,side:2,forceSinglePass:!0})),l=(t,r)=>{let c=[],l=[],u=[],d=[],f=[];return{quad(e,t,n,r,p,m=[0,0,0,0],h){o.crossVectors(i.fromArray(r).sub(a.fromArray(t)).clone(),i.fromArray(p).sub(a.fromArray(n))).normalize(),s.set(e);for(let[e,i]of[[t,0],[n,1],[r,2],[t,0],[r,2],[p,3]])c.push(...e),l.push(o.x,o.y,o.z),u.push(s.r,s.g,s.b),d.push(1-.8*m[i]),f.push(...h?h[i]:[0,0])},shape(e,t,n,r,a,p=0,m=0,h=.1){let g=t.index?t.toNonIndexed():t,_=g.attributes.position,v=g.attributes.normal,y=new xe().makeRotationZ(m).multiply(new xe().makeRotationX(p)).setPosition(n,r,a);s.set(e);for(let e=0;e<_.count;e++)i.fromBufferAttribute(_,e).applyMatrix4(y),o.fromBufferAttribute(v,e).transformDirection(y),c.push(i.x,i.y,i.z),l.push(o.x,o.y,o.z),u.push(s.r,s.g,s.b),d.push(1-h),f.push(0,0);t.dispose(),g!==t&&g.dispose()},mesh(i=n){let a=e(new w);for(let[e,t,n]of[[`position`,c,3],[`normal`,l,3],[`tone`,u,3],[`open`,d,1],[`uv`,f,2]])a.setAttribute(e,new yt(t,n));let o=new C(a,r);return o.renderOrder=t,o.frustumCulled=!1,o.onBeforeRender=e=>e.getContext().depthRange(0,.04),o.onAfterRender=e=>e.getContext().depthRange(0,1),i.add(o),o}}},u=l(2e3,c({})),d=`#8d9499`,f=`#565d61`,p=`#2f3437`,m=`#101315`,h=e=>.1*(e/1.1)**2,g=[[-.225,-1.02],[-.231,-.93],[-.243,-.895],[-.262,-.878],[-.286,-.876],[-.306,-.888],[-.314,-.915]],_=e=>g.map(([t,n])=>[e,t,n+h(e)]),v=1.09,y=Math.asin(v/1.2)/g_;for(let e=0;e<64;e++){let t=-128+256*e/64,n=-128+256*(e+1)/64,r=e=>{let t=1.2*Math.sin(e*g_),n=(Math.abs(e)-y)/(128-y);return n<0?_(t)[0]:[Math.sign(e)*v,-.225-.03*Math.min(1,n*4),-.924+1.6*n]},i=e=>{let t=C_(e);return[t[0]*1.03,t[1]-.035,t[2]*1.03]};u.quad(p,r(t),r(n),i(n),i(t),[0,0,.55,.55]);let a=(e,t,n)=>{let r=w_(e);return[r[0]*t,r[1]+n,r[2]*t]};u.quad(m,a(t,1.05,-.012),a(n,1.05,-.012),a(n,.985,-.004),a(t,.985,-.004)),u.quad(f,a(t,.985,-.004),a(n,.985,-.004),a(n,.93,.035),a(t,.93,.035),[.1,.1,0,0]),u.quad(d,a(t,.93,.035),a(n,.93,.035),a(n,.74,.1),a(t,.74,.1),[0,0,.35,.35])}for(let[e,t]of y_){let n=C_(e),r=w_(e),i=[Math.cos(e*g_),0,Math.sin(e*g_)],a=(e,a,o)=>{let s=x_(n,r,e),c=t*(1+.7*Math.max(0,1-e*4)**2+.5*Math.max(0,e*5-4)**2)*a,l=1-o;return[s[0]*l+i[0]*c,s[1],s[2]*l+i[2]*c]};for(let e=0;e<10;e++){let t=-.12+1.16*e/10,n=-.12+1.16*(e+1)/10,r=e=>.6*Math.max(0,1-e*3.5)**2,i=[r(t),r(t),r(n),r(n)],o=(e,r,o,s,c)=>u.quad(e,a(t,r,o),a(t,s,c),a(n,s,c),a(n,r,o),i);o(m,-1.28,-.02,-1,0),o(f,-1,0,-.82,.05),o(d,-.82,.05,-.62,.066),o(f,-.62,.066,.62,.066),o(d,.62,.066,.82,.05),o(f,.82,.05,1,0),o(m,1,0,1.28,-.02)}}for(let e=0;e<32;e++){let t=_(-1.16+2.32*e/32),n=_(-1.16+2.32*(e+1)/32);for(let e=0;e<g.length-1;e++)u.quad(p,t[e+1],n[e+1],n[e],t[e],e>3?[.75,.75,.2,.2]:[0,0,0,0])}for(let e of[-1,1])for(let t=0;t<6;t++){let n=-1+t*.32,r=n+.32;e*v;let i=e=>-.225-.03*Math.min(1,(e+1)*2),a=(t,i,a,o,s,c)=>e<0?u.quad(t,[-i,a(r),r],[-i,a(n),n],[-o,s(n),n],[-o,s(r),r],c):u.quad(t,[i,a(n),n],[i,a(r),r],[o,s(r),r],[o,s(n),n],c);a(d,v,()=>-.52,v,i,[.3,.3,.1,.1]),a(p,.9900000000000001,()=>-.55,v,()=>-.52,[0,0,.3,.3]),a(f,.9900000000000001,()=>-1.12,.9900000000000001,()=>-.55,[.75,.75,.25,.25])}u.quad(`#1c2022`,[-1.3,-1.12,-.99],[1.3,-1.12,-.99],[1.3,-.25,-.99],[-1.3,-.25,-.99],[.6,.6,.6,.6]),u.quad(`#2a2e30`,[-1.2,-1.12,.9],[1.2,-1.12,.9],[1.2,-1.1,-.95],[-1.2,-1.1,-.95],[.3,.3,.8,.8]);let b=(e,t,n,r,i,a,o,s=.5)=>{let c=[s,s,0,0];u.quad(e,[t,r,o],[n,r,o],[n,i,o],[t,i,o],c),u.quad(e,[t,i,o],[n,i,o],[n,i,a],[t,i,a],[0,0,.5,.5]),u.quad(e,[t,r,a],[t,r,o],[t,i,o],[t,i,a],c),u.quad(e,[n,r,o],[n,r,a],[n,i,a],[n,i,o],c)};b(`#596064`,-.2,.2,-1.1,-.74,-.93,.1);for(let e of[-.085,.085])b(`#0e1112`,e-.012,e+.012,-.745,-.738,-.78,-.5,0);for(let e=0;e<4;e++)for(let t of[-.13,0,.13])b(`#24292b`,t-.055,t+.055,-.742,-.734,-.38+e*.1,-.3+e*.1,0),u.shape(`#c3cacd`,new Ct(.012,.014,.02,10),t+.03,-.726,-.34+e*.1);u.quad(d,[-.8,.57,-.72],[.8,.57,-.72],[.86,.72,.9],[-.86,.72,.9],[.35,.35,.7,.7]);for(let e of[-1,1])u.quad(d,...e<0?[[-.86,.72,.9],[-.8,.57,-.72],[-1.06,.44,.1],[-1.06,.44,.9]]:[[1.06,.44,.9],[1.06,.44,.1],[.8,.57,-.72],[.86,.72,.9]],[.6,.4,.2,.5]);u.quad(`#6d7478`,[1.2,-1.1,.9],[-1.2,-1.1,.9],[-1.06,.72,.9],[1.06,.72,.9],[.8,.8,.6,.6]),R_.forEach((e,t)=>{let n=-1.02+(380+t*336+205)/j_*2.04;u.shape(`#1a1e20`,new Ct(.021,.024,.034,16),n,-.348,-.862+h(n),Math.PI/2-.25),u.shape(`#c9d0d3`,new Ct(.015,.015,.038,12),n,-.348,-.86+h(n),Math.PI/2-.25)}),u.shape(`#1b1f21`,new Zt(.03,.05,5,12),0,.39,-1,0,Math.PI/2),u.shape(`#dfe5e7`,new Ct(.021,.021,.012,14),0,.39,-.968,Math.PI/2),u.shape(`#20272a`,new Ct(.008,.008,.09,8),.185,-.6,-.87,Math.PI/2-.5),u.shape(`#f0f3f4`,new Ct(.03,.03,.018,16),.185,-.578,-.83,0,Math.PI/2);let S=u.mesh(),T=l(2001,c({PRINT:``},e(L_()))),E=(e,t)=>{let n=t/430;return[e,-.33-.42*n,-.955+.055*n+h(e)*.6]};for(let e=0;e<24;e++){let t=-1.02+2.04*e/24,n=-1.02+2.04*(e+1)/24,r=e/24,i=(e+1)/24;T.quad(`#ffffff`,E(t,430),E(n,430),E(n,0),E(t,0),[.55,.55,.75,.75],[[r,1-430/M_],[i,1-430/M_],[i,1],[r,1]]);let a=(e,t)=>[e,-.386+t*.078,-.87+h(e)-t*.018];T.quad(`#ffffff`,a(t,0),a(n,0),a(n,1),a(t,1),[.15,.15,.4,.4],[[r,1-564/M_],[i,1-564/M_],[i,1-438/M_],[r,1-438/M_]])}T.quad(`#ffffff`,[-.52,.52,-.86],[.52,.52,-.86],[.52,.6,-.5],[-.52,.6,-.5],[.1,.1,.3,.3],[[0,1-574/M_],[1,1-574/M_],[1,0],[0,0]]),T.mesh();let D=e(B_(t)),O=l(2002,c({GLOW:``},D));for(let[e,t]of z_)O.quad(`#ffffff`,...[[e,366],[e+.3,366],[e+.3,50],[e,50]].map(e=>{let t=E(...e);return t[2]+=.006,t}),void 0,[[t/3,0],[(t+1)/3,0],[(t+1)/3,1],[t/3,1]]);O.mesh();let k=(e,t,r,i)=>{let a=new Ye;a.position.set(e,t,r),n.add(a);let o=l(2003,c({},null,new J(e,t,r)));return i(o),o.mesh(a),a},A=e=>k(e,-.63,-.62,e=>{let t=`#23282b`;e.shape(t,new Zt(.03,.16,6,14),0,0,0,0,Math.PI/2),e.shape(`#3a4145`,new Ct(.052,.052,.036,20),0,0,.012,Math.PI/2),e.shape(`#c9d0d3`,new Ct(.018,.018,.042,16),0,0,.012,Math.PI/2);for(let n of[-1,1])e.shape(t,new Zt(.024,.13,6,14),n*.135,.06,0,0,n*-.22),e.shape(t,new Zt(.021,.05,6,12),n*.128,.15,.006,.2,n*.75),e.shape(`#e4573d`,new Ct(.008,.008,.012,10),n*.15,.125,.024,Math.PI/2);e.shape(`#30363a`,new Ct(.03,.036,.55,14),0,-.28,-.05,.16,0,.5)}),j=[A(__),A(.48)],M=k(0,-.9,-.64,e=>{for(let t of[-.085,.085])e.shape(`#9aa2a6`,new Ct(.011,.011,.28,10),t,.15,0),e.shape(`#e6e2d6`,new Zt(.024,.07,6,14),t,.3,0,0,Math.PI/2)});n.position.x=.48;let N=new Ye().add(n);return N.visible=!1,Object.assign(N.userData,{seat:__,body:S,fade(e){r.fade.value=e},day(e){r.day.value=e},light(e,t){r.sun.value.copy(e).applyQuaternion(t.clone().invert())},hands(e,t,n){for(let n of j)n.rotation.z=-e*.9,n.position.z=-.62+t*.05;M.rotation.x=.5-n*.95},draw:D.userData.draw}),N.userData.hands(0,0,.3),N.userData.draw({kt:0,ft:0,heading:0,pitch:0,roll:0,x:0,z:0,power:0,gear:1,reach:11e3}),N}var W_=new J(0,1,0),G_=[{size:0,extent:0},{size:1024,extent:300},{size:2048,extent:400}];function K_(e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=1,t.castShadow=!0;let r=t.shadow,i=r.camera;r.bias=-6e-5,r.normalBias=.5,r.radius=1.6,r.autoUpdate=!1,n.add(t.target);let a=[],o=-1,s=1,c=1,l=!1,u=new J,d=new J,f=new J;return{receive(...e){a.push(...e)},tier(e){let t=G_[e];t.size!==o&&(o=t.size,r.mapSize.set(o||1,o||1),r.map?.dispose(),r.map=null),s=t.extent,c=s*1.5+420,Object.assign(i,{left:-s,right:s,top:s,bottom:-s,near:8,far:c+s*1.4+160}),i.updateProjectionMatrix()},follow(e,n,i){let p=o?2*s/o:1;u.crossVectors(W_,n).normalize(),d.crossVectors(n,u);let m=e.dot(u),h=e.dot(d);if(f.copy(e).addScaledVector(u,Math.round(m/p)*p-m).addScaledVector(d,Math.round(h/p)*p-h),t.target.position.copy(f),t.position.copy(f).addScaledVector(n,c),l=!!o&&i,r.needsUpdate=l,l!==a[0]?.receiveShadow)for(let e of a)e.receiveShadow=l},get active(){return l},extent:()=>s}}function q_(e,t,n){let r=Math.sqrt((e?28e5:36e5)/n),i=e?[[.72,0],[1,0],[1.25,0],[1.5,1],[2,1]]:[...n>6e5?[[.58,0]]:[],[.72,0],[1,1],[1.5,2]],a=[];for(let[e,n]of i){let i=Math.min(e,t,Math.max(r,.58)),o=a.at(-1);o&&o.ratio===i&&o.tier===n||a.push({ratio:i,tier:n})}return a}function J_(e,t){let n=t,r=16.7,i=0,a=-1e9,o=e-1,s=0,c=3e4,l=0,u=0,d=0;return{get level(){return n},get avg(){return r},fresh(t,f,p=e-1){n=Math.min(f,e-1),o=p,r=16.7,i=t+2500,a=-1e9,s=p<e-1?t+6e4:0,l=u=d=0,c=3e4},frame(f,p,m=!0,h=1){if(r+=(Math.min(p,40)-r)*.05,f<i)return!1;let g=Math.max(22,d*1.3);if(r>g&&n>0&&h>.1)return o=n-1,s=f+c,f-a<8e3&&(c*=2),u||=r,n--,l=0,i=f+1500,!0;if(u&&n===0){let e=r>u*.9&&r<40;if(d=e?r:0,u=0,e&&t>0)return n=t,o=Math.max(o,t),i=f+1500,!0}return r<=g&&n>0&&(u=0),f>s&&(o=e-1),l=r<18.5?l+p:0,l>2500&&n<o&&m?(n++,a=f,l=0,i=f+1e3,!0):!1}}}var Y_=new K(2,2),X_=[1,.78,.46],Z_=[1,.62,.3],Q_=[[1,.8,.8,0,...X_,0,0],[1,.26,.26,0,1,.86,.6,0,0],[1,1.7,.022,2,1,.7,.38,0,0],[.55,.1,.1,1,1,.6,.28,0,0],[.2,.17,.17,1,.9,.75,.35,0,0],[-.3,.075,.075,1,1,.8,.45,0,0],[-.62,.24,.24,1,.85,.6,.3,0,0],[-1.05,.13,.13,1,.95,.7,.38,0,0],...[-.5,-.2,.1,.34,.6].map((e,t)=>[1,1.5,.07+t*.012,3,...Z_,e+.3,t*1.9])],$_=Q_.length-5;function e1(e,t,{clouds:n,cloudMat:r}){let a=new ht(-1,1,1,-1,0,1),o=new Be,s=e(new ut({transparent:!0,depthWrite:!1,uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{MASK:1}})),c=new Xt(n.geometry,s,n.count);c.instanceMatrix=n.instanceMatrix,c.frustumCulled=!1,o.add(c);let l=e(new g(2,2,{depthBuffer:!1,minFilter:at,magFilter:at})),u=e(new g(2,2,{depthBuffer:!1,minFilter:at,magFilter:at})),d={maskMap:{value:l.texture},shaftMap:{value:u.texture},sun:{value:new i},aspect:{value:1},horizon:{value:new J},power:{value:0},rays:{value:0},vis:{value:1},time:{value:0},haveMask:{value:0}},f=new Be;f.add(new C(Y_,e(new ut({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D maskMap; uniform vec2 sun; uniform float aspect; uniform vec3 horizon; varying vec2 vUv;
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
      }`})))),f.children[0].frustumCulled=!1;let p=new Be,m={transparent:!0,blending:2,depthTest:!1,depthWrite:!1},h=new C(Y_,e(new ut({...m,uniforms:d,vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D shaftMap; uniform float rays, vis; varying vec2 vUv;
      void main(){
        float s = texture2D(shaftMap, vUv).r * rays * vis * .55; s /= 1. + 2. * s;  // never enough to burn the picture white
        float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor = vec4(vec3(1., .74, .42) * s + n * .0035 * step(.0004, s), 1.);
      }`})));h.frustumCulled=!1;let _=e(Y_.clone()),v=new G(new Float32Array(Q_.flatMap(e=>e.slice(0,4))),4);_.setAttribute(`slot`,v),_.setAttribute(`tint`,new G(new Float32Array(Q_.flatMap(e=>e.slice(4,7))),3)),_.setAttribute(`spin`,new G(new Float32Array(Q_.flatMap(e=>e.slice(7,9))),2));let y=new Xt(_,e(new ut({...m,uniforms:d,vertexShader:`attribute vec4 slot; attribute vec3 tint; attribute vec2 spin; uniform vec2 sun; uniform float aspect, time;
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
      }`})),Q_.length);y.frustumCulled=!1,p.add(h,y);let b=new J,x=new J,S=(e,t,n)=>x.set(t,n,.5).unproject(e).y-e.position.y,w=1,T=-9;return{mask:l,resize(e,t,n){let r=n>1?3:5;l.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r))),u.setSize(l.width,l.height),d.aspect.value=e/t},draw(e,r,i,{tier:s,cloudsOn:m,time:g,frame:_,dusk:v,strength:C=1,shafts:E=!0}){let D=e.position;if(b.copy(r).multiplyScalar(8e3).add(D).applyMatrix4(e.matrixWorldInverse),b.z>=0)return;b.applyMatrix4(e.projectionMatrix);let O=$t.clamp(1.7-Math.max(Math.abs(b.x),Math.abs(b.y)),0,.7)/.7;if(O<=0||C<=0)return;if(_-T>=4){T=_;let e=Math.hypot(r.x,r.z)||1,t=r.x/e,n=r.z/e,a=-1;for(let e=25;e<9e3;e+=Math.max(25,e*.06))a=Math.max(a,(i(D.x+t*e,D.z+n*e)-D.y)/e);w+=($t.smoothstep(r.y/e-a,-.004,.014)-w)*.5}d.sun.value.set(b.x*.5+.5,b.y*.5+.5),d.vis.value=w*O,d.time.value=g/1e3;let k=1-.35*v;d.power.value=C*k,d.rays.value=C*k*(s?1:.8);let A=S(e,0,0),j=x.distanceTo(D)||1;d.horizon.value.set((S(e,1,0)-A)/j,(S(e,0,1)-A)/j,A/j);let M=t.autoClear,N=t.getRenderTarget();if(t.autoClear=!1,s&&m){let n=t.getClearAlpha();t.setClearAlpha(0),t.setRenderTarget(l),t.clear(),t.setClearAlpha(n),t.render(o,e),E&&(t.setRenderTarget(u),t.render(f,a))}return t.setRenderTarget(N),d.haveMask.value=s&&m?1:0,h.visible=!!(s&&m&&E),y.count=s||!E?$_:Q_.length,c.count=n.count,t.render(p,a),t.autoClear=M,{vis:d.vis.value,blocked:w,edge:O,sun:[b.x,b.y]}}}}var t1=26,n1=20;function r1(e,t,n,r,i){let a=new Ye,o=e(new w),s=[],c=[];for(let e of[-1,1])for(let t=0;t<=n1;t++)for(let n of[-1,1])s.push(e,t/n1,n);for(let e=0;e<2;e++)for(let t=0;t<n1;t++){let n=(e*21+t)*2;c.push(n,n+1,n+2,n+1,n+3,n+2)}o.setAttribute(`position`,new h(new Float32Array(s),3)),o.setIndex(c);let l=new C(o,e(new ut({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{tip:{value:t},reach:{value:n},show:{value:0},clock:i,grain:{value:r}},vertexShader:`uniform vec3 tip; uniform float reach, clock; varying vec2 way;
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
      }`})));l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=4;let u=new K(1,1),d=e(new Ht),f=new Float32Array(104);d.index=u.index,d.setAttribute(`position`,u.attributes.position);for(let e=0;e<t1;e++)f.set([e%2?1:-1,Math.random(),Math.random(),Math.random()],e*4);d.setAttribute(`seed`,new G(f,4));let p=new C(d,e(new ut({transparent:!0,depthWrite:!1,uniforms:{age:{value:9},wheel:{value:t.x*.19},size:{value:t.x/17},grain:{value:r}},vertexShader:`attribute vec4 seed; uniform float age, wheel, size; varying vec2 uvPuff; varying float life, own;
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
      }`})));p.frustumCulled=!1,p.visible=!1,p.renderOrder=5;let m=e(new Ht),g=new Float32Array(120).map(Math.random);m.index=u.index,m.setAttribute(`position`,u.attributes.position),m.setAttribute(`seed`,new G(g,4));let _=new C(m,e(new ut({transparent:!0,depthWrite:!1,uniforms:{show:{value:0},move:{value:new J},clock:i,grain:{value:r}},vertexShader:`attribute vec4 seed; uniform vec3 move; uniform float clock; varying vec2 uvBit; varying float near, own;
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
      }`})));_.frustumCulled=!1,_.visible=!1,_.renderOrder=6;let v=new J;a.add(l,p,_);let y=9;return{group:a,touch(e,t){y=0,p.position.set(e.position.x,t,e.position.z),p.quaternion.copy(e.quaternion)},since:()=>y,stream(e,t,n){let{move:r}=_.material.uniforms;r.value.subVectors(e.position,v).multiplyScalar(n?.03/n:0).clampLength(0,40),v.copy(e.position),_.visible=t>.01,_.material.uniforms.show.value=t},update(e,t,n){l.visible=t>.01,l.visible&&(l.material.uniforms.show.value=t,l.matrix.compose(e.position,e.quaternion,e.scale)),y=Math.min(9,y+n),p.visible=y<3.2,p.material.uniforms.age.value=y}}}var i1={a:{haze:`#a4c7de`,sand:`#9cdecb`,shallow:`#19bdbb`,teal:`#067d95`,deep:`#07385f`,cloud:`#fffdf4`,cloudMid:`#e3ebed`,cloudShade:`#8198b5`}},a1=`#6d5560`,o1=`#e9c285`,s1={sxm:-3.02,sfg:3.05},c1=31*Math.PI/180,l1=e=>.6056-.5-e/(2*Math.PI),u1=`uniform sampler2D skyMap; uniform float yaw, dusk, night; uniform vec3 sunDir, moonDir, galaxy;
  float dust(vec3 r){ return .5 + .25 * sin(r.x * 9.1 + 2.3 * sin(r.y * 7.3)) + .15 * sin(r.z * 19.7 + 3.1 * sin(r.x * 13.9)) + .1 * sin((r.x + r.y) * 41. + 2. * sin(r.z * 37.)); }
  vec3 nightAt(vec3 r, vec3 photo){
    float h = max(0., r.y), cloud = smoothstep(.62, .95, photo.r / max(photo.b, .01)) * smoothstep(-.02, .06, r.y), moon = max(0., dot(r, moonDir));
    vec3 c = mix(vec3(.42, .43, .5), vec3(.055, .075, .17), smoothstep(-.04, .62, sqrt(h)));
    float d = dot(r, galaxy), grain = dust(r * 1.7);
    c += vec3(.3, .31, .4) * exp(-d * d * 26.) * grain * (1. - .75 * exp(-d * d * 420.) * smoothstep(.4, .7, dust(r.zxy * 2.6))) * smoothstep(.02, .3, h);
    c += vec3(.62, .66, .78) * (.35 * pow(moon, 28.) + .5 * pow(moon, 220.));
    return mix(c, vec3(.13, .14, .19) + vec3(.7, .72, .8) * pow(moon, 9.) * .6, cloud * .8);
  }
  vec3 skyAt(vec3 r){
    float u = atan(r.z, r.x) * .15915494 + .5 + yaw;
    float t = min(acos(clamp(r.y, -1., 1.)) * .31830989, .5297);
    vec3 c = texture2D(skyMap, vec2(u, 1. - t / .5298)).rgb;
    // Suppress the photograph's low sun. The new solar disc and halo use the light's world direction.
    float h = max(0., r.y), toward = max(0., dot(r, sunDir));
    if (night > .5) return nightAt(r, c);
    float oldDisc = (1. - smoothstep(.018, .095, abs(fract(u) - .6056))) * (1. - smoothstep(.14, .38, h));
    vec3 sky = mix(vec3(.64,.79,.91), vec3(.048,.302,.655), smoothstep(-.1,.73,sqrt(h)));
    c = mix(sky, c * vec3(1.12,1.19,1.22), (.65 + .17*h) * (1. - oldDisc));
    c += vec3(1.,.87,.64) * (.34 * pow(toward, 14.) + .56 * pow(toward, 255.) + smoothstep(.99994,.99998,toward));
    return mix(c, c * vec3(.66, .44, .42) + vec3(.014, .008, .02), dusk);
  }`,d1={Porcelain:[`#e6e9ee`,.26,.08],Apricot:[`#e0512b`,.3,.1],Cinder:[`#9c2118`,.34,.1],Espresso:[`#2f3338`,.45,.2],Tint:[`#0c1218`,.05,.7],Machined:[`#bcc1c8`,.3,.9],Turbine:[`#3b3e44`,.34,.85],Tyre:[`#121212`,.92,0],Lagoon:[`#0f7f8c`,.3,.12],LampRed:[`#ff2a1a`,.3,0,1.6],LampGreen:[`#19ff6a`,.3,0,1.6],LampWhite:[`#fff1d0`,.3,0,1.2]},f1=`gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .005;`,p1=`uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }`,m1=[[0,0,3,0,34,.36,.38,0],[.12,-1,7,0,38,.14,.14,0],[.24,-4,4,0,42,.08,.06,0],[.35,-3,-2,0,46,.05,.08,0],[.49,0,0,1,55,.03,.12,0],[.6,2,0,1,44,.12,.14,0],[.71,3,0,1,42,.12,.14,.05],[.8,4,0,1,43,.12,.15,.14],[.89,0,0,1,40,.06,.12,.34],[.94,0,0,1,26,.12,.1,.7],[1,0,0,1,46,0,.25,.8]],h1=Ie?17:13,g1=.62,_1=[.95,.84,.77,.7,.6,.45,.35,.25,.18];async function v1(e,n,r,a,o,{free:s=!1,tell:l=()=>{}}={}){let d=new URLSearchParams(location.search),f=d.has(`still`),p=location.hash===`#debug`&&/^(localhost|127\.|192\.168\.)/.test(location.hostname),m={...i1.a},h=(navigator.hardwareConcurrency||4)>=8&&(navigator.deviceMemory||8)>=8&&!Ie?2:1,g=p&&d.has(`tier`);g&&(h=+d.get(`tier`));let _=[],v=e=>(_.push(e),e),y=e.dataset.airport===`sfg`?`sfg`:`sxm`,b=s1[y],S=y===`sfg`,T=new Ea,E=0,[D,O,k,j,M,N,P,ee,te,ie]=await(e=>Promise.all(e.map(t=>t.then(t=>(l(.1+.2*++E/e.length),t)))))([Kt(S?`turbo.glb`:`plane.glb`,a).then(e=>T.parseAsync(e,``)),Qe(y,a),jg(y,a),Wh(y,a),zt(S?`shadow-turbo.webp`:`shadow.webp`,S?new URL(new URL(`shadow-turbo-C5A8vyy9.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`shadow-B8mQjT70.webp`,import.meta.url).href,``+import.meta.url).href,a,!0),...[`sky`,`env`,`water`,`sand`,`cumulus`].map(e=>zt(e+`.webp`,new URL(Object.assign({"./tex/bark-n.webp":fa,"./tex/bark.webp":pa,"./tex/cumulus.webp":ma,"./tex/detail.webp":ha,"./tex/env.webp":ga,"./tex/facade-m.webp":_a,"./tex/facade-n.webp":va,"./tex/facade.webp":ya,"./tex/sand.webp":ba,"./tex/sky.webp":xa,"./tex/veg.webp":Sa,"./tex/water.webp":Ca})[`./tex/${e}.webp`],import.meta.url).href,a,e!==`env`))]);if(a.aborted)return;for(let e of[N,P,ee,te,ie])v(e);N.colorSpace=vt,N.wrapS=t,N.generateMipmaps=!1,N.minFilter=at,ee.wrapS=ee.wrapT=te.wrapS=te.wrapT=t,ee.anisotropy=te.anisotropy=4;let I=new da({canvas:n,context:r});I.outputColorSpace=vt,I.debug.checkShaderErrors=p,I.toneMapping=7;let L=new Be,ae=document.createElement(`canvas`);ae.width=512,ae.height=256;let oe=Math.round($t.euclideanModulo(l1(b),1)*512);for(let e of[-oe,512-oe])ae.getContext(`2d`).drawImage(P.image,e,0);let se=v(new le(ae));se.mapping=303,se.colorSpace=vt,L.environment=se;let z=new J(Math.cos(c1)*Math.cos(b),Math.sin(c1),Math.cos(c1)*Math.sin(b)),ce=new J(Math.cos(.24)*Math.cos(b),Math.sin(.24),Math.cos(.24)*Math.sin(b)),B=new Dt(40,1,1,6e4),V=1,ue=1,de={sunPx:{value:new J(0,0,1)},sunHaze:{value:new x}},pe={sunDir:{value:z},skyMap:{value:N},yaw:{value:l1(b)},dusk:{value:0},night:{value:0},moonDir:{value:ce},galaxy:{value:ct}},me=new C(v(new $e(3e4,32,16)),v(new ut({side:1,depthWrite:!1,fog:!1,uniforms:pe,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`${u1} varying vec3 vDir;
      void main(){
        gl_FragColor = vec4(skyAt(normalize(vDir)), 1.);
        #include <colorspace_fragment>
        ${f1}
      }`})));me.renderOrder=-2,L.add(me),L.fog=new Ve(m.haze,400,4e3);let ge=(()=>{let e=Float32Array.from({length:256},(e,t)=>Math.abs(Math.sin(t*12.9898+4.1)*43758.5453%1)),n=new Uint8Array(65536),r=(t,n)=>e[n%16*16+t%16];for(let e=0;e<256;e++)for(let t=0;t<256;t++){let i=t*16/256,a=e*16/256,o=i|0,s=a|0,c=i-o,l=a-s;c*=c*(3-2*c),l*=l*(3-2*l);let u=r(o,s)+(r(o+1,s)-r(o,s))*c,d=r(o,s+1)+(r(o+1,s+1)-r(o,s+1))*c;n[e*256+t]=255*(u+(d-u)*l)}let i=v(new we(n,256,256,je));return i.wrapS=i.wrapT=t,i.minFilter=ne,i.magFilter=at,i.generateMipmaps=!0,i.needsUpdate=!0,i})(),H=e=>[e.x0,e.z0,e.x1-e.x0,e.z1-e.z0],_e=[],ye=()=>_e[h]??=v(gt(h)),be={value:[new F,new F]},U=new C(ye(),v(new ut({depthWrite:!1,uniforms:{...pe,sandy:{value:new x},shallow:{value:new x},deep:{value:new x},teal:{value:new x},air:{value:new x},time:{value:0},noiseMap:{value:ge},waterMap:{value:ee},farMap:{value:O.far.texture},nearMap:{value:O.near.texture},bedMap:{value:O.seabed},rings:be,farRect:{value:H(O.far.rect)},nearRect:{value:H(O.near.rect)},fogN:{value:600},fogF:{value:9e3},...de},vertexShader:`${Fe}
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
      }`,fragmentShader:`${u1} ${Fe} uniform vec3 sandy, shallow, deep, teal, air; uniform float time; varying vec3 vPos;
      ${p1}
      uniform sampler2D noiseMap, waterMap, farMap, nearMap, bedMap; uniform vec4 farRect, nearRect, rings[2]; uniform float fogN, fogF;
      float noise(vec2 p){ return texture2D(noiseMap, p / 16.).r; }
      // What the waves mirror: a soft sky. The sharp photograph drew the outline of its clouds in every ripple, like rings of oil.
      vec3 softSky(vec3 r){
        if (night > .5) return nightAt(r, vec3(.2, .3, .5));
        float h = max(0., r.y), toward = max(0., dot(r, sunDir));
        vec3 c = mix(vec3(.68, .76, .84), vec3(.13, .33, .61), smoothstep(-.1, .73, sqrt(h)));
        c = mix(c, vec3(.74, .77, .81), .42 * smoothstep(.36, .74, noise(r.xz / (h + .22) * 1.7)) * smoothstep(.0, .25, h));
        c += vec3(1., .87, .64) * (.34 * pow(toward, 14.) + .56 * pow(toward, 255.));
        return mix(c, c * vec3(.66, .44, .42) + vec3(.014, .008, .02), dusk);
      }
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
        // Long wind streaks bend the shorter waves. Rotate the sampled slopes back to world axes.
        mat2 crossWind = mat2(.6,-.8,.8,.6);
        float wind = exposure(uv);
        // Two turned layers of different size, thinner toward the horizon: one alone lay in straight rows from the air.
        vec2 c2 = texture2D(waterMap, uv / 263. + vec2(.021, -.008) * time).xy * 2. - 1.;
        c2 = .72 * (c2 + (texture2D(waterMap, crossWind * uv / 157. + vec2(.006, -.028) * time).xy * 2. - 1.) * crossWind);
        vec2 a = texture2D(waterMap, (uv + 3.4*c2) / 47. + vec2(.074, -.031) * time).xy * 2. - 1.;
        vec2 b = texture2D(waterMap, crossWind * (uv + .56*a) / 13.7 - vec2(-.04,.17)*time).xy * 2. - 1.;
        float near = 1. / (1. + dist / 500.);
        float gust = smoothstep(.42,.68, noise(uv * .0061 + vec2(time * .03, 0.)));
        vec2 chopSlope = a * .2 * (.3 + .7 * near) * (1. - .6 * smoothstep(500., 1800., dist)) + (b * crossWind) * (.08 + .13*gust) * near * (1.-smoothstep(70.,330.,dist));
        vec2 slope = (chopSlope * (.5 + .5 * wind) + c2 * .09 * (1. - .8 * smoothstep(900., 3200., dist))) * (.35 + .65 * smoothstep(0., 40., off));
        // The derivative of the displaced waves drives reflections even beyond the grid's last fine ring.
        vec4 phase = phases(uv, time * 1.6);
        vec4 resolved = 1. - smoothstep(vec4(.55), vec4(3.), fwidth(phase));
        vec4 peaks = sin(phase) * resolved;
        vec4 swell = amplitude * wind * cos(phase) * resolved * (1. + .32 * peaks);
        float crest = dot(peaks, vec4(.42,.21,.25,.12));
        // Fade individual wave faces once only the wind patches can be resolved.
        slope += vec2(dot(kx,swell),dot(kz,swell)) * smoothstep(0.,22.,off) * (1.-.89*smoothstep(220.,880.,dist));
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
        vec3 c = mix(body, softSky(r) * vec3(.82, .94, 1.), fresnel);
        float shine = max(dot(r, sunDir), 0.);
        float glint = pow(shine, 162.) + 2.4 * pow(shine, 1100.);
        glint += .38 * smoothstep(.39,.59,length(slope)) * max(0.,dot(normalize(sunDir.xz),-v.xz));
        // From high up single sparkles are smaller than a pixel: they melt into one broad, softly broken path of light.
        float high = smoothstep(300., 1300., dist);
        if (high > 0.) glint = mix(glint, (.16 * pow(max(dot(reflect(-v, normalize(vec3(-.35 * slope.x, 1., -.35 * slope.y))), sunDir), 0.), 22.) + .3 * pow(shine, 60.)) * (.55 + .9 * noise(uv * .045 + time * .1)), high);
        c += vec3(1., .66, .34) * glint * (1.85 * (1. - .6 * dusk));
        // A primary break and a faster secondary front leave a thinning trail of lace offshore.
        float foam = 0.;
        if (off < 45.) {
          float ragged = noise(uv * vec2(.16,.22) + vec2(time * .16,0.));
          float chop = .54*ragged + .46*noise(uv * .67 - time * .24);
          float wash = off + 2.9*(ragged-.5) + 1.3*sin(time*1.4 + 1.6*crest);
          float run = wash + 2.7*c2.x + 1.8*crest;
          float front = fract((run + time*3.7)/15.3 + .33)*15.3;
          float second = fract((run + time*4.45 + 1.9*a.y)/22.7)*22.7;
          float broken = smoothstep(.27,.68,chop);
          float roll = edge(min(front,15.3-front),.85) + .62*(1.-smoothstep(.6,6.,front))*broken;
          roll += edge(min(second,22.7-second),1.4)*(.3 + .6*gust);
          foam = (edge(wash, 2.25) + roll * (1.-smoothstep(8.,41.,off))) * broken * mix(.55,1.,fine);
        }
        // Sunlight gathered by the ripples dances on a shallow bottom.
        if (off < 80. && dist < 420.) {
          float web = 1. - 5. * abs(noise(bed * .34 + time * .5) - noise(bed.yx * .41 - time * .43));
          c += vec3(.55,.62,.5) * pow(max(web, 0.), 3.) * smoothstep(1.,7.,off) * (1. - smoothstep(20.,80.,off)) * (1. - smoothstep(120.,420.,dist)) * mix(.08, .22, openSea);  // ponds and marinas are murky
        }
        // Whitecaps: short torn streaks lying across the wind, in patches where a gust passes. Noise places them, so no
        // pattern shows from the air; where they grow smaller than a pixel they fade into a paler sea.
        vec2 wq = vec2(dot(uv, vec2(-.91,.41)), dot(uv, vec2(-.41,-.91))) + 2.5 * c2;
        float cap = .62 * noise(wq * vec2(.62,.21) - vec2(time * .42,0.)) + .38 * noise(wq * vec2(1.5,.55) - vec2(time * .7,0.));  // a few metres long, as at sea
        float tiny = smoothstep(.6, 3.5, fwidth(wq.x) * 1.5);
        // Each cap is thick at its heart and dissolves into lace at the rim: the finer noise eats away what is thin.
        float thick = smoothstep(.66,1.02,cap + .3 * crest * near) * smoothstep(.55, 1., wind);  // they break on the crests, and hardly in the lee
        float lace = .6 * noise(uv * 2.3 - time * .1) + .4 * noise(uv.yx * 5.3);
        foam += mix(smoothstep(1. - thick, 1.9 - thick, lace) * (.3 + .7 * thick), .035, tiny) * gust * smoothstep(70.,280.,off) * .7;  // open water only: the bays lie sheltered
        foam = foam * openSea + stir;
        c = mix(c, vec3(.82, .87, .86) * (1. - .5 * dusk), clamp(foam, 0., 1.));
        c = mix(c, mix(air, sunHaze, hazeK()), .88 * smoothstep(fogN + 300., fogF, dist));
        c = mix(c, skyAt(normalize(vec3(-v.x, .004, -v.z))), smoothstep(fogF * .7, fogF * 1.5, dist));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
        ${f1}
      }`})));U.rotation.x=-Math.PI/2,U.renderOrder=-1,U.frustumCulled=!1,L.add(U),v(O.far.texture),v(O.near.texture),v(O.seabed);let Se=O.airport,Ce=Ut(Se.runway),Te=he(O.field,Object.values(O.island.airports).map(e=>Ut(e.runway)),O.near.inland),Ee=7,De=()=>(Ee=Ee*16807%0x7fffffff)/0x7fffffff,Oe=v(new ut({transparent:!0,depthWrite:!1,uniforms:{drift:{value:0},seconds:{value:0},sunDir:{value:z},noiseMap:{value:ge},map:{value:ie},light:{value:new x},mid:{value:new x},shade:{value:new x},haze:{value:new x},fade:{value:1},...de},vertexShader:`attribute float row, close; uniform float drift; uniform vec3 sunDir; varying vec2 vUv; varying float vDist, vRim, vLight, vClose, vSeed, vEdge;
      void main(){
        vClose = close;
        vSeed = fract(dot(instanceMatrix[3].xz,vec2(.031,.067)));
        vec3 sun = mat3(viewMatrix) * sunDir;
        // row: which of the eight painted clouds; a half on top mirrors it, and its lit side with it.
        float mirror = step(.25, fract(row));
        vUv = vec2(mix(uv.x, 1. - uv.x, mirror), (uv.y + floor(row)) / 8.);
        vRim = max(0., -sun.z);
        vLight = sun.x * mix(.5, -.5, mirror) + .5;
        // The trade wind carries them west for ever: one that leaves the sky behind comes up again on the other side, both out of sight.
        vec3 place = instanceMatrix[3].xyz;
        if (close < .5) place.x = cameraPosition.x + mod(place.x - drift * (.8 + .4 * vSeed) - cameraPosition.x + 11500., 23000.) - 11500.;
        vEdge = close < .5 ? 1. - smoothstep(9000., 11300., abs(place.x - cameraPosition.x)) : 1.;
        vec4 centre = viewMatrix * vec4(place, 1.);
        centre.xy += position.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        vDist = -centre.z;
        gl_Position = projectionMatrix * centre;
      }`,fragmentShader:`uniform sampler2D map, noiseMap; uniform vec3 light, mid, shade, haze; uniform float fade, seconds; varying vec2 vUv; varying float vDist, vRim, vLight, vClose, vSeed, vEdge;
      ${p1}
      void main(){
        // Two octaves of noise bend the lookup and eat the edges, so the painted shapes read as vapour.
        vec2 p = vUv * vec2(1.,8.) + vec2(vSeed, vSeed*2.3);
        vec2 wind = vec2(.0035,-.0021)*seconds;
        float broad = texture2D(noiseMap,p*.35+wind,1.).r;
        float tuft = texture2D(noiseMap,p*1.37+wind*2.6+.11*broad,.45).r;
        float n = .65*broad + .35*tuft;
        float edge = texture2D(noiseMap,p*.55+wind.yx+.5,1.).r;
        vec4 t = texture2D(map,vUv + (vec2(n,edge)-.5)*vec2(.068,.012),.32);
        float alpha = smoothstep(.06,1.1,t.b*(.57+.78*n)) * smoothstep(mix(130.,25.,vClose),mix(620.,190.,vClose),vDist)
          * (1.-smoothstep(5700.,11100.,vDist)) * vEdge * fade * .89;
        if (alpha < .01) discard;
        #ifdef MASK
        gl_FragColor = vec4(1., 1., 1., alpha); return;
        #endif
        float lit = clamp(mix(t.r,t.g,vLight) + (n-.5)*.21 + (tuft-edge)*.12 + vRim*(.84-t.b)*.54,0.,1.);
        vec3 c = mix(mix(shade, mid, smoothstep(.26, .63, lit)), light, smoothstep(.57, .88, lit));
        c = mix(c, mix(haze, sunHaze, hazeK()), smoothstep(900., 5800., vDist) * .55);
        gl_FragColor = vec4(c, alpha);
        #include <colorspace_fragment>
        ${f1}
      }`})),ke=y===`sxm`?520:400,Ae=v(new Xt(v(new K(1,1)),Oe,138));Ae.frustumCulled=!1;let W=new We;for(let e=0;e<138;e++){let t=e%4==0,n=t?330+De()*500:560+De()*1310;if(t){let e=(De()<.5?-1:1)*(730+De()*2300);W.position.fromArray(Ce.world(-1450-De()*4800,e,ke-90+De()*650))}else W.position.set(-5500+De()*22300,930+De()*1850,-11400+De()*16900);W.scale.set(n,n*(.38+De()*.29),1),W.updateMatrix(),Ae.setMatrixAt(e,W.matrix)}let Ne=new J,Pe=new J(y===`sxm`?250:200,120,330);function q(e){Ne.copy(e);let{d:t,r:n}=Ce;for(let r=0;r<16;r++){let i=r*2.4,a=Math.sqrt((r+.5)/16),o=Math.cos(i)*a*.8*Pe.x,s=Math.sin(i)*a*.9*Pe.z,c=330-120*a+r%3*60;W.position.set(e.x+t[0]*o+n[0]*s,e.y+(.5-a)*80+26*Math.sin(r*1.7),e.z+t[1]*o+n[1]*s),W.rotation.set(0,0,0),W.scale.set(c,c*.62,1),W.updateMatrix(),Ae.setMatrixAt(r,W.matrix)}Ae.instanceMatrix.needsUpdate=!0}Ae.geometry.setAttribute(`close`,new G(Float32Array.from({length:138},(e,t)=>+(t<16)),1));function Le(e){let t=e.x-Ne.x,n=e.z-Ne.z,{d:r,r:i}=Ce;return 1-Ln(.55,1.02,Math.hypot((t*r[0]+n*r[1])/Pe.x,(t*i[0]+n*i[1])/Pe.z,(e.y-Ne.y)/Pe.y))}Ae.geometry.setAttribute(`row`,new G(Float32Array.from({length:138},(e,t)=>t<16?t%3:t*5%8+(t*7%3?0:.5)),1)),L.add(Ae);let Re=h_(v,ge,f1);I.info.autoReset=!1;let ze=e1(v,I,{clouds:Ae,cloudMat:Oe});L.add(Re);let He=new Ke(`#ffcf98`,2.4),Ue=y===`sfg`?-1:1,Ge=z,qe=new J,Je=new pt(`#d6edff`,`#ffe0bd`,1.16);L.add(He,Je);let Xe=K_(I,He,L),Ze=2*Math.floor(Ce.length/40),et=new Xt(v(new R(.6,.4,.6)),v(new ve({color:`#ffb347`,fog:!1})),Ze);et.frustumCulled=!1,et.visible=!1,L.add(et),a.addEventListener(`abort`,()=>{for(let e of _)e.dispose();et.dispose(),Ae.dispose(),I.dispose()},{once:!0});let nt=e=>{Object.assign(e.uniforms,de),e.vertexShader=`attribute vec3 surf; varying vec3 vSurf;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vSurf = surf;`),e.fragmentShader=p1+`
varying vec3 vSurf;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vSurf.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vSurf.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * vSurf.z;`).replace(`#include <fog_fragment>`,rn.fog_fragment.replace(`fogColor, fogFactor`,`mix(fogColor, sunHaze, hazeK()), fogFactor`)).replace(`#include <dithering_fragment>`,f1)},rt=v(new A({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.85}));rt.onBeforeCompile=nt;let it={value:0},ot={value:0},st=new J,lt=new xe;function dt(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=[];e.traverse(e=>{if(!e.isMesh)return;lt.multiplyMatrices(t,e.matrixWorld);let{position:r,normal:i}=e.geometry.attributes,a=r.count,o=new Float32Array(a*3),s=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),u=d1[e.material.name],d=u?new x(u[0]):e.material.color,f=u?[u[1],u[2],u[3]||0]:[e.material.roughness,e.material.metalness,0];for(let e=0;e<a;e++)st.fromBufferAttribute(r,e).applyMatrix4(lt).toArray(o,e*3),st.fromBufferAttribute(i,e).transformDirection(lt).toArray(s,e*3),d.toArray(c,e*3),l.set(f,e*3);let p=new w().setIndex(e.geometry.index);p.setAttribute(`position`,new yt(o,3)),p.setAttribute(`normal`,new yt(s,3)),p.setAttribute(`color`,new yt(c,3)),p.setAttribute(`surf`,new yt(l,3)),n.push(p),e.geometry.dispose(),e.material.dispose()});let r=new C(v(u(n)),rt);for(let e of n)e.dispose();return r.name=e.name,r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),r}let Y=new Ye().add(...D.scene.children.slice().map(e=>dt(e)));Y.rotation.order=`YXZ`;let ht=Y.getObjectByName(`Gear`)||new Ye,_t=[`PropL`,`PropR`].map(e=>Y.getObjectByName(e)).filter(Boolean);if(_t.length){let e=v(new Pt(.24,1.31,40)),t=v(new ve({color:`#d5dae2`,transparent:!0,opacity:.13,depthWrite:!1,side:2,forceSinglePass:!0}));for(let n of _t)n.add(new C(e,t))}Y.updateMatrixWorld(!0);let bt=-new re().setFromObject(Y).min.y,xt={...de,clock:it,treesEnd:{value:1e5},keyDir:{value:Ge},sunDir:{value:z}},St=fe(Se,Ce,Te),Ct=c(y,Ce,St,bt),wt=.7;for(let e=Array(9);wt<.9&&Ct(wt,e)[1]-bt-Ce.elevation>.08;)wt+=.002;let Tt=[],Ot=Array(9);Ct(.2,Ot),q(new J().fromArray(Ot));let At=U_(v,O),jt=At.userData.seat,Mt=S?new J(jt*.82,.74,-4.1):new J(jt,1.22,-16.7);At.position.copy(Mt),S&&At.scale.setScalar(.82);for(let e=0;e<=100;e++)Tt.push(...Ct(e/100,Ot).slice(3,6));let Nt=()=>new Promise(e=>setTimeout(e));await Nt();let Ft=Me(v,O,Te,xt,ge,Tt,h);await Nt();let Lt=await Pg(v,y,k,xg(O.field,Te),xt,ot,Ag(Ct),O.near.inland,St);await Nt();let Rt=ft(v,y,O,Ce,Te),Bt=await Gh(v,y,O,Te,xt,it,a,j);if(await Nt(),a.aborted){for(let e of _)e.dispose();return}Y.add(At);let Vt=new J,Ht=new J;Y.updateMatrixWorld(!0);for(let e of Y.children)if(e.isMesh)for(let t=0,n=e.geometry.attributes.position;t<n.count;t++)Ht.fromBufferAttribute(n,t).applyMatrix4(e.matrix).x>Vt.x&&Vt.copy(Ht);let Wt=r1(v,Vt,S?22:40,ge,it);L.add(Wt.group),L.add(Ft,Lt,...Rt,...Bt.meshes,Y);let Gt=Lt.getObjectByName(`buildings`);Gt.castShadow=!0,Xe.receive(Ft,...Lt.children.filter(e=>e.name!==`contact`),...Y.children.filter(e=>e!==At));let qt=ht.position.y,Jt=ht.scale.y,Yt=-.956;await Nt();let Zt=Gg(v,O,xt,Te,y);L.add(Zt);let Qt=Lt.userData.roofs,tn=(e,t)=>Math.max(Zt.userData.roofAt(e,t)+3,Te(e,t)+3,Te(e+12,t)+2,Te(e-12,t)+2,Te(e,t+12)+2,Te(e,t-12)+2,(Qt.get(Math.floor(e/16)+`,`+Math.floor(t/16))||0)+3);await Nt();let nn=m_(v,O,xt,Ce,y);L.add(nn);let X=Et(v,O.berths,xt,it,O.far.sway,ge),an=mt(v,xt,ge);L.add(X,an);let on=v(tt()),sn=O.island.places.find(e=>e.name===(y===`sxm`?`Maho Beach`:`Grand Case`)),cn=[];for(let e=90;e<900&&cn.length<7;e+=55)for(let t=e;t<e+6.28&&cn.length<7;t+=1.3){let n=sn.x+Math.cos(t)*e,r=sn.z+Math.sin(t)*e,i=O.near.offshore(n,r);i>45&&i<300&&cn.every(e=>Math.hypot(e[0]-n,e[1]-r)>90)&&cn.push([n,r,t*2.4])}let ln=v(new Xt(on,rt,cn.length));ln.frustumCulled=!1,L.add(ln);let un=Sh(v,Ce,O,it);L.add(un);let dn=new C(v(new K(S?24:44,S?24:44)),v(new ve({color:`#10141c`,map:v(M),transparent:!0,depthWrite:!1})));dn.rotation.x=-Math.PI/2,L.add(dn),await Nt();let fn=vh(v,f1,{...de,glsl:p1},Math.max(40,Math.min(190,St.wall)),y,document.documentElement.lang);fn.position.set(St.x,St.y,St.z),fn.rotation.y=Math.atan2(-St.n[1],St.n[0]),L.add(fn);let pn=new Float32Array(9),mn=new J;function hn(e){return e.project(B),{x:(e.x+1)*V/2,y:(1-e.y)*ue/2,visible:Math.abs(e.x)<1&&Math.abs(e.y)<1&&Math.abs(e.z)<1}}function gn(e){return e===`jet`&&!Bn?hn(mn.set(0,0,S?-7:-19).applyQuaternion(Y.quaternion).add(Y.position)):null}let _n=0,vn=-1,yn=0,bn=p?(()=>{let e=I.getContext(),t=e.getExtension(`EXT_disjoint_timer_query_webgl2`),n=[];return(r,i)=>{if(!t)return i();let a=e.createQuery();for(e.beginQuery(t.TIME_ELAPSED_EXT,a),i(),e.endQuery(t.TIME_ELAPSED_EXT),n.push([r+`|`+Cn.off,a]);n.length&&e.getQueryParameter(n[0][1],e.QUERY_RESULT_AVAILABLE);){let[r,i]=n.shift(),a=(Cn.gpu||={})[r]||=[];e.getParameter(t.GPU_DISJOINT_EXT)||(a.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e6),a.length>600&&a.shift()),e.deleteQuery(i)}}})():(e,t)=>t();if(p){let e=I.shadowMap.render.bind(I.shadowMap);I.shadowMap.render=(...t)=>He.shadow.needsUpdate?bn(`shadow`,()=>e(...t)):e(...t)}let xn=new Float32Array(m1[0].length-1);function Sn(e){let t=0;for(;t<m1.length-2&&e>m1[t+1][0];)t++;_n=t;let n=m1[t],r=m1[t+1],i=Ln(n[0],r[0],e);for(let e=1;e<n.length;e++)xn[e-1]=n[e]+(r[e]-n[e])*i;return xn}let Cn={sunDir:z.toArray(),p:0,glow:1,off:``},wn=0,Tn=0,En=0,Dn=0,On=null,Z=0,kn=0,An=0,jn=0,Mn=new J,Nn=new J,Pn=new x,Fn=new i(1,1),In=$t.clamp,Ln=(e,t,n)=>{let r=In((n-e)/(t-e),0,1);return r*r*(3-2*r)},Rn=(e,t,n,r)=>e.set(t).lerp(Pn.set(n),r),zn=null,Bn=!1,Vn={value:!1},Hn=new J,Un=new It().setFromAxisAngle(new J(1,0,0),-Math.PI/2),Wn=new It,Gn=new J(0,1,0),Kn=new J;function qn(e,t,n){let{x:r,y:i,z:a}=Y.position,o=0,s=r,c=a;for(let e=0;e<3;e++)s=r-(i-o)*Ge.x/Ge.y,c=a-(i-o)*Ge.z/Ge.y,o=Math.max(0,Te(s,c));let l=i-o-bt;dn.visible=l<t,dn.visible&&(Kn.set(Math.max(0,Te(s-9,c))-Math.max(0,Te(s+9,c)),18,Math.max(0,Te(s,c-9))-Math.max(0,Te(s,c+9))).normalize(),dn.position.set(s,o+.45,c),dn.quaternion.setFromAxisAngle(Gn,e).multiply(Un).premultiply(Wn.setFromUnitVectors(Gn,Kn)),dn.scale.setScalar(1+Math.max(0,l)*.001),dn.material.opacity=.56*(1-Ln(8,t,l))*n)}let Jn=S?{seat:[1.42,.62,3.4],look:[9,-.5,-9],out:[7,1.5,11]}:{seat:[2.12,.75,9.5],look:[15,-2.2,-10],out:[15,3,24]},Yn=new J,Xn=new J,Zn=new It,Qn=new J,$n=new We,er=1,tr=0,nr=null;function rr(e,t){Cn.glide===void 0&&!(tr>0)&&(er=Math.min(1,er+Tn/2.8*(1+80*Cn.p))),tr-=Tn,Y.updateMatrixWorld();let n=Cn.glide??er,r=n*n*n*(n*(6*n-15)+10),i=Math.sign(mn.copy(B.position).applyMatrix4($n.matrix.copy(Y.matrixWorld).invert()).x)||1;if(n>=1)return p||(nr=null),B.setViewOffset(V,ue,e,t,V,ue);let a=(e,[t,n,r])=>e.set(t*i,n,r).applyMatrix4(Y.matrixWorld);a(Yn,Jn.seat),a(Xn,Jn.out),a(mn,Jn.look),B.updateMatrix(),Qn.copy(B.position),$n.quaternion.copy(B.quaternion),B.position.copy(Yn),B.up.set(0,1,0).applyQuaternion(Y.quaternion),B.lookAt(mn),Zn.copy(B.quaternion),B.up.copy(Gn),B.position.multiplyScalar((1-r)*(1-r)).addScaledVector(Xn,2*r*(1-r)).addScaledVector(Qn,r*r),B.quaternion.copy(Zn).slerp($n.quaternion,Ln(.12,.9,n));let o=$t.lerp(.384*ue/nr.height,Math.tan(B.fov*Math.PI/360),Ln(.1,.75,n)),s=Ln(.1,.8,n);B.fov=2*Math.atan(o)*180/Math.PI,B.near=$t.lerp(.15,B.near,r),B.setViewOffset(V,ue,$t.lerp(V/2-nr.x,e,s),$t.lerp(ue/2-nr.y,t,s),V,ue)}let ir=-1;function ar(){Ct(Z,pn);let[e,t,n,r,i,a,o]=Sn(Z),s=o*.9;Y.position.fromArray(pn),Y.rotation.set(e*Math.PI/180,Ce.yaw,t*Ue*Math.PI/180);let c=f?0:1-Ln(.7,.785,Z),l=it.value;Y.position.y+=.16*c*(Math.sin(l*.83)+.5*Math.sin(l*2.1+1)),Y.rotation.x+=.0035*c*Math.sin(l*1.07+2),Y.rotation.z+=.009*c*(Math.sin(l*.71)+.4*Math.sin(l*1.9));let u=S?1:n;ht.visible=u>.02,ht.scale.y=Jt*u,ht.position.y=Yt+(qt-Yt)*u,Mn.fromArray(pn,3),Nn.fromArray(pn,6);let d=Ln(.6,.67,Z)*(1-Ln(.73,.79,Z));Mn.sub(Y.position).multiply(mn.set(1+1.8*d,1,1+1.8*d)).add(Y.position);let m=Ln(.605,.66,Z)*(1-Ln(.74,.8,Z)),h=Ln(.17,.2,Z)*(1-Ln(.3,.36,Z)),g=$t.lerp(r+(58-r)*h,2*Math.atan((S?14:24)/Mn.distanceTo(Y.position))*180/Math.PI,m);Dn+=(Ln(.06,.5,Math.abs(wn))*(1-m)*(1-Ln(.8,.88,Z))-Dn)*(1-Math.exp(-Tn/.22));let _=V/ue,v=Z>.197&&Z<.34?1-Ln(.292,.325,Z):0;Bn=Z>.197&&Z<.297,At.visible=Bn;for(let e of Y.children)e!==At&&e!==ht&&(e.visible=!Bn);if(Bn&&(ht.visible=!1),B.up.set(0,1,0),v){let e=4.5*Ln(.272,.3,Z),r=.004*Re.material.uniforms.depth.value+8e-4;Y.updateMatrixWorld(),Hn.copy(Mt),Hn.z-=e,Hn.x+=r*Math.sin(it.value*23),Hn.y+=.3*Ln(.268,.285,Z)+r*Math.sin(it.value*31+1),Mn.lerp(Hn.applyMatrix4(Y.matrixWorld),v),Nn.lerp(Hn.copy(Mt).setZ(Mt.z-400).setY(Mt.y-34).applyMatrix4(Y.matrixWorld),v),B.up.applyQuaternion(Y.quaternion).lerp(Gn,1-v).normalize(),At.userData.fade(Ln(.197,.207,Z)*(1-Ln(.284,.296,Z))),At.userData.light(z,Y.quaternion),At.userData.hands(Math.sin(it.value*.9)*.05-t*Math.PI/180*.6,0,.32),it.value-ir>.12&&(ir=it.value,At.userData.draw({kt:262-70*Ln(.2,.3,Z),ft:Cn.ft??Y.position.y*3.281,heading:-Ce.yaw,pitch:Y.rotation.x,roll:Y.rotation.z,x:Y.position.x,z:Y.position.z,power:.32,gear:n,reach:15e3}))}let y=Ln(.36,.46,Z)*(1-Ln(.51,.6,Z)),b=1-Ln(.58,1,_);if(b&&y&&Mn.sub(Nn).multiplyScalar(1+(S?.34:.24)*y*b).add(Nn),Mn.y=Math.max(Mn.y,tn(Mn.x,Mn.z)),p&&Cn.view&&(Mn.fromArray(Cn.view,0),Nn.fromArray(Cn.view,3)),B.fov=Math.max(g,2*Math.atan(Math.tan(g*.45*Math.PI/180)/_)*180/Math.PI),Dn>.002){let e=Mn.distanceTo(Y.position)/(S?26:46),t=1+Math.min(.5,Math.max(.14,e-1))*Dn;B.fov=Math.min(100,2*Math.atan(Math.tan(B.fov*Math.PI/360)*t)*180/Math.PI),!v&&e>1.14&&(mn.copy(Mn),Mn.sub(Y.position).divideScalar(t).add(Y.position),Mn.y=Math.max(Mn.y,tn(Mn.x,Mn.z)),Nn.add(Mn).sub(mn))}if(Z>.9){let e=2*Math.tan(B.fov*Math.PI/360),t=Math.max(uh.w/(.94*_*e),uh.h/(.52*e)),n=Mn.distanceTo(Nn);n<t&&Mn.sub(Nn).multiplyScalar($t.lerp(1,t/n,Ln(.9,.96,Z))).add(Nn)}B.position.copy(Mn),B.near=v?.32:In(Mn.distanceTo(Y.position)*.03,.8,3),B.lookAt(Nn);let x=Math.atan2(Nn.x-Mn.x,Nn.z-Mn.z);if(Tn&&On!==null){let e=Math.atan2(Math.sin(x-On),Math.cos(x-On))/Tn;En+=(In(-e*.16,-.07,.07)*(1-v)*(1-Ln(.86,.93,Z))-En)*(1-Math.exp(-Tn/.28))}On=x,B.rotateZ(En);let C=Wt.since();C<1.2&&(B.position.y+=.16*Math.exp(-4.5*C)*Math.sin(C*27),B.rotateX(.004*Math.exp(-4*C)*Math.sin(C*31))),qn(Ce.yaw,100,1-s*.7);let w=Ln(.03,.2,Z)*(1-Ln(.82,.94,Z));B.rotateY(kn*.018*w),B.rotateX(An*.012*w);let T=Math.min(1,_)**2,E=_>1?.07*Ln(.9,.96,Z):0;return nr?rr(-i*T*V/2,(a/2+E)*ue):B.setViewOffset(V,ue,-i*T*V/2,(a/2+E)*ue,V,ue),s}function or(t=0){for(let e of _t)e.rotation.z=t*.031;let n=zn?0:ar();Wt.group.visible=!zn,zn||Wt.update(Y,Bn?0:Ln(.34,.4,Z)*(1-Ln(.74,.79,Z)),Tn),zn||Wt.stream(B,Bn?0:Ln(.02,.07,Z)*(1-Ln(.5,.6,Z)),Tn),zn&&(Y.visible?qn(Y.rotation.y,420,1):dn.visible=!1),B.updateMatrixWorld(),me.position.copy(B.position),U.position.set(B.position.x,0,B.position.z),mn.copy(z).multiplyScalar(8e3).add(B.position).applyMatrix4(B.matrixWorldInverse),mn.z<0?(mn.applyMatrix4(B.projectionMatrix),de.sunPx.value.set((mn.x+1)*Fn.x/2,(mn.y+1)*Fn.y/2,Fn.y)):de.sunPx.value.set(-1e5,-1e5,Fn.y),pe.dusk.value=n,Rn(L.fog.color,m.haze,a1,n),Rn(de.sunHaze.value,o1,`#c4643c`,n),L.fog.far=11e3+16*B.position.y,L.fog.near=500+2*B.position.y;let r=U.material.uniforms;r.fogN.value=L.fog.near,r.fogF.value=L.fog.far,ot.value=Vn.value?1:n,pe.night.value=+Vn.value,r.air.value.copy(L.fog.color),r.sandy.value.set(m.sand),r.shallow.value.set(m.shallow),r.deep.value.set(m.deep),r.teal.value.set(m.teal),r.time.value=t/1600,it.value=t/1e3,Zt.userData.update(B,h,!!zn,Z),nn.userData.update(B,h,!!zn,Z,zn&&Er.flight?.land),an.userData.update(B),X.visible=!zn&&Z>.12&&Z<.92,X.visible&&X.userData.update(B),ln.visible=!!zn||Z>.3&&Z<.8,ln.visible&&(cn.forEach(([e,n,r],i)=>{W.position.set(e,kt(e,n,it.value)*.76,n),W.rotation.set(.05*Math.sin(t/900+i*2),r,0),W.scale.setScalar(1),W.updateMatrix(),ln.setMatrixAt(i,W.matrix)}),ln.instanceMatrix.needsUpdate=!0);let i=zn?0:Ln(.24,.5,Z)*(1-Ln(.74,.89,Z));if(He.intensity=(Cn.off.includes(`key`)?2.4:3.7+.3*i)*(1-.55*n),zn?qe.copy(Y.visible?Y.position:B.position):qe.copy(Y.position).lerp(Nn,Ln(.86,.95,Z)),Xe.follow(qe,Ge,(zn||Z>.5)&&!Cn.off.includes(`shadow`)),Je.intensity=1.16*(1-.78*n),Rn(He.color,`#ffebc9`,`#ff7a45`,n),L.environmentIntensity=(Cn.off.includes(`key`)?1:.86-.06*i)-.45*n,Ae.visible=!!zn||Z<.5,Ae.visible){let e=Oe.uniforms;e.drift.value=it.value*7,e.seconds.value=it.value,e.light.value.set(m.cloud),e.mid.value.set(m.cloudMid),e.shade.value.set(m.cloudShade),e.haze.value.copy(L.fog.color),e.fade.value=zn?1:1-Ln(.4,.47,Z)}let a=zn||Z>.4?0:Le(B.position);Re.visible=a>0,Re.material.uniforms.depth.value=a,Re.material.uniforms.travel.value=Z*90+t*22e-5,Re.material.uniforms.aspect.value=V/ue;let o=fn.material.uniforms;o.lit.value=Ln(.78,.9,Z),o.flip.value=Ln(.9,.985,Z),fn.visible=!zn&&o.lit.value>0,un.visible=!zn&&h>0&&Z>.66&&Z<.92,et.visible=n>.05;let s=1+5*Ln(.84,.95,Z)*(1-Ln(.95,1,Z));if(et.visible&&s!==jn){jn=s,W.rotation.set(0,Ce.yaw,0),W.scale.set(1,1,s);for(let e=0;e<Ze/2;e++)for(let t of[-1,1])W.position.fromArray(Ce.world(e*40+20,t*(Ce.width/2+1.5),.6)),W.updateMatrix(),et.setMatrixAt(e*2+(t>0),W.matrix);et.instanceMatrix.needsUpdate=!0}if(et.material.color.set(`#ffb347`).multiplyScalar(.7+.8*n),Ft.userData.update(B,h,!!zn),Lt.userData.update?.(B),Bt.update(B,h,{light:He,dir:Ge,fog:L.fog.color,focus:qe,extent:Xe.extent()}),p&&(Cn.sun=[de.sunPx.value.x/Fn.x,1-de.sunPx.value.y/Fn.y],z.toArray(Cn.sunDir)),I.info.reset(),I.render(L,B),!Vn.value&&!Cn.off.includes(`flare`)&&bn(`fx`,()=>{let e=ze.draw(B,z,tn,{tier:h,cloudsOn:Ae.visible,time:t,frame:yn++,dusk:n,shafts:!Cn.off.includes(`rays`)});p&&(Cn.fx=e)}),!zn&&!f&&(vn!==Z||Z>.89||Z>.2&&Z<.62)){vn=Z;let t=(Z-m1[_n][0])/(m1[_n+1][0]-m1[_n][0]),n={p:Z,beat:_n,t,anchor:gn};e.dispatchEvent(new CustomEvent(`hero:progress`,{detail:n})),Cn.ft=n.ft}}let sr=[],cr,lr=``,ur=-1;function dr(e,t){if(lr!==`${e}x${t}@${devicePixelRatio}`){lr=`${e}x${t}@${devicePixelRatio}`,sr=q_(Ie,devicePixelRatio,e*t);let n=cr?cr.level:Ie?sr.findIndex(e=>e.ratio>=Math.min(1.5,sr.at(-1).ratio)):sr.findLastIndex(e=>e.tier<=h);cr=J_(sr.length,Math.min(Math.max(n,0),sr.length-1))}let n=sr[cr.level];return h=n.tier,n.ratio}function fr(){let e=n.parentElement;if(!e?.clientWidth||!e.clientHeight)return;let t=e.clientWidth,r=e.clientHeight,i=g?Math.min(devicePixelRatio,[.72,1,1.5][h]):dr(t,r);(t!==V||r!==ue||i!==I.getPixelRatio()||h!==ur)&&(V=t,ue=r,ur=h,i!==I.getPixelRatio()&&I.setPixelRatio(i),U.geometry=ye(),Ae.count=h?138:90,Xe.tier(h),(I.getSize(Fn).x!==V||Fn.y!==ue)&&I.setSize(V,ue,!1),I.getDrawingBufferSize(Fn),ze.resize(Fn.x,Fn.y,h),B.aspect=V/ue,B.updateProjectionMatrix())}if(fr(),!f){l(.5),await I.compileAsync(L,B),l(.65);let e=new Set;L.traverse(t=>{for(let n of[t.material].flat())if(n)for(let t of[...Object.values(n),...Object.values(n.uniforms||{}).map(e=>e?.value)])t?.isTexture&&!t.isRenderTargetTexture&&e.add(t)});for(let t of e){if(a.aborted)return;I.initTexture(t),await Nt()}if(l(.75),!s)for(let e of _1){if(a.aborted)return;Z=e,or(),I.getContext().flush(),await new Promise(requestAnimationFrame)}if(l(.9),!s&&!g){let e=I.getContext(),t=new Uint8Array(4),n=()=>e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t),r=async e=>{cr.fresh(0,e,e),fr();let t=1e3;for(let e=0;e<3;e++){Z=g1,or(),n();let e=performance.now();if(or(),n(),t=Math.min(t,performance.now()-e),await new Promise(requestAnimationFrame),t<15||a.aborted)break}return p&&(Cn.costs??=[]).push([e,+t.toFixed(1)]),t},i=`sxmjobs.sharp.${y}.${V}x${ue}`,o=sr.length-1,s=cr.level,c=null;try{c=sessionStorage.getItem(i)}catch{}if(c!==null&&+c<=o)cr.fresh(0,+c,+c);else{let e=await r(s);if(e<15)for(;s<o&&!a.aborted&&await r(s+1)<=27;)s++;else for(;e>27&&s>0&&!a.aborted;){let t=await r(s-1);if(t>e*.87)break;e=t,s--}cr.fresh(0,s,s);try{sessionStorage.setItem(i,s)}catch{}}fr()}if(Z=0,a.aborted)return;l(1)}let pr={signal:a,passive:!0},mr=e.offsetHeight;if(addEventListener(`resize`,()=>{let t=mr,n=Cn.p;mr=e.offsetHeight,t!==mr&&!zn&&n>0&&n<1&&scrollTo({top:e.offsetTop+n*(mr-innerHeight),behavior:`instant`}),fr()},pr),fr(),f&&!s){Z=Cn.p,or(),e.classList.add(`live`),document.title=`still-ready`;return}let hr;if(!s){e.classList.add(`cine-on`),Fd.registerPlugin(eh),hr=eh.create({trigger:e,start:`top top`,end:`bottom bottom`,onUpdate:e=>{Cn.p=e.progress}}),Z=Cn.p=hr.progress;let t=e.querySelector(`.shade-pane`)?.getBoundingClientRect(),r=n.getBoundingClientRect();t?.height&&Z<.02&&(nr={height:t.height,x:t.x+t.width/2-r.x,y:t.y+t.height/2-r.y},er=0,tr=.3),or(),e.classList.add(`live`),addEventListener(`pointermove`,e=>{zn||e.pointerType!==`mouse`||(kn=1-2*e.clientX/innerWidth,An=1-2*e.clientY/innerHeight)},pr)}let gr=!0,_r=0,vr=16,yr=0,br=0;cr?.fresh(Fd.ticker.time*1e3,cr.level,cr.level);let xr=new IntersectionObserver(([e])=>{gr=e.isIntersecting,_r=0});xr.observe(e);let Sr=I.getContext(),Cr=[];function wr(e){let t=e*1e3;if(document.hidden){_r=0;return}if(!zn&&(!hr||!gr))return;if(Cr.length>1){let t=Sr.getSyncParameter(Cr[0],Sr.SYNC_STATUS)!==Sr.SIGNALED&&e-Cr.since<.5;if(br+=(t-br)*.05,t)return;Sr.deleteSync(Cr.shift())}let n=_r?t-_r:16;if(_r=t,vr+=(Math.min(n,50)-vr)*.05,!g&&cr?.frame(t,n,!!zn||Math.abs(Cn.p-Z)<4e-4,br)&&fr(),yr=(g?h:cr?.level)===0&&vr>45?yr+n:0,yr>4e3&&!p&&!zn)return o();if(p&&Object.assign(Cn,{tier:h,ratio:I.getPixelRatio(),ms:vr,late:br}),!zn){let e=Math.min(n,100)/1e3,t=Z,r=Z-Cn.p,i=(wn+h1*r)*e,a=Math.exp(-h1*e);wn=(wn-h1*i)*a,Z=In(Cn.p+(r+i)*a,0,1),Math.abs(Cn.p-Z)<1e-5&&Math.abs(wn)<5e-4&&(Z=Cn.p,wn=0),t<wt&&Z>=wt&&Z-t<.2&&Wt.touch(Y,Ce.elevation),Tn=e}try{zn&&zn(Math.min(n,100)/1e3,t),or(t),Cr.push(Sr.fenceSync(Sr.SYNC_GPU_COMMANDS_COMPLETE,0)),Cr.since=e,Sr.flush()}catch(e){o(),p&&console.error(e)}}function Tr(e){if(!(a.aborted||zn===e)){if(zn=e,yr=_r=0,zn){dn.visible=!1,B.view=null,Bn=At.visible=!1,B.up.set(0,1,0);for(let e of Y.children)e!==At&&(e.visible=!0)}else hr&&(Y.visible=!0,At.userData.day(1),Y.scale.setScalar(1),At.scale.setScalar(S?.82:1),Y.rotation.order=`YXZ`,Z=Cn.p=hr.progress,wn=En=Dn=0,On=null,kn=An=0,vn=-1);fr(),cr?.fresh(Fd.ticker.time*1e3,zn&&Ie?sr.length-1:cr.level),fr()}}let Er={scene:L,camera:B,renderer:I,height:Te,floorAt:tn,land:Ft,shared:xt,sunLight:He,geo:O,keep:v,jet:Y,key:y,noiseMap:ge,veg:Bt,dark:Vn,sun:z,moon:ce,wing:Vt,skyUniforms:pe,tier:()=>h,setFree:Tr,resize:fr,stop:o,signal:a,rings:be.value,roofAt:Zt.userData.roofAt,seat:Mt,deck:At,wheels(e){ht.visible=e>.02&&!At.visible,ht.scale.y=Jt*e,ht.position.y=Yt+(qt-Yt)*e},gearDrop:bt,announce:()=>{vn=-1}};return Fd.ticker.add(wr),a.addEventListener(`abort`,()=>{xr.disconnect(),hr?.kill(),Fd.ticker.remove(wr),p&&(delete self.heroState,delete self.heroScene,delete self.heroRenderer,delete self.heroStats)},{once:!0}),p&&(Cn.handle=Er,self.heroState=Cn,Cn.mask=ze.mask,self.heroScene=L,self.heroRenderer=I,self.heroStats=()=>({terrain:Ft.userData.stats(),trees:Bt.stats()}),en(()=>import(`./debug-DlFbjcHY.js`).then(e=>{a.aborted||e.panel({state:Cn,look:m,signal:a})}),__vite__mapDeps([0,1]),import.meta.url)),Er}export{i1 as LOOKS,v1 as start};