#!/bin/sh

echo "Configuring Nginx reverse proxy to Next.js on port 3005..."
if [ -f "/home/site/wwwroot/default.conf" ]; then
    mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null || true
    cp -f /home/site/wwwroot/default.conf /etc/nginx/sites-available/default 2>/dev/null || true
    cp -f /home/site/wwwroot/default.conf /etc/nginx/sites-enabled/default 2>/dev/null || true
    cp -f /home/site/wwwroot/default.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true
    service nginx reload 2>/dev/null || nginx -s reload 2>/dev/null || /etc/init.d/nginx reload 2>/dev/null || true
    echo "Nginx reverse proxy applied."
fi

echo "Freeing port 3005 from any lingering background processes..."
lsof -ti:3005 2>/dev/null | xargs kill -9 2>/dev/null || true
pkill -9 -f "server.js" 2>/dev/null || true
sleep 1

echo "Starting Next.js standalone server on port 3005..."
export PORT=3005
export HOSTNAME=0.0.0.0
exec node /home/site/wwwroot/server.js

