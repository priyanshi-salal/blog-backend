# 📝 Blog Backend API

## 📌 About Project
This is a backend REST API for a blog application where users can create accounts, create posts, like posts, and comment on posts. It is built using Node.js, Express.js, and MongoDB.

---

## ⚙️ Features

- 👤 User can create account (Register/Login)
- 📝 Users can create posts
- ❤️ Users can like posts
- 💬 Users can comment on posts

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (for authentication)
- bcryptjs (for password hashing)

---

## 📂 Project Structure

- models/
- routes/
- controllers/
- middleware/
- server.js
- package.json

---

## 🚀 How to Run Project

### 1. Install dependencies
npm install

### 2. Create .env file
PORT=5000  
MONGO_URL=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  

### 3. Start server
npm start

---

## 📌 API Endpoints

- POST /api/users/register → Create account  
- POST /api/users/login → Login user  
- POST /api/posts → Create post  
- GET /api/posts → Get all posts  
- PUT /api/posts/like/:id → Like post  
- POST /api/posts/comment/:id → Comment on post  

---

## 👩‍💻 Author
Priyanshi Salal