import { Component, ElementRef, inject, input, output, signal } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular'
import { ChevronDownIcon } from '@hugeicons/core-free-icons'

@Component({
    imports: [HugeiconsIconComponent],
    selector: 'app-custom-select',
    templateUrl: './custom-select.html',
    styleUrl: './custom-select.scss',
    host: {
        '(document:click)': 'onDocumentClick($event)'
    },
})
export class CustomSelect {

    /** Icons unsed in the component */
    readonly ChevronDownIcon = ChevronDownIcon;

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

    /** Indicates whether the select is open */
    readonly isOpen = signal(false);

    /** Handles clicks outside the component to close the dropdown */
    private readonly elementRef = inject(ElementRef<HTMLElement>);
    
    /** Handles select value changes */
    onValueChange(event: Event): void {
        const target = event.target;

        if (target instanceof HTMLSelectElement) {
            this.valueChange.emit(target.value);
        }
    }

    /** Toggles the dropdown open/closed */
    toggleDropdown(): void {
        this.isOpen.update(open => !open);
    }

    /** Selects an option from the dropdown */
    selectOption(option: string): void {
        this.valueChange.emit(option);
        this.isOpen.set(false);
    }

    /** Handles clicks outside the component to close the dropdown */
    onDocumentClick(event: Event): void {
        if (!this.elementRef.nativeElement.contains(event.target as Node)) {
            this.isOpen.set(false);
        }
    }
}