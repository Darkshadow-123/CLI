# API Tester & Logger (CLI Tool)
## Overview

While working on backend projects and APIs, I often need to quickly test endpoints without opening heavy GUI tools like Postman. Switching between the terminal, editor, and Postman breaks flow and slows debugging.

To solve this, I built a lightweight command-line API testing utility that allows me to send HTTP requests, view responses, and log request history directly from the terminal using Node.js standard libraries only.

This project focuses on clean design, error handling, and core software development fundamentals.

## Problem Statement

Testing and debugging APIs repeatedly using GUI tools can be time-consuming during backend development. I wanted a simple CLI-based tool to quickly send HTTP requests, inspect responses, and keep a local log of API interactions without leaving the terminal.

## Features

Send HTTP requests from the command line

Supports methods: GET, POST, PUT, DELETE

Optional JSON request body

Automatically includes a User-Agent header for API compatibility (e.g. GitHub)

Measures response time

Handles JSON and non-JSON responses safely

Logs request & response history locally in a JSON file

## Tech Stack

Node.js

Standard Node libraries only

http

https

fs

path

url

No external frameworks or dependencies are used.

## Project Structure
api-cli/
├── apitest.js        # CLI entry point
├── httpClient.js     # Handles HTTP requests
├── utils.js          # Argument parsing & validation
├── logger.js         # Request/response logging
├── logs/
│   └── history.json  # Auto-generated request history
└── README.md

## How to Run
### Prerequisites

Node.js v16 or above

1. Clone / Download the project
git clone <repository-url>
cd api-cli

2. Run a GET request
node apitest.js GET https://api.github.com/users/octocat

3. Run a POST request with body
node apitest.js POST https://example.com/api/login --body '{"email":"test@test.com","password":"1234"}'

Sample Output
Response:
{
  "login": "octocat",
  "id": 583231,
  "type": "User",
  "public_repos": 8
}


A log entry is automatically saved in:

logs/history.json

## Design Decisions
1. CLI-based approach

Faster than GUI tools for quick testing

Integrates naturally into a developer workflow

2. Node.js with standard libraries only

Demonstrates understanding of core HTTP concepts

Avoids abstraction from external libraries

Makes request flow and error handling explicit

3. Modular structure

Each file has a single responsibility

Easier to maintain and extend

Reflects real-world backend project organization

4. Defensive error handling

Handles missing arguments and unsupported HTTP methods

Safely processes non-JSON responses to avoid runtime crashes

Includes mandatory headers (e.g. User-Agent) for API compatibility

## Limitations & Future Improvements

Custom headers support

Authentication tokens

Colored terminal output

Export logs to CSV

GUI wrapper on top of this CLI

## Conclusion

This tool solves a real problem I face during backend development and reflects my approach to building simple, maintainable, and reliable software. The project prioritizes clarity