# Discord Bot — TypeScript

A Discord bot built with **discord.js v14** and **TypeScript**, containerised with an optimised three-stage Docker image.

## Stack

| Tool | Version |
|------|---------|
| Node.js | 22-alpine |
| discord.js | 14.x |
| TypeScript | 5.x |
| Docker | three-stage build |

## Project Structure

```
discord-bot-typescript/
├── src/
│   └── bot.ts               # Bot entry point
├── package.json
├── tsconfig.json
├── Dockerfile               # Three-stage optimised image
├── docker-compose.yml
├── .dockerignore
└── .env.example
```

## Getting Started

1. **Copy the env file and fill in your credentials:**
   ```bash
   cp .env.example .env
   ```
   You need both `DISCORD_TOKEN` and `DISCORD_CLIENT_ID` (Application ID from the Discord Developer Portal).

2. **Build and run with Docker Compose:**
   ```bash
   docker compose up -d --build
   ```

3. **View logs:**
   ```bash
   docker compose logs -f
   ```

4. **Stop the bot:**
   ```bash
   docker compose down
   ```

## Local Development (without Docker)

```bash
npm install
cp .env.example .env    # fill in your credentials
npm run dev             # runs via ts-node (no build step)
```

## Building for Production (without Docker)

```bash
npm run build   # compiles src/ → dist/
npm start       # runs dist/bot.js
```

## Available Commands

| Command | Description |
|---------|-------------|
| `/ping` | Check bot latency |
| `/hello` | Greet the bot |

## Docker Optimisations

- **Three-stage build** — deps → compile → runtime, each stage discards what isn't needed
- **`node:22-alpine`** base — smallest viable Node image (~50 MB)
- **Layer caching** — `package.json` copied before source so dependency installs are cached unless manifests change
- **`npm prune --omit=dev`** — devDependencies (TypeScript, ts-node, @types) are stripped from the final image
- **Non-root user** — runs as `botuser` for security
- **`NODE_ENV=production`** — enables Node.js production optimisations
- **`.dockerignore`** — excludes `node_modules`, `dist`, and secrets from the build context
