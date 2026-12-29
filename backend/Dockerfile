# Stage 1: Install all dependencies & generate Prisma Client
FROM node:22-alpine AS deps
WORKDIR /app
RUN apk add --no-cache openssl
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci && npx prisma generate

# Stage 2: Build NestJS application
FROM deps AS builder
WORKDIR /app
COPY tsconfig*.json nest-cli.json ./
COPY src ./src
RUN npm run build

# Stage 3: Production dependencies (keep prisma CLI + tsx for migrate deploy & initial seed)
FROM node:22-alpine AS prod-deps
WORKDIR /app
RUN apk add --no-cache openssl
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci --omit=dev && npm install --no-save prisma@^6.19.3 tsx@^4.23.15 && npx prisma generate && npm cache clean --force

# Stage 4: Minimal non-root runtime
FROM node:22-alpine AS runner
WORKDIR /app
RUN apk add --no-cache openssl

ENV NODE_ENV=production
ENV PORT=3001

COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY docker-entrypoint.sh ./docker-entrypoint.sh

RUN sed -i 's/\r$//' /app/docker-entrypoint.sh && chmod +x /app/docker-entrypoint.sh && mkdir -p /app/uploads && chown -R node:node /app
USER node

EXPOSE 3001
ENTRYPOINT ["./docker-entrypoint.sh"]
