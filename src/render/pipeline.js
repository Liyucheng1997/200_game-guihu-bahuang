// 渲染管线：阴影 → 场景(颜色+几何缓冲) → 泛光 → 勾墨线 / 绢本质感 / 调色
import * as THREE from 'three';
import { G, NOISE, setShadowTex } from './ink.js';

const FS_VERT = `out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const tri = new THREE.BufferGeometry();
tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));

const pass = (frag, uniforms) => new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3, uniforms, vertexShader: FS_VERT, depthTest: false, depthWrite: false,
  fragmentShader: `precision highp float; in vec2 vUv; layout(location=0) out vec4 o; ${frag}`,
});

export const QUALITY = {
  high: { scale: 1, maxPR: 1.5, samples: 4, shadow: 2048, bloom: 6 },
  mid: { scale: 1, maxPR: 1, samples: 2, shadow: 1536, bloom: 5 },
  low: { scale: 0.75, maxPR: 1, samples: 0, shadow: 1024, bloom: 4 },
};

export class Pipeline {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.r.autoClear = false; this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.toneMapping = THREE.NoToneMapping;
    this.fsScene = new THREE.Scene(); this.fsMesh = new THREE.Mesh(tri, null); this.fsMesh.frustumCulled = false; this.fsScene.add(this.fsMesh);
    this.fsCam = new THREE.Camera();
    this.sunCam = new THREE.OrthographicCamera(-34, 34, 34, -34, 1, 160); this.sunCam.layers.set(1);
    this.shadowFocus = new THREE.Vector3(); this.shadowSpan = 34;
    // 画面效果参数（由游戏驱动）
    this.fx = { ink: 0, hurt: 0, dark: 0, flash: 0, ca: 0, sat: 1, bloom: 1, expo: 1, vig: 1, zoom: 0 };
    this.tint = new THREE.Vector3(1, 1, 1);
    this.down = pass(`uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 S(vec2 u){ vec3 c=texture(t,u).rgb; if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,1.7,l); c=min(c,vec3(14.)); c/=1.+.12*max(c.r,max(c.g,c.b)); } return c; }
      void main(){ vec3 c=S(vUv)*4.; c+=S(vUv+px*vec2(-1,-1))+S(vUv+px*vec2(1,-1))+S(vUv+px*vec2(-1,1))+S(vUv+px*vec2(1,1)); o=vec4(c/8.,1.); }`,
      { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.up = pass(`uniform sampler2D t,b; uniform vec2 px; uniform float k;
      void main(){ vec3 c=texture(t,vUv+px*vec2(-2,0)).rgb+texture(t,vUv+px*vec2(2,0)).rgb+texture(t,vUv+px*vec2(0,-2)).rgb+texture(t,vUv+px*vec2(0,2)).rgb;
      c+=2.*(texture(t,vUv+px*vec2(-1,1)).rgb+texture(t,vUv+px*vec2(1,1)).rgb+texture(t,vUv+px*vec2(1,-1)).rgb+texture(t,vUv+px*vec2(-1,-1)).rgb); o=vec4(texture(b,vUv).rgb+c/12.*k,1.); }`,
      { t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 0.85 } });
    this.comp = pass(`uniform sampler2D tC,tG,tB; uniform vec2 px; uniform float ink,hurt,dark,flash,ca,sat,bloomK,expo,vig,zoom,line,uReal; uniform vec3 tint;
      ${NOISE}
      vec4 g(vec2 u){ return texture(tG,u); }
      vec3 film(vec3 x){ x*=expo; float mx=max(x.r,max(x.g,x.b)); if(mx>.9) x*=(.9+log(1.+(mx-.9)*.9)*.55)/mx; vec3 a=x*(x*2.35+.06), b=x*(x*2.2+.62)+.12; return clamp(a/b,0.,1.); }
      void main(){
        vec2 uv=vUv, q=uv-.5; uv=.5+q*(1.-zoom*.12);
        // 勾线：几何缓冲的法线差 + 1/深度的二阶差（对平面恒为零）
        float wob=vn(uv/px*.022+3.)*.9+.55; vec2 e=px*line*wob;
        vec4 c0=g(uv),a=g(uv+vec2(e.x,0)),b=g(uv-vec2(e.x,0)),c=g(uv+vec2(0,e.y)),d=g(uv-vec2(0,e.y));
        float dz=(abs(a.w+b.w-2.*c0.w)+abs(c.w+d.w-2.*c0.w))/max(c0.w,1e-4);
        float dn=length(a.xy-b.xy)+length(c.xy-d.xy);
        float m=clamp(min(c0.z,min(min(a.z,b.z),min(c.z,d.z))),0.,1.); float m2=clamp(max(c0.z,max(max(a.z,b.z),max(c.z,d.z))),0.,1.);
        float far=smoothstep(.0035,.02,c0.w);
        float ln=max(smoothstep(.018,.07,dz)*mix(m,m2,.35), smoothstep(.6,1.3,dn)*.75*m)*far;
        ln*=.6+.4*vn(uv/px*.05);
        vec3 col;
        if(ca>.001){ vec2 o2=q*ca*.02; col=vec3(texture(tC,uv+o2).r,texture(tC,uv).g,texture(tC,uv-o2).b); } else col=texture(tC,uv).rgb;
        vec3 bl=texture(tB,uv).rgb;
        col=mix(col,vec3(.028,.022,.02)+col*.06,ln*.85);
        col+=bl*bloomK*(1.-ink*.8);
        col*=tint*mix(1.,.32,dark);
        // 绢本纹理：经纬线 + 旧色斑
        vec2 pp=vUv/px; float weave=(sin(pp.x*1.57)*.5+.5)*(sin(pp.y*1.57)*.5+.5);
        float fiber=vn(pp*vec2(.9,.045))*.5+vn(pp*vec2(.045,.9))*.5, stain=fbm(vUv*vec2(3.2,2.)+7.);
        col*=1.+(weave-.25)*.035+(fiber-.5)*.075+(stain-.5)*.10;
        col=film(col);
        float L=dot(col,vec3(.299,.587,.114)); col=mix(vec3(L),col,sat);
        // 泼墨定格：除高光与朱砂外化为黑白水墨
        if(ink>.001){ float lum=smoothstep(.10,.62,L+(vn(pp*.02)-.5)*.16); vec3 pap=mix(vec3(.05,.045,.05),vec3(.95,.92,.85),lum);
          float red=smoothstep(.16,.4,col.r-max(col.g,col.b)); pap=mix(pap,vec3(.78,.10,.06),red); col=mix(col,pap,ink); }
        // 四角墨晕
        float r=length(q*vec2(1.05,1.)); float v=smoothstep(.42,.86,r+(fbm(vUv*5.)-.5)*.16);
        col=mix(col,col*vec3(.26,.22,.2),v*.75*vig);
        col=mix(col,vec3(.62,.05,.03),hurt*smoothstep(.25,.75,r)*.75);
        col=mix(col,vec3(1.,.97,.9),flash);
        col=mix(12.92*col,1.055*pow(max(col,0.),vec3(1./2.4))-.055,step(.0031308,col));
        o=vec4(col+(h21(pp+fract(uReal))-.5)/255.,1.);
      }`, {
      tC: { value: null }, tG: { value: null }, tB: { value: null }, px: { value: new THREE.Vector2() }, uReal: G.uReal,
      ink: { value: 0 }, hurt: { value: 0 }, dark: { value: 0 }, flash: { value: 0 }, ca: { value: 0 }, sat: { value: 1 }, bloomK: { value: 1 }, expo: { value: 1 }, vig: { value: 1 }, zoom: { value: 0 }, line: { value: 1.2 }, tint: { value: this.tint },
    });
    this.setQuality('high');
  }

  setQuality(name) {
    this.qName = name; this.q = QUALITY[name] || QUALITY.high;
    this.shadowRT?.dispose();
    const dt = new THREE.DepthTexture(this.q.shadow, this.q.shadow, THREE.UnsignedIntType);
    dt.minFilter = dt.magFilter = THREE.NearestFilter;
    this.shadowRT = new THREE.WebGLRenderTarget(this.q.shadow, this.q.shadow, { depthTexture: dt, format: THREE.RedFormat, type: THREE.UnsignedByteType });
    this.resize(this.w || innerWidth, this.h || innerHeight);
  }

  resize(w, h) {
    this.w = w; this.h = h;
    const pr = Math.min(devicePixelRatio || 1, this.q.maxPR) * this.q.scale;
    this.r.setPixelRatio(pr); this.r.setSize(w, h, false);
    const W = Math.max(2, Math.floor(w * pr)), H = Math.max(2, Math.floor(h * pr));
    this.rt?.dispose(); this.mips?.forEach((m) => { m.a.dispose(); m.b.dispose(); });
    this.rt = new THREE.WebGLRenderTarget(W, H, { count: 2, type: THREE.HalfFloatType, samples: this.q.samples, depthBuffer: true });
    this.mips = [];
    for (let i = 0, x = W >> 1, y = H >> 1; i < this.q.bloom && x > 4 && y > 4; i++, x >>= 1, y >>= 1) {
      const o = { type: THREE.HalfFloatType, depthBuffer: false };
      this.mips.push({ a: new THREE.WebGLRenderTarget(x, y, o), b: new THREE.WebGLRenderTarget(x, y, o), x, y });
    }
    G.uRes.value.set(W, H); this.W = W; this.H = H; this.comp.uniforms.line.value = clampLine(H);
  }

  blit(mat, target) { this.fsMesh.material = mat; this.r.setRenderTarget(target); this.r.render(this.fsScene, this.fsCam); }

  render(scene, cam) {
    const r = this.r;
    // 阴影：沿太阳方向的正交相机，跟随焦点并按像素对齐防抖
    const sc = this.sunCam, sp = this.shadowSpan;
    sc.left = sc.bottom = -sp; sc.right = sc.top = sp; sc.updateProjectionMatrix();
    sc.position.copy(this.shadowFocus).addScaledVector(G.uSunDir.value, 80); sc.lookAt(this.shadowFocus); sc.updateMatrixWorld();
    const step = (sp * 2) / this.q.shadow, inv = sc.matrixWorldInverse, f = new THREE.Vector3(0, 0, 0).applyMatrix4(inv);
    const ox = f.x - Math.round(f.x / step) * step, oy = f.y - Math.round(f.y / step) * step;
    sc.translateX(ox); sc.translateY(oy); sc.updateMatrixWorld(); 
    G.uShadowM.value.multiplyMatrices(sc.projectionMatrix, sc.matrixWorldInverse);
    setShadowTex(null); G.uPass.value = 1;
    r.setRenderTarget(this.shadowRT); r.clear(true, true, false); r.render(scene, sc);
    G.uPass.value = 0; setShadowTex(this.shadowRT.depthTexture);
    // 主场景
    r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(true, true, false); r.render(scene, cam);
    // 泛光
    let src = this.rt.textures[0];
    this.mips.forEach((m, i) => {
      const u = this.down.uniforms; u.t.value = src; u.first.value = i === 0 ? 1 : 0; u.px.value.set(0.5 / m.x, 0.5 / m.y); this.blit(this.down, m.a); src = m.a.texture;
    });
    let last = src;
    for (let i = this.mips.length - 2; i >= 0; i--) {
      const m = this.mips[i], n = this.mips[i + 1], u = this.up.uniforms;
      u.t.value = last; u.b.value = m.a.texture; u.px.value.set(0.5 / n.x, 0.5 / n.y); this.blit(this.up, m.b); last = m.b.texture;
    }
    const u = this.comp.uniforms, x = this.fx;
    u.tC.value = this.rt.textures[0]; u.tG.value = this.rt.textures[1]; u.tB.value = last; u.px.value.set(1 / this.W, 1 / this.H);
    u.ink.value = x.ink; u.hurt.value = x.hurt; u.dark.value = x.dark; u.flash.value = x.flash; u.ca.value = x.ca; u.sat.value = x.sat; u.bloomK.value = 0.22 * x.bloom; u.expo.value = x.expo; u.vig.value = x.vig; u.zoom.value = x.zoom;
    this.blit(this.comp, null);
  }
}
const clampLine = (H) => Math.max(0.8, Math.min(2, H / 720));
