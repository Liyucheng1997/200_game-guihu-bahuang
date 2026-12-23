"""按源码实际用到的字裁剪字体。用法：python tools/build_fonts.py <MaShanZheng.woff2> <NotoSerifSC-600.woff2>"""
import glob, subprocess, sys
chars = set(chr(c) for c in range(32, 127)) | set('·…—「」，。：；！？（）＋－✦❚→《》、')
for f in glob.glob('src/**/*.js', recursive=True) + ['index.html']:
    chars |= {c for c in open(f, encoding='utf8').read() if ord(c) > 127}
open('fonts/chars.txt', 'w', encoding='utf8').write(''.join(sorted(chars)))
for src, out in ((sys.argv[1], 'fonts/msz.woff2'), (sys.argv[2], 'fonts/nss.woff2')):
    subprocess.run([sys.executable, '-m', 'fontTools.subset', src, '--text-file=fonts/chars.txt', '--flavor=woff2', f'--output-file={out}'], check=True)
