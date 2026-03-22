# ── Stage 1: install dependencies ────────────────────────────────────────────
FROM node:22-alpine AS deps

WORKDIR /app

# Copy only manifests first to leverage Docker layer cache
COPY package.json package-lock.json* ./

# Install all dependencies (including dev deps needed for build)
RUN npm ci --frozen-lockfile


# ── Stage 2: compile TypeScript and run tests ─────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY tsconfig.json ./
COPY vitest.config.ts ./
COPY src ./src
COPY test ./test

RUN npx tsc --build

# Run unit tests
RUN npm test -- --run


# ── Stage 3: production runtime ───────────────────────────────────────────────
FROM node:22-alpine AS runtime

# Security: run as non-root
RUN addgroup -S botgroup && adduser -S botuser -G botgroup

WORKDIR /app

# Copy only compiled output and production manifest
COPY package.json ./
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Remove dev dependencies before runtime
RUN npm prune --omit=dev

RUN chown -R botuser:botgroup /app
USER botuser

ENV NODE_ENV=production

CMD ["node", "dist/index.js"]
