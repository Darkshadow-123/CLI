function parseArgs(argv) {
  const [, , method, url, ...rest] = argv;

  let body = null;

  const bodyIndex = rest.indexOf("--body");
  if (bodyIndex !== -1) {
    body = rest[bodyIndex + 1];
  }

  return {
    method: method?.toUpperCase(),
    url,
    body
  };
}

function validateArgs({ method, url }) {
  const allowedMethods = ["GET", "POST", "PUT", "DELETE"];

  if (!method || !url) {
    throw new Error("Method and URL are required");
  }

  if (!allowedMethods.includes(method)) {
    throw new Error("Unsupported HTTP method");
  }
}

module.exports = { parseArgs, validateArgs };
