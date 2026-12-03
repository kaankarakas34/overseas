"""Compare blog paths from the repository's sitemap history with current guides."""
import csv
import json
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT, text=True)


guides = {}
for filename in ("seoArticlesData", "doctorArticlesData"):
    for guide in json.loads((ROOT / f"src/data/{filename}.json").read_text()):
        guides[guide["url"]] = guide

history = {}
for commit in git("log", "--reverse", "--format=%H", "HEAD", "--", "public/sitemap.xml").splitlines():
    xml = ElementTree.fromstring(git("show", f"{commit}:public/sitemap.xml"))
    for node in xml.findall("{*}url/{*}loc"):
        url = urlsplit(node.text)
        if url.hostname == "www.overseas.marketing" and url.path.startswith("/blog/"):
            history.setdefault(url.path.rstrip("/"), commit)

writer = csv.writer(sys.stdout, lineterminator="\n")
writer.writerow(["historical_path", "first_sitemap_commit", "current_guide", "topic", "decision", "redirect"])
for path, commit in sorted(history.items()):
    guide = guides.get(path)
    if guide:
        writer.writerow([path, commit, guide["url"], guide["title"], "Koru", "Aynı URL"])
    else:
        writer.writerow([path, commit, "", "", "İçerik karşılaştırması gerekli", "Karar bekliyor"])
