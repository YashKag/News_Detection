# Fake News Detector

This project is a web application that uses a machine learning model to detect fake news. It consists of a React-based frontend and a Flask-based backend.

## Features

-   Enter a news article or text to check if it's real or fake.
-   Simple and intuitive user interface.
-   RESTful API for predictions.

## Technologies Used

### Frontend

-   React
-   Vite
-   Axios
-   ESLint

### Backend

-   Flask
-   Scikit-learn
-   Python

## Setup and Installation

To run this project locally, you'll need to set up the frontend and backend separately.

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create a virtual environment and activate it:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

3.  **Install the required dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
    *(Note: A `requirements.txt` file may need to be created from the imports in the Python files. It would include `flask`, `flask-cors`, and `scikit-learn`)*

4.  **Run the Flask application:**
    ```bash
    python App.py
    ```
    The backend server will start on `http://127.0.0.1:5000`.

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install the dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The frontend development server will start on `http://localhost:5173`.

## Usage

1.  Open your web browser and navigate to `http://localhost:5173`.
2.  Enter the news content you want to check in the text area.
3.  Click the "Check" button.
4.  The result of the prediction (either "Real" or "Fake") will be displayed below the button.
