#!/bin/sh
# Bundles each src/<page>.js (with Three.js) into a self-contained <page>.html.
# Needs: npm i three esbuild  (in this folder or a parent)
set -e
for page in toy build lab; do
  npx esbuild src/$page.js --bundle --minify --format=iife --outfile=/tmp/$page.bundle.js --log-level=warning
  python3 -c "
t=open('src/$page.template.html').read(); b=open('/tmp/$page.bundle.js').read()
open('$page.html','w').write(t.replace('/*BUNDLE*/', b.replace('</script','<\\\\/script')))
"
done
