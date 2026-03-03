import os

# Database Configuration
DB_USER = "flaskuser"  # Your MySQL username
DB_PASSWORD = "flaskpassword"  # Your MySQL password
DB_HOST = "localhost"  # Running locally
DB_NAME = "career_guidance"  # Name of your database

SQLALCHEMY_DATABASE_URI = f"mysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}/{DB_NAME}"
SQLALCHEMY_TRACK_MODIFICATIONS = False  # Improves performance
