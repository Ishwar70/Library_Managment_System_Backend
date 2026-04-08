import Book from "../models/book.model.js";
import Issue from "../models/issue.model.js";


export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const requestBook = async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.quantity === 0) {
      return res.status(400).json({
        message: "Book not available",
      });
    }

    const issue = await Issue.create({
      student: req.user._id,
      book: bookId,
    });

    res.status(201).json({
      message: "Book request sent",
      issue,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const myRequests = async (req, res) => {
  try {
    const requests = await Issue.find({ student: req.user._id })
      .populate("book");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};