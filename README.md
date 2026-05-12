# Auth API

![License: MIT](https://img.shields.io/badge/License-MIT-6C63FF.svg)
![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-6+-brightgreen.svg)

A production-ready JWT Authentication REST API built with Node.js, Express, and MongoDB.

## Features

- User Registration & Login
- JWT Access Token + Refresh Token
- Password Hashing with bcrypt
- Change Password
- Update Profile
- Delete Account
- Rate Limiting
- Input Validation

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- express-validator

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/auth-api.git
cd auth-api
npm install
```

### 2. Setup Environment

```bash
cp .env.example .env
```

Edit `.env` with your values:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/authdb
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRES_IN=30d
```

### 3. Run

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/refresh-token` | Refresh access token |
| POST | `/api/auth/logout` | Logout (requires token) |

### User (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/profile` | Get profile |
| PUT | `/api/user/profile` | Update profile |
| PUT | `/api/user/change-password` | Change password |
| DELETE | `/api/user/account` | Delete account |

## Request Examples

### Register
```json
POST /api/auth/register
{
  "name": "Ankit Bishnoi",
  "email": "ankit@example.com",
  "password": "secret123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "ankit@example.com",
  "password": "secret123"
}
```

### Protected Route
```
GET /api/user/profile
Authorization: Bearer <accessToken>
```

## License

MIT © [Ankit Bishnoi](https://github.com/ankitkhileryy)
