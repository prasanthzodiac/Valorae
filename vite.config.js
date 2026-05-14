import base44VitePlugin from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
    logLevel: mode === 'production' ? 'info' : 'warn',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        sourcemap: process.env.SOURCEMAP === 'true',
        target: 'es2022',
        chunkSizeWarningLimit: 1200,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (!id.includes('node_modules')) return;
                    if (id.includes('node_modules/three') || id.includes('@react-three')) {
                        return 'three';
                    }
                    if (id.includes('@base44')) {
                        return 'platform-sdk';
                    }
                    if (
                        id.includes('node_modules/react/') ||
                        id.includes('node_modules/react-dom/') ||
                        id.includes('node_modules/scheduler/')
                    ) {
                        return 'react-vendor';
                    }
                },
            },
        },
    },
    plugins: [
        base44VitePlugin({
            // Legacy @/integrations paths → compat shims (requires BASE44_LEGACY_SDK_IMPORTS)
            legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
            hmrNotifier: mode !== 'production',
            navigationNotifier: true,
            analyticsTracker: true,
            visualEditAgent: mode !== 'production',
        }),
        react(),
    ],
}));