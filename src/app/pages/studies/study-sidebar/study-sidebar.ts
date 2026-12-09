import { Component, input, output } from '@angular/core';

@Component({
    imports: [],
    selector: 'app-study-sidebar',
    styleUrl: './study-sidebar.scss',
    templateUrl: './study-sidebar.html',
})
export class StudySidebar {

    /**  Inputs and outputs for controlling the side bar visibility */
    readonly open = input(false);

    /** Event emitted when the side bar should be closed. */
    readonly close = output<void>();

}
