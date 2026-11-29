# Step 1: Lightweight Nginx image lein
FROM nginx:alpine

# Step 2: Nginx ke default folder ko khali karein
RUN rm -rf /usr/share/nginx/html/*

# Step 3: Apni HTML, CSS aur JS files ko Nginx folder mein copy karein
COPY . /usr/share/nginx/html/

# Step 4: Documentation ke liye batayein ki container port 80 use karega
EXPOSE 80


#  npx serve
#  python -m http.server 8000
#  // run directly in the browser without docker

#  docker build -t full-static-web .
#  docker run -d -p 8010:80 --name full-static-web full-static-web