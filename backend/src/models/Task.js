import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type:      String,
      required:  [true, "Title is required"],
      trim:      true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type:      String,
      required:  [true, "Description is required"],
      trim:      true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    status: {
      type:    String,
      enum:    {
        values:  ["pending", "in_progress", "completed"],
        message: "Status must be pending, in_progress, or completed",
      },
      default: "pending",
    },
  },
  {
    timestamps: true, // adds createdAt + updatedAt automatically
    versionKey: false,
  }
);

export default mongoose.model("Task", taskSchema);
