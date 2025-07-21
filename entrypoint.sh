#!/bin/sh

set -e

wait_for_db() {
  echo "Checking DB connection..."
  while ! npx prisma db execute --url "$DATABASE_URL" --stdin < <(echo "SELECT 1") > /dev/null 2>&1; do
    echo "DB not available - waiting 5s..."
    sleep 5
  done
}

if [ "$NODE_ENV" = "development" ]; then
  echo "DEV Environment - automatic migration..."
  npx prisma migrate dev
else
  echo "PROD Environment - checking migrations..."
  wait_for_db
  
  MAX_RETRIES=3
  ATTEMPT=1
  while [ $ATTEMPT -le $MAX_RETRIES ]; do
    if npx prisma migrate deploy; then
      echo "Migration successfully aplied!"
      break
    else
      echo "Migration failed ($ATTEMPT/$MAX_RETRIES try)"
      if [ $ATTEMPT -eq $MAX_RETRIES ]; then
        echo "ERROR: Migration failed after $MAX_RETRIES tries. Starting app without migrations..."
        break
      fi
      sleep 5
      ATTEMPT=$((ATTEMPT + 1))
    fi
  done
fi

# if [ "$RUN_SEED" = "true" ]; then
#   npx prisma db seed
# fi

node dist/main.js