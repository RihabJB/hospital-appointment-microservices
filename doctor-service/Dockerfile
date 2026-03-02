# Use lightweight Node image
FROM node:18-alpine

# Create working directory
WORKDIR /app

# Copy dependency files first (for layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy source code
COPY . .

# Expose service port
EXPOSE 3001

# Healthcheck
HEALTHCHECK --interval=15s --timeout=3s --retries=3 \
 CMD wget -qO- http://localhost:3001/health || exit 1

# Start service
CMD ["node", "server.js"]