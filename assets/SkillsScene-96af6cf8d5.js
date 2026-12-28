import{C as e,T as t,ft as n,ht as r,lt as i,ut as a,w as o,y as s}from"./src-7881268399.js";import{B as c,C as l,D as u,G as d,H as f,J as p,K as m,N as h,O as g,P as _,R as v,S as ee,T as te,W as y,c as b,i as x,k as ne,l as S,m as C,n as w,o as re,r as ie,s as ae,t as T,w as E,y as oe}from"./Studio-b8d184afa3.js";var D=r(n()),se=r(n(),1),ce=r(a()),O=new d,k=new d,A=new d,j=new y;function le(e,t,n){let r=O.setFromMatrixPosition(e.matrixWorld);r.project(t);let i=n.width/2,a=n.height/2;return[r.x*i+i,-(r.y*a)+a]}function ue(e,t){let n=O.setFromMatrixPosition(e.matrixWorld),r=k.setFromMatrixPosition(t.matrixWorld),i=n.sub(r),a=t.getWorldDirection(A);return i.angleTo(a)>Math.PI/2}function de(e,t,n,r){let i=O.setFromMatrixPosition(e.matrixWorld),a=i.clone();a.project(t),j.set(a.x,a.y),n.setFromCamera(j,t);let o=n.intersectObjects(r,!0);if(o.length){let e=o[0].distance;return i.distanceTo(n.ray.origin)<e}return!0}function fe(e,t){if(t instanceof h)return t.zoom;if(t instanceof _){let n=O.setFromMatrixPosition(e.matrixWorld),r=k.setFromMatrixPosition(t.matrixWorld),i=t.fov*Math.PI/180,a=n.distanceTo(r);return 1/(2*Math.tan(i/2)*a)}return 1}function pe(e,t,n){if(t instanceof _||t instanceof h){let r=O.setFromMatrixPosition(e.matrixWorld),i=k.setFromMatrixPosition(t.matrixWorld),a=r.distanceTo(i),o=(n[1]-n[0])/(t.far-t.near),s=n[1]-o*t.far;return Math.round(o*a+s)}}var M=e=>Math.abs(e)<1e-10?0:e;function N(e,t,n=``){let r=`matrix3d(`;for(let n=0;n!==16;n++)r+=M(t[n]*e.elements[n])+(n===15?`)`:`,`);return n+r}var me=(e=>t=>N(t,e))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),he=(e=>(t,n)=>N(t,e(n),`translate(-50%,-50%)`))(e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1]);function ge(e){return e&&typeof e==`object`&&`current`in e}var P=D.forwardRef(({children:e,eps:t=.001,style:n,className:r,prepend:i,center:a,fullscreen:o,portal:s,distanceFactor:c,sprite:l=!1,transform:u=!1,occlude:f,onOcclude:p,castShadow:m,receiveShadow:h,material:g,geometry:_,zIndexRange:v=[16777271,0],calculatePosition:ee=le,as:te=`div`,wrapperClass:y,pointerEvents:b=`auto`,...x},ne)=>{let{gl:S,camera:C,scene:w,size:T,raycaster:E,events:oe,viewport:se}=ae(),[O]=D.useState(()=>document.createElement(te)),k=D.useRef(null),A=D.useRef(null),j=D.useRef(0),N=D.useRef([0,0]),P=D.useRef(null),F=D.useRef(null),I=s?.current||oe.connected||S.domElement.parentNode,L=D.useRef(null),R=D.useRef(!1),z=D.useMemo(()=>f&&f!==`blending`||Array.isArray(f)&&f.length&&ge(f[0]),[f]);D.useLayoutEffect(()=>{let e=S.domElement;f&&f===`blending`?(e.style.zIndex=`${Math.floor(v[0]/2)}`,e.style.position=`absolute`,e.style.pointerEvents=`none`):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[f]),D.useLayoutEffect(()=>{if(A.current){let e=k.current=ce.createRoot(O);if(w.updateMatrixWorld(),u)O.style.cssText=`position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;`;else{let e=ee(A.current,C,T);O.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return I&&(i?I.prepend(O):I.appendChild(O)),()=>{I&&I.removeChild(O),e.unmount()}}},[I,u]),D.useLayoutEffect(()=>{y&&(O.className=y)},[y]);let B=D.useMemo(()=>u?{position:`absolute`,top:0,left:0,width:T.width,height:T.height,transformStyle:`preserve-3d`,pointerEvents:`none`}:{position:`absolute`,transform:a?`translate3d(-50%,-50%,0)`:`none`,...o&&{top:-T.height/2,left:-T.width/2,width:T.width,height:T.height},...n},[n,a,o,T,u]),V=D.useMemo(()=>({position:`absolute`,pointerEvents:b}),[b]);D.useLayoutEffect(()=>{if(R.current=!1,u){var t;(t=k.current)==null||t.render(D.createElement(`div`,{ref:P,style:B},D.createElement(`div`,{ref:F,style:V},D.createElement(`div`,{ref:ne,className:r,style:n,children:e}))))}else{var i;(i=k.current)==null||i.render(D.createElement(`div`,{ref:ne,style:B,className:r,children:e}))}});let H=D.useRef(!0);re(e=>{if(A.current){C.updateMatrixWorld(),A.current.updateWorldMatrix(!0,!1);let e=u?N.current:ee(A.current,C,T);if(u||Math.abs(j.current-C.zoom)>t||Math.abs(N.current[0]-e[0])>t||Math.abs(N.current[1]-e[1])>t){let t=ue(A.current,C),n=!1;z&&(Array.isArray(f)?n=f.map(e=>e.current):f!==`blending`&&(n=[w]));let r=H.current;if(n){let e=de(A.current,C,E,n);H.current=e&&!t}else H.current=!t;r!==H.current&&(p?p(!H.current):O.style.display=H.current?`block`:`none`);let i=Math.floor(v[0]/2),a=f?z?[v[0],i]:[i-1,0]:v;if(O.style.zIndex=`${pe(A.current,C,a)}`,u){let[e,t]=[T.width/2,T.height/2],n=C.projectionMatrix.elements[5]*t,{isOrthographicCamera:r,top:i,left:a,bottom:o,right:s}=C,u=me(C.matrixWorldInverse),d=r?`scale(${n})translate(${M(-(s+a)/2)}px,${M((i+o)/2)}px)`:`translateZ(${n}px)`,f=A.current.matrixWorld;l&&(f=C.matrixWorldInverse.clone().transpose().copyPosition(f).scale(A.current.scale),f.elements[3]=f.elements[7]=f.elements[11]=0,f.elements[15]=1),O.style.width=T.width+`px`,O.style.height=T.height+`px`,O.style.perspective=r?``:`${n}px`,P.current&&F.current&&(P.current.style.transform=`${d}${u}translate(${e}px,${t}px)`,F.current.style.transform=he(f,1/((c||10)/400)))}else{let t=c===void 0?1:fe(A.current,C)*c;O.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}N.current=e,j.current=C.zoom}}if(!z&&L.current&&!R.current){if(u){if(P.current){let e=P.current.children[0];if(e!=null&&e.clientWidth&&e!=null&&e.clientHeight){let{isOrthographicCamera:t}=C;if(t||_)x.scale&&(Array.isArray(x.scale)?x.scale instanceof d?L.current.scale.copy(x.scale.clone().divideScalar(1)):L.current.scale.set(1/x.scale[0],1/x.scale[1],1/x.scale[2]):L.current.scale.setScalar(1/x.scale));else{let t=(c||10)/400,n=e.clientWidth*t,r=e.clientHeight*t;L.current.scale.set(n,r,1)}R.current=!0}}}else{let t=O.children[0];if(t!=null&&t.clientWidth&&t!=null&&t.clientHeight){let e=1/se.factor,n=t.clientWidth*e,r=t.clientHeight*e;L.current.scale.set(n,r,1),R.current=!0}L.current.lookAt(e.camera.position)}}});let U=D.useMemo(()=>({vertexShader:u?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[u]);return D.createElement(`group`,ie({},x,{ref:A}),f&&!z&&D.createElement(`mesh`,{castShadow:m,receiveShadow:h,ref:L},_||D.createElement(`planeGeometry`,null),g||D.createElement(`shaderMaterial`,{side:2,vertexShader:U.vertexShader,fragmentShader:U.fragmentShader})))}),F=w>=125?`uv1`:`uv2`,I=new S,L=new d,R=class extends ee{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new oe([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new oe([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new l(t,6,1);return this.setAttribute(`instanceStart`,new E(n,3,0)),this.setAttribute(`instanceEnd`,new E(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new l(n,t*2,1);return this.setAttribute(`instanceColorStart`,new E(r,t,0)),this.setAttribute(`instanceColorEnd`,new E(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new p(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new S);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),I.setFromBufferAttribute(t),this.boundingBox.union(I))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new c),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)L.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(L)),L.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(L));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},z=class extends R{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},B=class extends v{constructor(e){super({type:`LineMaterial`,uniforms:f.clone(f.merge([b.common,b.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${w>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},V=new m,H=new d,U=new d,W=new m,G=new m,K=new m,_e=new d,ve=new g,q=new te,ye=new d,J=new S,Y=new c,X=new m,Z,Q;function be(e,t,n){return X.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),X.multiplyScalar(1/X.w),X.x=Q/n.width,X.y=Q/n.height,X.applyMatrix4(e.projectionMatrixInverse),X.multiplyScalar(1/X.w),Math.abs(Math.max(X.x,X.y))}function xe(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){q.start.fromBufferAttribute(i,r),q.end.fromBufferAttribute(a,r),q.applyMatrix4(n);let o=new d,s=new d;Z.distanceSqToSegment(q.start,q.end,s,o),s.distanceTo(o)<Q*.5&&t.push({point:s,pointOnLine:o,distance:Z.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[F]:null})}}function Se(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),f=-t.near;Z.at(1,K),K.w=1,K.applyMatrix4(t.matrixWorldInverse),K.applyMatrix4(r),K.multiplyScalar(1/K.w),K.x*=i.x/2,K.y*=i.y/2,K.z=0,_e.copy(K),ve.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(W.fromBufferAttribute(s,t),G.fromBufferAttribute(c,t),W.w=1,G.w=1,W.applyMatrix4(ve),G.applyMatrix4(ve),W.z>f&&G.z>f)continue;if(W.z>f){let e=W.z-G.z,t=(W.z-f)/e;W.lerp(G,t)}else if(G.z>f){let e=G.z-W.z,t=(G.z-f)/e;G.lerp(W,t)}W.applyMatrix4(r),G.applyMatrix4(r),W.multiplyScalar(1/W.w),G.multiplyScalar(1/G.w),W.x*=i.x/2,W.y*=i.y/2,G.x*=i.x/2,G.y*=i.y/2,q.start.copy(W),q.start.z=0,q.end.copy(G),q.end.z=0;let o=q.closestPointToPointParameter(_e,!0);q.at(o,ye);let l=u.lerp(W.z,G.z,o),p=l>=-1&&l<=1,m=_e.distanceTo(ye)<Q*.5;if(p&&m){q.start.fromBufferAttribute(s,t),q.end.fromBufferAttribute(c,t),q.start.applyMatrix4(a),q.end.applyMatrix4(a);let r=new d,i=new d;Z.distanceSqToSegment(q.start,q.end,i,r),n.push({point:i,pointOnLine:r,distance:Z.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[F]:null})}}}var Ce=class extends ne{constructor(e=new R,t=new B({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)H.fromBufferAttribute(t,e),U.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+H.distanceTo(U);let i=new l(r,2,1);return e.setAttribute(`instanceDistanceStart`,new E(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new E(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Z=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Q=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),Y.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Q*.5:be(r,Math.max(r.near,Y.distanceToPoint(Z.origin)),s.resolution),Y.radius+=c,Z.intersectsSphere(Y)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),J.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Q*.5:be(r,Math.max(r.near,J.distanceToPoint(Z.origin)),s.resolution),J.expandByScalar(l),Z.intersectsBox(J)!==!1&&(n?xe(this,t):Se(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(V),this.material.uniforms.resolution.value.set(V.z,V.w))}},we=class extends Ce{constructor(e=new z,t=new B({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},Te=D.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var l;let u=ae(e=>e.size),f=D.useMemo(()=>a?new Ce:new we,[a]),[p]=D.useState(()=>new B),h=(n==null||(l=n[0])==null?void 0:l.length)===4?4:3,g=D.useMemo(()=>{let r=a?new R:new z,i=e.map(e=>{let t=Array.isArray(e);return e instanceof d||e instanceof m?[e.x,e.y,e.z]:e instanceof y?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof C?e.toArray():e);r.setColors(e.flat(),h)}return r},[e,a,n,h]);return D.useLayoutEffect(()=>{f.computeLineDistances()},[e,f]),D.useLayoutEffect(()=>{o?p.defines.USE_DASH=``:delete p.defines.USE_DASH,p.needsUpdate=!0},[o,p]),D.useEffect(()=>()=>{g.dispose(),p.dispose()},[g]),D.createElement(`primitive`,ie({object:f,ref:c},s),D.createElement(`primitive`,{object:g,attach:`geometry`}),D.createElement(`primitive`,ie({object:p,attach:`material`,color:t,vertexColors:!!n,resolution:[u.width,u.height],linewidth:r??i??1,dashed:o,transparent:h===4},s)))}),$=i();function Ee(){let e=[],t=s.map((e,t)=>{let n=t/s.length*Math.PI*2-Math.PI/2;return[Math.cos(n)*2.3,Math.sin(n)*1.6,Math.sin(n*2)*.6]});return s.forEach((n,r)=>n.items.forEach((i,a)=>{let o=t[r],s=Math.atan2(o[1],o[0]),c=n.items.length,l=s+(c===1?0:(a/(c-1)-.5)*1.9);e.push({name:i,group:r,pos:[o[0]+Math.cos(l)*1.25,o[1]+Math.sin(l)*.95,o[2]+Math.sin(l)*.4]})})),{nodes:e,centers:t}}function De({active:e,setActive:n,light:r}){let{nodes:i,centers:a}=(0,se.useMemo)(Ee,[]),c=(0,se.useRef)(null),l=t();re((e,t)=>{l||(c.current.rotation.y+=t*.08),c.current.rotation.x+=(o.y*.25-c.current.rotation.x)*.05});let u=r?`#55595f`:`#9aa0a8`;return(0,$.jsxs)(`group`,{ref:c,children:[(0,$.jsxs)(`mesh`,{children:[(0,$.jsx)(`icosahedronGeometry`,{args:[.42,1]}),(0,$.jsx)(`meshPhysicalMaterial`,{color:r?`#6b6f76`:`#e5e5e5`,metalness:1,roughness:.15,clearcoat:1})]}),a.map((e,t)=>(0,$.jsxs)(`group`,{children:[(0,$.jsx)(Te,{points:[[0,0,0],e],color:u,lineWidth:1,transparent:!0,opacity:.5}),(0,$.jsxs)(`mesh`,{position:e,children:[(0,$.jsx)(`octahedronGeometry`,{args:[.16,0]}),(0,$.jsx)(`meshStandardMaterial`,{color:`#5B8CFF`,emissive:`#5B8CFF`,emissiveIntensity:1.2,toneMapped:!1})]}),(0,$.jsx)(P,{position:[e[0]*.55,e[1]*.55+.22,e[2]*.55],center:!0,zIndexRange:[5,0],children:(0,$.jsx)(`div`,{className:`label whitespace-nowrap`,style:{fontSize:`.55rem`,color:`var(--tx2)`},children:s[t].group})})]},t)),i.map(t=>{let i=e===t.name;return(0,$.jsxs)(`group`,{children:[(0,$.jsx)(Te,{points:[a[t.group],t.pos],color:i?`#5B8CFF`:u,lineWidth:i?2:1,transparent:!0,opacity:i?1:.35}),(0,$.jsxs)(`mesh`,{position:t.pos,scale:i?1.5:1,onPointerOver:e=>{e.stopPropagation(),n(t.name)},onPointerOut:()=>n(null),children:[(0,$.jsx)(`sphereGeometry`,{args:[.12,32,32]}),(0,$.jsx)(`meshPhysicalMaterial`,{color:i?`#ffffff`:r?`#6b6f76`:`#c0c0c0`,metalness:1,roughness:.1,emissive:i?`#5B8CFF`:`#000`,emissiveIntensity:i?1.5:0})]}),(0,$.jsx)(P,{position:[t.pos[0],t.pos[1]-.3,t.pos[2]],center:!0,zIndexRange:[5,0],children:(0,$.jsx)(`div`,{className:`whitespace-nowrap transition-all`,style:{font:`${i?600:500} ${i?`.82rem`:`.7rem`} var(--h)`,color:i?`var(--hi)`:`var(--tx2)`,pointerEvents:`none`},children:t.name})})]},t.name)})]})}function Oe({active:t,setActive:n,theme:r,live:i}){return(0,$.jsx)(`div`,{className:`stage`,children:(0,$.jsxs)(x,{style:{position:`absolute`,inset:0},dpr:e()?[1,1.3]:[1,1.8],frameloop:i?`always`:`never`,camera:{position:[0,0,9.2],fov:42},"aria-hidden":!0,children:[(0,$.jsx)(T,{}),(0,$.jsx)(`ambientLight`,{intensity:.4}),(0,$.jsx)(De,{active:t,setActive:n,light:r===`light`})]})})}export{Oe as default,Ee as layout};