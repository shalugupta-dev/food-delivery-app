from app import create_app

from app.extensions import db

from app.models.restaurant import Restaurant
from app.models.food import Food


app = create_app()


with app.app_context():

    # -----------------------------------
    # OPTIONAL: CLEAR OLD SEED DATA
    # -----------------------------------

    Food.query.delete()
    Restaurant.query.delete()

    db.session.commit()


    # -----------------------------------
    # RESTAURANTS
    # -----------------------------------

    pizza_palace = Restaurant(

        name="Pizza Palace",

        description="Delicious Italian pizzas",

        address="Noida Sector 18",

        image_url="https://images.unsplash.com/photo-1579751626657-72bc17010498",

        rating=4.8,

        delivery_time=30

    )


    burger_house = Restaurant(

        name="Burger House",

        description="Juicy burgers and crispy fries",

        address="Noida Sector 62",

        image_url="https://images.unsplash.com/photo-1571091718767-18b5b1457add",

        rating=4.6,

        delivery_time=25

    )


    noodle_corner = Restaurant(

        name="Noodle Corner",

        description="Authentic Asian noodles",

        address="Noida Sector 16",

        image_url="https://images.unsplash.com/photo-1569718212165-3a8278d5f624",

        rating=4.7,

        delivery_time=35

    )


    db.session.add_all([

        pizza_palace,

        burger_house,

        noodle_corner

    ])


    db.session.commit()


    # -----------------------------------
    # FOOD ITEMS
    # -----------------------------------

    foods = [

        # -------------------------------
        # PIZZA PALACE
        # -------------------------------

        Food(

            name="Margherita Pizza",

            description="Classic cheese pizza",

            price=249,

            image_url=
            "https://images.unsplash.com/photo-1574071318508-1cdbab80d002",

            category="Pizza",

            restaurant_id=
            pizza_palace.id

        ),


        Food(

            name="Farmhouse Pizza",

            description=
            "Fresh vegetable loaded pizza",

            price=349,

            image_url=
            "https://images.unsplash.com/photo-1579751626657-72bc17010498",

            category="Pizza",

            restaurant_id=
            pizza_palace.id

        ),


        Food(

            name="Cheese Burst Pizza",

            description=
            "Extra cheesy pizza",

            price=399,

            image_url=
            "https://images.unsplash.com/photo-1574071318508-1cdbab80d002",

            category="Pizza",

            restaurant_id=
            pizza_palace.id

        ),


        # -------------------------------
        # BURGER HOUSE
        # -------------------------------

        Food(

            name="Classic Burger",

            description=
            "Juicy chicken burger",

            price=199,

            image_url=
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",

            category="Burger",

            restaurant_id=
            burger_house.id

        ),


        Food(

            name="Cheese Burger",

            description=
            "Double cheese burger",

            price=249,

            image_url=
            "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9",

            category="Burger",

            restaurant_id=
            burger_house.id

        ),


        Food(

            name="French Fries",

            description=
            "Crispy golden fries",

            price=99,

            image_url=
            "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",

            category="Sides",

            restaurant_id=
            burger_house.id

        ),


        # -------------------------------
        # NOODLE CORNER
        # -------------------------------

        Food(

            name="Hakka Noodles",

            description=
            "Spicy Asian noodles",

            price=199,

            image_url=
            "https://images.unsplash.com/photo-1585032226651-759b368d7246",

            category="Noodles",

            restaurant_id=
            noodle_corner.id

        ),


        Food(

            name="Chow Mein",

            description=
            "Classic chow mein",

            price=179,

            image_url=
            "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841",

            category="Noodles",

            restaurant_id=
            noodle_corner.id

        )

    ]


    # -----------------------------------
    # SAVE FOOD DATA
    # -----------------------------------

    db.session.add_all(
        foods
    )


    db.session.commit()


    print(
        "Restaurants and food data added successfully!"
    )