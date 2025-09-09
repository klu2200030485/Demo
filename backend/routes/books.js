const express = require("express");
const Book = require("../models/Book");
const Activity = require("../models/Activity");
const router = express.Router();

// Middleware to log activity
const logActivity = async (userId, action) => {
  const log = new Activity({ userId, action });
  await log.save();
};

// Add a book (Librarian)
router.post("/", async (req, res) => {
  const { title, author, publisher, quantity, userId } = req.body;
  try {
    const book = new Book({ title, author, publisher, quantity, availableQuantity: quantity });
    await book.save();
    await logActivity(userId, `Added book: ${title}`);
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update book
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, author, publisher, quantity, userId } = req.body;
  try {
    const book = await Book.findByIdAndUpdate(id, { title, author, publisher, quantity }, { new: true });
    await logActivity(userId, `Updated book: ${title}`);
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Delete book
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  try {
    const book = await Book.findByIdAndDelete(id);
    await logActivity(userId, `Deleted book: ${book.title}`);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
