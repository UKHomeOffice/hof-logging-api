# -----------------------------
# Stage 1: Builder
# -----------------------------
FROM quay.io/ukhomeofficedigital/hof-nodejs:24.22.3_5-alpine@sha256:1bae6ccb2ff61d4fccb5f5d4e32262ba04b5ed594d0f450eab5f58e329e14ebf AS builder

USER root
WORKDIR /app

COPY package.json yarn.lock ./

ENV NODE_ENV=production

RUN yarn config set network-timeout 300000 && \
    yarn install --frozen-lockfile --production

COPY . /app

# -----------------------------
# Stage 2: Runtime
# -----------------------------
FROM quay.io/ukhomeofficedigital/hof-nodejs:24.22.3_5-alpine@sha256:1bae6ccb2ff61d4fccb5f5d4e32262ba04b5ed594d0f450eab5f58e329e14ebf

USER root

RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx && \
    addgroup --system nodejs --gid 998 && \
    adduser --system nodejs --uid 999 --home /app/ && \
    chown -R 999:998 /app/

WORKDIR /app

COPY --from=builder --chown=999:998 /app/ /app/

ENV NODE_ENV=production

USER 999

HEALTHCHECK --interval=5m --timeout=3s \
    CMD curl --fail http://localhost:8081/health || exit 1

EXPOSE 8081

CMD ["node", "server.js"]
