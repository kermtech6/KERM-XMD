FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg imagemagick webp git ca-certificates python3 make g++ libcairo2 libpango-1.0-0 libpangocairo-1.0-0 libjpeg62-turbo libgif7 librsvg2-2 && rm -rf /var/lib/apt/lists/*
# Transitive git deps (e.g. Baileys libsignal-node) resolve to ssh://git@github.com/... ;
# rewrite to public HTTPS so npm install needs no ssh in the slim image.
RUN git config --global url."https://github.com/".insteadOf "ssh://git@github.com/" \
 && git config --global --add url."https://github.com/".insteadOf "git@github.com:"
WORKDIR /app
COPY package.json patch-baileys.js ./
RUN npm install --legacy-peer-deps
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
