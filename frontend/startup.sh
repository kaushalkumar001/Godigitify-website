#!/bin/sh

echo "=== Frontend Startup Initialization ==="

# Clean up legacy Oryx build files that cause slow tar extraction
rm -f /home/site/wwwroot/oryx-manifest.toml /home/site/wwwroot/node_modules.tar.zst 2>/dev/null || true

# Apply Nginx reverse proxy configuration (port 8080 -> internal Next.js port 3005)
echo "Configuring Nginx reverse proxy (port 8080 -> internal Next.js port 3005)..."
if [ -f "/home/site/wwwroot/default.conf" ]; then
    mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null || true

    # Remove existing default configs to prevent port/server_name conflicts
    rm -f /etc/nginx/sites-enabled/default /etc/nginx/conf.d/default.conf 2>/dev/null || true

    cp -f /home/site/wwwroot/default.conf /etc/nginx/sites-available/default 2>/dev/null || true
    cp -f /home/site/wwwroot/default.conf /etc/nginx/sites-enabled/default 2>/dev/null || true
    cp -f /home/site/wwwroot/default.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true

    # Test and reload or restart Nginx
    if nginx -t 2>/dev/null; then
        nginx -s reload 2>/dev/null || service nginx reload 2>/dev/null || /etc/init.d/nginx reload 2>/dev/null || true
        echo "Nginx reverse proxy applied and reloaded successfully."
    else
        echo "Reloading Nginx service..."
        service nginx restart 2>/dev/null || /etc/init.d/nginx restart 2>/dev/null || nginx 2>/dev/null || true
    fi
fi

# Ensure internal port 3005 is not blocked by any lingering process
echo "Ensuring internal port 3005 is free..."
fuser -k 3005/tcp 2>/dev/null || true
lsof -ti:3005 2>/dev/null | xargs kill -9 2>/dev/null || true
pkill -9 -f "server.js" 2>/dev/null || true

# Terminate any stray node processes from prior container instances
for pid in $(pidof node 2>/dev/null); do
    if [ "$pid" != "$$" ]; then
        kill -9 "$pid" 2>/dev/null || true
    fi
done
sleep 1

# Launch Next.js standalone server on internal port 3005
echo "Starting Next.js standalone server on 0.0.0.0:3005..."
export PORT=3005
export HOSTNAME=0.0.0.0
exec node /home/site/wwwroot/server.js

