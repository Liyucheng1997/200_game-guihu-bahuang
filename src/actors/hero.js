// 主角：程序化雕刻的道袍人物 + 裙摆/长发/飘带实时物理
import * as THREE from 'three';
import { Sculpt, hex, curve } from '../render/geo.js';
import { inkMaterial, fxMaterial, G } from '../render/ink.js';
import { clamp, damp, lerp, angDiff, TAU } from '../core/util.js';

export const CHARS = {
  qing: { robe: '#f1ede2', robeLo: '#5fa9ae', inner: '#2b6f80', trim: '#d9a441', sash: '#c23a24', hair: '#15151c', hairHi: '#33405a', skin: '#f4d3ba', cape: '#2e7f8a', mark: [0.8, 0.12, 0.08], glow: [0.35, 1.0, 0.95], female: false },
  hong: { robe: '#d63a2a', robeLo: '#5c0f22', inner: '#f3dcc0', trim: '#f0b84a', sash: '#ffd9a0', hair: '#1b0f12', hairHi: '#5a2a2a', skin: '#fbdcc8', cape: '#8c1628', mark: [1, 0.55, 0.1], glow: [1.0, 0.45, 0.14], female: true },
  shuang: { robe: '#e9f3fb', robeLo: '#4d7fd0', inner: '#a9d6f2', trim: '#b9cbe0', sash: '#7fb6ea', hair: '#dfe9f5', hairHi: '#ffffff', skin: '#f7dfd6', cape: '#5d8fd8', mark: [0.2, 0.55, 1], glow: [0.45, 0.75, 1.25], female: true },
  xiao: { robe: '#2b2550', robeLo: '#0f0d22', inner: '#6a4bb0', trim: '#e2c05a', sash: '#9a6cf0', hair: '#17131f', hairHi: '#4c3f78', skin: '#efcdb4', cape: '#4a3a92', mark: [0.65, 0.35, 1], glow: [0.72, 0.45, 1.3], female: false },
};

/** 仙剑：剑尖朝 +Z，长约 1.25 */
export function swordGeo(glow = 0) {
  const S = new Sculpt();
  const L = 1.0, w = 0.042, d = 0.012, pos = [], idx = [];
  const ring = (z, k) => [[w * k, 0, z], [0, d * k, z], [-w * k, 0, z], [0, -d * k, z]];
  const R = [ring(0, 1), ring(L * 0.86, 0.82), [[0, 0, L], [0, 0, L], [0, 0, L], [0, 0, L]]];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const a = R[i][j], b = R[i][(j + 1) % 4], c = R[i + 1][j], e = R[i + 1][(j + 1) % 4]; const o = pos.length / 3; pos.push(...a, ...b, ...c, ...e); idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  S.color('#dfeef2', null, glow).add(g);
  S.color('#e0ae45', null, glow * 0.4).ball([0, 0, -0.01], [0.1, 0.022, 0.03], [0, 0, 0], 8).ball([0.09, 0, 0.012], 0.022, [0, 0, 0], 6).ball([-0.09, 0, 0.012], 0.022, [0, 0, 0], 6);
  S.color('#1f5a60').cyl([0, 0, -0.12], 0.016, 0.018, 0.2, [Math.PI / 2, 0, 0], 6); S.color('#e0ae45').ball([0, 0, -0.235], 0.026, [0, 0, 0], 6);
  return S.build();
}

