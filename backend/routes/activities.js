const express = require("express");
const Activity = require("../models/Activity");
const router = express.Router();

// Get all activities
router.get("/", async (req, res) => {
  try {
    const activities = await Activity.find().populate("userId", "username role").sort({ timestamp: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
