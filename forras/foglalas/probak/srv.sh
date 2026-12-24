#!/bin/bash
# KISZ=2: második kiszolgáló (8124), külön adatbázissal
K=/home/claude/kiszolgalo$KISZ; P=$([ -n "$KISZ" ] && echo 8124 || echo 8123)
pkill -f "127.0.0.1:$P -t" ; sleep .3
cd $K && PHP_CLI_SERVER_WORKERS=6 setsid nohup php -d sendmail_path=/bin/true -d opcache.enable=0 -S 127.0.0.1:$P -t $K > /tmp/php$P.out 2> /tmp/php$P.log < /dev/null &
disown -a
sleep 1
