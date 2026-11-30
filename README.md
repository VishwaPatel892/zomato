
# Zomato Rider Service

The **Zomato Rider Service** is a microservice responsible for managing delivery riders and handling food delivery operations in the Zomato application.

It manages rider registration, authentication, availability, location tracking, delivery assignments, and delivery status updates.

Built using **Node.js, Express.js, MongoDB, JWT, and RabbitMQ**.

---

##  Features

- Rider Registration and Login
- JWT-based Authentication
- Rider Profile Management
- Online / Offline Availability
- Rider Location Tracking
- View Available Deliveries
- Accept Delivery Assignments
- Update Delivery Status
- RabbitMQ Event Communication
- MongoDB Database Integration

---

## Tech Stack

- **Node.js** – Backend Runtime
- **Express.js** – REST API Development
- **MongoDB** – Database
- **Mongoose** – MongoDB Object Modeling
- **JWT** – Authentication
- **Bcrypt.js** – Password Hashing
- **RabbitMQ** – Microservices Communication
- **Nodemon** – Development Server

---

##  Project Structure

```text
rider-service/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── Rider.js
│   │   └── Delivery.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── rabbitmq/
│   │   ├── connection.js
│   │   ├── consumer.js
│   │   └── publisher.js
│   │
│   ├── controllers/
│   │   ├── riderController.js
│   │   └── deliveryController.js
│   │
│   ├── routes/
│   │   ├── riderRoutes.js
│   │   └── deliveryRoutes.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```
---

## 🔗 API Endpoints

### Rider Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/riders/register` | Register a new rider |
| POST | `/api/riders/login` | Rider login |

### Rider Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/riders/profile` | Get rider profile |
| PATCH | `/api/riders/availability` | Update availability |
| PATCH | `/api/riders/location` | Update rider location |

### Delivery Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/riders/deliveries` | Get available deliveries |
| PATCH | `/api/riders/deliveries/:id/accept` | Accept delivery |
| PATCH | `/api/riders/deliveries/:id/status` | Update delivery status |

### Authentication Header

Protected routes require a JWT token.

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📨 RabbitMQ Integration

The Rider Service uses RabbitMQ for communication between Zomato microservices.

**Exchange:** `zomato_events`

**Queue:** `rider_order_queue`

### Consumed Events

| Event | Description |
|---|---|
| `order.created` | Receives new order information and creates a delivery request |

### Published Events

| Event | Description |
|---|---|
| `delivery.accepted` | Rider accepts a delivery |
| `delivery.picked_up` | Rider picks up the order |
| `delivery.delivered` | Rider completes the delivery |

---

## 📦 Database Models

### Rider Model

Stores rider information:

- Name
- Email
- Phone
- Password
- Vehicle Number
- Vehicle Type
- Availability Status
- Location

### Delivery Model

Stores delivery information:

- Order ID
- Rider ID
- Restaurant ID
- Customer ID
- Delivery Address
- Delivery Status

---






