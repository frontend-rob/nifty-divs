import { Component, input, output } from '@angular/core';

@Component({
    selector: 'app-custom-select',
    templateUrl: './custom-select.html',
    styleUrl: './custom-select.scss',
})
export class CustomSelect {

    /** Unique identifier for the select */
    readonly id = input.required<string>();

    /** Label displayed above the select */
    readonly label = input.required<string>();

    /** Available options */
    readonly options = input.required<string[]>();

    /** Currently selected value */
    readonly value = input.required<string>();

    /** Emits the selected option */
    readonly valueChange = output<string>();

    /** Handles select value changes */
    onValueChange(event: Event): void {
        const target = event.target;

        if (target instanceof HTMLSelectElement) {
            this.valueChange.emit(target.value);
        }
    }
}