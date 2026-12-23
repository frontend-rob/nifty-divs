
import { Component, input, output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';
import { HugeiconsIconComponent } from '@hugeicons/angular'
import { Moon02Icon, Sun03Icon, XIcon, Menu01Icon  } from '@hugeicons/core-free-icons'

@Component({
    selector: 'app-header',
    imports: [
        RouterLink,
        HugeiconsIconComponent
    ],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {

    /** Icons used in the header. */
    readonly Moon02Icon = Moon02Icon;
    readonly Sun03Icon = Sun03Icon;
    readonly XIcon = XIcon;
    readonly Menu01Icon = Menu01Icon;


    /** Shared navigation state. */
    readonly navigation = inject(NavigationService);

    /** The currently active theme. */
    readonly theme = input<'light' | 'dark'>('light');

    /** Emits when the user requests a theme change. */
    readonly themeToggle = output<void>();

}
