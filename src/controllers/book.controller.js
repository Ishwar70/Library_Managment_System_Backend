import Book from "../models/book.model.js";


export const addBook = async (req, res) => {
  try {
    const { title, author, quantity } = req.body;

    const book = await Book.create({
      title,
      author,
      quantity,
    });

    res.status(201).json({
      message: "Book added",
      book,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Book updated",
      book,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    await Book.findByIdAndDelete(id);

    res.json({
      message: "Book deleted",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};