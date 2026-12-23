// 青绿山水着色器：所有实体材质共用一套光照，输出颜色 + 几何信息（供后期勾墨线）
import * as THREE from 'three';

const V3 = (r, g, b) => new THREE.Vector3(r, g, b);
const dummy = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); dummy.needsUpdate = true;

/** 全局共享 uniform，任何材质直接引用同一对象 */
export const G = {
  uTime: { value: 0 }, uReal: { value: 0 }, uPass: { value: 0 },
  uSunDir: { value: V3(0.5, 0.75, 0.35).normalize() }, uSunCol: { value: V3(1, 0.9, 0.7) },
  uSky: { value: V3(0.5, 0.6, 0.65) }, uBounce: { value: V3(0.35, 0.28, 0.18) },
  uFog: { value: V3(0.8, 0.68, 0.45) }, uFogR: { value: new THREE.Vector2(70, 430) }, uFogLow: { value: 0.6 },
  uRim: { value: V3(1, 0.8, 0.45) },
  uShadow: { value: dummy }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 1 },
  uHeight: { value: dummy }, uHero: { value: V3(0, 0, 0) }, uHeroScr: { value: new THREE.Vector3(0.5, 0.5, 20) },
  uRes: { value: new THREE.Vector2(1, 1) }, uFlash: { value: V3(0, 0, 0) }, uNight: { value: 0 }, uFx: { value: 1 },
  uPalA: { value: V3(0.075, 0.24, 0.5) }, uPalB: { value: V3(0.1, 0.42, 0.3) }, uPalC: { value: V3(0.46, 0.26, 0.11) }, // 石青 石绿 赭石
  uGround: { value: V3(0.42, 0.29, 0.13) }, uGrass: { value: V3(0.12, 0.34, 0.2) }, uWater: { value: V3(0.1, 0.3, 0.36) }, uWaterGlow: { value: 0 },
};
export const setShadowTex = (t) => { G.uShadow.value = t || dummy; };
export const WORLD = 280; // 高度图覆盖的边长

export const NOISE = /* glsl */`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s/.9375; }
`;
const COMMON = /* glsl */`
precision highp float;
uniform float uFx,uTime,uReal,uPass,uFogLow,uShadowOn,uNight; uniform vec3 uSunDir,uSunCol,uSky,uBounce,uFog,uRim,uHero,uHeroScr,uFlash;
uniform vec3 uPalA,uPalB,uPalC,uGround,uGrass,uWater; uniform float uWaterGlow;
uniform vec2 uFogR,uRes; uniform mat4 uShadowM; uniform sampler2D uHeight;
${NOISE}
float groundY(vec2 xz){ return texture(uHeight, xz/${WORLD.toFixed(1)}+.5).r; }
`;
const SHADE = /* glsl */`
uniform sampler2D uShadow;
float shadowAt(vec3 w, float ndl){
  if(uShadowOn<.5) return 1.;
  vec4 s=uShadowM*vec4(w,1.); vec3 c=s.xyz*.5+.5;
  if(c.x<.01||c.y<.01||c.x>.99||c.y>.99||c.z>1.) return 1.;
  float b=mix(.0022,.0007,ndl), t=1./2048., a=0.;
  float r=h21(gl_FragCoord.xy)*6.28; mat2 R=mat2(cos(r),-sin(r),sin(r),cos(r));
  const vec2 K[6]=vec2[6](vec2(-.94,-.4),vec2(.94,-.77),vec2(-.1,-.93),vec2(.35,.29),vec2(-.7,.65),vec2(.45,.95));
  for(int i=0;i<6;i++) a+=step(c.z-b, texture(uShadow,c.xy+R*K[i]*t*1.5).r);
  float e=smoothstep(.5,.42,max(abs(c.x-.5),abs(c.y-.5)));
  return mix(1.,a/6.,e);
}
vec3 fogged(vec3 col, vec3 w){
  float d=distance(w,cameraPosition);
  float f=smoothstep(uFogR.x,uFogR.y,d); f=1.-pow(1.-f,1.6);
  float low=smoothstep(2.,-16.,w.y)*uFogLow;
  return mix(col,uFog,clamp(max(f,low),0.,1.));
}
vec3 inkLight(vec3 alb, vec3 N, vec3 w, float rimK, float wrap){
  float ndl=dot(N,uSunDir);
  float sh=shadowAt(w+N*.06,clamp(ndl,0.,1.));
  float cl=smoothstep(.36,.62,fbm(w.xz*.017+vec2(uReal*.012,uReal*.007))); sh*=mix(.62,1.,cl);
  // 明暗交界线带笔触
  float br=(vn(w.xz*2.3+w.y*3.1)-.5)*.22;
  float l=smoothstep(-.12-wrap,.16,ndl+br)*.62+smoothstep(.38,.62,ndl+br)*.38;
  vec3 hemi=mix(uBounce,uSky,N.y*.5+.5);
  vec3 V=normalize(cameraPosition-w);
  float rim=pow(1.-clamp(dot(N,V),0.,1.),3.)*clamp(N.y*.6+.5,0.,1.);
  return alb*(hemi+uSunCol*l*sh)+uRim*rim*rimK*(.35+.65*sh)+alb*uFlash;
}
`;

