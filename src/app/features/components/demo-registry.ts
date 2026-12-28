import { TextReveal } from './text-animations/text-reveal/text-reveal';
import { ShinyText } from './text-animations/shiny-text/shiny-text';
import { DemoDefinition } from './component-definition.model';

export const DEMO_REGISTRY: DemoDefinition[] = [
    {
        id: 'text-reveal',
        title: 'Text Reveal',
        description: 'A text reveal animation.',
        category: 'Text Animations',
        component: TextReveal,
        controls: [],
        code: {
            typescript: '',
            html: '',
            scss: ''
        }
    },
    {
        id: 'shiny-text',
        title: 'Shiny Text',
        description: 'A shiny text animation.',
        category: 'Text Animations',
        component: ShinyText,
        controls: [],
        code: {
            typescript: '',
            html: '',
            scss: ''
        }
    },
];