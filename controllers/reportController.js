const fs = require("fs");

const Report = require("../models/Report");
const { extractText } = require("../services/ocrService");
const { analyzeReport } = require("../services/aiService");
const generatePDF = require("../services/pdfService");

// Upload + Analyze Report
const uploadReport = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a report.",
      });
    }

    // Step 1 - File path
    const filePath = req.file.path;

    // Step 2 - Extract text
    console.log("Uploaded file path:", filePath);
    console.log("File exists:", fs.existsSync(filePath));
    const extractedText = await extractText(filePath);

    if (!extractedText || extractedText.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Unable to extract text from report.",
      });
    }

    // Step 3 - AI Analysis
    const aiAnalysis = await analyzeReport(extractedText);

    // Step 4 - Save to MongoDB
   const report = await Report.create({
  user: req.user._id,

  fileName: req.file.filename,
  originalName: req.file.originalname,

  extractedText,
  analysis: aiAnalysis,
});

    // Optional: Delete uploaded file after processing
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Step 5 - Response
    res.status(201).json({
      success: true,
      message: "Report analyzed successfully.",
      report,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Reports of Logged-in User
const getReports = async (req, res, next) => {
  try {
    const reports = await Report.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reports.length,
      reports,
    });
  } catch (error) {
    next(error);
  }
};

// Search Reports
const searchReports = async (req, res, next) => {
  try {
    const keyword = req.query.keyword;

    if (!keyword || keyword.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Search keyword is required.",
      });
    }

    const reports = await Report.find({
      user: req.user._id,
      $or: [
        {
          originalName: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          reportType: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          extractedText: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          "analysis.summary": {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reports.length,
      reports,
    });
  } catch (error) {
    next(error);
  }
};

// Filter Reports
const filterReports = async (req, res, next) => {
  try {
    const { type, from, to } = req.query;

    const filter = {
      user: req.user._id,
    };

    // Filter by report type
    if (type) {
      filter.reportType = type;
    }

    // Filter by date range
    if (from || to) {
      filter.createdAt = {};

      if (from) {
        filter.createdAt.$gte = new Date(from);
      }

      if (to) {
        const endDate = new Date(to);
        endDate.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = endDate;
      }
    }

    const reports = await Report.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: reports.length,
      reports,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Report
const getReport = async (req, res, next) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    res.json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Report
const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    res.json({
      success: true,
      message: "Report deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const downloadReport = async (req, res, next) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    generatePDF(report, res);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadReport,
  getReports,
  getReport,
  deleteReport,
  searchReports,
  filterReports,
  downloadReport
};