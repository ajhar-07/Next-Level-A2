
# EventHive – Event & Ticket Booking Platform

EventHive is a backend API for an Event and Ticket Booking Platform. Users can register and log in as attendees or organizers. Organizers can create and manage events, while attendees can browse events and book tickets. Users can also view and cancel their bookings.

## Features

- User registration and login
- JWT-based authentication
- Role-based authorization (`attendee`, `organizer`)
- Create, read, update, and delete events
- View all events and individual event details
- Book tickets for available events
- View personal bookings
- Cancel bookings and restore available seats
- Prevent organizers from booking their own events
- Prevent booking events with insufficient seats
- Prevent cancellation after an event has passed
- Centralized error handling
- PostgreSQL database integration

## Technology Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- node-postgres (`pg`)
- JSON Web Token (JWT)
- bcrypt
- dotenv
- CORS
- tsx

## Repository

GitHub: [https://github.com/ajhar-07/Next-Level-A2](https://github.com/ajhar-07/Next-Level-A2)

## Installation and Setup

### 1. Clone the Repository

```
git clone https://github.com/ajhar-07/Next-Level-A2.git
```

### 2. Navigate to the Project Directory

```
cd Next-Level-A2
```

### 3. Install Dependencies

```
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the following variables:

```
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Replace the placeholder values with your actual PostgreSQL connection string and JWT secret.

### 5. Run the Development Server

```
npm run dev
```

The server will run at:

```
http://localhost:5000
```

## Project Structure

```
src/
├── config/
│   └── db.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
│
├── modules/
│   ├── auth/
│   │   ├── auth.route.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.interface.ts
│   │
│   ├── event/
│   │   ├── event.route.ts
│   │   ├── event.controller.ts
│   │   ├── event.service.ts
│   │   └── event.interface.ts
│   │
│   └── booking/
│       ├── booking.route.ts
│       ├── booking.controller.ts
│       ├── booking.service.ts
│       └── booking.interface.ts
│
├── utils/
│   └── AppError.ts
│
├── app.ts
└── server.ts
```

## Authentication

EventHive uses JWT-based authentication to protect private routes.

After successful login, the API returns an access token.

Include the token in the request headers:

```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### User Roles

| Role      | Permissions                                                              |
| --------- | ------------------------------------------------------------------------ |
| attendee  | Browse events, book tickets, view and cancel own bookings                |
| organizer | Create and manage own events, book tickets, view and cancel own bookings |

## API Endpoints

Base URL:

```
http://localhost:5000/api/v1
```

### 1. Authentication

| Method | Endpoint       | Description         |
| ------ | -------------- | ------------------- |
| POST   | `/auth/signup` | Register a new user |
| POST   | `/auth/login`  | Login user          |

### 2. Events

| Method | Endpoint      | Description        |
| ------ | ------------- | ------------------ |
| POST   | `/events`     | Create a new event |
| GET    | `/events`     | Get all events     |
| GET    | `/events/:id` | Get a single event |
| PATCH  | `/events/:id` | Update an event    |
| DELETE | `/events/:id` | Delete an event    |

### 3. Bookings

| Method | Endpoint               | Description                 |
| ------ | ---------------------- | --------------------------- |
| POST   | `/bookings`            | Book event tickets          |
| GET    | `/bookings`            | Get current user's bookings |
| PATCH  | `/bookings/:id/cancel` | Cancel a booking            |

## Booking Rules

- A user must be authenticated to book tickets.
- The event must exist.
- An organizer cannot book their own event.
- Tickets can only be booked for future events.
- The requested ticket quantity must be available.
- The total price is calculated automatically using the event price and ticket quantity.
- Available seats decrease after a successful booking.
- Users can only cancel their own bookings.
- A cancelled booking cannot be cancelled again.
- A booking cannot be cancelled after the event has passed.
- Available seats are restored after a successful cancellation.

## Database

EventHive uses PostgreSQL to store application data.

### Main Tables

**1. users**

Stores user information, including name, email, password, and role.

**2. events**

Stores event information, including title, description, category, date, location, total seats, available seats, price, and organizer ID.

**3. bookings**

Stores booking information, including event ID, attendee ID, tickets booked, total price, booking status, and timestamps.

## Error Handling

The API uses centralized error handling with consistent JSON responses.

Example error response:

```
{
  "success": false,
  "message": "Event not found"
}
```

Common HTTP status codes:

| Status Code | Description           |
| ----------- | --------------------- |
| 200         | Request successful    |
| 201         | Resource created      |
| 400         | Bad request           |
| 401         | Unauthorized          |
| 403         | Forbidden             |
| 404         | Resource not found    |
| 409         | Conflict              |
| 500         | Internal server error |

## API Testing

You can test the API endpoints using:

- Thunder Client
- Postman

For protected endpoints, include a valid JWT access token in the Authorization header.


## Author

## Live Deployment

**Live API URL:** https://next-level-a2-eight.vercel.app/

**Base API URL:**
```text
https://next-level-a2-eight.vercel.app/api/v1
```

The EventHive backend API is deployed on Vercel and publicly accessible.

You can use the live API URL with Postman or Thunder Client to test the available endpoints.

**Fahim Ajhar**

- GitHub: [https://github.com/ajhar-07](https://github.com/ajhar-07)
- LinkedIn: [https://www.linkedin.com/in/fahim-ajhar/](https://www.linkedin.com/in/fahim-ajhar/)

---


## Environment Variables

Create a `.env` file in the root directory and add the following environment variables:

```env
PORT=3000
JWT_SECRET=your_jwt_secret
DATABASE_URL=your_database_url
JWT_EXPIRES_IN=7d
```

For reference, a `.env.example` file is included in the project.

**Note:** Never share your actual `.env` file or expose your database credentials and JWT secret publicly.



## Interview Video

The project interview video is available at the following link:

**Interview Video:** [Watch Interview Video](https://drive.google.com/file/d/1jO8NxrEgj_1qxHU2eTxNYeC3nzoZjBiT/view?usp=sharing)


If you find this project useful, feel free to explore the repository.

**Thank you for visiting EventHive!**
