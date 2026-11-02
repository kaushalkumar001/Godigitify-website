#!/bin/sh
set -e

echo "Applying custom Nginx reverse proxy configuration..."
if [ -f "/home/site/wwwroot/default.conf" ]; then
    cp /home/site/wwwroot/default.conf /etc/nginx/sites-available/default 2>/dev/null || true
    cp /home/site/wwwroot/default.conf /etc/nginx/sites-enabled/default 2>/dev/null || true
    cp /home/site/wwwroot/default.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true
    nginx -s reload 2>/dev/null || service nginx reload 2>/dev/null || /etc/init.d/nginx reload 2>/dev/null || true
fi

echo "Starting Next.js on port 3005..."
export PORT=3005
export HOSTNAME=0.0.0.0
exec node /home/site/wwwroot/server.js

