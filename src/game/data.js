// 数值与文案总表
export const REALMS = [
  { name: '练气', lv: 1, line: '一缕清气，自丹田生' }, { name: '筑基', lv: 6, line: '百日筑基，脱胎换骨' }, { name: '金丹', lv: 13, line: '一粒金丹吞入腹，始知我命不由天' }, { name: '元婴', lv: 21, line: '神与形合，法相初成' },
  { name: '化神', lv: 30, line: '出入青冥，朝游北海' }, { name: '合体', lv: 40, line: '身与道合，万法归宗' }, { name: '大乘', lv: 50, line: '一念花开，一念山崩' }, { name: '渡劫', lv: 60, line: '九天雷动，只问一剑' },
];
export const need = (l) => Math.round(6 + l * 7 + l * l * 0.85);

/** 主修功法。pair=圆满所需心法 */
export const WEAPONS = {
  sword: { ch: '剑', name: '御剑术', evo: '万剑归宗', pair: 'heart', col: [0.35, 1.0, 0.95], css: '#3cc8c0', d: ['祭出两柄飞剑，自行寻敌贯穿', '飞剑 +1', '伤害提升，可多贯穿一敌', '飞剑 +1，出剑更快', '伤害大幅提升', '飞剑 +2'], ed: '剑意长河：飞剑不再归鞘，绕身成阵，永无止息' },
  thunder: { ch: '雷', name: '掌心雷', evo: '九霄神雷', pair: 'purple', col: [0.75, 0.6, 1.8], css: '#9a7cf0', d: ['召天雷劈向一敌，并在妖群中连锁', '连锁 +2', '雷击 +1', '伤害提升，连锁 +2', '雷击 +1，更频繁', '伤害大幅提升'], ed: '九霄同震：每一击化作雷柱，范围轰杀' },
  fire: { ch: '火', name: '三昧真火', evo: '红莲业火', pair: 'yang', col: [1.7, 0.55, 0.12], css: '#ee6a2c', d: ['在妖群脚下绽开一朵火莲，持续灼烧', '火莲更大', '火莲 +1', '灼烧更痛', '火莲 +1', '火莲更大更久'], ed: '业火焚世：红莲凋落时爆裂，被焚者死后再绽一朵' },
  ice: { ch: '冰', name: '玄冰诀', evo: '冰封万里', pair: 'jade', col: [0.5, 1.0, 1.7], css: '#5aa8ea', d: ['寒潮自身周荡开，伤敌并减速', '范围扩大', '伤害提升，几率冰封', '施放更频繁', '范围扩大', '伤害与冰封几率大增'], ed: '三重寒潮：所过之处尽数冰封，冰封之敌易碎' },
  disc: { ch: '卦', name: '八卦盘', evo: '两仪微尘阵', pair: 'body', col: [1.5, 1.0, 0.35], css: '#dba53a', d: ['两面八卦盘绕身飞旋，击退来敌', '八卦盘 +1', '伤害提升，转速更快', '八卦盘 +1', '半径扩大，伤害提升', '八卦盘 +2'], ed: '脚下太极常转：阵中妖魔被牵引、碾磨成墨' },
  seal: { ch: '印', name: '番天印', evo: '翻天覆地', pair: 'tai', col: [0.45, 1.4, 0.8], css: '#3fae7c', d: ['玉玺从天而降，镇压妖群并震晕', '范围扩大', '伤害提升', '玉玺 +1', '落印更频繁', '伤害大幅提升'], ed: '三山压顶：巨玺连落，余震再伤四方' },
  wave: { ch: '气', name: '青锋剑气', evo: '一剑开天', pair: 'wind', col: [0.55, 1.3, 1.0], css: '#58c49a', d: ['朝准星方向斩出剑气，贯穿一切', '剑气 +1', '伤害提升', '剑气更宽更远', '剑气 +1', '伤害大幅提升，出手更快'], ed: '开天一线：巨型剑气前后齐出，斩断山河' },
  dragon: { ch: '龙', name: '唤龙诀', evo: '双龙出海', pair: 'pearl', col: [0.3, 1.1, 1.3], css: '#38a9c4', d: ['唤一条青龙之灵，盘旋撕咬妖群', '伤害提升', '龙灵停留更久', '伤害提升，身形更长', '召唤更频繁', '伤害大幅提升'], ed: '金青二龙常伴左右，永不离去' },
};
export const PASSIVES = {
  heart: { ch: '心', name: '剑心通明', d: '伤害 +12%', css: '#3cc8c0' }, purple: { ch: '府', name: '紫府元气', d: '施法间隔 -7%', css: '#9a7cf0' }, yang: { ch: '阳', name: '纯阳丹', d: '范围 +10%', css: '#ee6a2c' }, jade: { ch: '玉', name: '寒玉髓', d: '气血上限 +18%，立即回复', css: '#5aa8ea' },
  body: { ch: '金', name: '不坏金身', d: '减伤 +7%，每秒回血 +0.6', css: '#dba53a' }, tai: { ch: '岳', name: '泰岳石', d: '暴击率 +7%，暴伤 +20%', css: '#3fae7c' }, wind: { ch: '风', name: '疾风履', d: '移速 +8%，御剑冷却 -8%', css: '#58c49a' }, pearl: { ch: '珠', name: '神龙珠', d: '所有法术数量：第 1、3、5 重各 +1', css: '#38a9c4' }, spirit: { ch: '灵', name: '聚灵阵', d: '灵气 +10%，拾取范围 +30%', css: '#c86ab0' },
};
export const MAXW = 6, MAXP = 5, SLOT_W = 5, SLOT_P = 5;

