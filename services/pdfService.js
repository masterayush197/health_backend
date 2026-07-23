const PDFDocument = require("pdfkit");

const generatePDF = (report, res) => {
  const doc = new PDFDocument({
    margin: 50,
    size: "A4",
  });

  res.setHeader("Content-Type", "application/pdf");

  res.setHeader(
    "Content-Disposition",
    `attachment; filename=Health_Report_${report._id}.pdf`
  );

  doc.pipe(res);

  // Heading
  doc
    .fontSize(22)
    .fillColor("#2563eb")
    .text("AI Health Report Analyzer", {
      align: "center",
    });

  doc.moveDown();

  doc
    .fontSize(18)
    .fillColor("black")
    .text("Medical Report Analysis");

  doc.moveDown();

  doc.fontSize(12);

  doc.text(`Report Type : ${report.reportType}`);

  doc.text(`Original File : ${report.originalName}`);

  doc.text(
    `Created At : ${new Date(report.createdAt).toLocaleString()}`
  );

  doc.moveDown();

  doc.fontSize(16).text("Summary");

  doc.moveDown(0.5);

  doc.fontSize(12).text(report.analysis.summary);

  doc.moveDown();

  doc.fontSize(16).text("Abnormal Values");

  doc.moveDown();

  if (report.analysis.abnormalValues.length === 0) {
    doc.text("No abnormal values detected.");
  } else {
    report.analysis.abnormalValues.forEach((item) => {
      doc.text(`• ${item.test}`);

      doc.text(`Value : ${item.value}`);

      doc.text(`Normal : ${item.normalRange}`);

      doc.text(`Meaning : ${item.meaning}`);

      doc.moveDown();
    });
  }

  doc.moveDown();

  doc.fontSize(16).text("Lifestyle Suggestions");

  doc.moveDown();

  report.analysis.lifestyleSuggestions.forEach((item) => {
    doc.text("• " + item);
  });

  doc.moveDown();

  doc.fontSize(16).text("Questions for Doctor");

  doc.moveDown();

  report.analysis.questionsForDoctor.forEach((item) => {
    doc.text("• " + item);
  });

  doc.moveDown(2);

  doc
    .fontSize(10)
    .fillColor("red")
    .text(report.analysis.disclaimer);

  doc.end();
};

module.exports = generatePDF;