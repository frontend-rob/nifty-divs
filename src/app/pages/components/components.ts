
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponentSidebar } from './component-sidebar/component-sidebar';
import { NavigationService } from '../../services/navigation.service';

@Component({
    imports: [RouterOutlet, ComponentSidebar],
    selector: 'app-components',
    styleUrl: './components.scss',
    templateUrl: './components.html',
})
export class Components {

    /** Shared navigation state. */
    readonly navigation = inject(NavigationService);

}
