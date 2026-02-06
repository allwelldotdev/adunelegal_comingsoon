# Adune Legal - Coming Soon Page

This is the "Coming Soon" landing page for **Adune Legal**, built as a static site using Next.js.

## Technology Stack

- **Framework:** Next.js (App Router, Static Export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Playfair Display, Inter

## Getting Started

### Local Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

This project is configured for static export (`output: 'export'`) in `next.config.ts`.

To build the project:

```bash
npm run build
```

The static output will be generated in the `out/` directory.

### Previewing the Build Locally

To preview the static build:

```bash
npx serve out
```

## Deployment (Cloudflare Pages)

This site is designed to be hosted on Cloudflare Pages.

1.  Connect your GitHub repository to Cloudflare Pages.
2.  Use the following build configuration:

    -   **Build command:** `npm run build`
    -   **Build output directory:** `out`
