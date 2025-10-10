const express = require("express");
const app = express();
const port = process.env.PORT || 3000; // dynamic port for Render
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");

// Middleware
app.use(methodOverride("_method"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Views & static files
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Dummy posts
let posts = [
  { id: uuidv4(), username: "sachin", content: "Learning Web Dev from Apna College" },
  { id: uuidv4(), username: "john", content: "Express.js is awesome!" },
  { id: uuidv4(), username: "neha", content: "I love sharing knowledge on Quora" },
];

// Home route
app.get("/", (req, res) => res.redirect("/posts"));

// Posts routes
app.get("/posts", (req, res) => res.render("index", { posts }));
app.get("/posts/new", (req, res) => res.render("new"));
app.post("/posts", (req, res) => {
  const { username, content } = req.body;
  posts.push({ id: uuidv4(), username, content });
  res.redirect("/posts");
});
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  res.render("show", { post });
});
app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  res.render("edit", { post });
});
app.patch("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (post) post.content = req.body.content;
  res.redirect("/posts");
});
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter((p) => p.id !== req.params.id);
  res.redirect("/posts");
});

// Start server
app.listen(port, () => console.log(`Server listening at http://localhost:${port}`));
