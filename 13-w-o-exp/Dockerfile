FROM node:18-alpine

WORKDIR /app

# Seedha code copy karein
COPY index.js .

EXPOSE 3000

CMD ["node", "index.js"]

#   docker build -t node-w-o-exp .

#   docker run -d -p 3000:3000 --name node-w-o-exp node-w-o-exp

# node without express (express vs http module)