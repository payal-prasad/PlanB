# PlanB Backend API Documentation

This backend provides OTP-based authentication and user management. Below are the main API endpoints and their usage:

## 1. Register (Send OTP)
- **Endpoint:** `POST /api/auth/register`
- **Body:**
  ```json
  {
    "name": "Your Name",
    "email": "your@email.com"
  }
  ```
- **Description:** Registers a new user and sends an OTP to the provided email. If the user already exists and is not verified, a new OTP is sent.

---

## 2. Verify Registration OTP
- **Endpoint:** `POST /api/auth/verify`
- **Body:**
  ```json
  {
    "email": "your@email.com",
    "otp": "123456"
  }
  ```
- **Description:** Verifies the OTP for registration. On success, the user is marked as verified.

---

## 3. Login (Send OTP)
- **Endpoint:** `POST /api/auth/login`
- **Body:**
  ```json
  {
    "email": "your@email.com"
  }
  ```
- **Description:** Sends a login OTP to the user's email. User must be registered.

---

## 4. Verify Login OTP (Get JWT Token)
- **Endpoint:** `POST /api/auth/verify-login`
- **Body:**
  ```json
  {
    "email": "your@email.com",
    "otp": "123456"
  }
  ```
- **Description:** Verifies the OTP for login. On success, returns a JWT token for authentication.

---

## 5. Resend OTP
- **Endpoint:** `POST /api/auth/resend-otp`
- **Body:**
  ```json
  {
    "email": "your@email.com"
  }
  ```
- **Description:** Resends a new OTP to the user's email (for both registration and login).

---

## 6. Get All Users
- **Endpoint:** `GET /api/auth/users`
- **Description:** Returns a list of all users (for admin or testing purposes).

---

## Notes
- All endpoints return JSON responses.
- For protected routes, use the JWT token in the `Authorization` header as `Bearer <token>`.
- Make sure to set up your `.env` file with correct email and JWT credentials.
