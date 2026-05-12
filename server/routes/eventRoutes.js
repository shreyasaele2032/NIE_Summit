const router = require("express").Router();
const {
  createEvent,
  getEvents,
} = require("../controllers/eventController");
const protect = require("../middleware/authMiddleware");

// 🔓 Anyone logged in can view events
router.get("/", getEvents);

// 🔐 Only Club Leads can create events
router.post("/", protect, async (req, res, next) => {
  try {
    if (req.user.role !== "lead") {
      return res.status(403).json({
        message: "Access denied. Only Club Leads can create events.",
      });
    }

    // If role is lead → proceed to controller
    return createEvent(req, res);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;