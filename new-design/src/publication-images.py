"""Generate public share cards and responsive media from the same route facts as SEO."""
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

root, output = map(Path, sys.argv[1:])
cards = json.load(sys.stdin)
share = output / "assets/site/share"
media = output / "assets/site/media"
share.mkdir(parents=True, exist_ok=True)
media.mkdir(parents=True, exist_ok=True)
ink, teal, paper = "#18342F", "#175E50", "#F8F7F1"

def font(size, bold=False):
    for name in (("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"),
                 ("/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf")):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    raise RuntimeError("Install DejaVu Sans or Arial for publication imagery")

def lines(draw, txt, face, width):
    result, current = [], ""
    for word in txt.split():
        trial = (current + " " + word).strip()
        if current and draw.textlength(trial, font=face) > width:
            result.append(current)
            current = word
        else:
            current = trial
    return result + ([current] if current else [])

for item in cards:
    cover = Image.open(root / item["cover"]).convert("RGB") if item.get("cover") else None
    if item.get("responsive"):
        for w in (400, 800, 1200, 1840):
            if w > cover.width:
                raise ValueError(f"{item['file']}: oversize responsive variant")
            h = round(cover.height * w / cover.width)
            cover.resize((w, h), Image.Resampling.LANCZOS).save(
                media / f"{item['responsive']}-{w}.webp", quality=86, method=6)
    im = Image.new("RGB", (1200,630), paper)
    d = ImageDraw.Draw(im)
    d.rectangle((0,0,1200,12), fill=teal)
    d.text((62,54), "NOXVOID SOFTWARE", font=font(25,True), fill=ink)
    d.line((62,121,1138,121), fill="#BCCCBF", width=2)
    d.text((62,155),item["section"].upper(),font=font(20,True),fill=teal)
    width = 596 if cover else 1060
    size = 58
    while size > 22:
        face = font(size, True)
        title = lines(d,item["title"],face,width)
        if len(title)*(size+8) <= 232:
            break
        size -= 2
    y = 206
    for line in title:
        d.text((60,y),line,font=face,fill=ink)
        y += size + 8
    if cover:
        panel = (690,200,1140,482)
        d.rounded_rectangle(panel, radius=14, fill="#E4EBE3")
        pic = ImageOps.contain(cover,(420,252),Image.Resampling.LANCZOS)
        im.paste(pic,(panel[0]+(450-pic.width)//2,panel[1]+(282-pic.height)//2))
    if y < 376 and item.get("description"):
        body = font(26)
        wrapped = lines(d,item["description"],body,width)
        if len(wrapped)*34 <= 515-y:
            for line in wrapped:
                d.text((62,y+20),line,font=body,fill="#496158")
                y += 34
    d.line((62,548,1138,548),fill="#BCCCBF",width=2)
    d.text((62,566),"noxvoidsoftware.github.io",font=font(22),fill=teal)
    im.save(share/item["file"],optimize=True)
print(f"Generated {len(cards)} route-specific cards and responsive product screenshots.")
