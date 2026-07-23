const PDFParser = require("pdf2json");

const pdfParser = new PDFParser();

pdfParser.on("pdfParser_dataError", err =>
  console.error(err.parserError)
);

pdfParser.on("pdfParser_dataReady", () =>
  console.log("PDF parsed successfully")
);

pdfParser.loadPDF("./uploads/reports/9dc2da01-010b-469a-80c3-72381de3f124.pdf");