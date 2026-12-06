import { Component } from '@angular/core';
import { DotGrid } from './dot-grid/dot-grid';

@Component({
    imports: [DotGrid],
    selector: 'app-hero',
    styleUrl: './hero.scss',
    templateUrl: './hero.html',
})
export class Hero { }
