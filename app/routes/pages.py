from flask import Blueprint, render_template


pages_bp = Blueprint(

    "pages",

    __name__

)


@pages_bp.route("/")
def home():

    return render_template(

        "home.html"

    )


@pages_bp.route(
    "/restaurant/<int:restaurant_id>"
)
def restaurant_page(

    restaurant_id

):

    return render_template(

        "restaurant.html",

        restaurant_id=restaurant_id

    )


@pages_bp.route("/cart")
def cart_page():

    return render_template(

        "cart.html"

    )


@pages_bp.route("/orders")
def orders_page():

    return render_template(

        "orders.html"

    )


# ==========================================
# LOGIN PAGE
# ==========================================

@pages_bp.route(

    "/auth/login"

)

def login_page():

    return render_template(

        "login.html"

    )


# ==========================================
# REGISTER PAGE
# ==========================================

@pages_bp.route(

    "/auth/register"

)

def register_page():

    return render_template(

        "register.html"

    )


# ==========================================
# ADMIN PAGE
# ==========================================

@pages_bp.route(

    "/admin"

)

def admin_page():

    return render_template(

        "admin.html"

    )