import { DemoDefinition } from '../../component-definition.model';
import { ShinyText } from './shiny-text';

export const SHINY_TEXT_DEMO: DemoDefinition = {
    id: 'shiny-text',
    title: 'Shiny Text',
    description: 'A shiny text animation.',
    category: 'Text Animations',
    component: ShinyText,
    supportsAnimationRefresh: false,
    inputs: [
        {
            name: 'text',
            defaultValue: 'Shiny Text Effect',
            description: 'The text to display with the shine effect.'
        },
        {
            name: 'color',
            defaultValue: '#3f3f46',
            description: 'Base color of the text.',
            order: 0,
            control: {
                type: 'color',
                label: 'Text Color'
            }
        },
        {
            name: 'shineColor',
            defaultValue: '#d4d4d8',
            description: 'Color of the shine effect.',
            order: 1,
            control: {
                type: 'color',
                label: 'Shine Color'
            }
        },
        {
            name: 'speed',
            defaultValue: 2,
            description: 'Speed of the shine animation in seconds.',
            order: 2,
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
            description: 'Width of the shine effect as a percentage.',
            order: 3,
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
            defaultValue: 'right',
            description: 'Direction of the shine animation.',
            order: 4,
            control: {
                type: 'select',
                label: 'Direction',
                options: ['left', 'right']
            }
        },
        {
            name: 'disabled',
            defaultValue: false,
            description: 'Whether the shine animation is disabled.',
            order: 5,
            control: {
                type: 'toggle',
                label: 'Disable Animation'
            }
        }
    ],
    code: {
        typescript: '',
        usage: '',
        scss: ''
    }
};