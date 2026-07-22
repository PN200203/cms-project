# Content Management System (CMS)

A production-ready Content Management System (CMS) built using **Next.js**, **Node.js**, **Express.js**, and **MongoDB Atlas**. The application allows authenticated administrators to manage website pages dynamically through an admin dashboard while displaying the content on a public website.

---

# 🚀 Live Demo

### 🌐 Frontend (Vercel)

https://cms-project-nine-theta.vercel.app

### 🔐 Admin Login

https://cms-project-nine-theta.vercel.app/login

### 📊 Admin Dashboard

https://cms-project-nine-theta.vercel.app/dashboard

### ⚙️ Backend API (Render)

https://cms-backend-9q9q.onrender.com

### 📂 GitHub Repository

https://github.com/PN200203/cms-project

---

# 🔑 Admin Credentials

Use the following credentials to access the CMS Dashboard.

**Email**

```
admin@gmail.com
```

**Password**

```
123456
```

---

# ✨ Features

## Authentication

- Admin Registration
- Admin Login
- JWT Authentication
- Protected Routes
- Logout

## Dashboard

- Dashboard Statistics
- Total Pages
- Published Pages
- Draft Pages

## Page Management

- Create Pages
- Edit Pages
- Delete Pages
- Publish / Draft Status
- Dynamic Slug Routing
- Search Pages
- Sort Pages

## Public Website

- Dynamic Homepage
- Dynamic About Page
- Dynamic Slug Pages
- Responsive Navigation
- Hero Section
- Footer

## Deployment

- Frontend deployed on Vercel
- Backend deployed on Render
- MongoDB Atlas Cloud Database

---

# 🛠 Tech Stack

## Frontend

- Next.js 16
- React 19
- Axios
- Redux Toolkit
- React Hook Form
- EditorJS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors

## Database

- MongoDB Atlas

## Deployment

- Vercel
- Render

---

# 📁 Project Structure

```
cms-project
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend
│   ├── src
│   │   ├── app
│   │   ├── components
│   │   ├── redux
│   │   └── services
│   ├── public
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone https://github.com/PN200203/cms-project.git

cd cms-project
```

---

# Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run the backend server:

```bash
npm run dev
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Application runs at:

```
http://localhost:3000
```

---

# Environment Variables

## Backend

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Frontend

The current deployment uses the backend URL configured in:

```
src/services/api.js
```

Backend API:

```
https://cms-backend-9q9q.onrender.com/api
```

---

# API Endpoints

## Authentication

### Register

```
POST /api/auth/register
```

### Login

```
POST /api/auth/login
```

### Logout

```
POST /api/auth/logout
```

---

## Pages

### Get All Pages

```
GET /api/pages
```

### Get Page by Slug

```
GET /api/pages/slug/:slug
```

### Get Single Page

```
GET /api/pages/:id
```

### Create Page

```
POST /api/pages
```

### Update Page

```
PUT /api/pages/:id
```

### Delete Page

```
DELETE /api/pages/:id
```

### Dashboard Statistics

```
GET /api/pages/stats
```

---

# Authentication

- JWT token generated after successful login.
- Token stored in browser Local Storage.
- Protected API requests automatically include:

```
Authorization: Bearer <token>
```

---

# Database Collections

## Admin

| Field | Type |
|--------|------|
| name | String |
| email | String |
| password | Hashed String |

---

## Pages

| Field | Type |
|--------|------|
| title | String |
| slug | String |
| content | Object |
| status | Draft / Published |
| createdAt | Date |
| updatedAt | Date |

---

# Dynamic Routing

Pages are rendered dynamically using their slug.

Examples:

```
https://cms-project-nine-theta.vercel.app/homepage_404

https://cms-project-nine-theta.vercel.app/about

https://cms-project-nine-theta.vercel.app/contact
```

Any page created with **Published** status is automatically available using:

```
/<slug>
```

---

# Deployment

## Frontend

Hosted on **Vercel**

```
https://cms-project-nine-theta.vercel.app
```

---

## Admin Login

```
https://cms-project-nine-theta.vercel.app/login
```

---

## Dashboard

```
https://cms-project-nine-theta.vercel.app/dashboard
```

---

## Backend

Hosted on **Render**

```
https://cms-backend-9q9q.onrender.com
```

---

## Database

Hosted on **MongoDB Atlas**

---

# Testing Checklist

- ✅ Admin Registration
- ✅ Admin Login
- ✅ JWT Authentication
- ✅ Protected Dashboard
- ✅ Dashboard Statistics
- ✅ Create Page
- ✅ Edit Page
- ✅ Delete Page
- ✅ Dynamic Homepage
- ✅ Dynamic Slug Pages
- ✅ Responsive Navigation
- ✅ MongoDB Atlas Integration
- ✅ Render Deployment
- ✅ Vercel Deployment

---

# Future Improvements

- Image Upload Support
- Media Library
- SEO Metadata
- User Roles & Permissions
- Page Preview
- Version History
- Drag & Drop Page Builder

---

# Author

**Neelamsetti Praveen**

GitHub: https://github.com/PN200203

---

