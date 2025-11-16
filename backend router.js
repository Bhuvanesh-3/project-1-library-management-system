const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// POST add new book
router.post("/", async (req, res) => {
  const { title, author, year } = req.body;
  const book = new Book({ title, author, year });
  await book.save();
  res.json(book);
});

// GET by title (search)
router.get("/search/:title", async (req, res) => {
  const books = await Book.find({
    title: { $regex: req.params.title, $options: "i" },
  });
  res.json(books);
});

module.exports = router;