# Practical 11: Multi-stage Frontend Dockerfile
# Stage 1: Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package manifests
COPY package*.json ./

# Install dependencies needed for build
RUN npm install

# Copy frontend source code
COPY . .

# Build the React production bundle
RUN npm run build

# Stage 2: Production Preview Runtime Stage
FROM node:20-alpine

WORKDIR /app

# Copy package manifests and install dependencies needed to serve preview
COPY package*.json ./
RUN npm install

# Copy built production assets and configuration from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/vite.config.js ./vite.config.js

# Expose frontend port
EXPOSE 5173

# Serve production build using Vite preview bound to all interfaces
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
