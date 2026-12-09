export interface ComponentDefinition {
    id: string;
    title: string;
    category: string;
    route: string;
}

export const COMPONENT_REGISTRY: ComponentDefinition[] = [
    // Get Started
    {
        id: 'introduction',
        title: 'Introduction',
        category: 'get started',
        route: '/get-started/introduction'
    },
    {
        id: 'favorites',
        title: 'Favorites',
        category: 'get started',
        route: '/favorites'
    },
    // Text Animations
    {
        id: 'text-reveal',
        title: 'Text Reveal',
        category: 'text animations',
        route: '/text-animations/text-reveal'
    },
    {
        id: 'typewriter',
        title: 'Typewriter',
        category: 'text animations',
        route: '/text-animations/typewriter'
    },
    // Backgrounds
    {
        id: 'dot-grid',
        title: 'Dot Grid',
        category: 'backgrounds',
        route: '/backgrounds/dot-grid'
    },
    // Micro Interactions
    {
        id: 'pulse-heart^',
        title: 'Pulse Heart',
        category: 'micro interactions',
        route: '/micro/pulse-heart'
    },
];