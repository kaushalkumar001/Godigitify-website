#!/bin/sh

echo "=== [GoDigitify] Frontend Startup Initialization ==="

# Clean up legacy Oryx build files that cause slow tar extraction
rm -f /home/site/wwwroot/oryx-manifest.toml /home/site/wwwroot/node_modules.tar.zst 2>/dev/null || true

# Wait up to 30s for deployment zip extraction to finish
MAX_WAIT=30
WAITED=0
while [ ! -f "/home/site/wwwroot/server.js" ] && [ $WAITED -lt $MAX_WAIT ]; do
    echo "Waiting for /home/site/wwwroot/server.js to be extracted... ($WAITED/$MAX_WAIT)"
    sleep 2
    WAITED=$((WAITED + 2))
done

# Apply Nginx reverse proxy configuration (port 8080 -> internal Next.js port 3005)
echo "Configuring Nginx reverse proxy (port 8080 -> internal Next.js port 3005)..."
if [ -f "/home/site/wwwroot/default.conf" ]; then
    # Clean previous site configurations to prevent duplicate listen 8080 conflicts
    rm -f /etc/nginx/sites-enabled/* /etc/nginx/conf.d/* 2>/dev/null || true
    mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null || true

    if [ -d "/etc/nginx/sites-enabled" ]; then
        cp -f /home/site/wwwroot/default.conf /etc/nginx/sites-available/default 2>/dev/null || true
        cp -f /home/site/wwwroot/default.conf /etc/nginx/sites-enabled/default 2>/dev/null || true
    else
        cp -f /home/site/wwwroot/default.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true
    fi

    # Validate configuration and reload Nginx
    if nginx -t; then
        echo "Nginx syntax test passed. Reloading Nginx service..."
        pkill -HUP -f "nginx: master" 2>/dev/null || true
        nginx -s reload 2>/dev/null || true
        service nginx reload 2>/dev/null || /etc/init.d/nginx reload 2>/dev/null || true
        echo "Nginx reverse proxy successfully reloaded."
    else
        echo "Warning: nginx -t failed. Attempting service restart..."
        service nginx restart 2>/dev/null || /etc/init.d/nginx restart 2>/dev/null || nginx 2>/dev/null || true
    fi
fi

# Ensure Nginx is running
if ! pgrep -f nginx >/dev/null 2>&1; then
    echo "Nginx not currently running; starting Nginx service..."
    nginx 2>/dev/null || service nginx start 2>/dev/null || /etc/init.d/nginx start 2>/dev/null || true
fi

# Ensure internal port 3005 is free from lingering background processes
echo "Ensuring internal port 3005 is free..."
fuser -k 3005/tcp 2>/dev/null || true
lsof -ti:3005 2>/dev/null | xargs kill -9 2>/dev/null || true
pkill -9 -f "server.js" 2>/dev/null || true
sleep 1

# Launch Next.js standalone server on internal port 3005
echo "Launching Next.js standalone server on 0.0.0.0:3005..."
cd /home/site/wwwroot
export PORT=3005
export HOSTNAME=0.0.0.0
export NODE_ENV=production
exec node server.js
