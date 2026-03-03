from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# Load configurations from config.py
app.config.from_pyfile('config.py')

# Initialize the database
db = SQLAlchemy(app)

# Import routes after app & db initialization (avoids circular import issues)
from routes import *

if __name__ == '__main__':
    app.run(debug=True)
