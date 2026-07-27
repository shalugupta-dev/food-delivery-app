document.addEventListener("DOMContentLoaded", function () {
loadCart();
updateCartCount();
});

/* ==========================================
LOAD CART
========================================== */

async function loadCart() {
const token = localStorage.getItem("access_token");

``
if (!token) {
    window.location.href = "/auth/login";
    return;
}

try {
    const response = await fetch("/api/cart/", {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    const container = document.getElementById("cart-container");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (!data.items || data.items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty 🛒</h2>
                <a href="/">Explore Restaurants</a>
            </div>
        `;

        updateCartCount();
        updateCheckoutButton();

        const totalElement = document.getElementById("cart-total");

        if (totalElement) {
            totalElement.innerHTML = "";
        }

        return;
    }

    data.items.forEach(function (item) {
        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-item-image">
                ${item.image_url || "🍽️"}
            </div>

            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>

            <div class="cart-quantity">
                <input
                    type="number"
                    value="${item.quantity}"
                    min="1"
                    onchange="updateQuantity(${item.id}, this.value)"
                >
            </div>

            <strong>
                ₹${item.item_total}
            </strong>

            <button
                class="remove-btn"
                onclick="removeItem(${item.id})"
            >
                Remove
            </button>
        `;

        container.appendChild(cartItem);
    });

    const totalElement = document.getElementById("cart-total");

    if (totalElement) {
        totalElement.innerHTML = `
            <h2>
                Total: ₹${data.total}
            </h2>
        `;
    }

    updateCartCount();
    updateCheckoutButton();

} catch (error) {
    console.error("Cart error:", error);

    showToast(
        "Unable to load cart ❌",
        "error"
    );
}
```

}

/* ==========================================
UPDATE QUANTITY
========================================== */

async function updateQuantity(itemId, quantity) {
const token = localStorage.getItem("access_token");

```
const newQuantity = Number(quantity);

if (newQuantity < 1) {
    showToast(
        "Quantity must be at least 1",
        "error"
    );

    loadCart();
    return;
}

try {
    const response = await fetch(`/api/cart/${itemId}`, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },

        body: JSON.stringify({
            quantity: newQuantity
        })
    });

    const data = await response.json();

    if (!response.ok) {
        showToast(
            data.message || "Update failed ❌",
            "error"
        );

        return;
    }

    showToast(
        "Cart updated ✅",
        "success"
    );

    loadCart();

} catch (error) {
    console.error(
        "Quantity update error:",
        error
    );

    showToast(
        "Something went wrong ❌",
        "error"
    );
}
```

}

/* ==========================================
REMOVE ITEM
========================================== */

async function removeItem(itemId) {
const token = localStorage.getItem("access_token");

```
try {
    const response = await fetch(`/api/cart/${itemId}`, {
        method: "DELETE",

        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        showToast(
            data.message || "Remove failed ❌",
            "error"
        );

        return;
    }

    showToast(
        "Item removed from cart 🗑️",
        "success"
    );

    loadCart();

} catch (error) {
    console.error(
        "Remove item error:",
        error
    );

    showToast(
        "Something went wrong ❌",
        "error"
    );
}
```

}

/* ==========================================
CHECKOUT
========================================== */

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {
checkoutButton.addEventListener(
"click",
checkout
);
}

async function checkout() {
const token = localStorage.getItem("access_token");

```
if (!token) {
    window.location.href = "/auth/login";
    return;
}

try {
    const response = await fetch(
        "/api/orders/checkout",
        {
            method: "POST",

            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (response.ok) {
        showToast(
            "Order placed successfully 🎉",
            "success"
        );

        setTimeout(
            function () {
                window.location.href = "/orders";
            },
            1000
        );

    } else {
        showToast(
            data.message || "Checkout failed ❌",
            "error"
        );
    }

} catch (error) {
    console.error(
        "Checkout error:",
        error
    );

    showToast(
        "Something went wrong ❌",
        "error"
    );
}
```

}

/* ==========================================
CART COUNT
========================================== */

async function updateCartCount() {
const token = localStorage.getItem("access_token");

```
if (!token) {
    return;
}

try {
    const response = await fetch(
        "/api/cart/",
        {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    const cartLinks = document.querySelectorAll(
        'a[href="/cart"]'
    );

    let totalQuantity = 0;

    if (data.items) {
        data.items.forEach(
            function (item) {
                totalQuantity += Number(
                    item.quantity
                );
            }
        );
    }

    cartLinks.forEach(
        function (link) {
            link.innerHTML =
                `🛒 Cart (${totalQuantity})`;
        }
    );

} catch (error) {
    console.error(
        "Cart count error:",
        error
    );
}
```

}

/* ==========================================
CHECKOUT BUTTON STATE
========================================== */

function updateCheckoutButton() {
const button = document.getElementById(
"checkout-btn"
);

```
if (!button) {
    return;
}

const emptyCart = document.querySelector(
    ".empty-cart"
);

button.disabled = Boolean(emptyCart);
```

}

/* ==========================================
TOAST NOTIFICATION
========================================== */

function showToast(
message,
type = "success"
) {
let toast = document.getElementById(
"toast"
);

```
if (!toast) {
    toast = document.createElement(
        "div"
    );

    toast.id = "toast";

    document.body.appendChild(
        toast
    );
}

toast.className =
    `toast ${type}`;

toast.textContent =
    message;

toast.classList.add(
    "show"
);

setTimeout(
    function () {
        toast.classList.remove(
            "show"
        );
    },
    2500
);
``

}
