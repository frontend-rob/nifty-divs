import { Component, input, output } from '@angular/core';

@Component({
    selector: 'app-custom-toggle',
    templateUrl: './custom-toggle.html',
    styleUrl: './custom-toggle.scss',
})
export class CustomToggle {

    /** Unique identifier for the toggle */
    readonly id = input.required<string>();

    /** Label displayed next to the toggle */
    readonly label = input.required<string>();

    /** Current toggle state */
    readonly value = input.required<boolean>();

    /** Emits the updated toggle state */
    readonly valueChange = output<boolean>();

    /** Handles toggle value changes */
    onValueChange(event: Event): void {
        const target = event.target;

        if (target instanceof HTMLInputElement) {
            this.valueChange.emit(target.checked);
        }
    }
}