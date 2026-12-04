from pathlib import Path
import re

text = Path("src/content/services.ts").read_text(encoding="utf-8")
paths = re.findall(r'src: "(/images/services/[^"]+)"', text)
missing = [p for p in paths if not (Path("public") / p.lstrip("/")).exists()]
print("refs", len(paths))
print("missing", missing)
slugs = re.findall(r'slug: "([^"]+)"', text)
print("slugs", slugs)
