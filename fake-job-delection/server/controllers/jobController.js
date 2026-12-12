const JobCheck = require("../models/jobcheck");
const detectJob = require("../utils/detector");

exports.checkJob = async (req, res) => {
  try {
    const { title, company, email, salary, description } = req.body;

    if (!title || !company || !email || !description) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const result = detectJob({ title, company, email, salary, description });
    const saved = await JobCheck.create({
      user: req.userId,
      title,
      company,
      email,
      salary,
      description,
      ...result,
    });

    res.status(201).json(saved);
  } catch (error) {
    if (error?.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    if (error?.name === "MongoServerSelectionError" || error?.name === "MongooseServerSelectionError") {
      return res.status(503).json({ message: "Database is temporarily unavailable" });
    }
    res.status(500).json({ message: "Unable to save job check" });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await JobCheck.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    if (error?.name === "MongoServerSelectionError" || error?.name === "MongooseServerSelectionError") {
      return res.status(503).json({ message: "Database is temporarily unavailable" });
    }
    res.status(500).json({ message: "Unable to load job history" });
  }
};
