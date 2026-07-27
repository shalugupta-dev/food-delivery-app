from datetime import datetime

from app.extensions import db


class Restaurant(db.Model):

    __tablename__ = "restaurants"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    name = db.Column(
        db.String(150),
        nullable=False
    )

    description = db.Column(
        db.Text,
        nullable=True
    )

    address = db.Column(
        db.String(255),
        nullable=False
    )

    image_url = db.Column(
        db.String(500),
        nullable=True
    )

    rating = db.Column(
        db.Float,
        default=0.0
    )

    delivery_time = db.Column(
        db.Integer,
        default=30
    )

    is_active = db.Column(
        db.Boolean,
        default=True
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    foods = db.relationship(
        "Food",
        backref="restaurant",
        lazy=True,
        cascade="all, delete-orphan"
    )

    def __repr__(self):

        return f"<Restaurant {self.name}>"