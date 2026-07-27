document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadOrders();

    }
);


// ==========================================
// ORDER STATUS FLOW
// ==========================================

const orderStatuses = [

    "placed",

    "confirmed",

    "preparing",

    "out_for_delivery",

    "delivered"

];


// ==========================================
// LOAD ORDERS
// ==========================================

async function loadOrders() {

    const token =
        localStorage.getItem(
            "access_token"
        );


    if (!token) {

        window.location.href =
            "/auth/login";

        return;

    }


    try {

        const response =
            await fetch(

                "/api/orders/",

                {

                    headers: {

                        "Authorization":
                        `Bearer ${token}`

                    }

                }

            );


        const data =
            await response.json();


        const container =
            document.getElementById(
                "orders-container"
            );


        container.innerHTML =
            "";


        if (

            !data.orders ||

            data.orders.length === 0

        ) {

            container.innerHTML = `

                <div
                    class="empty-state"
                >

                    <h2>
                        No orders yet 📦
                    </h2>


                    <a
                        href="/"
                    >

                        Explore Restaurants

                    </a>

                </div>

            `;


            return;

        }


        data.orders.forEach(

            function (order) {


                const orderCard =
                    document.createElement(
                        "div"
                    );


                orderCard.className =
                    "order-card";


                let itemsHTML =
                    "";


                order.items.forEach(

                    function (item) {

                        itemsHTML += `

                            <div
                                class="order-item"
                            >

                                <span>

                                    ${
                                        item.food_name
                                    }

                                </span>


                                <span>

                                    ${
                                        item.quantity
                                    }

                                    × ₹

                                    ${
                                        item.price
                                    }

                                </span>

                            </div>

                        `;

                    }

                );


                const trackingHTML =
                    createTrackingTimeline(
                        order.status
                    );


                orderCard.innerHTML = `

                    <div
                        class="order-header"
                    >

                        <h3>

                            Order #${
                                order.id
                            }

                        </h3>


                        <span
                            class="order-status"
                        >

                            ${
                                formatStatus(
                                    order.status
                                )
                            }

                        </span>

                    </div>


                    <div
                        class="order-items"
                    >

                        ${
                            itemsHTML
                        }

                    </div>


                    <div
                        class="order-tracking"
                    >

                        <h4>

                            Order Tracking

                        </h4>


                        ${
                            trackingHTML
                        }

                    </div>


                    <div
                        class="order-footer"
                    >

                        <strong>

                            Total:

                            ₹${
                                order.total_amount
                            }

                        </strong>


                        <small>

                            ${
                                order.created_at

                                ? new Date(
                                    order.created_at
                                ).toLocaleString()

                                : "N/A"

                            }

                        </small>

                    </div>

                `;


                container.appendChild(
                    orderCard
                );

            }

        );

    }

    catch (
        error
    ) {

        console.error(

            "Orders error:",

            error

        );

    }

}


// ==========================================
// CREATE TRACKING TIMELINE
// ==========================================

function createTrackingTimeline(
    currentStatus
) {


    if (
        currentStatus ===
        "cancelled"
    ) {

        return `

            <div
                class="cancelled-order"
            >

                ❌ Order Cancelled

            </div>

        `;

    }


    const currentIndex =
        orderStatuses.indexOf(
            currentStatus
        );


    let timelineHTML =
        "";


    orderStatuses.forEach(

        function (
            status,
            index
        ) {


            let statusClass =
                "";


            if (
                index <
                currentIndex
            ) {

                statusClass =
                    "completed";

            }


            else if (
                index ===
                currentIndex
            ) {

                statusClass =
                    "active";

            }


            timelineHTML += `

                <div
                    class="tracking-step
                    ${statusClass}"
                >

                    <div
                        class="tracking-circle"
                    >

                        ${
                            index <
                            currentIndex

                            ? "✓"

                            : index ===
                              currentIndex

                            ? "●"

                            : "○"

                        }

                    </div>


                    <div
                        class="tracking-label"
                    >

                        ${
                            formatStatus(
                                status
                            )
                        }

                    </div>

                </div>

            `;


            if (
                index <
                orderStatuses.length -
                1
            ) {

                timelineHTML += `

                    <div
                        class="tracking-line
                        ${
                            index <
                            currentIndex

                            ? "completed"

                            : ""

                        }"
                    >

                    </div>

                `;

            }

        }

    );


    return `

        <div
            class="tracking-timeline"
        >

            ${
                timelineHTML
            }

        </div>

    `;

}


// ==========================================
// FORMAT STATUS
// ==========================================

function formatStatus(
    status
) {

    return status

        .replaceAll(
            "_",
            " "
        )

        .replace(
            /^\w/,
            function (
                character
            ) {

                return character
                    .toUpperCase();

            }

        );

}