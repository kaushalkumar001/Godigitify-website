# Multi-stage Dockerfile for Godigitify NestJS Backend
FROM node:20-alpine AS builder

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache openssl python3 make g++

# Copy package files and install dependencies
COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY prisma ./prisma/

RUN npm install

# Generate Prisma Client
RUN npx prisma generate

# Copy source code and build
COPY src ./src
RUN npm run build

# Stage 2: Production runner
FROM node:20-alpine AS runner

WORKDIR /app

RUN apk add --no-cache openssl

ENV NODE_ENV=production
ENV PORT=4000

COPY package*.json ./
COPY prisma ./prisma/

# Install only production dependencies
RUN npm install --omit=dev --ignore-scripts
RUN npx prisma generate

# Copy compiled files from builder
COPY --from=builder /app/dist ./dist

# Create database directory if using SQLite default
RUN mkdir -p /app/prisma

EXPOSE 4000

CMD ["sh", "-c", "npx prisma db push && node dist/main"]

