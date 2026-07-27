// ==========================================
// AUTH TOKEN
// ==========================================

const token =
    localStorage.getItem("access_token");


if (!token) {

    window.location.href =
        "/auth/login";

}


// ==========================================
// LOAD ALL ORDERS
// ==========================================

async function loadOrders() {

    try {

        const response =
            await fetch(

                "/api/admin/orders",

                {

                    method: "GET",

                    headers: {

                        "Authorization":
                            `Bearer ${token}`

                    }

                }

            );


        const data =
            await response.json();


        const ordersTable =
            document.getElementById(
                "ordersTable"
            );


        if (!response.ok) {

            ordersTable.innerHTML = `

                <tr>

                    <td colspan="5">

                        ${data.message}

                    </td>

                </tr>

            `;

            return;

        }


        const orders =
            data.orders;


        document.getElementById(
            "totalOrders"
        ).textContent =
            orders.length;


        ordersTable.innerHTML = "";


        if (orders.length === 0) {

            ordersTable.innerHTML = `

                <tr>

                    <td colspan="5">

                        No orders found

                    </td>

                </tr>

            `;

            return;

        }


        orders.forEach(

            order => {

                ordersTable.innerHTML += `

                    <tr>

                        <td>
                            #${order.id}
                        </td>


                        <td>
                            ${order.user_id}
                        </td>


                        <td>
                            ₹${order.total_amount}
                        </td>


                        <td>

                            <select
                                onchange="
                                    updateOrderStatus(
                                        ${order.id},
                                        this.value
                                    )
                                "
                            >

                                <option
                                    value="placed"
                                    ${order.status === "placed"
                                        ? "selected"
                                        : ""}
                                >
                                    Placed
                                </option>


                                <option
                                    value="confirmed"
                                    ${order.status === "confirmed"
                                        ? "selected"
                                        : ""}
                                >
                                    Confirmed
                                </option>


                                <option
                                    value="preparing"
                                    ${order.status === "preparing"
                                        ? "selected"
                                        : ""}
                                >
                                    Preparing
                                </option>


                                <option
                                    value="out_for_delivery"
                                    ${order.status === "out_for_delivery"
                                        ? "selected"
                                        : ""}
                                >
                                    Out for Delivery
                                </option>


                                <option
                                    value="delivered"
                                    ${order.status === "delivered"
                                        ? "selected"
                                        : ""}
                                >
                                    Delivered
                                </option>


                                <option
                                    value="cancelled"
                                    ${order.status === "cancelled"
                                        ? "selected"
                                        : ""}
                                >
                                    Cancelled
                                </option>

                            </select>

                        </td>


                        <td>

                            ${
                                order.created_at

                                ? new Date(
                                    order.created_at
                                ).toLocaleString()

                                : "N/A"

                            }

                        </td>

                    </tr>

                `;

            }

        );

    }


    catch (error) {

        console.error(

            "Orders error:",

            error

        );

    }

}


// ==========================================
// UPDATE ORDER STATUS
// ==========================================

