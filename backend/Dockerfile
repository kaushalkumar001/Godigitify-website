# Multi-stage production Dockerfile for Godigitify NestJS Backend
FROM node:20-alpine AS builder

WORKDIR /app

RUN apk add --no-cache openssl python3 make g++

COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY prisma ./prisma/

RUN npm ci

# Generate Prisma Client
RUN npx prisma generate

# Copy source and compile NestJS application
COPY src ./src
RUN npm run build

# Stage 2: Minimal Production Runner
FROM node:20-alpine AS runner

WORKDIR /app

RUN apk add --no-cache openssl dumb-init

ENV NODE_ENV=production
ENV PORT=4000

COPY package*.json ./
COPY prisma ./prisma/

# Install production dependencies only
RUN npm ci --omit=dev --ignore-scripts
RUN npx prisma generate

# Copy compiled artifacts from builder
COPY --from=builder /app/dist ./dist

# Create unprivileged runtime user
RUN chown -R node:node /app

USER node

EXPOSE 4000

# Use dumb-init for proper PID 1 signal forwarding and graceful shutdown
ENTRYPOINT ["/usr/bin/dumb-init", "--"]

CMD ["sh", "-c", "(npx prisma db push --skip-generate >/dev/null 2>&1 || true) & if [ -f dist/src/main.js ]; then exec node dist/src/main.js; else exec node dist/main.js; fi"]
