# Use lightweight Node.js base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy only package files first for dependency caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all source files (env files will be ignored by .dockerignore)
COPY . .

# Expose backend port
EXPOSE 5001

# Start the server using local environment
CMD ["npm", "start"]
