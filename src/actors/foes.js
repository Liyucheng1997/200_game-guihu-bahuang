// 山海经妖兽：几何雕刻 + GPU 骨骼摆动 + 实例化绘制
import * as THREE from 'three';
import { Sculpt, curve } from '../render/geo.js';
import { inkMaterial, G } from '../render/ink.js';
import { TAU, lerp } from '../core/util.js';

const RED = '#ff3a1c', INK = '#17151c', INK2 = '#2c2a38';
const legs4 = (S, y, zf, zb, x, L, r, col, col2) => { let i = 0; for (const [sx, z] of [[-1, zf], [1, zf], [-1, zb], [1, zb]]) { const ph = i === 0 || i === 3 ? 0 : Math.PI; i++; S.swing(0, y, z, 0.75, ph).color(col, col2).tube([[sx * x, y + 0.05, z], [sx * x * 1.15, y - L * 0.45, z + (z > 0 ? 0.03 : -0.12)], [sx * x * 1.1, y - L * 0.95, z + (z > 0 ? 0.02 : 0.02)]], [r * 1.5, r, r * 0.62], 7).ball([sx * x * 1.1, y - L, z + 0.06], [r * 0.95, r * 0.6, r * 1.5], [0, 0, 0], 7); } S.still(); };

export const BUILD = {
  /** 魍魉：兜帽墨魂，白骨面具 */
  wang() {
    const S = new Sculpt(); S.swing(3, 0, 0, 0.07, 0).color('#0f0e14', '#34324a');
    S.add(new THREE.LatheGeometry([[0.5, 0.05], [0.44, 0.22], [0.33, 0.5], [0.31, 0.72], [0.27, 0.92], [0.13, 1.1], [0.0, 1.2]].map(([x, y]) => new THREE.Vector2(x, y)), 18), [0, 0, 0], [0, 0, 0], 1, (p) => { const a = Math.atan2(p.z, p.x); if (p.y < 0.3) { p.y += 0.13 * Math.sin(a * 7) * (0.3 - p.y) * 3; } if (p.y > 0.85) p.z -= (p.y - 0.85) * 0.75; });
    S.color('#e9e2d0', '#fffaf0').ball([0, 0.78, 0.2], [0.19, 0.23, 0.12], [0.1, 0, 0], 12); S.color(RED, null, 3).ball([-0.075, 0.8, 0.305], [0.05, 0.028, 0.025], [0, 0, -0.45], 7).ball([0.075, 0.8, 0.305], [0.05, 0.028, 0.025], [0, 0, 0.45], 7); S.color('#a8281a').box([0, 0.93, 0.295], [0.03, 0.09, 0.02]).box([0, 0.665, 0.3], [0.09, 0.02, 0.02]);
    for (const s of [-1, 1]) S.swing(0, 0.66, 0, 0.35, s).color('#0f0e14', '#3a3850').tube([[s * 0.28, 0.66, 0.02], [s * 0.44, 0.52, 0.2], [s * 0.4, 0.46, 0.42]], [0.09, 0.08, 0.13], 7).color('#e9e2d0').cone([s * 0.38, 0.45, 0.45], 0.025, 0.14, [1.7, 0, 0.2], 4).cone([s * 0.43, 0.45, 0.45], 0.025, 0.14, [1.7, 0, -0.2], 4);
    return S.build();
  },
  /** 狰：赤纹独角异豹 */
  zheng() {
    const S = new Sculpt(); S.color('#1b1720', '#4a3440').tube(curve([[0, 0.62, -0.62], [0, 0.7, -0.35], [0, 0.66, 0], [0, 0.72, 0.36], [0, 0.88, 0.6]], 10), (t) => 0.15 + 0.1 * Math.sin(t * 2.6 + 0.5) + (t > 0.6 ? 0.03 : 0), 10, [0.82, 1.05]);
    S.ball([0, 0.98, 0.72], [0.15, 0.15, 0.2], [0.15, 0, 0], 10).color('#2a2430', '#5a4450').ball([0, 0.92, 0.9], [0.085, 0.075, 0.14], [0.2, 0, 0], 8); S.color('#f2ead8').cone([0, 1.08, 0.78], 0.05, 0.52, [0.55, 0, 0], 6);
    for (const s of [-1, 1]) { S.color('#1b1720').cone([s * 0.1, 1.06, 0.64], 0.055, 0.2, [-0.4, 0, -s * 0.4], 5); S.color(RED, null, 3).ball([s * 0.085, 1.0, 0.86], [0.022, 0.025, 0.04], [0, 0, 0], 6); S.color('#f2ead8').cone([s * 0.045, 0.88, 0.99], 0.016, 0.09, [Math.PI, 0, 0], 4); for (let i = 0; i < 4; i++) S.color('#e0341c', null, 0.9).tube([[s * 0.13, 0.86 - i * 0.01, 0.28 - i * 0.24], [s * 0.225, 0.7, 0.24 - i * 0.24], [s * 0.17, 0.54, 0.3 - i * 0.24]], [0.008, 0.022, 0.006], 4); }
    for (let i = 0; i < 6; i++) S.color('#0d0c12', '#7a2a20').cone([0, 0.86 + (i < 2 ? 0.12 - i * 0.06 : 0), 0.46 - i * 0.17], 0.045, 0.22, [-0.75, 0, 0], 4);
    legs4(S, 0.62, 0.36, -0.45, 0.15, 0.58, 0.062, '#5a4450', '#1b1720'); for (let k = 0; k < 3; k++) S.swing(2, 0.66, -0.6, 0.35, k * 1.2).color('#e0341c', '#2a1a20', 0).tube(curve([[0, 0.68, -0.6], [(k - 1) * 0.16, 0.85, -0.95], [(k - 1) * 0.3, 1.12 - Math.abs(k - 1) * 0.1, -1.25]], 7), (t) => 0.055 * (1 - t * 0.8), 5);
    return S.build();
  },
  /** 墨蛛 */
  zhu() {
    const S = new Sculpt(); S.color('#14121a', '#3a2c4a').ball([0, 0.42, -0.32], [0.33, 0.29, 0.4], [0.25, 0, 0], 12).ball([0, 0.36, 0.14], [0.2, 0.16, 0.22], [0, 0, 0], 10); S.color('#b04cff', null, 1.6).ball([0, 0.68, -0.36], [0.07, 0.03, 0.2], [0.25, 0, 0], 6).ball([-0.12, 0.64, -0.3], [0.05, 0.03, 0.07], [0, 0, 0], 5).ball([0.12, 0.64, -0.3], [0.05, 0.03, 0.07], [0, 0, 0], 5); S.color(RED, null, 3); for (const [x, y] of [[-0.09, 0.42], [0.09, 0.42], [-0.04, 0.47], [0.04, 0.47]]) S.ball([x, y, 0.31], 0.027, [0, 0, 0], 5);
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const z = 0.24 - i * 0.14, o = (1.5 - i) * 0.26; S.swing(0, 0.36, z, 0.3, i * 1.6 + (s > 0 ? Math.PI : 0)).color('#0f0d14', '#4a3a60').tube([[s * 0.14, 0.38, z], [s * 0.46, 0.76, z + o * 0.6], [s * 0.78, 0.02, z + o * 1.5]], [0.045, 0.035, 0.012], 5); }
    return S.still().color('#e9e2d0').cone([-0.05, 0.3, 0.33], 0.025, 0.13, [2.4, 0, 0], 4).cone([0.05, 0.3, 0.33], 0.025, 0.13, [2.4, 0, 0], 4).build();
  },
  /** 灯笼鬼：远程吐火 */
  deng() {
    const S = new Sculpt(); S.swing(3, 0, 0, 0.12, 0).color('#c2301a', '#ff9a3c', 0.9).ball([0, 1.15, 0], [0.42, 0.48, 0.42], [0, 0, 0], 16, (p) => { const a = Math.atan2(p.z, p.x), k = 1 - 0.07 * Math.pow(Math.abs(Math.cos(a * 5)), 6); p.x *= k; p.z *= k; });
    S.color('#17120f').cyl([0, 1.62, 0], 0.24, 0.2, 0.09, [0, 0, 0], 12).cyl([0, 0.69, 0], 0.18, 0.22, 0.09, [0, 0, 0], 12).tube([[0, 1.65, 0], [0.04, 1.85, 0], [-0.02, 2.02, 0]], 0.018, 5); S.color('#0b0807').ball([0, 1.26, 0.35], [0.17, 0.15, 0.09], [0, 0, 0], 10).ball([0, 1.0, 0.36], [0.26, 0.07, 0.09], [0, 0, 0], 10); S.color('#fff3c0', null, 2.4).ball([0, 1.26, 0.42], [0.085, 0.1, 0.04], [0, 0, 0], 8); S.color('#0b0807').ball([0, 1.26, 0.455], [0.02, 0.07, 0.02], [0, 0, 0], 6);
    S.color('#efe5cc'); for (let i = -2; i <= 2; i++) S.cone([i * 0.085, 1.05, 0.42], 0.025, 0.08, [Math.PI, 0, 0], 4); S.swing(2, 0.95, 0.4, 0.3, 0).color('#e2503c', '#8f1a1a').tube(curve([[0, 0.98, 0.42], [0, 0.86, 0.6], [0, 0.55, 0.6], [0, 0.4, 0.72]], 7), (t) => 0.07 * (1 - t * 0.5), 6, [1, 0.35]); for (let i = 0; i < 5; i++) S.swing(2, 0.66, 0, 0.12, i).color('#c2301a').tube([[Math.cos(i * 1.256) * 0.1, 0.66, Math.sin(i * 1.256) * 0.1], [Math.cos(i * 1.256) * 0.13, 0.3, Math.sin(i * 1.256) * 0.13]], [0.018, 0.008], 4);
    return S.build();
  },
  /** 毕方：独足火鸟，成群俯冲 */
  bi() {
    const S = new Sculpt(); S.swing(3, 0, 0, 0.12, 0).color('#12305a', '#3f86b8').tube(curve([[0, 1.05, -0.5], [0, 1.1, -0.1], [0, 1.22, 0.3], [0, 1.52, 0.5], [0, 1.66, 0.62]], 10), (t) => (t < 0.6 ? 0.09 + 0.15 * Math.sin(t * 5) : lerp(0.09, 0.075, (t - 0.6) / 0.4)), 9); S.color('#fff6e6').cone([0, 1.66, 0.66], 0.045, 0.44, [1.75, 0, 0], 6); S.color(RED, null, 1.4).cone([0, 1.72, 0.58], 0.05, 0.3, [-0.8, 0, 0], 5).cone([0, 1.7, 0.52], 0.04, 0.24, [-1.2, 0, 0], 5); S.color('#fff3c0', null, 3).ball([-0.065, 1.69, 0.66], 0.022, [0, 0, 0], 5).ball([0.065, 1.69, 0.66], 0.022, [0, 0, 0], 5);
    for (const s of [-1, 1]) { S.swing(1, 1.18, s * 0.14, s * 0.75, 0); for (let i = 0; i < 6; i++) { const L = 1.25 - i * 0.12, a = 0.1 + i * 0.2; S.color(i % 2 ? '#e0461c' : '#1c4a80', i % 2 ? '#ff9a3c' : '#4fa0d0', i % 2 ? 0.7 : 0).ball([s * (0.12 + L * 0.5 * Math.cos(a)), 1.2, 0.12 - L * 0.5 * Math.sin(a) - i * 0.03], [L * 0.53, 0.025, 0.115], [0, s * a, 0], 7); } }
    for (let i = -1; i <= 1; i++) S.swing(2, 1.02, -0.45, 0.2, i).color('#ff7a2a', '#c2301a', 0.9).tube([[i * 0.05, 1.05, -0.45], [i * 0.22, 0.98, -0.95], [i * 0.36, 0.84, -1.35]], [0.05, 0.07, 0.012], 5, [1, 0.3]); S.swing(3, 0, 0, 0.12, 0).color('#e8a040').tube([[0, 1.0, 0], [0, 0.62, -0.08], [0, 0.42, 0.04]], [0.05, 0.028, 0.02], 5);
    return S.build();
  },
  /** 石魈：青绿山石化形 */
  shi() {
    const S = new Sculpt(); S.color('#3a2a1c', '#4f8a78').rock([0, 1.15, 0], [0.72, 0.68, 0.56], [0, 0.3, 0], 1).rock([0, 0.72, 0.02], [0.5, 0.34, 0.42], [0, 1, 0], 2); S.color('#1c5a6a', '#2f6fb0').rock([0, 1.78, -0.12], [0.48, 0.36, 0.4], [0, 0, 0], 3).cone([-0.3, 1.8, -0.2], 0.2, 0.6, [0, 0, 0.4], 5).cone([0.34, 1.78, -0.22], 0.17, 0.52, [0, 0, -0.45], 5); S.color('#2a221c', '#5a4a38').rock([0, 1.6, 0.36], [0.28, 0.25, 0.25], [0, 0, 0], 4); S.color('#ffb03a', null, 3).ball([-0.1, 1.64, 0.58], [0.05, 0.028, 0.03], [0, 0, -0.3], 6).ball([0.1, 1.64, 0.58], [0.05, 0.028, 0.03], [0, 0, 0.3], 6); S.color('#ff8a2a', null, 1.8).tube([[-0.2, 1.4, 0.5], [0, 1.2, 0.58], [0.05, 0.95, 0.5]], [0.012, 0.03, 0.01], 4).tube([[0, 1.2, 0.58], [0.25, 1.1, 0.5]], [0.025, 0.008], 4);
    for (const s of [-1, 1]) { S.swing(0, 1.4, 0, 0.5, s > 0 ? 0 : Math.PI).color('#3a2a1c', '#3f8a78').rock([s * 0.82, 1.3, 0], [0.32, 0.32, 0.3], [0, 0, 0], 5 + s).rock([s * 0.94, 0.86, 0.08], [0.22, 0.34, 0.22], [0, 0, 0], 7 + s); S.color('#2a221c', '#6a5640').rock([s * 0.98, 0.44, 0.16], [0.32, 0.28, 0.32], [0, 0, 0], 9 + s); S.swing(0, 0.6, 0, 0.5, s > 0 ? Math.PI : 0).color('#2a221c', '#5a4a38').rock([s * 0.3, 0.32, 0.02], [0.24, 0.36, 0.26], [0, 0, 0], 11 + s); }
    return S.build();
  },
  /** 阴兵：残甲持戟 */
  bing() {
    const S = new Sculpt(); S.color('#1d2430', '#46566a').lathe([[0.3, 0.62], [0.24, 0.8], [0.22, 0.95], [0.3, 1.2], [0.27, 1.36], [0.08, 1.44]], [0, 0, 0], [0, 0, 0], [1, 1, 0.72], 12); S.color('#a8321f'); for (let i = 0; i < 6; i++) S.box([0, 0.72 + i * 0.11, 0.2 - Math.abs(i - 2) * 0.004], [0.34 - (i % 2) * 0.04, 0.045, 0.05]); S.color('#161a22', '#3a4656'); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; S.box([Math.sin(a) * 0.27, 0.56, Math.cos(a) * 0.2], [0.17, 0.3, 0.035], [0, a, 0]); }
    S.color('#e9e2d0', '#fffaf0').ball([0, 1.58, 0.03], [0.15, 0.18, 0.16], [0, 0, 0], 10).box([0, 1.44, 0.1], [0.15, 0.07, 0.12]); S.color('#0b0a10').ball([-0.06, 1.58, 0.16], [0.042, 0.045, 0.03], [0, 0, 0], 6).ball([0.06, 1.58, 0.16], [0.042, 0.045, 0.03], [0, 0, 0], 6); S.color('#3affb0', null, 3).ball([-0.06, 1.58, 0.185], 0.022, [0, 0, 0], 5).ball([0.06, 1.58, 0.185], 0.022, [0, 0, 0], 5); S.color('#2a3442', '#64788e').ball([0, 1.68, 0], [0.19, 0.16, 0.2], [0, 0, 0], 10).cone([0, 1.8, 0], 0.045, 0.24, [0, 0, 0], 6); S.swing(2, 1.95, 0, 0.3, 0).color('#c2301a').tube([[0, 2.0, 0], [0, 2.08, -0.14], [0, 1.86, -0.36]], [0.035, 0.06, 0.015], 5);
    for (const s of [-1, 1]) { S.still().color('#2a3442', '#64788e').ball([s * 0.33, 1.3, 0], [0.16, 0.12, 0.17], [0, 0, -s * 0.4], 8); S.swing(0, 0.62, 0, 0.7, s > 0 ? 0 : Math.PI).color('#d8d0bc', '#2a3442').tube([[s * 0.12, 0.6, 0], [s * 0.13, 0.32, 0.05], [s * 0.13, 0.06, 0]], [0.09, 0.05, 0.07], 6).ball([s * 0.13, 0.05, 0.05], [0.07, 0.05, 0.13], [0, 0, 0], 6); }
    S.swing(0, 1.28, 0, 0.35, Math.PI).color('#d8d0bc').tube([[-0.34, 1.28, 0], [-0.42, 1.0, 0.12], [-0.38, 0.98, 0.38]], [0.05, 0.04, 0.04], 6); S.color('#4a2a1c').tube([[-0.38, 0.2, 0.4], [-0.38, 2.15, 0.36]], [0.024, 0.024], 5); S.color('#9fb0be', '#eef6fa').cone([-0.38, 2.12, 0.36], 0.05, 0.4, [0, 0, 0], 4).ball([-0.38, 2.12, 0.52], [0.02, 0.2, 0.13], [0, 0, 0], 8); S.swing(0, 1.28, 0, 0.45, 0).color('#d8d0bc').tube([[0.34, 1.28, 0], [0.42, 1.0, 0.05], [0.36, 0.82, 0.25]], [0.05, 0.04, 0.035], 6);
    return S.build();
  },
  /** 九尾妖狐 */
  hu() {
    const S = new Sculpt(); S.color('#e8dccb', '#ffffff').tube(curve([[0, 1.55, -1.5], [0, 1.75, -0.8], [0, 1.62, 0], [0, 1.85, 0.85], [0, 2.35, 1.35]], 14), (t) => 0.3 + 0.24 * Math.sin(t * 2.7 + 0.45), 14, [0.86, 1.05]); S.ball([0, 2.0, 1.0], [0.52, 0.62, 0.46], [0.5, 0, 0], 14, (p) => { const n = 1 + 0.12 * Math.sin(Math.atan2(p.x, p.y) * 9); p.multiplyScalar(n); });
    S.ball([0, 2.68, 1.62], [0.4, 0.35, 0.42], [0.1, 0, 0], 14).color('#fff', '#ffe6da').tube([[0, 2.6, 1.85], [0, 2.52, 2.2], [0, 2.47, 2.48]], [0.24, 0.14, 0.05], 9, [1, 0.8]); S.color('#1a1014').ball([0, 2.51, 2.5], 0.05, [0, 0, 0], 6);
    for (const s of [-1, 1]) { S.color('#fff', '#d23a28').cone([s * 0.24, 2.88, 1.48], 0.16, 0.72, [-0.25, 0, -s * 0.28], 6); S.color('#ff5a7a', null, 0.6).cone([s * 0.24, 2.92, 1.54], 0.09, 0.5, [-0.22, 0, -s * 0.28], 5); S.color('#ffce3a', null, 3.2).ball([s * 0.22, 2.72, 1.95], [0.1, 0.035, 0.05], [0, s * 0.5, s * 0.4], 8); S.color('#d2281a', null, 0.9).tube([[s * 0.12, 2.74, 2.0], [s * 0.3, 2.8, 1.88], [s * 0.42, 2.95, 1.6]], [0.015, 0.03, 0.008], 5).tube([[s * 0.2, 2.56, 2.0], [s * 0.36, 2.52, 1.75]], [0.022, 0.006], 5); }
    S.color('#ff3a1c', null, 2).ball([0, 2.95, 1.86], [0.05, 0.11, 0.05], [0.4, 0, 0], 6); legs4(S, 1.55, 0.85, -1.15, 0.36, 1.42, 0.13, '#ffffff', '#c23a28');
    for (let i = 0; i < 9; i++) { const a = (i - 4) / 4, h = 1 - Math.abs(a) * 0.4; const P = curve([[a * 0.12, 1.7, -1.5], [a * 0.8, 2.0 + h * 0.5, -2.1], [a * 1.9, 2.6 + h * 1.5, -2.5], [a * 2.7, 3.0 + h * 2.5, -2.2], [a * 3.0, 3.1 + h * 3.1, -1.6]], 16); S.swing(2, 1.7, -1.5, 0.34, i * 0.75).color('#ffffff').tube(P, (t) => 0.09 + 0.31 * Math.pow(Math.sin(Math.min(1, t * 1.03) * Math.PI * 0.97), 0.75) * (0.45 + 0.6 * t), 9); const c = S.col.length / 4, n = 17 * 10 + 2; for (let k = 0; k < n; k++) { const v = c - n + k, t = k < 170 ? Math.floor(k / 10) / 16 : k === 171 ? 1 : 0, f = Math.max(0, (t - 0.62) / 0.38); S.col[v * 4] = lerp(0.9, 0.85, f); S.col[v * 4 + 1] = lerp(0.8, 0.07, f); S.col[v * 4 + 2] = lerp(0.72, 0.04, f); S.col[v * 4 + 3] = f * 0.8; } }
    return S.build();
  },
  /** 刑天：以乳为目，以脐为口，操干戚以舞 */
  xing() {
    const S = new Sculpt(); S.color('#4a2018', '#a8553a').lathe([[0.5, 1.7], [0.62, 2.0], [0.72, 2.5], [0.98, 3.1], [1.02, 3.5], [0.8, 3.85], [0.34, 3.98], [0.0, 3.95]], [0, 0, 0], [0, 0, 0], [1, 1, 0.68], 20); S.color('#d2301a', '#3a0a08', 0.8).cyl([0, 3.98, 0], 0.3, 0.24, 0.12, [0, 0, 0], 12); S.color('#ff7a2a', null, 1.6); for (let i = 0; i < 7; i++) S.swing(2, 4, 0, 0.2, i).cone([Math.cos(i * 0.9) * 0.16, 4.0, Math.sin(i * 0.9) * 0.16], 0.1, 0.55 + (i % 3) * 0.22, [Math.sin(i) * 0.3, 0, Math.cos(i * 2) * 0.3], 5); S.still();
    for (const s of [-1, 1]) { S.color('#7a3524', '#b8654a').ball([s * 0.4, 3.22, 0.5], [0.36, 0.28, 0.2], [0, 0, 0], 12); S.color('#fff3c0', null, 1.6).ball([s * 0.4, 3.22, 0.66], [0.21, 0.13, 0.08], [0, 0, s * 0.18], 10); S.color('#c2180a', null, 2.4).ball([s * 0.38, 3.2, 0.72], [0.08, 0.1, 0.05], [0, 0, 0], 8); S.color('#1a0c0a').tube([[s * 0.1, 3.36, 0.68], [s * 0.4, 3.46, 0.7], [s * 0.72, 3.52, 0.56]], [0.03, 0.07, 0.03], 5); }
    S.color('#1a0605').ball([0, 2.42, 0.44], [0.44, 0.2, 0.14], [0, 0, 0], 12); S.color('#f2ead8'); for (let i = -3; i <= 3; i++) { S.cone([i * 0.115, 2.56, 0.54], 0.045, 0.15, [Math.PI, 0, 0], 4).cone([i * 0.115, 2.27, 0.54], 0.045, 0.13, [0, 0, 0], 4); }
    S.color('#d9a441', '#f0c86a', 0.1).lathe([[0.58, 1.66], [0.66, 1.75], [0.64, 1.95], [0.58, 2.02]], [0, 0, 0], [0, 0, 0], [1, 1, 0.74], 20); S.color('#2a1a14', '#6a2a1a'); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; S.swing(2, 1.7, 0, 0.07, i).box([Math.sin(a) * 0.55, 1.35, Math.cos(a) * 0.42], [0.3, 0.75, 0.06], [0.12 * Math.cos(a), a, 0]); }
    for (const s of [-1, 1]) S.swing(0, 1.6, 0, 0.5, s > 0 ? 0 : Math.PI).color('#3a1812', '#8a4430').tube([[s * 0.32, 1.65, 0], [s * 0.4, 0.95, 0.12], [s * 0.38, 0.2, -0.02]], [0.32, 0.24, 0.17], 10).color('#d9a441').cyl([s * 0.38, 0.45, 0], 0.23, 0.2, 0.3, [0, 0, 0], 10).color('#2a1410').ball([s * 0.38, 0.13, 0.12], [0.2, 0.13, 0.34], [0, 0, 0], 8);
    // 戚（巨斧，右手，受 act 驱动）
    S.swing(5, 3.5, 0, -2.5, 0).color('#7a3524', '#a8553a').tube([[-0.95, 3.5, 0], [-1.45, 2.9, 0.1], [-1.4, 2.35, 0.75]], [0.33, 0.26, 0.2], 10).ball([-1.4, 2.32, 0.85], 0.22, [0, 0, 0], 8).color('#d9a441').ball([-1.02, 3.6, 0], [0.42, 0.34, 0.42], [0, 0, 0], 10); S.color('#3a2016').tube([[-1.4, 1.5, 0.2], [-1.4, 4.2, 2.3]], [0.075, 0.075], 7); S.push([-1.4, 3.75, 1.95], [0.66, 0, 0]); S.color('#5a6672', '#dfe9ef').add(new THREE.CylinderGeometry(1.05, 1.05, 0.12, 20, 1, false, -0.95, 1.9), [0, 0.1, 0.0], [0, 0, Math.PI / 2], [1, 1, 1]); S.color('#ff5a2a', null, 1.4).tube([[0.08, -0.4, 0.5], [0.08, 0.1, 0.72], [0.08, 0.6, 0.5]], 0.025, 5); S.pop();
    // 干（盾，左手）
    S.swing(5, 3.5, 0, -0.7, 0).color('#7a3524', '#a8553a').tube([[0.95, 3.5, 0], [1.4, 2.95, 0.2], [1.2, 2.6, 0.8]], [0.33, 0.25, 0.18], 10).color('#d9a441').ball([1.02, 3.6, 0], [0.42, 0.34, 0.42], [0, 0, 0], 10); S.push([1.2, 2.6, 1.0], [0, 0.25, 0]); S.color('#4a2a1a', '#7a3a24').ball([0, 0, 0], [0.8, 1.0, 0.18], [0, 0, 0], 18); S.color('#d9a441', null, 0.2).add(new THREE.TorusGeometry(0.8, 0.07, 6, 28), [0, 0, 0], [0, 0, 0], [1, 1.25, 1]).ball([0, 0, 0.15], [0.24, 0.24, 0.14], [0, 0, 0], 10); for (let i = 0; i < 6; i++) S.cone([Math.cos(i * 1.047) * 0.5, Math.sin(i * 1.047) * 0.62, 0.13], 0.07, 0.2, [Math.PI / 2, 0, 0], 5); S.pop();
    return S.build();
  },
};

