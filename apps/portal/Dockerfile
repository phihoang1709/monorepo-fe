# Multi-stage build for React Portal App
FROM node:20-alpine AS base

# Install pnpm
RUN npm install -g pnpm@latest

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/portal/package.json ./apps/portal/
COPY packages/ui/package.json ./packages/ui/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build the UI package first
RUN pnpm --filter @monorepo/ui build

# Build the portal app
RUN pnpm --filter portal build

# Production stage
FROM nginx:alpine AS production

# Copy built files
COPY --from=base /app/apps/portal/dist /usr/share/nginx/html

# Copy nginx configuration
COPY apps/portal/nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]