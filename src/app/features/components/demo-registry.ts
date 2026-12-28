import { TextReveal } from './text-animations/text-reveal/text-reveal';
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
    }
];