// 雕刻工具：把基础形体合并成一个带顶点色、自发光与骨骼摆动参数的几何体
import * as THREE from 'three';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
export const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }; // 转到线性空间
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export class Sculpt {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; this.anim = []; this.kind = []; this.idx = []; this.A = [0, 0, 0, 0]; this.K = 0; this.c = [1, 1, 1]; this.c2 = null; this.glow = 0; this.stack = [new THREE.Matrix4()]; }
  /** 颜色；c2 提供时按局部 y 从下(c)到上(c2)渐变 */
  color(c, c2 = null, glow = 0) { this.c = typeof c === 'string' ? hex(c) : c; this.c2 = c2 ? (typeof c2 === 'string' ? hex(c2) : c2) : null; this.glow = glow; return this; }
  /** 摆动：kind 0=绕X摆(腿/臂) 1=绕Z扇动(翼) 2=横向波动(尾/飘带) 3=纵向浮动 */
  swing(kind, py = 0, pz = 0, amp = 0, phase = 0) { this.K = kind; this.A = [py, pz, amp, phase]; return this; }
  still() { this.K = 0; this.A = [0, 0, 0, 0]; return this; }
  push(pos = [0, 0, 0], rot = [0, 0, 0], scl = 1) { _s.set(...(typeof scl === 'number' ? [scl, scl, scl] : scl)); _m.compose(_v.set(...pos), _q.setFromEuler(_e.set(...rot)), _s); this.stack.push(this.stack[this.stack.length - 1].clone().multiply(_m)); return this; }
  pop() { this.stack.pop(); return this; }
  add(geo, pos = [0, 0, 0], rot = [0, 0, 0], scl = 1, deform = null) {
    if (typeof scl === 'number') scl = [scl, scl, scl];
    _m.compose(_v.set(...pos), _q.setFromEuler(_e.set(...rot)), _s.set(...scl));
    const M = this.stack[this.stack.length - 1].clone().multiply(_m), NM = new THREE.Matrix3().getNormalMatrix(M);
    if (deform) { geo = geo.clone(); const P = geo.attributes.position; for (let i = 0; i < P.count; i++) { _p.fromBufferAttribute(P, i); deform(_p, i); P.setXYZ(i, _p.x, _p.y, _p.z); } geo.computeVertexNormals(); }
    const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv, base = this.pos.length / 3;
    geo.computeBoundingBox(); const bb = geo.boundingBox, h = Math.max(1e-5, bb.max.y - bb.min.y);
    const flip = M.determinant() < 0;
    for (let i = 0; i < P.count; i++) {
      _p.fromBufferAttribute(P, i); const ty = (_p.y - bb.min.y) / h; _p.applyMatrix4(M); this.pos.push(_p.x, _p.y, _p.z);
      _p.fromBufferAttribute(N, i).applyMatrix3(NM).normalize(); this.nor.push(_p.x, _p.y, _p.z);
      this.uv.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
      const c = this.c2 ? mixc(this.c, this.c2, ty) : this.c; this.col.push(c[0], c[1], c[2], this.glow);
      this.anim.push(...this.A); this.kind.push(this.K);
    }
    const tri = (a, b, c) => flip ? this.idx.push(base + a, base + c, base + b) : this.idx.push(base + a, base + b, base + c);
    if (geo.index) { const I = geo.index.array; for (let i = 0; i < I.length; i += 3) tri(I[i], I[i + 1], I[i + 2]); } else for (let i = 0; i < P.count; i += 3) tri(i, i + 1, i + 2);
    return this;
  }
  ball(pos, scl, rot, seg = 12, deform) { return this.add(sphere(seg), pos, rot, scl, deform); }
  box(pos, scl, rot, deform) { return this.add(BOX, pos, rot, scl, deform); }
  cone(pos, r, h, rot, seg = 8) { return this.add(CONE(seg), pos, rot, [r, h, r]); }
  cyl(pos, r0, r1, h, rot, seg = 10, open = false) { return this.add(new THREE.CylinderGeometry(r1, r0, h, seg, 1, open), pos, rot); }
  rock(pos, scl, rot, seed = 1) { const k = seed * 13.7; return this.add(ICO, pos, rot, scl, (p) => { const n = 0.78 + 0.44 * Math.abs(Math.sin(p.x * 3.1 + k) * Math.cos(p.y * 2.7 + k * 1.3) + 0.4 * Math.sin(p.z * 5.3 + k)); p.multiplyScalar(n); }); }
  /** 沿点列扫掠的管，radii 可为数组或函数，flat 为截面压扁 [x,y] */
  tube(pts, radii, seg = 8, flat = [1, 1]) { return this.add(tubeGeo(pts, radii, seg, flat)); }
  lathe(profile, pos, rot, scl, seg = 20, arc) { return this.add(new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), seg, 0, arc ?? Math.PI * 2), pos, rot, scl); }
  build() {
    const g = new THREE.BufferGeometry();
    const f = (n, a, k) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), k));
    f('position', this.pos, 3); f('normal', this.nor, 3); f('uv', this.uv, 2); f('aCol', this.col, 4); f('aAnim', this.anim, 4); f('aKind', this.kind, 1);
    g.setIndex(this.pos.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.idx), 1) : new THREE.BufferAttribute(new Uint16Array(this.idx), 1));
    return g;
  }
}
const cache = {};
const sphere = (s) => (cache['s' + s] ||= new THREE.SphereGeometry(1, s, Math.max(6, Math.round(s * 0.7))));
const CONE = (s) => (cache['c' + s] ||= new THREE.ConeGeometry(1, 1, s).translate(0, 0.5, 0));
const BOX = new THREE.BoxGeometry(1, 1, 1);
const ICO = new THREE.IcosahedronGeometry(1, 1);

export function tubeGeo(pts, radii, seg = 8, flat = [1, 1]) {
  const P = pts.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))), n = P.length;
  const R = (i) => (Array.isArray(radii) ? radii[Math.min(i, radii.length - 1)] : typeof radii === 'function' ? radii(i / (n - 1)) : radii);
  const pos = [], uv = [], idx = []; const up = new THREE.Vector3(0, 1, 0), T = new THREE.Vector3(), S = new THREE.Vector3(), U = new THREE.Vector3();
  let prevS = null;
  for (let i = 0; i < n; i++) {
    T.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize();
    if (!prevS) { S.crossVectors(Math.abs(T.y) > 0.95 ? new THREE.Vector3(0, 0, 1) : up, T).normalize(); } else { S.copy(prevS).addScaledVector(T, -prevS.dot(T)).normalize(); }
    prevS = S.clone(); U.crossVectors(T, S);
    for (let j = 0; j <= seg; j++) { const a = (j / seg) * Math.PI * 2, r = R(i), x = Math.cos(a) * r * flat[0], y = Math.sin(a) * r * flat[1]; pos.push(P[i].x + S.x * x + U.x * y, P[i].y + S.y * x + U.y * y, P[i].z + S.z * x + U.z * y); uv.push(j / seg, i / (n - 1)); }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  // 封口
  for (const e of [0, n - 1]) { const c = pos.length / 3; pos.push(P[e].x, P[e].y, P[e].z); uv.push(0.5, 0.5); for (let j = 0; j < seg; j++) { const a = e * (seg + 1) + j; e === 0 ? idx.push(c, a + 1, a) : idx.push(c, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  // 缝合接缝法线
  const N = g.attributes.normal; for (let i = 0; i < n; i++) { const a = i * (seg + 1), b = a + seg; const x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
  return g;
}
/** 平滑曲线采样 */
export const curve = (pts, n = 16) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))).getPoints(n);
