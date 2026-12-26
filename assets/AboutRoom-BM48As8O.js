import{a4 as lt,I as ft,a5 as Ye,a6 as Te,a7 as fe,a8 as dt,B as De,f as Ke,V as Z,a9 as pt,U as Fe,aa as We,e as Qe,b as ht,i as de,ab as mt,d as bt,o as V,r as s,u as ie,C as xt,ac as vt,W as yt,X as gt,q as n,D as k,j as N,k as Y,n as re,Q as St,N as wt,t as Rt,c as _t,w as _e,ad as Mt,z as et,y as q,m as se,G as tt,l as Et}from"./index-BppDoF8Z.js";import{_ as Be,i as pe}from"./Experience-C8tLfEwv.js";import{C as X}from"./CjkText-DlpTTq6T.js";import{I as ue,P as rt}from"./InfiniteCorridorManager-DiqKyysH.js";const nt=parseInt(lt.replace(/\D+/g,"")),st=nt>=125?"uv1":"uv2",Ve=new De,Se=new Z;class Ie extends ft{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ye(e,3)),this.setAttribute("uv",new Ye(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Te(t,6,1);return this.setAttribute("instanceStart",new fe(i,3,0)),this.setAttribute("instanceEnd",new fe(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const o=new Te(i,t*2,1);return this.setAttribute("instanceColorStart",new fe(o,t,0)),this.setAttribute("instanceColorEnd",new fe(o,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new dt(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new De);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ve.setFromBufferAttribute(t),this.boundingBox.union(Ve))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let o=0;for(let r=0,u=e.count;r<u;r++)Se.fromBufferAttribute(e,r),o=Math.max(o,i.distanceToSquared(Se)),Se.fromBufferAttribute(t,r),o=Math.max(o,i.distanceToSquared(Se));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}class ot extends Ie{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,i=new Float32Array(2*t);for(let o=0;o<t;o+=3)i[2*o]=e[o],i[2*o+1]=e[o+1],i[2*o+2]=e[o+2],i[2*o+3]=e[o+3],i[2*o+4]=e[o+4],i[2*o+5]=e[o+5];return super.setPositions(i),this}setColors(e,t=3){const i=e.length-t,o=new Float32Array(2*i);if(t===3)for(let r=0;r<i;r+=t)o[2*r]=e[r],o[2*r+1]=e[r+1],o[2*r+2]=e[r+2],o[2*r+3]=e[r+3],o[2*r+4]=e[r+4],o[2*r+5]=e[r+5];else for(let r=0;r<i;r+=t)o[2*r]=e[r],o[2*r+1]=e[r+1],o[2*r+2]=e[r+2],o[2*r+3]=e[r+3],o[2*r+4]=e[r+4],o[2*r+5]=e[r+5],o[2*r+6]=e[r+6],o[2*r+7]=e[r+7];return super.setColors(o,t),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class He extends pt{constructor(e){super({type:"LineMaterial",uniforms:Fe.clone(Fe.merge([We.common,We.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Qe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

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

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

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

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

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
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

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

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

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

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${nt>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const Ae=new de,Xe=new Z,Ze=new Z,O=new de,T=new de,Q=new de,ze=new Z,je=new bt,B=new mt,qe=new Z,we=new De,Re=new Ke,ee=new de;let te,ce;function $e(a,e,t){return ee.set(0,0,-e,1).applyMatrix4(a.projectionMatrix),ee.multiplyScalar(1/ee.w),ee.x=ce/t.width,ee.y=ce/t.height,ee.applyMatrix4(a.projectionMatrixInverse),ee.multiplyScalar(1/ee.w),Math.abs(Math.max(ee.x,ee.y))}function At(a,e){const t=a.matrixWorld,i=a.geometry,o=i.attributes.instanceStart,r=i.attributes.instanceEnd,u=Math.min(i.instanceCount,o.count);for(let l=0,c=u;l<c;l++){B.start.fromBufferAttribute(o,l),B.end.fromBufferAttribute(r,l),B.applyMatrix4(t);const f=new Z,p=new Z;te.distanceSqToSegment(B.start,B.end,p,f),p.distanceTo(f)<ce*.5&&e.push({point:p,pointOnLine:f,distance:te.origin.distanceTo(p),object:a,face:null,faceIndex:l,uv:null,[st]:null})}}function zt(a,e,t){const i=e.projectionMatrix,r=a.material.resolution,u=a.matrixWorld,l=a.geometry,c=l.attributes.instanceStart,f=l.attributes.instanceEnd,p=Math.min(l.instanceCount,c.count),m=-e.near;te.at(1,Q),Q.w=1,Q.applyMatrix4(e.matrixWorldInverse),Q.applyMatrix4(i),Q.multiplyScalar(1/Q.w),Q.x*=r.x/2,Q.y*=r.y/2,Q.z=0,ze.copy(Q),je.multiplyMatrices(e.matrixWorldInverse,u);for(let h=0,S=p;h<S;h++){if(O.fromBufferAttribute(c,h),T.fromBufferAttribute(f,h),O.w=1,T.w=1,O.applyMatrix4(je),T.applyMatrix4(je),O.z>m&&T.z>m)continue;if(O.z>m){const d=O.z-T.z,y=(O.z-m)/d;O.lerp(T,y)}else if(T.z>m){const d=T.z-O.z,y=(T.z-m)/d;T.lerp(O,y)}O.applyMatrix4(i),T.applyMatrix4(i),O.multiplyScalar(1/O.w),T.multiplyScalar(1/T.w),O.x*=r.x/2,O.y*=r.y/2,T.x*=r.x/2,T.y*=r.y/2,B.start.copy(O),B.start.z=0,B.end.copy(T),B.end.z=0;const b=B.closestPointToPointParameter(ze,!0);B.at(b,qe);const R=V.lerp(O.z,T.z,b),x=R>=-1&&R<=1,v=ze.distanceTo(qe)<ce*.5;if(x&&v){B.start.fromBufferAttribute(c,h),B.end.fromBufferAttribute(f,h),B.start.applyMatrix4(u),B.end.applyMatrix4(u);const d=new Z,y=new Z;te.distanceSqToSegment(B.start,B.end,y,d),t.push({point:y,pointOnLine:d,distance:te.origin.distanceTo(y),object:a,face:null,faceIndex:h,uv:null,[st]:null})}}}class it extends ht{constructor(e=new Ie,t=new He({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,o=new Float32Array(2*t.count);for(let u=0,l=0,c=t.count;u<c;u++,l+=2)Xe.fromBufferAttribute(t,u),Ze.fromBufferAttribute(i,u),o[l]=l===0?0:o[l-1],o[l+1]=o[l]+Xe.distanceTo(Ze);const r=new Te(o,2,1);return e.setAttribute("instanceDistanceStart",new fe(r,1,0)),e.setAttribute("instanceDistanceEnd",new fe(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,o=e.camera;o===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;te=e.ray;const u=this.matrixWorld,l=this.geometry,c=this.material;ce=c.linewidth+r,l.boundingSphere===null&&l.computeBoundingSphere(),Re.copy(l.boundingSphere).applyMatrix4(u);let f;if(i)f=ce*.5;else{const m=Math.max(o.near,Re.distanceToPoint(te.origin));f=$e(o,m,c.resolution)}if(Re.radius+=f,te.intersectsSphere(Re)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),we.copy(l.boundingBox).applyMatrix4(u);let p;if(i)p=ce*.5;else{const m=Math.max(o.near,we.distanceToPoint(te.origin));p=$e(o,m,c.resolution)}we.expandByScalar(p),te.intersectsBox(we)!==!1&&(i?At(this,t):zt(this,o,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Ae),this.material.uniforms.resolution.value.set(Ae.z,Ae.w))}}class jt extends it{constructor(e=new ot,t=new He({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const Ct=s.forwardRef(function({points:e,color:t=16777215,vertexColors:i,linewidth:o,lineWidth:r,segments:u,dashed:l,...c},f){var p,m;const h=ie(x=>x.size),S=s.useMemo(()=>u?new it:new jt,[u]),[g]=s.useState(()=>new He),b=(i==null||(p=i[0])==null?void 0:p.length)===4?4:3,R=s.useMemo(()=>{const x=u?new Ie:new ot,v=e.map(d=>{const y=Array.isArray(d);return d instanceof Z||d instanceof de?[d.x,d.y,d.z]:d instanceof Qe?[d.x,d.y,0]:y&&d.length===3?[d[0],d[1],d[2]]:y&&d.length===2?[d[0],d[1],0]:d});if(x.setPositions(v.flat()),i){t=16777215;const d=i.map(y=>y instanceof xt?y.toArray():y);x.setColors(d.flat(),b)}return x},[e,u,i,b]);return s.useLayoutEffect(()=>{S.computeLineDistances()},[e,S]),s.useLayoutEffect(()=>{l?g.defines.USE_DASH="":delete g.defines.USE_DASH,g.needsUpdate=!0},[l,g]),s.useEffect(()=>()=>{R.dispose(),g.dispose()},[R]),s.createElement("primitive",Be({object:S,ref:f},c),s.createElement("primitive",{object:R,attach:"geometry"}),s.createElement("primitive",Be({object:g,attach:"material",color:t,vertexColors:!!i,resolution:[h.width,h.height],linewidth:(m=o??r)!==null&&m!==void 0?m:1,dashed:l,transparent:b===4},c)))}),Lt=s.forwardRef(({threshold:a=15,geometry:e,...t},i)=>{const o=s.useRef(null);s.useImperativeHandle(i,()=>o.current,[]);const r=s.useMemo(()=>[0,0,0,1,0,0],[]),u=s.useRef(null),l=s.useRef(null);return s.useLayoutEffect(()=>{const c=o.current.parent,f=e??c?.geometry;if(!f||u.current===f&&l.current===a)return;u.current=f,l.current=a;const m=new vt(f,a).attributes.position.array;o.current.geometry.setPositions(m),o.current.geometry.attributes.instanceStart.needsUpdate=!0,o.current.geometry.attributes.instanceEnd.needsUpdate=!0,o.current.computeLineDistances()}),s.createElement(Ct,Be({segments:!0,points:r,ref:o,raycast:()=>null},t))}),Pt=({position:a=[0,0,0],rotation:e=[0,0,0],scale:t=1,color:i="#f5f5f5"})=>{const o=s.useRef(),r=s.useMemo(()=>{const u=new yt,l=new Float32Array([0,0,-1.5,-1.2,.05,.3,1.2,.05,.3,0,.15,-.5,0,.12,.5,-.3,.08,.8,.3,.08,.8,0,.1,.6,0,-.02,-1.5,-1.2,-.02,.3,1.2,-.02,.3,0,0,.5]),c=[0,1,3,1,4,3,1,5,4,5,7,4,0,3,2,3,4,2,4,6,2,4,7,6,8,11,9,8,10,11,0,8,1,8,9,1,1,9,5,0,2,8,8,2,10,2,6,10,5,9,11,5,11,7,6,7,11,6,11,10];return u.setAttribute("position",new gt(l,3)),u.setIndex(c),u.computeVertexNormals(),u},[]);return n.jsxs("group",{position:a,rotation:e,scale:t,children:[n.jsxs("mesh",{ref:o,geometry:r,children:[n.jsx("meshBasicMaterial",{color:i,side:k}),n.jsx(Lt,{linewidth:2,threshold:15,color:"#888888"})]}),n.jsxs("line",{children:[n.jsx("bufferGeometry",{children:n.jsx("bufferAttribute",{attach:"attributes-position",count:4,itemSize:3,array:new Float32Array([0,0,-1.5,0,.15,-.5,0,.12,.5,0,.1,.6])})}),n.jsx("lineBasicMaterial",{color:"#888888",linewidth:2})]})]})},Ue=40,Ot=20,Tt=12,Bt=-8,xe=-25,ke=["/portfolio/textures/clouds/1131c3eb-dfae-423f-924b-ff39d8ccd6dc.webp","/portfolio/textures/clouds/254b8ec8-d6f7-4275-956f-7bab65b2ce2d.webp","/portfolio/textures/clouds/2cc88dd1-483c-466d-b07e-f8308c61ccbe.webp","/portfolio/textures/clouds/5606fcc0-3252-447d-a58a-7bcbac73229a.webp","/portfolio/textures/clouds/7882dc72-3d01-41fb-ac0e-d07b0184ebc1.webp","/portfolio/textures/clouds/9b2ca72f-7bd0-473b-ba6e-dd9e0eb79d35.webp","/portfolio/textures/clouds/c83293c6-d90c-4a32-8d9d-5ac9af7e2296.webp","/portfolio/textures/clouds/f6e358bc-d27c-41dd-95f4-6787a835c41e.webp"],Ut=({chunkIndex:a=0,seed:e=0,scrollProgressRef:t})=>{const i=-(a*Ue)-15,o=s.useMemo(()=>{const r=[],u=Dt(e+a*1e3),l=15+Math.floor(u()*8);for(let c=0;c<l;c++){const f=(u()-.5)*Ot,p=(u()-.5)*Tt,m=i-u()*Ue;r.push({id:`${a}-${c}`,position:[f,p,m],scale:.8+u()*1.5,baseOpacity:.5+u()*.4,textureIndex:Math.floor(u()*ke.length),driftSpeed:.3+u()*.4,driftAmount:.5+u()*1,bobAmount:.1+u()*.2,timeOffset:u()*Math.PI*2})}return r},[a,e,i]);return n.jsx("group",{children:o.map(r=>n.jsx(kt,{position:r.position,scale:r.scale,baseOpacity:r.baseOpacity,textureIndex:r.textureIndex,driftSpeed:r.driftSpeed,driftAmount:r.driftAmount,bobAmount:r.bobAmount,timeOffset:r.timeOffset,scrollProgressRef:t},r.id))})},kt=({position:a,scale:e,baseOpacity:t,textureIndex:i,driftSpeed:o=.5,driftAmount:r=.8,bobAmount:u=.15,timeOffset:l=0,scrollProgressRef:c})=>{const f=s.useRef(),p=s.useRef(),{camera:m}=ie(),h=s.useRef(a),S=N(Y,ke[i]),g={"1131c3eb-dfae-423f-924b-ff39d8ccd6dc.webp":1.894,"254b8ec8-d6f7-4275-956f-7bab65b2ce2d.webp":2.459,"2cc88dd1-483c-466d-b07e-f8308c61ccbe.webp":3.577,"5606fcc0-3252-447d-a58a-7bcbac73229a.webp":1.794,"7882dc72-3d01-41fb-ac0e-d07b0184ebc1.webp":1.997,"9b2ca72f-7bd0-473b-ba6e-dd9e0eb79d35.webp":1.905,"c83293c6-d90c-4a32-8d9d-5ac9af7e2296.webp":3,"f6e358bc-d27c-41dd-95f4-6787a835c41e.webp":1.875},b=ke[i].split("/").pop(),R=g[b]||1.8,x=3*e,v=x/R;return re(d=>{if(!f.current)return;const y=d.clock.elapsedTime,_=c?.current||0,E=h.current[2],w=xe+_+E,A=-60,H=-10;let P=0;w>A&&w<H?(P=(w-A)/(H-A),P=P*P*(3-2*P)):w>=H&&(P=1);const D=h.current[0]>=0?1:-1,M=P*15*D,z=Math.sin(y*o+l)*r,$=Math.sin(y*o*.7+l+1.5)*u;f.current.position.x=h.current[0]+z+M,f.current.position.y=h.current[1]+$,f.current.position.z=h.current[2],p.current&&(p.current.opacity=w>Bt?0:t);const j=new wt(0,-Math.PI/3,0),I=new St().setFromEuler(j);f.current.quaternion.copy(m.quaternion).multiply(I)}),n.jsxs("mesh",{ref:f,position:a,children:[n.jsx("planeGeometry",{args:[x,v]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",ref:p,map:S,transparent:!0,opacity:t,depthWrite:!1,side:k})]})};function Dt(a){let e=a;return function(){return e=Math.sin(e*9999)*1e4,e-Math.floor(e)}}class It extends _t{constructor(e={}){super(e),this._uProgress=0,this._shader=null}get uProgress(){return this._uProgress}set uProgress(e){this._uProgress=e,this._shader&&(this._shader.uniforms.uProgress.value=e)}customProgramCacheKey(){return"RevealBasicMaterial_v1"}onBeforeCompile(e){this._shader=e,e.uniforms.uProgress={value:this._uProgress},e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
            uniform float uProgress;

            float revealRand(vec2 n) { 
                return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
            }

            float revealNoise(vec2 p){
                vec2 ip = floor(p);
                vec2 u = fract(p);
                u = u*u*(3.0-2.0*u);
                float res = mix(
                    mix(revealRand(ip),revealRand(ip+vec2(1.0,0.0)),u.x),
                    mix(revealRand(ip+vec2(0.0,1.0)),revealRand(ip+vec2(1.0,1.0)),u.x),u.y);
                return res*res;
            }
            `),e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>

            // Brush-stroke reveal: progressively discard pixels from bottom to top
            if (uProgress > 0.001) {
                float rn = revealNoise(vMapUv * 15.0) * 0.15;
                float maskValue = (1.0 - vMapUv.y) + rn;
                float threshold = uProgress * 1.5;
                if (maskValue < threshold) discard;
            }
            `)}}Rt({RevealBasicMaterial:It});const Ce=new Z,Le={volume:1,distance:2,rolloff:2},Pe=({onClick:a,texture:e,paintedTexture:t,width:i,height:o,position:r,onHoverChange:u})=>{const l=pe(),c=s.useRef(),f=s.useRef(),p=s.useRef(),m=s.useRef(),[h,S]=s.useState(!1);re((R,x)=>{if(c.current){const v=h?1.05:1,d=10*x;c.current.scale.x=V.lerp(c.current.scale.x,v,d),c.current.scale.y=V.lerp(c.current.scale.y,v,d),c.current.scale.z=V.lerp(c.current.scale.z,v,d)}});const g=()=>{l||(S(!0),document.body.style.cursor="pointer",u?.(!0),f.current&&se.to(f.current,{uProgress:1,duration:.8,ease:"power2.out",overwrite:!0}),m.current&&m.current.kill(),p.current&&(p.current.visible=!0,p.current.material&&(p.current.material.opacity=1)))},b=()=>{l||(S(!1),document.body.style.cursor="auto",u?.(!1),f.current&&se.to(f.current,{uProgress:0,duration:.5,ease:"power2.out",overwrite:!0}),m.current=se.delayedCall(.55,()=>{p.current&&p.current.material&&(p.current.material.opacity=0)}))};return n.jsxs("group",{ref:c,position:r,children:[n.jsxs("mesh",{ref:p,position:[0,0,-.001],visible:!0,children:[n.jsx("planeGeometry",{args:[i,o]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",map:t,transparent:!0,opacity:0,side:k,alphaTest:.5,depthWrite:!1})]}),n.jsxs("mesh",{onClick:a,onPointerOver:g,onPointerOut:b,children:[n.jsx("planeGeometry",{args:[i,o]}),n.jsx("revealBasicMaterial",{ref:f,map:e,transparent:!0,side:k,alphaTest:.1,depthWrite:!1,uProgress:0})]}),n.jsx(X,{position:[0,0,.05],fontSize:.25,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:"VIEW"})]})},be=160,Me=-8,Ht=({scrollProgressRef:a})=>{const[e,t]=s.useState([-1,0,1,2]),[i,o]=s.useState([-1,0,1]),r=s.useRef(),u=c=>Math.floor(c/Ue),l=c=>Math.floor(c/be);return re(()=>{if(!r.current)return;const c=a?.current||0;r.current.position.z=c;const f=u(c),p=[f-1,f,f+1,f+2];(p.some(b=>!e.includes(b))||e.some(b=>!p.includes(b)))&&t(p);const h=l(c),S=[h-1,h,h+1];(S.some(b=>!i.includes(b))||i.some(b=>!S.includes(b)))&&o(S)}),n.jsxs("group",{ref:r,children:[e.map(c=>n.jsx(Ut,{chunkIndex:c,seed:42,scrollProgressRef:a},`sky-chunk-${c}`)),i.map(c=>n.jsxs("group",{children:[n.jsx(Gt,{z:-(c*be+15),scrollProgressRef:a}),n.jsx(Yt,{z:-(c*be+55),scrollProgressRef:a}),n.jsx(Ft,{z:-(c*be+95),scrollProgressRef:a}),n.jsx(Zt,{z:-(c*be+135),scrollProgressRef:a})]},`story-cycle-${c}`))]})},Gt=({z:a,scrollProgressRef:e})=>{const t=N(Y,"/portfolio/textures/about/awatarnachmurce.webp"),{camera:i,viewport:o}=ie();pe();const{t:r}=_e(),u=s.useRef(),l=s.useRef(),c=s.useRef(),f=s.useRef(),p=s.useRef(),m=s.useRef(),h=2,S=2816/1536,g=6,b=g/S;return re(R=>{if(!u.current)return;const x=R.clock.elapsedTime,v=e?.current||0,d=xe+v+a;if(u.current.visible=d<Me,!u.current.visible)return;const y=a+v-55,_=-70,E=-50;let w=0;y>_&&y<E?(w=(y-_)/(E-_),w=Math.min(1,Math.max(0,w)),w=w*w):y>=E&&(w=1);const A=15;l.current&&(l.current.position.x=-w*A*.8),c.current&&(c.current.position.x=w*A*.6),f.current&&(f.current.position.y=h+Math.sin(x*.8)*.15+w*3,f.current.position.x=-w*A*.3),p.current&&(p.current.position.x=w*A*.7),m.current&&(m.current.position.x=-w*A*.5)}),n.jsxs("group",{ref:u,position:[0,0,a],children:[n.jsx(X,{ref:l,position:[0,5,.1],fontSize:.8,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/RubikScribble-Regular.ttf",children:"EDGAR ZHANG"}),n.jsx(X,{ref:c,position:[0,4.3,.1],fontSize:.45,color:"#4a4a4a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Regular.ttf",children:"(EDGAR)"}),n.jsxs("mesh",{ref:f,position:[0,h,0],children:[n.jsx("planeGeometry",{args:[g,b]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",map:t,transparent:!0,side:k,depthWrite:!1})]}),n.jsx(ue,{ref:p,en:'"Understand the world with math,',zh:r("aboutMotto1"),position:[0,0,.1],fontSize:.32,color:"#555555",anchorX:"center",anchorY:"middle",sketchFont:"/portfolio/fonts/CabinSketch-Regular.ttf",italic:!0}),n.jsx(ue,{ref:m,en:'build it with code"',zh:r("aboutMotto2"),position:[0,-.5,0],fontSize:.32,color:"#555555",anchorX:"center",anchorY:"middle",sketchFont:"/portfolio/fonts/CabinSketch-Regular.ttf",italic:!0})]})},Nt={sotd:{id:"award-sotd",layout:"certificate_grid",title:"National Honors · 国家级荣誉",items:[{label:"美国大学生数学建模竞赛",date:"国际二等奖 · Honorable Mention"},{label:"“挑战杯”课外学术科技作品竞赛",date:"国家级三等奖"},{label:"全国高校商业精英挑战赛",date:"全国二等奖"},{label:"“中国中车杯”可再生能源科技作品竞赛",date:"全国三等奖"},{label:"iCAN 国际创新创业大赛 · AI 应用挑战赛",date:"全国三等奖"}],platformConfig:{label:"NATIONAL",color:"#1a1a1a",icon:"🏆"}},sotm:{id:"award-sotm",layout:"certificate_grid",title:"Provincial Honors · 省级荣誉",items:[{label:"“挑战杯”黑龙江省课外学术科技作品竞赛",date:"省一等奖"},{label:"东三省数学建模竞赛",date:"省级一等奖"},{label:"中国国际大学生创新大赛（2024）",date:"黑龙江省赛区铜奖"}],platformConfig:{label:"PROVINCIAL",color:"#1a1a1a",icon:"📅"}},other:{id:"award-other",layout:"certificate_grid",title:"Research & Innovation · 科研与双创",items:[{label:"国家级重点大创项目",date:"核心成员"},{label:"IFAC 会议论文",date:"参与作者 · 1 篇"},{label:"发明专利",date:"发明人 · 2 项"},{label:"软件著作权",date:"3 项"},{label:"神仙湖创新创业大赛（香港中文大学）",date:"入围决赛"},{label:"华为昇腾创新创业大赛（清华园）",date:"第十名"}],platformConfig:{label:"RESEARCH",color:"#1a1a1a",icon:"👑"}}},Yt=({z:a,scrollProgressRef:e})=>{const i=Mt()||Nt,{camera:o,viewport:r}=ie(),u=pe(),{openOverlay:l}=et(),{t:c}=_e(),f=s.useRef(),p=s.useRef(),m=s.useRef(),h=s.useRef(),S=s.useRef(),g=s.useRef(),b=s.useRef(),R=s.useRef(),x=s.useRef(),v=s.useRef(),d=s.useRef(),y=s.useRef(),_=s.useRef(),E=N(Y,"/portfolio/textures/about/SOTY.webp"),w=N(Y,"/portfolio/textures/about/SOTD.webp"),A=N(Y,"/portfolio/textures/about/SOTM.webp"),H=N(Y,u?"/portfolio/textures/about/SOTY.webp":"/portfolio/textures/about/SOTY_painted.webp"),P=N(Y,u?"/portfolio/textures/about/SOTD.webp":"/portfolio/textures/about/SOTD_painted.webp"),D=N(Y,u?"/portfolio/textures/about/SOTM.webp":"/portfolio/textures/about/SOTM_painted.webp"),U=N(Y,"/portfolio/textures/about/button.webp"),M=N(Y,u?"/portfolio/textures/about/button.webp":"/portfolio/textures/about/button_painted.webp");E.colorSpace=q,w.colorSpace=q,A.colorSpace=q,H.colorSpace=q,P.colorSpace=q,D.colorSpace=q,U.colorSpace=q,M.colorSpace=q;const z=2400/1760,$=894/208,j=2.5,I=.35,J=I*$,K=-j/2-I/2+.5,he=(G,F,ae)=>W=>{u||(W?(G.current&&se.to(G.current,{uProgress:1,duration:.8,ease:"power2.out",overwrite:!0}),ae.current&&ae.current.kill(),F.current&&(F.current.visible=!0,F.current.material&&(F.current.material.opacity=1))):(G.current&&se.to(G.current,{uProgress:0,duration:.5,ease:"power2.out",overwrite:!0}),ae.current=se.delayedCall(.55,()=>{F.current&&F.current.material&&(F.current.material.opacity=0)})))};return re(G=>{if(!f.current)return;const F=e?.current||0,ae=xe+F+a;if(f.current.visible=ae<Me,!f.current.visible)return;const W=a+F-55,le=-120,C=-50;let L=0;W>le&&W<C?(L=(W-le)/(C-le),L=Math.min(1,Math.max(0,L)),L=L*L):W>=C&&(L=1);const oe=-80,me=-20;let ne=0;W>oe&&W<me?(ne=(W-oe)/(me-oe),ne=Math.min(1,Math.max(0,ne)),ne=1-Math.pow(1-ne,2)):W>=me&&(ne=1);const ve=5;m.current&&(m.current.position.x=-L*ve),h.current&&(h.current.position.x=L*ve),p.current&&(p.current.position.y=.5+ne*2.5)}),n.jsxs("group",{ref:f,position:[0,2,a],children:[n.jsx(ue,{position:[0,4,0],en:"AWARDS",zh:c("aboutAwards"),fontSize:1.2,color:"#1a1a1a",anchorX:"center",anchorY:"middle",sketchFont:"/portfolio/fonts/RubikScribble-Regular.ttf"}),n.jsxs("group",{ref:m,position:[0,.5,-.5],children:[n.jsxs("mesh",{ref:g,position:[0,0,-.001],visible:!0,children:[n.jsx("planeGeometry",{args:[j*z,j]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",map:P,transparent:!0,opacity:0,side:k,alphaTest:.5})]}),n.jsxs("mesh",{children:[n.jsx("planeGeometry",{args:[j*z,j]}),n.jsx("revealBasicMaterial",{ref:S,map:w,transparent:!0,side:k,uProgress:0})]}),n.jsx(Pe,{onClick:G=>{G.stopPropagation(),l(i.sotd)},texture:U,paintedTexture:M,width:J,height:I,position:[0,K,.05],onHoverChange:he(S,g,b)}),n.jsx(X,{position:[0,.95,.01],fontSize:.45,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:"国家级"}),n.jsx(X,{position:[-.05,0,.01],fontSize:.8,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:i.sotd.items.length})]}),n.jsxs("group",{ref:h,position:[0,.5,-.2],children:[n.jsxs("mesh",{ref:x,position:[0,0,-.001],visible:!0,children:[n.jsx("planeGeometry",{args:[j*z,j]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",map:D,transparent:!0,opacity:0,side:k,alphaTest:.5})]}),n.jsxs("mesh",{children:[n.jsx("planeGeometry",{args:[j*z,j]}),n.jsx("revealBasicMaterial",{ref:R,map:A,transparent:!0,side:k,uProgress:0})]}),n.jsx(Pe,{onClick:G=>{G.stopPropagation(),l(i.sotm)},texture:U,paintedTexture:M,width:J,height:I,position:[0,K,.05],onHoverChange:he(R,x,v)}),n.jsx(X,{position:[0,.95,.01],fontSize:.45,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:"省级"}),n.jsx(X,{position:[-.05,0,.01],fontSize:.8,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:i.sotm.items.length})]}),n.jsxs("group",{ref:p,position:[0,.5,0],children:[n.jsxs("mesh",{ref:y,position:[0,0,-.001],visible:!0,children:[n.jsx("planeGeometry",{args:[j*z,j]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",map:H,transparent:!0,opacity:0,side:k,alphaTest:.5})]}),n.jsxs("mesh",{children:[n.jsx("planeGeometry",{args:[j*z,j]}),n.jsx("revealBasicMaterial",{ref:d,map:E,transparent:!0,side:k})]}),n.jsx(Pe,{onClick:G=>{G.stopPropagation(),l(i.other)},texture:U,paintedTexture:M,width:J,height:I,position:[0,K,.05],onHoverChange:he(d,y,_)}),n.jsx(X,{position:[0,.95,.01],fontSize:.45,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:"科研双创"}),n.jsx(X,{position:[-.05,0,.01],fontSize:.8,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:i.other.items.length})]})]})},Ft=({z:a,scrollProgressRef:e})=>{const{camera:t,viewport:i}=ie();pe();const{t:o}=_e(),r=s.useRef(),u=s.useRef(),l=s.useRef(),c=N(Y,"/portfolio/textures/about/bachelor_island.webp"),f=N(Y,"/portfolio/textures/about/freelancewyspa.webp");c.colorSpace=q,f.colorSpace=q;const p=2816/1536,m=p,h=p,S=4.5;return re(g=>{if(!r.current)return;const b=e?.current||0,R=xe+b+a;if(r.current.visible=R<Me,!r.current.visible)return;const x=g.clock.elapsedTime,v=a+b-55,d=-100,y=-20;let _=0;if(v>d&&v<y?(_=(v-d)/(y-d),_=Math.min(1,Math.max(0,_)),_=1-Math.pow(1-_,2)):v>=y&&(_=1),u.current){const A=-2+_*3.5;u.current.position.y=A+Math.sin(x*.5)*.2,u.current.rotation.z=Math.sin(x*.3)*.05}if(l.current){const A=-1+_*3.5;l.current.position.y=A+Math.sin(x*.4+2)*.25,l.current.rotation.z=Math.sin(x*.2+1)*-.05}}),n.jsxs("group",{ref:r,position:[0,0,a],children:[n.jsx(ue,{position:[0,5,.3],en:"JOURNEY",zh:o("aboutJourney"),fontSize:1.2,color:"#1a1a1a",anchorX:"center",anchorY:"middle",sketchFont:"/portfolio/fonts/RubikScribble-Regular.ttf"}),n.jsx(ue,{position:[0,4.2,.3],en:"My path so far...",zh:o("aboutJourneySub"),fontSize:.35,color:"#555555",anchorX:"center",anchorY:"middle",sketchFont:"/portfolio/fonts/CabinSketch-Regular.ttf"}),n.jsxs("group",{ref:u,position:[-3.5,-1,0],children:[n.jsxs("mesh",{children:[n.jsx("planeGeometry",{args:[S*m,S]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",map:c,transparent:!0,side:k})]}),n.jsx(X,{position:[.1,-.85,.1],fontSize:.3,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:"本科 · 2023-2027"})]}),n.jsxs("group",{ref:l,position:[3.5,-2,.5],children:[n.jsxs("mesh",{children:[n.jsx("planeGeometry",{args:[S*h,S]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",map:f,transparent:!0,side:k})]}),n.jsx(X,{position:[0,-.65,.1],fontSize:.42,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/CabinSketch-Bold.ttf",children:"独立开发 · 2025-NOW"})]})]})},Wt=[{texture:"/portfolio/textures/about/skill_algorithm_painted.webp",label:"算法",size:"large",x:-2.5,y:2,z:.3,phase:0},{texture:"/portfolio/textures/about/skill_fullstack_painted.webp",label:"全栈",size:"large",x:0,y:3,z:.5,phase:3},{texture:"/portfolio/textures/about/skill_product_painted.webp",label:"产品",size:"large",x:2.5,y:2.5,z:.2,phase:1.5},{texture:"/portfolio/textures/about/skill_python_painted.webp",label:"Python",size:"medium",x:-4,y:1,z:-.3,phase:.8},{texture:"/portfolio/textures/about/JSSREDNIBALON_painted.webp",label:"JavaScript",size:"medium",x:0,y:.5,z:-.4,phase:4},{texture:"/portfolio/textures/about/reactduzybalon_painted.webp",label:"React",size:"medium",x:4,y:1.5,z:-.2,phase:2.2},{texture:"/portfolio/textures/about/skill_modeling_painted.webp",label:"数学建模",size:"small",x:-5.5,y:2.5,z:-.8,phase:1.2},{texture:"/portfolio/textures/about/skill_ml_painted.webp",label:"机器学习",size:"small",x:-3,y:4.5,z:-.5,phase:3.5},{texture:"/portfolio/textures/about/skill_design_painted.webp",label:"产品设计",size:"small",x:3.5,y:4,z:-.6,phase:4.5},{texture:"/portfolio/textures/about/gitmalybalon_painted.webp",label:"Git",size:"small",x:5.5,y:3,z:-.7,phase:2.8},{texture:"/portfolio/textures/about/skill_control_painted.webp",label:"运筹与控制",size:"medium",x:-6.2,y:.2,z:-.4,phase:5.1},{texture:"/portfolio/textures/about/skill_estimation_painted.webp",label:"状态估计",size:"medium",x:6.2,y:.6,z:-.4,phase:1.9},{texture:"/portfolio/textures/about/skill_nummath_painted.webp",label:"计算数学",size:"medium",x:-7.2,y:3.6,z:-.7,phase:2.5},{texture:"/portfolio/textures/about/skill_cfd_painted.webp",label:"计算流体力学",size:"medium",x:7.2,y:4,z:-.7,phase:.4}],Vt={large:3,medium:2.2,small:1.6},Xt=({config:a,revealFactorRef:e,spreadFactorRef:t,timeRef:i})=>{const{viewport:o}=ie(),r=pe(),u=N(Y,a.texture),l=u;u.colorSpace=q;const[c,f]=s.useState(!1),[p,m]=s.useState(!1),[h,S]=s.useState(!1),g=s.useRef(0),b=s.useRef(1),R=s.useRef(0);s.useRef();const x=s.useRef(),v=s.useRef(),d=s.useRef(),y=s.useRef(),_=s.useRef(),E=s.useRef(),{globalVolume:w,isMuted:A}=tt(),H=()=>{if(E.current){const C=A?0:Le.volume*w;E.current.setVolume(C),E.current.isPlaying&&E.current.stop(),E.current.play()}},P={"reactduzybalon.webp":736/1447,"threejsduzybalon.webp":1141/1964,"GSAPduzybalon.webp":1,default_small_medium:631/1482},D=a.texture.split("/").pop().replace("_painted",""),U=P[D]||D.startsWith("skill_")&&P["reactduzybalon.webp"]||P.default_small_medium,M=Vt[a.size],z=s.useRef(),$=s.useRef(),j=s.useRef(1),I=s.useRef(1),J=s.useRef({x:0,y:0}),K=s.useRef({x:0,y:0}),he=r?.5:1,G=r?.4:1,F=r?.85:1;s.useEffect(()=>{p&&!c?document.body.style.cursor="pointer":document.body.style.cursor="auto"},[p,c]),s.useEffect(()=>{if(c){const C=setTimeout(()=>{S(!0)},3e3);return()=>clearTimeout(C)}},[c]);const ae=C=>{r||(C.stopPropagation(),c||m(!0),x.current&&se.to(x.current,{uProgress:1,duration:.8,ease:"power2.out",overwrite:!0}),y.current&&y.current.kill(),v.current&&(v.current.visible=!0),d.current&&(d.current.opacity=1))},W=C=>{r||(C.stopPropagation(),m(!1),x.current&&se.to(x.current,{uProgress:0,duration:.5,ease:"power2.out",overwrite:!0}),y.current=se.delayedCall(.55,()=>{d.current&&(d.current.opacity=0)}))};re((C,L)=>{p&&!c?j.current=1.05:(j.current=1,J.current.x=0,J.current.y=0),I.current=V.lerp(I.current,j.current,8*L),K.current.x=V.lerp(K.current.x,J.current.x,8*L),K.current.y=V.lerp(K.current.y,J.current.y,8*L),c&&(g.current=V.lerp(g.current,1,2.5*L),y.current&&y.current.kill(),x.current&&(x.current.uProgress=0)),h&&(b.current=V.lerp(b.current,0,2*L),b.current<.05&&(f(!1),m(!1),S(!1),g.current=0,b.current=1,R.current=-12,z.current&&(z.current.position.y-=12),x.current&&(x.current.opacity=1),_.current&&(_.current.fillOpacity=0),x.current&&(x.current.uProgress=0),d.current&&(d.current.opacity=0),v.current&&(v.current.visible=!1))),R.current<-.01&&(R.current=V.lerp(R.current,0,1.5*L)),x.current&&c&&(x.current.opacity=1-g.current),d.current&&c&&(d.current.opacity=1-g.current),_.current&&c&&(_.current.fillOpacity=g.current*b.current,_.current.outlineOpacity=g.current*b.current)});const le=a.x*he;return re(()=>{if(!z.current)return;const C=i.current,L=e.current,oe=t.current,me=Math.sin(C*.6+a.phase)*.3,ne=Math.sin(C*.4+a.phase*.7)*.15,ve=Math.sin(C*.3+a.phase)*.08,Ge=a.y-8,at=a.y,ct=Ge+L*(at-Ge)+me+R.current;let Ne=L*F;const ut=I.current+g.current*.4;Ne*=ut;const ye=15*G;let ge=0;a.x<-.5?ge=-oe*ye*(.5+Math.abs(a.x)/6):a.x>.5?ge=oe*ye*(.5+Math.abs(a.x)/6):ge=a.phase>3.5?oe*ye*.8:-oe*ye*.8,z.current.position.set(le+ne+ge,ct,a.z),z.current.rotation.z=ve;const Ee=Math.max(.001,Ne);z.current.scale.set(Ee,Ee,Ee),$.current&&$.current.position.set(K.current.x,K.current.y,0)}),n.jsx("group",{ref:z,position:[le,a.y-8,a.z],children:n.jsxs("group",{ref:$,children:[n.jsxs("mesh",{ref:v,visible:!0,children:[n.jsx("planeGeometry",{args:[M*U,M]}),n.jsx("meshBasicMaterial",{color:"#e0e0e0",ref:d,map:l,transparent:!0,opacity:0,side:k,alphaTest:.5,depthWrite:!1})]}),n.jsxs("mesh",{position:[0,0,.001],onClick:C=>{C.stopPropagation(),c||(f(!0),H())},onPointerOver:ae,onPointerOut:W,onPointerMove:C=>{p&&!c&&z.current&&(z.current.getWorldPosition(Ce),J.current.x=(C.point.x-Ce.x)*.15,J.current.y=(C.point.y-Ce.y)*.15)},visible:g.current<.99,children:[n.jsx("planeGeometry",{args:[M*U,M]}),n.jsx("revealBasicMaterial",{ref:x,map:u,transparent:!0,side:k,depthWrite:!1,uProgress:0})]}),c&&b.current>.01&&n.jsx(X,{ref:_,position:[0,0,.1],fontSize:M*.4,color:"#1a1a1a",anchorX:"center",anchorY:"middle",font:"/portfolio/fonts/RubikScribble-Regular.ttf",fillOpacity:0,outlineWidth:.02,outlineColor:"#fff",outlineOpacity:0,children:a.label}),n.jsx(rt,{ref:E,url:"/portfolio/sounds/baloonpoop.mp3",distanceModel:"exponential",rolloffFactor:Le.rolloff,refDistance:Le.distance,loop:!1})]})})},Zt=({z:a,scrollProgressRef:e})=>{const{camera:t,viewport:i}=ie();pe();const{t:o}=_e(),r=s.useRef(),u=s.useRef(0),l=s.useRef(0),c=s.useRef(0);return re(f=>{if(!r.current)return;const p=e?.current||0,m=xe+p+a;if(r.current.visible=m<Me,!r.current.visible)return;c.current=f.clock.elapsedTime;const h=a+p-55,S=-100,g=-25;let b=0;h>S&&h<g?(b=(h-S)/(g-S),b=Math.min(1,Math.max(0,b)),b=1-Math.pow(1-b,3)):h>=g&&(b=1),u.current=b;const R=-70,x=-40;let v=0;h>R&&h<x?(v=(h-R)/(x-R),v=Math.min(1,Math.max(0,v)),v=v*v):h>=x&&(v=1),l.current=v}),n.jsxs("group",{ref:r,position:[0,0,a],children:[n.jsx(ue,{position:[0,6,.5],en:"SKILLS",zh:o("aboutSkills"),fontSize:1.2,color:"#1a1a1a",anchorX:"center",anchorY:"middle",sketchFont:"/portfolio/fonts/RubikScribble-Regular.ttf"}),n.jsx(ue,{position:[0,5.2,.5],en:"Technologies I love working with",zh:o("aboutSkillsSub"),fontSize:.35,color:"#555555",anchorX:"center",anchorY:"middle",sketchFont:"/portfolio/fonts/CabinSketch-Regular.ttf"}),Wt.map((f,p)=>n.jsx(Xt,{config:f,revealFactorRef:u,spreadFactorRef:l,timeRef:c},p))]})};new Z;const Je=40,Oe={volume:2.5,distance:2,rolloff:.8},Qt=({showRoom:a,onReady:e,isExiting:t,isWarmup:i})=>{const{camera:o}=ie(),{isTeleporting:r,overlayContent:u}=et(),{showTutorial:l,unlockAchievement:c,hidePopup:f}=Et(),{globalVolume:p,isMuted:m}=tt(),h=m?0:Oe.volume*p,S=s.useRef();s.useEffect(()=>{S.current&&S.current.setVolume&&S.current.setVolume(h)},[h]);const g=s.useRef(u);s.useEffect(()=>{g.current=u},[u]),s.useEffect(()=>{(t||r)&&f()},[t,r,f]);const b=s.useRef(!1),R=s.useRef(0),x=25,v=s.useRef(0),d=s.useRef(0),y=s.useRef({x:0,y:0,z:0}),_=s.useRef(!1),E=s.useRef(0),w=s.useRef(0),A=s.useRef(),H=s.useRef();s.useEffect(()=>{r&&(E.current=0,w.current=0,_.current=!1,y.current={x:0,y:0,z:0},v.current=0,d.current=0)},[r]),re((D,U)=>{if(b.current||(A.current&&A.current.traverse(M=>{M.isMesh&&(M.frustumCulled=!1)}),R.current++,R.current>=x&&(A.current&&A.current.traverse(M=>{M.isMesh&&(M.frustumCulled=!0)}),b.current=!0,e?.(),!r&&!t&&(i||setTimeout(()=>l("about_fly"),2e3)))),!r&&(v.current+=d.current*U*60,d.current*=.95,Math.abs(d.current)<.001&&(d.current=0),v.current>15&&c("about_fly"),!t)){if(!_.current&&v.current>.5&&(_.current=!0,y.current={x:o.rotation.x,y:o.rotation.y,z:o.rotation.z}),_.current){const M=v.current%Je/Je;let z=Math.sin(M*Math.PI*2)*.12,$=Math.sin(M*Math.PI*4)*.05;const j=Math.min(1,(v.current-.5)/5);z*=j,$*=j;const I=1-Math.pow(.02,U);E.current=V.lerp(E.current,z,I),w.current=V.lerp(w.current,$,I),o.rotation.x=y.current.x+w.current,o.rotation.z=y.current.z+E.current}else E.current=0,w.current=0;H.current&&(H.current.rotation.x=w.current*3+.1,H.current.rotation.z=-E.current*2)}}),s.useEffect(()=>{const D=U=>{g.current||(d.current+=U.deltaY*.002)};return window.addEventListener("wheel",D,{passive:!0}),()=>window.removeEventListener("wheel",D)},[]);const P=s.useRef(0);return s.useEffect(()=>{const D=M=>{M.touches.length===1&&(P.current=M.touches[0].clientY)},U=M=>{if(!g.current&&M.touches.length===1){const z=P.current-M.touches[0].clientY;P.current=M.touches[0].clientY,d.current+=z*.005}};return window.addEventListener("touchstart",D,{passive:!0}),window.addEventListener("touchmove",U,{passive:!0}),()=>{window.removeEventListener("touchstart",D),window.removeEventListener("touchmove",U)}},[]),n.jsxs("group",{ref:A,position:[0,0,-25],children:[!i&&n.jsx(rt,{ref:S,url:"/portfolio/sounds/szumwiatru.mp3",distanceModel:"exponential",refDistance:Oe.distance,rolloffFactor:Oe.rolloff,loop:!0,autoplay:!0,volume:h}),n.jsx("group",{ref:H,position:[0,-.3,1],children:n.jsx(Pt,{scale:.8,color:"#faf8f5"})}),n.jsx(Ht,{scrollProgressRef:v}),n.jsxs("mesh",{position:[0,0,-200],children:[n.jsx("planeGeometry",{args:[300,150]}),n.jsx("meshBasicMaterial",{color:"#87CEEB",side:k})]})]})};export{Oe as AUDIO_SETTINGS,Qt as default};
