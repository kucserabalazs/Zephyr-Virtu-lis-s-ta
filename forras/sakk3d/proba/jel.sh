#!/bin/bash
python3 /home/claude/munka/proba/jelenet.py "$@" 2>&1 | grep -v "GPU stall\|404\|accounts.google\|network sett\|Allowed domains\|Use the Read\|If a host\|agent-proxy"
