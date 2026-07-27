document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadRestaurant();

    }
);


async function loadRestaurant() {

    try {

        const pathParts =
            window.location.pathname
                .split("/");


        const restaurantId =
            pathParts[
                pathParts.length - 1
            ];


        const response =
            await fetch(

                "/api/restaurants/"
                + restaurantId

            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(

                data.message
                ||
                "Restaurant not found"

            );

        }


        const restaurant =
            data.restaurant;


        const restaurantContainer =
            document.getElementById(

                "restaurant-container"

            );


        const foodContainer =
            document.getElementById(

                "food-container"

            );


        restaurantContainer.innerHTML = `

            <h1>

                ${restaurant.name}

            </h1>


            <p>

                ${restaurant.description}

            </p>


            <p>

                📍 ${restaurant.address}

            </p>


            <p>

                ⭐ ${restaurant.rating}

                •

                ${restaurant.delivery_time}

                minutes

            </p>

        `;


        foodContainer.innerHTML = "";


        restaurant.foods.forEach(

            function (food) {

                foodContainer.innerHTML += `

                    <div
                        class="food-card"
                    >

                        <div>

                            ${
                                food.image_url
                                ||
                                "🍽️"
                            }

                        </div>


                        <h3>

                            ${food.name}

                        </h3>


                        <p>

                            ${food.description}

                        </p>


                        <strong>

                            ₹${food.price}

                        </strong>


                        <button

                            onclick="addToCart(
                                ${food.id}
                            )"

                        >

                            🛒 Add to Cart

                        </button>

                    </div>

                `;

            }

        );

    }


    catch (error) {

        console.error(

            "Restaurant error:",

            error

        );


        document.getElementById(

            "restaurant-container"

        ).innerHTML = `

            <p>

                Unable to load restaurant.

            </p>

        `;


        document.getElementById(

            "food-container"

        ).innerHTML = `

            <p>

                Unable to load food.

            </p>

        `;

    }

}


async function addToCart(

    foodId

) {

    const token =
        localStorage.getItem(

            "access_token"

        );


    if (!token) {

        alert(

            "Please login first"

        );


        window.location.href =
            "/auth/login";


        return;

    }


    try {

        const response =
            await fetch(

                "/api/cart/add",

                {

                    method:
                        "POST",


                    headers: {

                        "Content-Type":
                            "application/json",


                        "Authorization":
                            "Bearer "
                            + token

                    },


                    body:
                        JSON.stringify({

                            food_id:
                                foodId,


                            quantity:
                                1

                        })

                }

            );


        const data =
            await response.json();


        if (response.ok) {

            alert(

                "Food added to cart 🛒"

            );

        }


        else {

            alert(

                data.message
                ||
                "Unable to add food"

            );

        }

    }


    catch (error) {

        console.error(

            "Cart error:",

            error

        );

    }

}