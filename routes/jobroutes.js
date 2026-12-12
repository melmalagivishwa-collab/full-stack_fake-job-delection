const express = require("express");
const auth = require("../middleware/auth");
const { checkJob, getHistory } = require("../controllers/jobController");

const router = express.Router();

router.post("/check", auth, checkJob);
router.get("/history", auth, getHistory);

module.exports = router;