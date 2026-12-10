import { Component } from '@angular/core';
import { DotGrid } from './dot-grid/dot-grid';
import { Marquee } from './marquee/marquee';

@Component({
    imports: [DotGrid, Marquee],
    selector: 'app-hero',
    styleUrl: './hero.scss',
    templateUrl: './hero.html',
})
export class Hero { }
