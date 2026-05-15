const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true,
    required: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
  },

  password: String,

  role: {
    type: String,
    enum: ["student", "lead", "admin"],
    default: "student",
  },
});

module.exports = mongoose.model("User", userSchema);