# JWT Basics

A minimal Node.js/Express project demonstrating JSON Web Token (JWT) authentication from scratch — login, token issuance, and a protected route guarded by custom middleware.

Built as a learning project to understand how JWTs work under the hood: signing, verifying, and protecting routes with middleware.

## Features

- `POST /api/v1/login` — issues a signed JWT
- `GET /api/v1/dashboard` — protected route, only accessible with a valid token
- Custom authorization middleware that verifies the token on protected routes
- Custom error handling (`BadRequestError`, `UnauthenticatedError`) with a centralized error-handler middleware
- Simple static frontend (`/public`) to test login and the protected route in the browser

## Tech Stack

- Node.js / Express
- `jsonwebtoken` — signing and verifying JWTs
- `dotenv` — environment variable management
- `express-async-errors` — cleaner async error handling
- `http-status-codes`
- Vanilla JS + Axios on the frontend

## Project Structure

```
starter/
├── app.js                     # Express app entry point
├── controllers/
│   └── main.js                 # login & dashboard logic
├── middleware/
│   ├── auth.js                 # JWT verification middleware
│   ├── error-handler.js
│   └── not-found.js
├── errors/                     # custom error classes
├── routes/
│   └── main.js                 # route definitions
└── public/                     # static frontend for testing
    ├── index.html
    ├── browser-app.js
    └── styles.css
```

## Setup

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root with:
   ```
   PORT=3000
   JWT_SECRET=your_long_random_secret_here
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open `http://localhost:3000` in your browser to test login and the protected dashboard route, or use the API directly (see below).

## API

### `POST /api/v1/login`

Request body:
```json
{
  "username": "awais",
  "password": "anything"
}
```

Response:
```json
{
  "msg": "user created",
  "token": "<JWT>"
}
```

> Note: this endpoint doesn't check credentials against a real user database — it's a demo of token issuance, not full auth. Any non-empty username/password returns a valid token.

### `GET /api/v1/dashboard`

Requires header:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "msg": "Hello awais",
  "secret": "Here is your authorized data, your lucky number is 42"
}
```

Without a valid token, this returns a 401 Unauthorized error.

## How it works

1. `/login` signs a JWT containing the user's `id` and `username`, using `JWT_SECRET`, valid for 30 days.
2. The client stores the token (in `localStorage` for this demo) and sends it in the `Authorization` header on future requests.
3. The `auth` middleware verifies the token's signature on protected routes, attaches the decoded user to `req.user`, and only calls `next()` if verification succeeds — otherwise it throws an `UnauthenticatedError`.

## Notes / Limitations

This is a learning project, not production-ready auth. Known simplifications:
- No real user database or password hashing (no `bcrypt`) — `mongoose` is a listed dependency but not currently wired up to a real user model.
- Token stored in `localStorage` on the frontend, which is vulnerable to XSS — a production app would prefer an `httpOnly` cookie.
- No refresh token / token rotation — tokens are valid for 30 days with no revocation mechanism.