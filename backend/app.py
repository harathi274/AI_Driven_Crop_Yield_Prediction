"""
Flask REST API for AI-Driven Crop Yield Prediction
Routes:
  POST /api/predict      - Predict crop yield
  POST /api/chatbot      - Multilingual farming chatbot
  GET  /api/history      - Get prediction history
  GET  /api/analytics    - Get data analytics
  POST /api/upload-image - Upload crop/disease image
  GET  /api/plots/<fn>   - Serve plot images
"""

import os
import json
import sqlite3
import hashlib
import joblib


import numpy as np
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS


from chatbot import get_chatbot_response

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "models")
PLOTS_DIR = os.path.join(BASE_DIR, "static", "plots")
UPLOADS_DIR = os.path.join(BASE_DIR, "static", "uploads")
DB_PATH = os.path.join(BASE_DIR, "history.db")

os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(PLOTS_DIR, exist_ok=True)
os.makedirs(UPLOADS_DIR, exist_ok=True)

app = Flask(__name__)
CORS(app)

model = None
model_metadata = None
feature_cols = []


def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS predictions (

            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            user_id INTEGER,
            crop_type TEXT,
            region TEXT,

            n REAL, p REAL, k REAL,
            temperature REAL, humidity REAL, rainfall REAL,
            ph REAL, soil_moisture REAL,
            sunlight_hours REAL, ndvi REAL,
            predicted_yield REAL,
            model_used TEXT,
            unit TEXT DEFAULT 'kg_per_hectare'
        )

    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS chat_history (

            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            user_message TEXT,
            bot_response TEXT,
            language TEXT,
            intent TEXT
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT UNIQUE NOT NULL,
            state TEXT,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def load_model():
    global model, model_metadata, feature_cols
    model_path = os.path.join(MODEL_DIR, "crop_model.pkl")
    metadata_path = os.path.join(MODEL_DIR, "model_metadata.json")
    
    if os.path.exists(model_path):
        try:
            model_data = joblib.load(model_path)
            if isinstance(model_data, dict):
                model = model_data.get("model")
            else:
                model = model_data
            print("Model loaded successfully")
        except Exception as e:
            print(f"Error loading model: {e}")
            model = None
    else:
        print("Model not found, using fallback predictions")
        model = None
    
    if os.path.exists(metadata_path):
        try:
            with open(metadata_path, "r") as f:
                model_metadata = json.load(f)
                feature_cols = model_metadata.get("features", [])
        except Exception as e:
            print(f"Error loading metadata: {e}")
            feature_cols = ["n","p","k","temperature","humidity","rainfall","ph","soil_moisture","sunlight_hours","ndvi"]
    else:
        feature_cols = ["n","p","k","temperature","humidity","rainfall","ph","soil_moisture","sunlight_hours","ndvi"]


def fallback_prediction(input_data):
    n = input_data.get("n", 0) or 0
    p = input_data.get("p", 0) or 0
    k = input_data.get("k", 0) or 0
    temp = input_data.get("temperature", 25) or 25
    humidity = input_data.get("humidity", 60) or 60
    rainfall = input_data.get("rainfall", 800) or 800
    ph = input_data.get("ph", 6.5) or 6.5
    moisture = input_data.get("soil_moisture", 30) or 30
    sunlight = input_data.get("sunlight_hours", 7) or 7
    ndvi = input_data.get("ndvi", 0.6) or 0.6
    
    base = 2000
    nutrient = 1 + (n + p + k) / 300
    temp_f = max(0.5, 1 - abs(temp - 25) / 30)
    humidity_f = max(0.5, 1 - abs(humidity - 65) / 100)
    rain_f = min(2.0, rainfall / 800)
    ph_f = max(0.5, 1 - abs(ph - 6.5) / 4)
    moisture_f = min(1.5, moisture / 30)
    sun_f = min(1.3, sunlight / 7)
    ndvi_f = min(1.5, ndvi / 0.5)
    
    predicted = base * nutrient * temp_f * humidity_f * rain_f * ph_f * moisture_f * sun_f * ndvi_f
    noise = np.random.normal(0, predicted * 0.05)
    return round(max(500, predicted + noise), 2)


def make_prediction(input_data):
    if model is not None:
        try:
            features = [float(input_data.get(col, 0) or 0) for col in feature_cols]
            X = np.array(features).reshape(1, -1)
            pred = model.predict(X)[0]
            return float(pred), model_metadata.get("best_model", "trained_model")
        except Exception as e:
            print(f"Model prediction error: {e}")
            return fallback_prediction(input_data), "fallback"
    return fallback_prediction(input_data), "fallback"


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "ok",
        "model_loaded": model is not None,
        "model_name": model_metadata.get("best_model", "none") if model_metadata else "none",
        "features": feature_cols,
        "timestamp": datetime.now().isoformat()
    })


