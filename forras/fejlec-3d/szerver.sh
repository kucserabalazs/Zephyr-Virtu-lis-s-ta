#!/bin/bash
cd "$1" && exec python3 -I -m http.server "$2" --bind 127.0.0.1 >/dev/null 2>&1
