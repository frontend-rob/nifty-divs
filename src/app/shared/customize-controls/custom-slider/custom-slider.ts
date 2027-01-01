import { Component, input, output } from '@angular/core';

@Component({
    selector: 'app-custom-slider',
    templateUrl: './custom-slider.html',
    styleUrl: './custom-slider.scss',
})
export class CustomSlider {

    /** Unique identifier for the slider */
    readonly id = input.required<string>();

    /** Label displayed above the slider */
    readonly label = input.required<string>();

    /** Current slider value */
    readonly value = input.required<number>();

    /** Minimum allowed value */
    readonly min = input.required<number>();

    /** Maximum allowed value */
    readonly max = input.required<number>();

    /** Slider step size */
    readonly step = input.required<number>();

    /** Unit displayed alongside the current value */
    readonly unit = input('');

    /** Emits the updated slider value */
    readonly valueChange = output<number>();

    /** Handles slider value changes */
    onValueChange(event: Event): void {
        const target = event.target;

        if (target instanceof HTMLInputElement) {
            this.valueChange.emit(Number(target.value));
        }
    }
}