@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json() or {}
        user_id = data.get("user_id", None)
        input_data = {
            "crop_type": data.get("crop_type", "Unknown"),
            "region": data.get("region", "Unknown"),
            "n": data.get("n", 0),
            "p": data.get("p", 0),
            "k": data.get("k", 0),
            "temperature": data.get("temperature", 25),
            "humidity": data.get("humidity", 60),
            "rainfall": data.get("rainfall", 800),
            "ph": data.get("ph", 6.5),
            "soil_moisture": data.get("soil_moisture", 30),
            "sunlight_hours": data.get("sunlight_hours", 7),
            "ndvi": data.get("ndvi", 0.6)
        }
        
        predicted_yield, model_used = make_prediction(input_data)
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO predictions 
            (timestamp, user_id, crop_type, region, n, p, k, temperature, humidity, rainfall, ph, soil_moisture, sunlight_hours, ndvi, predicted_yield, model_used)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            datetime.now().isoformat(),
            user_id,
            input_data["crop_type"], input_data["region"],
            input_data["n"], input_data["p"], input_data["k"],
            input_data["temperature"], input_data["humidity"], input_data["rainfall"],
            input_data["ph"], input_data["soil_moisture"],
            input_data["sunlight_hours"], input_data["ndvi"],
            predicted_yield, model_used
        ))
        prediction_id = cursor.lastrowid
        conn.commit()
        conn.close()
        
        return jsonify({
            "success": True,
            "prediction_id": prediction_id,
            "predicted_yield": predicted_yield,
            "unit": "kg_per_hectare",
            "model_used": model_used,
            "input_data": input_data,
            "timestamp": datetime.now().isoformat()
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/chatbot", methods=["POST"])
def chatbot():
    try:
        data = request.get_json() or {}
        user_message = data.get("message", "").strip()
        language = data.get("language", "en").strip() or "en"

        # Frontend sends values like: "Hindi (हिंदी)", etc.
        # backend/chatbot.py expects language codes like: "en", "hi", "te", ...
        language_map = {
            "English": "en",
            "Hindi (हिंदी)": "hi",
            "Telugu (తెలుగు)": "te",
            "Tamil (தமிழ்)": "ta",
            "Kannada (ಕನ್ನಡ)": "kn",
            "Marathi (मराठी)": "mr",
            "Bengali (বাংলা)": "bn",
            "Gujarati (ગુજરાતી)": "gu",
            "Punjabi (ਪੰਜਾਬੀ)": "pa",
        }
        language_code = language_map.get(language, language)

        if not user_message:

            return jsonify({"success": False, "error": "Message is required"}), 400
        
        # get_chatbot_response returns already-translated reply based on language_code
        result = get_chatbot_response(user_message, language_code=language_code)








        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO chat_history (timestamp, user_message, bot_response, language, intent)
            VALUES (?, ?, ?, ?, ?)
        """, (datetime.now().isoformat(), user_message, result.get("reply", ""),
              result.get("language", language), "gemini"))
        conn.commit()
        conn.close()
        
        return jsonify({
            "success": True,
            "reply": result.get("reply", ""),
            "language": result.get("language", language)
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/register", methods=["POST"])
def register():
    try:
        data = request.get_json() or {}
        name = (data.get("name") or "").strip()
        phone = (data.get("phone") or "").strip()
        state = (data.get("state") or "").strip()
        password = data.get("password", "")

        if not name:
            return jsonify({"success": False, "error": "Name is required"}), 400
        if not phone:
            return jsonify({"success": False, "error": "Phone is required"}), 400
        if not password:
            return jsonify({"success": False, "error": "Password is required"}), 400

        password_hash = hashlib.sha256(password.encode("utf-8")).hexdigest()

        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO users (name, phone, state, password_hash, created_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (name, phone, state, password_hash, datetime.now().isoformat()),
        )
        user_id = cursor.lastrowid
        conn.commit()
        conn.close()

        return jsonify({"success": True, "user_id": user_id})
    except sqlite3.IntegrityError:
        return jsonify({"success": False, "error": "Phone already registered"}), 409
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/login", methods=["POST"])
def login():
    try:
        data = request.get_json() or {}
        phone = (data.get("phone") or "").strip()
        password = data.get("password", "")

        if not phone:
            return jsonify({"success": False, "error": "Phone is required"}), 400
        if not password:
            return jsonify({"success": False, "error": "Password is required"}), 400

        password_hash = hashlib.sha256(password.encode("utf-8")).hexdigest()

        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            """
            SELECT id, name, state
            FROM users
            WHERE phone = ? AND password_hash = ?
            """,
            (phone, password_hash),
        )
        row = cursor.fetchone()
        conn.close()

        if not row:
            return jsonify({"success": False, "error": "Invalid credentials"}), 401

        return jsonify({
            "success": True,
            "user_id": row["id"],
            "name": row["name"],
            "state": row["state"],
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/history", methods=["GET"])
def history():

    try:
        limit = request.args.get("limit", 100, type=int)
        user_id = request.args.get("user_id", None, type=int)
        conn = get_db_connection()
        cursor = conn.cursor()

        if user_id is not None:
            cursor.execute(
                "SELECT * FROM predictions WHERE user_id = ? ORDER BY timestamp DESC LIMIT ?",
                (user_id, limit),
            )
        else:
            cursor.execute(
                "SELECT * FROM predictions ORDER BY timestamp DESC LIMIT ?",
                (limit,),
            )

        rows = cursor.fetchall()
        conn.close()

        
        predictions = []
        for row in rows:
            predictions.append({
                "id": row["id"], "timestamp": row["timestamp"],
                "crop_type": row["crop_type"], "region": row["region"],
                "n": row["n"], "p": row["p"], "k": row["k"],
                "temperature": row["temperature"], "humidity": row["humidity"],
                "rainfall": row["rainfall"], "ph": row["ph"],
                "soil_moisture": row["soil_moisture"],
                "sunlight_hours": row["sunlight_hours"], "ndvi": row["ndvi"],
                "predicted_yield": row["predicted_yield"],
                "model_used": row["model_used"], "unit": row["unit"]
            })
        
        return jsonify({"success": True, "count": len(predictions), "predictions": predictions})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/analytics", methods=["GET"])
def analytics():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT crop_type, AVG(predicted_yield) as avg_yield, COUNT(*) as count
            FROM predictions GROUP BY crop_type ORDER BY avg_yield DESC
        """)
        yield_by_crop = [{"crop": r["crop_type"], "avg_yield": round(r["avg_yield"], 2), "count": r["count"]} for r in cursor.fetchall()]
        
        cursor.execute("""
            SELECT region, AVG(predicted_yield) as avg_yield, COUNT(*) as count
            FROM predictions GROUP BY region ORDER BY avg_yield DESC
        """)
        yield_by_region = [{"region": r["region"], "avg_yield": round(r["avg_yield"], 2), "count": r["count"]} for r in cursor.fetchall()]
        
        cursor.execute("""
            SELECT AVG(predicted_yield) as overall_avg, MAX(predicted_yield) as max_yield,
                   MIN(predicted_yield) as min_yield, COUNT(*) as total
            FROM predictions
        """)
        stats = cursor.fetchone()
        
        cursor.execute("""
            SELECT timestamp, predicted_yield, crop_type
            FROM predictions ORDER BY timestamp DESC LIMIT 30
        """)
        trend = [{"timestamp": r["timestamp"], "yield": r["predicted_yield"], "crop": r["crop_type"]} for r in cursor.fetchall()]
        trend.reverse()
        
        conn.close()
        
        return jsonify({
            "success": True,
            "overall_stats": {
                "average_yield": round(stats["overall_avg"] or 0, 2),
                "max_yield": round(stats["max_yield"] or 0, 2),
                "min_yield": round(stats["min_yield"] or 0, 2),
                "total_predictions": stats["total"] or 0
            },
            "yield_by_crop": yield_by_crop,
            "yield_by_region": yield_by_region,
            "recent_trend": trend
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/upload-image", methods=["POST"])
def upload_image():
    try:
        if "image" not in request.files:
            return jsonify({"success": False, "error": "No image file provided"}), 400
        
        file = request.files["image"]
        if file.filename == "":
            return jsonify({"success": False, "error": "Empty filename"}), 400
        
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"upload_{timestamp}_{file.filename}"
        filepath = os.path.join(UPLOADS_DIR, filename)
        file.save(filepath)
        
        return jsonify({
            "success": True,
            "filename": filename,
            "url": f"/api/plots/{filename}",
            "message": "Image uploaded successfully. Analysis feature coming soon."
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/plots/<filename>", methods=["GET"])
def serve_plot(filename):
    try:
        plot_path = os.path.join(PLOTS_DIR, filename)
        upload_path = os.path.join(UPLOADS_DIR, filename)
        
        if os.path.exists(plot_path):
            return send_from_directory(PLOTS_DIR, filename)
        elif os.path.exists(upload_path):
            return send_from_directory(UPLOADS_DIR, filename)
        else:
            return jsonify({"success": False, "error": "File not found"}), 404
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/chat-history", methods=["GET"])
def chat_history():
    try:
        limit = request.args.get("limit", 50, type=int)
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM chat_history ORDER BY timestamp DESC LIMIT ?", (limit,))
        rows = cursor.fetchall()
        conn.close()
        
        messages = []
        for row in rows:
            messages.append({
                "id": row["id"], "timestamp": row["timestamp"],
                "user_message": row["user_message"], "bot_response": row["bot_response"],
                "language": row["language"], "intent": row["intent"]
            })
        
        return jsonify({"success": True, "count": len(messages), "messages": messages})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


if __name__ == "__main__":
    print("=" * 60)
    print("AI-Driven Crop Yield Prediction API")
    print("=" * 60)
    init_db()
    load_model()
    print(f"Database: {DB_PATH}")
    print(f"Model dir: {MODEL_DIR}")
    print("Starting server on http://127.0.0.1:5000")
    print("=" * 60)
    app.run(host="0.0.0.0", port=5000, debug=True)
