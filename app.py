from flask import Flask
from config import Config
from extensions import db, bcrypt

def create_app():

    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    bcrypt.init_app(app)

    from routes.product_routes import product_bp
    from routes.auth_routes import auth_bp

    app.register_blueprint(product_bp, url_prefix="/api")
    app.register_blueprint(auth_bp, url_prefix="/api")

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True)