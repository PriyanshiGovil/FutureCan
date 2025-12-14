#server/server.py
import os
import datetime
from flask import Flask, request, jsonify
import firebase_admin
from firebase_admin import credentials, firestore

# --- 1. Initialize Firebase Admin SDK ---
# Get the absolute path to the directory of the current script
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# Construct the path to the service account key file
SERVICE_ACCOUNT_KEY_PATH = os.path.join(BASE_DIR, 'serviceAccountKey.json')

# Check if the service account key file exists
if not os.path.exists(SERVICE_ACCOUNT_KEY_PATH):
    raise FileNotFoundError(f"Service account key not found at {SERVICE_ACCOUNT_KEY_PATH}. "
                            "Please download it from your Firebase project settings and place it in the 'backend' directory.")

cred = credentials.Certificate(SERVICE_ACCOUNT_KEY_PATH)
firebase_admin.initialize_app(cred)

# Get a reference to the Firestore database
db = firestore.client()

# Initialize the Flask application
app = Flask(__name__)

# --- 2. In-memory representation of our ML model (for now) ---
def predict_waste_category(image_data):
    """
    This is a placeholder function. It simulates the behavior of your
    machine learning model.
    """
    print("Simulating model prediction...")
    # In a real scenario, your CNN model would determine these values.
    return {
        "primary_category": "Recyclable",
        "item_name": "Coca Cola can",
        "accuracy": 0.95
    }

# --- 3. API Endpoint for Waste Classification ---
@app.route('/classify_waste/<string:user_id>', methods=['POST'])
def classify_waste(user_id):
    """
    This endpoint receives an image for a specific user, classifies it,
    and saves the result to that user's document in Firestore.
    """
    if 'image' not in request.files:
        return jsonify({"error": "No image file provided"}), 400
    
    # ... (image file checks remain the same)

    try:
        prediction_result = predict_waste_category(request.files['image'])
        
        # --- 4. Save the result to the correct user's collection ---
        data_to_save = {
            'item_name': prediction_result['item_name'],
            'primary_category': prediction_result['primary_category'],
            'timestamp': datetime.datetime.now(datetime.timezone.utc)
        }
        
        # UPDATED: The Firestore path is now dynamic using the user_id from the URL
        collection_ref = db.collection('users').document(user_id).collection('waste_logs')
        collection_ref.add(data_to_save)

        print(f"Successfully saved to Firestore for user {user_id}: {data_to_save}")
        
        return jsonify(prediction_result), 200

    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": "An error occurred during classification"}), 500

# This allows you to run the server directly using "python server.py"
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

