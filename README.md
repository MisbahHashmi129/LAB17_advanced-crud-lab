# LAB17_advanced-crud-lab

A full-stack web application built with **React**, **Node.js (Express)**, and **MySQL** to perform CRUD operations, filter students by email, and optimize database queries using composite indexing.

## Tech Stack
- **Frontend:** React.js, Axios, CSS
- **Backend:** Node.js, Express.js, MySQL2
- **Database:** MySQL 8.0

## Key Features
- **Full CRUD Operations:** Add, view, edit, and delete student records (`name` and `email`).
- **Real-Time Email Search:** Filter students dynamically by email in the React interface.
- **Database Indexing:** Created a composite index `idx_name_email` on `(name, email)` to improve query lookup speed.

## Project Structure
- `backend-1/` — Express REST API and MySQL database connection (`index.js`).
- `frontend-1/` — React UI with CRUD form, search bar, and custom styling (`src/App.js`, `src/App.css`).

## How to Run Locally
1. **Database Setup:**
   ```sql
   CREATE DATABASE advanced_crud_lab;
   USE advanced_crud_lab;
   CREATE TABLE students (
     id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(100),
     email VARCHAR(100)
   );
   CREATE INDEX idx_name_email ON students(name, email);
   ```
2. **Backend Setup:**
   ```bash
   cd backend-1
   npm install
   node index.js
   ```
3. **Frontend Setup:**
   ```bash
   cd frontend-1
   npm install
   npm start
   ```

## Indexing Performance Comparison (`EXPLAIN`)
- **Without Index:** Performed a full table scan (`type: ALL`, `key: NULL`).
- **With Composite Index (`idx_name_email`):** Used direct index lookup (`type: ref`, `key: idx_name_email`), reducing scanned rows and improving efficiency.