/** 道果：破境时三选一，改写规则 */
export const FRUITS = {
  dashsword: { ch: '影', name: '剑影随行', d: '御剑冲刺时，沿途绽出八柄飞剑' }, burst: { ch: '爆', name: '泼墨山河', d: '妖魔死时有四分之一几率炸成一团墨，波及四周' }, greed: { ch: '狂', name: '入魔', d: '伤害 +60%，气血上限 -30%' }, body2: { ch: '雷', name: '雷劫之体', d: '身周每半秒自降一道天雷' },
  revive: { ch: '涅', name: '凤凰涅槃', d: '陨落时满血重生一次，并焚尽四周' }, will: { ch: '意', name: '剑意如潮', d: '绝技蓄势快一倍' }, eat: { ch: '吞', name: '吞天噬地', d: '每斩百妖，气血上限 +2.5%，伤害 +1.5%' }, giant: { ch: '巨', name: '法天象地', d: '身形暴涨，范围 +35%，减伤 +12%' },
  leech: { ch: '噬', name: '血海滔天', d: '每次斩杀回复少量气血' }, twin: { ch: '双', name: '一气化三清', d: '所有功法有三成几率连放两次' }, time: { ch: '时', name: '光阴停驻', d: '受伤时冻结周围妖魔，每十秒一次' }, gem: { ch: '慧', name: '醍醐灌顶', d: '灵气 +30%，立即提升两级' }, crit: { ch: '锐', name: '天外飞仙', d: '暴击率 +15%，暴击伤害 +80%' }, haste: { ch: '疾', name: '瞬息千里', d: '施法间隔 -18%，移速 +12%' },
};

