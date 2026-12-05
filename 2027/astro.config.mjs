import { defineConfig } from 'astro/config';

export default defineConfig({
    vite: {
        server: {
            watch: {
                ignored: [
                    '**/public/projectphotos/**',
                    '**/.venv-dither/**'
                ]
            }
        },
        optimizeDeps: {
            entries: [
                'src/pages/**/*.astro',
                'src/scripts/**/*.ts'
            ]
        }
    }
});
