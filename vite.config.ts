import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		vue({
			template: {
				compilerOptions: {
					isCustomElement: (tag) => ['SidebarFooter'].includes(tag),
				},
			},
		}),
		tailwindcss(),
	],
	resolve: {
		tsconfigPaths: true,
		alias: {
			'@/': fileURLToPath(new URL('./src/', import.meta.url)),
		},
	},
	test: {
		environment: 'jsdom',
	},
});
