import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            colors: {
                'primary':               '#141010',
                'primary-hover':         '#1c1917',
                'primary-container':     '#292524',
                'on-primary':            '#ffffff',
                'on-primary-container':  '#928c8a',
                'surface':               '#fafafa',
                'surface-card':          '#ffffff',
                'surface-subtle':        '#f4f4f5',
                'surface-container':     '#f1edec',
                'border':                '#e4e4e7',
                'text-primary':          '#09090b',
                'text-secondary':        '#71717a',
                'text-muted':            '#a1a1aa',
                'status-active':         '#16a34a',
                'status-returned':       '#71717a',
                'status-warning':        '#d97706',
                'error':                 '#dc2626',
                'accent':                '#d97706',
            },
            borderRadius: {
                DEFAULT: '0.125rem',
                lg:      '0.25rem',
                xl:      '0.5rem',
                full:    '0.75rem',
            },
            spacing: {
                'gap-xs':            '4px',
                'gap-sm':            '8px',
                'gap-md':            '16px',
                'gap-lg':            '24px',
                'gap-xl':            '32px',
                'card-padding':      '24px',
                'page-padding':      '32px',
                'row-height':        '48px',
                'sidebar-width':     '220px',
                'content-max-width': '1100px',
            },
            fontFamily: {
                sans:       ['Geist', ...defaultTheme.fontFamily.sans],
                display:    ['DM Sans', ...defaultTheme.fontFamily.sans],
                heading:    ['DM Sans', ...defaultTheme.fontFamily.sans],
                subheading: ['DM Sans', ...defaultTheme.fontFamily.sans],
                'body-md':  ['Geist', ...defaultTheme.fontFamily.sans],
                'body-sm':  ['Geist', ...defaultTheme.fontFamily.sans],
                label:      ['Geist', ...defaultTheme.fontFamily.sans],
                mono:       ['Geist Mono', ...defaultTheme.fontFamily.mono],
            },
            fontSize: {
                display:    ['24px', { lineHeight: '32px', fontWeight: '600' }],
                heading:    ['18px', { lineHeight: '26px', fontWeight: '600' }],
                subheading: ['15px', { lineHeight: '22px', fontWeight: '500' }],
                'body-md':  ['15px', { lineHeight: '24px', fontWeight: '400' }],
                'body-sm':  ['13px', { lineHeight: '20px', fontWeight: '400' }],
                label:      ['11px', { letterSpacing: '0.05em', fontWeight: '500' }],
                mono:       ['12px', { lineHeight: '16px', fontWeight: '400' }],
            },
        },
    },

    plugins: [forms],
};
