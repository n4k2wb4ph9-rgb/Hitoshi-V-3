FROM node:22-slim AS builder

WORKDIR /app

COPY package.json tsconfig.base.json tsconfig.json ./
COPY packages/ui/package.json ./packages/ui/package.json
COPY packages/web/package.json ./packages/web/package.json

RUN npm install --include=dev

COPY packages/ui ./packages/ui
COPY packages/web ./packages/web
COPY packages/core/src/utils ./packages/core/src/utils
COPY packages/frontend/public ./packages/frontend/public

RUN npm run build

FROM node:22-slim AS runtime

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/package.json ./
COPY --from=builder /app/packages/web/serve.mjs ./packages/web/serve.mjs
COPY --from=builder /app/packages/web/dist-standalone ./packages/web/dist-standalone

EXPOSE 3000

CMD ["npm", "start"]