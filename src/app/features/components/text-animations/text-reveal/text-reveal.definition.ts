import { DemoDefinition } from '../../component-definition.model';
import { TextReveal } from './text-reveal';
import code from './text-reveal.code.generated';

export const TEXT_REVEAL_DEMO: DemoDefinition = {
    id: 'text-reveal',
    title: 'Text Reveal',
    description: 'A text reveal animation.',
    category: 'Text Animations',
    component: TextReveal,
    inputs: [],
    code
};