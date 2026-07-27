from flask import Blueprint, request, jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from app.extensions import db

from app.models.cart import CartItem

from app.models.food import Food


cart_bp = Blueprint(
    "cart",
    __name__,
    url_prefix="/api/cart"
)


# ======================================
# ADD FOOD TO CART
# ======================================

@cart_bp.route(
    "/add",
    methods=["POST"]
)
@jwt_required()
def add_to_cart():

    user_id = int(
        get_jwt_identity()
    )


    data = request.get_json()


    food_id = data.get(
        "food_id"
    )


    quantity = data.get(
        "quantity",
        1
    )


    if not food_id:

        return jsonify({

            "message":
            "Food ID is required"

        }), 400


    food = Food.query.get(
        food_id
    )


    if not food:

        return jsonify({

            "message":
            "Food not found"

        }), 404


    cart_item = CartItem.query.filter_by(

        user_id=user_id,

        food_id=food_id

    ).first()


    if cart_item:

        cart_item.quantity += quantity


    else:

        cart_item = CartItem(

            user_id=user_id,

            food_id=food_id,

            quantity=quantity

        )

        db.session.add(
            cart_item
        )


    db.session.commit()


    return jsonify({

        "message":
        "Food added to cart"

    }), 201


# ======================================
# GET CART
# ======================================

@cart_bp.route(
    "/",
    methods=["GET"]
)
@jwt_required()
def get_cart():

    user_id = int(
        get_jwt_identity()
    )


    cart_items = CartItem.query.filter_by(

        user_id=user_id

    ).all()


    result = []


    total = 0


    for item in cart_items:

        item_total = (

            item.food.price

            * item.quantity

        )


        total += item_total


        result.append({

            "id":
            item.id,

            "food_id":
            item.food.id,

            "name":
            item.food.name,

            "price":
            item.food.price,

            "quantity":
            item.quantity,

            "item_total":
            item_total,

            "image_url":
            item.food.image_url

        })


    return jsonify({

        "items":
        result,

        "total":
        total

    }), 200


# ======================================
# UPDATE QUANTITY
# ======================================

@cart_bp.route(
    "/<int:item_id>",
    methods=["PUT"]
)
@jwt_required()
def update_cart_item(
    item_id
):

    user_id = int(
        get_jwt_identity()
    )


    cart_item = CartItem.query.filter_by(

        id=item_id,

        user_id=user_id

    ).first()


    if not cart_item:

        return jsonify({

            "message":
            "Cart item not found"

        }), 404


    data = request.get_json()


    quantity = data.get(
        "quantity"
    )


    if not quantity or quantity < 1:

        return jsonify({

            "message":
            "Quantity must be at least 1"

        }), 400


    cart_item.quantity = quantity


    db.session.commit()


    return jsonify({

        "message":
        "Cart updated"

    }), 200


# ======================================
# REMOVE ITEM
# ======================================

@cart_bp.route(
    "/<int:item_id>",
    methods=["DELETE"]
)
@jwt_required()
def remove_cart_item(
    item_id
):

    user_id = int(
        get_jwt_identity()
    )


    cart_item = CartItem.query.filter_by(

        id=item_id,

        user_id=user_id

    ).first()


    if not cart_item:

        return jsonify({

            "message":
            "Cart item not found"

        }), 404


    db.session.delete(
        cart_item
    )

    db.session.commit()


    return jsonify({

        "message":
        "Item removed from cart"

    }), 200