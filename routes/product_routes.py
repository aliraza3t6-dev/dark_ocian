from flask import Blueprint, jsonify, request
from models.product_model import Product
from extensions import db
product_bp = Blueprint("product", __name__)

@product_bp.route("/products", methods=["GET"])
def get_products():

    products = Product.query.all()

    result = []

    for p in products:
        result.append({
            "id": p.id,
            "name": p.name,
            "description": p.description,
            "price": p.price,
            "image": p.image
        })

    return jsonify(result)

@product_bp.route("/products", methods=["POST"])
def add_product():

    data = request.json

    product = Product(
        name=data["name"],
        description=data["description"],
        price=data["price"],
        image=data["image"]
    )

    db.session.add(product)
    db.session.commit()

    return jsonify({"message": "Product added"})