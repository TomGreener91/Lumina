<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Lumina Docs

Lumina Docs is a web application that implements a non-technical workflow allowing individuals without Git accounts to edit Markdown files stored in a GitHub repository. It provides a user-friendly interface that enables anyone to submit edits to documentation. These edits are programmatically processed into a new branch and a Pull Request for repository maintainers to review.

## Features

- **Non-Technical Editing:** A simple interface to view and edit Markdown files without needing to understand Git or have a GitHub account.
- **Automated Pull Requests:** Submitting an edit automatically creates a new branch and a Pull Request via the GitHub API (`@octokit/rest`).
- **Modern Web App:** Built with React, Vite, and Netlify Functions.

## Run Locally

**Prerequisites:** Node.js (v18+)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Create a `.env.local` file in the root of your project and configure any required API keys (such as `GITHUB_TOKEN` for the Octokit integration or `GEMINI_API_KEY` if AI features are used).

3. **Run the app:**
   ```bash
   npm run dev
   ```

4. **Run with Netlify Functions (Optional):**
   ```bash
   npm run dev:netlify
   ```

## Tech Stack

- React
- React Router
- Vite
- Netlify Functions
- Octokit (GitHub API)
- Lucide React (Icons)
