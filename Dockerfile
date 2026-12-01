# Optimized single-stage Alpine Dockerfile
FROM oven/bun:1.4.3-alpine AS runtime

WORKDIR /app

# Copy lock files and package files first for dependency caching
COPY package.json bun.lock ./
COPY app/package.json app/package.json
COPY server/package.json server/package.json

# Install all dependencies (including dev dependencies needed for build)
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Build the application
RUN bun run build

# Clean up dev dependencies to optimize final image size
RUN rm -rf node_modules app/.output/server/node_modules \
    && bun install --production --frozen-lockfile

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

EXPOSE 3000 4000

# Production: use bun start directly (no dotenv-cli needed)
# Pass required environment variables at runtime:
#   docker run -e DATABASE_URL="..." -e REDIS_URL="..." -p 3000:3000 -p 4000:4000 <image>
CMD ["bun", "start"]