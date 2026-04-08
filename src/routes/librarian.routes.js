import express from "express";
import {
  getPendingStudents,
  approveStudent,
  getAllRequests,
  approveRequest,
  rejectRequest,
} from "../controllers/librarian.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

// 🔹 Get all pending students
router.get(
  "/pending-students",
  authMiddleware,
  roleMiddleware("librarian"),
  getPendingStudents
);

// 🔹 Approve student
router.put(
  "/approve-student/:studentId",
  authMiddleware,
  roleMiddleware("librarian"),
  approveStudent
);

// 🔹 Get all issue requests
router.get(
  "/requests",
  authMiddleware,
  roleMiddleware("librarian"),
  getAllRequests
);

// 🔹 Approve book request
router.put(
  "/approve-request/:requestId",
  authMiddleware,
  roleMiddleware("librarian"),
  approveRequest
);

// 🔹 Reject request
router.put(
  "/reject-request/:requestId",
  authMiddleware,
  roleMiddleware("librarian"),
  rejectRequest
);

export default router;