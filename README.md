# Goyal Hospital AI Agent

Website-specific demo AI assistant for Goyal Hospital Faridabad.

## Included

- Patient-facing chat interface
- Hospital-specific knowledge from the public website
- Quick replies for appointments, departments, doctors, and emergency guidance
- Medical safety language so the bot does not act like a doctor
- Appointment lead form with WhatsApp handoff
- Ready-to-deploy static hosting config

## Files

- [index.html](C:\Users\admin\Documents\Codex\2026-04-18-make-my-ai\index.html) - main UI
- [styles.css](C:\Users\admin\Documents\Codex\2026-04-18-make-my-ai\styles.css) - styling
- [app.js](C:\Users\admin\Documents\Codex\2026-04-18-make-my-ai\app.js) - agent logic and knowledge base
- [netlify.toml](C:\Users\admin\Documents\Codex\2026-04-18-make-my-ai\netlify.toml) - Netlify config
- [vercel.json](C:\Users\admin\Documents\Codex\2026-04-18-make-my-ai\vercel.json) - Vercel config

## Current behavior

This version is a static demo that runs in the browser without a backend. It is useful for:

- validating the user experience
- showing the hospital team how the AI agent will behave
- preparing for later embedding into the live website
- capturing patient lead details and opening a prefilled WhatsApp inquiry

## Free Hosting

### Option 1: Netlify

1. Go to [Netlify](https://netlify.com)
2. Sign in
3. Click `Add new site`
4. Choose `Deploy manually`
5. Drag and drop this whole folder or upload these files:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `netlify.toml`
6. Netlify will give you a live URL

### Option 2: Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign in
3. Create a new project
4. Upload this folder
5. Vercel will deploy it as a static site automatically using `vercel.json`

### Option 3: GitHub Pages

1. Create a new GitHub repository
2. Upload all files from this folder
3. Push to GitHub
4. In repository settings, open `Pages`
5. Set source to the main branch root
6. Save and wait for the public link

## What to upload

Upload the full contents of this folder:

- `index.html`
- `styles.css`
- `app.js`
- `README.md`
- `netlify.toml`
- `vercel.json`
- `.nojekyll`

## Next step

Connect the chat layer to a real model API and optionally replace the keyword routing in [app.js](C:\Users\admin\Documents\Codex\2026-04-18-make-my-ai\app.js) with retrieval from a structured FAQ or CMS export.
