// 场景：地表、溪流、山峰、草木、云海、天穹与昼夜
import * as THREE from 'three';
import { Sculpt, hex } from '../render/geo.js';
import { G, inkMaterial, fxMaterial, WORLD } from '../render/ink.js';
import { rng, TAU, lerp, clamp, smooth, fbm } from '../core/util.js';
import { ARENA_R, WATER_Y, buildHeight, heightAt, rawHeight, riverX, riverDist, seedTerrain, rimAt } from './terrain.js';
import * as P from './props.js';

const h = hex;
const palBase = { bark: h('#4a3526'), bark2: h('#6b4c33'), stone: h('#8f8673'), stoneHi: h('#c9bfa6'), pillar: h('#a8321f'), gold: h('#e0ae45'), eave: h('#5b3a24'), tile: h('#1f5f7a'), lamp: h('#ffb24d'), iron: h('#3a4048'), ironHi: h('#a9b6bd'), bam: h('#3f7d4c'), bamHi: h('#8fbf6a'), leafLo: h('#123b33'), leafHi: h('#3a8a68'), petalLo: h('#c9546a'), petalHi: h('#ffd0cf') };

/** 三重天地。env 为昼夜关键帧：sun 色 / dir / sky / bounce / fog / rim / 曝光 / 夜 */
export const STAGES = [
  {
    id: 'jiangshan', name: '千里江山', sub: '石青石绿，泥金为骨', seed: 1, char: '山',
    pal: palBase, trees: { pine: 34, blossom: 22, bamboo: 14, dead: 0 }, petal: h('#ff9fae'),
    uni: { uPalA: '#1c5fa6', uPalB: '#23806a', uPalC: '#8f5a2c', uGround: '#887048', uGrass: '#33694b', uWater: '#2c7a86' }, glow: 0,
    env: [
      { sun: [1.7, 1.3, 0.82], dir: [0.55, 0.72, 0.42], sky: [0.42, 0.52, 0.6], bn: [0.36, 0.28, 0.18], fog: [0.52, 0.38, 0.2], rim: [1, 0.78, 0.42], ex: 1.0, n: 0 },
      { sun: [2.0, 1.12, 0.55], dir: [0.72, 0.42, 0.3], sky: [0.42, 0.4, 0.52], bn: [0.4, 0.24, 0.16], fog: [0.6, 0.27, 0.12], rim: [1.3, 0.62, 0.25], ex: 1.0, n: 0.25 },
      { sun: [0.42, 0.62, 1.0], dir: [-0.4, 0.7, 0.45], sky: [0.17, 0.25, 0.42], bn: [0.12, 0.13, 0.17], fog: [0.07, 0.13, 0.24], rim: [0.45, 0.75, 1.2], ex: 1.08, n: 1 },
      { sun: [0.95, 0.42, 0.36], dir: [-0.3, 0.75, 0.3], sky: [0.26, 0.16, 0.27], bn: [0.2, 0.09, 0.08], fog: [0.25, 0.05, 0.06], rim: [1.3, 0.4, 0.3], ex: 1.05, n: 1 },
    ],
  },
  {
    id: 'yanyuan', name: '赤焰炎渊', sub: '丹砂作山，熔金为水', seed: 2, char: '焰',
    pal: { ...palBase, bark: h('#241a1a'), bark2: h('#4a2a22'), leafLo: h('#5a1a14'), leafHi: h('#d9572a'), petalLo: h('#a82a18'), petalHi: h('#ff9a45'), tile: h('#3a2430'), stone: h('#4d4340'), stoneHi: h('#8a7468') }, trees: { pine: 8, blossom: 24, bamboo: 0, dead: 26 }, petal: h('#ff7a2a'),
    uni: { uPalA: '#d8482a', uPalB: '#7c2430', uPalC: '#2b1d24', uGround: '#6b3f30', uGrass: '#5a2a26', uWater: '#ff5a14' }, glow: 1,
    env: [
      { sun: [1.7, 1.0, 0.62], dir: [0.6, 0.6, 0.4], sky: [0.42, 0.3, 0.34], bn: [0.42, 0.18, 0.1], fog: [0.42, 0.15, 0.08], rim: [1.4, 0.55, 0.2], ex: 1.0, n: 0.2 },
      { sun: [1.6, 0.72, 0.4], dir: [0.7, 0.42, 0.2], sky: [0.32, 0.2, 0.3], bn: [0.42, 0.14, 0.07], fog: [0.5, 0.15, 0.09], rim: [1.5, 0.5, 0.2], ex: 1.05, n: 0.6 },
      { sun: [0.7, 0.45, 0.62], dir: [-0.4, 0.7, 0.4], sky: [0.22, 0.17, 0.34], bn: [0.34, 0.11, 0.06], fog: [0.2, 0.06, 0.1], rim: [1.4, 0.5, 0.4], ex: 1.1, n: 1 },
      { sun: [1.1, 0.4, 0.3], dir: [-0.3, 0.75, 0.3], sky: [0.28, 0.13, 0.2], bn: [0.4, 0.1, 0.05], fog: [0.3, 0.05, 0.04], rim: [1.6, 0.45, 0.25], ex: 1.08, n: 1 },
    ],
  },
  {
    id: 'yuegong', name: '寒月琼宫', sub: '玉骨冰肌，孤轮照雪', seed: 3, char: '月',
    pal: { ...palBase, bark: h('#3a3a4a'), bark2: h('#6a6a7c'), leafLo: h('#2b5a72'), leafHi: h('#f0f7ff'), petalLo: h('#b8486c'), petalHi: h('#ffe6ee'), tile: h('#2b4a86'), stone: h('#8b9ab0'), stoneHi: h('#e8f0fa'), pillar: h('#f0f2f5'), lamp: h('#8fdcff') }, trees: { pine: 40, blossom: 20, bamboo: 0, dead: 6 }, petal: h('#eaf6ff'),
    uni: { uPalA: '#eef6ff', uPalB: '#7fb2d8', uPalC: '#3b5688', uGround: '#8397ae', uGrass: '#a9bccf', uWater: '#4aa6d8' }, glow: 0.35,
    env: [
      { sun: [0.95, 1.1, 1.35], dir: [0.45, 0.72, 0.4], sky: [0.32, 0.4, 0.56], bn: [0.22, 0.26, 0.36], fog: [0.26, 0.36, 0.52], rim: [0.6, 0.85, 1.2], ex: 0.95, n: 0.4 },
      { sun: [1.1, 0.85, 1.1], dir: [0.65, 0.45, 0.3], sky: [0.32, 0.32, 0.52], bn: [0.24, 0.2, 0.32], fog: [0.28, 0.22, 0.4], rim: [1.0, 0.7, 1.2], ex: 0.95, n: 0.5 },
      { sun: [0.5, 0.75, 1.2], dir: [-0.4, 0.7, 0.4], sky: [0.16, 0.24, 0.44], bn: [0.1, 0.14, 0.22], fog: [0.08, 0.16, 0.32], rim: [0.5, 0.9, 1.5], ex: 1.05, n: 1 },
      { sun: [0.7, 0.45, 1.05], dir: [-0.3, 0.75, 0.3], sky: [0.2, 0.15, 0.4], bn: [0.13, 0.09, 0.2], fog: [0.14, 0.07, 0.26], rim: [1.0, 0.5, 1.5], ex: 1.05, n: 1 },
    ],
  },
];

