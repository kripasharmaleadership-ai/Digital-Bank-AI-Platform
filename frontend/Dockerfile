FROM cgr.dev/chainguard/node:latest-dev AS builder

WORKDIR /app
COPY frontend/package.json frontend/tsconfig.json frontend/tsconfig.app.json frontend/tsconfig.node.json frontend/vite.config.ts frontend/vitest.config.ts frontend/index.html frontend/.prettierrc frontend/eslint.config.js ./
COPY frontend/src ./src
RUN npm install
RUN npm run build

FROM cgr.dev/chainguard/nginx:latest AS runtime

COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