/** 一条布带 / 发束：Verlet 链 + 扁管蒙皮 */
class Rope {
  constructor({ n = 9, len = 0.7, w = (t) => 0.03, flat = 0.3, c0, c1, anchor, dir = [0, -1, 0], side = [1, 0, 0], stiff = 0.0, wind = 1, sc = 1, emis = 0 }) {
    Object.assign(this, { n, seg: (len * sc) / (n - 1), w, flat, anchor, dir, side, stiff, wind, sc });
    this.p = Array.from({ length: n }, () => new THREE.Vector3()); this.q = this.p.map((v) => v.clone()); this.init = false;
    this.K = 6; const V = n * (this.K + 1), g = (this.geo = new THREE.BufferGeometry());
    this.P = new Float32Array(V * 3); this.N = new Float32Array(V * 3); const C = new Float32Array(V * 4), U = new Float32Array(V * 2), I = [];
    const a = hex(c0), b = hex(c1 || c0);
    for (let i = 0; i < n; i++) for (let j = 0; j <= this.K; j++) { const k = i * (this.K + 1) + j, t = i / (n - 1); C.set([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), emis], k * 4); U.set([j / this.K, t], k * 2); if (i < n - 1 && j < this.K) { const x = k + this.K + 1; I.push(k, k + 1, x, x, k + 1, x + 1); } }
    g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(C, 4)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I);
  }
  step(dt, M, windV, time) {
    const { p, q, n, seg } = this, A = _a.set(...this.anchor).applyMatrix4(M), D = _b.set(...this.dir).transformDirection(M), s = this.sc;
    if (!this.init || p[0].distanceToSquared(A) > 36 * s * s) { for (let i = 0; i < n; i++) { p[i].copy(A).addScaledVector(D, seg * i); q[i].copy(p[i]); } this.init = true; }
    p[0].copy(A); p[1].copy(A).addScaledVector(D, seg); q[1].copy(p[1]);
    const g = -7.5 * s * dt * dt, dmp = Math.pow(0.035, dt);
    for (let i = 2; i < n; i++) {
      const a = p[i], b = q[i], vx = (a.x - b.x) * dmp, vy = (a.y - b.y) * dmp, vz = (a.z - b.z) * dmp; b.copy(a);
      const f = Math.sin(time * 3.1 + i * 0.8 + this.anchor[0] * 20) * 0.9 + Math.sin(time * 5.3 + i * 1.3) * 0.5, W = this.wind * s * dt * dt * (i / n) * 3.4;
      a.x += vx + windV.x * W * (1 + 0.35 * f) + f * W * 0.25; a.y += vy + g + W * 0.35 * f; a.z += vz + windV.z * W * (1 + 0.35 * f);
      if (this.stiff) a.addScaledVector(_c.copy(A).addScaledVector(D, seg * i).sub(a), Math.min(1, this.stiff * dt));
    }
    for (let it = 0; it < 3; it++) for (let i = 2; i < n; i++) { _c.subVectors(p[i], p[i - 1]); const d = _c.length() || 1e-4; p[i].copy(p[i - 1]).addScaledVector(_c, seg / d); }
  }
  skin(M) {
    const { p, n, K, P, N } = this, S = _a.set(...this.side).transformDirection(M); let k = 0;
    for (let i = 0; i < n; i++) {
      const T = _b.subVectors(p[Math.min(n - 1, i + 1)], p[Math.max(0, i - 1)]).normalize(), X = _c.copy(S).addScaledVector(T, -S.dot(T)).normalize(), Y = _d.crossVectors(T, X), w = this.w(i / (n - 1)) * this.sc, h = w * this.flat;
      for (let j = 0; j <= K; j++) { const a = (j / K) * TAU, c = Math.cos(a), s = Math.sin(a); P[k] = p[i].x + X.x * c * w + Y.x * s * h; P[k + 1] = p[i].y + X.y * c * w + Y.y * s * h; P[k + 2] = p[i].z + X.z * c * w + Y.z * s * h; const nx = X.x * c * this.flat + Y.x * s, ny = X.y * c * this.flat + Y.y * s, nz = X.z * c * this.flat + Y.z * s, l = Math.hypot(nx, ny, nz) || 1; N[k] = nx / l; N[k + 1] = ny / l; N[k + 2] = nz / l; k += 3; }
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true;
  }
}
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _d = new THREE.Vector3();

const clothMat = (trim) => inkMaterial({ side: THREE.DoubleSide, frag: `if(vC.a<-.5){ emis=vec3(0.); float e=min(min(vUv.x,1.-vUv.x)*2.6,(1.-vUv.y)*.95); float w1=smoothstep(.022,.016,e); float w2=smoothstep(.006,.003,abs(e-.034)); float cl=sin(vUv.x*62.)*.012; float wv=smoothstep(.007,.003,abs(vUv.y-.84-cl))*.6*step(.06,e); alb=mix(alb,uTrim,clamp(w1+w2+wv,0.,1.)); } if(!gl_FrontFacing) alb*=.55; alb*=.93+.14*vn(vUv*vec2(60.,8.)); rim=.4; wrap=.12;`, fHead: 'uniform vec3 uTrim;', uniforms: { uTrim: { value: new THREE.Vector3(...hex(trim)) } } });
const matBody = inkMaterial({ side: THREE.DoubleSide, frag: `if(!gl_FrontFacing) alb*=.55; rim=.38; wrap=.12;` });
const faceMat = (mark, lash) => inkMaterial({
  uniforms: { uMark: { value: new THREE.Vector3(...mark) }, uLash: { value: lash } }, fHead: 'uniform vec3 uMark; uniform float uLash;',
  frag: /* glsl */`
  rim=.18; wrap=.35; edge=.8; vec2 f=vL.xy/vec2(.115,.142); if(vL.z>0.02){
    float ax=abs(f.x); vec2 e=vec2(ax-.40,f.y+.02);
    float br=smoothstep(.035,.012,abs(f.y-.24-.10*(ax-.15)+.5*pow(max(ax-.45,0.),2.)))*step(.17,ax)*step(ax,.66); alb=mix(alb,vec3(.03,.025,.03),br*.85);
    float up=.085*sqrt(max(0.,1.-pow(e.x/.20,2.)))+.05*e.x, lo=-.05*sqrt(max(0.,1.-pow(e.x/.20,2.)))+.05*e.x;
    float in_=step(abs(e.x),.20)*step(lo,e.y)*step(e.y,up); alb=mix(alb,vec3(.93,.92,.9),in_);
    float ir=smoothstep(.088,.075,length(vec2(e.x+.01,(e.y-.018)*1.0)))*in_; alb=mix(alb,mix(vec3(.02,.02,.03),uMark*.35,smoothstep(0.,-.06,e.y)),ir); emis+=vec3(.8)*smoothstep(.022,.012,length(vec2(e.x-.02,e.y-.05)))*ir;
    float ls=smoothstep(.024,.008,abs(e.y-up))*step(abs(e.x),.235); alb=mix(alb,vec3(.02),ls); float tail=smoothstep(.02,.006,abs(e.y-.02-.35*(e.x-.19)))*step(.17,e.x)*step(e.x,.17+.09*uLash+.03); alb=mix(alb,vec3(.02),tail);
    float lp=smoothstep(.0,.015,.052*(1.-pow(abs(f.x)/.17,1.7))-abs(f.y+.60)); alb=mix(alb,vec3(.62,.13,.11),lp*mix(.45,.95,uLash)); alb=mix(alb,vec3(.25,.05,.05),smoothstep(.012,.004,abs(f.y+.60))*step(abs(f.x),.15)*.8);
    alb=mix(alb,vec3(.95,.45,.36),smoothstep(.26,.0,length(vec2(ax-.52,f.y+.27)))*mix(.18,.5,uLash));
    vec2 m=vec2(f.x,f.y-.42); float mk=smoothstep(.0,.02,.075*(1.-abs(m.y)/.115)-abs(m.x)*1.6)*step(abs(m.y),.115); alb=mix(alb,uMark,mk); emis+=uMark*mk*.9;
  }`,
});
/** 法相：巨大的半透明灵体 */
const holoU = { uHolo: { value: 0 }, uHoloCol: { value: new THREE.Vector3(1, 0.85, 0.4) } };
const HOLO_V = `out vec3 vN,vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`;
const HOLO_F = `in vec3 vN,vW; uniform float uHolo; uniform vec3 uHoloCol; void main(){ vec3 V=normalize(cameraPosition-vW); float f=pow(1.-abs(dot(normalize(vN),V)),2.2); float l=.75+.25*sin(vW.y*7.-uTime*5.); float n=fbm(vW.xy*.8+uTime*.3); float b=smoothstep(.0,3.5,vW.y-uHero.y); emit(uHoloCol*(f*1.25+.05)*l*(.55+.9*n)*uHolo*(.25+.75*b),0.); }`;
export const holoMat = fxMaterial({ vertexShader: HOLO_V, fragmentShader: HOLO_F, uniforms: holoU, side: THREE.FrontSide });
export const HOLO = holoU;

