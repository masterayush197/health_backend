const Report = require("../models/Report");

const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const reports = await Report.find({ user: userId })
      .sort({ createdAt: -1 });

    const totalReports = reports.length;

    const latestReport =
      reports.length > 0 ? reports[0] : null;

    const reportTypes = {};

    reports.forEach((report) => {
      reportTypes[report.reportType] =
        (reportTypes[report.reportType] || 0) + 1;
    });

    res.json({
      success: true,

      dashboard: {
        totalReports,

        latestReport,

        reportTypes,

        recentReports: reports.slice(0,5)
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard,
};