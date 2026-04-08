import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

dotenv.config();

const createLibrarian = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const name = "Admin";
    const email = "admin@gmail.com";
    const password = "Admin@123";

    const existing = await User.findOne({ email });
    if (existing) {
      console.log("Librarian already exists");
      process.exit();
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const librarian = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "librarian",
      status: "APPROVED",
    });

    console.log("Librarian created successfully");
    console.log(librarian);

    process.exit();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

createLibrarian();