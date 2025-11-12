# Mobile App Dockerfile for development with Expo

FROM node:18-alpine

# Install Expo CLI globally
RUN npm install -g expo-cli

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application files
COPY . .

# Expose Expo ports
# 19000 - Expo DevTools
# 19001 - Expo DevTools (alternate)
# 19002 - Expo DevTools (alternate)
EXPOSE 19000 19001 19002

# Set environment variable for Expo
ENV EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0

# Start Expo
CMD ["npx", "expo", "start", "--tunnel"]

