import Subject from '../../src/components/vue-ui-carousel-table.vue';
import { expect, waitFor } from 'storybook/test';
import { catalogArgs } from '../support/catalog.js';
import { components } from '../fixtures/components.js';
import { visualCheck } from '../../.storybook/visual-check';
const base = {
    dataset: components.find((c) => c.name === 'VueUiCarouselTable').dataset,
    config:
        components.find((c) => c.name === 'VueUiCarouselTable').config || {},
};
export default {
    title: 'Tables/VueUiCarouselTable',
    component: Subject,
    tags: ['autodocs'],
    args: catalogArgs(base),
    argTypes: { dataset: { control: 'object' }, config: { control: 'object' } },
    render: (args) => ({
        components: { Subject },
        setup: () => ({ args }),
        template:
            '<div data-catalog style="width:100%;min-height:120px"><Subject v-bind="args" /></div>',
    }),
    play: async ({ canvasElement }) => {
        await waitFor(() =>
            expect(
                canvasElement.querySelector('[data-catalog]').childElementCount,
            ).toBeGreaterThan(0),
        );
    },
};
export const Default = {};
export const Customized = {
    args: { config: { ...base.config, theme: 'celebration' } },
};
export const Dark = {
    globals: { backgrounds: { value: 'dark' } },
    args: { config: { ...base.config, theme: 'hack' } },
};
export const Responsive = {
    args: { config: { ...base.config, responsive: true } },
    render: (args) => ({
        components: { Subject },
        setup: () => ({ args }),
        template:
            '<div data-catalog style="width:100%;max-width:440px;resize:horizontal;overflow:auto;min-height:200px"><Subject v-bind="args" /></div>',
    }),
};

// visual-check: The carousel scrolls its rows on a requestAnimationFrame loop that never ends, so no two captures agree.
Default.parameters = {
    ...Default.parameters,
    ...visualCheck({ disable: true }),
};

// visual-check: The carousel scrolls its rows on a requestAnimationFrame loop that never ends, so no two captures agree.
Customized.parameters = {
    ...Customized.parameters,
    ...visualCheck({ disable: true }),
};

// visual-check: The carousel scrolls its rows on a requestAnimationFrame loop that never ends, so no two captures agree.
Dark.parameters = {
    ...Dark.parameters,
    ...visualCheck({ disable: true }),
};

// visual-check: The carousel scrolls its rows on a requestAnimationFrame loop that never ends, so no two captures agree.
Responsive.parameters = {
    ...Responsive.parameters,
    ...visualCheck({ disable: true }),
};