const foeMat = (tint) => inkMaterial({
  uniforms: { uFoeTint: { value: tint } }, shadowDiscard: true,
  vHead: 'in vec4 aAnim; in float aKind; in vec4 f0,f1,f2; out vec4 vF; out vec3 vO;',
  vert: /* glsl */`
  float ph=f1.y, k=aKind, am=aAnim.z; 
  if(k<.5){ if(am!=0.){ float a=am*sin(ph+aAnim.w); float cs=cos(a),sn=sin(a); vec2 q=p.yz-aAnim.xy; p.yz=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y)+aAnim.xy; n.yz=vec2(cs*n.y-sn*n.z,sn*n.y+cs*n.z); } }
  else if(k<1.5){ float a=am*sin(ph*1.6+aAnim.w); float cs=cos(a),sn=sin(a); vec2 q=p.xy-vec2(aAnim.y,aAnim.x); p.xy=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y)+vec2(aAnim.y,aAnim.x); n.xy=vec2(cs*n.x-sn*n.y,sn*n.x+cs*n.y); }
  else if(k<2.5){ float d=length(p.yz-aAnim.xy); p.x+=am*d*sin(ph*.7+aAnim.w-d*2.1); p.y+=am*d*.4*cos(ph*.6+aAnim.w-d*1.7); }
  else if(k<3.5){ p.y+=am*sin(ph*.5)+am; }
  else if(k>4.5){ float a=am*f2.w; float cs=cos(a),sn=sin(a); vec2 q=p.yz-aAnim.xy; p.yz=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y)+aAnim.xy; n.yz=vec2(cs*n.y-sn*n.z,sn*n.y+cs*n.z); }
  vO=p; float dth=max(f1.w,0.), sp=max(-f1.w,0.);
  if(dth>0.){ float a=-dth*1.9; float cs=cos(a),sn=sin(a); p.yz=vec2(cs*p.y-sn*p.z,sn*p.y+cs*p.z); p*=1.-.25*dth; }
  p.y*=1.-sp; p.xz*=1.+sp*.8; p*=f1.x; float cy=cos(f0.w),sy=sin(f0.w); p.xz=mat2(cy,-sy,sy,cy)*p.xz; n.xz=mat2(cy,-sy,sy,cy)*n.xz; p+=f0.xyz; vF=vec4(f1.z,dth,f2.x,f2.y);`,
  fHead: 'in vec4 vF; in vec3 vO; uniform vec3 uFoeTint;',
  frag: /* glsl */`
  float nn=fbm(vO.xy*4.+vO.z*3.); if(vF.y>0.){ float e=nn-vF.y*1.15+.12; if(e<0.) discard; alb=mix(alb,vec3(.02),vF.y); emis=mix(emis,uFoeTint*2.*smoothstep(.09,.0,e),step(.02,vF.y)); }
  alb*=.72+.6*nn; alb=mix(alb,vec3(.16,.42,.8)*(.6+.8*nn),vF.z*.8); emis*=1.-vF.z*.8; emis+=uFoeTint*vF.w*pow(1.-abs(dot(N,normalize(cameraPosition-vW))),2.)*1.8;
  rim=.55; wrap=.05;`,
  after: 'col=mix(col,vec3(2.2,2.1,1.9),vF.x);',
});

