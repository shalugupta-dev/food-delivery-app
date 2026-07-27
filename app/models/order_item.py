from app.extensions import db


class OrderItem(db.Model):

    __tablename__ = "order_items"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    order_id = db.Column(
        db.Integer,
        db.ForeignKey(
            "orders.id"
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
        nullable=False
    )

    price = db.Column(
        db.Float,
        nullable=False
    )

    food = db.relationship(
        "Food"
    )