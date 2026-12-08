
import { Component, input, output } from '@angular/core';
import {
    LucideSun,
    LucideMoon,
    LucideTextAlignJustifyEnd,
    LucideX
} from '@lucide/angular';

@Component({
    selector: 'app-header',
    imports: [
        LucideSun,
        LucideMoon,
        LucideTextAlignJustifyEnd,
        LucideX
    ],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {

    /** The currently active theme. */
    readonly theme = input<'light' | 'dark'>('light');

    /** Whether the navigation menu is currently open. */
    readonly menuOpen = input(false);

    /** Emits when the user requests a theme change. */
    readonly themeToggle = output<void>();

    /** Emits when the user requests to toggle the menu. */
    readonly menuToggle = output<void>();

}