export const FOE_TINT = new THREE.Vector3(1, 0.25, 0.1);
/** 一类妖兽的实例批次 */
export class FoeBatch {
  constructor(scene, geo, max) {
    const g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); this.max = max; const mk = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.f0 = mk('f0'); this.f1 = mk('f1'); this.f2 = mk('f2'); g.instanceCount = 0; this.g = g; this.n = 0; const m = new THREE.Mesh(g, foeMat(FOE_TINT)); m.frustumCulled = false; m.layers.enable(1); scene.add(m); this.mesh = m;
  }
  begin() { this.n = 0; }
  put(x, y, z, yaw, s, ph, flash, death, freeze, aura, act = 0) { if (this.n >= this.max) return; const i = this.n++ * 4, a = this.f0.array, b = this.f1.array, c = this.f2.array; a[i] = x; a[i + 1] = y; a[i + 2] = z; a[i + 3] = yaw; b[i] = s; b[i + 1] = ph; b[i + 2] = flash; b[i + 3] = death; c[i] = freeze; c[i + 1] = aura; c[i + 2] = 0; c[i + 3] = act; }
  end() { this.g.instanceCount = this.n; if (!this.n) return; for (const a of [this.f0, this.f1, this.f2]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } }
}

/** 神龙：沿头部轨迹游动的长躯 */
const dragonMat = (u) => inkMaterial({
  uniforms: u, side: THREE.DoubleSide, fHead: 'uniform vec3 uDa,uDb,uDg; uniform float uDe,uFl;',
  frag: /* glsl */`
  if(vC.a>.95){ // 鳞甲：交错弧线
    vec2 s=vUv*vec2(12.,150.); s.x+=.5*mod(floor(s.y),2.); vec2 f=fract(s)-vec2(.5,0.); float d=length(f*vec2(1.,.8)); float ln=smoothstep(.10,.02,abs(d-.52)); float bel=smoothstep(.62,.8,cos((vUv.x-vC.r)*6.2832));
    alb=mix(uDa,uDb,smoothstep(.2,.55,d)*.6+.4*vn(vUv*vec2(6.,30.))); alb=mix(alb,alb*.3,ln); alb=mix(alb,uDg*(.75+.35*step(.5,fract(vUv.y*70.))),bel); emis=uDb*uDe*(.25+ln*1.4); }
  else { alb=vC.r>.5?(vC.g>.5?vec3(.95,.92,.85):uDg):mix(uDa,uDb,vC.b); emis=alb*(vC.a*2.6+uDe*.8); }
  rim=.8; emis+=vec3(1.5)*uFl;`,
});
export class Dragon {
  constructor(scene, { len = 15, r = 0.42, a = [0.03, 0.09, 0.12], b = [0.1, 0.4, 0.5], g = [0.85, 0.6, 0.2], e = 0, seg = 78 } = {}) {
    this.len = len; this.r = r; this.seg = seg; this.K = 11; this.u = { uDa: { value: new THREE.Vector3(...a) }, uDb: { value: new THREE.Vector3(...b) }, uDg: { value: new THREE.Vector3(...g) }, uDe: { value: e }, uFl: { value: 0 } }; this.glow = [b[0] * 2.5, b[1] * 2.5, b[2] * 2.5]; this.gold = g;
    const m = (this.mat = dragonMat(this.u)), V = (seg + 1) * (this.K + 1), geo = (this.geo = new THREE.BufferGeometry()); this.P = new Float32Array(V * 3); this.N = new Float32Array(V * 3); const uv = new Float32Array(V * 2), col = new Float32Array(V * 4), I = [];
    for (let i = 0; i <= seg; i++) for (let j = 0; j <= this.K; j++) { const k = i * (this.K + 1) + j; uv.set([j / this.K, i / seg], k * 2); col.set([0.75, 0, 0, 1], k * 4); if (i < seg && j < this.K) { const q = k + this.K + 1; I.push(k, k + 1, q, q, k + 1, q + 1); } }
    geo.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(this.N, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setAttribute('aCol', new THREE.BufferAttribute(col, 4)); geo.setIndex(I);
    this.root = new THREE.Group(); scene.add(this.root); this.scene = scene; const add = (q, par = this.root) => { const x = new THREE.Mesh(q, m); x.frustumCulled = false; x.layers.enable(1); par.add(x); return x; }; add(geo);
    // 头：r>.5&g>.5 骨白，r>.5 金，其余 b 渐变
    const body = (b2) => [0, 0, b2], gold = [1, 0, 0], bone = [1, 1, 0]; let S = new Sculpt(); const c = (x, gl = 0) => S.color(x, null, gl);
    c(body(0.4)).ball([0, 0.1, 0], [0.62, 0.56, 0.78], [0, 0, 0], 14).tube(curve([[0, 0.12, 0.4], [0, 0.08, 1.0], [0, 0.12, 1.6], [0, 0.08, 1.82]], 9), (t) => lerp(0.5, 0.3, t) * (t > 0.9 ? 0.7 : 1), 12, [1.05, 0.62]); c(body(0.9)).ball([-0.2, 0.3, 1.68], [0.14, 0.12, 0.17], [0, 0, 0], 8).ball([0.2, 0.3, 1.68], [0.14, 0.12, 0.17], [0, 0, 0], 8).ball([0, 0.36, 0.9], [0.16, 0.12, 0.6], [0, 0, 0], 8);
    for (const s of [-1, 1]) { c(gold, 0.95 * 0.9).ball([s * 0.4, 0.38, 0.5], [0.1, 0.12, 0.16], [0, 0, 0], 8); c(body(1)).ball([s * 0.38, 0.55, 0.45], [0.2, 0.09, 0.32], [0.1, s * 0.3, s * 0.3], 8); c(bone).tube(curve([[s * 0.3, 0.5, -0.1], [s * 0.55, 1.1, -0.65], [s * 0.6, 1.5, -1.35], [s * 0.85, 2.05, -1.75]], 10), (t) => 0.13 * (1 - t * 0.8), 7).tube(curve([[s * 0.56, 1.22, -0.85], [s * 0.95, 1.5, -0.8], [s * 1.15, 1.85, -0.95]], 6), (t) => 0.08 * (1 - t * 0.8), 6); for (let i = 0; i < 6; i++) c(i % 2 ? gold : body(1), i % 2 ? 0.25 : 0).add(new THREE.ConeGeometry(0.16, 1.15 - i * 0.07, 4), [s * (0.5 + 0.05 * i), 0.42 - i * 0.19, -0.55 - 0.03 * i], [-1.75 - i * 0.05, 0, -s * (0.55 + i * 0.05)], [1, 1, 0.4]); for (let i = 0; i < 6; i++) c(bone).cone([s * (0.36 - i * 0.012), -0.08, 0.85 + i * 0.17], 0.045, 0.2 + (i === 5 ? 0.16 : 0), [Math.PI, 0, 0], 5); }
    this.head = add(S.build()); S = new Sculpt(); c(body(0.3)).tube(curve([[0, 0, 0], [0, -0.06, 0.7], [0, 0.02, 1.35]], 7), (t) => lerp(0.4, 0.2, t), 10, [1, 0.4]); c(gold, 0.6).ball([0, 0.1, 0.65], [0.2, 0.05, 0.6], [0, 0, 0], 8); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) c(bone).cone([s * (0.3 - i * 0.025), 0.08, 0.5 + i * 0.18], 0.04, 0.2, [0, 0, 0], 5); for (let i = -2; i <= 2; i++) c(gold, 0.2).add(new THREE.ConeGeometry(0.09, 0.8, 4), [i * 0.1, -0.3, 0.6 - Math.abs(i) * 0.1], [2.6, 0, i * 0.2], [1, 1, 0.4]);
    this.jaw = add(S.build(), this.head); this.jaw.position.set(0, -0.26, 0.3);
    this.feet = []; for (const [f, s] of [[0.2, -1], [0.2, 1], [0.55, -1], [0.55, 1]]) { S = new Sculpt(); c(body(0.6)).tube(curve([[0, 0, 0], [s * 0.7, -0.35, -0.25], [s * 1.0, -1.0, 0.25]], 7), (t) => lerp(0.3, 0.13, t), 8); for (let k = 0; k < 4; k++) c(bone).tube(curve([[s * 1.0, -1.0, 0.25], [s * (1 + (k - 1.5) * 0.24), -1.05, 0.6 - (k === 3 ? 0.65 : 0)], [s * (1 + (k - 1.5) * 0.3), -1.35, 0.78 - (k === 3 ? 0.95 : 0)]], 5), (t) => 0.085 * (1 - t * 0.9), 5); c(gold, 0.25).add(new THREE.ConeGeometry(0.13, 0.8, 4), [s * 0.95, -0.55, -0.35], [-1.9, 0, 0], [1, 1, 0.4]); const o = add(S.build()); this.feet.push({ o, f }); }
    // 背鳍
    S = new Sculpt(); c(gold, 0.3).add(new THREE.ConeGeometry(0.24, 0.8, 4), [0, 0.35, -0.12], [-0.7, 0, 0], [0.35, 1, 1]); const fg = S.build(), ig = new THREE.InstancedBufferGeometry(); this.fins = []; this.finG = fg; for (let i = 0; i < 34; i++) { const o = add(fg); this.fins.push({ o, f: 0.03 + (i / 34) * 0.93 }); }
    this.H = []; this.pos = new THREE.Vector3(); this.dir = new THREE.Vector3(0, 0, 1); this.open = 0; this.scale = 1; this.t = 0; this.pts = Array.from({ length: seg + 1 }, () => new THREE.Vector3()); this.w1 = new Float32Array(60); this.w2 = new Float32Array(60);
  }
  reset(x, y, z, dx = 0, dy = 0, dz = 1) { this.H.length = 0; const d = new THREE.Vector3(dx, dy, dz).normalize(); this.pos.set(x, y, z); this.dir.copy(d); for (let i = 0; i < 200; i++) this.H.push(new THREE.Vector3(x - d.x * i * 0.2 * this.scale, y - d.y * i * 0.2 * this.scale, z - d.z * i * 0.2 * this.scale)); }
  /** 头移动到 p；躯干沿历史轨迹跟随 */
  move(x, y, z, dt) {
    this.t += dt; const H = this.H, st = 0.2 * this.scale, h0 = H[0]; let d = Math.hypot(x - h0.x, y - h0.y, z - h0.z); const L = this.len * this.scale;
    if (d > 0.001) { _t.set(x - this.pos.x, y - this.pos.y, z - this.pos.z); if (_t.lengthSq() > 1e-7) this.dir.lerp(_t.normalize(), 1 - Math.exp(-14 * dt)).normalize(); }
    this.pos.set(x, y, z); let guard = 0; while (d > st && guard++ < 40) { const a = H[0], k = st / d; H.unshift(new THREE.Vector3(a.x + (x - a.x) * k, a.y + (y - a.y) * k, a.z + (z - a.z) * k)); d -= st; } const need = Math.ceil(L / st) + 4; if (H.length > need) H.length = need;
    const { pts, seg, K, P, N, r, scale: s } = this; let acc = 0, hi = -1, prev = this.pos, px = 0; pts[0].copy(this.pos);
    // 等弧长重采样
    let cur = this.pos, idx = 0, rem = 0; const stepL = L / seg; for (let i = 1; i <= seg; i++) { let need2 = stepL; for (;;) { const nx = H[Math.min(H.length - 1, idx)], dd = cur.distanceTo(nx); if (dd >= need2 || idx >= H.length - 1) { const k = dd > 1e-5 ? need2 / dd : 0; pts[i].copy(cur).lerp(nx, Math.min(1, k)); if (idx >= H.length - 1 && dd < need2) pts[i].copy(pts[i - 1]).addScaledVector(_t.subVectors(pts[i - 1], pts[Math.max(0, i - 2)]), 1); break; } need2 -= dd; cur = nx; idx++; } cur = pts[i]; }
    let v = 0; for (let i = 0; i <= seg; i++) {
      const t = i / seg, c = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(seg, i + 1)]; _t.subVectors(a, b).normalize(); _x.crossVectors(UP, _t); if (_x.lengthSq() < 1e-4) _x.set(1, 0, 0); _x.normalize(); _y.crossVectors(_t, _x); const wv = Math.sin(this.t * 5 - t * 13) * 0.35 * Math.sin(t * 3.1) * s, wy = Math.sin(this.t * 3.4 - t * 10) * 0.3 * Math.sin(t * 3.1) * s; const R = r * s * (t < 0.06 ? 0.85 + t * 3 : Math.pow(1 - (t - 0.06) / 0.94, 0.62) * 1.03 + 0.015); const cx = c.x + _x.x * wv + _y.x * wy, cy = c.y + _x.y * wv + _y.y * wy, cz = c.z + _x.z * wv + _y.z * wy; c.set(cx, cy, cz);
      for (let j = 0; j <= K; j++) { const an = (j / K) * TAU, ca = Math.cos(an), sa = Math.sin(an), nx = _x.x * ca + _y.x * sa, ny = _x.y * ca + _y.y * sa, nz = _x.z * ca + _y.z * sa; P[v] = cx + nx * R; P[v + 1] = cy + ny * R; P[v + 2] = cz + nz * R; N[v] = nx; N[v + 1] = ny; N[v + 2] = nz; v += 3; }
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true;
    const hs = (r / 0.52) * s; this.head.position.copy(pts[0]); this.head.scale.setScalar(hs); _t.copy(this.dir).add(pts[0]); this.head.up.set(0, 1, 0); lookZ(this.head, this.dir); this.jaw.rotation.x = 0.1 + this.open * 0.55;
    const at = (o, f, k) => { const i = Math.min(seg - 1, Math.floor(f * seg)); _t.subVectors(pts[Math.max(0, i - 1)], pts[i + 1]).normalize(); o.position.copy(pts[i]); o.scale.setScalar(k); lookZ(o, _t); }; for (const f of this.feet) at(f.o, f.f, hs * 0.85); for (const f of this.fins) { const k = hs * (1.1 - f.f * 0.8); at(f.o, f.f, k); f.o.translateY(r * s * 0.55 * Math.pow(1 - f.f, 0.6)); }
  }
  whiskers(fx) { for (const s of [-1, 1]) { const P = s < 0 ? this.w1 : this.w2, n = 14, k = (this.r / 0.52) * this.scale; for (let i = 0; i < n; i++) { const t = i / (n - 1); _t.set(s * (0.3 + 1.1 * t + 0.2 * Math.sin(this.t * 4 + t * 5)), 0.25 + 0.5 * Math.sin(this.t * 3 + t * 4 + s) * t, 1.75 - 2.9 * t * t).multiplyScalar(k).applyQuaternion(this.head.quaternion).add(this.head.position); const q = (n - 1 - i) * 3; P[q] = _t.x; P[q + 1] = _t.y; P[q + 2] = _t.z; } fx.ribbon(P, n, 0.09 * k, this.gold.map((x) => x * 1.4), 1, 0.8); } }
  set visible(v) { this.root.visible = v; } get visible() { return this.root.visible; }
  dispose() { this.scene.remove(this.root); this.root.traverse((o) => o.geometry?.dispose()); }
}
const _t = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), _M = new THREE.Matrix4();
function lookZ(o, d) { const x = _a.crossVectors(UP, d); if (x.lengthSq() < 1e-5) x.set(1, 0, 0); x.normalize(); const y = _b.crossVectors(d, x); _M.makeBasis(x, y, d); o.quaternion.setFromRotationMatrix(_M); }
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
