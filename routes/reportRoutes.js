const express = require("express");

const router = express.Router();

const {uploadReport,getReports,getReport,filterReports,deleteReport,searchReports,downloadReport} = require("../controllers/reportController");

const upload = require("../middleware/uploadMiddleware");
const protect = require("../middleware/authMiddleware");

// Upload & Analyze Report
router.post(
  "/upload",
  protect,
  upload.single("report"),
  uploadReport
);

// Get all reports
router.get("/", protect, getReports);

router.get(
  "/search",
  protect,
  searchReports
);

router.get("/filter", protect, filterReports);

// Get single report
router.get("/:id", protect, getReport);

// Delete report
router.delete("/:id", protect, deleteReport);

router.get(
  "/download/:id",
  protect,
  downloadReport
);

module.exports = router;