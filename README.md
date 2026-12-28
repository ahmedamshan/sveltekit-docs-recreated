# SvelteKit docs, recreated

An audit and recreation of 30 pages of the [SvelteKit documentation](https://svelte.dev/docs/kit/introduction), built with [Astro Starlight](https://starlight.astro.build).

**[Open the site](https://ahmedamshan.netlify.app)** | [Case study](https://github.com/ahmedamshan/technical-writer-ahmed/wiki/SvelteKit-Documentation-Audit-and-Recreation) | [Audit report (PDF)](https://ahmedamshan.netlify.app/audit-report.pdf)

## What I changed

- Grouped long, flat pages, such as the migration guide and the FAQ, by topic.
- Rewrote headings to name the reader's task.
- Wrote a specific description for every page.
- Corrected a code example, and added missing `alt` text.

The [style guide and checklists](https://github.com/ahmedamshan/technical-writer-ahmed/tree/main/sveltekit-audit) that I used are in my portfolio repository.

## Work on the site

You need [Node.js](https://nodejs.org) 22.12 or later.

```bash
npm install
npm run dev
```

The pages are in `src/content/docs`. Netlify publishes the site from the `main` branch.

## Credits

This site adapts the SvelteKit documentation by the Svelte contributors. See [NOTICE](NOTICE) for its license. This project isn't affiliated with the Svelte project.
