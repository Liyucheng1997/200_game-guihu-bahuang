// 特效：GPU 粒子、贴地法阵/泼墨、光带、伤害数字、飞剑群、体积网格
import * as THREE from 'three';
import { G, fxMaterial, inkMaterial, WORLD } from '../render/ink.js';
import { Sculpt } from '../render/geo.js';
import { swordGeo } from '../actors/hero.js';
import { heightAt } from '../world/terrain.js';
import { rand, TAU, cn } from '../core/util.js';

const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
const inst = (g, n, k, d = true) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(g._n * k), k); if (d) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };

/** 环形缓冲写入，只上传脏区 */
class Ring {
  constructor(geo, n, defs) { this.n = n; geo._n = n; geo.instanceCount = n; this.i = 0; this.a = defs.map(([name, k]) => inst(geo, name, k)); this.lo = n; this.hi = 0; this.wrap = false; }
  next() { const i = this.i; this.i = (i + 1) % this.n; if (i < this.lo) this.lo = i; if (i + 1 > this.hi) this.hi = i + 1; return i; }
  touch(i) { if (i < this.lo) this.lo = i; if (i + 1 > this.hi) this.hi = i + 1; }
  flush() { if (this.hi <= this.lo) return; for (const a of this.a) { a.clearUpdateRanges(); a.addUpdateRange(this.lo * a.itemSize, (this.hi - this.lo) * a.itemSize); a.needsUpdate = true; } this.lo = this.n; this.hi = 0; }
}

export const PT = { GLOW: 0, SPARK: 1, INK: 2, SMOKE: 3, PETAL: 4, RING: 5, FLAME: 6, STAR: 7 };
const matPart = fxMaterial({
  vertexShader: /* glsl */`
  in vec4 a0,a1,a2,a3; out vec2 vP; out vec4 vCo; out vec3 vT; // a0 位置+出生 a1 速度+寿命 a2 色+覆盖 a3 起止尺寸/类型/重力
  void main(){ float t=uTime-a0.w, k=t/a1.w; if(k<0.||k>=1.||a1.w<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; }
    float dr=2.6; vec3 v=a1.xyz; vec3 p=a0.xyz+v*(1.-exp(-dr*t))/dr; p.y+=a3.w*t*t*.5; float s=mix(a3.x,a3.y,1.-pow(1.-k,2.)); float ty=a3.z;
    if(a3.w<0.){ float gy=groundY(p.xz)+.04; p.y=max(p.y,gy); }
    float seed=fract(a0.x*13.7+a0.z*7.3+a0.w*3.1);
    if(ty==4.){ p.x+=sin(t*1.7+seed*20.)*.5; p.z+=cos(t*1.3+seed*9.)*.4; }
    vec4 mv=viewMatrix*vec4(p,1.); vec2 q=position.xy; vP=q;
    if(ty==1.){ vec3 cv=mat3(viewMatrix)*(v*exp(-dr*t)+vec3(0.,a3.w*t,0.)); vec2 d=normalize(cv.xy+1e-4); float L=clamp(length(cv.xy)*.045,.4,4.); mv.xy+=(d*q.y*L+vec2(-d.y,d.x)*q.x*.32)*s; }
    else { float an=seed*6.28+(ty==4.?t*3.:ty==3.?t*.5:0.); if(ty==6.||ty==7.) an=ty==7.?seed*.6:0.; float c=cos(an),n=sin(an); mv.xy+=mat2(c,n,-n,c)*q*s; }
    vCo=a2; vT=vec3(ty,k,seed); gl_Position=projectionMatrix*mv; }`,
  fragmentShader: /* glsl */`
  in vec2 vP; in vec4 vCo; in vec3 vT; void main(){ float r=length(vP), k=vT.y, ty=vT.x, a; vec3 c=vCo.rgb;
    if(ty==0.){ a=pow(max(0.,1.-r),2.)*(1.-k); c+=c*a*1.5; }
    else if(ty==1.){ a=max(0.,1.-abs(vP.x))*max(0.,1.-abs(vP.y)); a=pow(a,1.4)*(1.-k*k); c*=1.+a*2.; }
    else if(ty==2.){ float n=fbm(vP*2.6+vT.z*40.); a=smoothstep(.02,.16,1.-r-(n-.35)*1.1-k*.55); }
    else if(ty==3.){ float n=fbm(vP*1.8+vT.z*30.+k); a=smoothstep(1.,.1,r+(n-.5)*.7)*(1.-k)*min(1.,k*8.)*.55; }
    else if(ty==4.){ vec2 q=vP; q.x*=1.7+sin(k*20.+vT.z*9.); a=smoothstep(.75,.6,length(q)+q.y*.25)*smoothstep(0.,.1,k)*smoothstep(1.,.8,k); }
    else if(ty==5.){ a=smoothstep(.16,.0,abs(r-.82))*(1.-k); }
    else if(ty==6.){ vec2 q=vP; q.y=q.y*.5+.5; float n=fbm(vec2(vP.x*2.1+vT.z*20.,q.y*2.-k*3.+vT.z*7.)), n2=fbm(vec2(vP.x*4.+vT.z*9.,q.y*3.5-k*5.)); q.x+=(n-.5)*.9*q.y+(n2-.5)*.35; float w=.62*pow(clamp(q.y*3.2,0.,1.),.5)*pow(clamp(1.-q.y,0.,1.),.75); float f=w-abs(q.x)-(1.-n2)*.22*q.y-k*.22; a=smoothstep(0.,.22,f)*(1.-k*.6); c=mix(c*vec3(.95,.55,.5),vec3(1.7,.95,.28),smoothstep(.1,.42,f)); }
    else { vec2 q=abs(vP); a=max(0.,1.-q.x*8.-q.y)+max(0.,1.-q.y*8.-q.x); a=(a+pow(max(0.,1.-r),4.))*(1.-k); c*=1.6; }
    if(a<.004) discard; emit(c*a,a*vCo.a); }`,
});

