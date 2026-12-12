
import { Component, inject } from '@angular/core';
import { Hero } from './hero/hero';
import { MainMenu } from './main-menu/main-menu';
import { NavigationService } from '../../services/navigation.service';
import { Footer as Footer } from '../../shared/footer/footer';

@Component({
    imports: [Hero, MainMenu, Footer],
    selector: 'app-home',
    styleUrl: './home.scss',
    templateUrl: './home.html',
})
export class Home {

    /** Shared navigation state. */
    readonly navigation = inject(NavigationService);

}
