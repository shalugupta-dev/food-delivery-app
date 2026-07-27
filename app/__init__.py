from flask import Flask

from app.config.config import Config

from app.extensions import (
    db,
    bcrypt,
    jwt
)

from app.routes.pages import pages_bp
from app.routes.auth import auth_bp
from app.routes.restaurants import restaurant_bp
from app.routes.cart import cart_bp
from app.routes.orders import orders_bp
from app.routes.admin import admin_bp


def create_app():

    app = Flask(

        __name__,

        template_folder="../templates",

        static_folder="../static"

    )


    app.config.from_object(
        Config
    )


    # -----------------------------
    # INITIALIZE EXTENSIONS
    # -----------------------------

    db.init_app(
        app
    )

    bcrypt.init_app(
        app
    )

    jwt.init_app(
        app
    )


    # -----------------------------
    # REGISTER BLUEPRINTS
    # -----------------------------

    app.register_blueprint(
        pages_bp
    )


    app.register_blueprint(
        auth_bp
    )


    app.register_blueprint(
        restaurant_bp
    )


    app.register_blueprint(
        cart_bp
    )


    app.register_blueprint(
        orders_bp
    )


    app.register_blueprint(
        admin_bp
    )


    # -----------------------------
    # CREATE DATABASE TABLES
    # -----------------------------

    with app.app_context():

        db.create_all()


    return app