from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

def convert_currency(amount, from_currency, to_currency):
    url = f"https://api.exchangerate-api.com/v4/latest/{from_currency}"
    response = requests.get(url).json()
    rate = response["rates"].get(to_currency, 1)
    return round(amount * rate, 2)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/convert", methods=["POST"])
def convert():
    data = request.json
    amount = float(data["amount"])
    from_currency = data["from"]
    to_currency = data["to"]
    converted_amount = convert_currency(amount, from_currency, to_currency)
    return jsonify({"converted_amount": converted_amount})

if __name__ == "__main__":
    app.run(debug=True)
