# Next.js 16 Authentication App

A complete login and signup application built with Next.js 16 with proper routing and a dashboard.

## Features

- Login page with email and password validation
- Sign up page with password confirmation
- Dashboard with user information
- Local storage for user session management
- Protected routing (redirects to login if not authenticated)
- Responsive design
- Clean and modern UI

## Project Structure

```
next-signup/
├── app/
│   ├── (auth)/               # Auth group layout
│   │   ├── login/
│   │   │   └── page.tsx     # Login page
│   │   ├── signup/
│   │   │   └── page.tsx     # Sign up page
│   │   └── layout.tsx       # Auth layout
│   ├── dashboard/
│   │   └── page.tsx         # Dashboard (protected)
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── public/                  # Public assets
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Installation

1. Navigate to the project directory:
```bash
cd next-signup
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Pages & Routes

- **Home** - `/` - Welcome page with links to login and signup
- **Login** - `/login` - User login page
- **Sign Up** - `/signup` - User registration page
- **Dashboard** - `/dashboard` - Protected dashboard (only accessible after login)

## How It Works

1. **Home Page** - User sees welcome message with Login/Signup options
2. **Sign Up** - User creates an account with name, email, and password
3. **Login** - User logs in with email and password
4. **Dashboard** - After successful authentication, user is redirected to dashboard showing:
   - Welcome message with user's name
   - Account information (email, name, signup/login date)
   - Logout button
5. **Session Management** - User data is stored in localStorage for demonstration purposes

## Validation

### Sign Up Form
- All fields are required
- Email must be valid format
- Password must be at least 6 characters
- Password confirmation must match

### Login Form
- Email and password are required
- Email must be valid format
- Password must be at least 6 characters

## Security Note

This is a demonstration application. In production:
- Use proper backend authentication with JWT tokens
- Never store passwords in localStorage
- Use secure HTTPS connections
- Implement proper session management
- Use environment variables for sensitive data

## Building for Production

```bash
npm run build
npm start
```

## License

MIT
