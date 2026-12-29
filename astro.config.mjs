// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://ahmedamshan.netlify.app',
	integrations: [
		starlight({
			title: 'SvelteKit Docs (Recreated)',
			description:
				'An audit and recreation of six sections of the SvelteKit documentation, rebuilt on Astro Starlight.',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/sveltejs/kit' },
			],
			// Off, because every page would show the date it was added to Git.
			lastUpdated: false,
			// Adds the credit to the SvelteKit documentation on every page.
			components: { Footer: './src/components/Footer.astro' },
			sidebar: [
				{
					label: 'Getting started',
					items: [
						{ label: 'Introduction', slug: 'getting-started/introduction' },
						{ label: 'Creating a project', slug: 'getting-started/creating-a-project' },
						{ label: 'Project types', slug: 'getting-started/project-types' },
						{ label: 'Project structure', slug: 'getting-started/project-structure' },
						{ label: 'Web standards', slug: 'getting-started/web-standards' },
					],
				},
				{
					label: 'Core concepts',
					items: [
						{ label: 'Routing', slug: 'core-concepts/routing' },
						{ label: 'Loading data', slug: 'core-concepts/loading-data' },
						{ label: 'Form actions', slug: 'core-concepts/form-actions' },
						{ label: 'Page options', slug: 'core-concepts/page-options' },
						{ label: 'State management', slug: 'core-concepts/state-management' },
					],
				},
				{
					label: 'Build and deploy',
					items: [
						{ label: 'Building your app', slug: 'build-and-deploy/building-your-app' },
						{ label: 'Adapters', slug: 'build-and-deploy/adapters' },
						{ label: 'Zero-config deployments', slug: 'build-and-deploy/zero-config-deployments' },
						{ label: 'Node servers', slug: 'build-and-deploy/node-servers' },
						{ label: 'Static site generation', slug: 'build-and-deploy/static-site-generation' },
					],
				},
				{
					label: 'Advanced',
					items: [
						{ label: 'Advanced routing', slug: 'advanced/advanced-routing' },
						{ label: 'Hooks', slug: 'advanced/hooks' },
						{ label: 'Errors', slug: 'advanced/errors' },
						{ label: 'Link options', slug: 'advanced/link-options' },
						{ label: 'Service workers', slug: 'advanced/service-workers' },
					],
				},
				{
					label: 'Best practices',
					items: [
						{ label: 'Auth', slug: 'best-practices/auth' },
						{ label: 'Performance', slug: 'best-practices/performance' },
						{ label: 'Images', slug: 'best-practices/images' },
						{ label: 'Accessibility', slug: 'best-practices/accessibility' },
						{ label: 'SEO', slug: 'best-practices/seo' },
					],
				},
				{
					label: 'Appendix',
					items: [
						{ label: 'Frequently asked questions', slug: 'appendix/faq' },
						{ label: 'Integrations', slug: 'appendix/integrations' },
						{ label: 'Migrating to SvelteKit v2', slug: 'appendix/migrating-to-sveltekit-v2' },
						{ label: 'Additional resources', slug: 'appendix/additional-resources' },
						{ label: 'Glossary', slug: 'appendix/glossary' },
					],
				},
			],
		}),
		sitemap(),
	],
});
