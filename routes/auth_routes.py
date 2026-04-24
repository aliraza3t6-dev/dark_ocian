from flask import Blueprint, request, jsonify
from extensions import db, bcrypt
from models.user_model import User

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/test")
def test():
    return jsonify({"message": "Backend working"})


# REGISTER API
@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    # check user exists
    existing_user = User.query.filter_by(email=email).first()
    
    if existing_user:
        return jsonify({"message": "User already exists"}), 400
    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")
    user = User(
        name=name,
        email=email,
        password= hashed_password
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "User registered successfully"})


# LOGIN API
@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    # user find
    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"message": "User not found"}), 404

    # password check
    if bcrypt.check_password_hash(user.password, password):
        return jsonify({
            "message": "Login successful",
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email
            }
        })

    return jsonify({"message": "Invalid password"}), 401