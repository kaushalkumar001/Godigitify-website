#!/bin/sh
set -e

# Update Nginx reverse proxy to forward traffic to Next.js on port 3000
if [ -f "/home/site/wwwroot/default.conf" ]; then
    cp /home/site/wwwroot/default.conf /etc/nginx/sites-available/default 2>/dev/null || true
    cp /home/site/wwwroot/default.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true
    nginx -s reload 2>/dev/null || service nginx reload 2>/dev/null || /etc/init.d/nginx reload 2>/dev/null || true
fi

# Launch Next.js standalone server on port 3000
export PORT=3000
export HOSTNAME=127.0.0.1
exec node /home/site/wwwroot/server.js
