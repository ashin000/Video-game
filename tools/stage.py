"""Keep the main install intact and package a separate HD or dual-resolution edition."""
import json
from pathlib import Path
import shutil
import sys
import xml.etree.ElementTree as ET

src = Path("app/src/main")
target = Path(sys.argv[1])
variant = sys.argv[2]
if variant not in ("hd", "4k"):
    raise ValueError("Choose hd or 4k")

android = "http://schemas.android.com/apk/res/android"
ET.register_namespace("android", android)
manifest = ET.parse(src / "AndroidManifest.xml")
root = manifest.getroot()
# Both editions can replace one another when signed by the same distributor.
root.set("package", "app.lastseen.casefiles")
label = "Last Seen HD" if variant == "hd" else "Last Seen 4K"
root.find("application").set(f"{{{android}}}label", label)
manifest.write(target / "AndroidManifest.xml", encoding="utf-8", xml_declaration=True)

assets = target / "assets"
shutil.copytree(src / "assets", assets, ignore=shutil.ignore_patterns("film"))
dest = assets / "film"
dest.mkdir()
films = json.loads(Path("footage.json").read_text(encoding="utf-8"))
required = ["s.mp4", ".webp", "-frames.webp"]
if variant == "4k":
    required.append("u.mp4")
for i in range(len(films)):
    for suffix in required:
        name = str(i) + suffix
        shutil.copyfile(src / "assets/film" / name, dest / name)
credits = (src / "assets/film/credits.js").read_text(encoding="utf-8")
if variant == "hd":
    credits += "\nwindow.hdOnly = true;\n"
(dest / "credits.js").write_text(credits, encoding="utf-8")
print(f"{label} includes {len(films)} films")
