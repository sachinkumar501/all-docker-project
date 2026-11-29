# Stage 1: Build the React application
FROM node:22-alpine AS builder
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the source code and build
COPY . .
RUN npm run build

# Stage 2: Serve the built app with Nginx
FROM nginx:alpine

#working directory for multistage
WORKDIR /app 
COPY --from=builder /app/dist /app

# Copy built static files from the builder stage to Nginx
# Note: Change '/app/dist' to '/app/build' if using Create React App instead of Vite
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 and start Nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

# cd ..\10-react-vite\react\frontend
#  docker build -t react-app .
#  docker run -d -p 8010:80 --name react-app react-app
