from datetime import datetime

from app.extensions import db


class Food(db.Model):

    __tablename__ = "foods"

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

    price = db.Column(
        db.Float,
        nullable=False
    )

    image_url = db.Column(
        db.String(500),
        nullable=True
    )

    category = db.Column(
        db.String(100),
        nullable=True
    )

    is_available = db.Column(
        db.Boolean,
        default=True
    )

    restaurant_id = db.Column(

        db.Integer,

        db.ForeignKey(
            "restaurants.id"
        ),

        nullable=False

    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):

        return f"<Food {self.name}>"