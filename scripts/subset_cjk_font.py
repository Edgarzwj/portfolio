"""Regenerate public/fonts/NotoSansSC-Bold-subset.otf.

Scans src/ for every CJK character used and keeps only those glyphs (plus ASCII)
from Noto Sans CJK SC Bold (SIL OFL). Run from the project root after adding new
Chinese text:

    pip install fonttools
    python scripts/subset_cjk_font.py "<path to NotoSansCJK-Bold.ttc>"

The .ttc comes from https://github.com/notofonts/noto-cjk (or your OS fonts).
"""
import glob
import re
import sys

from fontTools import subset
from fontTools.ttLib import TTCollection

src = sys.argv[1] if len(sys.argv) > 1 else "NotoSansCJK-Bold.ttc"
out = "public/fonts/NotoSansSC-Bold-subset.otf"

chars = set()
for p in glob.glob("src/**/*.js*", recursive=True) + ["index.html"]:
    with open(p, encoding="utf8") as f:
        chars |= set(re.findall(r"[\u3000-\u303f\u3400-\u9fff\uff00-\uffef\u2018-\u201d\u2014\u2026\u00b7]", f.read()))

font = next(f for f in TTCollection(src).fonts if f["name"].getDebugName(1) == "Noto Sans CJK SC")
text = "".join(sorted(chars)) + "".join(chr(i) for i in range(0x20, 0x7F))
opt = subset.Options()
# No layout features: troika would apply punctuation squeezing (palt/halt) and hide marks such as "："
opt.layout_features = []
opt.notdef_outline = True
opt.name_IDs = ["*"]
s = subset.Subsetter(opt)
s.populate(text=text)
s.subset(font)
font.flavor = None
font.save(out)
print(f"{len(chars)} CJK chars -> {out}")
