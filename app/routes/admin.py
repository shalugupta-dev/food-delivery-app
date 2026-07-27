from flask import (
    Blueprint,
    jsonify,
    request
)


from flask_jwt_extended import (

    jwt_required,

    get_jwt_identity

)


from app.extensions import db


from app.models.user import User

from app.models.order import Order

from app.models.restaurant import Restaurant


admin_bp = Blueprint(

    "admin",

    __name__,

    url_prefix="/api/admin"

)


# ==========================================
# ADMIN CHECK
# ==========================================

def admin_required():


    user_id = int(

        get_jwt_identity()

    )


    user = User.query.get(

        user_id

    )


    if not user:

        return None


    if user.role != "admin":

        return None


    return user


# ==========================================
# GET ALL ORDERS
# ==========================================

@admin_bp.route(

    "/orders",

    methods=["GET"]

)

@jwt_required()

def get_all_orders():


    admin = admin_required()


    if not admin:

        return jsonify({

            "message":

            "Admin access required"

        }), 403


    orders = Order.query.order_by(

        Order.created_at.desc()

    ).all()


    result = []


    for order in orders:


        result.append({

            "id":

            order.id,


            "user_id":

            order.user_id,


            "total_amount":

            order.total_amount,


            "status":

            order.status,


            "created_at": (

                order.created_at.isoformat()

                if order.created_at

                else None

            )

        })


    return jsonify({

        "orders":

        result

    }), 200


# ==========================================
# GET ALL RESTAURANTS
# ==========================================

@admin_bp.route(

    "/restaurants",

    methods=["GET"]

)

@jwt_required()

def get_all_restaurants():


    admin = admin_required()


    if not admin:

        return jsonify({

            "message":

            "Admin access required"

        }), 403


    restaurants = Restaurant.query.all()


    result = []


    for restaurant in restaurants:


        result.append({

            "id":

            restaurant.id,


            "name":

            restaurant.name,


            "description":

            restaurant.description,


            "address":

            restaurant.address,


            "image_url":

            restaurant.image_url,


            "rating":

            restaurant.rating,


            "delivery_time":

            restaurant.delivery_time,


            "is_active":

            restaurant.is_active

        })


    return jsonify({

        "restaurants":

        result

    }), 200


# ==========================================
# UPDATE ORDER STATUS
# ==========================================

@admin_bp.route(

    "/orders/<int:order_id>/status",

    methods=["PUT"]

)

@jwt_required()

def update_order_status(

    order_id

):


    admin = admin_required()


    if not admin:

        return jsonify({

            "message":

            "Admin access required"

        }), 403


    order = Order.query.get(

        order_id

    )


    if not order:

        return jsonify({

            "message":

            "Order not found"

        }), 404


    data = request.get_json()


    new_status = data.get(

        "status"

    )


    allowed_statuses = [

        "placed",

        "confirmed",

        "preparing",

        "out_for_delivery",

        "delivered",

        "cancelled"

    ]


    if new_status not in allowed_statuses:

        return jsonify({

            "message":

            "Invalid order status"

        }), 400


    order.status = new_status


    db.session.commit()


    return jsonify({

        "message":

        "Order status updated successfully",


        "order": {

            "id":

            order.id,


            "status":

            order.status

        }

    }), 200


# ==========================================
# CREATE RESTAURANT
# ==========================================

@admin_bp.route(

    "/restaurants",

    methods=["POST"]

)

@jwt_required()

def create_restaurant():


    admin = admin_required()


    if not admin:

        return jsonify({

            "message":

            "Admin access required"

        }), 403


    data = request.get_json()


    name = data.get(

        "name"

    )


    address = data.get(

        "address"

    )


    if not name or not address:

        return jsonify({

            "message":

            "Name and address are required"

        }), 400


    restaurant = Restaurant(

        name=name,


        description=data.get(

            "description"

        ),


        address=address,


        image_url=data.get(

            "image_url"

        ),


        rating=data.get(

            "rating",

            0.0

        ),


        delivery_time=data.get(

            "delivery_time",

            30

        ),


        is_active=True

    )


    db.session.add(

        restaurant

    )


    db.session.commit()


    return jsonify({

        "message":

        "Restaurant created successfully",


        "restaurant": {

            "id":

            restaurant.id,


            "name":

            restaurant.name,


            "address":

            restaurant.address

        }

    }), 201


# ==========================================
# UPDATE RESTAURANT
# ==========================================

@admin_bp.route(

    "/restaurants/<int:restaurant_id>",

    methods=["PUT"]

)

@jwt_required()

def update_restaurant(

    restaurant_id

):


    admin = admin_required()


    if not admin:

        return jsonify({

            "message":

            "Admin access required"

        }), 403


    restaurant = Restaurant.query.get(

        restaurant_id

    )


    if not restaurant:

        return jsonify({

            "message":

            "Restaurant not found"

        }), 404


    data = request.get_json()


    restaurant.name = data.get(

        "name",

        restaurant.name

    )


    restaurant.description = data.get(

        "description",

        restaurant.description

    )


    restaurant.address = data.get(

        "address",

        restaurant.address

    )


    restaurant.image_url = data.get(

        "image_url",

        restaurant.image_url

    )


    restaurant.rating = data.get(

        "rating",

        restaurant.rating

    )


    restaurant.delivery_time = data.get(

        "delivery_time",

        restaurant.delivery_time

    )


    db.session.commit()


    return jsonify({

        "message":

        "Restaurant updated successfully"

    }), 200


# ==========================================
# DELETE RESTAURANT
# ==========================================

@admin_bp.route(

    "/restaurants/<int:restaurant_id>",

    methods=["DELETE"]

)

@jwt_required()

def delete_restaurant(

    restaurant_id

):


    admin = admin_required()


    if not admin:

        return jsonify({

            "message":

            "Admin access required"

        }), 403


    restaurant = Restaurant.query.get(

        restaurant_id

    )


    if not restaurant:

        return jsonify({

            "message":

            "Restaurant not found"

        }), 404


    db.session.delete(

        restaurant

    )


    db.session.commit()


    return jsonify({

        "message":

        "Restaurant deleted successfully"

    }), 200