const matTerrain = inkMaterial({
  frag: /* glsl */`
  vec2 q=vW.xz; float n1=fbm(q*.045+3.), n2=vn(q*.7), n3=fbm(q*.35);
  vec3 silk=uGround*(.78+.42*fbm(q*.12+9.)); silk=mix(silk,silk*vec3(.72,.7,.66),smoothstep(.55,.75,n3)*.5);
  float g=smoothstep(.47,.58,n1+(n2-.5)*.10+(n3-.5)*.12);
  vec3 grass=mix(uGrass,uPalB,.45*n3)*(.72+.5*n2);
  alb=mix(silk,grass,g*.92);
  alb*=1.-.3*smoothstep(.0,.5,g)*smoothstep(1.,.5,g);          // 草缘墨晕
  float dotp=smoothstep(.80,.9,vn(q*2.6))*smoothstep(.4,.6,n3); alb=mix(alb,alb*.55,dotp*.5); // 苔点
  float wet=smoothstep(.45,-.4,vW.y)*step(-3.,vW.y); alb=mix(alb,uPalC*.55,wet*.55);
  // 陡坡显岩：石青石绿 + 皴线
  float sl=smoothstep(.86,.62,N.y); float t=clamp((vW.y+26.)/27.,0.,1.);
  float st=vn(vec2(atan(q.y,q.x)*36.,vW.y*.35)); vec3 rock=mix(uPalC,uPalB,smoothstep(.35,.85,t+(st-.5)*.3)); rock=mix(rock,uPalA,smoothstep(.75,1.05,t+(n3-.5)*.4)*.7);
  rock*=.62+.6*st; rock*=1.-.45*smoothstep(.62,.7,vn(vec2(atan(q.y,q.x)*90.,vW.y*.9+n3*4.)));
  alb=mix(alb,rock,sl);
  // 中央太极石坪
  float r=length(q); if(r<9.6){
    float a=atan(q.y,q.x); vec2 u=q/6.; float R=length(u);
    float yy=step(0.,u.x); yy=mix(yy,1.,step(length(u-vec2(0.,.5)),.5)); yy=mix(yy,0.,step(length(u+vec2(0.,.5)),.5));
    yy=mix(yy,0.,step(length(u-vec2(0.,.5)),.15)); yy=mix(yy,1.,step(length(u+vec2(0.,.5)),.15));
    vec3 pv=mix(vec3(.10,.095,.09),vec3(.60,.55,.45),yy);
    float seg=8.*a/6.28318+.5, sx=fract(seg)-.5; float bar=0.; float id=floor(mod(seg,8.));
    for(int k=0;k<3;k++){ float rr=6.75+float(k)*.62; float on=step(abs(r-rr),.17)*step(abs(sx)*6.28*r/8.,1.25); float br=step(.5,fract(floor(id/pow(2.,float(k)))*.5)); on*=mix(1.,step(.22,abs(sx)*6.28*r/8.),br); bar=max(bar,on); }
    pv=mix(pv,vec3(.42,.37,.29),step(6.,r)); pv=mix(pv,vec3(.85,.62,.22),bar);
    float ring=smoothstep(.09,.03,abs(r-6.12))+smoothstep(.12,.05,abs(r-9.)); pv=mix(pv,vec3(.75,.55,.2),clamp(ring,0.,1.));
    float jt=smoothstep(.03,.0,abs(fract(r*.62)-.5)-.47); pv*=.78+.35*fbm(q*1.3); pv*=1.-.25*jt*step(6.,r);
    alb=mix(alb,pv,smoothstep(9.55,9.2,r+(n2-.5)*.6)); }
  rim=.05; edge=.35; wrap=.25;`,
});

