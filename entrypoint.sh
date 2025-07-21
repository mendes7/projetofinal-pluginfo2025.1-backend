#!/bin/sh

set -e

if [ -z "$DATABASE_URL" ]; then
  echo "ERROR: DATABASE_URL environment variable is not set"
  exit 1
fi

wait_for_db() {
  echo "Checking DB connection to ${DATABASE_URL%%@*}"
  local MAX_TRIES=10
  local COUNT=0

  while [ $COUNT -lt $MAX_TRIES ]; do
    if npx prisma db execute --url "$DATABASE_URL" --stdin < <(echo "SELECT 1") > /dev/null 2>&1; then
      echo "Database connection established"
      return 0
    fi
    echo "DB not available (attempt $((COUNT+1))/$MAX_TRIES) - waiting 5s..."
    sleep 5
    COUNT=$((COUNT+1))
  done

  echo "ERROR: Could not connect to database after $MAX_TRIES attempts"
  return 1
}

run_migrations() {
  echo "Running migrations..."
  local MAX_RETRIES=3
  local ATTEMPT=1

  while [ $ATTEMPT -le $MAX_RETRIES ]; do
    if npx prisma migrate deploy; then
      echo "Migrations applied successfully"
      return 0
    fi

    echo "Migration failed (attempt $ATTEMPT/$MAX_RETRIES)"
    if [ $ATTEMPT -eq $MAX_RETRIES ]; then
      echo "ERROR: Migration failed after $MAX_RETRIES attempts"
      return 1
    fi

    sleep 5
    ATTEMPT=$((ATTEMPT+1))
  done
}

if [ "$NODE_ENV" = "development" ]; then
  echo "DEV Environment - automatic migration"
  npx prisma migrate dev
else
  echo "PROD Environment - initializing..."

  if ! wait_for_db; then
    echo "WARNING: Proceeding without database connection!"
  else
    if ! run_migrations; then
      echo "WARNING: Proceeding with failed migrations!"
    fi
  fi
fi

# Seed (opcional - descomente se necessário)
# if [ "$RUN_SEED" = "true" ] && [ "$NODE_ENV" != "production" ]; then
#   echo "Running seeds..."
#   npx prisma db seed
# fi

echo "Starting application..."
exec node dist/main.js