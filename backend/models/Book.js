const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: String,
  author: String,
  publisher: String,
  quantity: Number,
  availableQuantity: Number
});

module.exports = mongoose.model("Book", BookSchema);
