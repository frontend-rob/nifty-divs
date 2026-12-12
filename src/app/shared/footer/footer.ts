import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';

@Component({
    imports: [
        RouterLink,
        LucideArrowRight
    ],
    selector: 'app-footer',
    styleUrl: './footer.scss',
    templateUrl: './footer.html',
})
export class Footer {

    // Current year for the footer copyright notice
    currentYear = new Date().getFullYear();

 }
