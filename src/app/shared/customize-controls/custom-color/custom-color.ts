import { Component, input, output } from '@angular/core';

@Component({
    selector: 'app-custom-color',
    templateUrl: './custom-color.html',
    styleUrl: './custom-color.scss',
})
export class CustomColor {

    /** Unique identifier for the color picker */
    readonly id = input.required<string>();

    /** Label displayed above the color picker */
    readonly label = input.required<string>();

    /** Current color value */
    readonly value = input<string | undefined>();

    /** Emits the selected color */
    readonly valueChange = output<string>();

    /** Handles color value changes */
    onValueChange(event: Event): void {
        const target = event.target;

        if (target instanceof HTMLInputElement) {
            this.valueChange.emit(target.value);
        }
    }
}