#!/usr/bin/env bash
# OPS-01: yayından önceki tam denetim. Tip kontrolü, derleme ve bütün statik denetimler; biri başarısızsa çıkış kodu 1.
# Çalıştırma: bash scripts/yayinDenetimi.sh   (kayıtlar geçici klasöre yazılır, ağdaki siteye istek gitmez)
# Pazar ve branş merkezi denetimleri korunan dosyaları HEAD ile karşılaştırır: önce commit et, sonra çalıştır.
cd "$(dirname "$0")/.." || exit 1
export MSYS_NO_PATHCONV=1
O="$(mktemp -d)"
BASE=http://127.0.0.1:4183
CHECKS="verifyContentPackage.mjs verifySitemapCanonical.mjs verifyAliasCanonicals.mjs auditInternalLinks.mjs verifyServiceCanonicals.cjs verifyArticleEvidence.mjs verifySchemaVisible.mjs verifyHeaderStatic.mjs verifyBreadcrumbHierarchy.mjs verifyMarketsHub.mjs verifySpecialtiesHub.mjs"
if curl -s -o /dev/null "$BASE/"; then echo "4183 numaralı bağlantı noktası dolu; önce o sunucuyu kapatın"; exit 1; fi
npm run build > "$O/build.log" 2>&1; echo $? > "$O/build.kod"
if [ "$(cat "$O/build.kod")" = 0 ]; then
  # Bağlantı sırası varsayılan 5 yerine 256: paralel denetimler yoksa ara sıra ECONNREFUSED alır.
  python -c "import functools, http.server as h; h.ThreadingHTTPServer.request_queue_size = 256; h.ThreadingHTTPServer(('127.0.0.1', 4183), functools.partial(h.SimpleHTTPRequestHandler, directory='dist')).serve_forever()" > /dev/null 2>&1 & SERVER=$!
  trap 'kill $SERVER 2>/dev/null' EXIT
  for _ in 1 2 3 4 5 6 7 8 9 10; do curl -s -o /dev/null "$BASE/" && break; sleep 1; done
  P=""
  for s in $CHECKS; do
    (case $s in *Header*|*Hub*|*Breadcrumb*|*Schema*|*Package*) node "scripts/$s";; *) node "scripts/$s" "$BASE";; esac > "$O/$s.log" 2>&1; echo $? > "$O/$s.kod") & P="$P $!"
  done
  wait $P
fi
BAD=0
for f in build $CHECKS; do
  k="$(cat "$O/$f.kod" 2>/dev/null || echo YOK)"; echo "$f $k"
  [ "$k" = 0 ] || { BAD=1; tail -6 "$O/$f.log" 2>/dev/null | cut -c1-240; }
done
tail -1 "$O/verifyContentPackage.mjs.log" 2>/dev/null
echo "SONUC $BAD"; exit $BAD
