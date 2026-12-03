#!/bin/sh
# Bundles src/toy.js (with Three.js) into one self-contained toy.html.
# Needs: npm i three esbuild  (in this folder or a parent)
set -e
npx esbuild src/toy.js --bundle --minify --format=iife --outfile=/tmp/toy.bundle.js
python3 -c "
t=open('src/toy.template.html').read(); b=open('/tmp/toy.bundle.js').read()
open('toy.html','w').write(t.replace('/*BUNDLE*/', b.replace('</script','<\\\\/script')))
"
