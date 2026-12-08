# User Authentication & JWT

A secure backend authentication system built using Node.js, Express.js, MongoDB and JSON Web Tokens (JWT).

## Live Demo

**Live API:** https://userauthenticationjwt-67l9.onrender.com

**Health Check:** https://userauthenticationjwt-67l9.onrender.com/api/health

## Features

- User Registration
- Secure password hashing using bcrypt
- User Login
- JWT-based authentication
- HTTP-only cookie authentication
- Protected user profile route
- MongoDB database integration
- Unauthorized access protection

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- Cookie Parser
- dotenv

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Access protected profile |
| GET | `/api/health` | Check API health |
| GET | `/api/welcome` | Welcome message |

## Installation & Setup

1. Clone the repository:

   `git clone https://github.com/rehanafathimaS/UserAuthenticationJWT.git`

2. Navigate to the project folder:

   `cd UserAuthenticationJWT`

3. Install dependencies:

   `npm install`

4. Create a `.env` file in the root directory:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_random_secret
   ```

5. Start the server:

   `npm start`

## Security

- Passwords are hashed using bcrypt before storage.
- JWT tokens are stored in HTTP-only cookies.
- Protected routes verify JWT tokens.
- Unauthorized requests are rejected.
- Environment variables are excluded from GitHub using `.gitignore`.

## Testing

The following features were tested successfully:

- User registration
- User login
- JWT authentication
- Protected profile access
- Unauthorized access rejection
- Live API deployment

## Deployment

Deployed using Render.

**Live URL:** https://userauthenticationjwt-67l9.onrender.com

## Author

Syed Rehana Fathima S

