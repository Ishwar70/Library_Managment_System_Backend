import User from "../models/user.model.js";
import Issue from "../models/issue.model.js";
import Book from "../models/book.model.js";


export const getPendingStudents = async (req, res) => {
  try {
    const students = await User.find({
      role: "student",
      status: "PENDING",
    });

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const approveStudent = async (req, res) => {
  try {
    const { studentId } = req.params;

    const student = await User.findByIdAndUpdate(
      studentId,
      { status: "APPROVED" },
      { new: true }
    );

    res.json({
      message: "Student approved",
      student,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const getAllRequests = async (req, res) => {
  try {
    const requests = await Issue.find()
      .populate("student", "name email")
      .populate("book");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const approveRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Issue.findById(requestId).populate("book");

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.status !== "PENDING") {
      return res.status(400).json({ message: "Already processed" });
    }

    if (request.book.quantity === 0) {
      request.status = "REJECTED";
      await request.save();

      return res.json({
        message: "Book not available, request rejected",
      });
    }

    request.book.quantity -= 1;
    await request.book.save();

    request.status = "ISSUED";
    request.issueDate = new Date();

    await request.save();

    res.json({
      message: "Book issued successfully",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const rejectRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Issue.findByIdAndUpdate(
      requestId,
      { status: "REJECTED" },
      { new: true }
    );

    res.json({
      message: "Request rejected",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};