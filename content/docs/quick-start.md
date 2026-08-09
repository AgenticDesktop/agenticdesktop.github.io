---
title: Quick Start
description: Set up Agentic Desktop locally and start customizing in minutes.
section: Getting Started
order: 2
---

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** 18.17 or later
- **npm** 9 or later (or your preferred package manager)

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/AgenticDesktop/agenticdesktop.github.io.git
cd agenticdesktop.github.io
npm install
```

## Development Server

Start the development server with hot reload:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page auto-updates as you edit files.

## Project Structure at a Glance

```
agenticdesktop.github.io/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # All styles (Liquid Glass system)
│   └── docs/               # Documentation sub-site
├── content/
│   └── docs/               # Markdown docs (auto-discovered)
├── lib/
│   └── docs.ts             # Docs data layer
├── next.config.mjs         # Static export config
└── package.json
```

## Customization Tips

### Changing Colors

The Liquid Glass color palette is defined via CSS custom properties and gradient values in `app/globals.css`. The main colors used are:

- Primary: `#3B82F6` (blue), `#8B5CF6` (purple), `#22D3EE` (cyan)
- Background: `#05060D` (deep navy)
- Text: `#F5F7FB` through `#9AA7C7`

### Adding New Documentation Pages

Create a `.md` file in `content/docs/` with frontmatter:

```yaml
---
title: Your Page Title
description: A short description for the card
section: Your Section Name
order: 1
---

Your markdown content here...
```

The docs sub-site automatically picks up new files on each build — no routing configuration needed.

### Deploying to GitHub Pages

```bash
npm run build
```

The static export lands in `out/`. Push the branch and configure GitHub Pages in your repository settings to serve from the `out/` directory or the appropriate branch.

## Next Steps

- Read the [Introduction](/docs/introduction) to understand the philosophy behind Agentic Desktop
- Explore `app/globals.css` to learn the Liquid Glass design system
- Start building your own pages inside `app/`
