const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "logs");
const logFile = path.join(logDir, "history.json");

function logResult(request, result) {
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
  }

  let history = [];
  if (fs.existsSync(logFile)) {
  const fileData = fs.readFileSync(logFile, "utf-8").trim();

  if (fileData.length > 0) {
    history = JSON.parse(fileData);
  }
}


  history.push({
    timestamp: new Date().toISOString(),
    request,
    result
  });

  fs.writeFileSync(logFile, JSON.stringify(history, null, 2));
}

module.exports = { logResult };
