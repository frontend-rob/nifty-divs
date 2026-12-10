import { Component } from '@angular/core';
import { LucideAsterisk } from '@lucide/angular';

@Component({
    imports: [LucideAsterisk],
    selector: 'app-marquee',
    styleUrl: './marquee.scss',
    templateUrl: './marquee.html',
})
export class Marquee {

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
