# Optimized single-stage Alpine Dockerfile
FROM oven/bun:1.4.3-alpine AS runtime

WORKDIR /app

# Copy lock files and package files first for dependency caching
COPY package.json bun.lock ./
COPY app/package.json app/package.json
COPY server/package.json server/package.json

# Install dependencies with timeout/network retries and specific flags for container environments
RUN bun install --frozen-lockfile --no-save

# Copy source code
COPY . .

# Build the application
RUN bun run build

# Clean up dev dependencies to optimize final image size
# Since we use one alpine image, we prune node_modules by reinstalling production only dependencies
RUN rm -rf node_modules app/.output/server/node_modules \
    && bun install --production --frozen-lockfile --no-save

EXPOSE 3000 4000

CMD ["bun", "run", "start"]