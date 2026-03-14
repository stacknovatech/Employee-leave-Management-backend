# Employee Leave Management System - Backend API

A scalable, production-ready backend built with **Node.js**, **Express.js**, and **MongoDB** for managing employee leave requests with role-based authentication.

## Features

- **JWT Authentication** — Secure registration, login, and protected routes
- **Role-Based Access Control** — Separate flows for employees and managers
- **Leave Request Workflow** — Create, approve, reject with balance tracking
- **Leave Balance Management** — Auto-created on registration with default allocations
- **Modular Architecture** — Clean separation by feature module

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Web framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Jest + Supertest | Testing |

## Getting Started

### Prerequisites
- Node.js v16+
- MongoDB running locally or a MongoDB Atlas URI

### Installation

```bash
cd backend
npm install
```

### Environment Variables

Create a `.env` file in the root:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/leave-management
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### Run Development Server

```bash
npm run dev
```

### Run Tests

```bash
npm test
```

## API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Authenticated |

### Leave (Employee)
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/leave/request` | Employee |
| GET | `/api/leave/my-requests` | Employee |
| GET | `/api/leave/balance` | Employee |
| GET | `/api/leave/calendar` | Employee |

### Manager
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/api/manager/team-requests` | Manager |
| PUT | `/api/manager/leave/:id/approve` | Manager |
| PUT | `/api/manager/leave/:id/reject` | Manager |

## Project Structure

```
backend/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   ├── constants/
│   │   ├── roles.js
│   │   ├── leaveTypes.js
│   │   └── statusTypes.js
│   ├── models/
│   │   ├── User.js
│   │   ├── LeaveRequest.js
│   │   └── LeaveBalance.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── error.middleware.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── calculateLeaveDays.js
│   │   └── responseHandler.js
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── leave/
│   │   └── manager/
│   └── tests/
│       ├── auth.test.js
│       ├── leave.test.js
│       └── manager.test.js
├── .env
├── .gitignore
├── package.json
└── README.md
```
