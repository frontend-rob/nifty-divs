import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HugeiconsIconComponent } from '@hugeicons/angular'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'

@Component({
    selector: 'app-main-menu',
    imports: [
        RouterLink,
        HugeiconsIconComponent
    ],
    templateUrl: './main-menu.html',
    styleUrl: './main-menu.scss',
})
export class MainMenu {

    /** Icons used in the main menu. */
    readonly ArrowUpRight01Icon = ArrowUpRight01Icon;

    /**  Inputs and outputs for controlling the main menu visibility */
    readonly open = input(false);

    /** Event emitted when the main menu should be closed. */
    readonly close = output<void>();
    
}