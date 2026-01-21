const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: 3,
      trim: true
    },
    body: {
      type: String,
      required: [true, "Body is required"],
      minlength: 10
    },
    author: {
      type: String,
      default: "Anonymous"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