export const GT = { RING: 0, ARRAY: 1, TELE: 2, RECT: 3, SPLAT: 4, FIRE: 5, FROST: 6, CRACK: 7, SECTOR: 8, TAIJI: 9, GLOW: 10, LOTUS: 11, POOL: 12 };
function runeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'); x.translate(512, 512); x.strokeStyle = x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const ring = (r, w) => { x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); }; ring(500, 7); ring(484, 2); ring(396, 4); ring(300, 3); ring(200, 5); ring(188, 2);
  const T = '乾坎艮震巽离坤兑'; x.font = '64px "MSZ","STKaiti","KaiTi",serif';
  for (let i = 0; i < 24; i++) { x.save(); x.rotate((i / 24) * TAU); x.fillText('甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥天地'[i], 0, -440); x.restore(); }
  x.font = '74px "MSZ","STKaiti","KaiTi",serif'; for (let i = 0; i < 8; i++) { x.save(); x.rotate((i / 8) * TAU); x.fillText(T[i], 0, -248); for (let k = 0; k < 3; k++) { const y = -312 - k * 26; if ((i >> k) & 1) x.fillRect(-46, y - 8, 92, 14); else { x.fillRect(-46, y - 8, 38, 14); x.fillRect(8, y - 8, 38, 14); } } x.restore(); }
  x.lineWidth = 5; for (const o of [0, TAU / 8]) { x.beginPath(); for (let i = 0; i <= 4; i++) { const a = o + (i / 4) * TAU; x.lineTo(Math.cos(a) * 200, Math.sin(a) * 200); } x.stroke(); }
  x.beginPath(); x.arc(0, 0, 96, -TAU / 4, TAU / 4); x.arc(0, 48, 48, TAU / 4, -TAU / 4, true); x.arc(0, -48, 48, TAU / 4, -TAU / 4); x.fill(); ring(96, 4);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
