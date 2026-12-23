#!/bin/bash
pkill -f 'php -d sendmail_path=/bin/true' ; sleep .3
cd /home/claude/kiszolgalo && PHP_CLI_SERVER_WORKERS=6 setsid nohup php -d sendmail_path=/bin/true -d opcache.enable=0 -S 127.0.0.1:8123 -t /home/claude/kiszolgalo > /tmp/php.out 2> /tmp/php.log < /dev/null &
disown -a
sleep 1
