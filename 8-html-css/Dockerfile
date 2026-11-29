# Nginx ka lightweight web server base image
FROM nginx:alpine

# Nginx ke default folder ko pehle saaf karein (optional, safe practice)
RUN rm -rf /usr/share/nginx/html/*

# Current folder ki saari files (index.html aur style.css) ko container mein copy karein
COPY . /usr/share/nginx/html/

#  npx serve
#  python -m http.server 8000
#  // run directly in the browser without docker

#  docker build -t static-web-style .
#  docker run -d -p 8080:80 --name static-web-style static-web-style