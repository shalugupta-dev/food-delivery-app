from datetime import datetime

from app.extensions import db


class CartItem(db.Model):

    __tablename__ = "cart_items"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    user_id = db.Column(
        db.Integer,
        db.ForeignKey(
            "users.id"
        ),
        nullable=False
    )

    food_id = db.Column(
        db.Integer,
        db.ForeignKey(
            "foods.id"
        ),
        nullable=False
    )

    quantity = db.Column(
        db.Integer,
        default=1,
        nullable=False
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    food = db.relationship(
        "Food",
        backref="cart_items"
    )