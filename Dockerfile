# Image de production de Bella Sacs (Next.js 16 + Drizzle ORM)
FROM node:22-bookworm-slim

ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

# 1. Dépendances. Les devDependencies sont installées : elles servent au build et à drizzle-kit.
COPY package.json package-lock.json ./
RUN npm ci

# 2. Code source et build de production
COPY . .
RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000

# Au démarrage : création ou mise à jour des tables, puis lancement du serveur
CMD ["sh", "-c", "npx drizzle-kit push --config=drizzle.deploy.config.ts && npm start -- -H 0.0.0.0 -p 3000"]
