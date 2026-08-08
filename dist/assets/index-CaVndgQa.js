import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,U as g,V as _,W as v,_ as y,a as b,b as x,c as S,d as C,f as w,g as T,h as E,i as D,j as O,k as ee,l as k,m as A,n as te,o as ne,p as re,r as ie,s as ae,t as oe,u as se,v as j,w as ce,x as le,y as ue,z as M}from"./three-Dlt57DL1.js";import{t as de}from"./gsap-CSDGkg70.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var fe=149597870.7,N=2451545,P={mercury:.22,venus:.4,earth:.42,mars:.28,jupiter:1.2,saturn:1,uranus:.75,neptune:.72},pe=3.5,me=.01,he=2e5,ge={x:0,y:180,z:350},_e=.85,ve=.65,ye=.4,be=class{composer;bloomPass;bloomEnabled=!0;static BLOOM_LAYER=1;constructor(e,t,n){e.toneMapping=4,e.toneMappingExposure=1.1,e.outputColorSpace=c,this.composer=new b(e);let r=new D(t,n);this.composer.addPass(r);let i=new g(e.domElement.width,e.domElement.height);this.bloomPass=new ie(i,ve,ye,_e),this.composer.addPass(this.bloomPass);let a=new te;this.composer.addPass(a);let o=new oe;this.composer.addPass(o)}render(){this.composer.render()}setSize(e,t,n){this.composer.setSize(e,t),this.bloomPass.resolution.set(e*n,t*n)}toggleBloom(){return this.bloomEnabled=!this.bloomEnabled,this.bloomPass.enabled=this.bloomEnabled,this.bloomEnabled}setBloomStrength(e){this.bloomPass.strength=e}setBloomRadius(e){this.bloomPass.radius=e}setBloomThreshold(e){this.bloomPass.threshold=e}},xe=class{renderer;scene;camera;controls;labelRenderer;postProcessor;_container;_width=1;_height=1;_raycaster=new a;_mouse=new g;_clickables=[];_currentFlight=null;_labels=new Map;_mode=`solar`;constructor(t){this._container=t,this._width=t.clientWidth||window.innerWidth,this._height=t.clientHeight||window.innerHeight,this.renderer=new k({antialias:!1,powerPreference:`high-performance`,alpha:!1}),this.renderer.setSize(this._width,this._height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(197384,1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,t.appendChild(this.renderer.domElement),this.scene=new p,this.scene.fog=new T(197384,2e-6),this.camera=new e(50,this._width/this._height,me,he);let{x:n,y:r,z:i}=ge;this.camera.position.set(n,r,i),this.controls=new S(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.minDistance=.5,this.controls.maxDistance=8e4,this.controls.target.set(0,0,0),this.controls.zoomSpeed=1.2,this.controls.rotateSpeed=.8,this.controls.panSpeed=.8,this.controls.touches={ONE:_.ROTATE,TWO:_.DOLLY_PAN},this.labelRenderer=new ae,this.labelRenderer.setSize(this._width,this._height),this.labelRenderer.domElement.style.cssText=`position:absolute;top:0;left:0;pointer-events:none;z-index:2;`,t.appendChild(this.labelRenderer.domElement),this.postProcessor=new be(this.renderer,this.scene,this.camera),window.addEventListener(`resize`,this._onResize),window.addEventListener(`orientationchange`,()=>setTimeout(this._onResize,150)),this._onResize()}addClickable(e){this._clickables.push(e)}pick(e,t){this._mouse.set(e/this._width*2-1,t/this._height*-2+1),this._raycaster.setFromCamera(this._mouse,this.camera);let n=this._raycaster.intersectObjects(this._clickables,!0);if(n.length===0)return null;let r=n[0].object;for(;r;){if(r.userData.planetId)return r.userData.planetId;r=r.parent}return null}flyTo(e,t,n=2){this._currentFlight&&this._currentFlight.kill();let r=new v(t*.6,t*.4,t),i=e.clone().add(r),a=this.camera.position.clone(),o=this.controls.target.clone(),s={t:0};this._currentFlight=de.to(s,{t:1,duration:n,ease:`power3.inOut`,onUpdate:()=>{this.camera.position.lerpVectors(a,i,s.t),this.controls.target.lerpVectors(o,e,s.t),this.controls.update()},onComplete:()=>{this._currentFlight=null}})}cancelFlight(){this._currentFlight&&=(this._currentFlight.kill(),null)}addLabel(e,t,n){let r=document.createElement(`div`);r.className=`planet-label`,r.textContent=t;let i=new ne(r);return i.position.set(0,0,0),i.visible=!1,n.add(i),this._labels.set(e,i),i}setLabelsVisible(e){for(let t of this._labels.values())t.visible=e}getMode(){return this._mode}setSolarMode(){this._mode=`solar`,this.flyTo(new v(0,0,0),350,2.5)}setGalaxyMode(){this._mode=`galaxy`,this.camera.position.set(200,350,1100),this.controls.target.set(0,0,0),this.controls.update()}update(){this.controls.update(),this.postProcessor.render(),this.labelRenderer.render(this.scene,this.camera)}_onResize=()=>{this._width=this._container.clientWidth||window.innerWidth,this._height=this._container.clientHeight||window.innerHeight;let e=this._width/this._height;this.camera.aspect=e,this.camera.fov=e<1?Math.min(75,50/e):50,this.camera.updateProjectionMatrix(),this.renderer.setSize(this._width,this._height),this.labelRenderer.setSize(this._width,this._height),this.postProcessor.setSize(this._width,this._height,this.renderer.getPixelRatio())};get width(){return this._width}get height(){return this._height}},Se=class{_running=!1;_lastTime=0;_frameId=0;_systems=[];_fpsFrames=0;_fpsAccum=0;_fps=60;_fpsDisplay=null;totalTime=0;constructor(){let e=document.getElementById(`hud-fps`);this._fpsDisplay=e}addSystem(e){return this._systems.push(e),()=>{this._systems=this._systems.filter(t=>t!==e)}}start(){this._running||(this._running=!0,this._lastTime=performance.now(),this._tick(this._lastTime))}stop(){this._running=!1,cancelAnimationFrame(this._frameId)}_tick=e=>{if(!this._running)return;this._frameId=requestAnimationFrame(this._tick);let t=(e-this._lastTime)*.001,n=Math.min(t,.1);this._lastTime=e,this.totalTime+=n,this._fpsAccum+=n,this._fpsFrames++,this._fpsFrames>=30&&(this._fps=Math.round(this._fpsFrames/this._fpsAccum),this._fpsAccum=0,this._fpsFrames=0,this._fpsDisplay&&(this._fpsDisplay.textContent=`${this._fps} FPS`,this._fpsDisplay.style.color=this._fps<45?`#ff4455`:`#00f0aa`));for(let e of this._systems)e(n,this.totalTime)};get fps(){return this._fps}},Ce=class{mesh;material;constructor(e=5e4,t=18e4){let n=new w,r=new Float32Array(e*3),i=new Float32Array(e*3),a=new Float32Array(e),o=[[.6,.7,1],[.7,.8,1],[.92,.95,1],[1,1,.9],[1,.98,.8],[1,.82,.6],[1,.55,.25]],s=[1e-4,.001,.01,.04,.08,.16,.71];for(let n=0;n<e;n++){let e=2*Math.PI*Math.random(),c=Math.acos(2*Math.random()-1),l=t*(.97+.03*Math.random());r[n*3+0]=l*Math.sin(c)*Math.cos(e),r[n*3+1]=l*Math.sin(c)*Math.sin(e),r[n*3+2]=l*Math.cos(c);let[u,d,f]=o[we(s)];i[n*3+0]=u*(.9+.1*Math.random()),i[n*3+1]=d*(.9+.1*Math.random()),i[n*3+2]=f*(.9+.1*Math.random()),a[n]=Math.random()<.008?3+Math.random()*4:1+Math.random()*1.5}n.setAttribute(`position`,new C(r,3)),n.setAttribute(`color`,new C(i,3)),n.setAttribute(`aSize`,new C(a,1)),this.material=new M({vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
        attribute float aSize;
        varying vec3 vColor;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (300.0 / -mvPos.z);
          gl_PointSize = clamp(gl_PointSize, 0.5, 8.0);
          gl_Position  = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        precision highp float;
        varying vec3 vColor;
        void main() {
          vec2 coord = gl_PointCoord - 0.5;
          float d    = dot(coord, coord);
          if (d > 0.25) discard;
          float brightness = exp(-d * 14.0);
          gl_FragColor = vec4(vColor * brightness, brightness);
        }
      `}),this.mesh=new u(n,this.material),this.mesh.frustumCulled=!1}addTo(e){e.add(this.mesh)}};function we(e){let t=Math.random(),n=0;for(let r=0;r<e.length;r++)if(n+=e[r],t<n)return r;return e.length-1}var Te=`varying vec2  vUv;
varying vec3  vNormal;
varying vec3  vWorldPos;
varying float vDisplace;

uniform float uTime;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float valueNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), u.x),
                 mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), u.x), u.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), u.x),
                 mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), u.x), u.y), u.z);
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * valueNoise(p);
    p  = p * 2.1 + vec3(1.7, 9.2, 4.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  vUv      = uv;
  vNormal  = normalize(normalMatrix * normal);
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;

  
  float n = fbm(normal * 2.8 + vec3(uTime * 0.04, uTime * 0.03, uTime * 0.02));
  vDisplace = n;

  vec3 displaced = position + normal * (n - 0.5) * 0.04;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}`,Ee=`precision highp float;

varying vec2  vUv;
varying vec3  vNormal;
varying vec3  vWorldPos;
varying float vDisplace;

uniform float uTime;
uniform float uEmissionStrength;  

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float valueNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), u.x),
                 mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), u.x), u.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), u.x),
                 mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), u.x), u.y), u.z);
}

float fbm(vec3 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) {
    v += a * valueNoise(p);
    p  = p * 2.1 + vec3(1.7, 9.2, 4.1);
    a *= 0.5;
  }
  return v;
}

float warpedFbm(vec3 p, float t) {
  vec3 q = vec3(fbm(p + t * 0.06),
                fbm(p + vec3(5.2, 1.3, 2.8) + t * 0.05),
                fbm(p + vec3(4.1, 8.7, 1.9) + t * 0.04));
  return fbm(p + 1.8 * q + t * 0.03);
}

void main() {
  vec3 p = vNormal * 3.5;

  
  float gran = warpedFbm(p, uTime);

  
  float cell = smoothstep(0.35, 0.65, gran);

  
  
  float spot = fbm(p * 2.5 - vec3(uTime * 0.02, 0.0, uTime * 0.015));
  float spotMask = smoothstep(0.62, 0.70, spot);   
  float penumbra = smoothstep(0.58, 0.62, spot);   

  
  vec3 cCore      = vec3(1.00, 0.98, 0.88);  
  vec3 cGranule   = vec3(1.00, 0.78, 0.25);  
  vec3 cLane      = vec3(0.95, 0.50, 0.08);  
  vec3 cSpotCore  = vec3(0.12, 0.06, 0.02);  
  vec3 cPenumbra  = vec3(0.45, 0.20, 0.05);  

  
  vec3 color = mix(cLane, cGranule, cell);
  color      = mix(color, cCore, pow(gran, 3.0) * 0.4);

  
  color = mix(color, cPenumbra, penumbra * 0.7);
  color = mix(color, cSpotCore, spotMask * 0.9);

  
  
  float limb      = dot(normalize(vNormal), normalize(vec3(0.0, 0.0, 1.0)));
  float limbFactor = clamp(limb, 0.0, 1.0);
  
  float darkening = 0.40 + 0.60 * limbFactor;
  color *= darkening;

  
  float flare = fbm(p * 1.6 + vec3(uTime * 0.07, 0.0, uTime * -0.04));
  flare = pow(max(0.0, flare - 0.45), 2.5) * 3.5;
  vec3 flareColor = vec3(1.0, 0.55, 0.10) * flare;

  color += flareColor;
  color *= uEmissionStrength;

  
  
  gl_FragColor = vec4(color, 1.0);
}`,De=class{group;light;mesh;material;uniforms;data;constructor(e,n=pe){this.data=e,this.group=new j,this.group.name=`sun`,this.uniforms={uTime:{value:0},uEmissionStrength:{value:1.6}};let a=new t(n,64,64);this.material=new M({vertexShader:Te,fragmentShader:Ee,uniforms:this.uniforms,side:0}),this.mesh=new i(a,this.material),this.mesh.name=`sun_mesh`,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);let o=new t(n*1.35,32,32),s=new r({color:new A(1,.65,.2),transparent:!0,opacity:.12,side:1,depthWrite:!1,blending:2}),c=new i(o,s);this.group.add(c);let u=new t(n*2,16,16),d=new r({color:new A(1,.82,.4),transparent:!0,opacity:.05,side:1,depthWrite:!1,blending:2});this.group.add(new i(u,d)),this.light=new l(16774624,3.5,0,1.4),this.light.position.set(0,0,0),this.group.add(this.light);let f=new se(1118498,.12);this.group.add(f),this.group.position.set(0,0,0)}update(e){this.uniforms.uTime.value=e*.001,this.mesh.rotation.y=e*5e-5}addTo(e){e.add(this.group)}setBloomLayer(e){this.mesh.layers.enable(e)}},Oe=`varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vNormal  = normalize(normalMatrix * normal);

  
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewDir   = normalize(-mvPos.xyz);

  gl_Position = projectionMatrix * mvPos;
}`,ke=`precision highp float;

