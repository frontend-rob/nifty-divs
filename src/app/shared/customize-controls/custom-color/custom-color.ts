
import { Component, ElementRef, inject, input, output, signal } from '@angular/core';
import { ColorPicker } from './color-picker/color-picker';

@Component({
    imports: [ColorPicker],
    selector: 'app-custom-color',
    templateUrl: './custom-color.html',
    styleUrl: './custom-color.scss',
    host: {
        '(document:click)': 'onDocumentClick($event)',
        '(document:keydown.escape)': 'onEscapeKey()'
    }
})
export class CustomColor {

    // Dependencies
    private readonly elementRef = inject(ElementRef<HTMLElement>);

    // Inputs & Outputs
    readonly id = input.required<string>();
    readonly label = input.required<string>();
    readonly value = input<string | undefined>();
    readonly valueChange = output<string>();

    // State
    readonly isOpen = signal(false);

    /** Toggle the popover open or closed. */
    togglePopover(): void {
        this.isOpen.update(open => !open);
    }

    /** Close the popover if a click occurs outside of it. */
    onDocumentClick(event: MouseEvent): void {
        if (!this.elementRef.nativeElement.contains(event.target as Node)) {
            this.isOpen.set(false);
        }
    }

    /** Close the popover when the Escape key is pressed. */
    onEscapeKey(): void {
        this.isOpen.set(false);
    }
}
