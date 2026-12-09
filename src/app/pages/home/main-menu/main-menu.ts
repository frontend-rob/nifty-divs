import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowUpRight } from '@lucide/angular';

@Component({
    selector: 'app-main-menu',
    imports: [
        RouterLink,
        LucideArrowUpRight
    ],
    templateUrl: './main-menu.html',
    styleUrl: './main-menu.scss',
})
export class MainMenu {

    /**  Inputs and outputs for controlling the main menu visibility */
    readonly open = input(false);

    /** Event emitted when the main menu should be closed. */
    readonly close = output<void>();
    
}