const runeU = { uRune: { value: null } };
const matGround = (off) => { const m = fxMaterial({
  uniforms: runeU,
  vertexShader: /* glsl */`
  in vec4 g0,g1,g2,g3; out vec2 vP; out vec4 vCo; out vec4 vT; out vec2 vS; // g0 x,z,rot,lift g1 sx,sz,type,param g2 birth,life g3 rgba
  void main(){ float t=uTime-g2.x,k=t/g2.y; if(k<0.||k>=1.||g2.y<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; }
    vec2 q=position.xy; vP=q; vS=g1.xy; float c=cos(g0.z),s=sin(g0.z); vec2 o=q*g1.xy; vec2 w=g0.xy+vec2(c*o.x+s*o.y,-s*o.x+c*o.y);
    float y=max(groundY(w),-.4)+.07+g0.w; vCo=g3; vT=vec4(g1.z,k,g1.w,t); gl_Position=projectionMatrix*viewMatrix*vec4(w.x,y,w.y,1.); gl_Position.z-=.0009*gl_Position.w; }`,
  fragmentShader: /* glsl */`
  uniform sampler2D uRune; in vec2 vP; in vec4 vCo; in vec4 vT; in vec2 vS;
  void main(){ float r=length(vP), k=vT.y, ty=vT.x, pr=vT.z, t=vT.w, a=0., op=vCo.a; vec3 c=vCo.rgb; float an=atan(vP.y,vP.x);
    if(ty<.5){ float R=1.-pow(1.-k,3.); R*=.97; float ws=clamp(3.2/vS.x,.16,1.); float w=mix(.28,.05,k)*ws; float n=fbm(vec2(an*4.,k*3.)); a=smoothstep(w,0.,abs(r-R+.02))*(1.-k)*(.7+.6*n); a+=smoothstep(R,R-.5,r)*step(r,R)*.0; float tr=smoothstep(R-.45*ws,R,r)*step(r,R)*.25*(1.-k); a+=tr; c*=1.+a; }
    else if(ty<1.5){ float s=t*pr; mat2 m=mat2(cos(s),-sin(s),sin(s),cos(s)); vec2 u=m*vP; float x=texture(uRune,u*.5+.5).a*step(r,1.); mat2 m2=mat2(cos(s*2.),sin(s*2.),-sin(s*2.),cos(s*2.)); if(r<.585) x=texture(uRune,(m2*vP)*.5+.5).a; float ap=smoothstep(0.,.12,k)*smoothstep(1.,.75,k); a=x*ap*smoothstep(0.,.25,k*4.-r)+pow(max(0.,1.-r),1.5)*.16*ap; }
    else if(ty<2.5){ float ed=smoothstep(.035,.0,abs(r-.97)); float fill=smoothstep(k+.01,k-.03,r)*.42; float hz=step(.5,fract((an/6.283)*24.+t*.6))*smoothstep(.06,.02,abs(r-.88)); a=(ed+fill+hz*.6+.13)*step(r,1.); a*=smoothstep(0.,.08,k); c*=1.+fill; }
    else if(ty<3.5){ vec2 e=(1.-abs(vP))*vS; float ed=smoothstep(.12,.03,min(e.x,e.y)); float f=step(vP.y*.5+.5,k); float ch=smoothstep(.1,.0,abs(fract((vP.y*vS.y-abs(vP.x)*vS.x*.6)*.5-t*1.5)-.5)-.12); a=ed+f*.34+.12+ch*.25; a*=smoothstep(0.,.08,k); }
    else if(ty<4.5){ float n=fbm(vP*3.+pr*37.), n2=fbm(vP*9.+pr*11.); float sp=pow(vn(vec2(an*5.+pr*50.,pr*9.)),2.); float R=.42+sp*.5+(n-.5)*.5; a=smoothstep(R,R-.1,r); float dr=smoothstep(.62,.7,vn(vP*8.+pr*70.))*smoothstep(1.,.5,r)*smoothstep(.3,.6,r); a=max(a,dr); a*=(.72+.5*n2)*smoothstep(1.,.6,k)*1.05; a=min(a,.96); c*=.8+.5*n2; }
    else if(ty<5.5){ float n=fbm(vP*3.-vec2(0.,t*1.2)+pr*9.), n2=fbm(vP*6.+vec2(t*.8,-t*1.5)); float ap=smoothstep(0.,.08,k)*smoothstep(1.,.8,k); float b=smoothstep(1.,.35,r+(n-.5)*.6); a=b*ap; float h=smoothstep(.35,.8,n2*b+.2*b); c=mix(c*.35,c*1.15+vec3(.5,.26,.02)*h,h); op*=.6*(1.-h); a*=(.35+.65*h)*.62; }
    else if(ty<6.5){ float ap=smoothstep(0.,.1,k)*smoothstep(1.,.7,k); float n=vn(vP*7.+pr*5.); float cr=smoothstep(.05,.0,abs(vn(vP*5.+pr*3.)-.5))+smoothstep(.04,.0,abs(vn(vP*11.+pr*7.)-.5))*.6; a=smoothstep(1.,.7,r+(n-.5)*.35)*ap*(.22+.4*cr); c=mix(c*.6,vec3(.8,1.15,1.4),cr); }
    else if(ty<7.5){ float s=fbm(vec2(an*2.5+pr*40.,3.)); float cr=smoothstep(.07*(1.-r)+.008,.0,abs(fract(an/6.283*7.+s*1.4+sin(r*9.+pr*20.)*.05)-.5)*r*.9); a=cr*smoothstep(1.,.2,r+k*.3)*(1.-k); c*=1.+2.*(1.-r); a+=pow(max(0.,1.-r),3.)*(1.-k)*.6; }
    else if(ty<8.5){ float A=abs(an-1.5708); if(vP.x<0.&&vP.y<0.) A=6.2832-abs(an-1.5708); A=min(A,6.2832-A); float in_=step(A,pr)*step(r,1.); float ed=smoothstep(.03,.0,abs(r-.98))+smoothstep(.03,.0,abs(A-pr)*r); a=in_*(.14+ed+smoothstep(k+.01,k-.03,r)*.42)*smoothstep(0.,.08,k); }
    else if(ty<9.5){ float s=t*pr; mat2 m=mat2(cos(s),-sin(s),sin(s),cos(s)); vec2 u=m*vP/.8; float R=length(u); float yy=step(0.,u.x); yy=mix(yy,1.,step(length(u-vec2(0.,.5)),.5)); yy=mix(yy,0.,step(length(u+vec2(0.,.5)),.5)); yy=mix(yy,0.,step(length(u-vec2(0.,.5)),.14)); yy=mix(yy,1.,step(length(u+vec2(0.,.5)),.14)); float ap=smoothstep(0.,.05,k)*smoothstep(1.,.95,k); float in_=smoothstep(1.,.985,R); float ed=smoothstep(.03,.0,abs(R-1.))+smoothstep(.02,.0,abs(r-.97)); a=(in_*mix(.62,.55,yy)+ed)*ap; vec3 yin=vec3(.015,.02,.035), yang=c*1.15; op=mix(.85,.12,yy); c=mix(yin,yang,yy)+c*ed*1.6; op*=in_; if(R>1.) op=0.; }
    else if(ty<10.5){ a=pow(max(0.,1.-r),2.)*smoothstep(0.,.1,k)*(1.-k); }
    else if(ty<11.5){ float ap=smoothstep(0.,.18,k)*smoothstep(1.,.85,k); float gr=smoothstep(0.,.25,k); float pet=0.; for(int i=0;i<3;i++){ float fi=float(i); float n=8.; float aa=an+fi*.39+t*(.2-.12*fi); float w=abs(cos(aa*n*.5)); float R=(1.-.27*fi)*gr*(.55+.45*pow(w,.7)); float e=smoothstep(.05,.0,abs(r-R))*(1.+.4*fi); float f=smoothstep(R,R-.3,r)*.18; pet+=e+f; } a=pet*ap; c=mix(c,c*1.3+vec3(.7,.45,.1),smoothstep(.5,.0,r)); }
    else { float n=fbm(vP*2.4+pr*9.+t*.15); a=smoothstep(1.,.55,r+(n-.5)*.7)*smoothstep(0.,.1,k)*smoothstep(1.,.75,k); c*=.7+.9*n; float b=smoothstep(.08,.0,abs(fract(n*3.+t*.4)-.5)-.1); c+=c*b*.7; }
    if(a<.004) discard; emit(c*a,clamp(a*op,0.,1.)); }`,
}); m.polygonOffset = true; m.polygonOffsetFactor = off; m.polygonOffsetUnits = off * 4; return m; };

