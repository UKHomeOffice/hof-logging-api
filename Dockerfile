FROM quay.io/ukhomeofficedigital/hof-nodejs:20.19.0-alpine3.21-v2@sha256:ab9686c7cf77bab94ab32c1c0e262b2a5242c2cbff61b0bbb3f62610b4f2e706
USER root

# Switch to UK Alpine mirrors, update package index and upgrade all installed packages
RUN echo "http://uk.alpinelinux.org/alpine/v3.21/main" > /etc/apk/repositories ; \
    echo "http://uk.alpinelinux.org/alpine/v3.21/community" >> /etc/apk/repositories ; \
    apk update && apk upgrade --no-cache

# Setup nodejs group & nodejs user
RUN addgroup --system nodejs --gid 998 && \
    adduser --system nodejs --uid 999 --home /app/ && \
    chown -R 999:998 /app/

WORKDIR /app

# Copy package.json and yarn.lock for better layer caching
COPY --chown=999:998 package.json yarn.lock ./

# Set npm/yarn configurations for Alpine builds and Parcel compatibility
RUN yarn config set network-timeout 300000 && \
    yarn config set cache-folder /tmp/yarn-cache && \
    yarn config set target_platform linux && \
    yarn config set target_arch x64 && \
    yarn config set target_libc musl

ENV NODE_ENV=production

# Install dependencies with proper platform handling
RUN set -e && \
    echo "Starting yarn install..." && \
    yarn install --frozen-lockfile --production=false --verbose --network-timeout 300000 && \
    echo "Yarn install completed successfully"

# Copy the rest of the application files
COPY --chown=999:998 . /app

# Run postinstall if needed (only if script exists)
RUN if yarn run --silent --json 2>/dev/null | grep -q '"postinstall"'; then \
        yarn run postinstall; \
    else \
        echo "No postinstall script found, skipping..."; \
    fi

# Switch to non-root user for security
USER 999

HEALTHCHECK --interval=5m --timeout=3s \
    CMD curl --fail http://localhost:8080 || exit 1

# Expose port 8080 for the service
EXPOSE 8080

# Start the app
CMD ["node", "server.js"]
