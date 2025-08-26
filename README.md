Contacts Management App

A secure React + Node.js full-stack contacts manager with JWT authentication. Developed as part of Wipro NGA .NET Aug 24 – Week 7 Day 2 assignment.

🧠 Project Summary

This app allows users to:

Register & log in using email and password.

Authenticate with JWT and manage sessions securely.

Create, view, update, and delete contacts.

Use a responsive and clean UI built with Material-UI.

Leverage Axios interceptors to automatically handle authentication tokens.

📁 Folder Structure
.
├── backend
│   ├── models
│   │   ├── User.js
│   │   └── Contact.js
│   ├── routes
│   │   ├── auth.js
│   │   └── contacts.js
│   ├── middleware
│   │   └── auth.js
│   ├── .env
│   └── server.js
├── frontend
│   ├── src
│   │   ├── pages
│   │   │   ├── Auth.js
│   │   │   └── Dashboard.js
│   │   ├── components
│   │   │   ├── ContactForm.js
│   │   │   └── ContactList.js
│   │   ├── context
│   │   │   └── AuthContext.js
│   │   └── utils
│   │       └── axios.js
│   └── App.js
└── README.md

🔧 How to Run the Project Locally
⚙️ Backend Setup
cd backend
npm install


Create a .env file in the backend/ folder:

PORT=5000
MONGO_URI=mongodb://localhost:27017/contactsdb
JWT_SECRET=your_jwt_secret


Then start the backend server:

npm start


The backend will run on http://localhost:5000

💻 Frontend Setup
cd frontend
npm install
npm start


The frontend will run on http://localhost:3000

🔐 JWT Authentication Flow

On login, the backend returns a signed JWT token.

The frontend stores it in localStorage.

All protected API requests (e.g., /api/contacts) include this token in the Authorization header.

The backend middleware (auth.js) verifies this token before allowing access to contacts.

🧪 User Stories Covered

✅ Register as a new user

✅ Login with email & password

✅ View all contacts

✅ Add a new contact

✅ Edit existing contact

✅ Delete a contact

✅ Use Material-UI for styling

✅ Use React Router & Context API for navigation and auth state



📦 Dependencies Used
Frontend:

React

Axios

React Router

Material-UI (@mui/material)

Backend:

Express

MongoDB (Mongoose)

bcryptjs

jsonwebtoken

dotenv

cors

🧑‍💻 Sample Test User
Email: shiva@gmail.com
Password: your_password_here
