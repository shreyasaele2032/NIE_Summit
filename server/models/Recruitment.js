const mongoose = require("mongoose");

const recruitmentSchema = new mongoose.Schema(
  {
    clubName: {
      type: String,
      required: true,
    },
    recruitmentLink: {
      type: String,
      required: true,
    },

   
    deadline: {
      type: Date,
      required: true,
    },
    eligibility: {
      type: String,
      required: true,
    },
    contact: {
      type: String,
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recruitment", recruitmentSchema);