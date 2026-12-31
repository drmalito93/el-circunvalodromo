import{x as bA,u as aA,cc as BA,cd as z,ce as YA,bf as V,ab as uA,V as P,d as hA,cf as W,an as PA,e as MA,ao as R,M as GA,w as K,cg as LA,a5 as yA,b0 as xA,P as kA,ch as IA,Y as SA,bL as zA,ci as KA,cj as NA,K as Y,j as TA,C as sA,v as OA,aN as Z,b1 as q}from"./index-Bk5JlEcb.js";import{J as JA,K as XA,L as jA,M as QA}from"./survey-V2SMmbHo.js";const cA=new V,T=new P;class iA extends bA{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const A=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],B=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(B),this.setAttribute("position",new aA(A,3)),this.setAttribute("uv",new aA(t,2))}applyMatrix4(A){const t=this.attributes.instanceStart,B=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(A),B.applyMatrix4(A),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(A){let t;A instanceof Float32Array?t=A:Array.isArray(A)&&(t=new Float32Array(A));const B=new BA(t,6,1);return this.setAttribute("instanceStart",new z(B,3,0)),this.setAttribute("instanceEnd",new z(B,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(A){let t;A instanceof Float32Array?t=A:Array.isArray(A)&&(t=new Float32Array(A));const B=new BA(t,6,1);return this.setAttribute("instanceColorStart",new z(B,3,0)),this.setAttribute("instanceColorEnd",new z(B,3,3)),this}fromWireframeGeometry(A){return this.setPositions(A.attributes.position.array),this}fromEdgesGeometry(A){return this.setPositions(A.attributes.position.array),this}fromMesh(A){return this.fromWireframeGeometry(new YA(A.geometry)),this}fromLineSegments(A){const t=A.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new V);const A=this.attributes.instanceStart,t=this.attributes.instanceEnd;A!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(A),cA.setFromBufferAttribute(t),this.boundingBox.union(cA))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uA),this.boundingBox===null&&this.computeBoundingBox();const A=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(A!==void 0&&t!==void 0){const B=this.boundingSphere.center;this.boundingBox.getCenter(B);let e=0;for(let i=0,r=A.count;i<r;i++)T.fromBufferAttribute(A,i),e=Math.max(e,B.distanceToSquared(T)),T.fromBufferAttribute(t,i),e=Math.max(e,B.distanceToSquared(T));this.boundingSphere.radius=Math.sqrt(e),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}R.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new MA(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};W.line={uniforms:PA.merge([R.common,R.fog,R.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class gA extends hA{constructor(A){super({type:"LineMaterial",uniforms:PA.clone(W.line.uniforms),vertexShader:W.line.vertexShader,fragmentShader:W.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(A)}get color(){return this.uniforms.diffuse.value}set color(A){this.uniforms.diffuse.value=A}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(A){A===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(A){this.uniforms.linewidth&&(this.uniforms.linewidth.value=A)}get dashed(){return"USE_DASH"in this.defines}set dashed(A){A===!0!==this.dashed&&(this.needsUpdate=!0),A===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(A){this.uniforms.dashScale.value=A}get dashSize(){return this.uniforms.dashSize.value}set dashSize(A){this.uniforms.dashSize.value=A}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(A){this.uniforms.dashOffset.value=A}get gapSize(){return this.uniforms.gapSize.value}set gapSize(A){this.uniforms.gapSize.value=A}get opacity(){return this.uniforms.opacity.value}set opacity(A){this.uniforms&&(this.uniforms.opacity.value=A)}get resolution(){return this.uniforms.resolution.value}set resolution(A){this.uniforms.resolution.value.copy(A)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(A){this.defines&&(A===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),A===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const _=new K,fA=new P,CA=new P,G=new K,I=new K,m=new K,$=new P,AA=new yA,p=new LA,DA=new P,O=new V,J=new uA,U=new K;let b,y;function lA(c,A,t){return U.set(0,0,-A,1).applyMatrix4(c.projectionMatrix),U.multiplyScalar(1/U.w),U.x=y/t.width,U.y=y/t.height,U.applyMatrix4(c.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function WA(c,A){const t=c.matrixWorld,B=c.geometry,e=B.attributes.instanceStart,i=B.attributes.instanceEnd,r=Math.min(B.instanceCount,e.count);for(let g=0,w=r;g<w;g++){p.start.fromBufferAttribute(e,g),p.end.fromBufferAttribute(i,g),p.applyMatrix4(t);const n=new P,s=new P;b.distanceSqToSegment(p.start,p.end,s,n),s.distanceTo(n)<y*.5&&A.push({point:s,pointOnLine:n,distance:b.origin.distanceTo(s),object:c,face:null,faceIndex:g,uv:null,uv1:null})}}function RA(c,A,t){const B=A.projectionMatrix,i=c.material.resolution,r=c.matrixWorld,g=c.geometry,w=g.attributes.instanceStart,n=g.attributes.instanceEnd,s=Math.min(g.instanceCount,w.count),o=-A.near;b.at(1,m),m.w=1,m.applyMatrix4(A.matrixWorldInverse),m.applyMatrix4(B),m.multiplyScalar(1/m.w),m.x*=i.x/2,m.y*=i.y/2,m.z=0,$.copy(m),AA.multiplyMatrices(A.matrixWorldInverse,r);for(let Q=0,f=s;Q<f;Q++){if(G.fromBufferAttribute(w,Q),I.fromBufferAttribute(n,Q),G.w=1,I.w=1,G.applyMatrix4(AA),I.applyMatrix4(AA),G.z>o&&I.z>o)continue;if(G.z>o){const C=G.z-I.z,l=(G.z-o)/C;G.lerp(I,l)}else if(I.z>o){const C=I.z-G.z,l=(I.z-o)/C;I.lerp(G,l)}G.applyMatrix4(B),I.applyMatrix4(B),G.multiplyScalar(1/G.w),I.multiplyScalar(1/I.w),G.x*=i.x/2,G.y*=i.y/2,I.x*=i.x/2,I.y*=i.y/2,p.start.copy(G),p.start.z=0,p.end.copy(I),p.end.z=0;const v=p.closestPointToPointParameter($,!0);p.at(v,DA);const E=xA.lerp(G.z,I.z,v),u=E>=-1&&E<=1,a=$.distanceTo(DA)<y*.5;if(u&&a){p.start.fromBufferAttribute(w,Q),p.end.fromBufferAttribute(n,Q),p.start.applyMatrix4(r),p.end.applyMatrix4(r);const C=new P,l=new P;b.distanceSqToSegment(p.start,p.end,l,C),t.push({point:l,pointOnLine:C,distance:b.origin.distanceTo(l),object:c,face:null,faceIndex:Q,uv:null,uv1:null})}}}class pA extends GA{constructor(A=new iA,t=new gA({color:Math.random()*16777215})){super(A,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const A=this.geometry,t=A.attributes.instanceStart,B=A.attributes.instanceEnd,e=new Float32Array(2*t.count);for(let r=0,g=0,w=t.count;r<w;r++,g+=2)fA.fromBufferAttribute(t,r),CA.fromBufferAttribute(B,r),e[g]=g===0?0:e[g-1],e[g+1]=e[g]+fA.distanceTo(CA);const i=new BA(e,2,1);return A.setAttribute("instanceDistanceStart",new z(i,1,0)),A.setAttribute("instanceDistanceEnd",new z(i,1,1)),this}raycast(A,t){const B=this.material.worldUnits,e=A.camera;e===null&&!B&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=A.params.Line2!==void 0&&A.params.Line2.threshold||0;b=A.ray;const r=this.matrixWorld,g=this.geometry,w=this.material;y=w.linewidth+i,g.boundingSphere===null&&g.computeBoundingSphere(),J.copy(g.boundingSphere).applyMatrix4(r);let n;if(B)n=y*.5;else{const o=Math.max(e.near,J.distanceToPoint(b.origin));n=lA(e,o,w.resolution)}if(J.radius+=n,b.intersectsSphere(J)===!1)return;g.boundingBox===null&&g.computeBoundingBox(),O.copy(g.boundingBox).applyMatrix4(r);let s;if(B)s=y*.5;else{const o=Math.max(e.near,O.distanceToPoint(b.origin));s=lA(e,o,w.resolution)}O.expandByScalar(s),b.intersectsBox(O)!==!1&&(B?WA(this,t):RA(this,e,t))}onBeforeRender(A){const t=this.material.uniforms;t&&t.resolution&&(A.getViewport(_),this.material.uniforms.resolution.value.set(_.z,_.w))}}class nA extends iA{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(A){const t=A.length-3,B=new Float32Array(2*t);for(let e=0;e<t;e+=3)B[2*e]=A[e],B[2*e+1]=A[e+1],B[2*e+2]=A[e+2],B[2*e+3]=A[e+3],B[2*e+4]=A[e+4],B[2*e+5]=A[e+5];return super.setPositions(B),this}setColors(A){const t=A.length-3,B=new Float32Array(2*t);for(let e=0;e<t;e+=3)B[2*e]=A[e],B[2*e+1]=A[e+1],B[2*e+2]=A[e+2],B[2*e+3]=A[e+3],B[2*e+4]=A[e+4],B[2*e+5]=A[e+5];return super.setColors(B),this}setFromPoints(A){const t=A.length-1,B=new Float32Array(6*t);for(let e=0;e<t;e++)B[6*e]=A[e].x,B[6*e+1]=A[e].y,B[6*e+2]=A[e].z||0,B[6*e+3]=A[e+1].x,B[6*e+4]=A[e+1].y,B[6*e+5]=A[e+1].z||0;return super.setPositions(B),this}fromLine(A){const t=A.geometry;return this.setPositions(t.attributes.position.array),this}}class vA extends pA{constructor(A=new nA,t=new gA({color:Math.random()*16777215})){super(A,t),this.isLine2=!0,this.type="Line2"}}const EA=4,VA={main:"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Tv+9B0T/9QcDAOoA3gdvAb0HfgG7BwIApv+BBs3/igYCABkCjfwKAqj8CQAwBJIB5wMrAd8C1QHIAuwBvQL7AasCIwJpA6kCdgO6AicENgMCAIYDVgE4BG0CBwCfAwgENwRGAwAEjwN5AzcEdAMxBGsDLgSUAw0ECwDkAbb/PQI3AEgCTQBtAoQAeAKQAJICoAAhA9YAPgPsAEwD/wBRA/wAPARsAg8A5wG0/2kCcwB9Ao0AmAKeABwDzQA8A+EAWgMDAYkDVAG+A6IB7gPuAfAD8AHuA+QB0QO4AeADxAHTA64BCQAyBLIEwgNxBJEDTgSBA0cEdQNGBHkDPQSaA08EzgN0BDMErwQEAL0DvAHPA9kB2wPiATYEbgIMAOkBr//dAa3/PQI7AEoCWQBvAosAfwKZAIsCoAAYA9cAIwPfADYD7wBJAwYBcQNFAQ4A2QPmB6UDwgcsA4AHCwNxB9cCUQe2AjMHlAIKB5cCCAe4AjAH4QJWBxQDdAcuA30HpwO/B9sD4wcCAN0B4AHPAZICCQDUAfkB1gHfAc4B5QGwAeIBnAHoAXIBEAJNAToCOgFXAi4BegIHACsEtwUCBOkFVgPhBh8DRQcKA1YH4wJpB8MCcAcDALIBygDpAdcA3AGPAQMA1wGuAtwBswICArwCCwARArwBIgK/ASoCxAFmAvMBcgIIAqMCKwKnAiECdgL/AWYC7wEsAsEBFQK5AQMAdwNCAVkDEwFdAyUBAgCFA1YB2wPiAQgARAJNAG8CigCAApgAjAKfANMCuQAlA9oAQAPyAFkDEwEDANsAjP/lAJH/rAG1/wgAwQHHAIMBvAB/Ab4ArwHGAMEBxwDmAc8A6gHNAOkB1wACACoE0gSRA6gFBwDgAbL/2QGx/8YBu//PAbv/6QGv/xoCtv+NAs7/DwBFA0MATQNPAFADTgBdA2cAXwNlAOYDKQHyAsQBzQLhAbMCBgKnAiECqgImAqcCLQKjAisCZgLGAlwCzQIIAOYBtf9nAnQAfQKQAJMCngDCAq0AKAPWAEAD5wBRA/wABQAGBDwCawOoAkMDxgJKA80CBwRIAgcAJQTKBQkE6wVaA+UGIgNLBwIDYwf7Am0HxQJ2BwIA9QGmAOMBjwECAGYD5QVFAxQGBwA6BOsAIgQCAeYDKQHnAysBBAQaASQEBAE3BPMABQAcA80ANQPZAEcD6ABdAwEB0QO4AQQA9gGPAPsBcgD8AXIA+AGmAAQA8wGmAO0B0QDtAfUA4gGPAQIA4AG0Ad4B1wEDANoAkv/cAJD/rAG3/wUARgLN/x8C+v8IAiMA/AFJAPUBegACAF0DZwAtBJUBBAAvAuz/HgIBAAcCLgD8AXAAAwD0AY8A7AHRAOABjwEDALABtf/KAbf/2gGt/wIAMgRDA5sDBQQCAA0CBQa+AUQGAgCGAoACegKeAgIA8APwAT0EawIEAHIBGP+kAWH/vwGA/94BrP8DAP4BOAD3AUwA8gFwAAgAlAMUBHcDMARKA3QEBAPOBIsCmgV1ArAFMQLnBTEC4wUGAEkC0P84At//IQL6/woCIgACAjoA9wF7AAIA4APEASYELwICAN0BtAHWAdgBAwDtAaYA7AG8APABpgACAEwD/wB4A0IBAgDPA9kBMQRwAgIA2QGzAdYB1gEFAHABGf+dAVv/tQF2/7MBd//UAaX/AgDiATcB3wGPAQIAIQQyAkQEaQICAN4BtAHZAdcBBABDA8YCKgPnAu8CawPpAnMDAgCPA6sFaAPiBQIAcQNGAb0DvAEFAEoDzQI9A9wCMgPuAvoCaQP2AnkDAgC1AXb/3QGt/wMASQQPAioEJAIgBCUCAwAsAwMAKgMXADADIAACAN8BtAHcAdcBAgDxA+cBBAQGAg==",minor:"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LAC0AhAA+QJ2AAQDfgAZA5sABAOpAAADsQA1A8UAGQObAGADbAAEAHADSgWHA10FFwP6BRYD/gUDAOEBCAJiAhICUQKEAgQAJwN4ByIDbwcmA1wHJANKBwYAzgDP/9kA1v/ZANn//QDk//gAAQDHAPr/AgD1AnABGQOqAQgAOAOTAlkDYQINA+sBPAPMAYkDRQKBA0sCUQMAAr0DvAEJAG4DSAVbAzkFNgNsBXADlAUfAwUGIAMMBu0CMwbXAhgG+gLjBQQAkwN6AYsDeQF9A4EBbgN6AQkABwJOBgcCSAYMAkIGJwItBioCKAYpAiEGFQIJBhICBwYIAgkGBAC6A0kBvQNkAbMDeAGyA4UBAgANBHMG3QO4BgsAKgLEASQCzgEdAjkCFgJ6AjsChAJ2ApwCkgKvAr4CgAKfAmQCmAJdApgCVQIHAPEC2QXCAv0FtALrBTMCUQYbAmUGKQJ2BigCeQYIABEBTQAtAVMANwEbADUBCwD4AAEA7gA/AAgBVAARAU0ACQC3AhIAjAIwAIoCLAAzAmUA8QGVAOwBlgDkAZEA8wGuAPEB0gAEAPwBcAAcAlgALAJvAPoBjwAOACkCdgZ2AjoGkwJeBpwCWQbFAjUGxAI0BtcCGAbCAv0FjwImBroCXAbtAjMGEgNiBj0DgQZiA08GBwCfAn0AdgI+AIwCMAC1Am4AkQKGAHgCXwDIAisACwB3AtQGeALbBqsCGQe7AgsH1wLkBu4C1gb5AvIG9wIMB9ECQgfrAlMHCgNTBwUAGANVBx8DVQcjA10HIANsBxcDcgcFALgDRgGvA0cBngM8AYIDOQGCAzsBDQDcALEBMQHkASsB+QErAQ8CMAEkAj0BOAJQASsCRQEYAkMB/QEKAfMBBQEdAiYBbQIuAXoCBwAIBNUGdwOSB24DnQdpA50HZgOiB0QDvgdCA+UHBwCqA1MBtANUAbkDWAG6A2UBtANtAa4DbwGhA2kBCgB5A3MBeAN7AXwDfwGKA3YBigNwAYADYAF5A2ABbwNmAW4DbAF3A3ABBAB8A1YBeANeAWoDZwFoA3kBCAB5AZYAdwF7AH8BFgB3ARUAcAFeAEEBVwA5AYAASAGNAAsABgG+ABIBzgAEAdkA8wDrAOwA9wDnABQBzAAPAdgA1ADnAMIA+wCxAAYBvgAGAPoC1wQfAwEFNgMWBQYDVgUsA3sF7gLSBREAhwNdBY0DYQXRAwIF9AMcBfIDHQWbA98EnQPdBH4DxwR1A8IEXQO8BC0DnARbA78EeAPHBJsD3wRbAzkFWwM8BWkDSAUFAGYC8wFiAhICZAISAmkCBQJyAggCBAD3Adv/5gHi/+oB7f8GAu3/CADsAa0A1AFnANQBcADFAbQAigGoAIYBswCAAbYAgAG8AAIAWgP9/zADIAAJAOoB7f/rAQEAzAELANkBMwDHATgAsQH6/+YB4v/bAcT/zwG7/wYAkANQAZIDQgGbAz4BqANGAaoDSgGnA1IBAgD8AmkBIwOkAQQAzwNRBfUDawUfBDAFMQQ9BQUAhgDcAXIASwJ3AEwCcAB0AmwAdgIDACIE4gf2A78H2wPjBwYAMgFS/18BR/9pAST/cAFD/28BRf9+AT//CwDSA5sF4gOoBeYDsAUQBNQF5QOtBasDAwapAwUGowMABpsDCwZtA+MFZwPjBQkAFQN7AgwDfAL1ApUC8wKbAv8CpwLgAscC0wLcAuwC7gI8A84CAgDqA2QBOwTjAQUAbgNjAIYDhgC4A2QAEQTAALkD6gADAMgC7QHsAgYCyQI4AggATQGQAG8BrgB5AbkAfAHBAF8BYAGWAWoBkQGFAesAaAEEAM0CSALSAlIC0QJZArQCdgIDACwEfQf2A78HkwNvBwoAMAEnASwBPAH0ADIB/wD7AAsB6gAeAdoARAEKAUUBCAFYAaIASAGVAAMAwQHHAMUBtADsAbwABQBzA8EGmwPcBnYDEgdTAz8HNwMmBwYAtwNyAbYDgAHTA64B/QOSARoEvwHvA9sBBQDIAjkF4AJGBeUCVQUBA3AFygKqBQUA0QN+AJQDtQCQA7QASQPkADUDxQAFAF4DngdfA6IHWwOoB0EDwQdAA+UHAgCTA+gG1AMYBwcAdgKyBZMC1gVqAvgFjwImBnYCOgZRAgwGLQIpBgMAiAOjBrADvwabA9wGEwAIAVQAJwFyAC0BUwBBAVcATwEPAHcBFQB0Afz/bQHt/1wB2P9FAdP/SQHB/yQBn/8fAbv/JQHN/0UB0/9BAer/LgHm/yUBzf/dAMD/BADsApkGFgO3Bj0DgQZ4A6sGAwDOAy8GmwMLBmcDUAYGAFMC0f9yAtL/cALY/3kC3/9gAvr/MAIdAAIAtAHLAKEBLwEMAKwAdwLTAGsC0ABVAr8AUgLSAOkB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"},L=1.45,HA=726042,ZA=[{url:"/circunvalar/far.bin",...IA.far},{url:XA.relief,...JA}],qA={sheets:ZA,roads:["CHO","VER","MON","HAT","GUA"],streets:!0,avenue:!0},tA=(c,A,t)=>({sheets:[{url:QA[c].files.relief,...QA[c].relief}],roads:A,water:t}),_A={norte:tA("norte",["NOR"],2588.5),calera:tA("calera",["LCG"],2768.5),septima:tA("septima",["SEN","SES","SET"])},X=new Map;async function $A({sheets:c,water:A=0}){const[t,...B]=await Promise.all(["/circunvalar/land.bin",...c.map(n=>n.url)].map(async n=>{const s=await TA(n,"Map unavailable"),[o,Q]=new Uint8Array(s,0,2);return o===31&&Q===139?jA(s):s})),e=c.map((n,s)=>({...n,h:new Uint16Array(B[s])})),i=new Uint8Array(t),r=IA.land;return{height:(n,s)=>{for(const{x:o,z:Q,step:f,nx:D,nz:v,h:E}of e){const u=(n-o)/f,a=(s-Q)/f;if(u<0||a<0||u>D-1||a>v-1)continue;const C=Math.min(D-2,Math.floor(u)),l=Math.min(v-2,Math.floor(a)),d=C+l*D,[h,H,M,F]=[E[d],E[d+1],E[d+D],E[d+D+1]];if(!(!h||!H||!M||!F))return q(q(h,H,u-C),q(M,F,u-C),a-l)*.125}return NaN},look:(n,s,o)=>{if(A)return[Math.abs(o-A)<.07?-1:.3,.36];const Q=Math.floor((n-r.x)/r.step),f=Math.floor((s-r.z)/r.step);if(Q<0||f<0||Q>=r.nx||f>=r.nz)return[1,.27];const D=2*(Q+f*r.nx);return[i[D]/255,i[D+1]/255]},bounds:e.reduce((n,{x:s,z:o,step:Q,nx:f,nz:D})=>[Math.min(n[0],s),Math.max(n[1],s+Q*(f-1)),Math.min(n[2],o),Math.max(n[3],o+Q*(D-1))],[1/0,-1/0,1/0,-1/0])}}const k=(c,A,t)=>{const B=Y((t-c)/(A-c),0,1);return B*B*(3-2*B)},S=["#22303a","#3c4d57","#17352c","#3f6446","#7c7f55","#2f6f93"].map(c=>new sA(c).convertLinearToSRGB());function At({height:c,look:A,bounds:t},B){const[e,i,r,g]=t,w=Math.floor((i-e)/B)+1,n=Math.floor((g-r)/B)+1,s=new Float32Array(w*n*3),o=new Float32Array(w*n*3),Q=new Float32Array(w*n),f=[],D=new sA;for(let a=0;a<n;a++)for(let C=0;C<w;C++){const l=e+C*B,d=r+a*B,h=c(l,d),H=C+a*w,[M,F]=A(l,d,h);s.set([l,Number.isFinite(h)?h*L:NaN,d],3*H);const x=Math.max(k(2660,2760,h),k(.35,.75,M)*.8);D.copy(S[0]).lerp(S[1],k(.16,.46,F)),D.lerp(S[2].clone().lerp(S[3],k(2700,3150,h)*.8+.4*F).lerp(S[4],k(3150,3450,h)),x),M<0&&D.copy(S[5]),D.toArray(o,3*H),Q[H]=!Number.isFinite(h)||!C||!a||C===w-1||a===n-1?0:1e9}const v=(a,...C)=>{for(const[l,d]of C)Q[a]=Math.min(Q[a],Q[a+l]+d*B)};for(let a=1;a<n-1;a++)for(let C=1;C<w-1;C++)v(C+a*w,[-1,1],[-w,1],[-w-1,1.4],[-w+1,1.4]);for(let a=n-2;a>0;a--)for(let C=w-2;C>0;C--)v(C+a*w,[1,1],[w,1],[w+1,1.4],[w-1,1.4]);for(let a=0;a<Q.length;a++)Q[a]=k(0,1500,Q[a]);for(let a=0;a<n-1;a++)for(let C=0;C<w-1;C++){const l=C+a*w,d=l+1,h=l+w,H=h+1;[l,d,h,H].some(M=>s[3*M+1]!==s[3*M+1])||f.push(l,h,d,d,h,H)}for(let a=1;a<s.length;a+=3)s[a]!==s[a]&&(s[a]=0);const E=new OA;E.setAttribute("position",new Z(s,3)),E.setAttribute("tint",new Z(o,3)),E.setAttribute("edge",new Z(Q,1)),E.setIndex(f),E.computeVertexNormals();const u=new hA({name:"Stage map ground",uniforms:{backdrop:{value:new sA(HA).convertLinearToSRGB()},focus:{value:new MA},reach:{value:5e3}},vertexShader:`attribute vec3 tint;attribute float edge;varying vec3 vTint,vNormal,vAt;varying float vEdge;
      void main(){vTint=tint;vNormal=normal;vEdge=edge;vAt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 backdrop;uniform vec2 focus;uniform float reach;varying vec3 vTint,vNormal,vAt;varying float vEdge;
      void main(){
        vec3 n=normalize(vNormal);
        // An afternoon sun over the savannah, and a cool light from above.
        float sun=max(0.,dot(n,normalize(vec3(.62,.62,-.48)))),sky=.5+.5*n.y;
        vec3 c=vTint*(.34+.36*sky+.95*sun);
        float level=vAt.y/${(50*L).toFixed(1)},w=fwidth(level);
        float line=1.-smoothstep(0.,1.4,abs(fract(level-.5)-.5)/max(w,1e-4));
        c+=vec3(.055,.075,.07)*line*(1.-smoothstep(.25,.7,w))*step(.03,1.-n.y);
        float away=smoothstep(reach,reach*2.3,distance(vAt.xz,focus));
        gl_FragColor=vec4(mix(c,backdrop,max(away,1.-vEdge)),1.);
      }`});return new GA(E,u)}function tt(c,{height:A}){const t=Uint8Array.from(atob(VA[c]),i=>i.charCodeAt(0)),B=new Int16Array(t.buffer),e=[];for(let i=0;i<B.length;){const r=B[i++];let g;for(let w=0;w<r;w++,i+=2){const n=B[i]*EA,s=B[i+1]*EA,o=A(n,s);g&&Number.isFinite(o)&&Number.isFinite(g[1])&&e.push(...g,n,o*L+8,s),g=[n,o*L+8,s]}}return e}const j=c=>new gA({toneMapped:!1,...c});function eA(c,A,t){const B=Math.min(400,Math.max(2,Math.round(c.length/12))),e=[];for(let i=0;i<=B;i++){const r=c.length*i/B,g=c.sample(r),w=A(g.x,g.z),n=c.datum+g.y;e.push(new P(g.x,(Number.isFinite(w)?Math.max(w,n):n)*L+t,g.z))}return e}const dA=c=>c.flatMap(A=>[A.x,A.y,A.z]);class st{constructor(A,{phone:t=!1}={}){Object.assign(this,{r:A,phone:t,ready:!1,time:0,view:null,goal:null,turn:0,tilt:0,zoom:1,grown:1,labels:[],models:new Map,fetching:new Set}),this.camera=new kA(32,1,60,6e4),this.still=globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches}async load(A){const t=_A[A]??qA;X.has(t)||X.set(t,$A(t).catch(n=>{throw X.delete(t),n}));const B=await X.get(t),{height:e}=B,i=new SA,r=At(B,this.phone?96:64);if(i.add(r),t.streets)for(const[n,s,o,Q]of[["minor",9414065,1,.16],["main",12176083,1.4,.34]]){const f=new iA().setPositions(tt(n,B));i.add(new pA(f,j({color:s,linewidth:o,opacity:Q,transparent:!0,depthWrite:!1})))}const g=t.avenue?zA.filter(n=>!n.source&&!n.hills).map(n=>eA(n,e,12)):[],w=t.roads.map(n=>{const{x:s,y:o,z:Q}=KA(n),f=[];for(let D=0;D<s.length;D+=20)f.push(new P(s[D],Math.max(o[D],e(s[D],Q[D])||0)*L+12,Q[D]));return f});for(const n of[...g,...w]){const s=new vA(new nA().setPositions(dA(n)),j({color:15331566,linewidth:1.6,opacity:.5,transparent:!0,depthWrite:!1}));s.renderOrder=1,i.add(s)}this.shade??=j({color:659476,linewidth:9,depthTest:!1,transparent:!0}),this.gold??=j({color:16761641,linewidth:5,depthTest:!1,transparent:!0}),this.models.set(A,{scene:i,ground:B,land:r}),A||this.enter(),this.ready=!0}enter(A){const t=this.models.get(A);return t?(this.scene!==t.scene&&(this.route?.forEach(B=>{this.scene.remove(B),B.geometry.dispose()}),this.route=this.view=null,Object.assign(this,t,{country:A})),!0):!1}open(A,t,B=null,{ends:e=!B,frame:i=null}={}){Object.assign(this,{layer:A,box:t,pins:B,ends:e,frame:this.ready&&i?.flatMap(r=>eA(r,this.ground.height,20).filter((g,w)=>w%8===0))}),this.dirty=!0}show(A,{instant:t=!1}={}){if(!this.ready||!this.layer?.isConnected)return;if(this.wanted=A,!this.enter(A.land)){this.fetching.has(A.land)||(this.fetching.add(A.land),this.load(A.land).then(()=>{this.wanted?.land===A.land&&this.show(this.wanted,{instant:!0})}).catch(()=>{}).finally(()=>this.fetching.delete(A.land))),this.layer.replaceChildren(),this.labels=[],this.route?.forEach(e=>{this.scene.remove(e),e.geometry.dispose()}),this.route=this.track=null;return}const B=this.track===A&&this.route;if(this.track=A,!B){this.route?.forEach(i=>{this.scene.remove(i),i.geometry.dispose()}),this.points=eA(A,this.ground.height,20);const e=new nA().setPositions(dA(this.points));this.route=[this.shade,this.gold].map((i,r)=>{const g=new vA(e,i);return g.renderOrder=20+r,g.frustumCulled=!1,this.scene.add(g),g}),this.turn=this.tilt=0,this.zoom=1,this.grown=this.still||t?1:0}this.name(),this.mark(null),this.aim(),(!this.view||t)&&(this.view={...this.goal,target:this.goal.target.clone()}),this.dirty=!0}name(){const{track:A,points:t,pins:B,ground:e}=this,i=A.name.split(" – "),r=(n,s,o,Q,f,D=s)=>{const v=document.createElement(f?"button":"span");v.className="mapLabel "+n,f&&(v.dataset.act=f,v.setAttribute("aria-label",D)),v.innerHTML="<i></i><b></b>",v.lastChild.textContent=s,this.layer.append(v),this.labels.push({el:v,at:o,rank:Q})};this.layer.replaceChildren(),this.labels=[];const{height:g}=e;if(B)for(const n of B){const s=n.track??A,o=s.sample(n.s);r("pin"+(n.on?" on":""),n.name,new P(o.x,(s.datum+o.y)*L+20,o.z),n.on?0:1,n.act,n.label)}this.ends&&A.circuit?r("from","Start and finish",t[0],0):this.ends&&(r("from",i.length===2?i[0]:"Start",t[0],0),r("to",i.length===2?i[1]:"Finish",t.at(-1),0));const w=[...(B??[]).map(n=>n.name),...this.ends?i:[]];for(const n of NA)n.land===A.land&&(n.peak||!w.includes(n.name))&&r(n.peak?"peak":"place",n.name,new P(n.x,g(n.x,n.z)*L+(n.peak?40:15),n.z),n.peak?2:3);this.labels.sort((n,s)=>n.rank-s.rank),this.cursor=document.createElement("span"),this.cursor.className="mapLabel cursor",this.cursor.innerHTML="<i></i>",this.cursor.hidden=!0,this.layer.append(this.cursor)}mark(A){this.points&&(this.at=A===null?null:this.points[Math.round(Y(A/this.track.length,0,1)*(this.points.length-1))],this.cursor.hidden=!this.at,this.dirty=!0)}basis(A,t){const B=new P(-Math.cos(A)*Math.cos(t),-Math.sin(t),Math.sin(A)*Math.cos(t)),e=new P().crossVectors(B,new P(0,1,0)).normalize();return{ahead:B,right:e,up:new P().crossVectors(e,B)}}fit(A,t){const{left:B,top:e,right:i,bottom:r}=this.box(),g=innerWidth,w=innerHeight,n=Math.tan(this.camera.fov*Math.PI/360),{ahead:s,right:o,up:Q}=this.basis(A,t),f=this.frame||this.points,D=new V().setFromPoints(f).getCenter(new P),v=(2*B/g-1)*n*g/w,E=(2*i/g-1)*n*g/w,u=(1-2*r/w)*n,a=(1-2*e/w)*n,C=f.map(H=>{const M=H.clone().sub(D);return[M.dot(o),M.dot(Q),M.dot(s)]});let l=9e3,d=0,h=0;for(let H=0;H<14;H++){let[M,F,x,N]=[1/0,-1/0,1/0,-1/0];for(const[FA,mA,UA]of C){const oA=Math.max(200,UA+l),wA=(FA+d)/oA,rA=(mA+h)/oA;M=Math.min(M,wA),F=Math.max(F,wA),x=Math.min(x,rA),N=Math.max(N,rA)}l=Y(l*Math.max((F-M)/(E-v),(N-x)/(a-u),.5),3600,4e4),d+=((v+E)/2-(M+F)/2)*l,h+=((u+a)/2-(x+N)/2)*l}return{far:l,yaw:A,pitch:t,target:D.addScaledVector(o,-d).addScaledVector(Q,-h)}}aim(){const A=this.box(),t=(A.right-A.left)/(A.bottom-A.top);let B;for(const e of[0,.35,-.35,.8,-.8,1.2,1.57]){const i=this.fit(e,t<.8?.95:.66),r=i.far*(1+.45*Math.abs(e));(!B||r<B.cost)&&(B={...i,cost:r})}this.goal=B,this.dirty=!0}orbit(A,t){this.turn=Y(this.turn-A*.005,-2.6,2.6),this.tilt=Y(this.tilt+t*.004,-.4,.7),this.held=!0,this.dirty=!0}closer(A){this.zoom=Y(this.zoom*Math.exp(A),.4,1.7),this.dirty=!0}draw(A){if(!this.ready||!this.route||!this.layer?.isConnected)return;const t=innerWidth,B=innerHeight,{goal:e,camera:i,land:r}=this,g=t+"x"+B;if(this.size!==g){this.size=g,this.aim();const a=Y(Math.min(t,B)/760,.72,1.5);this.shade.linewidth=9*a,this.gold.linewidth=5*a}this.time+=A;const w=!this.still&&!this.phone&&!this.held,n=this.still?1:1-Math.exp(-A*4.5),s=this.view,o=s.target.distanceTo(e.target)>1||Math.abs(s.far-e.far)>1||Math.abs(s.yaw-e.yaw)>.001||this.grown<1;if(!w&&!o&&!this.dirty)return;this.dirty=!1,s.target.lerp(e.target,n);for(const a of["far","yaw","pitch"])s[a]+=(e[a]-s[a])*n;this.grown=Math.min(1,this.grown+A/.9);const Q=1-(1-this.grown)**3;this.route[0].geometry.instanceCount=Math.max(1,Math.round(Q*(this.points.length-1)));const f=s.yaw+this.turn+(w?.06*Math.sin(this.time*.22):0),D=Y(s.pitch+this.tilt,.2,1.5),v=s.far*this.zoom,{ahead:E}=this.basis(f,D);i.aspect=t/B,i.position.copy(s.target).addScaledVector(E,-v),i.up.set(0,1,0),i.lookAt(s.target),i.near=Math.max(20,v*.02),i.far=v*6,i.updateProjectionMatrix(),i.updateMatrixWorld(),r.material.uniforms.focus.value.set(s.target.x,s.target.z),r.material.uniforms.reach.value=v*.85;const{r:u}=this;u.setRenderTarget(null),u.setClearColor(HA,1),u.clear(),u.render(this.scene,i),u.setClearColor(0,0),this.place(t,B)}place(A,t){const B=[],e=new P,i=(s,o)=>{e.copy(o).project(this.camera);const Q=(e.x+1)*A/2,f=(1-e.y)*t/2;return s.style.transform=`translate(${Q.toFixed(1)}px,${f.toFixed(1)}px)`,e.z<1&&Q>-40&&Q<A+40&&f>-20&&f<t+20?[Q,f]:null},r=this.labels.map(s=>[s,i(s.el,s.at)]),g=this.box(),w=(s,o)=>s[0]<o[2]&&s[2]>o[0]&&s[1]<o[3]&&s[3]>o[1],n=r.filter(([s,o])=>o&&s.rank<2).map(([s,[o,Q]])=>[s,[o-9,Q-9,o+9,Q+9]]);for(const[s,o]of r){let Q=!!o&&(s.rank<2||!this.phone&&!(this.pins&&o[0]<g.left-20)||o[0]>g.left-20&&o[0]<g.right+20&&o[1]>g.top-10&&o[1]<g.bottom+10);if(Q){s.width??=s.el.lastChild.offsetWidth+18;const[f,D]=o,v=s.width,E=this.side(s,f,v,A),u=d=>[d?f-v:f-8,D-14,d?f+8:f+v,D+14],a=d=>!B.some(h=>w(d,h))&&!n.some(([h,H])=>h!==s&&w(d,H)),C=s.rank===1&&!a(u(E))&&a(u(!E))&&(E?f+v<A:f-v>g.left-60)?!E:E;s.el.classList.toggle("left",C);const l=!s.rank||a(u(C));Q=l||s.rank===1,s.el.classList.toggle("bare",!l),l&&B.push(u(C))}s.el.classList.toggle("away",!Q)}this.at&&i(this.cursor,this.at)}side(A,t,B,e){return t+B>Math.min(e,this.box().right+24)}dispose(){for(const{scene:A}of this.models.values())A.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()});this.models.clear(),this.shade?.dispose(),this.gold?.dispose(),this.ready=!1}}export{st as StageMap};