const matRock = inkMaterial({
  occl: true,
  frag: /* glsl */`
  float t=vC.r, cr=vC.g; float n=fbm(vec2(vUv.x*26.,t*5.)), n2=vn(vec2(vUv.x*70.,t*9.));
  vec3 c=mix(uPalC,uPalB,smoothstep(.12,.42,t+(n-.5)*.35)); c=mix(c,uPalA,smoothstep(.42,.86,t+(n-.5)*.45));
  c*=.72+.55*n; c=mix(c,c*vec3(.26,.27,.34),clamp(cr*.62,0.,.7));
  c*=1.-.5*smoothstep(.6,.72,vn(vec2(vUv.x*52.+n*3.,t*13.)))*(.35+.65*(1.-t));  // 披麻皴
  float gv=vn(vec2(vUv.x*34.+sin(t*9.)*.5,t*2.2)); float gl=smoothstep(.03,.0,abs(gv-.55))*smoothstep(.2,.5,t)*smoothstep(1.,.8,t)*smoothstep(.5,.62,n2+.12)*(1.-uNight*.4); c=mix(c,vec3(.9,.62,.2),gl*.32); // 泥金勾勒
  alb=c; rim=.28;`,
});
const SWAY = /* glsl */`{ float k=aAnim.z; if(k>0.){ float s=sin(uReal*1.3+w.x*.35+w.z*.3+aAnim.w)+.5*sin(uReal*2.7+w.x+aAnim.w); w.xyz+=vec3(s*k,.3*s*k,.6*s*k); } }`;
const matProp = inkMaterial({
  occl: true, vHead: 'in vec4 aAnim;', world: SWAY,
  frag: `float n=vn(vW.xz*4.+vW.y*5.);
    if(vC.a<-.5){ emis=vec3(0.); vec3 a=abs(N); vec2 q=a.y>.5?vW.xz:(a.x>a.z?vW.zy:vW.xy); float c=vn(q*2.2)*6.28; vec2 r=mat2(cos(c),-sin(c),sin(c),cos(c))*q;
      float s1=vn(r*vec2(26.,5.)), s2=vn(r.yx*vec2(22.,4.)+9.); float st=max(s1,s2); float isP=step(vC.g,vC.r); float dab=vn(q*7.)*.6+vn(q*13.)*.4; alb=mix(mix(alb*.42,alb*1.5,smoothstep(.42,.86,st)), mix(alb*vec3(.72,.42,.5),alb*1.12,smoothstep(.3,.56,dab)), isP); alb*=mix(.55,1.12,smoothstep(-.3,.9,N.y)); wrap=.2; }
    else alb*=.8+.4*n; emis*=mix(.35,1.6,uNight)*(.9+.1*sin(uReal*5.+vW.x)); `,
});
const matCloud = inkMaterial({
  vHead: 'in vec4 aAnim;', world: 'w.x+=sin(uReal*.03+w.z*.02)*6.;',
  frag: `alb=mix(alb,uFog*1.1,.35); wrap=.5; rim=.5; edge=.45; alb*=.9+.2*fbm(vW.xz*.12+vW.y*.2);`,
});

