import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Manrope', ...defaultTheme.fontFamily.sans],
                display: ['Unbounded', ...defaultTheme.fontFamily.sans],
                mono: ['JetBrains Mono', ...defaultTheme.fontFamily.mono],
            },
            colors: {
                'c-bg': 'var(--c-bg)',
                'c-bg-2': 'var(--c-bg-2)',
                'c-surface': 'var(--c-surface)',
                'c-surface-2': 'var(--c-surface-2)',
                'c-primary': 'var(--c-primary)',
                'c-accent': 'var(--c-accent)',
                'c-accent-green': 'var(--c-success)',
                'c-danger': 'var(--c-danger)',
                'c-warning': 'var(--c-warning)',
                'c-text': 'var(--c-text)',
                'c-text-2': 'var(--c-text-2)',
                'c-text-3': 'var(--c-text-3)',
                'c-border-glow': 'var(--c-border-glow)',
                'c-border-light': 'var(--c-border-light)',
            },
        },
    },

    plugins: [forms],
};
