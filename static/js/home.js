document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadRestaurants();

        updateNavbar();

    }
);


/* ==========================================
   LOAD RESTAURANTS
========================================== */

async function loadRestaurants() {

    const container =
        document.getElementById(
            "restaurants-container"
        );


    if (!container) {

        return;

    }


    try {

        const response =
            await fetch(
                "/api/restaurants/"
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load restaurants"
            );

        }


        const data =
            await response.json();


        container.innerHTML = "";


        if (

            !data.restaurants ||

            data.restaurants.length === 0

        ) {

            container.innerHTML = `

                <p class="empty-message">

                    No restaurants found.

                </p>

            `;

            return;

        }


        data.restaurants.forEach(

            function (restaurant) {


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "restaurant-card";


                card.dataset.name =

                    (

                        restaurant.name

                        || ""

                    ).toLowerCase();


                card.dataset.category =

                    getCategory(
                        restaurant
                    );


                card.innerHTML = `

                    <div
                        class="restaurant-image"
                    >

                        ${
                            restaurant.image_url
                            || "🍽️"
                        }

                    </div>


                    <div
                        class="restaurant-info"
                    >

                        <h3>

                            ${
                                restaurant.name
                            }

                        </h3>


                        <p>

                            ⭐ ${
                                restaurant.rating
                            }

                            •

                            ${
                                restaurant.delivery_time
                            }

                            min

                        </p>


                        <p>

                            ${
                                restaurant.description
                                || ""
                            }

                        </p>


                        <p>

                            📍 ${
                                restaurant.address
                                || ""
                            }

                        </p>


                        <button

                            type="button"

                            onclick="

                                viewRestaurant(

                                    ${
                                        restaurant.id
                                    }

                                )

                            "

                        >

                            View Menu

                        </button>

                    </div>

                `;


                container.appendChild(
                    card
                );

            }

        );


        setupFilters();


    }

    catch (error) {


        console.error(

            "Restaurant loading error:",

            error

        );


        container.innerHTML = `

            <p class="error-message">

                Unable to load restaurants.

            </p>

        `;

    }

}


/* ==========================================
   RESTAURANT CATEGORY
========================================== */

function getCategory(
    restaurant
) {


    const text = (

        (

            restaurant.name

            || ""

        )

        + " "

        +

        (

            restaurant.description

            || ""

        )

    ).toLowerCase();


    if (

        text.includes(
            "pizza"
        )

    ) {

        return "pizza";

    }


    if (

        text.includes(
            "burger"
        )

    ) {

        return "burger";

    }


    if (

        text.includes(
            "noodle"
        )

        ||

        text.includes(
            "asian"
        )

    ) {

        return "asian";

    }


    if (

        text.includes(
            "dessert"
        )

        ||

        text.includes(
            "cake"
        )

    ) {

        return "desserts";

    }


    return "all";

}


/* ==========================================
   SETUP SEARCH AND FILTER
========================================== */

function setupFilters() {


    const searchInput =

        document.getElementById(

            "searchInput"

        );


    const categoryFilter =

        document.getElementById(

            "categoryFilter"

        );


    if (searchInput) {


        searchInput.addEventListener(

            "input",

            filterRestaurants

        );

    }


    if (categoryFilter) {


        categoryFilter.addEventListener(

            "change",

            filterRestaurants

        );

    }

}


/* ==========================================
   FILTER RESTAURANTS
========================================== */

function filterRestaurants() {


    const searchInput =

        document.getElementById(

            "searchInput"

        );


    const categoryFilter =

        document.getElementById(

            "categoryFilter"

        );


    const searchTerm =

        searchInput

            ? searchInput.value

                .toLowerCase()

                .trim()

            : "";


    const category =

        categoryFilter

            ? categoryFilter.value

                .toLowerCase()

            : "all";


    const cards =

        document.querySelectorAll(

            "#restaurants-container "

            + ".restaurant-card"

        );


    cards.forEach(

        function (card) {


            const name =

                card.dataset.name

                || "";


            const cardCategory =

                card.dataset.category

                || "all";


            const matchesSearch =

                name.includes(

                    searchTerm

                );


            const matchesCategory =

                category === "all"

                ||

                cardCategory ===

                category;


            if (

                matchesSearch

                &&

                matchesCategory

            ) {


                card.style.display =

                    "block";

            }

            else {


                card.style.display =

                    "none";

            }

        }

    );

}


/* ==========================================
   VIEW RESTAURANT
========================================== */

function viewRestaurant(
    restaurantId
) {


    window.location.href =

        `/restaurant/${restaurantId}`;

}


/* ==========================================
   DYNAMIC NAVBAR
========================================== */

function updateNavbar() {


    const token =

        localStorage.getItem(

            "access_token"

        );


    const userName =

        localStorage.getItem(

            "user_name"

        );


    const nav =

        document.querySelector(

            "nav"

        );


    if (!nav) {

        return;

    }


    if (token) {


        nav.innerHTML = `

            <a href="/">

                Home

            </a>


            <a href="/cart">

                🛒 Cart

            </a>


            <a href="/orders">

                📦 My Orders

            </a>


            <span
                class="user-name"
            >

                👋 ${
                    userName
                    || "User"
                }

            </span>


            <button

                type="button"

                onclick="logout()"

                class="logout-btn"

            >

                Logout

            </button>

        `;

    }

}


/* ==========================================
   LOGOUT
========================================== */

function logout() {


    localStorage.removeItem(

        "access_token"

    );


    localStorage.removeItem(

        "user_name"

    );


    window.location.href = "/";

}