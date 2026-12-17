#!/bin/sh
# Bundles each src/<page>.js (with Three.js) into a self-contained page.
# Needs: npm i three esbuild  (in this folder or a parent)
set -e
bundle() {  # $1 = page name, $2 = output file
  npx esbuild src/$1.js --bundle --minify --format=iife --outfile=/tmp/$1.bundle.js --log-level=warning
  python3 -c "
t=open('src/$1.template.html').read(); b=open('/tmp/$1.bundle.js').read()
open('$2','w').write(t.replace('/*BUNDLE*/', b.replace('</script','<\\\\/script')))
"
}
bundle toy   toy.html
bundle build build.html
bundle lab   lab.html
bundle site  site/index.html
bundle fly   site/fly.html
bundle fly-chase site/fly-chase.html
