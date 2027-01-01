import { DemoDefinition } from './component-definition.model';
import { TEXT_REVEAL_DEMO } from './text-animations/text-reveal/text-reveal.definition';
import { SHINY_TEXT_DEMO } from './text-animations/shiny-text/shiny-text.definition';

export const DEMO_REGISTRY: DemoDefinition[] = [
    TEXT_REVEAL_DEMO,
    SHINY_TEXT_DEMO
];