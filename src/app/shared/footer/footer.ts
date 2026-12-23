import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HugeiconsIconComponent } from '@hugeicons/angular'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'

@Component({
    imports: [
        RouterLink,
        HugeiconsIconComponent
    ],
    selector: 'app-footer',
    styleUrl: './footer.scss',
    templateUrl: './footer.html',
})
export class Footer {

    // Hugeicons arrow right icon
    readonly ArrowRight02Icon = ArrowRight02Icon;

    // Current year for the footer copyright notice
    currentYear = new Date().getFullYear();

 }
