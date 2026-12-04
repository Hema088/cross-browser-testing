FROM mcr.microsoft.com/playwright:v1.65.2-noble

WORKDIR /app

RUN apt-get update && apt-get install -y python3 \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm ci

COPY . .

CMD ["npx", "playwright", "test"]
