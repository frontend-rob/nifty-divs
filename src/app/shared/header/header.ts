
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideSun, LucideMoon, LucideTextAlignJustifyEnd } from '@lucide/angular';

@Component({
    selector: 'app-header',
    imports: [
        RouterLink,
        LucideSun,
        LucideMoon,
        LucideTextAlignJustifyEnd
    ],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {

    /** The currently active theme, provided by the parent component. */
    theme = input<'light' | 'dark'>('light');

    /** Emits an event when the user requests a theme change. */
    themeToggle = output<void>();

}
