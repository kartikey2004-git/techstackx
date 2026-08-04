Create a Vite application in the CURRENT DIRECTORY (.), not in a new subfolder.

The goal is to make it as close as possible to the old Create React App (CRA) experience, since CRA is deprecated.

Requirements:
- Use Vite with React.
- Use JavaScript (or TypeScript if I specify later).
- Initialize the project in the current directory (`.`).
- Preserve existing files unless they conflict with the Vite setup.
- Install all required dependencies.
- Configure the project to closely match CRA:
  - `src/index.css`
  - `src/App.jsx`
  - `src/main.jsx`
  - `public/` folder
  - `favicon.ico`
  - `vite.config.js`
- Add scripts:
  - `npm run dev`
  - `npm run build`
  - `npm run preview`
- Create a default React app similar to CRA's starter.
- Enable React Fast Refresh.
- Keep the folder structure clean and beginner-friendly.
- Do not add unnecessary libraries or opinionated tooling.
- If a package manager lockfile already exists (npm, pnpm, yarn, or bun), use that package manager automatically.
- If the directory is not empty, intelligently merge instead of deleting files.
- After setup, verify the app starts successfully and fix any issues automatically.
- Finally, print the exact command I should run to start the development server.

Make the project feel as similar to Create React App as possible while using Vite internally. Minimize differences in project structure and developer experience so someone familiar with CRA can use it without noticing major changes.