# FINO Backend

## Overview

This project is a backend system for managing financial data with role-based access control. It is designed to support a finance dashboard where different users interact with records based on their permissions.

The system focuses on clean API design, proper data handling, and enforcing access rules at the backend level.

---

## What the system does

* Manages users and their roles
* Stores and processes financial records
* Restricts actions based on user roles
* Provides summary data for a dashboard

---

## Roles and Permissions

The system defines three roles:

Viewer

* Can only view dashboard data

Analyst

* Can view financial records
* Can access summary and analytics data

Admin

* Can create, update, and delete records
* Can manage users

All permissions are enforced in the backend using middleware.

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)

---

## Project Structure

The project is organized to keep responsibilities separate:


* controllers → handles request and response
* services → contains business logic
* models → database schemas
* routes → API endpoints
* middleware → access control and authentication
* utils → helper functions
* app.js → main entry point

---

## Setup Instructions

1. Clone the repository

git clone https://github.com/Abhi-7-github/FINO_Backend.git
cd FINO_Backend/server

2. Install dependencies

npm install

3. Create a `.env` file and add:

PORT=5002
mongodb_uri=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_SIGNUP_SECRET=your_admin_key

4. Start the server

npm run dev

Server will run at:
http://localhost:5002

---

## API Endpoints

Base URL (local):
http://localhost:5002

All protected endpoints require:
Authorization: Bearer <JWT>

All API routes are prefixed with:
/api

---

### Auth

POST /api/auth/signup
Signup (supports role; admin role requires ADMIN_SIGNUP_SECRET)

POST /api/auth/login
Login

### User Management (Admin only)

POST /api/users
Create a new user

GET /api/users
Get all users

PATCH /api/users/:id
Update user role or status

DELETE /api/users/:id
Delete a user

---

### Financial Records

POST /api/records
Create a record (Admin)

GET /api/records
Get records (Analyst, Admin)

PATCH /api/records/:id
Update a record (Admin)

DELETE /api/records/:id
Delete a record (Admin)

---

### Filtering Records

Records can be filtered using query parameters:

/api/records?userId=<USER_ID>&type=income&category=food&startDate=2026-01-01&endDate=2026-12-31

To fetch records for a specific person, pass their id:
/api/records?userId=<USER_ID>

---

### Dashboard APIs

GET /api/dashboard/summary
Returns total income, total expenses, and net balance

GET /api/dashboard/category-summary
Returns totals grouped by category

GET /api/dashboard/monthly-trends
Returns data grouped by month

Dashboard endpoints also support:
- userId (admin/analyst only): /api/dashboard/summary?userId=<USER_ID>
- startDate/endDate: /api/dashboard/summary?startDate=2026-01-01&endDate=2026-12-31

---

## Data Models

User

* name
* email
* password
* role (viewer / analyst / admin)
* status (active / inactive)

Financial Record

* userId
* amount
* type (income / expense)
* category
* date
* notes

---

## Access Control

Access control is enforced using middleware.

* Viewers cannot modify any data
* Analysts can only read data
* Admins have full access

Unauthorized actions are blocked with proper responses.

---

## Validation and Error Handling

The backend handles invalid input and errors properly:

* Validates required fields
* Checks data types
* Returns correct HTTP status codes

Common responses:

400 → invalid input
401 → unauthorized
403 → forbidden
404 → not found
500 → server error

---

## Data Persistence

All data is stored in MongoDB using Mongoose schemas.
Financial records and users are stored in separate collections.

---

## Assumptions

* Each financial record belongs to a user
* Only admins can modify data
* Dates are stored in a standard format for filtering and aggregation

---

## Submission

* GitHub Repository: https://github.com/Abhi-7-github/FINO_Backend.git

---

## Final Note

This project focuses on clean backend design, correct implementation, and clear separation of responsibilities. The goal is to build a system that is easy to understand, maintain, and extend.
