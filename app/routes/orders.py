from flask import Blueprint, jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from app.extensions import db

from app.models.cart import CartItem
from app.models.order import Order
from app.models.order_item import OrderItem


orders_bp = Blueprint(
    "orders",
    __name__,
    url_prefix="/api/orders"
)


# ==========================================
# CHECKOUT
# ==========================================

@orders_bp.route(
    "/checkout",
    methods=["POST"]
)
@jwt_required()
def checkout():

    user_id = int(
        get_jwt_identity()
    )


    cart_items = CartItem.query.filter_by(

        user_id=user_id

    ).all()


    if not cart_items:

        return jsonify({

            "message":
            "Cart is empty"

        }), 400


    total_amount = 0


    for item in cart_items:

        total_amount += (

            item.food.price

            * item.quantity

        )


    order = Order(

        user_id=user_id,

        total_amount=total_amount,

        status="placed"

    )


    db.session.add(
        order
    )


    db.session.flush()


    for item in cart_items:

        order_item = OrderItem(

            order_id=order.id,

            food_id=item.food_id,

            quantity=item.quantity,

            price=item.food.price

        )


        db.session.add(
            order_item
        )


        db.session.delete(
            item
        )


    # IMPORTANT: Commit must be inside checkout
    db.session.commit()


    return jsonify({

        "message":
        "Order placed successfully",


        "order": {

            "id":
            order.id,


            "total_amount":
            order.total_amount,


            "status":
            order.status

        }

    }), 201


# ==========================================
# GET USER ORDERS
# ==========================================

@orders_bp.route(
    "/",
    methods=["GET"]
)
@jwt_required()
def get_orders():

    user_id = int(
        get_jwt_identity()
    )


    orders = Order.query.filter_by(

        user_id=user_id

    ).order_by(

        Order.created_at.desc()

    ).all()


    result = []


    for order in orders:

        items = []


        for item in order.items:

            items.append({

                "food_name":
                item.food.name,


                "quantity":
                item.quantity,


                "price":
                item.price

            })


        result.append({

            "id":
            order.id,


            "total_amount":
            order.total_amount,


            "status":
            order.status,


            "created_at": (

                order.created_at.isoformat()

                if order.created_at

                else None

            ),


            "items":
            items

        })


    return jsonify({

        "orders":
        result

    }), 200