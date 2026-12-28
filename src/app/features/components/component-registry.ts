export interface ComponentDefinition {
    id: string;
    title: string;
    category: string;
    route: string;
    isComponent: boolean;
}

export const COMPONENT_REGISTRY: ComponentDefinition[] = [
    // Get Started
    { 
        id: 'introduction',
        title: 'Introduction',
        category: 'get started',
        route: '/get-started',
        isComponent: false
    },
    {
        id: 'favorites',
        title: 'Favorites',
        category: 'get started',
        route: '/favorites',
        isComponent: false
    },
    // Text Animations
    {
        id: 'text-reveal',
        title: 'Text Reveal',
        category: 'text-animations',
        route: '/text-animations/text-reveal',
        isComponent: true
    },
    {
        id: 'shiny-text',
        title: 'Shiny Text',
        category: 'text-animations',
        route: '/text-animations/shiny-text',
        isComponent: true
    },
    {
        id: 'typewriter',
        title: 'Typewriter',
        category: 'text-animations',
        route: '/text-animations/typewriter',
        isComponent: true
    },
    // Backgrounds
    {
        id: 'dot-grid',
        title: 'Dot Grid',
        category: 'backgrounds',
        route: '/backgrounds/dot-grid',
        isComponent: true
    },
    // Micro Interactions
    {
        id: 'pulse-heart^',
        title: 'Pulse Heart',
        category: 'micro-interactions',
        route: '/micro/pulse-heart',
        isComponent: true
    },
];