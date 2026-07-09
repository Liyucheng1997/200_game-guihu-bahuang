# -*- coding: utf-8 -*-
"""把精灵图的纯白背景抠成透明。

只从图片四边做泛洪填充（BFS），因此角色内部的白色区域（衣服、高光）不会被误删。
边界像素按亮度做半透明羽化，避免生硬锯齿。原图备份到 assets/raw/。
"""
import os
import sys
from collections import deque

from PIL import Image

ASSETS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")
RAW = os.path.join(ASSETS, "raw")

TARGETS = [
    "sprite_player_male.png",
    "sprite_player_female.png",
    "sprite_wolf.png",
    "sprite_tiger.png",
    "sprite_snake.png",
    "sprite_boss.png",
    "fx_slash.png",
]

HARD = 242   # >= 视为纯白，alpha 0
SOFT = 215   # HARD~SOFT 之间羽化

def key_out(path: str, out_path: str) -> None:
    im = Image.open(path).convert("RGBA")
    w, h = im.size
    px = im.load()

    def near_white(x, y):
        r, g, b, a = px[x, y]
        return min(r, g, b) >= SOFT

    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if near_white(x, y) and not seen[y * w + x]:
                seen[y * w + x] = 1
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if near_white(x, y) and not seen[y * w + x]:
                seen[y * w + x] = 1
                q.append((x, y))

    while q:
        x, y = q.popleft()
        r, g, b, a = px[x, y]
        lo = min(r, g, b)
        if lo >= HARD:
            alpha = 0
        else:
            # SOFT..HARD 线性羽化
            alpha = int(255 * (HARD - lo) / (HARD - SOFT) * 0.9)
        px[x, y] = (r, g, b, min(a, alpha))
        for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and near_white(nx, ny):
                seen[ny * w + nx] = 1
                q.append((nx, ny))

    im.save(out_path)

def main():
    os.makedirs(RAW, exist_ok=True)
    done, missing = [], []
    for name in TARGETS:
        src = os.path.join(ASSETS, name)
        if not os.path.exists(src):
            missing.append(name)
            continue
        backup = os.path.join(RAW, name)
        if not os.path.exists(backup):
            Image.open(src).save(backup)  # 备份原图
        key_out(backup, src)              # 始终从原始备份处理，脚本可重复运行
        done.append(name)
    print("processed:", ", ".join(done) or "none")
    if missing:
        print("missing:", ", ".join(missing))

if __name__ == "__main__":
    main()
