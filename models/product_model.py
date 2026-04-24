from flask import Blueprint, jsonify, request
from extensions import db

class Product(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(200))

    description = db.Column(db.Text)

    price = db.Column(db.Float)

    image = db.Column(db.String(300))


    product_bp = Blueprint("product", __name__)

