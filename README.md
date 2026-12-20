# Ilham Bouktir | Frontend Developer Portfolio

My personal portfolio: a fast, accessible and data-driven React site built to showcase my work and make it easy to get in touch.

**Live site:** [ilhambouktir-dev.vercel.app](https://ilhambouktir-dev.vercel.app/)

![Portfolio preview](public/og-preview.png)

## Features

- **Dark mode** that respects the system preference and remembers the visitor's choice
- **Scroll-spy navigation** with a responsive mobile menu
- **Project case studies** on their own routes, with a screenshot carousel (keyboard and swipe support)
- **Data-driven content:** projects, blog posts, skills and site copy live in data files, so no component edits are needed to update them
- **Contact form** with loading, success and error states, a honeypot field and a request timeout
- **Accessibility first:** skip link, focus management on route and hash changes, `aria-live` status messages, visible focus styles and reduced-motion support
- **Lazy-loaded routes** and optimized image loading

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19 |
| Build | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 (declarative mode, `BrowserRouter`) |
| Icons | Lucide, React Icons |
| Font | Source Sans 3 (variable, self-hosted via Fontsource) |
| Form backend | Web3Forms |
| Hosting | Vercel |

## Getting started

**Requirements:** Node.js `20.19+` or `22.12+`

```bash
# Clone the repository
git clone https://github.com/ilham-bouk/ilhambouktir.git
cd ilhambouktir

# Install dependencies
npm install

# Start the dev server
npm run dev
```

### Environment variables

The contact form needs a free [Web3Forms](https://web3forms.com/) access key. Create a `.env.local` file in the project root:

```bash
VITE_WEB3FORMS_KEY=your_access_key_here
```

Without the key, the form shows a friendly message asking visitors to email me directly. `.env.local` is already ignored by Git.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── components/
│   ├── blogs/       # Blog card
│   ├── layout/      # Header, footer, theme toggle, scroll manager
│   ├── projects/    # Project card, gallery, actions, tech list
│   ├── sections/    # Home page sections
│   └── ui/          # Shared UI (Button, Section, BrowserFrame, SocialLinks)
├── data/            # site.js, projects.json, blogs.json, skills.js
├── hooks/           # useTheme, useScrollSpy
├── lib/             # Icon maps and project helpers
└── pages/           # Home, ProjectDetail, NotFound
```

## Updating the content

| To change... | Edit |
| --- | --- |
| Name, email, hero text, socials, about text, services | `src/data/site.js` |
| Projects and case studies | `src/data/projects.json` |
| Blog posts | `src/data/blogs.json` |
| Skills and tools | `src/data/skills.js` |

Project images go in `public/projects/` and blog images in `public/blogs/`.

## Deployment

The site is deployed on [Vercel](https://vercel.com/). The `vercel.json` rewrite sends every path to `index.html`, so client-side routes such as `/projects/heim` work on refresh. Add `VITE_WEB3FORMS_KEY` in the Vercel project settings before deploying.

## Contact

- Email: [ilhambouktir.dev@gmail.com](mailto:ilhambouktir.dev@gmail.com)
- GitHub: [ilham-bouk](https://github.com/ilham-bouk)
- LinkedIn: [Ilham Bouktir](https://www.linkedin.com/in/ilham-bouktir)
- DEV: [ilham-bouktir](https://dev.to/ilham-bouktir)
- CodePen: [ilham-bouk](https://codepen.io/ilham-bouk)
- X: [ilham_bouk](https://x.com/ilham_bouk)