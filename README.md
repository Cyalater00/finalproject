# Balcony Field Notes

Balcony Field Notes is a responsive React blog about gardening in small spaces. It uses Vite, React Router, and CSS Modules.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`; preview it with `npm run preview`.

## Demo login

Use any non-empty username and password. The username is kept in localStorage so the demo session survives a refresh. This is only a front-end demonstration: there is no server-side identity check, password verification, or secure session management. Do not use real credentials or treat this as production authentication.

The homepage is public, `/posts` requires a demo login, and only signed-in visitors can see the comment form. Logging out clears the demo session and returns to the login page.

## Project structure

```
src/
  auth/       Authentication context and protected route
  components/ Existing layout, blog, and comment components
  data/       Static posts and comments
  pages/      Homepage and login page
  utils/      Date formatting helper
```

Styling uses CSS Modules and shared variables in `src/index.css`.

## GitHub

Create a new repository on GitHub. Run these commands from this project directory after replacing the URL with your repository URL. This folder currently sits inside a broader Git worktree, so initialize a project-local repository first and verify the reported root before staging anything. Do not initialize or stage from your home directory.

```sh
git init
git rev-parse --show-toplevel
git add .
git commit -m "Complete Balcony Field Notes project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

The project `.gitignore` excludes `node_modules`, build output, local environment files, and macOS Finder metadata. Check `git status` before committing and never publish real secrets.

## Deploy

### Vercel

Import the GitHub repository in Vercel. Use the Vite preset, `npm run build` as the build command, and `dist` as the output directory. The included `vercel.json` supports direct navigation to the React routes.

### Netlify

Import the GitHub repository in Netlify. Set the build command to `npm run build` and the publish directory to `dist`. The `public/_redirects` file is copied into the build and supports direct route navigation.

## Create a ZIP for submission

From the project directory, create an archive while excluding dependencies and generated output:

```sh
zip -r ../field-notes-blog.zip . -x 'node_modules/*' 'dist/*' '.git/*' '.env' '.env.*' '*/.env' '*/.env.*'
```
