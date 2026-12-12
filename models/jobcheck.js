const mongoose = require("mongoose");

const jobCheckSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: String,
    company: String,
    email: String,
    salary: Number,
    description: String,
    score: Number,
    verdict: String,
    reasons: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("JobCheck", jobCheckSchema);