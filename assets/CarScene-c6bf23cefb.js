import{C as e,T as t,ft as n,ht as r,lt as i,w as a}from"./src-7881268399.js";import{A as o,I as s,M as c,R as l,b as u,h as d,i as f,j as p,k as m,m as h,o as g,q as _,r as v,s as y,t as b,u as x,v as S,z as C}from"./Studio-b8d184afa3.js";import{t as w}from"./MeshReflectorMaterial-b705bc042b.js";var T={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},E={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},D=r(n()),O=r(n(),1),k=D.forwardRef(({scale:e=10,frames:t=1/0,opacity:n=1,width:r=1,height:i=1,blur:a=1,near:c=0,far:u=10,resolution:d=512,smooth:f=!0,color:p=`#000000`,depthWrite:b=!1,renderOrder:x,...S},C)=>{let w=D.useRef(null),O=y(e=>e.scene),k=y(e=>e.gl),A=D.useRef(null);r*=Array.isArray(e)?e[0]:e||1,i*=Array.isArray(e)?e[1]:e||1;let[j,M,N,P,F,I,L]=D.useMemo(()=>{let e=new _(d,d),t=new _(d,d);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let n=new s(r,i).rotateX(Math.PI/2),a=new m(n),c=new o;c.depthTest=c.depthWrite=!1,c.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new h(p)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let u=new l(T),f=new l(E);return f.depthTest=u.depthTest=!1,[e,n,c,a,u,f,t]},[d,r,i,e,p]),R=e=>{P.visible=!0,P.material=F,F.uniforms.tDiffuse.value=j.texture,F.uniforms.h.value=e/256,k.setRenderTarget(L),k.render(P,A.current),P.material=I,I.uniforms.tDiffuse.value=L.texture,I.uniforms.v.value=e/256,k.setRenderTarget(j),k.render(P,A.current),P.visible=!1},z=0,B,V;return g(()=>{A.current&&(t===1/0||z<t)&&(z++,B=O.background,V=O.overrideMaterial,w.current.visible=!1,O.background=null,O.overrideMaterial=N,k.setRenderTarget(j),k.render(O,A.current),R(a),f&&R(a*.4),k.setRenderTarget(null),w.current.visible=!0,O.overrideMaterial=V,O.background=B)}),D.useImperativeHandle(C,()=>w.current,[]),D.createElement(`group`,v({"rotation-x":Math.PI/2},S,{ref:w}),D.createElement(`mesh`,{renderOrder:x,geometry:M,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},D.createElement(`meshBasicMaterial`,{transparent:!0,map:j.texture,opacity:n,depthWrite:b})),D.createElement(`orthographicCamera`,{ref:A,args:[-r/2,r/2,i/2,-i/2,c,u]}))}),A=i();function j(){let e=new u,t=2.08,n=.3,r=.76,i=.82,a=1.18,o=1.5,s=-1.45,l=.46,f=2.3,h=new p({color:`#c3260f`,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.06}),g=new c({color:`#0d0e11`,roughness:.5,metalness:.4}),_=new p({color:`#05070a`,metalness:.3,roughness:.02,clearcoat:1}),v=(t,n,r=0,i=0,a=0,o=e)=>{let s=new m(t,n);return s.position.set(r,i,a),s.castShadow=!0,o.add(s),s},y=(e,t,n)=>{let r=new S(e,{depth:t-2*n,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:4,curveSegments:18});return r.translate(0,0,-(t-2*n)/2),r.rotateY(-Math.PI/2),r},b=new C,w=.55;b.moveTo(-2.3,.42),b.lineTo(-2.3,.7),b.quadraticCurveTo(-2.3,i,-2.3+.3,i),b.lineTo(-.7,r),b.lineTo(1.1,r),b.quadraticCurveTo(1.7,.79,1.9999999999999998,.46),b.quadraticCurveTo(f,.44,f,.26),b.lineTo(f,.42),b.quadraticCurveTo(f,n,2.15,n);for(let e of[o,s])b.lineTo(e+w,n),b.lineTo(e+w,.44),b.absarc(e,l,w,0,Math.PI,!1),b.lineTo(e-w,n);b.lineTo(-2.15,n),b.quadraticCurveTo(-2.3,n,-2.3,.42),v(y(b,t,.12),h);let T=new C;T.moveTo(-.6499999999999999,.74),T.quadraticCurveTo(-.6124999999999999,1.16,-.35,a),T.lineTo(.3,a),T.quadraticCurveTo(.9800000000000001,1.1199999999999999,1.08,.74),T.lineTo(-.6499999999999999,.74),v(y(T,t*.82,.06),_);let E=new c({color:`#fff`,emissive:`#dfe9ff`,emissiveIntensity:3,toneMapped:!1}),D=new c({color:`#ff2a12`,emissive:`#ff2a12`,emissiveIntensity:3,toneMapped:!1});for(let e of[-1,1])v(new x(.55,.06,.1),E,e*t*.32,.32,2.25).rotation.y=e*-.12,v(new x(.06,.22,.9),g,e*t/2,.5800000000000001,-.2);v(new x(t*.88,.06,.06),D,0,.7,-2.32),v(new x(t*.95,.06,.55),g,0,1.24,-2.3+.35);for(let e of[-1,1])v(new x(.06,.4,.2),g,e*t*.33,1.02,-2.3+.35);v(new x(t*.8,.14,.3),g,0,.33999999999999997,-2.15);let O=new c({color:`#121212`,roughness:.9}),k=new c({color:`#d7dbe0`,metalness:1,roughness:.15}),A=new c({color:`#ffb000`}),j=[];for(let[n,r]of[[-1,o],[1,o],[-1,s],[1,s]]){let i=new u;i.position.set(n*(t/2-.12),l,r),e.add(i),v(new d(l,l,.34,32),O,0,0,0,i).rotation.z=Math.PI/2;for(let e=0;e<5;e++)v(new x(.05,l*1.15,.06),k,n*.17,0,0,i).rotation.x=e*Math.PI/5;v(new d(.08,.08,.38,12),k,0,0,0,i).rotation.z=Math.PI/2,v(new x(.1,.18,.24),A,n*.1,l*.35,.1,i),j.push(i)}return e.userData.wheels=j,e}function M({still:e}){let t=(0,O.useMemo)(j,[]),n=(0,O.useRef)(null);return g((t,r)=>{e||(n.current.rotation.y+=r*.25)}),(0,A.jsxs)(`group`,{ref:n,children:[(0,A.jsx)(`primitive`,{object:t,position:[0,0,0]}),(0,A.jsxs)(`mesh`,{"rotation-x":-Math.PI/2,position:[0,.005,0],children:[(0,A.jsx)(`ringGeometry`,{args:[3.35,3.42,128]}),(0,A.jsx)(`meshStandardMaterial`,{color:`#000`,emissive:`#ff5a1f`,emissiveIntensity:2.5,toneMapped:!1})]})]})}function N({still:e}){let t=(0,O.useRef)(null);return g((n,r)=>{e||t.current.children.forEach(e=>{e.position.z+=r*9,e.position.z>8&&(e.position.z-=48)})}),(0,A.jsx)(`group`,{ref:t,children:Array.from({length:8},(e,t)=>(0,A.jsxs)(`mesh`,{position:[0,0,8-t*6],children:[(0,A.jsx)(`torusGeometry`,{args:[7,.035,8,64,Math.PI]}),(0,A.jsx)(`meshStandardMaterial`,{color:`#000`,emissive:t%2?`#ff5a1f`:`#ffffff`,emissiveIntensity:t%2?2:.8,toneMapped:!1})]},t))})}function P({still:e}){return g(t=>{let n=e?1.4:t.clock.elapsedTime*.12,r=8.2;t.camera.position.set(Math.sin(n)*r+a.x*.8,2.1+a.y*.4+Math.sin(n*1.7)*.3,Math.cos(n)*r),t.camera.lookAt(0,.55,0)}),null}function F({live:n}){let r=e(),i=t();return(0,A.jsx)(`div`,{className:`stage`,children:(0,A.jsxs)(f,{style:{position:`absolute`,inset:0},shadows:!0,dpr:r?[1,1.3]:[1,1.8],frameloop:n?`always`:`never`,camera:{position:[6,2,6],fov:34},"aria-hidden":!0,children:[(0,A.jsx)(`color`,{attach:`background`,args:[`#070606`]}),(0,A.jsx)(`fog`,{attach:`fog`,args:[`#070606`,10,32]}),(0,A.jsx)(b,{warm:!0}),(0,A.jsx)(`ambientLight`,{intensity:.15}),(0,A.jsx)(`spotLight`,{position:[0,9,0],angle:.5,penumbra:.8,intensity:60,castShadow:!0,color:`#ffffff`}),(0,A.jsx)(M,{still:i}),(0,A.jsx)(N,{still:i}),(0,A.jsx)(P,{still:i}),(0,A.jsx)(k,{position:[0,.01,0],opacity:.75,scale:10,blur:2.2,far:3}),(0,A.jsxs)(`mesh`,{"rotation-x":-Math.PI/2,position:[0,0,0],children:[(0,A.jsx)(`planeGeometry`,{args:[80,80]}),r?(0,A.jsx)(`meshStandardMaterial`,{color:`#0b0a0a`,metalness:.7,roughness:.45}):(0,A.jsx)(w,{resolution:768,mixBlur:1,mixStrength:3,blur:[200,60],roughness:.8,depthScale:1,minDepthThreshold:.4,maxDepthThreshold:1.3,color:`#0c0a0a`,metalness:.7,mirror:.7})]})]})})}export{F as default};