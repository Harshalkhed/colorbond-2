# ColorBond 🎨

Real-time collaborative coloring app. Friends color separate sections of the same artwork, then experience a synchronized merge reveal.

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Screens

| Route | Screen |
|-------|--------|
| `/` | Landing page |
| `/create` | Create a session (pick artwork, participants, timer) |
| `/waiting/:id` | Waiting room (shows players joining live) |
| `/color/:id` | Coloring editor (canvas with brush, fill, eraser tools) |
| `/reveal/:id` | Final reveal with merge animation + download |

## Tech Stack

- **React 18** + **Vite**
- **React Router v6** for navigation
- **HTML5 Canvas** for the coloring editor
- **CSS Modules** for scoped styles
- Google Fonts: Playfair Display + DM Sans

## Features

- 🎨 Brush, fill (flood-fill), and eraser tools
- ⏱ Server-controlled countdown timer
- 🎭 Sections blurred for other players
- 🎉 Confetti reveal animation
- 📲 Download your masterpiece
- 🔒 No signups, no saved data

## File Structure

```
src/
  context/SessionContext.jsx   — global session state
  components/
    Navbar.jsx / .module.css
  pages/
    Landing.jsx / .module.css
    CreateSession.jsx / .module.css
    WaitingRoom.jsx / .module.css
    ColoringEditor.jsx / .module.css
    Reveal.jsx / .module.css
public/
  pirate.jpg                   — coloring artwork
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment to GitHub Pages

To publish the app on GitHub Pages:

1. **Set the repository info**
   - Replace `<REPO_NAME>` in `vite.config.js` with your GitHub repo name (e.g. `colorbond`).
   - Optionally add a `homepage` field to `package.json` pointing to
     `https://<your-username>.github.io/<repo-name>`.

2. **Install the deployment tool**

```bash
npm install --save-dev gh-pages
```

3. **Use the provided npm script**

```bash
npm run deploy
```

This will build the project and push the `dist` folder to the
`gh-pages` branch. Make sure your local repository has a git remote
called `origin` pointing to the GitHub repo (e.g. `git remote add origin
https://github.com/<your-username>/<repo-name>.git`).

After running the deploy script maintenance, wait a few minutes and your
site will be available at `https://<your-username>.github.io/<repo-name>/`.

You can also set up a GitHub Action for automated deployments on each
push to `main`; search online for "vite gh-pages github action".


## Next Steps (Backend)
- Replace `SessionContext` with Socket.io for real multiplayer
- Add artwork library with more images
- Implement actual section splitting (clip canvas to assigned region)
- Store sessions in Redis with TTL auto-cleanup
