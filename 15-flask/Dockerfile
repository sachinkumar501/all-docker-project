# 1. बेस इमेज: एक हल्का Linux जिसमें Python 3.12 पहले से इंस्टॉल है
FROM python:3.12-slim

# 2. कंटेनर के अंदर काम करने के लिए फोल्डर बनाएं और उसमें जाएं
WORKDIR /app

# 3. पहले सिर्फ पैकेज लिस्ट कॉपी करें और इंस्टॉल करें (इससे अगली बार बिल्ड तेज होता है)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 4. अब अपना बाकी सारा Python कोड कंटेनर में कॉपी करें
COPY . .

# 5. बताएं कि ऐप पोर्ट 5000 पर चलेगा
EXPOSE 5000

# 6. कंटेनर चालू होते ही कौन सी कमांड चलानी है
CMD ["python", "app.py"]

# docker build -t flask-app .
# docker run -d -p 5000:5000 --name flask-app flask-app