# Use Node.js for React build
FROM node:18

# Set working directory
WORKDIR /app

# Install dependencies
COPY package.json ./
RUN npm install

# Copy React source code
COPY . .

# Expose React port
EXPOSE 3000

# Start React app
#CMD ["npm", "start"]

CMD ["npm", "start", "--", "--host", "0.0.0.0"]

