import { defineConfig } from '@visual-check/cli';

export default defineConfig({
    storybooks: {
        'vue-data-ui': { url: 'http://127.0.0.1:6006' },
    },
    // The table fixtures are built with Math.random.
    randomSeed: 1,
    expectedPageErrors: [
        // Responsive charts resize inside their ResizeObserver callback.
        'ResizeObserver loop completed with undelivered notifications.',
        // The rating fixture points at the repo's star.png, which only the dev server serves.
        /\/star\.png$/,
    ],
});
