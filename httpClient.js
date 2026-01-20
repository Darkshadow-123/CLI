const https = require("https");
const http = require("http");
const { URL } = require("url");

function sendRequest({ method, url, body }) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const lib = parsedUrl.protocol === "https:" ? https : http;

    const options = {
      method,
      hostname: parsedUrl.hostname,
      path: parsedUrl.pathname + parsedUrl.search,
      headers: {
        "User-Agent": "api-cli-tool",
        ...(body && { "Content-Type": "application/json" })
    }
    };

    const start = Date.now();

    const req = lib.request(options, res => {
      let data = "";

      res.on("data", chunk => (data += chunk));
      res.on("end", () => {
        let parsedBody = data;
        try {
            parsedBody = JSON.parse(data);
        } catch (_) {
        // response is not JSON, keep as text
        }
        resolve({
            statusCode: res.statusCode,
            responseTime: Date.now() - start,
            body: parsedBody
        });
    });
    });

    req.on("error", reject);

    if (body) {
      req.write(body);
    }

    req.end();
  });
}

module.exports = { sendRequest };