export const HEROES = {
  qing: { name: '沈青玄', title: '青云剑仙', start: 'sword', ult: '万剑朝宗', desc: '伤害 +10%，飞剑数量 +1', cost: 0, col: '#3cc8c0', quote: '剑在，道在。' },
  hong: { name: '红绡', title: '赤焰仙子', start: 'fire', ult: '凤舞九天', desc: '范围 +20%，灼烧更烈', cost: 900, col: '#ee5a2c', quote: '山河太冷，借你一把火。' },
  shuang: { name: '霜月', title: '寒宫玄女', start: 'ice', ult: '月落霜天', desc: '气血 +25%，冰封更久', cost: 2200, col: '#6fb4f2', quote: '月色与雪色之间，你是第三种绝色。' },
  xiao: { name: '玄霄', title: '紫府雷君', start: 'thunder', ult: '天罚雷狱', desc: '暴击率 +12%，移速 +8%', cost: 4500, col: '#a17cf5', quote: '天若压我，劈开那天。' },
};
/** 局外悟道 */
export const META = {
  atk: { name: '悟剑', d: '伤害 +5%', max: 10, c: 60 }, hp: { name: '炼体', d: '气血 +8%', max: 10, c: 50 }, cd: { name: '通脉', d: '施法间隔 -2.5%', max: 6, c: 140 }, area: { name: '观想', d: '范围 +4%', max: 6, c: 120 }, spd: { name: '身法', d: '移速 +3%', max: 5, c: 100 }, regen: { name: '吐纳', d: '每秒回血 +0.4', max: 5, c: 90 },
  mag: { name: '摄物', d: '拾取范围 +20%', max: 5, c: 60 }, xp: { name: '慧根', d: '灵气 +5%', max: 6, c: 150 }, gold: { name: '点金', d: '灵石 +12%', max: 6, c: 100 }, reroll: { name: '推演', d: '每局多一次重选', max: 5, c: 180 }, life: { name: '替死符', d: '每局多一次重生', max: 2, c: 900 }, start: { name: '宿慧', d: '开局即升一级', max: 5, c: 220 },
};
export const metaCost = (k, l) => Math.round(META[k].c * Math.pow(1.55, l));

export const FOES = {
  wang: { hp: 95, spd: 2.7, dmg: 7, r: 0.42, xp: 1, s: 1.05, gait: 4 }, zhu: { hp: 65, spd: 3.9, dmg: 6, r: 0.5, xp: 1, s: 0.8, gait: 13 }, zheng: { hp: 150, spd: 5.0, dmg: 9, r: 0.5, xp: 2, s: 1.05, gait: 9 }, deng: { hp: 190, spd: 2.3, dmg: 10, r: 0.45, xp: 3, s: 1.05, gait: 3, fly: 1 },
  bi: { hp: 130, spd: 8.5, dmg: 9, r: 0.55, xp: 2, s: 1.05, gait: 7, fly: 1 }, shi: { hp: 900, spd: 1.9, dmg: 18, r: 0.95, xp: 8, s: 1.15, gait: 3.4, heavy: 1 }, bing: { hp: 420, spd: 3.1, dmg: 13, r: 0.5, xp: 4, s: 1.15, gait: 6 },
};
export const FOE_CAP = { wang: 420, zhu: 320, zheng: 260, deng: 120, bi: 140, shi: 70, bing: 260, hu: 1, xing: 1 };
/** 波次：[起,止,{种类:权重},场上目标数,每秒补充] */
export const WAVES = [
  [0, 35, { wang: 1 }, 34, 5], [35, 75, { wang: 3, zhu: 2 }, 64, 8], [75, 125, { wang: 2, zheng: 2, zhu: 1 }, 95, 11], [125, 180, { zheng: 2, zhu: 3, deng: 0.5 }, 130, 15], [180, 250, { wang: 3, zheng: 1.5, deng: 0.7 }, 165, 19], [250, 310, { zhu: 4, shi: 0.35, zheng: 1 }, 205, 25],
  [310, 370, { bing: 2, wang: 3, deng: 0.6 }, 240, 30], [370, 440, { bing: 2.5, zheng: 2, shi: 0.4 }, 275, 35], [440, 510, { zhu: 4, bing: 2, deng: 0.8, shi: 0.4 }, 320, 44], [510, 600, { bing: 3, zheng: 2, wang: 3, shi: 0.6, deng: 0.7 }, 370, 55], [600, 99999, { bing: 3, zheng: 3, zhu: 3, shi: 0.8, deng: 0.8 }, 420, 70],
];
export const BOSSES = [
  { t: 200, id: 'hu', name: '九尾天狐', sub: '青丘之主', hp: 60000 }, { t: 400, id: 'xing', name: '刑天', sub: '断首不屈', hp: 620000 }, { t: 600, id: 'long', name: '烛龙', sub: '视为昼，瞑为夜', hp: 13000000 },
];
export const RANKS = [[30, '小试锋芒'], [80, '势如破竹'], [150, '横扫千军'], [300, '万夫莫敌'], [500, '血染山河'], [800, '神鬼辟易'], [1200, '天下无双'], [2000, '唯我独仙']];
