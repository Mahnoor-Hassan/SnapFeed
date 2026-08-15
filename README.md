# 📸 SnapFeed

SnapFeed is a full-stack image-sharing web application where users can upload images with captions and view them in a dynamic feed.

## ✨ Features

- 📷 Upload images
- 📝 Add captions to posts
- 📰 View posts in a dynamic feed
- ☁️ Image storage using ImageKit
- 🗄️ MongoDB database integration
- 🔄 REST API for frontend-backend communication

## 🛠️ Tech Stack

- React.js
- Vite
- Axios
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- ImageKit

## 🚀 Getting Started

### Clone the Repository

```bash
git clone git@github.com:Mahnoor-Hassan/SnapFeed.git
cd SnapFeed
```

### Install Dependencies

```bash
cd Backend
npm install
cd ../Frontend
npm install
```

### Environment Variables

Create a `.env` file inside the `Backend` folder:

```env
MONGODB_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

**Do not upload your `.env` file to GitHub.**

### Run the Backend

```bash
cd Backend
npx nodemon server.js
```

Backend runs on:

```text
http://localhost:3000
```

### Run the Frontend

Open another terminal:

```bash
cd Frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/create-post` | Create a new post with image and caption |
| GET | `/posts` | Fetch all posts |

## 📂 Project Structure

```text
SnapFeed/
├── Backend/
│   ├── src/
│   ├── server.js
│   └── package.json
├── Frontend/
│   ├── src/
│   └── package.json
└── .gitignore
```

## 🎯 Purpose

SnapFeed is a learning project built to practice full-stack development, REST APIs, MongoDB, image uploading, and connecting a React frontend with a Node.js and Express backend.

## 👩‍💻 Author

**Mahnoor Hassan**

Software Engineering Student | MERN Stack Learner | Python & AI/ML Enthusiast 🚀