const matRib = fxMaterial({
  vertexShader: `in vec4 aC; out vec2 vU; out vec4 vCo; void main(){ vU=uv; vCo=aC; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
  fragmentShader: `in vec2 vU; in vec4 vCo; void main(){ float x=clamp(abs(vU.x*2.-1.),0.,1.); float a=pow(1.-x,1.5); float core=smoothstep(.45,.0,x); vec3 c=vCo.rgb*(a*1.1)+vec3(1.,.98,.92)*core*dot(vCo.rgb,vec3(.33))*1.3; float k=vU.y; c*=k; if(k*a<.004) discard; emit(c,clamp(a*k*vCo.a,0.,1.)); }`,
});
const RV = 30000;

function digitTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d'); x.font = '104px "MSZ","STXingkai","KaiTi",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  [...'0123456789.万亿暴+免'].forEach((ch, i) => { const px = 32 + i * 64; x.save(); x.beginPath(); x.rect(i * 64, 0, 64, 128); x.clip(); const w = /[万亿暴免]/.test(ch) ? 0.62 : 1; x.translate(px, 66); x.scale(w, 1); x.lineWidth = 15; x.strokeStyle = '#000'; x.strokeText(ch, 0, 0); x.fillStyle = '#fff'; x.fillText(ch, 0, 0); x.restore(); });
  const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.premultiplyAlpha = false; return t;
}
const CH = Object.fromEntries([...'0123456789.万亿暴+免'].map((c, i) => [c, i]));

export class Fx {
  constructor(scene) {
    runeU.uRune.value = runeTexture(); this.scene = scene; const add = (g, m, o) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; x.renderOrder = o; scene.add(x); return x; };
    let g = quad(); this.P = new Ring(g, 14000, [['a0', 4], ['a1', 4], ['a2', 4], ['a3', 4]]); add(g, matPart, 8);
    // 贴地层：泼墨 < 法术 < 预警
    const gq = () => { const s = 14, p = [], I = []; for (let j = 0; j <= s; j++) for (let i = 0; i <= s; i++) { p.push((i / s) * 2 - 1, (j / s) * 2 - 1, 0); if (i < s && j < s) { const k = j * (s + 1) + i; I.push(k, k + 1, k + s + 1, k + 1, k + s + 2, k + s + 1); } } const q = new THREE.InstancedBufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); q.setIndex(I); return q; };
    const D = [['g0', 4], ['g1', 4], ['g2', 4], ['g3', 4]]; g = gq(); this.gd = new Ring(g, 420, D); add(g, matGround(-1), 2); g = gq(); this.gf = new Ring(g, 400, D); add(g, matGround(-2), 3); g = gq(); this.gt = new Ring(g, 160, D); add(g, matGround(-3), 4);
    // 光带
    g = this.rg = new THREE.BufferGeometry(); this.rp = new Float32Array(RV * 3); this.ru = new Float32Array(RV * 2); this.rc = new Float32Array(RV * 4); g.setAttribute('position', new THREE.BufferAttribute(this.rp, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(this.ru, 2).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aC', new THREE.BufferAttribute(this.rc, 4).setUsage(THREE.DynamicDrawUsage));
    const I = new Uint32Array((RV / 2 - 1) * 6); for (let i = 0; i < RV / 2 - 1; i++) { const a = i * 2; I.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], i * 6); } g.setIndex(new THREE.BufferAttribute(I, 1)); add(g, matRib, 6); this.rn = 0; this.bolts = [];
    // 数字
    g = quad(); this.N = new Ring(g, 1400, [['n0', 4], ['n1', 4], ['n2', 4]]);
    const mN = fxMaterial({ depthTest: false, uniforms: { uDig: { value: digitTexture() } }, vertexShader: `in vec4 n0,n1,n2; out vec2 vU; out vec4 vCo; void main(){ float t=uTime-n0.w,k=t/n1.w; if(k<0.||k>=1.||n1.w<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec3 p=n0.xyz; p.y+=1.6*(1.-pow(1.-k,3.)); vec4 mv=viewMatrix*vec4(p,1.); float pop=1.+1.1*exp(-t*16.)-.35*smoothstep(.6,1.,k); float s=n1.y*pop; mv.xy+=vec2((n1.x*.8+position.x*.5)*.62,position.y*.62)*s; gl_Position=projectionMatrix*mv; vU=vec2((n1.z+position.x*.5+.5)/16.,position.y*.5+.5); vCo=vec4(n2.rgb,smoothstep(1.,.65,k)); }`, fragmentShader: `uniform sampler2D uDig; in vec2 vU; in vec4 vCo; void main(){ vec4 t=texture(uDig,vU); float a=t.a*vCo.a; if(a<.02) discard; vec3 c=mix(vec3(.04,.025,.02),vCo.rgb*mix(.72,1.12,vU.y),t.r); emit(c*a,a); }` }); add(g, mN, 20);
    // 飞剑群
    this.swordMax = 900; const sg = swordGeo(1), ig = new THREE.InstancedBufferGeometry(); ig.index = sg.index; for (const k in sg.attributes) ig.setAttribute(k, sg.attributes[k]); ig._n = this.swordMax; this.s0 = inst(ig, 's0', 4); this.s1 = inst(ig, 's1', 4); this.s2 = inst(ig, 's2', 4); this.sg = ig; ig.instanceCount = 0; this.sn = 0;
    const mS = inkMaterial({ side: THREE.DoubleSide, vHead: 'in vec4 s0,s1,s2;', vert: `vec3 f=normalize(s1.xyz); vec3 r=normalize(cross(abs(f.y)>.98?vec3(0.,0.,1.):vec3(0.,1.,0.),f)); vec3 u=cross(f,r); float cr=cos(s1.w),sr=sin(s1.w); vec3 r2=r*cr+u*sr; u=u*cr-r*sr; r=r2; p=(r*p.x*1.5+u*p.y*1.5+f*(p.z-.35))*s0.w+s0.xyz; n=r*n.x+u*n.y+f*n.z; c.rgb=mix(c.rgb,s2.rgb,.8*step(.5,c.a)); c.a*=s2.a;`, frag: 'edge=.8; rim=.5;' }); const sm = add(ig, mS, 0); sm.layers.enable(1);
    this.meshes = {}; this.lists = {};
    this.buildSolids(add); this.q = 1;
  }
  buildSolids(add) {
    // 每帧重填的实体实例：冰晶、番天印、八卦盘、弹丸、灵气珠、元宝、月牙剑气
    const mk = (name, geo, max, o = {}) => { const ig = new THREE.InstancedBufferGeometry(); ig.index = geo.index; for (const k in geo.attributes) ig.setAttribute(k, geo.attributes[k]); ig._n = max; const a = inst(ig, 's0', 4), b = inst(ig, 's1', 4), c = inst(ig, 's2', 4); ig.instanceCount = 0; const m = (o.fx ? fxMaterial : inkMaterial)(o.mat); const x = add(ig, m, o.order || 0); if (!o.fx && !o.noShadow) x.layers.enable(1); this.lists[name] = { ig, a, b, c, max, n: 0 }; };
    const base = `float ya=s1.x, cy=cos(ya), sy=sin(ya); float pt=s1.y, cp=cos(pt), sp=sin(pt); p*=vec3(s1.z,s1.w,s1.z)*s0.w; p.yz=mat2(cp,sp,-sp,cp)*p.yz; n.yz=mat2(cp,sp,-sp,cp)*n.yz; p.xz=mat2(cy,-sy,sy,cy)*p.xz; n.xz=mat2(cy,-sy,sy,cy)*n.xz; p+=s0.xyz;`;
    let S = new Sculpt(); S.color('#3f8fd0', '#e8fbff', 0.35); S.add(new THREE.ConeGeometry(0.34, 2.2, 5), [0, 1, 0]); S.add(new THREE.ConeGeometry(0.22, 1.4, 5), [0.32, 0.55, 0.1], [0.1, 0, -0.42]).add(new THREE.ConeGeometry(0.2, 1.2, 5), [-0.28, 0.45, -0.12], [-0.12, 0, 0.5]);
    mk('ice', toFlat(S.build()), 260, { mat: { vHead: 'in vec4 s0,s1,s2;', vert: base, frag: 'rim=1.1; alb*=.9; wrap=.3;' } });
    // 番天印：方玺 + 盘螭钮 + 篆刻边
    S = new Sculpt(); S.color('#2f8f74', '#8fe0b8', 0.05).box([0, 0.55, 0], [2, 1.1, 2]); S.color('#d9a441', null, 0.25); for (const y of [0.04, 1.08]) for (const [a, b] of [[1, 0], [0, 1]]) for (const k of [-1, 1]) S.box([a ? k * 1.0 : 0, y, b ? k * 1.0 : 0], [a ? 0.09 : 2.1, 0.09, a ? 2.1 : 0.09]); S.color('#1d6b57', '#a8f0cc', 0.05).tube([[-0.6, 1.1, 0.2], [-0.5, 1.6, -0.1], [0, 1.8, 0.15], [0.45, 1.6, -0.1], [0.62, 1.12, 0.1]], [0.2, 0.24, 0.25, 0.22, 0.14], 9).ball([-0.62, 1.32, 0.42], [0.26, 0.22, 0.3], [0, 0, 0], 9).cone([-0.75, 1.5, 0.35], 0.06, 0.3, [-0.5, 0, 0.3], 5).cone([-0.5, 1.52, 0.35], 0.06, 0.3, [-0.5, 0, -0.2], 5);
    S.color('#d9a441', null, 0.5); for (let f = 0; f < 4; f++) { S.push([0, 0, 0], [0, (f * Math.PI) / 2, 0]); for (let i = 0; i < 3; i++) S.box([-0.5 + i * 0.5, 0.56, 1.01], [0.07, 0.62, 0.03]).box([-0.5 + i * 0.5, 0.4 + 0.16 * i, 1.01], [0.34, 0.07, 0.03]); S.pop(); }
    mk('seal', S.build(), 24, { mat: { vHead: 'in vec4 s0,s1,s2;', vert: base + 'c.rgb=mix(c.rgb,s2.rgb,s2.a);', frag: 'rim=.7;' } });
    // 八卦盘
    S = new Sculpt(); S.color('#c98a2a', null, 0.25).add(new THREE.TorusGeometry(0.62, 0.075, 6, 28), [0, 0, 0], [Math.PI / 2, 0, 0]); S.color('#1a1410').cyl([0, 0, 0], 0.6, 0.6, 0.07, [0, 0, 0], 28); S.color('#ffe9b0', null, 1.3); for (let i = 0; i < 8; i++) { S.push([0, 0, 0], [0, (i / 8) * TAU, 0]); for (let k = 0; k < 2; k++) (i >> k) & 1 ? S.box([0, 0.045, 0.5 - k * 0.09], [0.24, 0.03, 0.045]) : S.box([-0.07, 0.045, 0.5 - k * 0.09], [0.1, 0.03, 0.045]).box([0.07, 0.045, 0.5 - k * 0.09], [0.1, 0.03, 0.045]); S.cone([0, 0, 0.64], 0.07, 0.22, [Math.PI / 2, 0, 0], 4); S.pop(); } S.color('#f5efe0', null, 0.7).ball([0.11, 0.03, 0], [0.17, 0.05, 0.24], [0, 0, 0], 10); S.color('#0b0b10').ball([-0.11, 0.03, 0], [0.17, 0.05, 0.24], [0, 0, 0], 10);
    mk('disc', S.build(), 40, { mat: { vHead: 'in vec4 s0,s1,s2;', vert: base + 'c.rgb=mix(c.rgb,s2.rgb,s2.a);', frag: 'rim=.7;' } });
    // 妖弹：墨核朱焰
    S = new Sculpt(); S.color('#ffffff').ball([0, 0, 0], 1, [0, 0, 0], 12);
    mk('orb', S.build(), 420, { mat: { vHead: 'in vec4 s0,s1,s2; out vec3 vK;', vert: `vK=s2.rgb; p*=1.+.12*sin(uTime*20.+p.y*4.+s0.x); ` + base, fHead: 'in vec3 vK;', frag: `vec3 VV=normalize(cameraPosition-vW); float f=1.-abs(dot(N,VV)); float n=vn(vL.xy*3.+uTime*6.); alb=vec3(.02,.01,.015); emis=vK*(smoothstep(.25,.75,f+n*.25)*2.6+.05); rim=0.;` } });
    // 灵气珠
    mk('gem', toFlat(new Sculpt().color('#ffffff').add(new THREE.OctahedronGeometry(0.5, 0), [0, 0, 0], [0, 0, 0], [0.62, 1, 0.62]).build()), 900, { noShadow: true, mat: { vHead: 'in vec4 s0,s1,s2; out vec3 vK;', vert: 'vK=s2.rgb;' + base, fHead: 'in vec3 vK;', frag: 'alb=vK*.5; emis=vK*(.55+.9*pow(max(0.,N.y),2.)+.5*step(.6,N.x)); rim=.6; edge=.6;' } });
    S = new Sculpt(); S.color('#c98a1a', '#ffe08a', 0.35).ball([0, 0.16, 0], [0.5, 0.2, 0.26], [0, 0, 0], 12, (p) => { p.y += 0.9 * p.x * p.x - 0.1; }).ball([0, 0.26, 0], [0.2, 0.16, 0.18], [0, 0, 0], 10);
    mk('gold', S.build(), 120, { mat: { vHead: 'in vec4 s0,s1,s2;', vert: base, frag: 'rim=1.;' } });
    // 宝匣、蟠桃、磁石符
    S = new Sculpt(); S.color('#7a1f1a', '#b83226').box([0, 0.35, 0], [1.1, 0.7, 0.75]); S.color('#c23a24', '#e0553a').ball([0, 0.7, 0], [0.55, 0.3, 0.375], [0, 0, 0], 14); S.color('#f0c050', null, 0.6); for (const k of [-0.42, 0, 0.42]) S.box([k, 0.36, 0], [0.09, 0.74, 0.79]); S.box([0, 0.68, 0], [1.16, 0.09, 0.8]).ball([0, 0.62, 0.4], [0.13, 0.13, 0.06], [0, 0, 0], 10);
    mk('chest', S.build(), 12, { mat: { vHead: 'in vec4 s0,s1,s2;', vert: base, frag: 'rim=.9;' } });
    S = new Sculpt(); S.color('#ffd9b0', '#ff7a86', 0.25).ball([0, 0.4, 0], [0.4, 0.42, 0.4], [0, 0, 0], 14, (p) => { if (p.y > 0.7) p.y += 0.25; }); S.color('#3f9a5a').ball([0.2, 0.86, 0], [0.24, 0.03, 0.1], [0, 0, 0.5], 8).ball([-0.2, 0.84, 0], [0.22, 0.03, 0.1], [0, 0, -0.5], 8);
    mk('peach', S.build(), 20, { mat: { vHead: 'in vec4 s0,s1,s2;', vert: base, frag: 'rim=.8;' } });
    S = new Sculpt(); S.color('#f2c84a', null, 0.4).box([0, 0.5, 0], [0.5, 0.95, 0.04]); S.color('#c8281a', null, 0.9).box([0, 0.72, 0], [0.3, 0.06, 0.07]).box([0, 0.5, 0], [0.06, 0.6, 0.07]).box([0, 0.42, 0], [0.24, 0.05, 0.07]).box([0, 0.27, 0], [0.3, 0.05, 0.07]);
    mk('talis', S.build(), 20, { mat: { side: THREE.DoubleSide, vHead: 'in vec4 s0,s1,s2;', vert: base, frag: 'rim=.8;' } });
    // 剑气月牙
    { const n = 24, pos = [], uv = [], idx = [], nor = [], col = []; for (let i = 0; i <= n; i++) { const t = i / n, a = (t - 0.5) * 2.7, w = Math.pow(Math.sin(t * Math.PI), 0.8) * 0.42; for (let k = 0; k < 2; k++) { const r = 1 - k * w; pos.push(Math.sin(a) * r, 0, Math.cos(a) * r - 0.6); uv.push(t, k); nor.push(0, 1, 0); col.push(1, 1, 1, 1); } if (i < n) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('aCol', new THREE.Float32BufferAttribute(col, 4)); g.setIndex(idx);
      mk('slash', g, 200, { fx: true, order: 7, mat: { vertexShader: `in vec4 s0,s1,s2; out vec2 vU; out vec4 vK; void main(){ vU=uv; vK=s2; vec3 p=position; vec3 n=vec3(0.,1.,0.); ${base} gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`, fragmentShader: `in vec2 vU; in vec4 vK; void main(){ float e=vU.y; float n=fbm(vec2(vU.x*14.,e*2.-uTime*5.)); float a=smoothstep(1.,.15,e+(n-.5)*.9)*smoothstep(0.,.12,vU.x)*smoothstep(1.,.88,vU.x); float core=smoothstep(.3,.0,e); float th=mix(smoothstep(1.,.15,e+(n-.5)*.9),pow(max(0.,1.-e),2.)*.8+core*.4,step(vK.a,.6)); a*=mix(th,1.,step(.6,vK.a)); vec3 c=vK.rgb*(a*1.2)+vec3(1.)*core*1.2; if(a<.01) discard; emit(c*vK.a,a*vK.a*.5); }` } }); }
    // 光柱
    { const g = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, 0.5, 0); g.setAttribute('aCol', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 4).fill(1), 4)); mk('beam', g, 40, { fx: true, order: 7, mat: { side: THREE.DoubleSide, vertexShader: `in vec4 s0,s1,s2; out vec2 vU; out vec4 vK; out vec3 vN2,vW2; void main(){ vU=uv; vK=s2; vec3 p=position,n=normal; ${base} vN2=n; vW2=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`, fragmentShader: `in vec2 vU; in vec4 vK; in vec3 vN2,vW2; void main(){ vec3 V=normalize(cameraPosition-vW2); V.y=0.; float f=abs(dot(normalize(vN2),normalize(V))); float n=fbm(vec2(vU.x*18.,vU.y*3.-uTime*2.2)); float a=pow(f,1.6)*(.35+1.1*n)*pow(clamp(1.-vU.y,0.,1.),.8)*smoothstep(0.,.01,vU.y); emit(vK.rgb*a*.85*vK.a,a*.12*vK.a); }` } }); }
  }
  /** 实体实例：每帧重填 */
  put(name, x, y, z, s, ry = 0, rx = 0, sx = 1, sy = 1, r = 1, g = 1, b = 1, a = 0) { const L = this.lists[name]; if (L.n >= L.max) return; const i = L.n++ * 4; const A = L.a.array, B = L.b.array, C = L.c.array; A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = s; B[i] = ry; B[i + 1] = rx; B[i + 2] = sx; B[i + 3] = sy; C[i] = r; C[i + 1] = g; C[i + 2] = b; C[i + 3] = a; }
  sword(x, y, z, dx, dy, dz, s, roll, c, glow = 1) { if (this.sn >= this.swordMax) return; const i = this.sn++ * 4, A = this.s0.array, B = this.s1.array, C = this.s2.array; A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = s; B[i] = dx; B[i + 1] = dy; B[i + 2] = dz; B[i + 3] = roll; C[i] = c[0]; C[i + 1] = c[1]; C[i + 2] = c[2]; C[i + 3] = glow; }
  part(type, x, y, z, vx, vy, vz, life, s0, s1, c, op = 0, grav = 0, delay = 0) { const R = this.P, i = R.next() * 4, [a, b, d, e] = R.a; a.array[i] = x; a.array[i + 1] = y; a.array[i + 2] = z; a.array[i + 3] = G.uTime.value + delay; b.array[i] = vx; b.array[i + 1] = vy; b.array[i + 2] = vz; b.array[i + 3] = life; d.array[i] = c[0]; d.array[i + 1] = c[1]; d.array[i + 2] = c[2]; d.array[i + 3] = op; e.array[i] = s0; e.array[i + 1] = s1; e.array[i + 2] = type; e.array[i + 3] = grav; }
  burst(type, x, y, z, n, spd, life, s0, s1, c, op = 0, grav = 0, up = 0.6) { n = Math.max(1, Math.round(n * this.q)); for (let i = 0; i < n; i++) { const a = rand(TAU), v = spd * (0.35 + Math.random() * 0.85); this.part(type, x, y, z, Math.cos(a) * v, rand(0.1, 1) * v * up, Math.sin(a) * v, life * rand(0.6, 1.2), s0 * rand(0.7, 1.3), s1, c, op, grav); } }
  /** 贴地图案。layer: d 泼墨 / f 法术 / t 预警；返回槽位供持续刷新 */
  ground(layer, type, x, z, sx, sz, rot, life, c, op = 0, param = 0, delay = 0, lift = 0) { const R = layer === 'd' ? this.gd : layer === 't' ? this.gt : this.gf, k = R.next(), i = k * 4, [a, b, d, e] = R.a; a.array[i] = x; a.array[i + 1] = z; a.array[i + 2] = rot; a.array[i + 3] = lift; b.array[i] = sx; b.array[i + 1] = sz; b.array[i + 2] = type; b.array[i + 3] = param; d.array[i] = G.uTime.value + delay; d.array[i + 1] = life; e.array[i] = c[0]; e.array[i + 1] = c[1]; e.array[i + 2] = c[2]; e.array[i + 3] = op; return k; }
  moveGround(layer, k, x, z) { const R = layer === 't' ? this.gt : this.gf; R.a[0].array[k * 4] = x; R.a[0].array[k * 4 + 1] = z; R.touch(k); }
  ring(x, z, r, c, life = 0.5, op = 0, delay = 0) { return this.ground('f', GT.RING, x, z, r, r, rand(TAU), life, c, op, 0, delay); }
  splat(x, z, s, c = [0.03, 0.025, 0.03]) { this.ground('d', GT.SPLAT, x, z, s, s, rand(TAU), 26, c, 0.92, Math.random()); }
  /** 光带：pts=[x,y,z,...] 从尾到头 */
  ribbon(P, n, width, c, fade = 1, op = 0.25, taper = true, start = 0) {
    if (n < 2 || this.rn + n * 2 + 4 > RV) return; const cx = this.cx, cy = this.cy, cz = this.cz; let v = this.rn; const p = this.rp, u = this.ru, C = this.rc;
    const L = P.length / 3; for (let i = 0; i < n; i++) {
      const k = ((start + i) % L) * 3, a = ((start + Math.max(0, i - 1)) % L) * 3, b = ((start + Math.min(n - 1, i + 1)) % L) * 3, tx = P[b] - P[a], ty = P[b + 1] - P[a + 1], tz = P[b + 2] - P[a + 2], ex = cx - P[k], ey = cy - P[k + 1], ez = cz - P[k + 2]; let sx = ty * ez - tz * ey, sy = tz * ex - tx * ez, sz = tx * ey - ty * ex; const l = Math.hypot(sx, sy, sz) || 1, t = i / (n - 1), w = width * (taper ? 0.12 + 0.88 * t : 1) / l; sx *= w; sy *= w; sz *= w; const f = (taper ? t * t : 1) * fade;
      for (let e = 0; e < 2; e++) { const s = e ? 1 : -1; if (i === 0 && e === 0 && v > 0) { this.dup(v, P[k] - sx, P[k + 1] - sy, P[k + 2] - sz); v += 2; }
        p[v * 3] = P[k] + sx * s; p[v * 3 + 1] = P[k + 1] + sy * s; p[v * 3 + 2] = P[k + 2] + sz * s; u[v * 2] = e; u[v * 2 + 1] = f; C[v * 4] = c[0]; C[v * 4 + 1] = c[1]; C[v * 4 + 2] = c[2]; C[v * 4 + 3] = op; v++; }
    } this.rn = v;
  }
  dup(v, x, y, z) { const p = this.rp; p[v * 3] = p[v * 3 - 3]; p[v * 3 + 1] = p[v * 3 - 2]; p[v * 3 + 2] = p[v * 3 - 1]; p[v * 3 + 3] = x; p[v * 3 + 4] = y; p[v * 3 + 5] = z; this.ru[v * 2 + 1] = 0; this.ru[v * 2 + 3] = 0; }
  /** 闪电：分形折线，短命抖动 */
  bolt(x0, y0, z0, x1, y1, z1, c, w = 0.22, life = 0.22, jag = 0.16, forks = 1) {
    const gen = (ax, ay, az, bx, by, bz, d, j) => { const n = 1 << d, P = new Float32Array((n + 1) * 3), L = Math.hypot(bx - ax, by - ay, bz - az); P.set([ax, ay, az]); P.set([bx, by, bz], n * 3); for (let s = n; s > 1; s >>= 1) { const h = s >> 1, r = L * j * (s / n); for (let i = h; i < n; i += s) for (let k = 0; k < 3; k++) P[i * 3 + k] = (P[(i - h) * 3 + k] + P[(i + h) * 3 + k]) / 2 + (Math.random() - 0.5) * r; } return P; };
    const P = gen(x0, y0, z0, x1, y1, z1, 4, jag); this.bolts.push({ P, c, w, life, t: 0 });
    for (let f = 0; f < forks; f++) { const i = 4 + Math.floor(Math.random() * 9), L = Math.hypot(x1 - x0, y1 - y0, z1 - z0) * 0.28; this.bolts.push({ P: gen(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], P[i * 3] + rand(-L, L), P[i * 3 + 1] - L * rand(0.2, 0.9), P[i * 3 + 2] + rand(-L, L), 3, jag * 1.3), c, w: w * 0.5, life: life * 0.8, t: 0 }); }
  }
  num(x, y, z, v, crit, c) { const s = (crit ? '暴' : '') + cn(v), R = this.N, n = s.length, sz = crit ? 0.8 : 0.55; x += rand(-0.4, 0.4); z += rand(-0.3, 0.3); for (let k = 0; k < n; k++) { const i = R.next() * 4, [a, b, d] = R.a; a.array[i] = x; a.array[i + 1] = y; a.array[i + 2] = z; a.array[i + 3] = G.uTime.value; b.array[i] = k - (n - 1) / 2; b.array[i + 1] = sz; b.array[i + 2] = CH[s[k]] ?? 0; b.array[i + 3] = crit ? 0.95 : 0.65; d.array[i] = c[0]; d.array[i + 1] = c[1]; d.array[i + 2] = c[2]; } }
  begin(cam) { this.cx = cam.position.x; this.cy = cam.position.y; this.cz = cam.position.z; this.rn = 0; this.sn = 0; for (const k in this.lists) this.lists[k].n = 0; }
  end(dt) {
    for (let i = this.bolts.length - 1; i >= 0; i--) { const b = this.bolts[i]; b.t += dt; if (b.t >= b.life) { this.bolts.splice(i, 1); continue; } const k = 1 - b.t / b.life; if (Math.random() < 0.45) for (let j = 3; j < b.P.length - 3; j++) b.P[j] += (Math.random() - 0.5) * 0.12; this.ribbon(b.P, b.P.length / 3, b.w * (0.5 + 0.5 * k), b.c, (0.4 + 0.6 * Math.random()) * Math.min(1, k * 2), 0.15, false); }
    for (const R of [this.P, this.gd, this.gf, this.gt, this.N]) R.flush();
    const g = this.rg, up = (a, n) => { a.clearUpdateRanges(); a.addUpdateRange(0, n); a.needsUpdate = true; }; up(g.attributes.position, this.rn * 3); up(g.attributes.uv, this.rn * 2); up(g.attributes.aC, this.rn * 4); g.setDrawRange(0, Math.max(0, (this.rn / 2 - 1) * 6));
    this.sg.instanceCount = this.sn; for (const a of [this.s0, this.s1, this.s2]) up(a, this.sn * 4);
    for (const k in this.lists) { const L = this.lists[k]; L.ig.instanceCount = L.n; if (L.n) for (const a of [L.a, L.b, L.c]) up(a, L.n * 4); }
  }
  clear() { for (const R of [this.P, this.gd, this.gf, this.gt, this.N]) { for (const a of R.a) { a.array.fill(0); } R.lo = 0; R.hi = R.n; } this.bolts.length = 0; }
}
function toFlat(g) { const x = g.toNonIndexed(); x.computeVertexNormals(); x.setIndex([...Array(x.attributes.position.count).keys()]); return x; }