/**
 * 实体材质。钩子：
 *  vHead/vert/world —— 顶点；可改 p,n,c(vec4，a=自发光) 与矩阵 M，world 阶段可改 w
 *  fHead/frag —— 片元；可改 alb,emis(vec3),N,rim,edge
 */
export function inkMaterial({ vHead = '', vert = '', world = '', fHead = '', frag = '', after = '', uniforms = {}, side = THREE.FrontSide, occl = false, wrap = 0, shadowDiscard = false } = {}) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, side, uniforms: { ...G, ...uniforms },
    vertexShader: `${COMMON}
in vec4 aCol; out vec3 vW,vN,vL; out vec4 vC; out vec2 vUv; out float vD;
${vHead}
void main(){ vec3 p=position,n=normal; vec4 c=aCol; mat4 M=modelMatrix; vUv=uv;
${vert}
vec4 w=M*vec4(p,1.); vL=p;
${world}
vN=normalize(mat3(M)*n); vW=w.xyz; vC=c; vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `${COMMON}${SHADE}
in vec3 vW,vN,vL; in vec4 vC; in vec2 vUv; in float vD;
layout(location=0) out vec4 oC; layout(location=1) out vec4 oG;
${fHead}
void main(){
  ${shadowDiscard ? '' : 'if(uPass>.5){ oC=vec4(1.); oG=vec4(0.); return; }'}
  vec3 N=normalize(vN); ${side === THREE.DoubleSide ? 'if(!gl_FrontFacing) N=-N;' : ''}
  ${occl ? `{ vec2 d=(gl_FragCoord.xy/uRes-uHeroScr.xy)*vec2(uRes.x/uRes.y,1.); float k=smoothstep(.17,.09,length(d))*step(vD,uHeroScr.z-1.2);
    if(uPass<.5 && k>.02 && h21(gl_FragCoord.xy)<k*.86) discard; }` : ''}
  vec3 alb=vC.rgb; vec3 emis=vC.rgb*vC.a; float rim=.22, edge=1., wrap=${wrap.toFixed(2)};
  ${frag}
  ${shadowDiscard ? 'if(uPass>.5){ oC=vec4(1.); oG=vec4(0.); return; }' : ''}
  vec3 col=inkLight(alb,N,vW,rim,wrap)+emis;
  ${after}
  oC=vec4(fogged(col,vW),1.);
  vec3 nv=normalize(mat3(viewMatrix)*N); oG=vec4(nv.xy,edge,1./max(vD,.1));
}`,
  });
}

/** 特效材质：预乘 alpha（a=0 即叠加发光，a=1 即覆盖），并压掉其下的墨线 */
export function fxMaterial({ vertexShader, fragmentShader, uniforms = {}, depthTest = true, side = THREE.DoubleSide }) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, uniforms: { ...G, ...uniforms }, transparent: true, depthWrite: false, depthTest, side,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    vertexShader: COMMON + vertexShader,
    fragmentShader: `${COMMON}
layout(location=0) out vec4 oC; layout(location=1) out vec4 oG;
void emit(vec3 c, float a){ float hd=length((gl_FragCoord.xy/uRes-uHeroScr.xy)*vec2(uRes.x/uRes.y,1.)); float hk=mix(.3,1.,smoothstep(.035,.15,hd)); c*=.72*hk*uFx; a*=mix(.6,1.,hk); oC=vec4(c,a); oG=vec4(0.,0.,-clamp(a+dot(c,vec3(.3)),0.,1.),0.); }
${fragmentShader}`,
  });
}
