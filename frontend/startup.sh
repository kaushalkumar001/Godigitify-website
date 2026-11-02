#!/bin/sh
set -e

echo "Starting Next.js application on port ${PORT:-3005}..."
export PORT="${PORT:-3005}"
export HOSTNAME="0.0.0.0"

# Apply custom Nginx configuration if Nginx is installed in the container
if [ -f "/home/site/wwwroot/default.conf" ] && which nginx >/dev/null 2>&1; then
    echo "Applying Nginx reverse proxy configuration..."
    mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null || true
    cp /home/site/wwwroot/default.conf /etc/nginx/sites-available/default 2>/dev/null || true
    cp /home/site/wwwroot/default.conf /etc/nginx/sites-enabled/default 2>/dev/null || true
    cp /home/site/wwwroot/default.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true
    nginx -s reload 2>/dev/null || service nginx reload 2>/dev/null || /etc/init.d/nginx reload 2>/dev/null || nginx 2>/dev/null || true
fi

echo "Executing Next.js standalone server on 0.0.0.0:$PORT..."
exec node /home/site/wwwroot/server.js

