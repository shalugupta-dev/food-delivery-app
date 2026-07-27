from flask import Blueprint, request, jsonify, render_template

from flask_jwt_extended import create_access_token

from app.extensions import db, bcrypt

from app.models.user import User


auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth"
)


# ==============================
# LOGIN PAGE
# ==============================

@auth_bp.route(
    "/login",
    methods=["GET"]
)
def login_page():

    return render_template(
        "login.html"
    )


# ==============================
# REGISTER PAGE
# ==============================

@auth_bp.route(
    "/register",
    methods=["GET"]
)
def register_page():

    return render_template(
        "register.html"
    )


# ==============================
# REGISTER API
# ==============================

@auth_bp.route(
    "/register",
    methods=["POST"]
)
def register():

    data = request.get_json()

    full_name = data.get(
        "full_name"
    )

    email = data.get(
        "email"
    )

    password = data.get(
        "password"
    )


    if not full_name or not email or not password:

        return jsonify({

            "message":
            "All fields are required"

        }), 400


    existing_user = User.query.filter_by(

        email=email

    ).first()


    if existing_user:

        return jsonify({

            "message":
            "Email already registered"

        }), 400


    hashed_password = (

        bcrypt.generate_password_hash(

            password

        ).decode("utf-8")

    )


    user = User(

        full_name=full_name,

        email=email,

        password=hashed_password

    )


    db.session.add(user)

    db.session.commit()


    return jsonify({

        "message":
        "Registration successful"

    }), 201


# ==============================
# LOGIN API
# ==============================

@auth_bp.route(
    "/login",
    methods=["POST"]
)
def login():

    data = request.get_json()


    email = data.get(
        "email"
    )

    password = data.get(
        "password"
    )


    user = User.query.filter_by(

        email=email

    ).first()


    if not user:

        return jsonify({

            "message":
            "Invalid email or password"

        }), 401


    if not bcrypt.check_password_hash(

        user.password,

        password

    ):

        return jsonify({

            "message":
            "Invalid email or password"

        }), 401


    access_token = create_access_token(

        identity=str(
            user.id
        )

    )

    from flask import (
    Blueprint,
    request,
    jsonify,
    render_template
)


auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/auth"
)


@auth_bp.route(
    "/login",
    methods=["GET"]
)
def login_page():

    return render_template(
        "login.html"
    )


    return jsonify({

        "message":
        "Login successful",

        "access_token":
        access_token,

        "user": {

            "id":
            user.id,

            "full_name":
            user.full_name,

            "email":
            user.email,

            "role":
            user.role

        }

    }), 200