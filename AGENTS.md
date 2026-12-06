# AGENTS.md

## Project

**"Nossa Família"**: a family tree site, built as a learning project for the curso.dev/ia course (AI agents).

## Commands

```bash
npm run dev     # dev server
npm run build   # production build
npm run start   # serve the build
```

## Conventions

- Language: the site's content, CSS class names, and code comments are in **Portuguese (pt-BR)**. Keep new code consistent with that.
- Colors come from the theme tokens on `:root`. Don't hardcode new colors in components.
- Avatars are hand-drawn inline SVGs that show each member's traits. Each SVG starts with a JSX comment that describes it.
- SVG attributes must use JSX camelCase (`strokeWidth`, `strokeLinecap`).
