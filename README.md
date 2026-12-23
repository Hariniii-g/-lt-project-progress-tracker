# L&T Project Progress Tracker

A small, static sample application created for a CI/CD demonstration. It uses fictional project data and is not an official L&T application.

## Features
- View three sample projects.
- Add a project with a name and location.
- Update completion from 0 to 100 percent.
- See the project status and dashboard counts update.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm test` to execute the automated tests.
4. Open `index.html` in a browser to use the application.

No database, server, or external package installation is required.

## Test coverage
The Node.js built-in test runner checks project status rules and progress validation. These tests can be used in the CI workflow.

## Suggested CI/CD demonstration
- CI: run `npm test` on pushes and pull requests.
- Verification: run an additional validation step and make it a required check.
- CD: publish the static site after the required checks pass and production approval is granted.