async function updateOrderStatus(

    orderId,

    status

) {

    try {

        const response =
            await fetch(

                `/api/admin/orders/${orderId}/status`,

                {

                    method: "PUT",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${token}`

                    },


                    body:
                        JSON.stringify({

                            status: status

                        })

                }

            );


        const data =
            await response.json();


        if (!response.ok) {

            alert(
                data.message
            );

            return;

        }


        alert(

            "Order status updated successfully"

        );


        loadOrders();

    }


    catch (error) {

        console.error(

            "Update status error:",

            error

        );

        alert(

            "Something went wrong"

        );

    }

}


// ==========================================
// LOAD RESTAURANTS
// ==========================================

async function loadRestaurants() {

    try {

        const response =
            await fetch(

                "/api/admin/restaurants",

                {

                    method: "GET",

                    headers: {

                        "Authorization":
                            `Bearer ${token}`

                    }

                }

            );


        const data =
            await response.json();


        const restaurantsTable =
            document.getElementById(

                "restaurantsTable"

            );


        if (!response.ok) {

            restaurantsTable.innerHTML = `

                <tr>

                    <td colspan="6">

                        ${data.message}

                    </td>

                </tr>

            `;

            return;

        }


        const restaurants =
            data.restaurants;


        document.getElementById(

            "totalRestaurants"

        ).textContent =

            restaurants.length;


        restaurantsTable.innerHTML = "";


        if (restaurants.length === 0) {

            restaurantsTable.innerHTML = `

                <tr>

                    <td colspan="6">

                        No restaurants found

                    </td>

                </tr>

            `;

            return;

        }


        restaurants.forEach(

            restaurant => {

                restaurantsTable.innerHTML += `

                    <tr>

                        <td>

                            ${restaurant.id}

                        </td>


                        <td>

                            ${restaurant.name}

                        </td>


                        <td>

                            ${restaurant.address}

                        </td>


                        <td>

                            ⭐ ${restaurant.rating}

                        </td>


                        <td>

                            ${restaurant.delivery_time} min

                        </td>


                        <td>

                            <button

                                class="edit-btn"

                                onclick='editRestaurant(

                                    ${JSON.stringify(
                                        restaurant
                                    )}

                                )'

                            >

                                ✏️ Edit

                            </button>


                            <button

                                class="delete-btn"

                                onclick="deleteRestaurant(

                                    ${restaurant.id}

                                )"

                            >

                                🗑️ Delete

                            </button>

                        </td>

                    </tr>

                `;

            }

        );

    }


    catch (error) {

        console.error(

            "Restaurants error:",

            error

        );

    }

}


// ==========================================
// OPEN ADD RESTAURANT MODAL
// ==========================================

function openRestaurantModal() {


    document.getElementById(

        "modalTitle"

    ).textContent =

        "Add Restaurant";


    document.getElementById(

        "restaurantForm"

    ).reset();


    document.getElementById(

        "restaurantId"

    ).value = "";


    document.getElementById(

        "restaurantModal"

    ).style.display = "flex";

}


// ==========================================
// CLOSE MODAL
// ==========================================

function closeRestaurantModal() {


    document.getElementById(

        "restaurantModal"

    ).style.display = "none";

}


// ==========================================
// EDIT RESTAURANT
// ==========================================

function editRestaurant(

    restaurant

) {


    document.getElementById(

        "modalTitle"

    ).textContent =

        "Edit Restaurant";


    document.getElementById(

        "restaurantId"

    ).value =

        restaurant.id;


    document.getElementById(

        "restaurantName"

    ).value =

        restaurant.name;


    document.getElementById(

        "restaurantDescription"

    ).value =

        restaurant.description || "";


    document.getElementById(

        "restaurantAddress"

    ).value =

        restaurant.address;


    document.getElementById(

        "restaurantImage"

    ).value =

        restaurant.image_url || "";


    document.getElementById(

        "restaurantRating"

    ).value =

        restaurant.rating || 0;


    document.getElementById(

        "restaurantDelivery"

    ).value =

        restaurant.delivery_time || 30;


    document.getElementById(

        "restaurantModal"

    ).style.display = "flex";

}


// ==========================================
// ADD / UPDATE RESTAURANT
// ==========================================

document.getElementById(

    "restaurantForm"

).addEventListener(

    "submit",

    async function (

        event

    ) {


        event.preventDefault();


        const restaurantId =

            document.getElementById(

                "restaurantId"

            ).value;


        const restaurantData = {


            name:

                document.getElementById(

                    "restaurantName"

                ).value,


            description:

                document.getElementById(

                    "restaurantDescription"

                ).value,


            address:

                document.getElementById(

                    "restaurantAddress"

                ).value,


            image_url:

                document.getElementById(

                    "restaurantImage"

                ).value,


            rating:

                parseFloat(

                    document.getElementById(

                        "restaurantRating"

                    ).value

                ),


            delivery_time:

                parseInt(

                    document.getElementById(

                        "restaurantDelivery"

                    ).value

                )

        };


        let url =

            "/api/admin/restaurants";


        let method =

            "POST";


        if (restaurantId) {


            url =

                `/api/admin/restaurants/${restaurantId}`;


            method =

                "PUT";

        }


        try {


            const response =

                await fetch(

                    url,

                    {

                        method: method,


                        headers: {

                            "Content-Type":

                                "application/json",


                            "Authorization":

                                `Bearer ${token}`

                        },


                        body:

                            JSON.stringify(

                                restaurantData

                            )

                    }

                );


            const data =

                await response.json();


            if (!response.ok) {

                alert(

                    data.message

                );

                return;

            }


            alert(

                restaurantId

                    ? "Restaurant updated successfully"

                    : "Restaurant created successfully"

            );


            closeRestaurantModal();


            loadRestaurants();

        }


        catch (error) {

            console.error(

                "Restaurant save error:",

                error

            );


            alert(

                "Something went wrong"

            );

        }

    }

);


// ==========================================
// DELETE RESTAURANT
// ==========================================

async function deleteRestaurant(

    restaurantId

) {


    const confirmed =

        confirm(

            "Are you sure you want to delete this restaurant?"

        );


    if (!confirmed) {

        return;

    }


    try {


        const response =

            await fetch(

                `/api/admin/restaurants/${restaurantId}`,

                {

                    method: "DELETE",


                    headers: {

                        "Authorization":

                            `Bearer ${token}`

                    }

                }

            );


        const data =

            await response.json();


        if (!response.ok) {

            alert(

                data.message

            );

            return;

        }


        alert(

            "Restaurant deleted successfully"

        );


        loadRestaurants();

    }


    catch (error) {

        console.error(

            "Delete restaurant error:",

            error

        );


        alert(

            "Something went wrong"

        );

    }

}


// ==========================================
// LOGOUT
// ==========================================

function logout() {


    localStorage.removeItem(

        "access_token"

    );


    localStorage.removeItem(

        "user_name"

    );


    window.location.href = "/";

}


// ==========================================
// INITIAL LOAD
// ==========================================

loadOrders();

loadRestaurants();