FROM node:20-slim

# Install Chromium and minimal runtime dependencies for whatsapp-web.js
RUN apt-get update && apt-get install -y --no-install-recommends \
    chromium \
    ca-certificates \
    fonts-liberation \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libcairo2 \
    libcups2 \
    libdbus-1-3 \
    libdrm2 \
    libgbm1 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libpango-1.0-0 \
    libx11-6 \
    libxcb1 \
    libxcomposite1 \
    libxdamage1 \
    libxext6 \
    libxfixes3 \
    libxrandr2 \
    xdg-utils \
    && rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_SKIP_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
ENV HOME=/tmp

WORKDIR /app

COPY package*.json .npmrc .puppeteerrc.cjs ./
RUN npm ci --omit=dev

COPY src ./src
COPY public ./public
COPY assets ./assets
COPY .env.example ./.env.example
COPY menu-data.js ./menu-data.js

# Ensure runtime directories are writable when running as non-root UID 1000 (e.g. Hugging Face Spaces)
RUN mkdir -p /app/data /app/.wwebjs_auth /app/.wwebjs_cache && \
    chmod -R 777 /app/data /app/.wwebjs_auth /app/.wwebjs_cache

EXPOSE 3000

CMD ["node", "src/server.js"]
