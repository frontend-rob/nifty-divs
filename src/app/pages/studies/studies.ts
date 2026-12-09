
import { Component, inject } from '@angular/core';
import { StudySidebar } from './study-sidebar/study-sidebar';
import { NavigationService } from '../../services/navigation.service';

@Component({
    imports: [StudySidebar],
    selector: 'app-studies',
    styleUrl: './studies.scss',
    templateUrl: './studies.html',
})
export class Studies {

    /** Shared navigation state. */
    readonly navigation = inject(NavigationService);

}