const matWater = fxMaterial({
  vertexShader: `out vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: /* glsl */`in vec3 vW;
  void main(){ vec2 q=vW.xz; float gy=groundY(q); float d=vW.y-gy; if(d<0.||gy<-3.) discard;
    float sh=smoothstep(0.,.3,d); float w1=fbm(q*.5+vec2(0.,uTime*.35)), w2=fbm(q*.9+vec2(uTime*.2,uTime*.5));
    float ln=smoothstep(.055,.0,abs(fract((q.y*.55+w1*2.6)*1.)-.5)*.5)*smoothstep(.45,.6,w2);  // 传统水纹线
    vec3 c=uWater*(.55+.6*w1)*(uSky+uSunCol*.45); c=mix(c,vec3(.95,.97,.92)*(uSky+uSunCol*.4),ln*.55);
    float foam=smoothstep(.1,.02,d+(w2-.5)*.08); c=mix(c,vec3(1.)*(uSky+uSunCol*.45),foam*.7);
    c+=uWater*uWaterGlow*(1.4+2.6*pow(w1,2.)+ln*1.5); 
    vec3 V=normalize(cameraPosition-vW); vec3 H=normalize(V+uSunDir); float sp=pow(max(0.,H.y+(w2-.5)*.12),90.); c+=uSunCol*sp*.7;
    float a=mix(.35,.86,sh); emit(c*a,a); }`,
});

const GN = 9000, GS = 64;
const matGrass = inkMaterial({
  side: THREE.DoubleSide,
  vHead: `in vec4 iG; out float vH;`,
  vert: /* glsl */`
  vec2 o=mod(iG.xy-uHero.xz+${GS / 2}.,${GS}.)-${GS / 2}.; vec2 q=uHero.xz+o; float gy=groundY(q);
  float n1=fbm(q*.045+3.), n3=fbm(q*.35), n2=vn(q*.7); float g=smoothstep(.48,.6,n1+(n2-.5)*.10+(n3-.5)*.12);
  float e=smoothstep(${GS / 2}.,${GS / 2 - 5}.,max(abs(o.x),abs(o.y))); float rare=step(.93,fract(iG.z*7.31));
  float s=max(g,rare*.75)*e*(.55+.75*iG.z)*step(9.8,length(q))*step(-.25,gy); vH=p.y;
  float ca=cos(iG.w),sa=sin(iG.w); p.xz=mat2(ca,-sa,sa,ca)*p.xz; n=normalize(vec3(n.x*.3,1.,n.z*.3));
  p*=s; float wv=sin(uReal*1.7+q.x*.4+q.y*.25)+.4*sin(uReal*4.1+q.x*1.3); p.xz+=vec2(.13,.07)*wv*p.y*1.4;
  vec2 dh=q-uHero.xz; float dl=length(dh); float push=smoothstep(1.7,.2,dl); p.xz+=normalize(dh+.001)*push*p.y*1.1; p.y*=1.-.55*push;
  p+=vec3(q.x,gy-.03,q.y);
  vec3 base=mix(uGrass,uPalB,.45*n3)*.85, tip=mix(uGrass,uGround,.45)*1.35; c.rgb=mix(base,tip,vH*1.3);
  float fl=step(.965,fract(iG.z*37.7)); if(fl>.5&&vH>.45) c=vec4(mix(vec3(.95,.45,.42),vec3(1.,.86,.55),step(.5,fract(iG.z*91.))),0.);`,
  frag: 'N=normalize(vec3(vN.x*.2,1.,vN.z*.2)); rim=.0; edge=0.; wrap=.3;', fHead: 'in float vH;',
});

const matSky = new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, uniforms: { ...G },
  vertexShader: `out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
  fragmentShader: `precision highp float; in vec3 vD; uniform vec3 uFog,uSunCol,uSunDir,uSky; uniform float uReal,uNight; layout(location=0) out vec4 oC; layout(location=1) out vec4 oG;
  float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
  void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 top=mix(uSky*.95,uFog,.25)*mix(.9,.35,uNight); vec3 c=mix(uFog*1.06,top,pow(smoothstep(-.02,.75,y),.65));
    // 日月：取太阳方位、压低高度，供远景构图
    vec3 sd=normalize(vec3(uSunDir.x*-.35-.12,.27,-1.)); float ang=acos(clamp(dot(d,sd),-1.,1.)); vec3 disc=mix(vec3(2.3,.62,.26),vec3(1.7,1.85,2.0),uNight);
    disc=mix(disc,vec3(2.2,.35,.25),step(.8,uNight)*smoothstep(.1,.25,uSunCol.r-uSunCol.b));
    float s=smoothstep(.108,.105,ang); c=mix(c,disc*(.82+.25*fbm(d.xy*14.)),s*.92); c+=disc*.16*exp(-ang*5.);
    float cl=smoothstep(.45,.85,fbm(vec2(d.x*2.2+uReal*.004,d.y*11.))); c=mix(c,uFog*1.25+uSunCol*.08,cl*.55*smoothstep(.9,.05,y));
    vec2 sp=d.xy*180./(1.+abs(d.z)); float st=step(.9965,h21(floor(sp)))*smoothstep(.5,.1,length(fract(sp)-.5)); c+=st*uNight*smoothstep(.1,.4,y)*1.6*(.6+.4*sin(uReal*2.+sp.x));
    oC=vec4(c,1.); oG=vec4(0.,0.,0.,0.0005); }`,
});
const matSea = inkMaterial({
  frag: `vec2 q=vW.xz*.013; float a=fbm(q+vec2(uReal*.006,0.)); float b=fbm(q*2.3+a*1.6+vec2(-uReal*.009,uReal*.004)); float k=smoothstep(.25,.8,b);
   vec3 cs=mix(uFog*.82+uSky*.1,(uFog*1.15+uSunCol*.16),k); float ln=smoothstep(.03,.0,abs(b-.5))*.25; cs*=1.-ln; edge=0.; alb=cs*.0; emis=cs; rim=0.;`,
});
const matCrane = inkMaterial({
  side: THREE.DoubleSide, vHead: 'in vec4 iC;',
  vert: `float fl=sin(uReal*(4.+iC.w)+iC.w*9.); p.y+=abs(p.x)*fl*.55; float a=uReal*.05*(.7+.3*sin(iC.w*7.))+iC.x; float sc=1.5; vec2 cs=vec2(cos(a),sin(a)); p*=sc; p.xz=mat2(cs.y,cs.x,-cs.x,cs.y)*p.xz; p+=vec3(cs.x*iC.y,iC.z+sin(uReal*.6+iC.w)*1.5,cs.y*iC.y);`, frag: 'rim=.4; edge=0.; wrap=.6;',
});

