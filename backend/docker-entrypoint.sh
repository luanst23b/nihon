#!/bin/sh
set -e

echo "[Haru API] Running PostgreSQL migrations..."
npx prisma migrate deploy

COURSE_COUNT=$(node -e "const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient(); p.course.count().then((n) => { console.log(n); return p.\$disconnect(); }).catch((e) => { console.error(e); process.exit(1); });")

if [ "$COURSE_COUNT" = "0" ] && [ "${AUTO_SEED_EMPTY_DB:-true}" = "true" ]; then
  if [ -n "$SEED_ADMIN_PASSWORD" ] && [ -n "$SEED_STUDENT_PASSWORD" ]; then
    echo "[Haru API] Empty curriculum detected (0 courses). Running initial seed..."
    npx tsx prisma/seed.ts
  else
    echo "[Haru API] Empty curriculum detected, skipping seed because SEED_ADMIN_PASSWORD / SEED_STUDENT_PASSWORD are not set."
  fi
fi

echo "[Haru API] Starting NestJS server on port ${PORT:-3001}..."
exec node dist/src/main

