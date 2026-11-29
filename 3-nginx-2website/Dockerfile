FROM nginx:latest

# 1. पहले सही जगह पर दोनों फ़ोल्डर बनाएँ (-p से पैरेंट फ़ोल्डर भी सुरक्षित रहते हैं)
RUN mkdir -p /usr/share/nginx/html/myweb1 /usr/share/nginx/html/myweb2

# 2. अब अपनी फाइलें कॉपी करें
COPY nginx.conf /etc/nginx/nginx.conf
COPY index1.html /usr/share/nginx/html/myweb1/
COPY index2.html /usr/share/nginx/html/myweb2/

RUN nginx -t
EXPOSE 80 81


#     docker build -t nginx-2website .
#     docker run -d -p 8010:8080 -p 8020:8090 --name nginx-2website nginx-2website 