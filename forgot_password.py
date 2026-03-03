from flask import Flask, request, jsonify
import mysql.connector

app = Flask(__name__)

# Database connection
db = mysql.connector.connect(
    host="localhost",
    user="your_username",
    password="your_password",
    database="career_guidance"
)
cursor = db.cursor()

@app.route('/forgot-password', methods=['POST'])
def forgot_password():
    data = request.json
    email = data.get('email')
    new_password = data.get('new_password')

    if not email or not new_password:
        return jsonify({'error': 'Email and new password are required'}), 400

    # Check if the user exists
    cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
    user = cursor.fetchone()

    if not user:
        return jsonify({'error': 'User not found'}), 404

    # Update password
    cursor.execute("UPDATE users SET password = %s WHERE email = %s", (new_password, email))
    db.commit()

    return jsonify({'message': 'Password reset successful!'}), 200

if __name__ == '__main__':
    app.run(debug=True)
