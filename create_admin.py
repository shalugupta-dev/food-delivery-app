from app import create_app

from app.extensions import db, bcrypt

from app.models.user import User


app = create_app()


with app.app_context():

    admin = User.query.filter_by(

        email="admin@foodexpress.com"

    ).first()


    if admin:

        print(
            "Admin already exists"
        )


    else:

        password = bcrypt.generate_password_hash(

            "admin123"

        ).decode(
            "utf-8"
        )


        admin = User(

            full_name="Admin",

            email="admin@foodexpress.com",

            password=password,

            role="admin"

        )


        db.session.add(
            admin
        )


        db.session.commit()


        print(
            "Admin created successfully"
        )