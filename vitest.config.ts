/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: [
      'client/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
      'server/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
      'shared/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
    ],
    exclude: [
      'node_modules',
      'dist',
      'build',
      '.next',
      '.git',
      'tests/e2e/**',
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      reportsDirectory: './coverage',
      exclude: [
        'node_modules/',
        'tests/',
        '**/*.d.ts',
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
        'dist/',
        'build/',
        'coverage/',
        '*.config.{js,ts}',
        'vite.config.ts',
        'tailwind.config.ts',
        'postcss.config.js',
      ],
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80,
        },
      },
      all: true,
    },
    reporters: ['verbose', 'junit'],
    outputFile: {
      junit: './test-results/junit.xml',
    },
    testTimeout: 10000,
    hookTimeout: 10000,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client'),
      '@/components': path.resolve(__dirname, './client/components'),
      '@/pages': path.resolve(__dirname, './client/pages'),
      '@/hooks': path.resolve(__dirname, './client/hooks'),
      '@/contexts': path.resolve(__dirname, './client/contexts'),
      '@/services': path.resolve(__dirname, './client/services'),
      '@/utils': path.resolve(__dirname, './client/lib'),
      '@/types': path.resolve(__dirname, './client/types'),
      '@/server': path.resolve(__dirname, './server'),
      '@/shared': path.resolve(__dirname, './shared'),
    },
  },
});
