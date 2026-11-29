from flask import Flask
app = Flask(__name__)

@app.route("/")
def home():
    return "Namaste! Mera Python App Docker me chal raha hai!"

if __name__ == "__main__":
    # 0.0.0.0 का मतलब है कि कंटेनर के बाहर से भी कोई इसे देख सके
    app.run(host="0.0.0.0", port=5000)