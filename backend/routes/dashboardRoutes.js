const express = require("express");
const router = express.Router();

// ✅ NO await here
const { getDashboardData } = require("../controllers/dashboardController");

// GET dashboard analytics
router.get("/", getDashboardData);

module.exports = router;