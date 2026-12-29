# Playwright Automation Framework

End-to-end UI and API test automation framework built with Playwright and TypeScript.

---

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)

## Setup & Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
#Playwright Commands

# Run all tests
npx playwright test

# Run a single test file
npx playwright test tests/todo-page.spec.ts

# Run a set of test files
npx playwright test tests/todo-page/ tests/landing-page/

# Run tests at a specific line
npx playwright test my-spec.ts:42

# Run tests by title
npx playwright test -g "add a todo item"

# Run tests in headed browsers
npx playwright test --headed

# Run tests for a specific project
npx playwright test --project=chromium

# Get help
npx playwright test --help   
  
