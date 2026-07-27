from flask import Blueprint, jsonify

from app.models.restaurant import Restaurant


restaurant_bp = Blueprint(
    "restaurants",
    __name__,
    url_prefix="/api/restaurants"
)


@restaurant_bp.route("/", methods=["GET"])
def get_restaurants():

    restaurants = Restaurant.query.filter_by(
        is_active=True
    ).all()

    result = []

    for restaurant in restaurants:

        result.append({

            "id": restaurant.id,

            "name": restaurant.name,

            "description":
                restaurant.description,

            "address":
                restaurant.address,

            "image_url":
                restaurant.image_url,

            "rating":
                restaurant.rating,

            "delivery_time":
                restaurant.delivery_time

        })

    return jsonify({

        "restaurants": result

    }), 200


@restaurant_bp.route(
    "/<int:restaurant_id>",
    methods=["GET"]
)
def get_restaurant(restaurant_id):

    restaurant = Restaurant.query.get(
        restaurant_id
    )

    if not restaurant:

        return jsonify({

            "message":
                "Restaurant not found"

        }), 404


    foods = []


    for food in restaurant.foods:

        if food.is_available:

            foods.append({

                "id":
                    food.id,

                "name":
                    food.name,

                "description":
                    food.description,

                "price":
                    food.price,

                "image_url":
                    food.image_url,

                "category":
                    food.category

            })


    return jsonify({

        "restaurant": {

            "id":
                restaurant.id,

            "name":
                restaurant.name,

            "description":
                restaurant.description,

            "address":
                restaurant.address,

            "rating":
                restaurant.rating,

            "delivery_time":
                restaurant.delivery_time,

            "foods":
                foods

        }

    }), 200