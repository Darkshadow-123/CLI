#!/usr/bin/env node

const { parseArgs, validateArgs } = require("./utils");
const { sendRequest } = require("./httpClient");
const { logResult } = require("./logger");

async function main() {
  try {
    const args = parseArgs(process.argv);
    validateArgs(args);

    const result = await sendRequest(args);
    console.log("\nResponse:");
    console.log(result.body);

    logResult(args, result);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

main();