export class Stage {
  constructor(scene) { this.root = new THREE.Group(); scene.add(this.root); this.meshes = []; this.grid = new Map(); this.obst = []; this.buildShared(); }
  buildShared() {
    const mk = (g, m, cast) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; if (cast) x.layers.enable(1); this.root.add(x); return x; };
    const sky = mk(new THREE.SphereGeometry(1, 48, 24), matSky); sky.renderOrder = -10;
    const seaG = new THREE.CircleGeometry(900, 48).rotateX(-Math.PI / 2); seaG.setAttribute('aCol', new THREE.BufferAttribute(new Float32Array(seaG.attributes.position.count * 4).fill(1), 4));
    this.sea = mk(seaG, matSea); this.sea.position.y = -19;
    const wg = new THREE.PlaneGeometry(200, 200, 1, 1).rotateX(-Math.PI / 2); this.water = mk(wg, matWater); this.water.position.y = WATER_Y; this.water.renderOrder = 1;
    // 草：每丛三片叶
    const S = new Sculpt(); const tri = new THREE.BufferGeometry();
    const v = [], nn = []; for (let b = 0; b < 4; b++) { const a = b * 1.7, w = 0.035, hh = 0.36 + 0.17 * (b % 3), lx = Math.cos(a) * 0.2, lz = Math.sin(a) * 0.2, ox = Math.cos(a) * 0.08, oz = Math.sin(a) * 0.08, px = -Math.sin(a) * w, pz = Math.cos(a) * w; v.push(ox + px, 0, oz + pz, ox - px, 0, oz - pz, ox + lx * 0.45 + px * 0.7, hh * 0.6, oz + lz * 0.45 + pz * 0.7, ox - px, 0, oz - pz, ox + lx * 0.45 - px * 0.7, hh * 0.6, oz + lz * 0.45 - pz * 0.7, ox + lx * 0.45 + px * 0.7, hh * 0.6, oz + lz * 0.45 + pz * 0.7, ox + lx * 0.45 + px * 0.7, hh * 0.6, oz + lz * 0.45 + pz * 0.7, ox + lx * 0.45 - px * 0.7, hh * 0.6, oz + lz * 0.45 - pz * 0.7, ox + lx, hh, oz + lz); }
    for (let i = 0; i < v.length / 3; i++) nn.push(0, 1, 0); tri.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); tri.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); S.add(tri);
    const gg = new THREE.InstancedBufferGeometry(); const src = S.build(); gg.index = src.index; for (const k in src.attributes) gg.setAttribute(k, src.attributes[k]);
    const R = rng(4), ig = new Float32Array(GN * 4); for (let i = 0; i < GN; i++) ig.set([R() * GS, R() * GS, R(), R() * TAU], i * 4); gg.setAttribute('iG', new THREE.InstancedBufferAttribute(ig, 4)); gg.instanceCount = GN;
    this.grass = mk(gg, matGrass);
    // 仙鹤
    const C = new Sculpt(); C.color('#ffffff').ball([0, 0, 0], [0.1, 0.1, 0.42], [0, 0, 0], 8).tube([[0, 0.02, 0.35], [0, 0.12, 0.7], [0, 0.1, 0.95]], [0.05, 0.035, 0.03], 5).color('#1a1a1a').tube([[0, 0, -0.35], [0, -0.04, -0.95]], [0.04, 0.015], 4).color('#d03a24', null, 0.3).ball([0, 0.14, 0.98], [0.05, 0.04, 0.07], [0, 0, 0], 6);
    for (const k of [-1, 1]) { const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.2, 0, 0, -0.25, k * 0.8, 0, 0.22, 0, 0, -0.25, k * 0.8, 0, -0.2, k * 0.8, 0, 0.22, k * 0.8, 0, 0.22, k * 0.8, 0, -0.2, k * 1.5, 0, -0.18], 3)); w.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(27).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); C.color('#ffffff').add(w); }
    const cs = C.build(), cg = new THREE.InstancedBufferGeometry(); cg.index = cs.index; for (const k in cs.attributes) cg.setAttribute(k, cs.attributes[k]); const ic = []; for (let i = 0; i < 18; i++) ic.push(Math.floor(i / 6) * 2.1 + (i % 6) * 0.045 + 0.5, 60 + Math.floor(i / 6) * 32 + Math.abs((i % 6) - 2.5) * 2.5, 12 + Math.floor(i / 6) * 9, R() * 6); cg.setAttribute('iC', new THREE.InstancedBufferAttribute(new Float32Array(ic), 4)); cg.instanceCount = 18;
    this.cranes = mk(cg, matCrane);
  }
  clear() { for (const m of this.meshes) { this.root.remove(m); m.geometry.dispose(); } this.meshes = []; this.grid.clear(); this.obst = []; }
  addObst(x, z, r) { const o = { x, z, r }; this.obst.push(o); for (let i = Math.floor((x - r - 1.5) / 4); i <= Math.floor((x + r + 1.5) / 4); i++) for (let j = Math.floor((z - r - 1.5) / 4); j <= Math.floor((z + r + 1.5) / 4); j++) { const k = i * 1000 + j; if (!this.grid.has(k)) this.grid.set(k, []); this.grid.get(k).push(o); } }
  /** 把圆形单位推出障碍与边界（直接改 e.x/e.z） */
  collide(e, r) {
    const L = this.grid.get(Math.floor(e.x / 4) * 1000 + Math.floor(e.z / 4));
    if (L) for (const o of L) { const dx = e.x - o.x, dz = e.z - o.z, m = o.r + r, d2 = dx * dx + dz * dz; if (d2 < m * m && d2 > 1e-6) { const d = Math.sqrt(d2); e.x = o.x + (dx / d) * m; e.z = o.z + (dz / d) * m; } }
    const d = Math.hypot(e.x, e.z), m = ARENA_R - r; if (d > m) { e.x *= m / d; e.z *= m / d; }
  }
  free(x, z, r) { if (Math.hypot(x, z) < 13 + r) return false; for (const o of this.obst) if (Math.hypot(x - o.x, z - o.z) < o.r + r + 1) return false; return true; }

  load(i) {
    this.clear(); const D = (this.def = STAGES[i]), pal = D.pal; seedTerrain(D.seed); buildHeight();
    for (const k in D.uni) { const c = h(D.uni[k]); G[k].value.set(...c); } G.uWaterGlow.value = D.glow;
    const mk = (g, m, cast = true) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; if (cast) x.layers.enable(1); this.root.add(x); this.meshes.push(x); return x; };
    // 地表：内密外疏
    const seg = 230, g = new THREE.PlaneGeometry(2, 2, seg, seg).rotateX(-Math.PI / 2), Q = g.attributes.position;
    for (let k = 0; k < Q.count; k++) { const u = Q.getX(k), v = Q.getZ(k), f = (t) => Math.sign(t) * (Math.abs(t) * 0.72 + 0.28 * Math.pow(Math.abs(t), 3)) * 132; const x = f(u), z = f(v); Q.setXYZ(k, x, rawHeight(x, z), z); }
    g.computeVertexNormals(); g.setAttribute('aCol', new THREE.BufferAttribute(new Float32Array(Q.count * 4), 4)); mk(g, matTerrain, true);
    const R = rng(D.seed * 131 + 7), rock = new Sculpt(), prop = new Sculpt(), cloud = new Sculpt();
    const spot = (r, min, max, river = 7) => { for (let t = 0; t < 80; t++) { const a = R() * TAU, d = Math.sqrt(R.range((min / max) ** 2, 1)) * max, x = Math.cos(a) * d, z = Math.sin(a) * d; if (riverDist(x, z) > river && this.free(x, z, r)) return [x, z]; } return null; };
    const gy = (x, z) => rawHeight(x, z);
    // 地标
    for (let k = 0; k < 3; k++) { const p = spot(4.5, 24, 66); if (p) { P.addPavilion(prop, p[0], gy(...p), p[1], 1.15, R() * TAU, pal); this.addObst(p[0], p[1], 3.2); } }
    { const z = 30, x = riverX(z); P.addBridge(prop, x, 0.25, z, Math.atan2(-(riverX(z + 1) - riverX(z - 1)) / 2, 1) * 1, 13, pal); const z2 = -34; P.addBridge(prop, riverX(z2), 0.25, z2, Math.atan2(-(riverX(z2 + 1) - riverX(z2 - 1)) / 2, 1), 13, pal); }
    { const a = R() * TAU, x = Math.cos(a) * 19, z = Math.sin(a) * 19; if (riverDist(x, z) > 8) { P.addGate(prop, x, gy(x, z), z, 1.2, -a + Math.PI / 2, pal); const tx = -Math.sin(a) * 3.1, tz = Math.cos(a) * 3.1; this.addObst(x + tx, z + tz, 0.7); this.addObst(x - tx, z - tz, 0.7); } }
    { const p = spot(8, 30, 62); if (p) for (let k = 0; k < 15; k++) { const a = R() * TAU, d = Math.sqrt(R()) * 8, x = p[0] + Math.cos(a) * d, z = p[1] + Math.sin(a) * d, s = k === 0 ? 2.6 : R.range(0.6, 1.3); P.addStuckSword(prop, x, gy(x, z), z, s, R, pal); if (s > 1) this.addObst(x, z, 0.35 * s); } }
    // 场内青绿小峰，成组
    for (let k = 0; k < 17; k++) { const p = spot(4, 17, 78, 9); if (!p) continue; const n = 4 + Math.floor(R() * 4), a0 = R() * TAU, big = R.range(0.8, 1.35); for (let q = 0; q < n; q++) { const a = a0 + (q % 2 ? 0 : Math.PI) + R.range(-0.7, 0.7), d = q ? R.range(1.1, 1.7) * Math.ceil(q / 2) * big : 0, x = p[0] + Math.cos(a) * d, z = p[1] + Math.sin(a) * d, hh = (q ? R.range(2.2, 4.4) * (1.15 - q * 0.08) : R.range(5, 7.4)) * big, rr = hh * R.range(0.26, 0.38) + 0.5; P.addPeak(rock, x, gy(x, z) - 0.3, z, hh, rr, k * 7 + q + D.seed * 50); this.addObst(x, z, rr * 0.8); } }
    const T = D.trees;
    const plant = (n, fn, r, min, max, s0, s1, or) => { for (let k = 0; k < n; k++) { const p = spot(r, min, max, 6); if (p) { const s = R.range(s0, s1); fn(prop, p[0], gy(...p), p[1], s, Math.floor(R() * 1e6), pal); this.addObst(p[0], p[1], or * s); } } };
    plant(T.pine, P.addPine, 1.6, 15, 86, 0.75, 1.25, 0.4); plant(T.blossom, P.addBlossom, 1.6, 14, 84, 0.85, 1.35, 0.4); plant(T.bamboo, P.addBamboo, 2, 18, 84, 0.8, 1.15, 1.0); plant(T.dead, P.addDeadTree, 1.6, 14, 86, 0.9, 1.6, 0.4);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + TAU / 16, x = Math.cos(a) * 11.2, z = Math.sin(a) * 11.2; if (riverDist(x, z) > 5) { P.addLantern(prop, x, gy(x, z), z, pal); this.addObst(x, z, 0.4); } }
    for (let k = 0; k < 14; k++) { const p = spot(1, 16, 80); if (p) { if (k % 3 === 0) P.addStele(prop, p[0], gy(...p), p[1], R() * TAU, pal); else P.addLantern(prop, p[0], gy(...p), p[1], pal); this.addObst(p[0], p[1], 0.6); } }
    // 云海之外的千峰
    for (let k = 0; k < 64; k++) { const a = (k / 64) * TAU + R.range(-0.04, 0.04), d = R.range(118, 300), hh = R.range(26, 62) * (0.55 + d / 260), rr = hh * R.range(0.26, 0.5); for (let q = 0; q < 6; q++) { const b = R() * TAU, e = q ? rr * R.range(0.5, 1.15) : 0, m = q ? R.range(0.32, 0.74) : 1; P.addPeak(rock, Math.cos(a) * d + Math.cos(b) * e, -26, Math.sin(a) * d + Math.sin(b) * e, hh * m, rr * (q ? R.range(0.4, 0.7) : 0.85), k * 9 + q + 300 + D.seed * 90, 12, 24); } if (k % 7 === 3) { const s = 2.2; P.addPavilion(prop, Math.cos(a) * d + rr * 0.55, -26 + hh * 0.42, Math.sin(a) * d + rr * 0.3, s, R() * 6, pal, 3); } }
    const clo = h('#a9b8bf'), chi = h('#fffaf0');
    for (let k = 0; k < 70; k++) { const a = R() * TAU, d = R.range(97, 260), s = R.range(2.2, 5.5) * (0.6 + d / 220); P.addCloud(cloud, Math.cos(a) * d, R.range(-20, -9) + (k % 5 === 0 ? R.range(10, 26) : 0), Math.sin(a) * d, s, k + 5, clo, chi); }
    mk(rock.build(), matRock); mk(prop.build(), matProp); mk(cloud.build(), matCloud, false);
    this.setTime(0);
  }
  /** 昼夜推进：t∈[0,3] */
  setTime(t, blood = 0) {
    const E = this.def.env; t = clamp(t, 0, E.length - 1.0001); const i = Math.floor(t), f = smooth(0, 1, t - i), a = E[i], b = E[Math.min(i + 1, E.length - 1)];
    const L3 = (k, u, m = 1) => u.value.set(lerp(a[k][0], b[k][0], f) * m, lerp(a[k][1], b[k][1], f) * m, lerp(a[k][2], b[k][2], f) * m);
    L3('sun', G.uSunCol); L3('dir', G.uSunDir); G.uSunDir.value.normalize(); L3('sky', G.uSky); L3('bn', G.uBounce); L3('fog', G.uFog); L3('rim', G.uRim);
    G.uNight.value = lerp(a.n, b.n, f); this.expo = lerp(a.ex, b.ex, f);
  }
}