const COLS = 21, ROWS = 8;
export class HeroModel {
  /** holo=true 时整体以灵体材质绘制（法相） */
  constructor(scene, key, { scale = 1, holo = false } = {}) {
    const C = (this.C = CHARS[key]); this.key = key; this.scale = scale; this.scene = scene; this.holo = holo;
    this.root = new THREE.Group(); this.root.scale.setScalar(scale); scene.add(this.root); this.free = new THREE.Group(); scene.add(this.free);
    const mB = holo ? holoMat : matBody, mC = holo ? holoMat : clothMat(C.trim), mF = holo ? holoMat : faceMat(C.mark, C.female ? 1 : 0);
    this.mats = { mB, mC };
    const mk = (g, par, m = mB) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; if (!holo) x.layers.enable(1); else x.renderOrder = 5; par.add(x); return x; };
    const J = (par, x, y, z) => { const o = new THREE.Group(); o.position.set(x, y, z); par.add(o); return o; };
    const F = C.female, sw = F ? 0.158 : 0.19; // 肩宽
    const j = (this.j = {}); j.body = J(this.root, 0, 0, 0); j.hips = J(j.body, 0, 0.99, 0); j.torso = J(j.hips, 0, 0.02, 0); j.head = J(j.torso, 0, 0.6, 0.012);
    for (const s of [-1, 1]) { const k = s < 0 ? 'R' : 'L'; j['arm' + k] = J(j.torso, s * sw, 0.425, 0); j['fore' + k] = J(j['arm' + k], 0, -0.26, 0); j['hand' + k] = J(j['fore' + k], 0, -0.25, 0); j['leg' + k] = J(j.hips, s * 0.082, -0.02, 0); j['shin' + k] = J(j['leg' + k], 0, -0.46, 0); }
    // 躯干：收腰、挺胸、削肩
    let S = new Sculpt();
    const w0 = F ? 0.108 : 0.135, ch = F ? 0.142 : 0.172;
    const prof = [[0.155, -0.06], [w0 + 0.012, 0.03], [w0, 0.1], [w0 + 0.02, 0.18], [ch, 0.3], [ch + 0.012, 0.37], [ch * 0.86, 0.445], [0.062, 0.495], [0.05, 0.53]];
    S.color(C.robe).lathe(prof, [0, 0, 0], [0, 0, 0], [1, 1, 0.74], 22);
    if (F) for (const s of [-1, 1]) S.ball([s * 0.058, 0.315, 0.082], [0.062, 0.06, 0.05], [0, 0, 0], 10);
    const front = (x, y) => { let r = 0.05; for (let i = 0; i < prof.length - 1; i++) if (y >= prof[i][1] && y <= prof[i + 1][1]) r = lerp(prof[i][0], prof[i + 1][0], (y - prof[i][1]) / (prof[i + 1][1] - prof[i][1])); return Math.sqrt(Math.max(0, r * r - x * x)) * 0.74 + (F ? 0.03 * Math.exp(-Math.pow((y - 0.3) / 0.07, 2)) : 0); };
    // 交领：右衽
    const collar = (x0, x1, col, w, off) => { const P = []; for (let i = 0; i <= 8; i++) { const t = i / 8, y = lerp(0.5, 0.1, t), x = lerp(x0, x1, Math.pow(t, 0.9)); P.push([x, y, front(x, y) + off]); } S.color(col).add(ribbonStrip(P, w)); };
    collar(-0.052, 0.085, C.inner, 0.05, 0.006); collar(0.052, -0.095, C.inner, 0.05, 0.011); collar(0.062, -0.075, C.trim, 0.012, 0.016); collar(-0.062, 0.065, C.trim, 0.012, 0.010);
    // 腰封、玉扣
    S.color(C.sash).lathe([[w0 + 0.02, 0.03], [w0 + 0.024, 0.045], [w0 + 0.02, 0.115], [w0 + 0.012, 0.13]], [0, 0, 0], [0, 0, 0], [1, 1, 0.76], 22);
    S.color(C.trim).lathe([[w0 + 0.03, 0.058], [w0 + 0.034, 0.066], [w0 + 0.03, 0.074]], [0, 0, 0], [0, 0, 0], [1, 1, 0.76], 22); S.color('#9fe0c0', null, 0.25).ball([0, 0.075, (w0 + 0.03) * 0.76], [0.026, 0.026, 0.014], [0, 0, 0], 10);
    // 云肩：四瓣 + 金边
    const capeP = [[0.055, 0.5], [0.12, 0.47], [ch + 0.05, 0.405], [ch + 0.075, 0.345]];
    S.color(C.cape).add(new THREE.LatheGeometry(capeP.map(([x, y]) => new THREE.Vector2(x, y)), 40), [0, 0.012, 0], [0, 0, 0], [1, 1, 0.82], (p) => { const a = Math.atan2(p.z, p.x), r = Math.hypot(p.x, p.z), k = clamp((r - 0.08) / 0.16); p.y -= k * 0.05 * Math.pow(Math.abs(Math.cos(a * 4)), 1.5) - k * 0.02; });
    S.color(C.trim); { const P = []; for (let i = 0; i <= 64; i++) { const a = (i / 64) * TAU, r = ch + 0.077; P.push([Math.cos(a) * r, 0.357 - 0.05 * Math.pow(Math.abs(Math.cos(a * 4)), 1.5) + 0.02, Math.sin(a) * r * 0.82]); } S.tube(P, 0.008, 5); }
    S.color(C.skin).cyl([0, 0.52, 0.004], 0.044, 0.04, 0.09, [0, 0, 0], 12); mk(S.build(), j.torso);
    // 头：脸 / 耳 / 鼻
    S = new Sculpt(); S.color(C.skin).ball([0, 0.075, 0], [0.108, 0.137, 0.116], [0, 0, 0], 28, (p) => { if (p.y < 0) { const t = -p.y; p.x *= 1 - (F ? 0.42 : 0.33) * t * t; p.z *= 1 - 0.2 * t * t; if (p.z > 0) p.z += 0.05 * t; } });
    S.add(new THREE.ConeGeometry(0.014, 0.04, 6), [0, 0.055, 0.117], [-0.28, 0, 0]); for (const s of [-1, 1]) S.ball([s * 0.108, 0.06, -0.005], [0.014, 0.028, 0.018], [0, 0, 0], 8);
    const head = S.build(); { const p = head.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - 0.075); } const fm = mk(head, j.head, mF); fm.position.y = 0.075;
    // 发：额顶、鬓、冠
    S = new Sculpt(); S.color(C.hair, C.hairHi);
    S.ball([0, 0.098, -0.014], [0.121, 0.138, 0.124], [0, 0, 0], 26, (p) => { const lim = 0.40 + 0.16 * Math.abs(p.x) * 0 - 0.28 * Math.pow(Math.abs(p.x), 1.6); if (p.z > 0.05 && p.y < lim + 0.05) { p.z = Math.min(p.z, 0.05); p.x *= 0.985; } if (p.y < -0.35) { p.y = -0.35 - (p.y + 0.35) * 0.1; } });
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) S.tube(curve([[s * (0.008 + k * 0.012), 0.226 - k * 0.006, 0.066], [s * (0.05 + k * 0.012), 0.197 - k * 0.016, 0.104], [s * (0.098 + k * 0.006), 0.115 - k * 0.018, 0.074 - k * 0.012], [s * 0.112, 0.055 - k * 0.02, 0.028 - k * 0.012]], 10), (t) => 0.021 * Math.sin(Math.PI * (0.18 + 0.72 * t)), 6, [1, 0.62]);
    if (F) { S.ball([0, 0.255, -0.055], [0.066, 0.06, 0.06], [0, 0, 0], 14); for (const s of [-1, 1]) S.add(new THREE.TorusGeometry(0.05, 0.021, 8, 18), [s * 0.052, 0.285, -0.06], [0.3, s * 0.65, s * 0.35]); }
    else S.ball([0, 0.262, -0.03], [0.05, 0.056, 0.05], [0, 0, 0], 14).tube(curve([[0, 0.3, -0.03], [0, 0.345, -0.06], [0, 0.32, -0.12]], 8), (t) => 0.026 * (1 - t * 0.7), 6);
    S.color(C.trim, null, 0.2);
    if (F) { S.tube(curve([[-0.13, 0.245, -0.03], [0, 0.262, -0.085], [0.13, 0.25, -0.03]], 8), 0.006, 5); for (const s of [-1, 1]) { S.ball([s * 0.135, 0.248, -0.03], 0.014, [0, 0, 0], 6); for (let k = 0; k < 4; k++) S.ball([s * (0.137 + k * 0.001), 0.225 - k * 0.022, -0.028], 0.0065, [0, 0, 0], 5); } S.add(new THREE.TorusGeometry(0.02, 0.006, 6, 12), [0, 0.262, 0.012], [0.6, 0, 0]); for (let k = -2; k <= 2; k++) S.cone([k * 0.02, 0.252, 0.01], 0.008, 0.055 - Math.abs(k) * 0.008, [0.2, 0, -k * 0.3], 5); }
    else { S.cyl([0, 0.246, -0.03], 0.052, 0.058, 0.05, [0, 0, 0], 12, true).tube([[-0.11, 0.262, -0.03], [0.11, 0.262, -0.03]], [0.006, 0.003], 6); for (let k = -1; k <= 1; k++) S.cone([k * 0.026, 0.262, 0.022], 0.013, 0.05 - Math.abs(k) * 0.015, [0.15, 0, -k * 0.35], 5); }
    mk(S.build(), j.head);
    // 臂、袖
    for (const s of [-1, 1]) {
      const k = s < 0 ? 'R' : 'L'; S = new Sculpt(); S.color(C.robe).tube([[0, 0.02, 0], [s * 0.012, -0.1, 0], [0, -0.27, 0]], [0.062, 0.058, 0.05], 10); mk(S.build(), j['arm' + k]);
      S = new Sculpt(); S.color(C.inner).tube([[0, 0.01, 0], [0, -0.23, 0]], [0.045, 0.034], 8); S.color(C.skin).ball([0, -0.275, 0.004], [0.022, 0.042, 0.03], [0, 0, 0], 8); for (let f = 0; f < 2; f++) S.tube([[0, -0.29, 0.012 - f * 0.014], [0, -0.35, 0.016 - f * 0.012]], [0.009, 0.006], 5); mk(S.build(), j['fore' + k]);
      const sl = (j['sleeve' + k] = J(j['fore' + k], 0, 0.02, 0)); S = new Sculpt(); S.color(C.robe, C.robe);
      const n = 9, m = 18, pos = [], uv = [], idx = []; for (let i = 0; i <= n; i++) { const t = i / n; for (let q = 0; q <= m; q++) { const a = (q / m) * TAU, drop = Math.pow(t, 1.4), rx = lerp(0.054, 0.072, t), rz = lerp(0.054, F ? 0.17 : 0.2, drop); const wv = 1 + 0.06 * t * Math.sin(a * 5); pos.push(Math.cos(a) * rx * wv, -t * 0.27 - 0.05 * drop * (Math.sin(a) < 0 ? 1 : 0.2), Math.sin(a) * rz * wv - drop * 0.13); uv.push(q / m, t); } }
      for (let i = 0; i < n; i++) for (let q = 0; q < m; q++) { const a = i * (m + 1) + q, b = a + m + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); S.add(g);
      const c0 = hex(C.robe), c1 = hex(C.robeLo), tr = hex(C.trim); for (let i = 0; i < pos.length / 3; i++) { const t = uv[i * 2 + 1], q = Math.pow(t, 2) * 0.75; for (let e = 0; e < 3; e++) S.col[i * 4 + e] = t > 0.95 ? tr[e] : lerp(c0[e], c1[e], q); }
      mk(S.build(), sl, mC);
      S = new Sculpt(); S.color(C.inner).tube([[0, 0, 0], [0, -0.46, 0]], [0.075, 0.052], 8); mk(S.build(), j['leg' + k]);
      S = new Sculpt(); S.color(C.inner).tube([[0, 0.02, 0], [0, -0.3, 0]], [0.054, 0.044], 8); S.color('#26262e').tube([[0, -0.24, 0], [0, -0.42, 0]], [0.053, 0.046], 8).ball([0, -0.445, 0.05], [0.045, 0.035, 0.1], [0, 0, 0], 10); S.color(C.trim).cyl([0, -0.245, 0], 0.056, 0.056, 0.02, [0, 0, 0], 10); mk(S.build(), j['shin' + k]);
    }
    if (!holo) { this.sword = mk(swordGeo(0.25), j.handR); this.sword.rotation.set(Math.PI * 0.5, 0, 0); this.sword.position.set(0, -0.03, 0.03); this.rideSword = mk(swordGeo(0.9), this.free); this.rideSword.visible = false; }
    // 裙摆
    this.initSkirt(C, mk, mC);
    // 发束与飘带
    this.ropes = []; const R = (par, o, mat = mB) => { const r = new Rope({ sc: scale, ...o }); r.par = par; mk(r.geo, this.free, mat); this.ropes.push(r); };
    const hl = F ? 0.95 : 0.78;
    for (let i = -3; i <= 3; i++) R(j.head, { n: 10, len: hl - Math.abs(i) * 0.06 - (i & 1) * 0.05, w: (t) => 0.056 * Math.pow(1 - t, 0.55) * (0.75 + 0.5 * Math.sin(Math.PI * Math.min(1, t + 0.25))) + 0.002, flat: 0.5, c0: C.hair, c1: C.hairHi, anchor: [i * 0.028, 0.1 - Math.abs(i) * 0.014, -0.098 + Math.abs(i) * 0.016], dir: [i * 0.035, -0.86, -0.42], stiff: 3.2, wind: 0.8 });
    for (const s of [-1, 1]) { R(j.head, { n: 8, len: F ? 0.5 : 0.36, w: (t) => 0.014 * (1 - t * 0.8), flat: 0.5, c0: C.hair, c1: C.hairHi, anchor: [s * 0.106, 0.075, 0.03], dir: [s * 0.1, -1, 0.05], stiff: 5, wind: 0.6 });
      R(j.head, { n: 11, len: 0.8, w: (t) => 0.015 + 0.012 * t, flat: 0.1, c0: C.sash, c1: C.sash, anchor: [s * 0.03, 0.235, -0.07], dir: [s * 0.4, 0.1, -0.9], side: [0, 1, 0], wind: 1.5 }, mC);
      R(j.torso, { n: 13, len: 1.05, w: (t) => 0.028 + 0.022 * t, flat: 0.08, c0: C.sash, c1: C.robeLo, anchor: [s * 0.05, 0.07, -0.12], dir: [s * 0.35, -0.5, -0.8], wind: 1.3 }, mC); }
    if (F) for (const s of [-1, 1]) R(j['fore' + (s < 0 ? 'R' : 'L')], { n: 16, len: 1.5, w: (t) => 0.05 + 0.035 * Math.sin(t * 3), flat: 0.06, c0: C.robe, c1: C.trim, anchor: [0, -0.06, -0.05], dir: [0, -0.4, -0.9], wind: 1.9 }, mC);
    R(j.torso, { n: 8, len: 0.74, w: (t) => 0.062 + 0.02 * t, flat: 0.07, c0: C.inner, c1: C.trim, anchor: [0, 0.04, 0.132], dir: [0, -1, 0.12], stiff: 6, wind: 0.5 }, mC);
    this.t = Math.random() * 9; this.cyc = 0; this.v = 0; this.fly = 0; this.cast = 0; this.dash = 0; this.ult = 0; this.lean = 0; this.yaw = 0; this.sleeve = 0; this.pos = new THREE.Vector3(); this.wind = new THREE.Vector3(0.5, 0, 0.35); this.hover = 0; this.bank = 0; this.idleArm = 1;
  }

  initSkirt(C, mk, mC) {
    this.gap = 0.3; const n = COLS * ROWS; this.sp = new Float32Array(n * 3); this.sv = new Float32Array(n * 3); this.rest = new Float32Array(n * 3); this.sInit = false;
    const F = C.female;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const t = r / (ROWS - 1), a = Math.PI / 2 + this.gap + (c / (COLS - 1)) * (TAU - 2 * this.gap), fl = 1 + 0.07 * t * Math.sin(a * 9), rad = lerp(F ? 0.135 : 0.155, F ? 0.44 : 0.38, Math.pow(t, F ? 1.05 : 0.9)) * fl; const back = Math.max(0, -Math.sin(a)); this.rest.set([Math.cos(a) * rad, 0.09 - t * (F ? 0.99 : 0.93), Math.sin(a) * rad * 0.82 - back * t * (F ? 0.16 : 0.07)], (r * COLS + c) * 3); }
    const mkGrid = (cols, colorFn) => { const g = new THREE.BufferGeometry(), V = cols * ROWS, col = new Float32Array(V * 4), uv = new Float32Array(V * 2), I = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < cols; c++) { const k = r * cols + c; col.set(colorFn(r / (ROWS - 1), c), k * 4); uv.set([c / (cols - 1), r / (ROWS - 1)], k * 2); if (r < ROWS - 1 && c < cols - 1) I.push(k, k + 1, k + cols, k + cols, k + 1, k + cols + 1); } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(V * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(V * 3), 3)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 4)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(I); return g; };
    const c0 = hex(C.robe), c1 = hex(C.robeLo), tr = hex(C.trim), inr = hex(C.inner);
    this.gOut = mkGrid(COLS, (t, c) => { const k = Math.pow(t, 1.9) * 0.95; const q = [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)]; return [...q, -1]; });
    this.gIn = mkGrid(COLS + 1, (t) => [inr[0] * lerp(1, 0.6, t), inr[1] * lerp(1, 0.6, t), inr[2] * lerp(1, 0.6, t), 0]);
    mk(this.gOut, this.free, mC); mk(this.gIn, this.free, mC);
  }

  stepSkirt(dt) {
    const M = this.j.hips.matrixWorld.elements, { sp, sv, rest, scale: s } = this, n = COLS * ROWS;
    // 腿部胶囊（世界坐标）
    const legs = []; for (const k of ['L', 'R']) { const a = _v[0].setFromMatrixPosition(this.j['leg' + k].matrixWorld).clone(), b = _v[1].setFromMatrixPosition(this.j['shin' + k].matrixWorld).clone(), c = _v[2].set(0, -0.44, 0.03).applyMatrix4(this.j['shin' + k].matrixWorld).clone(); legs.push([a, b], [b, c]); }
    const reset = !this.sInit || Math.hypot(sp[0] - M[12], sp[1] - M[13], sp[2] - M[14]) > 5 * s; this.sInit = true;
    const cx = M[12], cz = M[14], rr = 0.135 * s;
    for (let r = 0; r < ROWS; r++) {
      const t = r / (ROWS - 1), K = lerp(150, 26, Math.pow(t, 0.6)), D = lerp(16, 5.2, t);
      for (let c = 0; c < COLS; c++) {
        const i = (r * COLS + c) * 3, x = rest[i], y = rest[i + 1], z = rest[i + 2], tx = M[0] * x + M[4] * y + M[8] * z + M[12], ty = M[1] * x + M[5] * y + M[9] * z + M[13], tz = M[2] * x + M[6] * y + M[10] * z + M[14];
        if (r === 0 || reset) { sp[i] = tx; sp[i + 1] = ty; sp[i + 2] = tz; sv[i] = sv[i + 1] = sv[i + 2] = 0; continue; }
        const fl = Math.sin(this.t * 2.6 + c * 0.7 + r * 0.5) * 0.7 + Math.sin(this.t * 4.3 + c * 1.9) * 0.3;
        sv[i] += ((tx - sp[i]) * K - sv[i] * D + this.wind.x * s * t * 5 * (1 + fl * 0.6)) * dt; sv[i + 1] += ((ty - sp[i + 1]) * K - sv[i + 1] * D + fl * t * 1.3 * s) * dt; sv[i + 2] += ((tz - sp[i + 2]) * K - sv[i + 2] * D + this.wind.z * s * t * 5 * (1 + fl * 0.6)) * dt;
        sp[i] += sv[i] * dt; sp[i + 1] += sv[i + 1] * dt; sp[i + 2] += sv[i + 2] * dt;
        for (const [a, b] of legs) { const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, L = dx * dx + dy * dy + dz * dz, u = clamp(((sp[i] - a.x) * dx + (sp[i + 1] - a.y) * dy + (sp[i + 2] - a.z) * dz) / L), px = a.x + dx * u, pz = a.z + dz * u, py = a.y + dy * u; const ex = sp[i] - px, ey = sp[i + 1] - py, ez = sp[i + 2] - pz, d = Math.hypot(ex, ey, ez); if (d < rr) { let ox = sp[i] - cx, oz = sp[i + 2] - cz; const l = Math.hypot(ox, oz) || 1; const m = rr - d; sp[i] += (ox / l) * m; sp[i + 2] += (oz / l) * m; } }
        // 不穿过上一行过长
        const u = i - COLS * 3, ax = sp[i] - sp[u], ay = sp[i + 1] - sp[u + 1], az = sp[i + 2] - sp[u + 2], d = Math.hypot(ax, ay, az), m = 0.165 * s; if (d > m) { const k = m / d; sp[i] = sp[u] + ax * k; sp[i + 1] = sp[u + 1] + ay * k; sp[i + 2] = sp[u + 2] + az * k; }
      }
    }
  }
  skinSkirt() {
    const { sp } = this, H = this.j.hips.matrixWorld.elements, o = this.gOut.attributes.position.array, n = this.gIn.attributes.position.array; o.set(sp);
    for (let r = 0; r < ROWS; r++) { let ax = 0, ay = 0, az = 0; for (let c = 0; c < COLS; c++) { const i = (r * COLS + c) * 3; ax += sp[i]; ay += sp[i + 1]; az += sp[i + 2]; } ax /= COLS; ay /= COLS; az /= COLS; for (let c = 0; c <= COLS; c++) { const i = (r * COLS + (c % COLS)) * 3, k = (r * (COLS + 1) + c) * 3; n[k] = lerp(ax, sp[i], 0.9); n[k + 1] = sp[i + 1] + 0.012 * this.scale; n[k + 2] = lerp(az, sp[i + 2], 0.9); } }
    gridNormals(this.gOut, COLS); gridNormals(this.gIn, COLS + 1);
  }

  /** ctx: {x,y,z, yaw, speed(0..1.5), fly:bool} */
  update(dt, c) {
    dt = Math.min(dt, 0.05); this.t += dt; const j = this.j, k = (a, b, s) => damp(a, b, s, dt);
    this.v = k(this.v, c.speed, 10); this.fly = k(this.fly, c.fly ? 1 : 0, 4); const d = angDiff(this.yaw, c.yaw); this.yaw += d * (1 - Math.exp(-14 * dt)); this.bank = k(this.bank, clamp(-d * 0.6, -0.5, 0.5), 7);
    this.cast = Math.max(0, this.cast - dt * 3.4); this.dash = k(this.dash, c.dash ? 1 : 0, c.dash ? 30 : 8); this.ult = k(this.ult, c.ult ? 1 : 0, 5);
    const run = clamp(this.v) * (1 - this.fly), t = this.t, F = this.fly, U = this.ult, br = Math.sin(t * 1.7); this.cyc += dt * (7 + 6 * this.v) * (run > 0.05 ? 1 : 0); const s1 = Math.sin(this.cyc), s2 = Math.sin(this.cyc + Math.PI);
    this.hover = k(this.hover, F * (0.62 + 0.09 * Math.sin(t * 2.1)) + U * 2.4, 5);
    this.pos.set(c.x, c.y, c.z); this.root.position.set(c.x, c.y + this.hover * this.scale, c.z); this.root.rotation.y = this.yaw + F * 0.45 * (1 - U);
    j.body.rotation.set(run * 0.3 + F * this.v * 0.26 + this.dash * 0.5, 0, this.bank * (0.5 + F)); j.body.position.y = run * Math.abs(s1) * 0.05 - F * 0.06;
    j.hips.position.y = 0.99 + br * 0.004 - run * 0.03; j.torso.rotation.set(br * 0.012 + run * 0.08 - U * 0.15, s1 * run * 0.16 - F * 0.35, 0); j.head.rotation.set(-run * 0.28 - F * this.v * 0.2 - U * 0.25 - this.dash * 0.3, -F * 0.12 + Math.sin(t * 0.6) * 0.06 * (1 - run), 0);
    // 腿
    j.legL.rotation.x = lerp(lerp(0.02, -s1 * 0.72, run), -0.34, F) - this.dash * 0.5; j.legR.rotation.x = lerp(lerp(-0.03, -s2 * 0.72, run), 0.3, F) + this.dash * 0.5;
    j.shinL.rotation.x = lerp(lerp(0.03, Math.max(0, Math.sin(this.cyc - 1.9)) * 0.85 + 0.12, run), 0.42, F); j.shinR.rotation.x = lerp(lerp(0.05, Math.max(0, Math.sin(this.cyc + Math.PI - 1.9)) * 0.85 + 0.12, run), 0.34, F);
    j.legL.rotation.z = 0.05 + F * 0.05; j.legR.rotation.z = -0.05 - F * 0.05;
    // 臂：负手 → 御风后掠 → 剑指 → 展臂
    const A = (o, x, y, z) => { o.rotation.x = k(o.rotation.x, x, 18); o.rotation.y = k(o.rotation.y, y, 18); o.rotation.z = k(o.rotation.z, z, 18); };
    const q = Math.sin(Math.min(1, this.cast * 1.35) * Math.PI * 0.62), mv = Math.max(run, F * clamp(this.v));
    let lx = lerp(0.62, 0.85 + s2 * 0.12, mv), lz = lerp(0.14, 0.38, mv), lf = lerp(-0.5, -0.3, mv), ly = lerp(0.5, 0, mv);
    let rx = lerp(0.08, 0.7 + s1 * 0.12, mv), rz = lerp(-0.2, -0.42, mv), rf = lerp(-0.25, -0.3, mv);
    if (F > 0.4 && mv < 0.3) { rx = -0.9; rz = -0.35; rf = -0.35; }
    rx = lerp(rx, -1.75, q); rz = lerp(rz, -0.25, q); rf = lerp(rf, -0.12, q);
    lx = lerp(lx, -0.7, U); lz = lerp(lz, 1.75, U); lf = lerp(lf, -0.35, U); ly = lerp(ly, 0, U); rx = lerp(rx, -0.7, U); rz = lerp(rz, -1.75, U); rf = lerp(rf, -0.35, U);
    A(j.armL, lx, ly, lz); A(j.armR, rx, 0, rz); A(j.foreL, lf, lerp(0.9, 0, mv) * (1 - U), 0); A(j.foreR, rf, 0, 0);
    this.sleeve = k(this.sleeve, 0.25 * mv + Math.sin(t * 1.9) * 0.05, 6); for (const s of ['L', 'R']) { const o = j['sleeve' + s]; o.rotation.x = clamp(-(j['arm' + s].rotation.x + j['fore' + s].rotation.x) * 0.35, -0.5, 0.7) + this.sleeve; }
    if (this.sword) { const ride = F > 0.35; this.sword.visible = !ride; this.rideSword.visible = F > 0.05; if (this.sword.visible) this.sword.rotation.x = lerp(Math.PI * 0.72, Math.PI * 0.5, q); }
    this.root.updateMatrixWorld(true);
    if (this.rideSword?.visible) { const w = this.rideSword, z = 2.35 * F; w.scale.set(z * 1.5, z * 1.3, z); w.rotation.set(0.0 - this.v * 0.05, this.yaw, this.bank * 0.8, 'YXZ'); w.position.set(c.x - Math.sin(this.yaw) * 0.95 * F, c.y + this.hover * this.scale + 0.0 - 0.02, c.z - Math.cos(this.yaw) * 0.95 * F); }
    const sub = dt > 0.02 ? 3 : 2; for (let i = 0; i < sub; i++) { this.stepSkirt(dt / sub); for (const r of this.ropes) r.step(dt / sub, r.par.matrixWorld, this.wind, t); }
    this.skinSkirt(); for (const r of this.ropes) r.skin(r.par.matrixWorld);
  }
  get handPos() { return new THREE.Vector3(0, -0.3, 0).applyMatrix4(this.j.foreR.matrixWorld); }
  setVisible(v) { this.root.visible = this.free.visible = v; }
  dispose() { this.scene.remove(this.root, this.free); for (const g of [this.root, this.free]) g.traverse((o) => o.geometry?.dispose()); }
}
const _v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];

