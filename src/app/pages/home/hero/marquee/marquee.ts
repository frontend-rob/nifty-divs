import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular'
import { Asterisk02Icon } from '@hugeicons/core-free-icons'

@Component({
    imports: [HugeiconsIconComponent],
    selector: 'app-marquee',
    styleUrl: './marquee.scss',
    templateUrl: './marquee.html',
})
export class Marquee {

    // Icon to use for the marquee items
    readonly Asterisk02Icon = Asterisk02Icon;

    // List of items to display in the marquee
    readonly items = [
        'Angular',
        'UI Components',
        'UI Patterns',
        'Interactions',
        'Animations',
        'Creative Coding',
        'UI Studies'
    ];

}
