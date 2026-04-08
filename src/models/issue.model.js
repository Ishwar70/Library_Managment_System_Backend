import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },

    status: {
      type: String,
      enum: ["PENDING", "ISSUED", "REJECTED"],
      default: "PENDING",
    },

    issueDate: {
      type: Date,
    },

    returnDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;