
import { Component, input, output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';
import {
    LucideSun,
    LucideMoon,
    LucideTextAlignJustifyEnd,
    LucideX
} from '@lucide/angular';

@Component({
    selector: 'app-header',
    imports: [
        RouterLink,
        LucideSun,
        LucideMoon,
        LucideTextAlignJustifyEnd,
        LucideX,
    ],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {

    /** Shared navigation state. */
    readonly navigation = inject(NavigationService);

    /** The currently active theme. */
    readonly theme = input<'light' | 'dark'>('light');

    /** Emits when the user requests a theme change. */
    readonly themeToggle = output<void>();

}
