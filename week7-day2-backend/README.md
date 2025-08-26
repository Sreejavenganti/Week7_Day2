<<<<<<< HEAD
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
=======
# Week7_Day2_Contacts_Management


A secure contacts management app that allows users to **register**, **log in**, and **manage their personal contact list**. Built using **React (frontend)** and **Node.js/Express with MongoDB (backend)**. Authentication is handled using **JWT (JSON Web Tokens)**.

---

## 🚀 Features

- 🔐 User Registration & Login
- ✅ JWT-based Authentication & Authorization
- 🧍 Authenticated User Access to Contacts
- 📒 Add / Edit / Delete / View Contacts
- 🔄 Axios Interceptor for Auto Token Handling
- 🧱 Reusable React Components
- 💅 UI built using Material-UI (MUI)

---

## 🧪 Tech Stack

### Frontend:
- React
- React Router
- Axios
- Material-UI (MUI)

### Backend:
- Node.js
- Express.js
- MongoDB + Mongoose
- bcryptjs (for password hashing)
- jsonwebtoken (for JWT authentication)

---



## 📂 Folder Structure

/backend
/models
├── User.js
└── Contact.js
/routes
├── auth.js
└── contacts.js
/middleware
└── auth.js
.env
server.js

/frontend
/pages
├── Auth.js
└── Dashboard.js
/components
├── ContactForm.js
└── ContactList.js
/context
└── AuthContext.js
/utils
└── axios.js
App.js



---

## ⚙️ Getting Started

### 🔧 Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend

Install dependencies:

npm install


Create a .env file:

PORT=5000
MONGO_URI=mongodb://localhost:27017/contactsdb
JWT_SECRET=your_jwt_secret


Start the server:

npm start

💻 Frontend Setup

Navigate to the frontend directory:

cd frontend


Install dependencies:

npm install


Start the frontend:

npm start

🔐 JWT Authentication

On successful login, a JWT token is issued and stored in localStorage.

All contact-related routes are protected by a middleware that verifies the token.

Axios interceptors automatically include the token in each request.

🧑‍💻 UI Prototyping

The UI was designed with Material-UI (MUI) components for a clean, responsive experience:

Login/Register Forms

Dashboard with Add/Edit/Delete Contacts

Contact List Rendering and Styling

Input validation and layout consistency

✅ User Stories Implemented

 User Registration with email and password

 Login with JWT token handling

 Protected contact management dashboard

 Add new contacts

 Edit and update existing contacts

 Delete contacts

 UI built with reusable components

📸 Screenshots

🔐 Login/Register Page

📇 Dashboard Page

📘 Sample User (for testing)
Email: shiva@gmail.com
Password: your_password_here


You can also register a new user on the frontend.
>>>>>>> 486c1b6e4852d03dd25d1eabc67c38b124d23aa1
