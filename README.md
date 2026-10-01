# khemrajshrestha.com.np

Personal portfolio of **Khem Raj Shrestha** — Software Engineer, M.Sc. Computer Science student at KIT, HiWi at MCSE and Registered Computer Engineer (Nepal).

Built with React 18, React Router and Framer Motion.

## Structure

```
src/
  data/profile.js      ← all site content (edit text, projects, experience here)
  pages/               ← Home, About, Experience, Projects, Contact, NotFound
  components/          ← Navbar, Footer, PageTransition, Cursor, motion primitives
  hooks/useTheme.js    ← dark / light theme with persistence
  styles/              ← global tokens, component and page styles
```

## Scripts

| Command          | Description                                         |
| ---------------- | --------------------------------------------------- |
| `npm start`      | Dev server at http://localhost:3000                 |
| `npm run build`  | Production build (also writes `build/404.html` so client-side routes work on GitHub Pages) |
| `npm run deploy` | Build and publish to GitHub Pages                   |
