"""count.py: the page reports in scripts/clips/ideas, per list."""
import re
from pathlib import Path

ideas = Path(__file__).parents[1] / "clips/ideas"
head = re.compile(r"^(#+ |\*\*)?\s*Page faults", re.I)
other = re.compile(r"^(#+ |\*\*|[A-Z][a-z]+:?$|[AB]: )")

for path in sorted(ideas.glob("*.md")):
    page, inside, reports, pages = "", False, 0, set()
    for line in path.read_text().splitlines():
        if line.startswith("## "):
            page, inside = line[3:], False
        elif head.match(line):
            inside = True
        elif other.match(line):
            inside = False
        elif inside and re.match(r"[-*] |\d+\. ", line):
            reports += 1
            pages.add(page)
    if reports:
        print(f"{path.stem:20} {reports:5} reports on {len(pages):3} pages")
