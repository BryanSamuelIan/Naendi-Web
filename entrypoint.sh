#!/bin/sh
set -e

TARGET=/var/www/html

echo "============================================"
echo "   Naendi Docker Entrypoint Starting..."
echo "============================================"

# ── Step 1: Create a fresh Laravel project if not already done ──
if [ ! -f "$TARGET/artisan" ]; then
    echo "--> Creating fresh Laravel 11 project (this may take a minute)..."
    composer create-project laravel/laravel "$TARGET" --prefer-dist --no-interaction 2>&1
    echo "--> Laravel project created successfully."
else
    echo "--> Laravel project already exists, skipping creation."
fi

# ── Step 2: Apply our custom overlay files ──
echo "--> Applying Naendi custom overlay files..."
cp -rT /app/overlay/ "$TARGET/"
echo "--> Overlay applied."

# ── Step 3: Create SQLite database file (needed even if unused) ──
touch /tmp/database.sqlite
chmod 777 /tmp/database.sqlite

# ── Step 4: Fix file permissions ──
chown -R www-data:www-data "$TARGET/storage" "$TARGET/bootstrap/cache" 2>/dev/null || true
chmod -R 775 "$TARGET/storage" "$TARGET/bootstrap/cache" 2>/dev/null || true

# ── Step 5: Generate application key if missing ──
cd "$TARGET"
if ! grep -q "^APP_KEY=base64:" .env 2>/dev/null; then
    echo "--> Generating application key..."
    php artisan key:generate --force
else
    echo "--> App key already set."
fi

# ── Step 6: Clear caches so overlay changes take effect ──
echo "--> Clearing caches..."
php artisan config:clear 2>/dev/null || true
php artisan view:clear  2>/dev/null || true
php artisan cache:clear 2>/dev/null || true

echo "============================================"
echo "   Naendi is ready! Starting PHP-FPM..."
echo "============================================"

exec php-fpm
