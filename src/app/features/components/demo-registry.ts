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
        inputs: [],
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
        supportsAnimationRefresh: false,
        inputs: [
            {
                name: 'text',
                defaultValue: 'Shiny Text Effect'
            },
            {
                name: 'color',
                defaultValue: undefined,
                control: {
                    type: 'color',
                    label: 'Text Color'
                }
            },
            {
                name: 'shineColor',
                defaultValue: undefined,
                control: {
                    type: 'color',
                    label: 'Shine Color'
                }
            },
            {
                name: 'speed',
                defaultValue: 2,
                control: {
                    type: 'slider',
                    label: 'Animation Speed',
                    min: 0.5,
                    max: 5,
                    step: 0.1,
                    unit: 's'
                }
            },
            {
                name: 'shineWidth',
                defaultValue: 40,
                control: {
                    type: 'slider',
                    label: 'Shine Width',
                    min: 5,
                    max: 100,
                    step: 1,
                    unit: '%'
                }
            },
            {
                name: 'direction',
                defaultValue: 'Right',
                control: {
                    type: 'select',
                    label: 'Direction',
                    options: ['Left', 'Right']
                }
            },
            {
                name: 'disabled',
                defaultValue: false,
                control: {
                    type: 'toggle',
                    label: 'Disable Animation'
                }
            }
        ],
        code: {
            typescript: '',
            html: '',
            scss: ''
        }
    },
];