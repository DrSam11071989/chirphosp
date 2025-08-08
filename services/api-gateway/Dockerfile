# API Gateway - Multi-stage Production Dockerfile
# Optimized for security, size, and performance

# ============================================================================
# Build Stage
# ============================================================================
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Install build dependencies
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    git

# Copy package files
COPY package*.json ./
COPY tsconfig.json ./

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY src/ ./src/

# Build TypeScript
RUN npm run build

# ============================================================================
# Production Stage
# ============================================================================
FROM node:18-alpine AS production

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S api-gateway -u 1001

# Set working directory
WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm ci --only=production --ignore-scripts && \
    npm cache clean --force && \
    rm -rf /tmp/*

# Copy built application from builder stage
COPY --from=builder --chown=api-gateway:nodejs /app/dist ./dist

# Copy health check script
COPY --chown=api-gateway:nodejs scripts/healthcheck.js ./scripts/

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000
ENV LOG_LEVEL=info

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node scripts/healthcheck.js

# Switch to non-root user
USER api-gateway

# Start the application
CMD ["node", "dist/index.js"]

# ============================================================================
# Development Stage (for development environments)
# ============================================================================
FROM node:18-alpine AS development

WORKDIR /app

# Install all dependencies including dev dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Expose port and start development server
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ============================================================================
# Testing Stage
# ============================================================================
FROM development AS testing

# Install testing dependencies
RUN npm ci

# Copy test files
COPY tests/ ./tests/

# Run tests
CMD ["npm", "test"]

# ============================================================================
# Labels and Metadata
# ============================================================================
LABEL maintainer="Chirp Platform Team <tech@chirp-platform.com>"
LABEL version="1.0.0"
LABEL description="API Gateway for Club & Hospitality Intelligence Platform"
LABEL org.opencontainers.image.title="Chirp API Gateway"
LABEL org.opencontainers.image.description="Enterprise-grade API Gateway with authentication, rate limiting, and monitoring"
LABEL org.opencontainers.image.vendor="Chirp Platform"
LABEL org.opencontainers.image.version="1.0.0"
LABEL org.opencontainers.image.created="2024-01-01"
LABEL org.opencontainers.image.source="https://github.com/chirp-platform/api-gateway"
LABEL org.opencontainers.image.licenses="MIT"
