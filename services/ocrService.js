const PDFParser = require("pdf2json");

const extractText = (pdfPath) => {
  return new Promise((resolve, reject) => {
    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (errData) => {
      reject(new Error(errData.parserError));
    });

    pdfParser.on("pdfParser_dataReady", (pdfData) => {
      try {
        let text = "";

        pdfData.Pages.forEach((page) => {
          page.Texts.forEach((item) => {
            item.R.forEach((run) => {
              text += decodeURIComponent(run.T) + " ";
            });
          });

          text += "\n";
        });

        resolve(text.trim());
      } catch (err) {
        reject(err);
      }
    });
    console.log("Reading PDF:", pdfPath);
    pdfParser.loadPDF(pdfPath);
  });
};

module.exports = {
  extractText,
};