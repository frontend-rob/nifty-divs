
import type { ThemeRegistration } from 'shiki';

const sharedScopes = {
    comments: ['comment', 'punctuation.definition.comment'],
    keyword: [
        'keyword',
        'storage'
    ],
    function: [
        'entity.name.function',
        'support.function',
        'support.type',
        'constant.language',
        'entity.name.tag'
    ],
    property: [
        'entity.other.attribute-name',
        'variable.other.property',
        'meta.object-literal.key',
        'support.variable.property'
    ],
    strings: [
        'string',
        'string.quoted',
        'string.template',
        'constant.character.escape'
    ],
    numbers: [
        'constant.numeric',
        'constant.character',
        'constant.other'
    ],
    punctuation: [
        'punctuation',
        'meta.brace',
        'meta.delimiter'
    ]
};

interface ThemeOptions {
    name: string;
    type: 'light' | 'dark';
    background: string;
    foreground: string;
    muted: string;
    brand: string;
    function: string;
    property: string;
    string: string;
    number: string;
}

const createTheme = ({
    name,
    type,
    background,
    foreground,
    muted,
    brand,
    function: functionColor,
    property,
    string,
    number
}: ThemeOptions): ThemeRegistration => ({
    name,
    type,
    colors: {
        'editor.background': background,
        'editor.foreground': foreground
    },
    settings: [
        {
            settings: {
                background,
                foreground
            }
        },
        {
            scope: sharedScopes.comments,
            settings: {
                foreground: muted,
                fontStyle: 'italic'
            }
        },
        {
            scope: sharedScopes.keyword,
            settings: {
                foreground: brand
            }
        },
        {
            scope: sharedScopes.function,
            settings: {
                foreground: functionColor
            }
        },
        {
            scope: sharedScopes.property,
            settings: {
                foreground: property
            }
        },
        {
            scope: sharedScopes.strings,
            settings: {
                foreground: string
            }
        },
        {
            scope: sharedScopes.numbers,
            settings: {
                foreground: number
            }
        },
        {
            scope: sharedScopes.punctuation,
            settings: {
                foreground: muted
            }
        }
    ]
});

export const niftyDivsDarkTheme = createTheme({
    name: 'nifty-divs-dark',
    type: 'dark',
    background: '#0b0b0c',
    foreground: '#e4e4e7',
    muted: '#71717a',
    brand: '#766e37',
    function: '#d4d4d8',
    property: '#a1a1aa',
    string: '#a1a1aa',
    number: '#e4e4e7'
});

export const niftyDivsLightTheme = createTheme({
    name: 'nifty-divs-light',
    type: 'light',
    background: '#ffffff',
    foreground: '#343439',
    muted: '#a1a1aa',
    brand: '#aa8500',
    function: '#3f3f46',
    property: '#52525b',
    string: '#71717a',
    number: '#27272a'
});
