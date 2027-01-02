import{v as bA,s as aA,aQ as BA,aR as S,ck as YA,aS as q,a8 as EA,V as P,b as uA,cl as V,ak as PA,d as MA,al as Z,M as pA,u as K,cm as LA,a1 as yA,b5 as xA,bv as kA,cn as GA,Q as zA,bT as SA,co as NA,cp as KA,z as H,h as TA,C as sA,t as OA,aT as _,b6 as $}from"./index-t5ENgyaZ.js";import{P as JA,Q as XA,R as jA,S as QA}from"./survey-T6rgrzD3.js";const cA=new q,O=new P;class iA extends bA{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const A=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],e=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(e),this.setAttribute("position",new aA(A,3)),this.setAttribute("uv",new aA(t,2))}applyMatrix4(A){const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(A),e.applyMatrix4(A),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(A){let t;A instanceof Float32Array?t=A:Array.isArray(A)&&(t=new Float32Array(A));const e=new BA(t,6,1);return this.setAttribute("instanceStart",new S(e,3,0)),this.setAttribute("instanceEnd",new S(e,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(A){let t;A instanceof Float32Array?t=A:Array.isArray(A)&&(t=new Float32Array(A));const e=new BA(t,6,1);return this.setAttribute("instanceColorStart",new S(e,3,0)),this.setAttribute("instanceColorEnd",new S(e,3,3)),this}fromWireframeGeometry(A){return this.setPositions(A.attributes.position.array),this}fromEdgesGeometry(A){return this.setPositions(A.attributes.position.array),this}fromMesh(A){return this.fromWireframeGeometry(new YA(A.geometry)),this}fromLineSegments(A){const t=A.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new q);const A=this.attributes.instanceStart,t=this.attributes.instanceEnd;A!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(A),cA.setFromBufferAttribute(t),this.boundingBox.union(cA))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new EA),this.boundingBox===null&&this.computeBoundingBox();const A=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(A!==void 0&&t!==void 0){const e=this.boundingSphere.center;this.boundingBox.getCenter(e);let B=0;for(let i=0,w=A.count;i<w;i++)O.fromBufferAttribute(A,i),B=Math.max(B,e.distanceToSquared(O)),O.fromBufferAttribute(t,i),B=Math.max(B,e.distanceToSquared(O));this.boundingSphere.radius=Math.sqrt(B),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Z.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new MA(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};V.line={uniforms:PA.merge([Z.common,Z.fog,Z.line]),vertexShader:`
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
		`};class oA extends uA{constructor(A){super({type:"LineMaterial",uniforms:PA.clone(V.line.uniforms),vertexShader:V.line.vertexShader,fragmentShader:V.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(A)}get color(){return this.uniforms.diffuse.value}set color(A){this.uniforms.diffuse.value=A}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(A){A===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(A){this.uniforms.linewidth&&(this.uniforms.linewidth.value=A)}get dashed(){return"USE_DASH"in this.defines}set dashed(A){A===!0!==this.dashed&&(this.needsUpdate=!0),A===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(A){this.uniforms.dashScale.value=A}get dashSize(){return this.uniforms.dashSize.value}set dashSize(A){this.uniforms.dashSize.value=A}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(A){this.uniforms.dashOffset.value=A}get gapSize(){return this.uniforms.gapSize.value}set gapSize(A){this.uniforms.gapSize.value=A}get opacity(){return this.uniforms.opacity.value}set opacity(A){this.uniforms&&(this.uniforms.opacity.value=A)}get resolution(){return this.uniforms.resolution.value}set resolution(A){this.uniforms.resolution.value.copy(A)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(A){this.defines&&(A===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),A===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const AA=new K,fA=new P,CA=new P,p=new K,G=new K,U=new K,tA=new P,eA=new yA,I=new LA,DA=new P,J=new q,X=new EA,b=new K;let Y,y;function lA(C,A,t){return b.set(0,0,-A,1).applyMatrix4(C.projectionMatrix),b.multiplyScalar(1/b.w),b.x=y/t.width,b.y=y/t.height,b.applyMatrix4(C.projectionMatrixInverse),b.multiplyScalar(1/b.w),Math.abs(Math.max(b.x,b.y))}function WA(C,A){const t=C.matrixWorld,e=C.geometry,B=e.attributes.instanceStart,i=e.attributes.instanceEnd,w=Math.min(e.instanceCount,B.count);for(let o=0,r=w;o<r;o++){I.start.fromBufferAttribute(B,o),I.end.fromBufferAttribute(i,o),I.applyMatrix4(t);const s=new P,n=new P;Y.distanceSqToSegment(I.start,I.end,n,s),n.distanceTo(s)<y*.5&&A.push({point:n,pointOnLine:s,distance:Y.origin.distanceTo(n),object:C,face:null,faceIndex:o,uv:null,uv1:null})}}function RA(C,A,t){const e=A.projectionMatrix,i=C.material.resolution,w=C.matrixWorld,o=C.geometry,r=o.attributes.instanceStart,s=o.attributes.instanceEnd,n=Math.min(o.instanceCount,r.count),g=-A.near;Y.at(1,U),U.w=1,U.applyMatrix4(A.matrixWorldInverse),U.applyMatrix4(e),U.multiplyScalar(1/U.w),U.x*=i.x/2,U.y*=i.y/2,U.z=0,tA.copy(U),eA.multiplyMatrices(A.matrixWorldInverse,w);for(let Q=0,c=n;Q<c;Q++){if(p.fromBufferAttribute(r,Q),G.fromBufferAttribute(s,Q),p.w=1,G.w=1,p.applyMatrix4(eA),G.applyMatrix4(eA),p.z>g&&G.z>g)continue;if(p.z>g){const f=p.z-G.z,D=(p.z-g)/f;p.lerp(G,D)}else if(G.z>g){const f=G.z-p.z,D=(G.z-g)/f;G.lerp(p,D)}p.applyMatrix4(e),G.applyMatrix4(e),p.multiplyScalar(1/p.w),G.multiplyScalar(1/G.w),p.x*=i.x/2,p.y*=i.y/2,G.x*=i.x/2,G.y*=i.y/2,I.start.copy(p),I.start.z=0,I.end.copy(G),I.end.z=0;const h=I.closestPointToPointParameter(tA,!0);I.at(h,DA);const d=xA.lerp(p.z,G.z,h),v=d>=-1&&d<=1,a=tA.distanceTo(DA)<y*.5;if(v&&a){I.start.fromBufferAttribute(r,Q),I.end.fromBufferAttribute(s,Q),I.start.applyMatrix4(w),I.end.applyMatrix4(w);const f=new P,D=new P;Y.distanceSqToSegment(I.start,I.end,D,f),t.push({point:D,pointOnLine:f,distance:Y.origin.distanceTo(D),object:C,face:null,faceIndex:Q,uv:null,uv1:null})}}}class IA extends pA{constructor(A=new iA,t=new oA({color:Math.random()*16777215})){super(A,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const A=this.geometry,t=A.attributes.instanceStart,e=A.attributes.instanceEnd,B=new Float32Array(2*t.count);for(let w=0,o=0,r=t.count;w<r;w++,o+=2)fA.fromBufferAttribute(t,w),CA.fromBufferAttribute(e,w),B[o]=o===0?0:B[o-1],B[o+1]=B[o]+fA.distanceTo(CA);const i=new BA(B,2,1);return A.setAttribute("instanceDistanceStart",new S(i,1,0)),A.setAttribute("instanceDistanceEnd",new S(i,1,1)),this}raycast(A,t){const e=this.material.worldUnits,B=A.camera;B===null&&!e&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=A.params.Line2!==void 0&&A.params.Line2.threshold||0;Y=A.ray;const w=this.matrixWorld,o=this.geometry,r=this.material;y=r.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),X.copy(o.boundingSphere).applyMatrix4(w);let s;if(e)s=y*.5;else{const g=Math.max(B.near,X.distanceToPoint(Y.origin));s=lA(B,g,r.resolution)}if(X.radius+=s,Y.intersectsSphere(X)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),J.copy(o.boundingBox).applyMatrix4(w);let n;if(e)n=y*.5;else{const g=Math.max(B.near,J.distanceToPoint(Y.origin));n=lA(B,g,r.resolution)}J.expandByScalar(n),Y.intersectsBox(J)!==!1&&(e?WA(this,t):RA(this,B,t))}onBeforeRender(A){const t=this.material.uniforms;t&&t.resolution&&(A.getViewport(AA),this.material.uniforms.resolution.value.set(AA.z,AA.w))}}class nA extends iA{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(A){const t=A.length-3,e=new Float32Array(2*t);for(let B=0;B<t;B+=3)e[2*B]=A[B],e[2*B+1]=A[B+1],e[2*B+2]=A[B+2],e[2*B+3]=A[B+3],e[2*B+4]=A[B+4],e[2*B+5]=A[B+5];return super.setPositions(e),this}setColors(A){const t=A.length-3,e=new Float32Array(2*t);for(let B=0;B<t;B+=3)e[2*B]=A[B],e[2*B+1]=A[B+1],e[2*B+2]=A[B+2],e[2*B+3]=A[B+3],e[2*B+4]=A[B+4],e[2*B+5]=A[B+5];return super.setColors(e),this}setFromPoints(A){const t=A.length-1,e=new Float32Array(6*t);for(let B=0;B<t;B++)e[6*B]=A[B].x,e[6*B+1]=A[B].y,e[6*B+2]=A[B].z||0,e[6*B+3]=A[B+1].x,e[6*B+4]=A[B+1].y,e[6*B+5]=A[B+1].z||0;return super.setPositions(e),this}fromLine(A){const t=A.geometry;return this.setPositions(t.attributes.position.array),this}}class hA extends IA{constructor(A=new nA,t=new oA({color:Math.random()*16777215})){super(A,t),this.isLine2=!0,this.type="Line2"}}const dA=4,VA={main:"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Tv+9B0T/9QcDAOoA3gdvAb0HfgG7BwIApv+BBs3/igYCABkCjfwKAqj8CQAwBJIB5wMrAd8C1QHIAuwBvQL7AasCIwJpA6kCdgO6AicENgMCAIYDVgE4BG0CBwCfAwgENwRGAwAEjwN5AzcEdAMxBGsDLgSUAw0ECwDkAbb/PQI3AEgCTQBtAoQAeAKQAJICoAAhA9YAPgPsAEwD/wBRA/wAPARsAg8A5wG0/2kCcwB9Ao0AmAKeABwDzQA8A+EAWgMDAYkDVAG+A6IB7gPuAfAD8AHuA+QB0QO4AeADxAHTA64BCQAyBLIEwgNxBJEDTgSBA0cEdQNGBHkDPQSaA08EzgN0BDMErwQEAL0DvAHPA9kB2wPiATYEbgIMAOkBr//dAa3/PQI7AEoCWQBvAosAfwKZAIsCoAAYA9cAIwPfADYD7wBJAwYBcQNFAQ4A2QPmB6UDwgcsA4AHCwNxB9cCUQe2AjMHlAIKB5cCCAe4AjAH4QJWBxQDdAcuA30HpwO/B9sD4wcCAN0B4AHPAZICCQDUAfkB1gHfAc4B5QGwAeIBnAHoAXIBEAJNAToCOgFXAi4BegIHACsEtwUCBOkFVgPhBh8DRQcKA1YH4wJpB8MCcAcDALIBygDpAdcA3AGPAQMA1wGuAtwBswICArwCCwARArwBIgK/ASoCxAFmAvMBcgIIAqMCKwKnAiECdgL/AWYC7wEsAsEBFQK5AQMAdwNCAVkDEwFdAyUBAgCFA1YB2wPiAQgARAJNAG8CigCAApgAjAKfANMCuQAlA9oAQAPyAFkDEwEDANsAjP/lAJH/rAG1/wgAwQHHAIMBvAB/Ab4ArwHGAMEBxwDmAc8A6gHNAOkB1wACACoE0gSRA6gFBwDgAbL/2QGx/8YBu//PAbv/6QGv/xoCtv+NAs7/DwBFA0MATQNPAFADTgBdA2cAXwNlAOYDKQHyAsQBzQLhAbMCBgKnAiECqgImAqcCLQKjAisCZgLGAlwCzQIIAOYBtf9nAnQAfQKQAJMCngDCAq0AKAPWAEAD5wBRA/wABQAGBDwCawOoAkMDxgJKA80CBwRIAgcAJQTKBQkE6wVaA+UGIgNLBwIDYwf7Am0HxQJ2BwIA9QGmAOMBjwECAGYD5QVFAxQGBwA6BOsAIgQCAeYDKQHnAysBBAQaASQEBAE3BPMABQAcA80ANQPZAEcD6ABdAwEB0QO4AQQA9gGPAPsBcgD8AXIA+AGmAAQA8wGmAO0B0QDtAfUA4gGPAQIA4AG0Ad4B1wEDANoAkv/cAJD/rAG3/wUARgLN/x8C+v8IAiMA/AFJAPUBegACAF0DZwAtBJUBBAAvAuz/HgIBAAcCLgD8AXAAAwD0AY8A7AHRAOABjwEDALABtf/KAbf/2gGt/wIAMgRDA5sDBQQCAA0CBQa+AUQGAgCGAoACegKeAgIA8APwAT0EawIEAHIBGP+kAWH/vwGA/94BrP8DAP4BOAD3AUwA8gFwAAgAlAMUBHcDMARKA3QEBAPOBIsCmgV1ArAFMQLnBTEC4wUGAEkC0P84At//IQL6/woCIgACAjoA9wF7AAIA4APEASYELwICAN0BtAHWAdgBAwDtAaYA7AG8APABpgACAEwD/wB4A0IBAgDPA9kBMQRwAgIA2QGzAdYB1gEFAHABGf+dAVv/tQF2/7MBd//UAaX/AgDiATcB3wGPAQIAIQQyAkQEaQICAN4BtAHZAdcBBABDA8YCKgPnAu8CawPpAnMDAgCPA6sFaAPiBQIAcQNGAb0DvAEFAEoDzQI9A9wCMgPuAvoCaQP2AnkDAgC1AXb/3QGt/wMASQQPAioEJAIgBCUCAwAsAwMAKgMXADADIAACAN8BtAHcAdcBAgDxA+cBBAQGAg==",minor:"BgCnA0QApQM9AK0DMQChAz4AjgNNAGIDagANADEAJAFGACoBPABMAS8AbQFAAHQBOACaAS0ApAElAKQBHQC9AR4AxAE1AM4BHwDzAUMACgIXAFUBRvs3AV37OQFs+ywBevspAYb7IAGI+yYBgvswAWb7JwFd+xYBVfsJAUP7DwE4+xgBO/scATn7IwEg+0MBAvtGAf36OgH1+iIB+PofAfP6GAHw+v4A+fr1AO76FgCOAZ77igGK+4UBmft5AZv7bgGW+3YBi/tbAYj7VwF5+0cBcvtDAXn7NgF9+zQBiPsnAY77KgGW+zEBnfsuAaf7NAG4+zMBv/sbAab7EAGi+xMBlvsgAYj7DgCaAzH+hwMj/qwD9f1hA7j9RAOk/TQDvv0yA739DgPv/RAD8P3/Agj+GQMc/hUDIv5CA0b+GgN1/gYAigPi/l4DE//5A6D/ywPT/8ID3v/EA9//CgDC/1ACe/8kAnH/NAKD/0ACVv+AAlv/jgJI/64CpP/nAmj/PgPp/5cDDQCGAcr6fgHG+n8By/qGAcr6lAHU+rAB3vrBAfb6ugEI+6wBCfuoAQ37lwFV+4IBdfuKAYr7BQD6/n4DJ/+fA/n+5ANp/zQEgP9BBBUAYAFO/QIB9/18AT7+IgLG/hUC1v4SAtz+/wHt/jECOf//AVr/8gFE//UBQv/oAS///wEd//0BG/8CAhX/NgLW/iMCx/4rArz+HgKj/gcCrP4GAq/+FgBI/64CO//DAhT/0QL//skC8f7BAvD+ugL7/rUCAP+mAvv+owLx/qkC6/6oAuD+lQLr/o0C9v6PAv3+iwIU/14CHv8+Ajn/OQJB/zACSv8bAkz/GgJx/zQCFQALBIz80QPh/MMD1/ysA9D8mQMS/WID9vwzA+X8PQPb/EADz/wSA838DQPc/DMD5fwYA/787gI4/cwCH/3HAib9agLm/LECGP2fAjP9ywJT/eICMP0YAPwAMfz5ACz89AAz/PwAMfwNATT8IwE+/DEBTvxJAVz8XgFt/HMBR/w/AS38zgD9+8UA9PvBAPD7vwDf+64AyvuuAMP7ugC4+74Asfu8AKv7qACl+6IAivunAIT7qAB++woAVP/GA2r/1ANv/90Dk//1A37/FwSw/zMEx/8JBNj/EQTK/2oE0v9sBAYAGgDh/j0A6/5DANT+gADl/pIAnf7QALj+FgCpAK7/hACa/3UAlv9OAKL/QgCp/zoAqf8zAKH/LAB4/yoAXf8vAFL/OwBQ/08AVv9VAFb/WwBO/2QAPv9aAFD/ZgBK/3UAS/9+AFT/fwBd/5gAZP/bAIz/BgD3/kkEKf9+BET/TgTc/g4Ezv4cBPf+SQQRAMQCl/tWAw38VAMN/CYDSfwkA0/8LwNT/FIDefxOA4T8UQOL/GIDj/xkA4r8fAOR/I0DYPzdA/T7pAPH+4QD7vtcA837DQC0AQb8oAEv/IsBJPxzAUf8pQFj/JcBfPyrAXj8uAF8/NkBRPzAATb81AES/N8BFfzsARX8EQAZAHQB4/90Adf/nwHn/6MB5/+MAe3/ggHS/2EB5P9CAfz/HgEUAOsAJADZADAAwgAxALcAIgCtABYAkQATAHYABwBxAA0ASANU/RYDpv3xAoj99AKD/c0Cav2jAqf91QLI/aMCp/2UAr39dwKq/V8C0P1WAtH9LAII/gYAjv+gArv/wwLK/6kCuf+eAuD/YgIZAIUCBwD3AqX8/gKR/AkDmfwTA5L8HgOf/EgDrvxRA4v8CQDA/rsCw/6wAr/+qALA/qQCw/6jAtH+rALb/q0C5/69AvL+wgIXAKL+HwOw/iYDuv4UA8n+DwPQ/v4CEP8fAwD/RAPp/mED2v59A9X+fAPA/m4Dx/5nA8j+YAO8/lYDsP5SA6f+WAOh/lcDoP5QA6v+LQOO/h4Dn/7/Aqn++QKx/voCDAC7ASP+iAFp/nEBgv5+AZP+VgGs/lUBqv5dAaX+YgGl/rsBcv4FAg3+3gHy/b0BH/4FAMgDd/y6A6X89QO4/BIEz/wsBK38BgDsA9v98gPb/QME5f3FAzL+FAR4/i4EW/4SABACqPv4AdP71wHA+9QBxvu0Acb7uAGn+64BkvuuAYv7uQF7+8EBavvGAUj7ygE++9ABOvvhATP7AAJl+woCePscApP7EAKo+wsA7wA6/OMAKvzHABT8tADz+6kA+fuIAPT7gADS+5MAu/uOAKT7jQCS+6IAifsOAEsB8vtOAer7WgHn+10B4/tlAdP7aAHG+1oBwvsaAbz7CAHF+wgByfsIAdj7EgH0+xEB/fvFAPT7BQDXAcD71AG3+78Bsfu7Acf7ngEA/B4AmgAv+54AKPusAC/7tAAs+7cAKPu7ABT71AAI++gAE/sIAQL7EAH6+iIB+PoiAf/6HQEK+w8BEvsNAR37CwEg+/8AH/veACT72wAt++IAN/vfAEL74wBO++IAUvvTAF77ygBg+7AAXvutAFn7oABZ+5QAU/uDAFD7CQDX/58Bzf+9Acj/wwGk/90BqP/qAaX/9wGU//UBjv/9Adf/JAIFAJ8DPwDGA2QAFwQBABsE/f8gBAIABgC4AS79ngEc/VgBl/0DAV/90ADY/QIB9/0JAIsBSv5pAXr+MQFQ/rcACv7QANj9rADA/ZEA9P2iAPv9twAK/gMAwv4qBbj+PQV5/hkFCQA6APgARgD5AFUAoAAqAJcAMQC3AGMAwQBrAKUAVQCgAFoAggADAP8Dv/38A8z9DQTc/QUARP8oAjH/FwIh/xICJf8kAh7/PgIDAD0A6/55APv+gADl/gIAkQFy/dsBqP0DAGP/eAV3/1MFpv9qBQ0AqAIZ/oQCRf6WAlL+iQJs/n0Cgf48AtH+PwLQ/mUCo/5/AoP+jAJt/nICW/6EAkX+TQIe/gQACv9tAzb/iQMn/58DV//BAwkAiAJp/qoCgf7bAkb+2AI6/v8CCP7hAvH98QLb/Q4D7/3YAjr+AwBx/+MFT//gBTr/YgYGAG0DuvyZA8n8pgOf/LgDpPysA9D8mQPJ/AYA2gIW/84CFv+6AgT/ugL+/r0C+v7KAvv+DgCqArT7mAKp+3kCiftnAqL7TwK7+2MC0PteAtX7aALb+0cCD/wnAvn7TwK7+y8CpPsdAs778gEX/AUA6wC+/uwAxf4IAdb+FQHv/hsB6/4IAHEBEf+vAeb+4gEx/+QBMP+wAeX+rQHl/pcBvv57AZX+BgBBAl/8owKc/M4CtfziAr383ALK/IQCxPwFAK8C5/64AvL+uAIF/84CGf/PAiT/DAA8Ad/+MwHb/kAB3P4iARP/KQEY/xsBMv8XAVn/BwFW//AAS//bADf/ygBN/7wAQ/8EAH7/YgZ2/2YGWP9eBkz/ZQYHAH0BofptAZD6YAGM+k4BmvosAbr6EwHC+iEBs/oMAGoC+f2sAjf+ugIp/pgCVv6NAmv+5AKl/uUCqP4IA7/+GAPN/gkDvf6qAoH+fgK2/gsA1QLI/fEC2/0WA6b9MgO9/WgDbP1mA2v9QgOj/dcCW/3NAmr9qgJT/ccCJv0FAFj/awZU/2QGWv9gBnf/aQZ8/20GAgB5APv+ZAA+/wQAKAQvAP0DYwC8Ay4A6AP4/wkAfwAJ/oQAHP5/AC3+jwAt/o8AUv6SAFX+gwCV/pQAkv6kAFf+BADA/m4Drf6DA5z+iAPH/rIDBADC/5ACJADDAh8A3gIvAOkCBABmAib8xgJr/MwCavz+ApH8AgD4AdP72AEK/AUAOQGy/jMBsv4fAZL+CQFl/ggBWv4EAKv9zAW+/a4Fx/2bBR3+yAUCAGEBm/tbAcP7BAC8/4oAvv+bAMr/nwDJ/6MABwDf/9//4v/m/+D/8f/m//r/3f8WAOP/IgDk/ywADgCJ/1kBkv9zAYz/igF9/6YBgP+qAY7/oQGQ/50Bmf+eAZ3/dgGT/1oBof9OAaH/SgGb/0YBif9ZAQIAygEZ/RcCTf0EAPEBGPzZAUT8DwJk/CACSvwFAA8EWP3zA4D97wN9/ecDiP0HBKL9BwC+A6v9fwP6/TQDvv0QA/D9WAMq/n8D+v2qAx7+CwBiAvD8ZQIP/Z8CM/2NAk39owJd/ZACfP17Amn9WwKY/UECh/1RAnP9HQJQ/QYA4gEx/98BMv/tAUf/8gFE/w0CcP8IArD/BwBjA9/8ZAMK/WoDDf1lAx39ZgM9/U0DLf0/A0L9DADsAC393gBH/QMBX/0gASn9LQEY/TcBH/1kAdf8TAHH/HwBcfyXAXz8ZAHX/H0B5/wGAIwD8v+GAyIAngM5AKoDKgCxA/b/rgP1/wMAq/4eBcH+9AR3/1MFAgD4/bQF0v3hBQoAywCC/78An/+tAAsA7gA/AO4AQgCvABAAjAACAIEA9v95AOf/cADi/wcAWv+9A3D/zAN4/80Dnv/lA5n/7APY/xEE5P8UBAQAWv4yBFn+NwRg/kAE7/6PBAMAcf9cBIH/ZgSh/ysEBADkAMX+6wDH/gcB2P4iARP/BAClAC7+oAA7/qQATv6jAFj+CQDm/xQCAAAiAvD/PgL3/0YC+/9JAgAARQIFAEUCGABTAjcAVwIQAKr/qgCq/7UAnf+5AJL/xQCJ/8UAfP++AHb/zgBr/84Abv+6AGv/uQBt/5sAcP+OAIX/lQCM/5wAkf+YAJT/kwAHAFH+nAWg/sUFdP4aBiX+8QVR/pwFJv6FBQn+vQUNAB8A7QIhAOMCHwDeAh4A4QIWABADFwAUA7v/wwKl/+UCxv/3Asj/AAPS/wYD2v8IAxAALwMLAA3/LwQs/0MEDf9lBMj+GgSx/i8EpP5BBIP+hASC/oEEUf5oBE3+XgRO/lMEBgDLAIr+zABw/skAcP7GAHP+xACI/sYAtP4GAJcD2/+rA+L/sgPo/7cD8v+yAx8ArQMxAAUAKf+wBPj+qQT4/qwEKP+zBED/wAQCAMsBXP31AXz9BAAm/0sDTv9lA2j/PgNC/yQDBABu/30FX/+YBXv/pwV5/60FGgD2AUz+yQGG/s0Bqf7SAaX+/wHt/u0B+P7qAf7+xAEX/44BMf9wAUP/qgHk/5kB4v+WARcAfwEWAIABCAB6AfL/fAH0/68B/v9zAVT/XgG//4UBxv+CAd7/awHb/2IB1/9tAeD/egHy/wYAbwDh/oMAlf5yAJj+bgCs/lwAxP5VANn+CQCW/gsGq/4WBsr+2gXy/u8FCP/GBZD+iAWP/osFBv/JBSH/1AUGACcEbf/5A6D/LwTR/yYE3v8jBOr/MgTT/wgA0QNg/qIDlP7SA8D+FAR4/jUElv7pA9X+MwQY/wMERP8DAL4Ce/zzAo/84gK9/AMAjP+cAIX/swB8/74ACAAKAHQB7f/WAf//3QEfAPMBAAAiAhsALwL+/2ECTgBxAgUAVv7xBE7+AAU5/vMEDv5IBY/+iwUGANoBAP0dAiv9MwIO/UMCAf1eAtP8dQLC/AIARP9OBGz/ZgQLAGf+dQRV/pQEQP6MBDH+qQRZ/r4EaP6gBHX+mwSB/oMEUP5qBEf+awRA/m8EAgBMAG8AqAB/AAQAeALm/ZQCvf3hAvH9vQIi/gMAzwMs/asDWv3nA4j9BABGAk7/aQJm/2kCa/+CAoH/BgDeAfL9WAGX/UABvv0xAeD98gBO/gABXP4HAJEDfP2rA1r9kQNH/YMDPv10A1b9ZANL/V0DWP0HAAcByvoGAeD68gDc+usA1PrsAMn66QC++vMAtPoKAHEASfxxAEH8dQA8/IUAMvyRAC/8hQAn/IoADPyIAPf7XADc+1EA2vsGAGIBHvtwARb7fwEA+4YB8PqFAd/6fwHL+gUABAJA/R0CK/17Amn9jQJN/UECGv0EADAE5/wSBM/88QP4/NED4PwFAD0D2/xLA9H8QAPP/EgDrvxqA7r8AgDa/yUC8P8+AgMALwQp/fED+PzLAyn9AwCuAxL90APi/C0EK/0TAMcA/v7cADT/6gBD/wEBUf8RAVf/MgFS/zIBVP8XAVn//QDk/woB5v8LAeT/GAHn/y4B5v85ARYAGAHOABcB0AAUAc0AJQF4AEQBkgAxAB0AVAInADYCGwAvAigAGAI9ACICWgAqAp0ANwKnAAICpAABAqYA9QGjAPQBpgDiAU0A0QGOANsBmQCJAbMAmAHHACoBqwAlAbAACgHMAA8ByAAqAeIALwHnABQBMwEgATABJwFDAQ0BVgEmAVEBQgEsATwBJwFXAaYAQAGhAFsB6wBoAfQAMgHiAC8B0wB/AcwApwHcALEB0gDnAaYA3wGzAJgBzACnAcEA5gHSAOkB0gDnAQwB8QEYAawBQQGyAUcBlwECAOf/owEKAK0BCADe/RcF3P0dBd39JQXn/S8FkP6IBbj+PQXx/l4FX/+YBQYAXwOy/owDgP6iA5T+dwPE/msDyv4NAzf/BwB7Aj/9UQJz/YICk/1+Ap79dwKq/VsCmP0FAg3+BQCD/0ACmv9RAnj/fgKL/4ECuf+eAgIAGf9QAu/+MgIEADAAb/1FAGv9VAB1/WEAd/0FALADIv7FAzL+ngNk/ogDff50A23+AwDtACv+4gBa/tQAqv4JALwBcf6KAYv+fQGW/rAB5f6/Adz+3QHW/vQBx/4IAq/+HwKl/gIALf/oBLL/KAUEADAAbf1FAGn9VgBz/WAAc/0CAHr/vQRb//4EAwA7A+b8NQP7/BwDKf0EAJoAzgBjAMEARgAqAWgAMwECAEsCIP6UAlX+AwDAA7D+wAO0/o8D3f4GAIv/2QOW/8gD1f/wA8f/CQSX/+8Dk//1AwMA7f9qAsr/qQIfAN4CAwD0Adr7JwL5+wsCKfwEAJT/AQJ+/yACUv8HAkz/GgIEAFL+RARf/kIEk/5fBKT+QwQDAN8DffzYA5X8/gOg/AQAzAIf/dwCCP31Asz8EgPN/AMA1v6RBRP/sQUt/34FAgBZ/r4Ewf70BAQAtwPc/tIDwP7pA9X+tQP//gMAIv+LBCv/fgRW/5MEBQAyA4r+cQM+/lgDKv5CA0b+bQNn/gYA2P0lBeX9MgUO/kgF+v1uBfT9awXX/aMFAwAnBAL+GQQR/ikEH/4DAKID+P5lAzn/jwNf/wQAqgMqAKQDNgCbAz8AXwNlAAgA1f/wAwAACwRKAJQDNQCGA18ARAMvACYDOQDxAjQA7QIGAPYAbP7vAG3+6wBr/uoAZf7vAGL+/wBr/gUAPgP4/j0D/f4SAy7/DAMw/wUDL/8DAKj+zwPq/voD3P4OBAIAZwA1AYYAOwEDADQDC/9PAyT/JwNQ/wUAQgP5/l4DE/9PAyT/ZQM5/z4DZf8EAGv+nwR2/p0Eg/6EBLv+oQQFAGECIvxHAg/8JwI+/CICPvwYAjP8BACV/uMDyP4aBMr+FwSX/uIDBADe/18Duf+VA43/dgNf/0wDBADeAEf9rADA/WcAk/1UAHX9BABM/woDH//zAhD/HwMy/zUDBgBw/8UCuP/zAsX/+QLN//kC1/8BA9f/BwMDAA8CYf4SAoL+HgKj/gUAIgPW/UMD7P2HAyP+cQM+/oMDTf4DANcDwP2sA/X9vwME/gQA+f7kA+r++gNi/0gEWP9aBAUAwf8uAbv/NAG7/z0Bv/8/Acf/PgECAEQDp/4MA+n+BgDAA2b85AM9/KYDCvyEAzP8wANm/LcDcvwFAKMDhfycA4P8kQOY/HwDkfx1A7H8AwBa/7kCYf+tAnf/ugIIAE7/ZQM2/4kDlv/IA7n/lQMKAMwDNQCGAxwAdgMYAIoDAgCB/2YEy/+TBAMA4QLQ/eQC0P0OA+/9AwCdAQL8iwEk/GABEvwDAA0CZf1BAof9JwKl/QIAJgIy/RICSf0HABYCaPwPAmT88AGW/OEBjvzMAbP8wAGr/GABTf0HANL/8ADl/+kA7//qAPX/9gAAAPsAHQAUASQA2QACAGb+PQXh/n0FBAA7/+AFQf/hBVD/3QWQ/+kFAgAx/qkEHP7TBAUAO//DAh//8wIL/+kCFP/YAhT/0QIEAI3/CQO8/ykDxP8oAwgAVgMGAOoBAP/HARj/kgEy/34BP/+hAYH/xgG4/wIAuf4sBrT+SgYEAAb/9AUK/+8FMv/ZBUD/2wUCAPoDM/7VA1z+BAB1ANz/fwDk/40A/P+tAAsABAAp/34EJv9+BA3/ZQT+/ncEAgDKAAr/2wA3/wkArgGS+6gBrvufAbb7mQG4+4EBsftyAbD7ZgGm+1gBoPtEAaL7BAAkAMMCLQCRAmQAsgJvAHgCBAC8/p8Egv6BBJP+XwTu/pEEBQD0/0MC7/9PAur/UQLg/2ICxP9RAgIARgD5AJAABAECAJkDEv2DAz79AwDJAHD+zgBu/uIAWv4FAGoCCv9dAhz/MQI5/z4CTf9BAk7/BQADAkH96QFO/eIBXP3jAWT9+QF3/QMATP/XBVD/2wWR/+MFAwCSAJ3+lACS/sQAiP4GAMr/vADE/8UAwf/SAMb/3gDJ/+0Azv/vAAIAKwK8/hYC2P4DAP8BWv8NAm3/CwKw/wIAfv8XBGL/SAQCAJ7/rQKE/9UCBwBVAFb/WgBQ/2gATP9yAEz/egBR/4AAXv+VAGT/BQDk/Z8E2/2WBLD9hwSk/XQEmv1xBAMAewNL/WYDPf1kA0v9AgCsAjf+lgJS/gMAywJT/dcCW/3uAjj9AgAyA6n+GAPN/gMAEgDvACYA+QA2AP4AAgD6/W4FJv6FBQIAGQQR/v4DL/4DANn+UQbc/jsG9v4/BgQAmf+eAZT/sQGP/7MBgf+xAQQA2v59A9/+gQPy/nkD+P5/AwIAoP7FBcr+2gUDADIAcwApAJMAKgCXAAMAE/+xBQj/xgUh/9IFAgCa/1ECt/9mAgMA7f9QAv7/XgL0/24CAwAQAaL7EAGw+wgBxfsEALT+/ALE/jsDw/5IA7z+VgMGAAADLv//Ajn/+wI8//UCO//iAif/4gIc/wQAhf2cBW39ogVq/akFbf2vBQQA0gIw/98CKf/1Aj7/CwM5/wwAYAPA+osD5PplAxD7iwPn+l8Dv/ooA5z6OgN++qoDDPoPBGb6FQRf+i0EQvryAxT6AgD7Awz6LgQt+gMA2wOq+gUEdPo/BKL6AgD/Awj6MgQp+gMAQ/4bBhz+ZwYq/nEGBAA5BM36CgQA+wUE/foyBMj6AgD7A875FwTm+QgA1AEOBtIBBwbTAQAG2QH8Bd0B/QXsAQ4G6wEVBucBGwYFAOcAjALWAOoCXwChA5AAwwOFANUDBwDG/lgGsv7NBpv+xwYh/ogGCP62Bgf+tAYf/okGBQCHA436tAO2+osD5PqNA+b6yQOf+gUA9gEOBu8BDAbjAf4F2wH5BcMB+AUCAB39JQda/UUHDwDQAM0EvADjBJwA0ASwALgE0ADNBOkAsATLAJkE8QBiBNoATwSsAIQEywCZBLAAuASBAJkEawCyBE0AoAQFAM8AEgXUABsF0wAgBc8AJQXFACgFBQAP/TYHBv04B/f8Mgfv/CgH9PwyBwIAxvxvB+38fQcEABf9MQcY/ToHHf0/B0v9TwcJAF8BfwRCAaAEjAHYBIIB+AR4AfEEYwEKBTUB6AQYAQkFEAH3BAYAyv+CBtr/JQbJ/yIG2f/IBUIA2QVHANwFCQDJAXUFowFYBd4BDAXkAQUFCgIhBbkBigXeAacFwQHMBbcB6QUEAEv/bQZT/3oGdf+ABnH/owYDAOv9nAbl/aIGKv1DBgMAKgGNBDQBlARPAXQEBwAPAqUEyQEBBToCVwV8AgEFogIeBYwCOwWoAmAFDQArAH8DNABLA2YAagNKAJQDXwChAzYA6AO2ADwEzABFBNAAQwQPAesDHAH0A9oATwTMAEUEBgDQAuIEuwL+BJUC4QSuAsAE0wLcBNAC4gQLABYBngM2AW8DZAGQAxwB9ANiASYEPAFSBDgBVwQ5AV0EMQFeBBYBfgQgAYUEBgB7AlgEOAIjBC4CLwQgAiQEFwIuBGkCbwQLAIIB+AR6ARUFfwE+BVoBaQVKAV8FcAE0BWABKgVHASoFNAE/BVABdAVaAWkFCwAKAHMDHAB2AyQARwM0AEsDUQAbA1YAAwNrABADcQDxAnYA7QJcAOACYgC+AgwA3QAcBs0AMwbBAC0GqQAVBm8AUAaWAFcG3AB6BgIBLwbdABwG7wAEBt0A9AXKAOgFBQDw/IUHUv2yB2X9tgeh/bsHn/3kBwcAHQAnBg8ALwb//0gGBgBMBgkAUQYEAF4GPABiBgsAKQLmBQoCvwUXAq8FTwKJBT0CewVNAmUFOgJXBfABuAUDAscF4AH0BdUB+AUEALn/fwap/3EGk/9qBo3/XwYFAPUBegT3AVYEIAIkBAACCwTSAUcEBgCkAbcDpgG1A6sBzAOwAcgDwAHTA8EB0QMDAPYBZAQEAmYESQKbBAUA5fxBB+38OAfz/DcHAv09Bwf9RgcFANj/tQT+/7oE8f8QBev/NAXE/y4FAwAnAbQCpAHJAqkBsgIMAFn/MAfR/hcHRv7YBgj+tgYF/rgG9/3VBgf+uAZI/toGnP4AB6j+6AbC/vMGx/7XBgcAEQEnA28BTANqAWcDDwHrA/4A4QPLAMsD9wCIAwMAyQBEBIEAmQQ+AG8EAwB9AOwEjgAFBYcAFgUQAEL8QgZG/FgGSvxcBlD8XAZg/EcGZfxFBoD8XAaA/GAGp/yEBrL8iwbA/I0G/fyJBh39kAYY/bYGDP3aBgb94QYOAGIAuQJkALICfwDCAnYA7QKNAPkCXwBEA3UAUgO7AOcClQDQAo0A+QKfAAID6wA4A9YAVgPnAGIDDADEAc4CpAHJAqIB4AKHAdsCeQEkA3YBJQNvAUwDigFYA4oBWgNkAZADdQGcA1MBzAMGAAwB8QT8ANQEzgAKBc0ADgVKAV8FRwFjBQcArwHAA9wB5QPLAfsDvQHxA7IB/wPAAQcEsgEZBAkAR/xBBkz8VQZR/FQGXfxEBmL8QQZq/EMGtPyFBv38hQYV/Y4GAwBaAycEXQM4BFsDSAQFAL4BjQPBAY0DFAK3A/oB2AO2AacDBQACAS8GJwFBBiABbwYJAbAGCgG1BgMApv1qB6H9uwf8/b8HBABuAKAFfgCjBYYApwXHAOUFBAAHAfUCAAEbA+sAOAP9AEUDCACKAO4EiADqBIsA5AScANAEawCyBFUAzQRNAAoFCAD/BAMAIQByBEYANwRZAEUECAAWASkFLgE2BTgBKgUjARsFFgEpBf4AKAUYAQkFIwEbBQIA5v7AB9z+/AcDAKICHgW7Av4E1gIPBQUAiv9vBpP/bAao/3MGq/94Bqj/fQYDAAv9TAcZ/UcHQf1QBwMAov3MBuj98Abc/QcHEQBxAYcEfwF3BGEBYASPASsElQFBBJwBYwSeAc8EiQESBY4BSAWTAW0FpgF8Ba4BcQWbAWMFkwFtBZUBewWkAaQFwQHNBQsA9ACPAt8ABAPwABAD8AANA10BIANgAQ4DUgELA1wB1AKHAdsChQHYAogBqwIJAAUAzwX2/yoGDAAuBu7/Xwbl/4gG5v+KBuj/iQbx/2AG//9IBgcAvAEoBO4B5wPhAd0D2gHlA8AB0wOxAegDvQHxAwUAFwA9Bev/NAXk/1wF7f9dBfP/aQUFAJ39fAaD/bUGZv3HBl/9zwYz/bAGAgAYAZUCCQHoAgQA/f2aBxL+nAdM/rEHQ/7iBwQApvyiB9P8sgfR/NcHyvzuBwYAbP/ABir/tAYi/+IGyP7TBtT+iQbp/o0GBABjAncEkAKZBG8CwwREAqIEBgBrAGcGVABkBlcATAZvAFAGYwCoBmwAsAYGANr9CQfG/S8H9f1BB3L+Wwex/nkHvv58BwMA7v8hBUYALwVNAAoFAwD/Ab8C/AHXAtMB0AIEACwCzgT6AfAE8wHxBOQBBQUFAPf91Qbo/fAGJ/4RB/H+bAdM/3wHAgBB/awHIP3yBwMAuwErBKsBPwSPASsEAwDp/qoGKv+0Bjj/awYGADD9Rgba/Z0G4v2mBgX+uAYH/rQG5f2iBgYAmgBJBYIAOgWFADQFYgBIBVAAXAV8AHoFBADJAQEFkQFKBaMBWAWbAWMFAwBQAFwFPgBvBXUAkgUFAF0B0gOAAaMDjwGuA38BxQOSAdIDAgDD/okHRv+fBwIAXgJBBBICpAQGAFABdAVZAYYFWAGMBYEBYQV/AT4FkQFKBQcAwgHmAqIB4AKWASoDkQEqA40BQQOKAVgDrgFlAwQAFwAUAxoAGQMvACYDKwAuAwMAXAIWBUECJwXeAacFAgAR/8sHPf/VBwMABQCFBP7/ugQnAMEEBAAjACUGLQAiBkMAMQY9AFYGBAC+AKEDZgBqA3UAUgPOAIkDBAD4/AwH+PwXB/L8Kgf1/DEHAwDt/2cECABpBAYAeAQCALEAuwPLAMsDBAByAjcFXQJRBZECeAWZAnkFBAC8/18Ftv+EBaX/jQWf/4kFAgB9/nkG1P6JBgQAm/8bBsn/IgbF/zsG1v8+BgMAtv7TB8z+1gfG/vkHBAAvAFUFPgBvBSEAjQUMAGkFBQCYADYCfwDCApUA0AKlAHkCnwB8AgQAgwDYA0YANwQAAAsE8v8hBAcAWwIQBXwC6ARuAt0EZgLRBG8CwwSVAuEEfAIBBQUAUADPBUYAGgYvABcGLgAdBikAIgYEAHoBGwVjAQoFRwEqBTgBKgUGAIgAGAeOABQH3AB6BgcBkAb2ALcG9gC6BgQAGwFIBP4AbAQWAX4E6QCwBAQA4f+EBeH/lwXZ/8gFq//ABQQAEwLDAvgB+gLPAVsDxQFaAwUAfgGUBDUB6AQJAcYE/ADUBPcAxwQCAL3/VQXk/1wFAgBT/bIHN/3sBwcAKQFtAhsBTwLUAG4C1QCGAtgAigLHAOkCuwDnAgQAVgBJBJMAbwSsAIQEbADNBAcA//zfBt380Qax/MYGmfwfB3v8aAdy/IQHm/ylBwIAEv6cBw7+4wcEAGX/6wZj/+4GIv/iBhf/JAcEADL9sgZk/dcGZf3aBmP93gYEAGgB2wNPAf0DUwEABEUBEgQHAFcATAZZAD4GQwAxBkYAGgZSABwGdQAhBm8AUAYCAGP+ogdS/gMIBQD5AEcDNgFvA0oBUgNeASEDdgElAwMAOgKyBCwCvAQfArgEAwAXAi4E+AFXBN0BVwQCAFEAewQ/AJcEAgAQAZsD5wDYAwMA1gBWA5AAwwOhAM4DBwAyAWIGUQGOBlIBkQZPAY8GMwFsBjIBRwYnAUEGBAB/AcUDcgHYA3MB3AOTAfUDBADLABkF8wA1BfYAQgXxAEoFAgCS/DAH2fxMBwMAUwEABHEBFQRiASYEAgCWASoDuQExAwMA2v8lBvb/Kgbu/18GAwB7ACkFggA2BXsAKQUCAIkCowSuAsAEAgC6AOkC3wAEAwIAxP2yBrP91QYCABL/xwc+/80HAgAjAckCXAHUAgQARwGbAkoBhgJkAYoCYAGjAgMALgE2BTQBPwUdAVsFAwBCAaAENAGUBAkBxgQCADIA+AUvABcGAgAAATUE5QBYBAMArv2FBpX9vAaX/cUGAgDXAesDAAILBAIAzf/2BAMA/gQCADcCRwQVAnMEBQAh/ogGGf6CBhj+hQY1/pQGZ/6sBgMADQE+BPEAYgT+AGwEAgAKAMwDNgDoAwIAbwGJBFIBqwQDAEEA0gJcAOACVgADAwIABP+TB/z+wwcIAMYBogLBAZsCqgGVApkBggKoAZIC0QGbAtQBpQLUAbQCBQCwAe0FlgESBpUBHQaZASYGsgFEBgMALf1NBi79UQYi/XMGAgA5ApgFWQLABQQAHwAKBhYAHwYMAC4GDwAvBgQA3ACzB0ABawduAakH5ADMBwIArgEaB0ABawcGAFIBkQaxARYH7gHrBr8BDgeyARcHsQEWBwsA/QOm+y4Ed/saBGL78gOJ+9wDp/sgBKX7HASi+ygEl/s2BKb7IASl+ysEsfsYAO8BZvoFAnz6/wGM+hQCqfoZAsD6JALG+iwC0PpHAtz6RwL0+loCAftNAhz7bwIW+3gCEvuFAgX7lALi+sYCuvp2AjH7RwJZ+zgCbvs/AnP7TwJe+3kCifurAkL74AJn+wkArQEYB54BIweMAQsHYwEqBxkBxQYVAcQGAAEOB0EBZwfUALUHCQAQBIr8EwR1/CQEYfwZBFj8DwRj/OQDPfwJBBT81ANU/MkDdPwFANMBKwbIASgGxAEhBskBGQbUARsGAwCXARAEnQEOBLMBHwQFAMkBDgbJARYGwgEfBsgBLwbCATkGCACu/4UFuf9xBb//cAXE/3UFxf96BcH/gQWj/5QFlv+SBQwA0QKB+ukCl/r4AoP64AJw+tECgfrCAnT61AJg+gcDbfr7An/6KAOc+v4C6PocAxX7CABXAuf5SgLr+UUC6flCAuT5OwL0+UUC7/lCAuT5TALN+Q0AdgA2B4MALQdnAD4HRgBLBxsATwcbAKQGGACUB/P/iwfc/3UHy/9sB73/awed/3AHZP9fBwkA5AHY+dwB+Pn7AQP6AQL7+UsCD/pLAhb6QwI0+koCS/o4AmL6BgDGA+P7pgMK/IQD7vtyAwP8YgMX/IQDM/wEAAcDbfo/AyD6fgPh+XwD2fkEAO0AKf32ABn93wAI/cgALP0QAOEBM/v4ASz7EgIZ+xgCEvsYAgn7DQLq+vIB1frwAaH67AGR+ucBi/rVAYL63wFy+tcBafrXAWX65AFT+ssBT/oIABEA4gcbAKQHGgCWB0sAmQdGAJYHGACUBxgAowcOAOEHDADbAyz74AMw+wkEA/u2A7f6BQT9+tsDLPu6Aw77uAMP+94DMvuzA2H7sgNa+9sDLPsDAF4DXPtGA3v7dwOi+wYA9AA1/AYBNfwXAT38KQFQ/EgBXvxdAW/8BgBZAur5UgL2+UsCD/qbAib6lQL3+ZkCzPkEACcDDfszAxX7VQMZ+2UDEPsNAHwDpvukA8f7vQOo+9QDtvviA+P7/QP3+w0E9PsPBA78GAQB/A0E9PsdBO37IATn+wQEyPsCAGv/NwcYAFQHCwDNAJz88gCw/OUAxPwXAeb8UAGH/DoBePwLAcD8PQHf/CABD/0HAf/89gAZ/QYALgLQ+iECvPooAqv6MQKi+kYCmPpbAn/6AwCFAgX7vAIr++cCXPsJAPwDT/v1A0b7HwQX+wkEA/sKBAD7KAQc+zQELfsfBBf7MwQB+wYA5QDE/NYAuPzQALf8tQDk/K4A4fy0AM38AgCNA+b6ugMO+woAwwAu/bkAH/2vABj9swAR/aEAA/20AOv83wAI/e4A7/wHAf/8FwHm/AYAiwPn+rgDD/utAyP7qgM0+6wDR/uyA1r7AwDd/5MHyv+nB7//5QcNAJABagbuAesG+QHhBgEC1AYFAtYGDALiBhkC4AYbAtkGEALFBpMCXgbTArAGngLSBnEC1AYFAKgBywfiAXQH6gFuBwgCYgdDApgHBQAAAQ4H8QA+B+EAYQfZAHgH0gCUBwMAOgF4/BABXPzxADz8AwDxAb76+gG0+v8BjPoIAB4EQfsuBFL7GgRi+wUES/sABEz74AMw+94DMvv1A0b7AgCeASMHQQFnBwIAxgK6+ukCl/oEAAADQvtGA3v7IgOn+98CcfsDAEsAmQddAK4HugBfBwIARAGmBowBCwcLAN8AYvwRAX/8AQGY/EwBx/w9Ad/8ngEc/e8BmPyvAXv8kwF+/HUBcvxqAXH8BQDAATb8uwE9/KABL/x8AXH8agFv/AIAAQCcBtz/dQcDABgCCftKAiD7TQIc+wUAtwNz+7MDY/uzA2H7tQNi+7sDd/sHADMCa/s4Am77LwKk+xwCk/s3AmL7PgJF+0oCIPsCAFwArAe0AGEHBQBGAdP5OgHh+SEB3/koAdj5MQHZ+QIAUf/PB3f/2QcHAMEB9vrDAef60QHA+tIBrPrXAZz60wGL+tUBgvoGAPUAG/0GASP9CQEg/RMBI/0gAQ/9LQEY/QIAUAL5+pACrPoLAKQAl/ytAIn8twCD/L4AcfzYAHz8AQGY/PIAsPwLAcD87gDv/NwA5fzVAAD9CgBk/2EHnP9yB7z/bgfK/28H3P94B/L/jQcaAJYHGwBPB0AATgdcAEMHAgC7AT38pQFj/AQAlAON+70DqPvcA6f7DQT0+wIAFAHHBkIBBwcDAOwDyfnEA/D57wMR+gUAmwIm+q8CM/q/Akb6ygJb+tQCYPoGAG8CFvurAkL7wgIj+9YCDfv+Auj60QKv+gMAFAQH/BsEBfwxBCX8AwC5A9f7uAPU+9wDp/sCAFD/2Qd2/9wHAwDNA+r54APl+fUD1PkCAG4BqQeKAbkHAgAYBN77LQTJ+wcAtwDB/LQAwPywAMP8pwDa/KEA3vyNAOf8fADj/AUAigPT+X4D4fmqAwz6xAPw+acD1fkEABsEBfwYBAH8HQT4+zME3/sCACIDp/tTA8/7AwC4AXz8yAGF/OEBjvwCAJEDkPu9A6j7AwDcAfj5tgHo+aUBAPoCABEB/fv5ACz8AgBoAtv7hALt+wMATAFiB5kBvweEAbUHAgARAX/8QgGf/AYA5AFT+ugBTfrnAUb63AE8+tsBN/r7AQP6AgDKAdT85AHk/AIAHwIC+jsC9PkCAKgBmvyZAbX8AgBzAegGSQEHBwYA9AF2/A0ChPwNAoj8AAKd/PABlvzvAZj8BQCp/4MGqv+LBqL/jAaP/4cGiP9/BgQAhv+RBoz/igap/48Gt/+HBgYAGAGsAScBVwFfAWABTgG9AasBzwGxAaoBAgAxAuYHOgKzBwgACQNzBw4DdwcNA34HCAODBwMDgwf2AngH9wJyB/sCbQcFAOQDCAMKBNYCBwTUAv4D4QLjAwsDBAAWBKEE0QMCBZ0D3QTfA38EDABFAj0AfQIYAIoCLAC0AhAA+QJ2AAQDfgAZA5sABAOpAAADsQA1A8UAGQObAGADbAAEAHADSgWHA10FFwP6BRYD/gUDAOEBCAJiAhICUQKEAgQAJwN4ByIDbwcmA1wHJANKBwYAzgDP/9kA1v/ZANn//QDk//gAAQDHAPr/AgD1AnABGQOqAQgAOAOTAlkDYQINA+sBPAPMAYkDRQKBA0sCUQMAAr0DvAEJAG4DSAVbAzkFNgNsBXADlAUfAwUGIAMMBu0CMwbXAhgG+gLjBQQAkwN6AYsDeQF9A4EBbgN6AQkABwJOBgcCSAYMAkIGJwItBioCKAYpAiEGFQIJBhICBwYIAgkGBAC6A0kBvQNkAbMDeAGyA4UBAgANBHMG3QO4BgsAKgLEASQCzgEdAjkCFgJ6AjsChAJ2ApwCkgKvAr4CgAKfAmQCmAJdApgCVQIHAPEC2QXCAv0FtALrBTMCUQYbAmUGKQJ2BigCeQYIABEBTQAtAVMANwEbADUBCwD4AAEA7gA/AAgBVAARAU0ACQC3AhIAjAIwAIoCLAAzAmUA8QGVAOwBlgDkAZEA8wGuAPEB0gAEAPwBcAAcAlgALAJvAPoBjwAOACkCdgZ2AjoGkwJeBpwCWQbFAjUGxAI0BtcCGAbCAv0FjwImBroCXAbtAjMGEgNiBj0DgQZiA08GBwCfAn0AdgI+AIwCMAC1Am4AkQKGAHgCXwDIAisACwB3AtQGeALbBqsCGQe7AgsH1wLkBu4C1gb5AvIG9wIMB9ECQgfrAlMHCgNTBwUAGANVBx8DVQcjA10HIANsBxcDcgcFALgDRgGvA0cBngM8AYIDOQGCAzsBDQDcALEBMQHkASsB+QErAQ8CMAEkAj0BOAJQASsCRQEYAkMB/QEKAfMBBQEdAiYBbQIuAXoCBwAIBNUGdwOSB24DnQdpA50HZgOiB0QDvgdCA+UHBwCqA1MBtANUAbkDWAG6A2UBtANtAa4DbwGhA2kBCgB5A3MBeAN7AXwDfwGKA3YBigNwAYADYAF5A2ABbwNmAW4DbAF3A3ABBAB8A1YBeANeAWoDZwFoA3kBCAB5AZYAdwF7AH8BFgB3ARUAcAFeAEEBVwA5AYAASAGNAAsABgG+ABIBzgAEAdkA8wDrAOwA9wDnABQBzAAPAdgA1ADnAMIA+wCxAAYBvgAGAPoC1wQfAwEFNgMWBQYDVgUsA3sF7gLSBREAhwNdBY0DYQXRAwIF9AMcBfIDHQWbA98EnQPdBH4DxwR1A8IEXQO8BC0DnARbA78EeAPHBJsD3wRbAzkFWwM8BWkDSAUFAGYC8wFiAhICZAISAmkCBQJyAggCBAD3Adv/5gHi/+oB7f8GAu3/CADsAa0A1AFnANQBcADFAbQAigGoAIYBswCAAbYAgAG8AAIAWgP9/zADIAAJAOoB7f/rAQEAzAELANkBMwDHATgAsQH6/+YB4v/bAcT/zwG7/wYAkANQAZIDQgGbAz4BqANGAaoDSgGnA1IBAgD8AmkBIwOkAQQAzwNRBfUDawUfBDAFMQQ9BQUAhgDcAXIASwJ3AEwCcAB0AmwAdgIDACIE4gf2A78H2wPjBwYAMgFS/18BR/9pAST/cAFD/28BRf9+AT//CwDSA5sF4gOoBeYDsAUQBNQF5QOtBasDAwapAwUGowMABpsDCwZtA+MFZwPjBQkAFQN7AgwDfAL1ApUC8wKbAv8CpwLgAscC0wLcAuwC7gI8A84CAgDqA2QBOwTjAQUAbgNjAIYDhgC4A2QAEQTAALkD6gADAMgC7QHsAgYCyQI4AggATQGQAG8BrgB5AbkAfAHBAF8BYAGWAWoBkQGFAesAaAEEAM0CSALSAlIC0QJZArQCdgIDACwEfQf2A78HkwNvBwoAMAEnASwBPAH0ADIB/wD7AAsB6gAeAdoARAEKAUUBCAFYAaIASAGVAAMAwQHHAMUBtADsAbwABQBzA8EGmwPcBnYDEgdTAz8HNwMmBwYAtwNyAbYDgAHTA64B/QOSARoEvwHvA9sBBQDIAjkF4AJGBeUCVQUBA3AFygKqBQUA0QN+AJQDtQCQA7QASQPkADUDxQAFAF4DngdfA6IHWwOoB0EDwQdAA+UHAgCTA+gG1AMYBwcAdgKyBZMC1gVqAvgFjwImBnYCOgZRAgwGLQIpBgMAiAOjBrADvwabA9wGEwAIAVQAJwFyAC0BUwBBAVcATwEPAHcBFQB0Afz/bQHt/1wB2P9FAdP/SQHB/yQBn/8fAbv/JQHN/0UB0/9BAer/LgHm/yUBzf/dAMD/BADsApkGFgO3Bj0DgQZ4A6sGAwDOAy8GmwMLBmcDUAYGAFMC0f9yAtL/cALY/3kC3/9gAvr/MAIdAAIAtAHLAKEBLwEMAKwAdwLTAGsC0ABVAr8AUgLSAOkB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"},L=1.45,mA=726042,ZA=[{url:"/circunvalar/far.bin",...GA.far},{url:XA.relief,...JA}],qA={sheets:ZA,roads:["CHO","VER","MON","HAT","GUA"],streets:!0,avenue:!0},N=(C,A,t)=>({sheets:[{url:QA[C].files.relief,...QA[C].relief}],roads:A,water:t}),_A={norte:N("norte",["NOR"],2588.5),calera:N("calera",["LCG"],2768.5),septima:N("septima",["SEN","SES","SET"]),yerbabuena:N("yerbabuena",["YER"]),tocancipa:N("tocancipa",["TCN","TCS"])},j=new Map;async function $A({sheets:C,water:A=0}){const[t,...e]=await Promise.all(["/circunvalar/land.bin",...C.map(s=>s.url)].map(async s=>{const n=await TA(s,"Map unavailable"),[g,Q]=new Uint8Array(n,0,2);return g===31&&Q===139?jA(n):n})),B=C.map((s,n)=>({...s,h:new Uint16Array(e[n])})),i=new Uint8Array(t),w=GA.land;return{height:(s,n)=>{for(const{x:g,z:Q,step:c,nx:l,nz:h,h:d}of B){const v=(s-g)/c,a=(n-Q)/c;if(v<0||a<0||v>l-1||a>h-1)continue;const f=Math.min(l-2,Math.floor(v)),D=Math.min(h-2,Math.floor(a)),E=f+D*l,[u,m,M,F]=[d[E],d[E+1],d[E+l],d[E+l+1]];if(!(!u||!m||!M||!F))return $($(u,m,v-f),$(M,F,v-f),a-D)*.125}return NaN},look:(s,n,g)=>{if(A)return[Math.abs(g-A)<.07?-1:.3,.36];const Q=Math.floor((s-w.x)/w.step),c=Math.floor((n-w.z)/w.step);if(Q<0||c<0||Q>=w.nx||c>=w.nz)return[1,.27];const l=2*(Q+c*w.nx);return[i[l]/255,i[l+1]/255]},bounds:B.reduce((s,{x:n,z:g,step:Q,nx:c,nz:l})=>[Math.min(s[0],n),Math.max(s[1],n+Q*(c-1)),Math.min(s[2],g),Math.max(s[3],g+Q*(l-1))],[1/0,-1/0,1/0,-1/0])}}const k=(C,A,t)=>{const e=H((t-C)/(A-C),0,1);return e*e*(3-2*e)},z=["#22303a","#3c4d57","#17352c","#3f6446","#7c7f55","#2f6f93"].map(C=>new sA(C).convertLinearToSRGB());function At({height:C,look:A,bounds:t},e){const[B,i,w,o]=t,r=Math.floor((i-B)/e)+1,s=Math.floor((o-w)/e)+1,n=new Float32Array(r*s*3),g=new Float32Array(r*s*3),Q=new Float32Array(r*s),c=[],l=new sA;for(let a=0;a<s;a++)for(let f=0;f<r;f++){const D=B+f*e,E=w+a*e,u=C(D,E),m=f+a*r,[M,F]=A(D,E,u);n.set([D,Number.isFinite(u)?u*L:NaN,E],3*m);const x=Math.max(k(2660,2760,u),k(.35,.75,M)*.8);l.copy(z[0]).lerp(z[1],k(.16,.46,F)),l.lerp(z[2].clone().lerp(z[3],k(2700,3150,u)*.8+.4*F).lerp(z[4],k(3150,3450,u)),x),M<0&&l.copy(z[5]),l.toArray(g,3*m),Q[m]=!Number.isFinite(u)||!f||!a||f===r-1||a===s-1?0:1e9}const h=(a,...f)=>{for(const[D,E]of f)Q[a]=Math.min(Q[a],Q[a+D]+E*e)};for(let a=1;a<s-1;a++)for(let f=1;f<r-1;f++)h(f+a*r,[-1,1],[-r,1],[-r-1,1.4],[-r+1,1.4]);for(let a=s-2;a>0;a--)for(let f=r-2;f>0;f--)h(f+a*r,[1,1],[r,1],[r+1,1.4],[r-1,1.4]);for(let a=0;a<Q.length;a++)Q[a]=k(0,1500,Q[a]);for(let a=0;a<s-1;a++)for(let f=0;f<r-1;f++){const D=f+a*r,E=D+1,u=D+r,m=u+1;[D,E,u,m].some(M=>n[3*M+1]!==n[3*M+1])||c.push(D,u,E,E,u,m)}for(let a=1;a<n.length;a+=3)n[a]!==n[a]&&(n[a]=0);const d=new OA;d.setAttribute("position",new _(n,3)),d.setAttribute("tint",new _(g,3)),d.setAttribute("edge",new _(Q,1)),d.setIndex(c),d.computeVertexNormals();const v=new uA({name:"Stage map ground",uniforms:{backdrop:{value:new sA(mA).convertLinearToSRGB()},focus:{value:new MA},reach:{value:5e3}},vertexShader:`attribute vec3 tint;attribute float edge;varying vec3 vTint,vNormal,vAt;varying float vEdge;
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
      }`});return new pA(d,v)}function tt(C,{height:A}){const t=Uint8Array.from(atob(VA[C]),i=>i.charCodeAt(0)),e=new Int16Array(t.buffer),B=[];for(let i=0;i<e.length;){const w=e[i++];let o;for(let r=0;r<w;r++,i+=2){const s=e[i]*dA,n=e[i+1]*dA,g=A(s,n);o&&Number.isFinite(g)&&Number.isFinite(o[1])&&B.push(...o,s,g*L+8,n),o=[s,g*L+8,n]}}return B}const W=C=>new oA({toneMapped:!1,...C});function R(C,A,t){const e=Math.min(400,Math.max(2,Math.round(C.length/12))),B=[];for(let i=0;i<=e;i++){const w=C.length*i/e,o=C.sample(w),r=A(o.x,o.z),s=C.datum+o.y;B.push(new P(o.x,(Number.isFinite(r)?Math.max(r,s):s)*L+t,o.z))}return B}const vA=C=>C.flatMap(A=>[A.x,A.y,A.z]);class st{constructor(A,{phone:t=!1}={}){Object.assign(this,{r:A,phone:t,ready:!1,time:0,view:null,goal:null,turn:0,tilt:0,zoom:1,pan:new P,courses:new Map,grown:1,labels:[],models:new Map,fetching:new Set}),this.camera=new kA(32,1,60,6e4),this.still=globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches}async load(A){const t=_A[A]??qA;j.has(t)||j.set(t,$A(t).catch(s=>{throw j.delete(t),s}));const e=await j.get(t),{height:B}=e,i=new zA,w=At(e,this.phone?96:64);if(i.add(w),t.streets)for(const[s,n,g,Q]of[["minor",9414065,1,.16],["main",12176083,1.4,.34]]){const c=new iA().setPositions(tt(s,e));i.add(new IA(c,W({color:n,linewidth:g,opacity:Q,transparent:!0,depthWrite:!1})))}const o=t.avenue?SA.filter(s=>!s.source&&!s.hills).map(s=>R(s,B,12)):[],r=t.roads.map(s=>{const{x:n,y:g,z:Q}=NA(s),c=[];for(let l=0;l<n.length;l+=20)c.push(new P(n[l],Math.max(g[l],B(n[l],Q[l])||0)*L+12,Q[l]));return c});for(const s of[...o,...r]){const n=new hA(new nA().setPositions(vA(s)),W({color:15331566,linewidth:1.6,opacity:.5,transparent:!0,depthWrite:!1}));n.renderOrder=1,i.add(n)}this.shade??=W({color:659476,linewidth:9,depthTest:!1,transparent:!0}),this.gold??=W({color:16761641,linewidth:5,depthTest:!1,transparent:!0}),this.models.set(A,{scene:i,ground:e,land:w}),A||this.enter(),this.ready=!0}enter(A){const t=this.models.get(A);return t?(this.scene!==t.scene&&(this.route?.forEach(e=>{this.scene.remove(e),e.geometry.dispose()}),this.route=this.view=null,Object.assign(this,t,{country:A})),!0):!1}open(A,t,e=null,{ends:B=!e,frame:i=null,tools:w=null}={}){Object.assign(this,{layer:A,box:t,pins:e,ends:B,tools:w,frame:this.ready&&i?.flatMap(o=>R(o,this.ground.height,20).filter((r,s)=>s%8===0))}),this.dirty=!0}show(A,{instant:t=!1}={}){if(!this.ready||!this.layer?.isConnected)return;if(this.wanted=A,!this.enter(A.land)){this.fetching.has(A.land)||(this.fetching.add(A.land),this.load(A.land).then(()=>{this.wanted?.land===A.land&&this.show(this.wanted,{instant:!0})}).catch(()=>{}).finally(()=>this.fetching.delete(A.land))),this.layer.replaceChildren(),this.labels=[],this.route?.forEach(B=>{this.scene.remove(B),B.geometry.dispose()}),this.route=this.track=null;return}const e=this.track===A&&this.route;if(this.track=A,!e){this.route?.forEach(i=>{this.scene.remove(i),i.geometry.dispose()}),this.points=R(A,this.ground.height,20);const B=new nA().setPositions(vA(this.points));this.route=[this.shade,this.gold].map((i,w)=>{const o=new hA(B,i);return o.renderOrder=20+w,o.frustumCulled=!1,this.scene.add(o),o}),this.turn=this.tilt=0,this.zoom=1,this.pan.set(0,0,0),this.homing=!1,this.grown=this.still||t?1:0}this.tools?.classList.toggle("moved",this.moved),this.name(),this.mark(null),this.aim(),(!this.view||t)&&(this.view={...this.goal,target:this.goal.target.clone()}),this.dirty=!0}name(){const{track:A,points:t,pins:e,ground:B}=this,i=A.name.split(" – "),w=(s,n,g,Q,c,l=n)=>{const h=document.createElement(c?"button":"span");h.className="mapLabel "+s,c&&(h.dataset.act=c,h.setAttribute("aria-label",l)),h.innerHTML="<i></i><b></b>",h.lastChild.textContent=n,this.layer.append(h),this.labels.push({el:h,at:g,rank:Q})};this.layer.replaceChildren(...[this.tools].filter(Boolean)),this.labels=[];const{height:o}=B;if(e)for(const s of e){const n=s.track??A,g=n.sample(s.s);w("pin"+(s.on?" on":""),s.name,new P(g.x,(n.datum+g.y)*L+20,g.z),s.on?0:1,s.act,s.label)}this.ends&&A.circuit?w("from","Start and finish",t[0],0):this.ends&&(w("from",i.length===2?i[0]:"Start",t[0],0),w("to",i.length===2?i[1]:"Finish",t.at(-1),0));const r=[...(e??[]).map(s=>s.name),...this.ends?i:[]];for(const s of KA)s.land===A.land&&(s.peak||!r.includes(s.name))&&w(s.peak?"peak":"place",s.name,new P(s.x,o(s.x,s.z)*L+(s.peak?40:15),s.z),s.peak?2:3);this.labels.sort((s,n)=>s.rank-n.rank),this.hint=document.createElement("span"),this.hint.className="mapHint",this.hint.hidden=!0,this.layer.append(this.hint),this.cursor=document.createElement("span"),this.cursor.className="mapLabel cursor",this.cursor.innerHTML="<i></i>",this.cursor.hidden=!0,this.layer.append(this.cursor)}mark(A){this.points&&(this.at=A===null?null:this.points[Math.round(H(A/this.track.length,0,1)*(this.points.length-1))],this.cursor.hidden=!this.at,this.dirty=!0)}basis(A,t){const e=new P(-Math.cos(A)*Math.cos(t),-Math.sin(t),Math.sin(A)*Math.cos(t)),B=new P().crossVectors(e,new P(0,1,0)).normalize();return{ahead:e,right:B,up:new P().crossVectors(B,e)}}fit(A,t){const{left:e,top:B,right:i,bottom:w}=this.box(),o=innerWidth,r=innerHeight,s=Math.tan(this.camera.fov*Math.PI/360),{ahead:n,right:g,up:Q}=this.basis(A,t),c=this.frame||this.points,l=new q().setFromPoints(c).getCenter(new P),h=(2*e/o-1)*s*o/r,d=(2*i/o-1)*s*o/r,v=(1-2*w/r)*s,a=(1-2*B/r)*s,f=c.map(m=>{const M=m.clone().sub(l);return[M.dot(g),M.dot(Q),M.dot(n)]});let D=9e3,E=0,u=0;for(let m=0;m<14;m++){let[M,F,x,T]=[1/0,-1/0,1/0,-1/0];for(const[HA,FA,UA]of f){const gA=Math.max(200,UA+D),wA=(HA+E)/gA,rA=(FA+u)/gA;M=Math.min(M,wA),F=Math.max(F,wA),x=Math.min(x,rA),T=Math.max(T,rA)}D=H(D*Math.max((F-M)/(d-h),(T-x)/(a-v),.5),3600,8e4),E+=((h+d)/2-(M+F)/2)*D,u+=((v+a)/2-(x+T)/2)*D}return{far:D,yaw:A,pitch:t,target:l.addScaledVector(g,-E).addScaledVector(Q,-u)}}aim(){const A=this.box(),t=(A.right-A.left)/(A.bottom-A.top);let e;for(const B of[0,.35,-.35,.8,-.8,1.2,1.57]){const i=this.fit(B,t<.8?.95:.66),w=i.far*(1+.45*Math.abs(B));(!e||w<e.cost)&&(e={...i,cost:w})}this.goal=e,this.tools&&(this.tools.style.cssText=`left:${this.phone?A.right:Math.min(innerWidth-12,A.right+54)}px;top:${A.bottom}px`),this.dirty=!0}get moved(){return this.pan.lengthSq()>1||Math.abs(this.turn)>.01||Math.abs(this.tilt)>.01||Math.abs(this.zoom-1)>.01}touched(){this.homing=!1,this.held=this.dirty=!0,this.tools?.classList.toggle("moved",this.moved)}offset(A,t){const e=this.view??this.goal,B=e.yaw+this.turn,i=H(e.pitch+this.tilt,.2,1.5),w=2*e.far*this.zoom*Math.tan(this.camera.fov*Math.PI/360)/innerHeight,o=(A-innerWidth/2)*w,r=(innerHeight/2-t)*w/Math.max(.35,Math.sin(i)),s=Math.cos(B),n=Math.sin(B);return new P(-n*o-s*r,0,-s*o+n*r)}around(A,t,e){const B=this.offset(A,t);e(),this.shift(B.sub(this.offset(A,t)))}shift(A){const[t,e,B,i]=this.ground.bounds,{target:w}=this.goal;this.pan.add(A),this.pan.x=H(this.pan.x,Math.min(0,t-w.x),Math.max(0,e-w.x)),this.pan.z=H(this.pan.z,Math.min(0,B-w.z),Math.max(0,i-w.z)),this.touched()}middle(){const{left:A,right:t,top:e,bottom:B}=this.box();return[(A+t)/2,(e+B)/2]}drag(A,t){const[e,B]=this.middle();this.route&&this.shift(this.offset(e,B).sub(this.offset(e+A,B+t)))}orbit(A,t){this.route&&this.around(...this.middle(),()=>{this.turn-=A*.005,this.tilt=H(this.tilt+t*.004,.2-this.goal.pitch,1.5-this.goal.pitch)})}twist(A,t,e){this.route&&this.around(t,e,()=>{this.turn+=A})}closer(A,t,e){if(!this.route)return;const[B,i]=this.middle(),[w,o,r,s]=this.ground.bounds;this.around(t??B,e??i,()=>{const{far:n}=this.goal;this.zoom=H(this.zoom*Math.exp(A),Math.min(.6,1400/n),Math.max(1.7,1.3*Math.max(o-w,s-r)/n))})}home(){this.turn=Math.atan2(Math.sin(this.turn),Math.cos(this.turn)),this.held=!1,this.homing=this.dirty=!0,this.tools?.classList.remove("moved")}near(A,t,e,B){if(!this.route)return[];const i=new P,w=innerWidth/2,o=innerHeight/2,r=[];for(const s of A){if(s.land!==this.country)continue;this.courses.has(s)||this.courses.set(s,R(s,this.ground.height,20));let n=1/0,g=null;for(const Q of this.courses.get(s)){i.copy(Q).project(this.camera);const c=i.z<1?[(i.x+1)*w-t,(1-i.y)*o-e]:null;if(c&&g){const[l,h]=g,d=c[0]-l,v=c[1]-h,a=H(-(l*d+h*v)/(d*d+v*v||1),0,1);n=Math.min(n,Math.hypot(l+d*a,h+v*a))}g=c}n<B&&r.push([n,s])}return r.sort((s,n)=>s[0]-n[0]).map(([,s])=>s)}point(A,t,e){this.hint&&(this.hint.hidden=!A,A&&(this.hint.textContent!==A&&(this.hint.textContent=A),this.hint.style.transform=`translate(${t}px,${e}px)`))}draw(A){if(!this.ready||!this.route||!this.layer?.isConnected)return;const t=innerWidth,e=innerHeight,{goal:B,camera:i,land:w}=this,o=t+"x"+e;if(this.size!==o){this.size=o,this.aim();const D=H(Math.min(t,e)/760,.72,1.5);this.shade.linewidth=9*D,this.gold.linewidth=5*D}this.time+=A;const r=!this.still&&!this.phone&&!this.held,s=this.still?1:1-Math.exp(-A*4.5),n=this.view,g=n.target.distanceTo(B.target)>1||Math.abs(n.far-B.far)>1||Math.abs(n.yaw-B.yaw)>.001||this.grown<1;if(!r&&!g&&!this.dirty&&!this.homing)return;this.dirty=!1,this.homing&&(this.pan.multiplyScalar(1-s),this.turn*=1-s,this.tilt*=1-s,this.zoom+=(1-this.zoom)*s,this.moved||(this.pan.set(0,0,0),this.turn=this.tilt=0,this.zoom=1,this.homing=!1)),n.target.lerp(B.target,s);for(const D of["far","yaw","pitch"])n[D]+=(B[D]-n[D])*s;this.grown=Math.min(1,this.grown+A/.9);const Q=1-(1-this.grown)**3;this.route[0].geometry.instanceCount=Math.max(1,Math.round(Q*(this.points.length-1)));const c=n.yaw+this.turn+(r?.06*Math.sin(this.time*.22):0),l=H(n.pitch+this.tilt,.2,1.5),h=n.far*this.zoom,{ahead:d}=this.basis(c,l);i.aspect=t/e;const v=this.eye??=new P;v.copy(n.target).add(this.pan),i.position.copy(v).addScaledVector(d,-h);const a=this.ground.height(i.position.x,i.position.z)*L+h*.08+120-i.position.y;a>0&&(i.position.y+=a,v.y+=a),i.up.set(0,1,0),i.lookAt(v),i.near=Math.max(20,h*.02),i.far=h*6,i.updateProjectionMatrix(),i.updateMatrixWorld(),w.material.uniforms.focus.value.set(v.x,v.z),w.material.uniforms.reach.value=h*.85;const{r:f}=this;f.setRenderTarget(null),f.setClearColor(mA,1),f.clear(),f.render(this.scene,i),f.setClearColor(0,0),this.place(t,e)}place(A,t){const e=[],B=new P;if(this.tools&&(!this.phone||this.moved)){const{right:n,bottom:g}=this.tools.getBoundingClientRect();e.push([n-44,g-(this.phone?44:this.moved?132:86),n,g])}const i=(n,g)=>{B.copy(g).project(this.camera);const Q=(B.x+1)*A/2,c=(1-B.y)*t/2;return n.style.transform=`translate(${Q.toFixed(1)}px,${c.toFixed(1)}px)`,B.z<1&&Q>-40&&Q<A+40&&c>-20&&c<t+20?[Q,c]:null},w=this.labels.map(n=>[n,i(n.el,n.at)]),o=this.box(),r=(n,g)=>n[0]<g[2]&&n[2]>g[0]&&n[1]<g[3]&&n[3]>g[1],s=w.filter(([n,g])=>g&&n.rank<2).map(([n,[g,Q]])=>[n,[g-9,Q-9,g+9,Q+9]]);for(const[n,g]of w){let Q=!!g&&(n.rank<2||!this.phone&&!(this.pins&&g[0]<o.left-20)||g[0]>o.left-20&&g[0]<o.right+20&&g[1]>o.top-10&&g[1]<o.bottom+10);if(Q){n.width??=n.el.lastChild.offsetWidth+18;const[c,l]=g,h=n.width,d=this.side(n,c,h,A),v=E=>[E?c-h:c-8,l-14,E?c+8:c+h,l+14],a=E=>!e.some(u=>r(E,u))&&!s.some(([u,m])=>u!==n&&r(E,m)),f=n.rank===1&&!a(v(d))&&a(v(!d))&&(d?c+h<A:c-h>o.left-60)?!d:d;n.el.classList.toggle("left",f);const D=!n.rank||a(v(f));Q=D||n.rank===1,n.el.classList.toggle("bare",!D),D&&e.push(v(f))}n.el.classList.toggle("away",!Q)}this.at&&i(this.cursor,this.at)}side(A,t,e,B){return t+e>Math.min(B,this.box().right+24)}dispose(){for(const{scene:A}of this.models.values())A.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()});this.models.clear(),this.courses.clear(),this.shade?.dispose(),this.gold?.dispose(),this.ready=!1}}export{st as StageMap};
