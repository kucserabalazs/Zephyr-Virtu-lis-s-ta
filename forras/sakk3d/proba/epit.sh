#!/bin/bash
# fejlesztői csomagolás: proba.js
cd /home/claude/zephyr-virtu-lis-s-ta/forras/sakk3d && node_modules/.bin/esbuild src/proba.js --bundle --format=iife --target=es2020 --outfile=/home/claude/munka/web/ki/proba.js --log-level=warning "$@"
