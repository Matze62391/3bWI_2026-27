import os
from flask import Flask

app = Flask(__name__)

APP_ENV = os.environ.get("APP_ENV", "Entwicklung")
DATA_FILE = "/app/data/counter.txt"
@app.route('/')
def index():
    os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)

    count = 0
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r") as f:
            count = int(f.read().strip() or 0)

    count += 1
    with open(DATA_FILE, "w") as f:
        f.write(str(count))

    return f"hallo <h1>Umgebung: {APP_ENV}</h1><p>Besucherzähler: {count}</p>"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)