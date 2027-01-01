# Blood Bank Management System

A full-stack Blood Bank web application built with React, Node.js, Express and MongoDB.

## Features

- Premium dark responsive UI
- Register and login with JWT authentication
- Role-based access for User, Donor, Hospital and Organization
- Search blood stock by blood group and city
- Search available donors by blood group and city
- Donor profile with availability toggle
- Donation requests with organization approval/rejection
- Blood requests with stock checking before approval
- My Requests with cancel option
- Donor donation history
- Organization donation and blood request history
- Edit profile
- Forgot password with email reset link
- Form validation and success/error messages

## Tech Stack

- Frontend: React, Vite, React Router, Axios, CSS
- Backend: Node.js, Express
- Database: MongoDB Atlas, Mongoose
- Authentication: JWT, bcryptjs

## Project Structure

```text
Blood_Bank/
  client/   React frontend
  server/   Express backend
```

## Setup
  
Backend
cd server
npm install
node server.js

Create server/.env:
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password


Frontend
cd client
npm install
npm run dev

Open http://localhost:5173

## Screenshots

### Home
![Home](snapshots/Home.png)

### Dashboard
![Dashboard](snapshots/Dashboard.png)

### Blood Stock
![Blood Stock](snapshots/Stock.png)

### Donors
![Donors](snapshots/Donors.png)

