import '../src/vue-data-ui.css';
import { cleanupScenarios } from '../stories/support/scenario.js';
import { configure } from 'storybook/test';
import { waitForQuietDom } from '@visual-check/storybook';
import { visualCheck } from './visual-check';

// visual-check adds StorybookTestRunner to every page's user agent.
const isVisualCheck = navigator.userAgent.includes('StorybookTestRunner');

export default {
    parameters: {
        // Most charts grow from requestAnimationFrame loops and timers.
        ...visualCheck({ wait: () => waitForQuietDom() }),
        layout: 'padded',
        backgrounds: {
            options: {
                light: { name: 'Light', value: '#ffffff' },
                dark: { name: 'Dark', value: '#1a1a1a' },
            },
        },
        viewport: {
            options: {
                mobile: {
                    name: 'Mobile',
                    styles: { width: '375px', height: '812px' },
                },
                tablet: {
                    name: 'Tablet',
                    styles: { width: '768px', height: '1024px' },
                },
                desktop: {
                    name: 'Desktop',
                    styles: { width: '1280px', height: '900px' },
                },
            },
        },
    },
    initialGlobals: { backgrounds: { value: 'light' } },
    async beforeAll() {
        if (isVisualCheck) {
            configure({ asyncUtilTimeout: 5000 });
        }
    },
    beforeEach() {
        cleanupScenarios();
        return cleanupScenarios;
    },
};
