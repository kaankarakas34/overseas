"""Reconcile editorial recommendations with the current static link graph."""
import csv
import json
from html.parser import HTMLParser
from urllib.parse import urlsplit
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
graph = json.loads(subprocess.check_output(
    ["node", "scripts/auditInternalLinks.mjs", "--page-map"], cwd=root))
pages = {row["route"]: row for row in graph}
roles = {row["path"]: row["role"] for row in json.loads(
    (root / "docs/seo/nav-01-inventory.json").read_text())["inventory"]}
articles = [article for collection in ("seoArticlesData", "doctorArticlesData")
            for article in json.loads((root / f"src/data/{collection}.json").read_text())]
article_urls = {row["url"] for row in articles}
redirects = {rule["source"]: rule["destination"] for rule in
             json.loads((root / "vercel.json").read_text())["redirects"]}

# Additional links selected editorially from the actual question and service scope.
opportunities = {
    "/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir": [
        ("/saglik-turizmi-google-ads", "Sağlık turizmi Google Ads kampanya yönetimi")],
    "/blog/saglik-turizminde-hasta-kazanma-maliyeti": [
        ("/saglik-turizmi-google-ads", "Google Ads kampanyalarında dönüşüm takibi")],
    "/hizmetler/performans-pazarlama": [
        ("/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir", "Sağlık turizminde reklam bütçesi nasıl belirlenir?")],
}
class BodyLinks(HTMLParser):
    """Capture actual anchor text outside shared navigation."""
    def __init__(self):
        super().__init__()
        self.excluded = 0
        self.href = None
        self.labels = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        if tag in {"nav", "header", "footer"}:
            self.excluded += 1
        if tag == "a" and not self.excluded:
            self.href = dict(attrs).get("href")
            self.labels = []

    def handle_data(self, data):
        if self.href:
            self.labels.append(data)

    def handle_endtag(self, tag):
        if tag in {"nav", "header", "footer"}:
            self.excluded = max(0, self.excluded - 1)
        if tag == "a" and self.href:
            url = urlsplit(self.href)
            label = " ".join(" ".join(self.labels).split())
            if url.hostname in {None, "www.overseas.marketing"} and url.path.startswith("/") and label:
                self.links.append((url.path.rstrip("/") or "/", label))
            self.href = None


writer = csv.writer(sys.stdout, lineterminator="\n")
writer.writerow(["source", "target", "target_role", "anchor", "selection", "static_link", "return_link", "source_eligible", "target_eligible"])
sources = {article["url"]: [(link["url"], link["title"], "Editoryal içerik kaydı")
                           for link in article.get("internalLinks", [])] for article in articles}
for source, recommendations in opportunities.items():
    sources.setdefault(source, []).extend((target, anchor, "Bağlamsal fırsat") for target, anchor in recommendations)
with (root / "docs/seo/tech-07-ticari-metinler.csv").open() as matrix:
    commercial = {urlsplit(row["url"]).path for row in csv.DictReader(matrix)}
for path in pages:
    records = sources.setdefault(path, [])
    parser = BodyLinks()
    parser.feed((root / "dist" / path.lstrip("/") / "index.html").read_text())
    for target, anchor in parser.links:
        if target != path and target in commercial and not any(link[0] == target for link in records):
            records.append((target, anchor, "Gövde bağlantısı"))
    if not records:
        writer.writerow([path, "", "", "", "Mevcut bağlamsal hedef saptanmadı", "", "", pages[path]["eligible"], ""])
for source, recommendations in sorted(sources.items()):
    for target, anchor, reason in recommendations:
        resolved = redirects.get(target, target)
        source_page = pages.get(source, {})
        target_page = pages.get(resolved, {})
        role = "Rehber" if resolved in article_urls else roles.get(resolved, "Sınıflandırılmamış")
        writer.writerow([source, resolved, role, anchor, reason, source in target_page.get("incoming", []),
                         resolved in source_page.get("incoming", []), source_page.get("eligible", False),
                         target_page.get("eligible", False)])
