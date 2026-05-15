const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const {
  createRecruitment,
  getRecruitments,
} = require("../controllers/recruitmentController");


router.get("/", getRecruitments);


router.post("/", protect, createRecruitment);

module.exports = router;