function gridNormals(g, cols) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, rows = P.length / 3 / cols;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const l = (r * cols + Math.max(0, c - 1)) * 3, R = (r * cols + Math.min(cols - 1, c + 1)) * 3, u = (Math.max(0, r - 1) * cols + c) * 3, d = (Math.min(rows - 1, r + 1) * cols + c) * 3;
    const ax = P[R] - P[l], ay = P[R + 1] - P[l + 1], az = P[R + 2] - P[l + 2], bx = P[d] - P[u], by = P[d + 1] - P[u + 1], bz = P[d + 2] - P[u + 2]; const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, m = Math.hypot(x, y, z) || 1, i = (r * cols + c) * 3; N[i] = x / m; N[i + 1] = y / m; N[i + 2] = z / m;
  }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
}
function ribbonStrip(pts, w) {
  const P = pts.map((p) => new THREE.Vector3(...p)), pos = [], idx = []; const T = new THREE.Vector3(), n = P.length;
  for (let i = 0; i < n; i++) { T.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize(); const nx = P[i].x * 3, side = new THREE.Vector3().crossVectors(T, new THREE.Vector3(nx, 0, 1).normalize()).multiplyScalar(w * 0.5); pos.push(P[i].x - side.x, P[i].y - side.y, P[i].z - side.z, P[i].x + side.x, P[i].y + side.y, P[i].z + side.z); if (i < n - 1) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
