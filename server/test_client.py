import requests
import os

# You need a real User ID (UID) from your Firebase Authentication page
TEST_USER_ID = 'REPLACE_WITH_A_REAL_USER_ID_FROM_FIREBASE_AUTH' 

# --- Configuration ---
# The URL of the server endpoint we want to test.
# '127.0.0.1' is the address for your local machine.

# UPDATED: The URL now includes the user ID
SERVER_URL = f'http://127.0.0.1:5000/classify_waste/{TEST_USER_ID}'

# The name of the image file we will send.
# Make sure you have an image with this name in the 'backend' folder.
IMAGE_FILENAME = 'test_image.jpg'

# --- Main Test Function ---
def send_test_request():
    """
    Sends a POST request with an image to the Flask server to test
    the classification endpoint.
    """
    # Check if the test image exists
    if not os.path.exists(IMAGE_FILENAME):
        print(f"Error: Test image '{IMAGE_FILENAME}' not found.")
        print("Please place a JPEG image with this name in the 'backend' directory.")
        return

    try:
        # Open the image file in binary read mode
        with open(IMAGE_FILENAME, 'rb') as image_file:
            # The 'files' dictionary is where we package the image for the request.
            # The key 'image' must match what the server expects: request.files['image']
            files = {'image': (IMAGE_FILENAME, image_file, 'image/jpeg')}
            
            print(f"Sending image to {SERVER_URL}...")
            
            # Send the POST request
            response = requests.post(SERVER_URL, files=files)
            
            # Check the server's response
            if response.status_code == 200:
                print("\n--- Success! ---")
                print("Server Response:")
                # Print the JSON response from the server
                print(response.json())
                print("\nCheck your frontend dashboard. A new item should have appeared!")
            else:
                print(f"\n--- Error ---")
                print(f"Request failed with status code: {response.status_code}")
                print("Server Error Message:")
                print(response.text)

    except requests.exceptions.RequestException as e:
        print("\n--- Connection Error ---")
        print(f"Could not connect to the server at {SERVER_URL}.")
        print("Please ensure your 'server.py' is running in another terminal.")
        print(f"Error details: {e}")

# Run the test function
if __name__ == '__main__':
    send_test_request()
