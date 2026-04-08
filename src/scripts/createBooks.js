import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "../models/book.model.js";

dotenv.config();

const createBooks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for book seeding");

    const books = [
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", quantity: 5 },
      { title: "1984", author: "George Orwell", quantity: 12 },
      { title: "To Kill a Mockingbird", author: "Harper Lee", quantity: 8 },
      { title: "The Catcher in the Rye", author: "J.D. Salinger", quantity: 10 },
      { title: "The Hobbit", author: "J.R.R. Tolkien", quantity: 15 },
      { title: "Brave New World", author: "Aldous Huxley", quantity: 7 },
      { title: "The Alchemist", author: "Paulo Coelho", quantity: 20 },
      { title: "The Great Alone", author: "Kristin Hannah", quantity: 4 },
      { title: "Atomic Habits", author: "James Clear", quantity: 25 },
      { title: "Sapiens", author: "Yuval Noah Harari", quantity: 9 },
    ];
    const createdBooks = await Book.insertMany(books);
    console.log(`${createdBooks.length} Books created successfully!`);
    process.exit();
  } catch (error) {
    console.error("Error seeding books:", error);
    process.exit(1);
  }
};

createBooks();