# Frontend Dockerfile

# Build stage
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Production environment configuration
ENV VITE_API_URL=""
ENV VITE_WS_URL="/ws"

# Build React application
RUN npm run build

# Runtime stage
FROM nginx:alpine

# Copy production build
COPY --from=build /app/dist /usr/share/nginx/html

# Configure reverse proxy
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose Render port
EXPOSE 10000

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]