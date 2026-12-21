import { Component, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { COMPONENT_REGISTRY } from '../../../features/components/component-registry';
import {
    LucideDynamicIcon,
    LucideIconInput,
    LucideArrowUpRight,
    LucideImage,
    LucideMousePointerClick,
    LucideCaseSensitive,
    LucideLayoutGrid,
    LucideSquareSparkles
} from '@lucide/angular';

interface CtaItem {
    icon: LucideIconInput;
    title: string;
    description: string;
    category: string;
}

interface Principle {
    title: string;
    description: string;
}

@Component({
    imports: [
        CommonModule,
        LucideDynamicIcon,
        LucideArrowUpRight,
    ],
    selector: 'app-introduction',
    styleUrl: './introduction.scss',
    templateUrl: './introduction.html',
})
export class Introduction {

    /** Total number of components in the registry. */
    readonly componentCount = COMPONENT_REGISTRY.filter(
        component => component.isComponent
    ).length;

    /** Get the number of components in a specific category. */
    getCategoryCount(category: string): number {
        return COMPONENT_REGISTRY.filter(
            component => component.isComponent && component.category === category
        ).length;
    }

    /** Call-to-action items for the introduction section. */
    readonly ctaItems: CtaItem[] = [
        {
            icon: LucideSquareSparkles,
            title: 'Animations',
            description: 'Cursor effects, hover interactions and reveals that wrap around any element.',
            category: 'animations',
        },
        {
            icon: LucideImage,
            title: 'Backgrounds',
            description: 'Shader and canvas backgrounds for heroes and full pages, most with presets.',
            category: 'backgrounds',
        },
        {
            icon: LucideCaseSensitive,
            title: 'Text Animations',
            description: 'Split, scramble, blur and morph text, from headlines to scroll- driven reveals.',
            category: 'text-animations',
        },
        {
            icon: LucideMousePointerClick,
            title: 'Micro Interactions',
            description: 'Small interactive pieces like toggles, sliders, buttons and loaders.',
            category: 'micro-interactions',
        },
        {
            icon: LucideLayoutGrid,
            title: 'UI Components',
            description: 'Carousels, galleries, cards, menus and docks with the motion built in.',
            category: 'ui-components',
        }
    ]

    /** Principles guiding the design of Nifty Divs components. */
    readonly principles: Principle[] = [
        {
            title: 'You own the code',
            description: 'Components land in your project as source files, not an import, so you can change anything.',
        },
        {
            title: 'Inputs first',
            description: 'The details you would want to adjust are exposed as inputs, so most tweaks need no code edits.',
        },
        {
            title: 'Customizable',
            description: 'Nifty Divs is not an npm package. Install only what you use; each component lists its own dependencies.',
        },
        {
            title: 'Tech Stack',
            description: 'Nifty Divs is built with a modern Angular stack, ensuring compatibility and ease of integration with your projects.',
        },
    ];

}
