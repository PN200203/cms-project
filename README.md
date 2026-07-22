# RenewCred CMS

## Project Overview

RenewCred CMS is a production-ready Content Management System (CMS) built using **Next.js**, **Express.js**, and **MongoDB**. It enables authenticated administrators to manage website content dynamically through an admin dashboard.

The public-facing website retrieves all content through backend APIs instead of using hardcoded data, making the website fully manageable from the CMS.

---

## Features

### Authentication
- Admin Login
- Admin Logout
- JWT-based Authentication
- Protected Admin Routes

### Dashboard
- Dashboard Statistics
- Total Pages
- Published Pages
- Draft Pages

### Content Management
- Create Pages
- Edit Pages
- Delete Pages
- Publish/Draft Status
- Dynamic Slug-based Routing

### Rich Content Support
- Headings
- Paragraphs
- Lists
- Tables
- Multiple Content Blocks

### Public Website
- Dynamic Homepage
- Dynamic Navigation Menu
- Slug-based Dynamic Pages
- 404 Page Handling
- Empty Content Handling

### Additional Features
- Search Pages
- Sort Pages (A-Z / Z-A)
- Responsive Admin Panel
- Production Build Ready

---

# Technology Stack

## Frontend
- Next.js (App Router)
- React
- Axios
- Redux Toolkit

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- Mongoose

## Authentication
- JSON Web Token (JWT)

---

# Project Structure

```
cms-project/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── services/
│   │   └── store/
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>

cd cms-project
```

---

## Backend Setup

```bash
cd backend

npm install

npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

# Production Build

Frontend

```bash
npm run build

npm start
```

Backend

```bash
npm start
```

---

# Environment Variables

## Backend (.env)

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/cms_db

JWT_SECRET=your_jwt_secret
```

---

## Frontend (.env.example)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

# API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/login |

---

## Pages

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/pages | Get all pages |
| GET | /api/pages/:id | Get page by ID |
| GET | /api/pages/slug/:slug | Get page by slug |
| POST | /api/pages | Create page |
| PUT | /api/pages/:id | Update page |
| DELETE | /api/pages/:id | Delete page |
| GET | /api/pages/stats | Dashboard statistics |

---

# Admin Features

- Dashboard
- Create Page
- Edit Page
- Delete Page
- Publish/Draft Status
- Search Pages
- Sort Pages
- Dashboard Statistics

---

# Public Website Features

- Dynamic Homepage
- Dynamic Navigation
- Dynamic Slug Pages
- Rich Content Rendering
- 404 Page
- Empty State Handling

---

# Authentication Flow

```
Admin Login
      │
      ▼
JWT Token Generated
      │
      ▼
Stored in Local Storage
      │
      ▼
Protected API Requests
      │
      ▼
Authenticated Admin Dashboard
```

---

# Architecture Overview

```
             Next.js Frontend
                     │
                 Axios API
                     │
               Express Backend
                     │
                 Mongoose ODM
                     │
                  MongoDB
```

---

# Assumptions

- MongoDB is running locally.
- Backend runs on port 5000.
- Frontend runs on port 3000.
- Administrator account already exists.
- JWT is stored in Local Storage.

---

# Sample Credentials

```
Email:
admin@gmail.com

Password:
123456
```

> Replace these with the actual credentials used in your project.

---

# Screenshots

You can include screenshots of:

- Login Page
- Dashboard
- Pages List
- Create Page
- Edit Page
- Public Website

---

# Future Improvements

- Image Upload Support
- Media Library
- Rich Text Editor
- Nested Lists
- Mathematical Equation Support
- SEO Metadata Management
- Version History
- Role-Based Access Control
- User Management
- Content Scheduling

---

# Technology Decisions

### Next.js

Chosen for server-side rendering, routing, and production-ready frontend architecture.

### Express.js

Provides a lightweight and scalable REST API.

### MongoDB

Offers flexible document-based storage suitable for dynamic page content.

### JWT Authentication

Secures admin routes without maintaining server-side sessions.

---

# Deliverables

- Source Code
- GitHub Repository
- README
- Environment Variable Templates
- Sample Credentials

---

# Author

**Neelamsetti Praveen**

CMS Project built using **Next.js**, **Express.js**, and **MongoDB**.