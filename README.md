# 🍔 FoodExpress – Food Delivery Web Application

FoodExpress is a full-stack food delivery web application built with Python and Flask.

Users can browse restaurants, view food menus, add items to their cart, place orders, and track their order history. The application also includes an admin dashboard for managing restaurants and updating order statuses.

---

## 🚀 Features

### 👤 User Features

* User registration
* User login with JWT authentication
* Secure protected APIs
* Browse restaurants
* View restaurant menus
* Search restaurants
* Filter restaurants by category
* Add food items to cart
* Update cart quantity
* Remove items from cart
* Checkout and place orders
* View order history
* Logout functionality

---

### 🛠️ Admin Features

* Admin authentication
* Admin dashboard
* View all orders
* View all restaurants
* Update order status

Available order statuses:

* Placed
* Confirmed
* Preparing
* Out for Delivery
* Delivered
* Cancelled

---

## 🧰 Tech Stack

### Backend

* Python
* Flask
* Flask-SQLAlchemy
* Flask-JWT-Extended

### Frontend

* HTML5
* CSS3
* JavaScript

### Database

* MySQL

### Authentication

* JSON Web Tokens (JWT)

### Tools

* Git
* GitHub
* Postman
* VS Code

---

## 📁 Project Structure

```text
food-delivery-app/
│
├── app/
│   │
│   ├── models/
│   │   ├── user.py
│   │   ├── restaurant.py
│   │   ├── food.py
│   │   ├── cart.py
│   │   ├── order.py
│   │   └── order_item.py
│   │
│   ├── routes/
│   │   ├── auth.py
│   │   ├── restaurant.py
│   │   ├── cart.py
│   │   ├── orders.py
│   │   └── admin.py
│   │
│   ├── extensions.py
│   └── __init__.py
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── home.js
│       ├── login.js
│       ├── register.js
│       ├── restaurant.js
│       ├── cart.js
│       ├── orders.js
│       └── admin.js
│
├── templates/
│   ├── home.html
│   ├── login.html
│   ├── register.html
│   ├── restaurant.html
│   ├── cart.html
│   ├── orders.html
│   └── admin.html
│
├── run.py
├── requirements.txt
├── .env.example
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd food-delivery-app
```

---

### 2. Create a Virtual Environment

Windows:

```bash
python -m venv venv
```

Activate the virtual environment:

```bash
venv\Scripts\activate
```

Linux/macOS:

```bash
python3 -m venv venv
```

```bash
source venv/bin/activate
```

---

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
SECRET_KEY=your_secret_key

JWT_SECRET_KEY=your_jwt_secret_key

DATABASE_URL=mysql+pymysql://username:password@localhost/database_name
```

Never upload your real `.env` file to GitHub.

---

## 🗄️ Database Setup

Create a MySQL database:

```sql
CREATE DATABASE foodexpress;
```

Update your database connection inside the `.env` file.

Then run the application.

---

## ▶️ Run the Application

```bash
python run.py
```

Open your browser:

```text
http://127.0.0.1:5000
```

---

## 🔑 Application Flow

```text
Register
   ↓
Login
   ↓
Browse Restaurants
   ↓
View Menu
   ↓
Add Food to Cart
   ↓
Update Cart
   ↓
Checkout
   ↓
Order Placed
   ↓
View Order History
```

---

## 👨‍💻 Admin Flow

```text
Admin Login
     ↓
Admin Dashboard
     ↓
View Orders
     ↓
Update Order Status
     ↓
Delivered / Cancelled
```

---

## 📸 Screenshots

Add screenshots of your application here:

```text
screenshots/
├── home.png
├── login.png
├── register.png
├── restaurant-menu.png
├── cart.png
├── orders.png
└── admin-dashboard.png
```

Example:

```markdown
![Home Page](screenshots/home.png)
```

---

## 🔒 Security Features

* JWT-based authentication
* Protected user APIs
* Admin role-based access control
* Password hashing
* Environment variables for sensitive configuration
* Unauthorized access protection

---

## 📚 What I Learned

While building this project, I worked with:

* Flask application structure
* REST API development
* JWT authentication
* SQLAlchemy models and relationships
* MySQL database integration
* CRUD operations
* JavaScript Fetch API
* Frontend and backend integration
* Shopping cart logic
* Order management
* Role-based authorization
* Admin dashboard development

---

## 🔮 Future Improvements

* Online payment integration
* Restaurant owner dashboard
* Real-time order tracking
* Food reviews and ratings
* Order cancellation
* Email notifications
* Docker deployment
* Cloud deployment
* Redis caching
* REST API documentation with Swagger

---

## 👨‍💻 Author

### Shalu Gupta

Computer Science Graduate | MCA Student | Python Backend Developer

* GitHub: https://github.com/shalugupta-dev
* LinkedIn: https://linkedin.com/in/shalugupta76

---

## ⭐ Support

If you found this project useful, please give it a ⭐ on GitHub.
