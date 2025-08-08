# 📝 Quora-Style CRUD App

A simple web app like **Quora** built with **Node.js**, **Express**, and **EJS**. You can **add**, **view**, **edit**, and **delete** posts. Each post has a username and content.

---

## 🚀 What It Does

- ➕ Add a new post
- 📄 View all posts or a single post
- ✏️ Edit a post's content
- ❌ Delete a post

---

## 🧰 Tech Used

- **Node.js** – Server-side JavaScript
- **Express.js** – Web framework
- **EJS** – Templating engine
- **UUID** – Unique ID generator for each post
- **Method-Override** – To support PUT & DELETE in forms

---

## 📁 Folder Structure

```
quora-style-crud-app/
├── views/        # EJS pages
├── public/       # Static files (CSS/images)
├── app.js        # Main server code
├── package.json  # Project info and dependencies
└── README.md     # This file
```

---

## 🛠️ How to Run the App

1. **Clone this project**
   ```bash
   git clone https://github.com/your-username/quora-style-crud-app.git
   cd quora-style-crud-app
   ```

2. **Install required packages**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   node app.js
   ```

4. **Open in browser**
   ```
   http://localhost:3000/posts
   ```

---

## 📌 Main Routes

| URL                       | What it does            |
|--------------------------|--------------------------|
| `/posts`                 | Show all posts           |
| `/posts/new`             | Form to add a post       |
| `/posts/:id`             | View a specific post     |
| `/posts/:id/edit`        | Form to edit post        |
| `PATCH /posts/:id`       | Update post              |
| `DELETE /posts/:id`      | Delete post              |

---

## 🧪 Example Posts

```json
[
  { "username": "sachin", "content": "Learning Web Dev from Apna College" },
  { "username": "john", "content": "Express.js is awesome!" },
  { "username": "neha", "content": "I love sharing knowledge on Quora" }
]
```

---

## 📄 License

Free to use under the **ISC License**.
