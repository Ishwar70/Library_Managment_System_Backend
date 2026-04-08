import express from "express";
import {
  addBook,
  updateBook,
  deleteBook,
  getAllBooks,
} from "../controllers/book.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("librarian"),
  addBook
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("librarian"),
  updateBook
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("librarian"),
  deleteBook
);

router.get("/", getAllBooks);

export default router;