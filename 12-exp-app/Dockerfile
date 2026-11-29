# 1. Node.js ka ek halka version base ke taur par lein
FROM node:18-alpine

# 2. Container ke andar kaam karne ke liye folder set karein
WORKDIR /app

# 3. Pehle package.json files copy karein
COPY package*.json ./

# 4. Zaroori libraries (Express) install karein
RUN npm install

# 5. Apna baaki saara code container ke andar copy karein
COPY . .

# 6. App jis port par chalega, usse batayein
EXPOSE 3000

# 7. App start karne ki command
CMD ["node", "index.js"]

#  docker build -t exp-app .
#  docker run -d -p 3000:3000 --name exp-app exp-app

# kewal index.js file likhna
# npm init -y
# npm install express
# node index.js