varying vec3 vNormal;
varying vec3 vViewDir;

uniform vec3  uAtmosphereColor;   
uniform float uAtmospherePower;   
uniform float uAtmosphereStrength; 

void main() {
  
  
  float NdotV       = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float fresnelFactor = 1.0 - NdotV;

  
  float glow = pow(fresnelFactor, uAtmospherePower);

  
  vec3 innerColor = uAtmosphereColor * 1.15;
  vec3 outerColor = uAtmosphereColor * vec3(0.70, 0.75, 1.00);
  vec3 color      = mix(innerColor, outerColor, fresnelFactor);

  float alpha = glow * uAtmosphereStrength;
  alpha = clamp(alpha, 0.0, 0.85);

  
  gl_FragColor = vec4(color, alpha);
}`,Ae=`varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;

void main() {
  vUv      = uv;
  vNormal  = normalize(normalMatrix * normal);
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,je=`precision highp float;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;

uniform float uTime;
uniform sampler2D uTexture;       

uniform vec3  uBandColor0;        
uniform vec3  uBandColor1;        
uniform vec3  uBandColor2;        
uniform vec3  uBandColor3;        

uniform float uGRSEnabled;        
uniform vec2  uGRSCenter;         
uniform float uGRSRadius;         

float hash2(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float valueNoise2(vec2 x) {
  vec2 i = floor(x);
  vec2 f = fract(x);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1,0)), u.x),
             mix(hash2(i + vec2(0,1)), hash2(i + vec2(1,1)), u.x), u.y);
}

float turbulence(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * valueNoise2(p);
    p  = p * 2.1 + vec2(5.2, 1.3);
    a *= 0.5;
  }
  return v;
}

vec3 getBandColor(float v, float turbU) {
  
  float bandFreq = 8.0;
  float lat = (v - 0.5) * 2.0;   

  
  float band = sin(lat * bandFreq * 3.14159);
  band = band * 0.5 + 0.5;       

  
  float fineBand = sin(lat * bandFreq * 2.5 * 3.14159 + turbU * 5.0) * 0.5 + 0.5;

  
  float b = mix(band, fineBand, 0.35);
  b = clamp(b, 0.0, 1.0);

  
  float polar = 1.0 - pow(abs(lat), 2.5) * 0.4;

  
  vec3 color;
  if (b < 0.33) {
    color = mix(uBandColor0, uBandColor1, b * 3.03);
  } else if (b < 0.66) {
    color = mix(uBandColor1, uBandColor2, (b - 0.33) * 3.03);
  } else {
    color = mix(uBandColor2, uBandColor3, (b - 0.66) * 2.94);
  }

  return color * polar;
}

float grsShape(vec2 uv) {
  if (uGRSEnabled < 0.5) return 0.0;

  
  vec2 delta = uv - uGRSCenter;
  delta.x *= 0.5;  
  float d = length(delta) / uGRSRadius;

  if (d > 1.0) return 0.0;

  
  float angle = atan(delta.y, delta.x) + uTime * 0.08;
  float spiral = sin(angle * 4.0 + d * 8.0) * 0.5 + 0.5;

  return (1.0 - smoothstep(0.5, 1.0, d)) * (0.7 + 0.3 * spiral);
}

void main() {
  vec2 uv = vUv;

  
  
  float lat     = (uv.y - 0.5) * 2.0;
  float scrollU = uTime * 0.012 * (1.0 - 0.5 * abs(lat));  
  vec2  turbCoord = vec2(uv.x + scrollU, uv.y) * 4.0;

  float turb = turbulence(turbCoord + vec2(0.0, uTime * 0.006));
  turb = turb * 0.5;  

  
  float vDisp = uv.y + (turb - 0.25) * 0.07;

  vec3 bandColor = getBandColor(vDisp, turb);

  
  vec3 texColor = texture2D(uTexture, uv + vec2(scrollU * 0.5, 0.0)).rgb;
  vec3 color    = mix(texColor, bandColor, 0.55);  

  
  float grs = grsShape(uv);
  if (grs > 0.0) {
    vec3 grsColor = mix(vec3(0.75, 0.28, 0.18), vec3(0.95, 0.50, 0.35), grs);
    color = mix(color, grsColor, grs * 0.85);
  }

  
  float spec = pow(max(0.0, dot(vNormal, normalize(vec3(0.6, 0.8, 0.4)))), 8.0);
  color += vec3(0.05) * spec;

  gl_FragColor = vec4(color, 1.0);
}`;function Me(e,t,n=1e-10){let r=t>.8?Math.PI:e;for(let i=0;i<50;i++){let i=(e-r+t*Math.sin(r))/(1-t*Math.cos(r));if(r+=i,Math.abs(i)<n)break}return r}function Ne(e,t,n=50){let{a:r,e:i,period:a,M0:o}=e,s=I(e.i),c=I(e.omega),l=I(e.w),u=t-N,d=2*Math.PI/a,f=Me(ze(I(o)+d*u),i),p=Math.sin(f),m=Math.cos(f),h=Math.atan2(Math.sqrt(1-i*i)*p,m-i),g=r*(1-i*m),_=g*Math.cos(h),y=g*Math.sin(h),b=Math.cos(c),x=Math.sin(c),S=Math.cos(s),C=Math.sin(s),w=Math.cos(l),T=Math.sin(l),E=_*(b*w-x*T*S)-y*(b*T+x*w*S),D=_*(x*w+b*T*S)-y*(x*T-b*w*S),O=T*C*_+w*C*y;return new v(E*n,O*n,D*n)}function Pe(e,t=256,n=50){let{a:r,e:i}=e,a=I(e.i),o=I(e.omega),s=I(e.w),c=Math.cos(o),l=Math.sin(o),u=Math.cos(a),d=Math.sin(a),f=Math.cos(s),p=Math.sin(s),m=[];for(let e=0;e<=t;e++){let a=e/t*2*Math.PI,o=r*(1-i*i)/(1+i*Math.cos(a)),s=o*Math.cos(a),h=o*Math.sin(a),g=s*(c*f-l*p*u)-h*(c*p+l*f*u),_=s*(l*f+c*p*u)-h*(l*p-c*f*u),y=p*d*s+f*d*h;m.push(new v(g*n,y*n,_*n))}return m}var Fe=[1,100,1e3,1e4,1e5],Ie={1:`1× (Real Time)`,100:`100×`,1e3:`1,000×`,1e4:`10,000×`,1e5:`100,000×`},Le=class{currentJD;timeScale=100;isPlaying=!0;isReversed=!1;_listeners=[];constructor(e=N){this.currentJD=e}update(e){if(!this.isPlaying)return;let t=this.timeScale*e/86400;this.currentJD+=this.isReversed?-t:t;for(let e of this._listeners)e(this.currentJD)}setScale(e){this.timeScale=e}togglePlay(){return this.isPlaying=!this.isPlaying,this.isPlaying}toggleReverse(){return this.isReversed=!this.isReversed,this.isReversed}jumpToDate(e){this.currentJD=F(e)}reset(){this.currentJD=N}toDate(){return Re(this.currentJD)}onTick(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>t!==e)}}};function F(e){let t=e.getUTCFullYear(),n=e.getUTCMonth()+1,r=e.getUTCDate()+(e.getUTCHours()+e.getUTCMinutes()/60)/24,i=Math.floor((14-n)/12),a=t+4800-i,o=n+12*i-3;return r+Math.floor((153*o+2)/5)+365*a+Math.floor(a/4)-Math.floor(a/100)+Math.floor(a/400)-32045}function Re(e){let t=Math.floor(e+.5),n=e+.5-t,r=t;if(t>=2299161){let e=Math.floor((t-1867216.25)/36524.25);r=t+1+e-Math.floor(e/4)}let i=r+1524,a=Math.floor((i-122.1)/365.25),o=Math.floor(365.25*a),s=Math.floor((i-o)/30.6001),c=i-o-Math.floor(30.6001*s),l=s<14?s-1:s-13,u=l>2?a-4716:a-4715,d=n*24,f=Math.floor(d),p=Math.floor((d-f)*60);return new Date(Date.UTC(u,l-1,c,f,p))}function I(e){return Math.PI/180*e}function ze(e){let t=2*Math.PI;return(e%t+t)%t}var Be=class{object;constructor(e,t=3359846,r=.45,i=256,a=50){let o=Pe(e,i,a),s=new w().setFromPoints(o),c=new n({color:t,transparent:!0,opacity:r,depthWrite:!1,blending:2});this.object=new ce(s,c),this.object.frustumCulled=!1}setVisible(e){this.object.visible=e}setOpacity(e){this.object.material.opacity=e}addTo(e){e.add(this.object)}},Ve=[new A(.72,.48,.3),new A(.9,.8,.65),new A(.65,.4,.25),new A(.55,.48,.42)],He=[new A(.8,.7,.52),new A(.93,.88,.72),new A(.75,.65,.48),new A(.62,.58,.5)],Ue=[new A(.25,.65,.82),new A(.4,.8,.92),new A(.2,.55,.75),new A(.3,.7,.88)],We=new o;function L(e){let t=We.load(e);return t.colorSpace=c,t}var R=class{group;lod;orbitLine;data;atmMesh;atmUniforms;gasUniforms;auToScene;constructor(e,n=50){this.data=e,this.auToScene=n,this.group=new j,this.group.name=e.id;let r=Ge(e.type);this.orbitLine=new Be(e.orbit,r,.5,256,n);let a=P[e.id]??.5;this.lod=new le;let o=this.loadTextures(e),s=this.buildMaterial(e,o),c=new i(new t(a,64,64),s),l=new i(new t(a,32,32),s),u=new i(new t(a,16,16),s);c.castShadow=!0,c.receiveShadow=!0;let f=n*.8;if(this.lod.addLevel(c,0),this.lod.addLevel(l,f*2),this.lod.addLevel(u,f*6),this.group.add(this.lod),e.textures.cloudsMap){let n=L(e.textures.cloudsMap);n.colorSpace=``;let r=new d({map:n,transparent:!0,opacity:.45,depthWrite:!1,blending:1}),o=new i(new t(a*1.012,48,48),r);o.name=`clouds`,this.group.add(o)}if(e.hasAtmosphere&&e.atmosphereColor){let[n,r,o]=e.atmosphereColor;this.atmUniforms={uAtmosphereColor:{value:new A(n,r,o)},uAtmospherePower:{value:e.atmospherePower??5},uAtmosphereStrength:{value:1}};let s=new M({vertexShader:Oe,fragmentShader:ke,uniforms:this.atmUniforms,transparent:!0,depthWrite:!1,side:1,blending:2});this.atmMesh=new i(new t(a*1.08,32,32),s),this.atmMesh.name=`atmosphere`,this.group.add(this.atmMesh)}this.group.rotation.z=e.axialTilt*(Math.PI/180)}update(e,t){let n=Ne(this.data.orbit,e,this.auToScene);this.group.position.copy(n);let r=2*Math.PI/(Math.abs(this.data.rotationPeriodHrs)*3600),i=this.data.rotationPeriodHrs<0?-1:1;this.lod.rotation.y+=i*r*t*.016;let a=this.group.getObjectByName(`clouds`);a&&(a.rotation.y+=i*r*t*.016*.6),this.gasUniforms&&(this.gasUniforms.uTime.value=t)}loadTextures(e){return{map:L(e.textures.map),normal:e.textures.normalMap?L(e.textures.normalMap):void 0,specular:e.textures.specularMap?L(e.textures.specularMap):void 0}}buildMaterial(e,t){return e.hasGasGiantShader?this.buildGasGiantMaterial(e,t.map):new d({map:t.map,normalMap:t.normal,specularMap:t.specular,specular:new A(.25,.25,.25),shininess:t.specular?30:5})}buildGasGiantMaterial(e,t){let n=e.id===`jupiter`?Ve:e.id===`saturn`?He:Ue;return this.gasUniforms={uTime:{value:0},uTexture:{value:t},uBandColor0:{value:n[0].clone()},uBandColor1:{value:n[1].clone()},uBandColor2:{value:n[2].clone()},uBandColor3:{value:n[3].clone()},uGRSEnabled:{value:+(e.id===`jupiter`)},uGRSCenter:{value:new g(.28,.42)},uGRSRadius:{value:.065}},new M({vertexShader:Ae,fragmentShader:je,uniforms:this.gasUniforms})}addTo(e){e.add(this.group),this.orbitLine.addTo(e)}setOrbitVisible(e){this.orbitLine.setVisible(e)}};function Ge(e){switch(e){case`terrestrial`:return 2250154;case`gas-giant`:return 8934690;case`ice-giant`:return 2250103;default:return 3359846}}var Ke=class extends R{rings;constructor(e,t=50){super(e,t);let n=P.saturn??1,a=n*1.2,c=n*2.3,l=new s(a,c,128,4);this.remapRingUVs(l,a,c);let u=e.textures.ringMap?new o().load(e.textures.ringMap):this.generateRingTexture(),d=new r({map:u,side:2,transparent:!0,depthWrite:!1,blending:1});this.rings=new i(l,d),this.rings.name=`rings`,this.rings.rotation.x=Math.PI/2,this.group.add(this.rings)}remapRingUVs(e,t,n){let r=e.attributes.position,i=e.attributes.uv;for(let e=0;e<r.count;e++){let a=r.getX(e),o=r.getY(e),s=(Math.sqrt(a*a+o*o)-t)/(n-t);i.setXY(e,s,.5)}i.needsUpdate=!0}generateRingTexture(){let e=document.createElement(`canvas`);e.width=512,e.height=1;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,512,0);n.addColorStop(0,`rgba(120, 100, 70, 0.0)`),n.addColorStop(.1,`rgba(140, 115, 80, 0.35)`),n.addColorStop(.25,`rgba(185, 155, 105, 0.90)`),n.addColorStop(.4,`rgba(200, 170, 115, 1.00)`),n.addColorStop(.52,`rgba(175, 148, 100, 0.95)`),n.addColorStop(.56,`rgba(80, 60, 40, 0.05)`),n.addColorStop(.6,`rgba(80, 60, 40, 0.05)`),n.addColorStop(.65,`rgba(160, 135, 90, 0.85)`),n.addColorStop(.78,`rgba(155, 130, 85, 0.80)`),n.addColorStop(.9,`rgba(130, 110, 75, 0.20)`),n.addColorStop(1,`rgba(100, 80, 55, 0.0)`),t.fillStyle=n,t.fillRect(0,0,512,1);let r=new re(e);return r.needsUpdate=!0,r}},qe=class{mesh;_matrix=new h;_position=new v;_rotation=new E;_scale=new v;_quat=new f;orbitalAngles;orbitalRadii;orbitalSpeeds;orbitalHeights;constructor(e=5e3,t=50){let n=new ue(.06,0),r=new ee({color:new A(.55,.5,.45),roughness:.95,metalness:.05});this.mesh=new x(n,r,e),this.mesh.name=`asteroid_belt`,this.mesh.frustumCulled=!0,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.orbitalAngles=new Float32Array(e),this.orbitalRadii=new Float32Array(e),this.orbitalSpeeds=new Float32Array(e),this.orbitalHeights=new Float32Array(e);for(let n=0;n<e;n++){let e=Math.random()*2*Math.PI,r=(2.2+Math.random()*1)*t,i=8e-5/Math.sqrt(r/t),a=(Math.random()-.5)*1.5*t*.05;this.orbitalAngles[n]=e,this.orbitalRadii[n]=r,this.orbitalSpeeds[n]=i,this.orbitalHeights[n]=a,this._placeAsteroid(n,e,r,a)}this.mesh.instanceMatrix.needsUpdate=!0}_placeAsteroid(e,t,n,r){this._position.set(n*Math.cos(t),r,n*Math.sin(t)),this._rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let i=.4+Math.random()*1.2;this._scale.set(i,i*(.7+Math.random()*.6),i*(.7+Math.random()*.6)),this._quat.setFromEuler(this._rotation),this._matrix.compose(this._position,this._quat,this._scale),this.mesh.setMatrixAt(e,this._matrix)}update(e){let t=this.orbitalAngles.length;for(let n=0;n<t;n++)this.orbitalAngles[n]+=this.orbitalSpeeds[n]*e,this._placeAsteroid(n,this.orbitalAngles[n],this.orbitalRadii[n],this.orbitalHeights[n]);this.mesh.instanceMatrix.needsUpdate=!0}addTo(e){e.add(this.mesh)}setVisible(e){this.mesh.visible=e}},Je=class{group;material;constructor(e=15e4){this.group=new j,this.group.name=`constellations`,this.material=new n({color:3359880,transparent:!0,opacity:.3,depthWrite:!1}),this.addConstellationPairs([[[88.79,7.41],[84.05,6.35]],[[84.05,6.35],[81.28,6.96]],[[81.28,6.96],[78.63,.3]],[[88.79,7.41],[83.86,9.93]],[[83.86,9.93],[84.05,6.35]],[[78.63,.3],[78.23,-8.2]],[[78.23,-8.2],[84.91,-8.2]]],e),this.group.visible=!1}addConstellationPairs(e,t){for(let n of e){let e=n.map(([e,n])=>{let r=Math.PI/180*e,i=Math.PI/180*n;return new v(t*Math.cos(i)*Math.cos(r),t*Math.sin(i),t*Math.cos(i)*Math.sin(r))}),r=new w().setFromPoints(e),i=new m(r,this.material);this.group.add(i)}}addTo(e){e.add(this.group)}setVisible(e){this.group.visible=e}},z=`https://www.solarsystemscope.com/textures/download`,B=[{id:`mercury`,name:`Mercury`,type:`terrestrial`,orbit:{a:.387099,e:.20563,i:7.005,omega:48.331,w:29.124,M0:174.796,period:87.969},radiusKm:2439.7,massEarth:.055,gravity:3.7,tempK:440,moons:0,orbitalSpeedKms:47.36,axialTilt:.034,rotationPeriodHrs:1407.6,textures:{map:`${z}/2k_mercury.jpg`},hasAtmosphere:!1,hasGasGiantShader:!1,hasRings:!1,description:`The innermost and smallest planet. Surface temperatures swing from -180°C to 430°C.`,aliases:[`mercury`,`hermes`]},{id:`venus`,name:`Venus`,type:`terrestrial`,orbit:{a:.723332,e:.006772,i:3.395,omega:76.68,w:54.884,M0:50.115,period:224.701},radiusKm:6051.8,massEarth:.815,gravity:8.87,tempK:737,moons:0,orbitalSpeedKms:35.02,axialTilt:177.36,rotationPeriodHrs:-5832.5,textures:{map:`${z}/2k_venus_atmosphere.jpg`},hasAtmosphere:!0,atmosphereColor:[1,.92,.6],atmospherePower:4.5,hasGasGiantShader:!1,hasRings:!1,description:`The hottest planet. Dense CO₂ atmosphere creates a runaway greenhouse effect.`,aliases:[`venus`,`aphrodite`,`morning star`,`evening star`]},{id:`earth`,name:`Earth`,type:`terrestrial`,orbit:{a:1,e:.016709,i:0,omega:0,w:102.937,M0:100.464,period:365.256},radiusKm:6371,massEarth:1,gravity:9.807,tempK:288,moons:1,orbitalSpeedKms:29.78,axialTilt:23.44,rotationPeriodHrs:23.934,textures:{map:`${z}/2k_earth_daymap.jpg`,normalMap:`${z}/2k_earth_normal_map.tif`,specularMap:`${z}/2k_earth_specular_map.tif`,cloudsMap:`${z}/2k_earth_clouds.jpg`},hasAtmosphere:!0,atmosphereColor:[.25,.65,1],atmospherePower:5,hasGasGiantShader:!1,hasRings:!1,description:`Our home. The only known planet harboring life, with liquid water oceans and a nitrogen-oxygen atmosphere.`,aliases:[`earth`,`terra`,`blue marble`,`home`,`gaia`]},{id:`mars`,name:`Mars`,type:`terrestrial`,orbit:{a:1.523679,e:.093401,i:1.851,omega:49.559,w:286.502,M0:19.373,period:686.971},radiusKm:3389.5,massEarth:.107,gravity:3.72,tempK:210,moons:2,orbitalSpeedKms:24.08,axialTilt:25.19,rotationPeriodHrs:24.623,textures:{map:`${z}/2k_mars.jpg`},hasAtmosphere:!0,atmosphereColor:[.85,.38,.22],atmospherePower:6,hasGasGiantShader:!1,hasRings:!1,description:`The Red Planet. Home to Olympus Mons, the largest volcano in the Solar System, and Valles Marineris.`,aliases:[`mars`,`ares`,`red planet`]},{id:`jupiter`,name:`Jupiter`,type:`gas-giant`,orbit:{a:5.202887,e:.048498,i:1.304,omega:100.556,w:274.005,M0:20.02,period:4332.59},radiusKm:69911,massEarth:317.8,gravity:24.79,tempK:165,moons:95,orbitalSpeedKms:13.07,axialTilt:3.13,rotationPeriodHrs:9.925,textures:{map:`${z}/2k_jupiter.jpg`},hasAtmosphere:!1,hasGasGiantShader:!0,hasRings:!1,description:`The largest planet. The Great Red Spot is an anticyclonic storm larger than Earth, raging for 400+ years.`,aliases:[`jupiter`,`zeus`,`jove`,`gas giant`]},{id:`saturn`,name:`Saturn`,type:`gas-giant`,orbit:{a:9.536676,e:.053862,i:2.486,omega:113.715,w:338.717,M0:317.02,period:10759.22},radiusKm:58232,massEarth:95.16,gravity:10.44,tempK:134,moons:146,orbitalSpeedKms:9.68,axialTilt:26.73,rotationPeriodHrs:10.656,textures:{map:`${z}/2k_saturn.jpg`,ringMap:`${z}/2k_saturn_ring_alpha.png`},hasAtmosphere:!1,hasGasGiantShader:!0,hasRings:!0,description:`The Ringed Planet. Its spectacular ring system spans 282,000 km but is less than 1 km thick.`,aliases:[`saturn`,`cronos`,`ringed planet`]},{id:`uranus`,name:`Uranus`,type:`ice-giant`,orbit:{a:19.189165,e:.046381,i:.773,omega:74.006,w:96.999,M0:142.955,period:30688.5},radiusKm:25362,massEarth:14.54,gravity:8.69,tempK:76,moons:28,orbitalSpeedKms:6.8,axialTilt:97.77,rotationPeriodHrs:-17.24,textures:{map:`${z}/2k_uranus.jpg`},hasAtmosphere:!0,atmosphereColor:[.45,.85,.9],atmospherePower:4,hasGasGiantShader:!0,hasRings:!0,description:`The ice giant tilted on its side — it rotates almost perpendicular to its orbital plane.`,aliases:[`uranus`,`caelus`,`ice giant`]},{id:`neptune`,name:`Neptune`,type:`ice-giant`,orbit:{a:30.069923,e:.009456,i:1.77,omega:131.784,w:273.187,M0:256.228,period:60195},radiusKm:24622,massEarth:17.15,gravity:11.15,tempK:72,moons:16,orbitalSpeedKms:5.43,axialTilt:28.32,rotationPeriodHrs:16.11,textures:{map:`${z}/2k_neptune.jpg`},hasAtmosphere:!0,atmosphereColor:[.2,.4,.9],atmospherePower:4.5,hasGasGiantShader:!0,hasRings:!1,description:`The windiest planet — supersonic winds up to 2,100 km/h. The Great Dark Spot is an Earth-sized storm.`,aliases:[`neptune`,`poseidon`,`blue giant`]}],V={name:`Sun`,radiusKm:695700,massEarth:333e3,tempK:5778,luminosity:1,spectralClass:`G2V`,description:`Our host star — a middle-aged yellow dwarf that has burned for 4.6 billion years and will continue for another 5 billion.`,aliases:[`sun`,`sol`,`star`,`helios`]},H=[{id:`sun`,name:`Sun`,aliases:V.aliases},...B.map(e=>({id:e.id,name:e.name,aliases:e.aliases})),{id:`bootes_void`,name:`Boötes Void`,aliases:[`bootes`,`boötes void`,`great nothing`]},{id:`sloan_wall`,name:`Sloan Great Wall`,aliases:[`sloan`,`great wall`,`sgw`]},{id:`quasar_dawn`,name:`Quasar Dawn`,aliases:[`quasar`,`high redshift`,`cosmic dawn`]}],Ye=class{el;input;dropdown;_focusCallbacks=[];_selectedIndex=-1;_filtered=[];constructor(e){this.el=document.createElement(`div`),this.el.className=`search-bar-wrapper`,this.el.innerHTML=`
      <div class="search-bar glass-card" id="search-bar">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" width="16" height="16">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          id="search-input"
          class="search-input"
          type="text"
          placeholder="Search: Earth, Jupiter, Boötes Void…"
          autocomplete="off"
          spellcheck="false"
          aria-label="Search celestial objects"
          aria-autocomplete="list"
          aria-controls="search-dropdown"
        />
        <kbd class="search-kbd">/ or Ctrl+K</kbd>
      </div>
      <div class="search-dropdown glass-card hidden" id="search-dropdown" role="listbox">
      </div>
    `,e.appendChild(this.el),this.input=this.el.querySelector(`#search-input`),this.dropdown=this.el.querySelector(`#search-dropdown`),this._bindEvents()}onFocus(e){this._focusCallbacks.push(e)}_bindEvents(){this.input.addEventListener(`input`,()=>this._onInput()),this.input.addEventListener(`keydown`,e=>this._onKeyDown(e)),this.input.addEventListener(`blur`,()=>setTimeout(()=>this._hideDropdown(),200)),window.addEventListener(`keydown`,e=>{(e.key===`/`&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(e.target.tagName)||e.ctrlKey&&e.key===`k`)&&(e.preventDefault(),this.input.focus(),this.input.select())})}_onInput(){let e=this.input.value.trim().toLowerCase();if(!e){this._hideDropdown();return}this._filtered=H.filter(t=>t.name.toLowerCase().includes(e)||t.aliases.some(t=>t.includes(e))).slice(0,8),this._renderDropdown()}_renderDropdown(){if(this._filtered.length===0){this._hideDropdown();return}this._selectedIndex=-1,this.dropdown.innerHTML=this._filtered.map((e,t)=>`
      <div class="search-result" role="option" data-id="${e.id}" data-index="${t}">
        <span class="result-icon">${Xe(e.id)}</span>
        <span class="result-name">${e.name}</span>
      </div>
    `).join(``),this.dropdown.classList.remove(`hidden`),this.dropdown.querySelectorAll(`.search-result`).forEach(e=>{e.addEventListener(`mousedown`,()=>{let t=e.dataset.id;this._select(t)})})}_onKeyDown(e){e.key===`ArrowDown`?(e.preventDefault(),this._selectedIndex=Math.min(this._selectedIndex+1,this._filtered.length-1),this._highlightItem()):e.key===`ArrowUp`?(e.preventDefault(),this._selectedIndex=Math.max(this._selectedIndex-1,0),this._highlightItem()):e.key===`Enter`?(e.preventDefault(),this._selectedIndex>=0&&this._filtered[this._selectedIndex]?this._select(this._filtered[this._selectedIndex].id):this._filtered.length>0&&this._select(this._filtered[0].id)):e.key===`Escape`&&(this._hideDropdown(),this.input.blur())}_highlightItem(){this.dropdown.querySelectorAll(`.search-result`).forEach((e,t)=>e.classList.toggle(`active`,t===this._selectedIndex))}_select(e){let t=H.find(t=>t.id===e);t&&(this.input.value=t.name),this._hideDropdown(),this.input.blur();for(let t of this._focusCallbacks)t(e)}_hideDropdown(){this.dropdown.classList.add(`hidden`),this._filtered=[]}};function Xe(e){return{sun:`☀️`,mercury:`⚫`,venus:`🌕`,earth:`🌍`,mars:`🔴`,jupiter:`🟠`,saturn:`🪐`,uranus:`🔵`,neptune:`🌊`,bootes_void:`🕳️`,sloan_wall:`🧱`,quasar_dawn:`🌟`}[e]??`✦`}var Ze=class{el;visible=!1;constructor(e){this.el=document.createElement(`aside`),this.el.className=`info-panel glass-card hidden`,this.el.id=`info-panel`,this.el.setAttribute(`aria-label`,`Celestial body information`),this.el.innerHTML=`
      <button class="info-panel-close" id="info-panel-close" title="Close (Escape)" aria-label="Close panel">✕</button>
      <div class="info-panel-content" id="info-panel-content"></div>
    `,e.appendChild(this.el),document.getElementById(`info-panel-close`).addEventListener(`click`,()=>this.hide()),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.hide()})}showPlanet(e){let t=e.orbit.a,n=(t*fe).toLocaleString(),r=document.getElementById(`info-panel-content`);r.innerHTML=`
      <div class="info-type-badge ${e.type}">${Qe(e.type)}</div>
      <h2 class="info-name">${e.name}</h2>
      <p class="info-desc">${e.description}</p>

      <div class="info-grid">
        <div class="info-stat">
          <span class="info-stat-label">Radius</span>
          <span class="info-stat-value">${e.radiusKm.toLocaleString()} km</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Mass</span>
          <span class="info-stat-value">${e.massEarth.toFixed(3)} M⊕</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Surface Temp</span>
          <span class="info-stat-value">${e.tempK} K <span class="muted">(${Math.round(e.tempK-273.15)}°C)</span></span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Distance from Sun</span>
          <span class="info-stat-value">${t.toFixed(3)} AU <span class="muted">(${n} km)</span></span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Orbital Period</span>
          <span class="info-stat-value">${$e(e.orbit.period)}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Orbital Speed</span>
          <span class="info-stat-value">${e.orbitalSpeedKms.toFixed(2)} km/s</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Gravity</span>
          <span class="info-stat-value">${e.gravity.toFixed(2)} m/s²</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Axial Tilt</span>
          <span class="info-stat-value">${e.axialTilt.toFixed(2)}°</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Rotation Period</span>
          <span class="info-stat-value">${et(e.rotationPeriodHrs)}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Known Moons</span>
          <span class="info-stat-value">${e.moons}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Eccentricity</span>
          <span class="info-stat-value">${e.orbit.e.toFixed(6)}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Inclination</span>
          <span class="info-stat-value">${e.orbit.i.toFixed(3)}°</span>
        </div>
      </div>
    `,this._show()}showSun(e){let t=document.getElementById(`info-panel-content`);t.innerHTML=`
      <div class="info-type-badge star">⭐ Star</div>
      <h2 class="info-name">${e.name}</h2>
      <p class="info-desc">${e.description}</p>
      <div class="info-grid">
        <div class="info-stat">
          <span class="info-stat-label">Spectral Class</span>
          <span class="info-stat-value accent-gold">${e.spectralClass}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Radius</span>
          <span class="info-stat-value">${e.radiusKm.toLocaleString()} km</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Surface Temp</span>
          <span class="info-stat-value accent-gold">${e.tempK.toLocaleString()} K</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Mass</span>
          <span class="info-stat-value">${e.massEarth.toLocaleString()} M⊕</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Luminosity</span>
          <span class="info-stat-value">${e.luminosity} L☉</span>
        </div>
      </div>
    `,this._show()}hide(){this.el.classList.add(`hidden`),this.el.classList.remove(`panel-open`),this.visible=!1}_show(){this.el.classList.remove(`hidden`),requestAnimationFrame(()=>this.el.classList.add(`panel-open`)),this.visible=!0}};function Qe(e){return{terrestrial:`🪨 Terrestrial`,"gas-giant":`🌀 Gas Giant`,"ice-giant":`🔵 Ice Giant`,dwarf:`⚫ Dwarf Planet`}[e]??e}function $e(e){return e<365?`${e.toFixed(1)} days`:`${(e/365.25).toFixed(2)} years`}function et(e){let t=e<0?` (retrograde)`:``,n=Math.abs(e);return n<24?`${n.toFixed(2)} hrs${t}`:`${(n/24).toFixed(2)} days${t}`}var tt=class{el;tm;_dateEl=null;_onScaleToggle;_isTrueScale=!1;constructor(e,t){this.tm=t,this.el=document.createElement(`div`),this.el.className=`time-controls glass-card`,this.el.id=`time-controls`,this.el.innerHTML=`
      <div class="time-controls-inner">

        <!-- Date Display -->
        <div class="time-date-block">
          <span class="time-label">Simulation Date</span>
          <span class="time-date accent-cyan" id="time-date-display">2000 Jan 1</span>
          <span class="time-jd muted" id="time-jd-display">JD 2451545.0</span>
        </div>

        <!-- Playback Buttons -->
        <div class="time-playback">
          <button class="time-btn" id="time-btn-reverse" title="Reverse time">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M11 19V5l-9 7 9 7zm2-14v14l9-7-9-7z"/>
            </svg>
          </button>
          <button class="time-btn time-btn-play" id="time-btn-play" title="Play / Pause (Space)">
            <svg id="time-play-icon" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          </button>
          <button class="time-btn" id="time-btn-reset" title="Reset to J2000.0">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
            </svg>
          </button>
        </div>

        <!-- Time Scale -->
        <div class="time-scale-block">
          <span class="time-label">Time Scale</span>
          <div class="time-scale-pills" id="time-scale-pills">
            ${Fe.map(e=>`
              <button class="time-scale-pill ${e===100?`active`:``}"
                      data-scale="${e}"
                      title="${Ie[e]}">
                ${e>=1e3?nt(e):e+`×`}
              </button>
            `).join(``)}
          </div>
        </div>

        <!-- Visual / True Scale Toggle -->
        <div class="time-scale-toggle-block">
          <span class="time-label">Scene Scale</span>
          <button class="time-scale-toggle-btn" id="time-scale-toggle" title="Toggle true astronomical scale">
            <span id="time-scale-label">Visual Scale</span>
          </button>
        </div>

      </div>
    `,e.appendChild(this.el),this._dateEl=document.getElementById(`time-date-display`),this._bindEvents(),this.tm.onTick(()=>this._updateDateDisplay())}onScaleToggle(e){this._onScaleToggle=e}_bindEvents(){let e=document.getElementById(`time-btn-play`),t=document.getElementById(`time-play-icon`),n=`<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`,r=`<path d="M8 5v14l11-7L8 5z"/>`;e.addEventListener(`click`,()=>{let e=this.tm.togglePlay();t.innerHTML=e?n:r}),window.addEventListener(`keydown`,e=>{if(e.code===`Space`&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(e.target.tagName)){e.preventDefault();let i=this.tm.togglePlay();t.innerHTML=i?n:r}}),document.getElementById(`time-btn-reverse`).addEventListener(`click`,()=>{let e=this.tm.toggleReverse();document.getElementById(`time-btn-reverse`).classList.toggle(`active`,e)}),document.getElementById(`time-btn-reset`).addEventListener(`click`,()=>{this.tm.reset()}),document.getElementById(`time-scale-pills`).addEventListener(`click`,e=>{let t=e.target.closest(`.time-scale-pill`);if(!t)return;let n=parseInt(t.dataset.scale??`100`);this.tm.setScale(n),document.querySelectorAll(`.time-scale-pill`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`)}),document.getElementById(`time-scale-toggle`).addEventListener(`click`,()=>{this._isTrueScale=!this._isTrueScale;let e=document.getElementById(`time-scale-label`);e.textContent=this._isTrueScale?`True Scale`:`Visual Scale`,document.getElementById(`time-scale-toggle`).classList.toggle(`active`,this._isTrueScale),this._onScaleToggle?.(this._isTrueScale)})}_updateDateDisplay(){if(!this._dateEl)return;let e=this.tm.toDate();this._dateEl.textContent=e.toUTCString().slice(0,16);let t=document.getElementById(`time-jd-display`);t&&(t.textContent=`JD ${this.tm.currentJD.toFixed(1)}`)}};function nt(e){return e>=1e6?`${e/1e6}M×`:e>=1e3?`${e/1e3}k×`:`${e}×`}var rt=class{el;states=new Map;constructor(e,t,n,r,i,a){let o=[{id:`bloom`,icon:`✦`,label:`Bloom`,title:`Toggle UnrealBloom post-processing (B)`,default:!0,onToggle:()=>n.toggleBloom()},{id:`orbit-lines`,icon:`○`,label:`Orbits`,title:`Toggle orbital path lines (L)`,default:!0,onToggle:e=>r.forEach(t=>t.setOrbitVisible(e))},{id:`labels`,icon:`🏷`,label:`Labels`,title:`Toggle planet name labels (N)`,default:!1,onToggle:e=>t.setLabelsVisible(e)},{id:`ecliptic`,icon:`⊕`,label:`Ecliptic`,title:`Toggle ecliptic grid (G)`,default:!1,onToggle:e=>{a.visible=e}},{id:`constellations`,icon:`✧`,label:`Stars`,title:`Toggle constellation lines (C)`,default:!1,onToggle:e=>i.setVisible(e)},{id:`fullscreen`,icon:`⛶`,label:`Full`,title:`Toggle Fullscreen (F)`,default:!1,onToggle:()=>this._toggleFullscreen()}];this.el=document.createElement(`div`),this.el.className=`hud-toggles glass-card`,this.el.id=`hud-toggles`,this.el.innerHTML=o.map(e=>`
      <button
        class="hud-toggle-btn ${e.default?`active`:``}"
        id="toggle-${e.id}"
        title="${e.title}"
        aria-pressed="${e.default}"
        aria-label="${e.label}"
      >
        <span class="toggle-icon">${e.icon}</span>
        <span class="toggle-label">${e.label}</span>
      </button>
    `).join(``),e.appendChild(this.el),o.forEach(e=>this.states.set(e.id,e.default)),o.forEach(e=>{document.getElementById(`toggle-${e.id}`).addEventListener(`click`,()=>{let t=!(this.states.get(e.id)??!1);this.states.set(e.id,t);let n=document.getElementById(`toggle-${e.id}`);n.classList.toggle(`active`,t),n.setAttribute(`aria-pressed`,String(t)),e.onToggle(t)})}),window.addEventListener(`keydown`,e=>{if([`INPUT`,`TEXTAREA`,`SELECT`].includes(e.target.tagName))return;let t=e.key.toLowerCase();t===`b`&&document.getElementById(`toggle-bloom`).click(),t===`l`&&document.getElementById(`toggle-orbit-lines`).click(),t===`n`&&document.getElementById(`toggle-labels`).click(),t===`g`&&document.getElementById(`toggle-ecliptic`).click(),t===`c`&&document.getElementById(`toggle-constellations`).click(),t===`f`&&document.getElementById(`toggle-fullscreen`).click()})}_toggleFullscreen(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}},it=`attribute float aColorParam;
attribute float aSpawnOrder;
attribute float aRedshift;
attribute float aIsQSO;
attribute float aLandmarkId;

uniform float uPlotProgress;
uniform float uMinZ;
uniform float uMaxZ;
uniform float uPointSize;
uniform float uTime;
uniform float uHDRExposure;
uniform vec3 uHighlightCenter;
uniform float uHighlightRadius;
uniform float uHighlightActive;
uniform float uPlotSpeed; // Galaxies per second

varying float vColorParam;
varying float vAlpha;
varying float vSpawnFlash;
varying float vIsQSO;
varying float vIsHighlighted;
varying float vLandmarkId;

void main() {
  vColorParam = aColorParam;
  vIsQSO = aIsQSO;
  vLandmarkId = aLandmarkId;

  // 1. One-by-One Plotting Filter
  if (aSpawnOrder > uPlotProgress) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0); // Outside clip space
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }

  // 2. Redshift Range Filter (minZ .. maxZ)
  if (aRedshift < uMinZ || aRedshift > uMaxZ) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }

  // 3. Transform to eye space
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  float dist = length(mvPosition.xyz);

  // 4. Ricky Reusser Inverse Intensity & Point Size Correction
  // Scales point size inversely with camera distance to prevent blowout when zooming out
  // and dimness when zooming in.
  float baseSize = uPointSize * (aIsQSO > 0.5 ? 1.45 : 1.15);
  float sizeDistFactor = clamp(450.0 / max(dist, 8.0), 0.45, 5.0);
  float ptSize = baseSize * sizeDistFactor;

  // 5. Super Slow Motion & Standard Birth Flash Effect
  // In Super Slow-Mo (e.g., speed <= 25/sec), make the birth starburst window wider and dramatic
  float spawnWindow = clamp(2.5 / max(1.0, uPlotSpeed), 0.002, 0.06);
  float timeSinceSpawn = (uPlotProgress - aSpawnOrder);
  float flash = 0.0;
  if (timeSinceSpawn >= 0.0 && timeSinceSpawn < spawnWindow) {
    float normFlash = 1.0 - (timeSinceSpawn / spawnWindow);
    // Smooth quadratic pulse
    flash = pow(normFlash, 1.5);
    // Expand point size dramatically on spawn for a supernova creation burst!
    ptSize *= (1.0 + flash * 3.5);
  }
  vSpawnFlash = flash;

  // 6. Highlight sphere (e.g. Boötes Void or Sloan Great Wall highlight)
  float highlighted = 0.0;
  if (uHighlightActive > 0.5) {
    float dHighlight = distance(position, uHighlightCenter);
    if (dHighlight < uHighlightRadius) {
      highlighted = 1.0;
      ptSize *= 1.5;
    }
  }
  vIsHighlighted = highlighted;

  // 7. Inverse camera distance alpha scaling (tonemapping prep)
  float densityComp = clamp(dist / 350.0, 0.35, 1.0);
  vAlpha = densityComp * uHDRExposure;
  if (highlighted > 0.5) {
    vAlpha = min(1.0, vAlpha * 1.8);
  }

  gl_PointSize = clamp(ptSize, 1.5, 48.0);
  gl_Position = projectionMatrix * mvPosition;
}
`,at=`precision highp float;

varying float vColorParam;
varying float vAlpha;
varying float vSpawnFlash;
varying float vIsQSO;
varying float vIsHighlighted;
varying float vLandmarkId;

// Scientific SDSS redshift color palettes
vec3 getGalaxyColor(float t) {
  // 0.0 -> warm white, 0.5 -> golden yellow/orange, 1.0 -> crimson red
  vec3 c0 = vec3(1.00, 0.99, 0.97);
  vec3 c1 = vec3(1.00, 0.78, 0.38);
  vec3 c2 = vec3(0.96, 0.22, 0.14);

  if (t < 0.5) {
    return mix(c0, c1, t * 2.0);
  } else {
    return mix(c1, c2, (t - 0.5) * 2.0);
  }
}

vec3 getQSOColor(float t) {
  // 0.0 -> cyan, 0.33 -> sapphire blue, 0.66 -> magenta violet, 1.0 -> deep red
  vec3 c0 = vec3(0.15, 0.95, 1.00);
  vec3 c1 = vec3(0.25, 0.55, 1.00);
  vec3 c2 = vec3(0.85, 0.32, 0.95);
  vec3 c3 = vec3(0.98, 0.20, 0.35);

  if (t < 0.33) {
    return mix(c0, c1, t * 3.03);
  } else if (t < 0.66) {
    return mix(c1, c2, (t - 0.33) * 3.03);
  } else {
    return mix(c2, c3, (t - 0.66) * 2.94);
  }
}

void main() {
  vec2 coord = gl_PointCoord - vec2(0.5);
  float distSq = dot(coord, coord);
  float r = sqrt(distSq);

  // Circular clip
  if (distSq > 0.25) {
    discard;
  }

  // Ultra-crisp Crystal Core + Smooth Diffuse Halo for Retina/4K clarity
  float core = exp(-distSq * 50.0);       // Sharp central kernel
  float innerGlow = exp(-distSq * 18.0);  // Diamond inner halo
  float outerHalo = exp(-distSq * 6.0);   // Soft outer nebula glow
  float shape = max(core, mix(outerHalo, innerGlow, 0.75));

  vec3 baseColor;
  if (vColorParam < 0.5) {
    float t = clamp(vColorParam * 2.0, 0.0, 1.0);
    baseColor = getGalaxyColor(t);
  } else {
    float t = clamp((vColorParam - 0.5) * 2.0, 0.0, 1.0);
    baseColor = getQSOColor(t);
  }

  // Highlight color boost (e.g. Boötes void or Sloan Wall)
  if (vIsHighlighted > 0.5) {
    baseColor = mix(baseColor, vec3(0.2, 1.0, 0.85), 0.55);
    shape = max(shape, outerHalo * 1.6);
  }

  // Magical Supernova Creation Ring & Sparkle on Spawn
  if (vSpawnFlash > 0.005) {
    // Expanding creation shockwave ring
    float ringRadius = 0.38 * (1.0 - vSpawnFlash);
    float ring = exp(-pow(r - ringRadius, 2.0) * 120.0) * vSpawnFlash * 1.8;

    vec3 flashColor = vec3(1.0, 1.0, 0.98);
    baseColor = mix(baseColor, flashColor, vSpawnFlash * 0.8);
    shape = min(1.0, shape * (1.0 + vSpawnFlash * 3.0) + ring);
  }

  // Tonemap-ready HDR output with boosted core brightness
  float alpha = clamp(shape * vAlpha, 0.0, 1.0);
  if (alpha < 0.008) {
    discard;
  }

  // Boost bright core for crystal clear appearance
  vec3 hdrColor = baseColor * (0.88 + 0.65 * core + 0.35 * innerGlow);

  gl_FragColor = vec4(hdrColor, alpha);
}
`,U={H0:67.4,Omega_m:.315,Omega_lambda:.685,c:299792.458,get DH(){return this.c/this.H0},get TH_Gyr(){return 1/this.H0*977.79222137}};function W(e){let t=1+e;return Math.sqrt(U.Omega_m*(t*t*t)+U.Omega_lambda)}var G=4e3,K=7.5,q=new Float64Array(G*3);function ot(){let e=0,t=0,n=K/3999;for(let r=0;r<G;r++){let i=r*n;if(q[r*3+0]=i,q[r*3+1]=e,q[r*3+2]=t,r<3999){let r=i,a=i+n*.5,o=i+n,s=1/W(r),c=1/W(a),l=1/W(o),u=n/6*(s+4*c+l)*U.DH,d=1/((1+r)*W(r)),f=1/((1+a)*W(a)),p=1/((1+o)*W(o)),m=n/6*(d+4*f+p)*U.TH_Gyr;e+=u,t+=m}}}ot();function J(e){if(e<=0)return 0;e>=K&&(e=7.4999);let t=e/K*3999,n=Math.floor(t),r=t-n,i=q[n*3+1];return i+r*(q[Math.min(n+1,3999)*3+1]-i)}function st(e){if(e<=0)return 0;e>=K&&(e=7.4999);let t=e/K*3999,n=Math.floor(t),r=t-n,i=q[n*3+2];return i+r*(q[Math.min(n+1,3999)*3+2]-i)}function ct(e,t,n,r=!1){let i=e*Math.PI/180,a=t*Math.PI/180,o=J(n),s=st(n),c=Math.cos(a),l=o*c*Math.cos(i),u=o*c*Math.sin(i),d=o*Math.sin(a),f=0;return f=r?.5+Math.max(0,Math.min((n-.1)/6.8,.999))*.499:Math.max(0,Math.min((n-.01)/.38,.999))*.499,{x:l,y:u,z:d,distanceMpc:o,lookbackGyr:s,colorParam:f,raDeg:e,decDeg:t,redshift:n,isQSO:r}}function Y(e,t,n){let r=e*374761393+t*668265263+n*1274126177;return r=(r^r>>13)*1274126177,(r^r>>16)&2147483647}function X(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=Y(r,i,a)/2147483647,u=Y(r+1,i,a)/2147483647,d=Y(r,i+1,a)/2147483647,f=Y(r+1,i+1,a)/2147483647,p=Y(r,i,a+1)/2147483647,m=Y(r+1,i,a+1)/2147483647,h=Y(r,i+1,a+1)/2147483647,g=Y(r+1,i+1,a+1)/2147483647,_=o*o*(3-2*o),v=s*s*(3-2*s),y=c*c*(3-2*c),b=l*(1-_)+u*_,x=d*(1-_)+f*_,S=p*(1-_)+m*_,C=h*(1-_)+g*_,w=b*(1-v)+x*v,T=S*(1-v)+C*v;return w*(1-y)+T*y}function lt(e,t,n){let r=.015,i=.04,a=.09,o=X(e*r,t*r,n*r),s=X(e*i,t*i,n*i),c=X(e*a,t*a,n*a);return 1-((Math.abs(o-.5)*2)**.6*.5+(Math.abs(s-.5)*2)**.8*.35+c*.15)}var Z={ra:218,dec:46,z:.055,distanceMpc:250,radiusMpc:32},Q={ra:175,dec:5,z:.073,distanceMpc:325};function ut(e,t,n){let r=(e-Z.ra)*Math.cos(t*Math.PI/180),i=t-Z.dec,a=Math.sqrt(r*r+i*i)*(Math.PI/180)*n,o=Math.abs(n-Z.distanceMpc);return Math.sqrt(a*a+o*o)<Z.radiusMpc}function dt(e,t,n){let r=e-Q.ra,i=t-Q.dec,a=Math.abs(n-Q.distanceMpc);return Math.abs(r)<25&&Math.abs(i)<8&&a<18}function ft(e=24e4){let t=Math.floor(e*.78);e-t;let n=new Float32Array(e*3),r=new Float32Array(e),i=new Float32Array(e),a=new Uint8Array(e),o=new Uint8Array(e),s=new Float32Array(e),c=new Float32Array(e),l=new Float32Array(e),u=new Float32Array(e),d=0;for(;d<t;){let e=Math.random()<.65,t,f;e?(t=115+Math.random()*140,f=-8+Math.random()*70):(t=Math.random()<.5?310+Math.random()*50:Math.random()*50,f=-12+Math.random()*45);let p=.001+Math.random()**1.6*.4;Math.random()<.15&&(p=.001+Math.random()*.3);let m=J(p),h=Math.cos(f*Math.PI/180),g=m*h*Math.cos(t*Math.PI/180),_=m*h*Math.sin(t*Math.PI/180),v=m*Math.sin(f*Math.PI/180),y=ut(t,f,m);if(y&&Math.random()<.98)continue;let b=dt(t,f,m),x=lt(g,_,v);if(!b&&Math.random()>x**1.8*1.3&&Math.random()<.82)continue;let S=d*3;n[S+0]=g,n[S+1]=_,n[S+2]=v,r[d]=Math.max(0,Math.min((p-.01)/.4,.999))*.499,i[d]=p,a[d]=0,y?o[d]=1:b?o[d]=2:o[d]=0,s[d]=Math.min(p/.45,1)*.5,c[d]=t%360/360*.8+(f+20)/100*.2,l[d]=1-x,u[d]=Math.random(),d++}for(;d<e;){let e=Math.random()<.65,t,f;e?(t=115+Math.random()*140,f=-8+Math.random()*70):(t=Math.random()<.5?310+Math.random()*50:Math.random()*50,f=-12+Math.random()*45);let p=.15+Math.random()**2*6.8,m=J(p),h=Math.cos(f*Math.PI/180),g=m*h*Math.cos(t*Math.PI/180),_=m*h*Math.sin(t*Math.PI/180),v=m*Math.sin(f*Math.PI/180),y=d*3;n[y+0]=g,n[y+1]=_,n[y+2]=v,r[d]=.5+Math.max(0,Math.min((p-.15)/6.85,.999))*.499,i[d]=p,a[d]=1,o[d]=p>=4?3:0,s[d]=.5+Math.min((p-.45)/6.6,1)*.5,c[d]=t%360/360*.8+(f+20)/100*.2,l[d]=Math.random(),u[d]=Math.random(),d++}return $(s),$(c),$(l),$(u),{count:e,positions:n,colorParams:r,redshifts:i,isQSOArray:a,landmarkIds:o,orders:{redshift:s,scan:c,filaments:l,random:u}}}function $(e){let t=1/0,n=-1/0;for(let r=0;r<e.length;r++)e[r]<t&&(t=e[r]),e[r]>n&&(n=e[r]);let r=n-t||1;for(let n=0;n<e.length;n++)e[n]=(e[n]-t)/r}function pt(e,t,n=0,r=.3,i=50){let a=new Int32Array(i),o=new Int32Array(i),s=(r-n)/i,c=0,l=0,u=0;for(let d=0;d<e.length;d++){let f=e[d];if(f>=n&&f<=r){let e=Math.min(Math.floor((f-n)/s),i-1);t[d]===0?(a[e]++,l++):(o[e]++,u++),c++}}return{minZ:n,maxZ:r,numBins:i,dz:s,galaxyBins:a,qsoBins:o,totalInRegion:c,galaxiesInRegion:l,qsosInRegion:u}}function mt(e){let t=e.trim().split(`
`);if(t.length<=1)throw Error(`CSV contains no rows`);let n=t[0].toLowerCase().split(`,`).map(e=>e.trim().replace(/['"]/g,``)),r=n.indexOf(`ra`),i=n.indexOf(`dec`),a=n.indexOf(`z`),o=n.findIndex(e=>e.includes(`class`)||e.includes(`type`));if(r===-1||i===-1||a===-1)throw Error(`CSV must contain 'ra', 'dec', and 'z' columns.`);let s=t.length-1,c=new Float32Array(s*3),l=new Float32Array(s),u=new Float32Array(s),d=new Uint8Array(s),f=new Uint8Array(s),p=new Float32Array(s),m=new Float32Array(s),h=new Float32Array(s),g=new Float32Array(s),_=0;for(let e=1;e<t.length;e++){let n=t[e].split(`,`).map(e=>e.trim().replace(/['"]/g,``));if(n.length<3)continue;let s=parseFloat(n[r]),v=parseFloat(n[i]),y=parseFloat(n[a]),b=o!==-1&&(n[o].toUpperCase()===`QSO`||n[o].toUpperCase()===`QUASAR`);if(isNaN(s)||isNaN(v)||isNaN(y)||y<=0)continue;let x=ct(s,v,y,b),S=_*3;c[S+0]=x.x,c[S+1]=x.y,c[S+2]=x.z,l[_]=x.colorParam,u[_]=y,d[_]=+!!b,f[_]=0,p[_]=Math.min(y/7,1),m[_]=s%360/360,h[_]=Math.random(),g[_]=Math.random(),_++}return $(p),$(m),$(h),$(g),{count:_,positions:c.subarray(0,_*3),colorParams:l.subarray(0,_),redshifts:u.subarray(0,_),isQSOArray:d.subarray(0,_),landmarkIds:f.subarray(0,_),orders:{redshift:p.subarray(0,_),scan:m.subarray(0,_),filaments:h.subarray(0,_),random:g.subarray(0,_)}}}var ht=class{constructor(t){this.container=t,this.width=t.clientWidth||window.innerWidth,this.height=t.clientHeight||window.innerHeight,this.renderer=new k({antialias:!0,powerPreference:`high-performance`,alpha:!1}),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(263176,1),t.appendChild(this.renderer.domElement),this.scene=new p,this.camera=new e(50,this.width/this.height,1,3e4),this.camera.position.set(200,350,1100),this.controls=new S(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.05,this.controls.maxDistance=2e4,this.controls.minDistance=5,this.controls.target.set(0,0,0),this.uniforms={uPlotProgress:{value:1},uMinZ:{value:0},uMaxZ:{value:.3},uPointSize:{value:3.8},uTime:{value:0},uHDRExposure:{value:1.3},uHighlightActive:{value:0},uHighlightCenter:{value:new v(0,0,0)},uHighlightRadius:{value:40},uPlotSpeed:{value:4500}},this.createCosmicLandmarkBeacons(),this.cameraFlight=null,this.autoOrbit=!1,this.orbitSpeedRadPerSec=.06,window.addEventListener(`resize`,this.onResize.bind(this)),window.addEventListener(`orientationchange`,()=>{setTimeout(()=>this.onResize(),150)}),this.onResize()}createCosmicLandmarkBeacons(){let e=new j,n=new t(1,32,32),a=new r({color:35071}),o=new i(n,a),c=new t(1.6,32,32),l=new r({color:57343,transparent:!0,opacity:.35,side:1}),u=new i(c,l);e.add(o),e.add(u),this.earthMarker=e,this.scene.add(this.earthMarker);let d=new j;[100,500,1e3].forEach(e=>{let t=new s(e-.5,e,64),n=new r({color:3359846,side:2,transparent:!0,opacity:.18}),a=new i(t,n);a.rotation.x=Math.PI/2,d.add(a)}),this.scene.add(d);let f=Math.cos(Z.dec*Math.PI/180),p=Z.distanceMpc*f*Math.cos(Z.ra*Math.PI/180),m=Z.distanceMpc*f*Math.sin(Z.ra*Math.PI/180),h=Z.distanceMpc*Math.sin(Z.dec*Math.PI/180);this.bootesCenter=new v(p,m,h);let g=new t(Z.radiusMpc,24,16),_=new r({color:16724821,wireframe:!0,transparent:!0,opacity:0,depthWrite:!1});this.bootesSphere=new i(g,_),this.bootesSphere.position.copy(this.bootesCenter),this.scene.add(this.bootesSphere);let y=Math.cos(Q.dec*Math.PI/180),b=Q.distanceMpc*y*Math.cos(Q.ra*Math.PI/180),x=Q.distanceMpc*y*Math.sin(Q.ra*Math.PI/180),S=Q.distanceMpc*Math.sin(Q.dec*Math.PI/180);this.sloanCenter=new v(b,x,S)}loadDataset(e){this.pointsMesh&&(this.scene.remove(this.pointsMesh),this.pointsMesh.geometry.dispose()),this.catalogData=e;let t=new w;t.setAttribute(`position`,new C(e.positions,3)),t.setAttribute(`aColorParam`,new C(e.colorParams,1)),t.setAttribute(`aRedshift`,new C(e.redshifts,1)),t.setAttribute(`aIsQSO`,new C(e.isQSOArray,1)),t.setAttribute(`aLandmarkId`,new C(e.landmarkIds,1)),this.currentOrderKey=`redshift`,t.setAttribute(`aSpawnOrder`,new C(e.orders.redshift,1));let n=new M({vertexShader:it,fragmentShader:at,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:2});this.pointsMesh=new u(t,n),this.scene.add(this.pointsMesh),this.flyToLandmark(`overview`,!0)}setPlottingOrder(e){if(!this.catalogData||!this.catalogData.orders[e])return;this.currentOrderKey=e;let t=this.pointsMesh.geometry.getAttribute(`aSpawnOrder`);t.array.set(this.catalogData.orders[e]),t.needsUpdate=!0}setRedshiftRange(e,t){this.uniforms.uMinZ.value=e,this.uniforms.uMaxZ.value=t}setPlotProgress(e){this.uniforms.uPlotProgress.value=Math.max(0,Math.min(1,e))}setPlotSpeed(e){this.uniforms.uPlotSpeed.value=e}setPointSize(e){this.uniforms.uPointSize.value=e}setHDRExposure(e){this.uniforms.uHDRExposure.value=e}setTransparentBackground(e){this.isTransparentBg=e,e?this.renderer.setClearColor(0,0):this.renderer.setClearColor(263176,1)}toggleTransparentBackground(){return this.setTransparentBackground(!this.isTransparentBg),this.isTransparentBg}toggleAutoOrbit(){return this.autoOrbit=!this.autoOrbit,this.autoOrbit}zoomAtScreenPoint(e,t,n=`in`){let r=new g(e/this.width*2-1,-(t/this.height)*2+1),i=new a;i.setFromCamera(r,this.camera),i.params.Points&&(i.params.Points.threshold=25);let o=new v,s=!1;if(this.pointsMesh){let e=i.intersectObject(this.pointsMesh);e.length>0&&(o.copy(e[0].point),s=!0)}if(!s){let e=this.camera.getWorldDirection(new v),t=new O().setFromNormalAndCoplanarPoint(e.clone().negate(),this.controls.target),n=new v;i.ray.intersectPlane(t,n)?o.copy(n):o.copy(this.controls.target)}let c=this.camera.position.clone().sub(this.controls.target),l=c.length(),u=l;u=n===`in`?Math.max(15,l*.35):Math.min(18e3,l*2.5);let d=o.clone().add(c.clone().normalize().multiplyScalar(u));return this.smoothFlyTo(d,o,1600),o}smoothFlyTo(e,t,n=1600){this.cameraFlight={startCam:this.camera.position.clone(),endCam:e,startTarget:this.controls.target.clone(),endTarget:t,startTime:performance.now(),duration:n}}highlightLandmark(e){e===`bootes`?(this.uniforms.uHighlightActive.value=1,this.uniforms.uHighlightCenter.value.copy(this.bootesCenter),this.uniforms.uHighlightRadius.value=Z.radiusMpc*1.15,this.bootesSphere.material.opacity=.35):(this.uniforms.uHighlightActive.value=0,this.bootesSphere.material.opacity=0)}flyToLandmark(e,t=!1){let n=new v(0,0,0),r=new v(200,350,1100);if(e===`earth`?(n.set(0,0,0),r.set(40,60,150),this.highlightLandmark(`none`)):e===`bootes`?(n.copy(this.bootesCenter),r.copy(this.bootesCenter).add(new v(120,80,150)),this.highlightLandmark(`bootes`)):e===`sloan_wall`?(n.copy(this.sloanCenter),r.copy(this.sloanCenter).add(new v(-150,120,200)),this.highlightLandmark(`none`)):e===`quasar_dawn`?(n.set(0,0,0),r.set(1200,2400,4800),this.highlightLandmark(`none`)):(n.set(0,0,0),r.set(200,500,1350),this.highlightLandmark(`none`)),t){this.camera.position.copy(r),this.controls.target.copy(n),this.controls.update();return}this.cameraFlight={startCam:this.camera.position.clone(),endCam:r,startTarget:this.controls.target.clone(),endTarget:n,startTime:performance.now(),duration:1800}}onResize(){if(!this.container)return;this.width=this.container.clientWidth||window.innerWidth,this.height=this.container.clientHeight||window.innerHeight;let e=this.width/this.height;this.camera.aspect=e,e<1?this.camera.fov=Math.min(75,50/e):this.camera.fov=50,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height)}update(e){if(this.uniforms.uTime.value+=e,this.autoOrbit&&!this.cameraFlight){let t=this.orbitSpeedRadPerSec*e,n=Math.cos(t),r=Math.sin(t),i=this.camera.position.x-this.controls.target.x,a=this.camera.position.z-this.controls.target.z;this.camera.position.x=this.controls.target.x+(i*n-a*r),this.camera.position.z=this.controls.target.z+(i*r+a*n)}if(this.cameraFlight){let e=performance.now()-this.cameraFlight.startTime,t=Math.min(1,e/this.cameraFlight.duration);t=t<.5?4*t*t*t:1-(-2*t+2)**3/2,this.camera.position.lerpVectors(this.cameraFlight.startCam,this.cameraFlight.endCam,t),this.controls.target.lerpVectors(this.cameraFlight.startTarget,this.cameraFlight.endTarget,t),t>=1&&(this.cameraFlight=null)}this.controls.update(),this.renderer.render(this.scene,this.camera)}},gt=class{constructor(e){this.scene=e,this.totalCount=0,this.currentCount=0,this.speedPtsPerSec=4500,this.isPlaying=!0,this.plottingOrder=`redshift`,this.onProgressCallbacks=[],this.redshifts=null,this.isQSOArray=null}setDataset(e){this.catalogData=e,this.totalCount=e.count,this.redshifts=e.redshifts,this.isQSOArray=e.isQSOArray,this.currentCount=0,this.scene.setPlottingOrder(this.plottingOrder),this.scene.setPlotProgress(0),this.scene.setPlotSpeed(this.speedPtsPerSec),this.notifyProgress()}onProgress(e){this.onProgressCallbacks.push(e)}notifyProgress(){if(!this.totalCount)return;let e=Math.min(1,this.currentCount/this.totalCount),t=Math.floor(this.currentCount),n=.02,r=0,i=0;if(this.plottingOrder===`redshift`){let e=Math.min(Math.max(0,t-1),this.totalCount-1);n=this.redshifts?this.redshifts[e]:.02}else n=Math.min(7,.02+e*6.98);r=Math.round(t*.78),i=t-r;let a=J(n),o=st(n),s={currentCount:t,totalCount:this.totalCount,progressNorm:e,galaxiesCount:r,qsosCount:i,currentMaxZ:n,distanceMpc:a,lookbackGyr:o,isPlaying:this.isPlaying,speedPtsPerSec:this.speedPtsPerSec,order:this.plottingOrder};for(let e of this.onProgressCallbacks)e(s)}setSpeed(e){this.speedPtsPerSec=e,this.scene&&this.scene.setPlotSpeed(e),this.notifyProgress()}setOrder(e){e!==this.plottingOrder&&(this.plottingOrder=e,this.scene&&this.scene.setPlottingOrder(e),this.notifyProgress())}togglePlay(){return this.isPlaying=!this.isPlaying,this.notifyProgress(),this.isPlaying}play(){this.isPlaying=!0,this.notifyProgress()}pause(){this.isPlaying=!1,this.notifyProgress()}reset(){this.currentCount=0,this.isPlaying=!1,this.scene&&this.scene.setPlotProgress(0),this.notifyProgress()}step(e=1){this.isPlaying=!1,this.currentCount=Math.min(this.totalCount,this.currentCount+e),this.scene&&this.scene.setPlotProgress(this.currentCount/this.totalCount),this.notifyProgress()}setCount(e){this.currentCount=Math.max(0,Math.min(this.totalCount,e)),this.scene&&this.scene.setPlotProgress(this.currentCount/this.totalCount),this.notifyProgress()}setInstantAll(){this.currentCount=this.totalCount,this.isPlaying=!1,this.scene&&this.scene.setPlotProgress(1),this.notifyProgress()}update(e){if(!this.isPlaying||this.totalCount===0)return;if(this.currentCount>=this.totalCount){this.isPlaying=!1,this.currentCount=this.totalCount,this.notifyProgress();return}this.speedPtsPerSec===1/0?this.currentCount=this.totalCount:(this.currentCount+=this.speedPtsPerSec*e,this.currentCount>this.totalCount&&(this.currentCount=this.totalCount,this.isPlaying=!1));let t=this.currentCount/this.totalCount;this.scene&&this.scene.setPlotProgress(t),this.notifyProgress()}},_t=class{constructor(e,t,n){this.container=e,this.controller=t,this.scene=n,this.minZFilter=0,this.maxZFilter=.3,this.uiHidden=!1,this.lastClickPos={x:window.innerWidth/2,y:window.innerHeight/2},this.renderDOM(),this.bindEvents(),this.bindMouseZoomEvents(),this.bindKeyboardShortcuts(),this.controller.onProgress(e=>this.updateTelemetry(e))}renderDOM(){let e=document.createElement(`div`);e.className=`hud-container`,e.innerHTML=`
      <!-- TOP HEADER BAR -->
      <header class="hud-header glass-card" id="card-header">
        <div class="header-left">
          <div class="brand-badge">SDSS DR18</div>
          <div>
            <h1>Sloan Digital Sky Survey 3D Map</h1>
            <p class="subtitle">Planck 2018 Cosmology • 240,000 Galaxies & Quasars</p>
          </div>
        </div>
        <nav class="landmark-nav">
          <button class="landmark-btn" data-landmark="bootes" title="Focus on 200 Million Light-Year Boötes Void">
            <span class="icon">🕳️</span> Boötes Void
          </button>
          <button class="landmark-btn" data-landmark="sloan_wall" title="Focus on 420 Mpc Sloan Great Wall">
            <span class="icon">🧱</span> Sloan Great Wall
          </button>
          <button class="landmark-btn" data-landmark="quasar_dawn" title="Deep Cosmic Web Quasars out to z = 7">
            <span class="icon">🌟</span> Quasar Dawn
          </button>
          <button class="landmark-btn" data-landmark="earth" title="Return to Milky Way / Earth Origin">
            <span class="icon">🔭</span> Earth Origin
          </button>
          <button class="landmark-btn active" data-landmark="overview" title="Full SDSS Survey Dual-Wedge View">
            <span class="icon">🦋</span> Survey Wedge
          </button>
          <button class="landmark-btn cinema-btn" id="btn-fullscreen" title="Enter Cinema Fullscreen Mode (Press F)">
            <span class="icon">🎬</span> Fullscreen
          </button>
          <button class="landmark-btn orbit-btn" id="btn-auto-orbit" title="Toggle Cinematic Camera Orbit (Press O)">
            <span class="icon">🎥</span> Auto-Orbit
          </button>
          <button class="landmark-btn bg-trans-btn" id="btn-transparent-bg" title="Toggle Transparent Background for Video Editing (Press T)">
            <span class="icon">🌌</span> Alpha BG
          </button>
          <button class="landmark-btn hide-ui-btn" id="btn-hide-ui" title="Hide HUD Panels for Clean Screen Recording (Press H)">
            <span class="icon">👁️</span> Hide UI
          </button>
          <button class="landmark-btn import-btn" id="btn-import-csv" title="Import Custom SDSS SQL CSV">
            <span class="icon">📂</span> Import CSV
          </button>
        </nav>
      </header>

      <!-- MINIMAL RECORDING DOCK (VISIBLE WHEN HUD IS HIDDEN) -->
      <div class="recording-dock glass-card hidden" id="recording-dock">
        <span class="recording-indicator"><span class="rec-dot"></span> RECORDING MODE</span>
        <button class="dock-btn" id="dock-play-pause" title="Play/Pause (Space)">⏸</button>
        <button class="dock-btn" id="dock-orbit" title="Toggle Auto-Orbit (O)">🎥 Orbit</button>
        <button class="dock-btn" id="dock-transparent" title="Toggle Transparent Background (T)">🌌 Alpha BG</button>
        <span class="dock-stats" id="dock-count">0 / 240,000</span>
        <button class="dock-btn exit-btn" id="dock-exit" title="Restore Full UI (H)">👁️ Show UI [H]</button>
      </div>

      <!-- FLOATING MOUSE CLICK ZOOM POPOVER MENU -->
      <div class="zoom-popover glass-card hidden" id="zoom-popover">
        <div class="popover-title">Mouse Focus Target</div>
        <div class="popover-actions">
          <button class="popover-btn primary" id="popover-zoom-in">🔍 Smooth Zoom In</button>
          <button class="popover-btn" id="popover-zoom-out">🔎 Smooth Zoom Out</button>
          <button class="popover-btn close" id="popover-close">✕</button>
        </div>
      </div>

      <!-- TOP RIGHT: COSMOLOGY TELEMETRY & STATS -->
      <aside class="hud-telemetry glass-card" id="card-telemetry">
        <div class="telemetry-header">
          <span class="pulse-dot"></span>
          <span>Cosmic Frontier Live Telemetry</span>
        </div>
        <div class="telemetry-grid">
          <div class="stat-item">
            <span class="stat-label">Plotted Objects</span>
            <span class="stat-value" id="stat-count">0 / 0</span>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" id="stat-progress-bar" style="width: 0%"></div>
            </div>
          </div>
          <div class="stat-row">
            <div class="stat-pill galaxies">
              <span class="dot"></span>
              <span>Galaxies: <strong id="stat-galaxies">0</strong></span>
            </div>
            <div class="stat-pill qsos">
              <span class="dot"></span>
              <span>QSOs: <strong id="stat-qsos">0</strong></span>
            </div>
          </div>
          <div class="stat-item">
            <span class="stat-label">Current Redshift Frontier (z)</span>
            <span class="stat-value accent-cyan" id="stat-redshift">z = 0.00 — 0.30</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Comoving Distance</span>
            <span class="stat-value" id="stat-distance">0 Mpc — 1.22 Gpc</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Lookback Time</span>
            <span class="stat-value accent-gold" id="stat-lookback">0.00 — 3.45 Gyr ago</span>
          </div>
          <div class="shortcut-tips">
            <span>Click/DblClick anywhere to Smooth Zoom • [T] Alpha BG • [H] Hide UI • [O] Orbit</span>
          </div>
        </div>
      </aside>

      <!-- BOTTOM LEFT: ONE-BY-ONE PLOTTING ENGINE & SPEED CONTROLS -->
      <section class="hud-plotting-controller glass-card" id="card-controller">
        <div class="controller-top-row">
          <div class="playback-controls">
            <button class="control-btn play-pause-btn" id="btn-play-pause" title="Play / Pause Plotting (Space)">
              <span id="play-pause-icon">⏸</span> <span id="play-pause-label">Pause</span>
            </button>
            <button class="control-btn" id="btn-step" title="Step +1 Galaxy">
              <span>+1</span> Step
            </button>
            <button class="control-btn" id="btn-reset" title="Reset Plotting to 0 (R)">
              <span>⟲</span> Reset
            </button>
          </div>
          <div class="order-selector">
            <label for="select-order">Plotting Order:</label>
            <select id="select-order" class="glass-select">
              <option value="redshift">Cosmic Time (Earth Outwards)</option>
              <option value="scan">SDSS Telescope Scan Sweep</option>
              <option value="filaments">Cosmic Web Filaments First</option>
              <option value="random">Random Discovery</option>
            </select>
          </div>
        </div>

        <!-- Timeline Scrubber -->
        <div class="scrubber-row">
          <input type="range" id="slider-scrubber" class="cosmic-slider" min="0" max="1000" value="0" />
          <span class="scrubber-pct" id="scrubber-pct-label">0.0%</span>
        </div>

        <!-- Plotting Speed Presets & Slider -->
        <div class="speed-row">
          <span class="speed-label">Plotting Speed: <strong id="speed-label-value">4,500 / sec</strong></span>
          <div class="speed-pills">
            <button class="speed-pill" data-speed="0.2" title="Super Slow-Mo: 1 Galaxy every 5 seconds">0.2 /s</button>
            <button class="speed-pill" data-speed="1" title="Slow-Mo: 1 Galaxy per second">1 /s</button>
            <button class="speed-pill" data-speed="10">10 /s</button>
            <button class="speed-pill" data-speed="100">100 /s</button>
            <button class="speed-pill" data-speed="1000">1,000 /s</button>
            <button class="speed-pill active" data-speed="4500">4,500 /s</button>
            <button class="speed-pill" data-speed="25000">25,000 /s</button>
            <button class="speed-pill" data-speed="Infinity">All (Instant)</button>
          </div>
        </div>
      </section>

      <!-- BOTTOM RIGHT: REDSHIFT HISTOGRAM & FILTER -->
      <section class="hud-histogram glass-card" id="card-histogram">
        <div class="histogram-header">
          <div>
            <h3>Redshift Distribution (z = 0.00 to 0.30)</h3>
            <p class="hist-subtitle">Real-time object count vs comoving distance & redshift</p>
          </div>
          <div class="hist-legend">
            <span class="legend-dot gal"></span> Galaxies
            <span class="legend-dot qso"></span> QSOs
          </div>
        </div>
        <div class="histogram-svg-wrapper">
          <svg id="histogram-svg" viewBox="0 0 400 110" preserveAspectRatio="none"></svg>
        </div>
        <div class="filter-controls">
          <label>Redshift Slice Filter:</label>
          <div class="range-inputs">
            <span>min z:</span>
            <input type="number" id="input-min-z" class="glass-input" step="0.01" min="0.00" max="6.9" value="0.00" />
            <span>max z:</span>
            <input type="number" id="input-max-z" class="glass-input" step="0.01" min="0.05" max="7.0" value="0.30" />
            <button class="control-btn small" id="btn-apply-filter">Slice</button>
            <button class="control-btn small" id="btn-reset-filter">Full Scope (z=7)</button>
          </div>
        </div>
      </section>

      <!-- CSV IMPORT MODAL -->
      <div class="modal-backdrop hidden" id="csv-modal">
        <div class="glass-card modal-box">
          <h2>Import Custom SDSS SQL Query CSV</h2>
          <p class="modal-desc">
            Paste your SDSS DR18 CSV export below. Must contain columns: <code>ra</code>, <code>dec</code>, <code>z</code>, and optionally <code>class</code> ('GALAXY' or 'QSO').
          </p>
          <textarea id="csv-textarea" class="glass-textarea" placeholder="ra,dec,z,class&#10;145.2,12.3,0.045,GALAXY&#10;218.1,46.2,0.056,GALAXY..."></textarea>
          <div class="modal-actions">
            <button class="control-btn primary" id="btn-confirm-import">Load & Visualize</button>
            <button class="control-btn" id="btn-close-modal">Cancel</button>
          </div>
        </div>
      </div>
    `,this.container.appendChild(e)}bindEvents(){let e=document.getElementById(`btn-play-pause`),t=document.getElementById(`play-pause-icon`),n=document.getElementById(`play-pause-label`),r=document.getElementById(`dock-play-pause`),i=()=>{let i=this.controller.togglePlay();t.textContent=i?`⏸`:`▶`,n.textContent=i?`Pause`:`Play`,r.textContent=i?`⏸`:`▶`,e.classList.toggle(`paused`,!i)};e.addEventListener(`click`,i),r.addEventListener(`click`,i),document.getElementById(`btn-step`).addEventListener(`click`,()=>{this.controller.step(1),t.textContent=`▶`,n.textContent=`Play`,r.textContent=`▶`}),document.getElementById(`btn-reset`).addEventListener(`click`,()=>{this.controller.reset(),t.textContent=`▶`,n.textContent=`Play`,r.textContent=`▶`}),document.getElementById(`slider-scrubber`).addEventListener(`input`,e=>{let t=parseFloat(e.target.value)/1e3*this.controller.totalCount;this.controller.setCount(t)});let a=document.querySelectorAll(`.speed-pill`),o=document.getElementById(`speed-label-value`);a.forEach(e=>{e.addEventListener(`click`,()=>{a.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let t=e.getAttribute(`data-speed`),n=t===`Infinity`?1/0:parseFloat(t);this.controller.setSpeed(n),n===1/0?o.textContent=`All (Instant)`:n<1?o.textContent=`${n} / sec (1 every ${Math.round(1/n)}s)`:o.textContent=`${n.toLocaleString()} / sec`})}),document.getElementById(`select-order`).addEventListener(`change`,e=>{this.controller.setOrder(e.target.value)});let s=document.querySelectorAll(`.landmark-btn[data-landmark]`);s.forEach(e=>{e.addEventListener(`click`,()=>{s.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let t=e.getAttribute(`data-landmark`);this.scene.flyToLandmark(t)})}),document.getElementById(`btn-fullscreen`).addEventListener(`click`,()=>{this.toggleFullscreen()});let c=document.getElementById(`btn-auto-orbit`),l=document.getElementById(`dock-orbit`),u=()=>{let e=this.scene.toggleAutoOrbit();c.classList.toggle(`active`,e),l.classList.toggle(`active`,e)};c.addEventListener(`click`,u),l.addEventListener(`click`,u);let d=document.getElementById(`btn-transparent-bg`),f=document.getElementById(`dock-transparent`),p=()=>{let e=this.scene.toggleTransparentBackground();d.classList.toggle(`active`,e),f.classList.toggle(`active`,e)};d.addEventListener(`click`,p),f.addEventListener(`click`,p);let m=document.getElementById(`btn-hide-ui`),h=document.getElementById(`dock-exit`);m.addEventListener(`click`,()=>this.toggleUIVisibility()),h.addEventListener(`click`,()=>this.toggleUIVisibility()),document.getElementById(`btn-apply-filter`).addEventListener(`click`,()=>{let e=document.getElementById(`input-min-z`).value,t=e===``?0:parseFloat(e),n=parseFloat(document.getElementById(`input-max-z`).value)||.3;this.minZFilter=t,this.maxZFilter=n,this.scene.setRedshiftRange(t,n),this.drawHistogram()}),document.getElementById(`btn-reset-filter`).addEventListener(`click`,()=>{this.minZFilter=0,this.maxZFilter=7,document.getElementById(`input-min-z`).value=`0.00`,document.getElementById(`input-max-z`).value=`7.0`,this.scene.setRedshiftRange(0,7),this.drawHistogram()});let g=document.getElementById(`csv-modal`);document.getElementById(`btn-import-csv`).addEventListener(`click`,()=>{g.classList.remove(`hidden`)}),document.getElementById(`btn-close-modal`).addEventListener(`click`,()=>{g.classList.add(`hidden`)}),document.getElementById(`btn-confirm-import`).addEventListener(`click`,()=>{let e=document.getElementById(`csv-textarea`).value;try{let t=mt(e);this.scene.loadDataset(t),this.controller.setDataset(t),g.classList.add(`hidden`)}catch(e){alert(`Error importing CSV: `+e.message)}})}bindMouseZoomEvents(){let e=document.getElementById(`zoom-popover`),t=document.getElementById(`popover-zoom-in`),n=document.getElementById(`popover-zoom-out`),r=document.getElementById(`popover-close`),i=(t,n)=>{this.lastClickPos={x:t,y:n},e.style.left=`${Math.min(t,window.innerWidth-180)}px`,e.style.top=`${Math.min(n,window.innerHeight-120)}px`,e.classList.remove(`hidden`)},a=()=>{e.classList.add(`hidden`)};t.addEventListener(`click`,()=>{this.scene.zoomAtScreenPoint(this.lastClickPos.x,this.lastClickPos.y,`in`),a()}),n.addEventListener(`click`,()=>{this.scene.zoomAtScreenPoint(this.lastClickPos.x,this.lastClickPos.y,`out`),a()}),r.addEventListener(`click`,a);let o=!1,s={x:0,y:0};window.addEventListener(`mousedown`,e=>{if(![`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`].includes(e.target.tagName)){if(e.target.closest(`.glass-card`)&&!e.target.closest(`#zoom-popover`)){a();return}o=!0,s={x:e.clientX,y:e.clientY}}}),window.addEventListener(`mouseup`,e=>{o&&(o=!1,Math.hypot(e.clientX-s.x,e.clientY-s.y)<6&&i(e.clientX,e.clientY))}),window.addEventListener(`dblclick`,e=>{if([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`].includes(e.target.tagName)||e.target.closest(`.glass-card`))return;e.preventDefault();let t=e.shiftKey||e.altKey?`out`:`in`;this.scene.zoomAtScreenPoint(e.clientX,e.clientY,t),a()})}bindKeyboardShortcuts(){window.addEventListener(`keydown`,e=>{if([`INPUT`,`TEXTAREA`,`SELECT`].includes(e.target.tagName))return;let t=e.key.toLowerCase();if(t===`f`)e.preventDefault(),this.toggleFullscreen();else if(t===`h`)e.preventDefault(),this.toggleUIVisibility();else if(t===`o`){e.preventDefault();let t=this.scene.toggleAutoOrbit();document.getElementById(`btn-auto-orbit`).classList.toggle(`active`,t),document.getElementById(`dock-orbit`).classList.toggle(`active`,t)}else if(t===`t`){e.preventDefault();let t=this.scene.toggleTransparentBackground();document.getElementById(`btn-transparent-bg`).classList.toggle(`active`,t),document.getElementById(`dock-transparent`).classList.toggle(`active`,t)}else if(e.code===`Space`){e.preventDefault();let t=this.controller.togglePlay();document.getElementById(`play-pause-icon`).textContent=t?`⏸`:`▶`,document.getElementById(`play-pause-label`).textContent=t?`Pause`:`Play`,document.getElementById(`dock-play-pause`).textContent=t?`⏸`:`▶`,document.getElementById(`btn-play-pause`).classList.toggle(`paused`,!t)}else t===`r`&&(e.preventDefault(),this.controller.reset(),document.getElementById(`play-pause-icon`).textContent=`▶`,document.getElementById(`play-pause-label`).textContent=`Play`,document.getElementById(`dock-play-pause`).textContent=`▶`)})}toggleFullscreen(){document.fullscreenElement?(document.exitFullscreen().catch(()=>{}),document.getElementById(`btn-fullscreen`).classList.remove(`active`)):(document.documentElement.requestFullscreen().catch(()=>{}),document.getElementById(`btn-fullscreen`).classList.add(`active`))}toggleUIVisibility(){this.uiHidden=!this.uiHidden,[`card-header`,`card-telemetry`,`card-controller`,`card-histogram`].forEach(e=>{let t=document.getElementById(e);t&&t.classList.toggle(`hidden-hud`,this.uiHidden)});let e=document.getElementById(`recording-dock`);e&&e.classList.toggle(`hidden`,!this.uiHidden);let t=document.getElementById(`zoom-popover`);t&&t.classList.add(`hidden`)}updateTelemetry(e){document.getElementById(`stat-count`).textContent=`${e.currentCount.toLocaleString()} / ${e.totalCount.toLocaleString()}`,document.getElementById(`stat-galaxies`).textContent=e.galaxiesCount.toLocaleString(),document.getElementById(`stat-qsos`).textContent=e.qsosCount.toLocaleString(),document.getElementById(`stat-progress-bar`).style.width=`${(e.progressNorm*100).toFixed(1)}%`;let t=document.getElementById(`slider-scrubber`);document.activeElement!==t&&(t.value=Math.round(e.progressNorm*1e3)),document.getElementById(`scrubber-pct-label`).textContent=`${(e.progressNorm*100).toFixed(1)}%`,document.getElementById(`stat-redshift`).textContent=`z = 0.00 — ${e.currentMaxZ.toFixed(2)}`,document.getElementById(`stat-distance`).textContent=`0 Mpc — ${e.distanceMpc>1e3?(e.distanceMpc/1e3).toFixed(2)+` Gpc`:e.distanceMpc.toFixed(0)+` Mpc`}`,document.getElementById(`stat-lookback`).textContent=`0.00 — ${e.lookbackGyr.toFixed(2)} Gyr ago`;let n=document.getElementById(`dock-count`);n&&(n.textContent=`${e.currentCount.toLocaleString()} / ${e.totalCount.toLocaleString()}`),this.drawHistogram(e.currentCount)}drawHistogram(e=null){let t=document.getElementById(`histogram-svg`);if(!t||!this.controller.redshifts)return;let n=e===null?this.controller.currentCount:e,r=pt(this.controller.redshifts.subarray(0,n),this.controller.isQSOArray.subarray(0,n),this.minZFilter,this.maxZFilter,50),i=Math.max(10,...Array.from(r.galaxyBins).map((e,t)=>e+r.qsoBins[t])),a=400/r.numBins,o=``;for(let e=0;e<r.numBins;e++){let t=r.galaxyBins[e],n=r.qsoBins[e],s=e*a,c=t/i*92,l=n/i*92,u=110-c,d=u-l;c>0&&(o+=`<rect x="${s+.5}" y="${u}" width="${a-1}" height="${c}" class="hist-bar-gal" />`),l>0&&(o+=`<rect x="${s+.5}" y="${d}" width="${a-1}" height="${l}" class="hist-bar-qso" />`)}o+=`<line x1="0" y1="109" x2="400" y2="109" stroke="#334466" stroke-width="1" />`,o+=`<text x="5" y="106" class="hist-label">z=${this.minZFilter}</text>`,o+=`<text x="360" y="106" class="hist-label">z=${this.maxZFilter}</text>`,t.innerHTML=o}};document.addEventListener(`DOMContentLoaded`,()=>{let e=document.getElementById(`app`);if(!e)return;let t=new xe(e),n=new Se,r=new Le(F(new Date));r.timeScale=100,new Ce(5e4).addTo(t.scene);let i=new De(V);i.addTo(t.scene),i.setBloomLayer(1);let a=new y(1750,60,1122884,662067);a.visible=!1,t.scene.add(a);let o=new Je;o.addTo(t.scene);let s=[];for(let e of B){let n=e.id===`saturn`?new Ke(e,50):new R(e,50);n.addTo(t.scene),t.addClickable(n.group),n.group.userData.planetId=e.id,t.addLabel(e.id,e.name,n.group),s.push(n)}t.addClickable(i.group),i.group.userData.planetId=`sun`;let c=new qe(5e3,50);c.addTo(t.scene);let l=new Ze(e),u=new Ye(e),d=new tt(e,r),f=new rt(e,t,t.postProcessor,s,o,a),p=document.getElementById(`btn-mode-toggle`),m=!1,h=!1,g=null,_=null;p&&p.addEventListener(`click`,()=>{if(m=!m,p.textContent=m?`🪐 Solar System`:`🌌 Galaxy Survey`,m){if(!h){h=!0;try{let t=document.createElement(`div`);t.id=`galaxy-layer`,t.style.cssText=`position:absolute;inset:0;z-index:0;`,e.prepend(t),g=new ht(t),_=new gt(g),new _t(e,_,g);let n=ft(24e4);g.loadDataset(n),_.setDataset(n)}catch(e){console.warn(`Galaxy scene init failed:`,e)}}document.getElementById(`search-bar`)?.parentElement?.style.setProperty(`display`,`none`),document.getElementById(`time-controls`)?.style.setProperty(`display`,`none`),document.getElementById(`hud-toggles`)?.style.setProperty(`display`,`none`),document.getElementById(`galaxy-layer`)?.style.setProperty(`display`,`block`)}else document.getElementById(`search-bar`)?.parentElement?.style.setProperty(`display`,``),document.getElementById(`time-controls`)?.style.setProperty(`display`,``),document.getElementById(`hud-toggles`)?.style.setProperty(`display`,``),document.getElementById(`galaxy-layer`)?.style.setProperty(`display`,`none`)}),u.onFocus(e=>{let n=B.find(t=>t.id===e);if(n){let r=s.find(t=>t.data.id===e);if(r){let e=r.group.position,i=e.length()*.12;t.flyTo(e,Math.max(i,1.5)),l.showPlanet(n)}return}if(e===`sun`){t.flyTo(new v(0,0,0),8),l.showSun(V);return}[`bootes_void`,`sloan_wall`,`quasar_dawn`].includes(e)&&(p?.click(),setTimeout(()=>g?.flyToLandmark(e.replace(`_void`,``).replace(`_wall`,``).replace(`quasar_dawn`,`quasar_dawn`)),400))});let b=0,x=0;t.renderer.domElement.addEventListener(`mousedown`,e=>{b=e.clientX,x=e.clientY}),t.renderer.domElement.addEventListener(`mouseup`,e=>{if(Math.hypot(e.clientX-b,e.clientY-x)>5||m)return;let n=t.pick(e.clientX,e.clientY);if(!n)return;if(n===`sun`){t.flyTo(new v(0,0,0),8),l.showSun(V);return}let r=B.find(e=>e.id===n),i=s.find(e=>e.data.id===n);if(r&&i){let e=i.group.position;t.flyTo(e,Math.max(e.length()*.12,1.5)),l.showPlanet(r)}}),n.addSystem((e,n)=>{if(m){_&&_.update(e),g&&g.update(e);return}r.update(e);let a=r.currentJD;i.update(n);for(let e of s)e.update(a,n);c.update(e),t.update()}),n.start(),window.__COSMOVERSE__={sceneManager:t,renderLoop:n,timeManager:r,sun:i,planets:s,asteroidBelt:c,infoPanel:l,searchBar:u,timeControls:d,hudToggles:f},console.log(`%c🪐 CosmoVerse-3D loaded!`,`color:#00f0ff;font-size:16px;font-weight:bold;`),console.log(`%cPress / or Ctrl+K to search planets`,`color:#8494b8;`),console.log(`%cClick any planet to focus`,`color:#8494b8;`),console.log(`%cDebug: window.__COSMOVERSE__`,`color:#8494b8;`)});