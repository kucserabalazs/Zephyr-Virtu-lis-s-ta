#!/bin/bash
# a kész játékcsomag: weboldal/stegjatekok/sakk/sakk.js
cd /home/claude/zephyr-virtu-lis-s-ta/forras/sakk3d && node_modules/.bin/esbuild src/jatek.js --bundle --format=iife --target=es2020 --minify --legal-comments=none --outfile=/home/claude/munka/web/ki/sakk.js --log-level=warning "$@" && ls -la /home/claude/munka/web/ki/sakk.js | awk '{print $5}'
