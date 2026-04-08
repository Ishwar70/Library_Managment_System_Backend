import express from "express";
import {
  getBooks,
  requestBook,
  myRequests,
} from "../controllers/student.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

// 🔹 View all books
router.get(
  "/books",
  authMiddleware,
  roleMiddleware("student"),
  getBooks
);

// 🔹 Request book
router.post(
  "/request-book",
  authMiddleware,
  roleMiddleware("student"),
  requestBook
);

// 🔹 View my requests
router.get(
  "/my-requests",
  authMiddleware,
  roleMiddleware("student"),
  myRequests
);

export default router;