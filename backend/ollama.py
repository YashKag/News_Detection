from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)

# Enable CORS for your React frontend (localhost:5173)
CORS(app, origins=["http://localhost:5173"])

# Optional: simple health check route
@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "OK"})

@app.route("/predict_ollama", methods=["POST", "OPTIONS"])
def predict_ollama():
    if request.method == "OPTIONS":
        response = app.make_default_options_response()
        response.headers["Access-Control-Allow-Origin"] = "http://localhost:5173"
        response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type"
        return response

    try:
        data = request.json
        text = data.get("text", "")
        print("✅ Received text from frontend:", text)

        prompt = f"""
            You are an AI fact checker.
            Check the following news: "{text}"
            Reply ONLY with a single word:
            - real
            - fake
            - uncertain

            Do not explain, do not add any text — only reply with real, fake, or uncertain.
            """



        payload = {
            "model": "phi3:latest",
            "prompt": prompt,
            "stream": False
        }
        print("🧪 Sending prompt to Ollama:", prompt)

        ollama_response = requests.post(
            "http://localhost:11434/api/generate", 
            json=payload
        )
        ollama_response.raise_for_status()
        ollama_result = ollama_response.json()

        generated_text = ollama_result.get("response", "").strip().lower()
        print("🤖 Ollama raw response:", generated_text)

        # Return exactly what the model generated if it is 'real' or 'fake'
        if "real" in generated_text:
            result = "real"
        elif "fake" in generated_text:
            result = "fake"
        else:
            result = "uncertain"



        print("✅ Final result to frontend:", result)
        return jsonify({"prediction": result})


    except Exception as e:
        print("🔥 Error:", e)
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    # Run backend on localhost:5000
    app.run(debug=True)
