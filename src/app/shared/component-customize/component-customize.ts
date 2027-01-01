import { Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { UndoIcon } from '@hugeicons/core-free-icons';
import { ComponentInputDefinition } from '../../features/components/component-definition.model';
import { CustomColor } from '../customize-controls/custom-color/custom-color';
import { CustomSelect } from '../customize-controls/custom-select/custom-select';
import { CustomSlider } from '../customize-controls/custom-slider/custom-slider';
import { CustomToggle } from '../customize-controls/custom-toggle/custom-toggle';

@Component({
    imports: [
        CustomColor,
        CustomSelect,
        CustomSlider,
        CustomToggle,
        FormsModule,
        HugeiconsIconComponent
    ],
    selector: 'app-component-customize',
    styleUrl: './component-customize.scss',
    templateUrl: './component-customize.html',
})
export class ComponentCustomize {

    /** Available input definitions of the active demo */
    readonly inputs = input<ComponentInputDefinition[]>([]);

    /** Current input values of the active demo */
    readonly values = input<Record<string, unknown>>({});

    /** Emits updated input values */
    readonly valuesChange = output<Record<string, unknown>>();

    /** Icons used in the component */
    readonly UndoIcon = UndoIcon;

    /** Whether any input value differs from its default value */
    readonly hasChanges = computed(() => {
        return this.inputs().some(input =>
            !Object.is(this.values()[input.name], input.defaultValue)
        );
    });

    /** Inputs sorted by their order property */
    readonly sortedInputs = computed(() =>
        [...this.inputs()].sort((a, b) => {
            if (a.order === undefined) return 1;
            if (b.order === undefined) return -1;

            return a.order - b.order;
        })
    );

    /** Returns the current value of a color input */
    getColorValue(name: string): string | undefined {
        const value = this.values()[name];
        return typeof value === 'string' ? value : undefined;
    }

    /** Returns the current value of a select input */
    getSelectValue(name: string): string {
        const value = this.values()[name];
        return typeof value === 'string' ? value : '';
    }

    /** Returns the current value of a slider input */
    getSliderValue(name: string): number {
        const value = this.values()[name];

        return typeof value === 'number' ? value : 0;
    }

    /** Returns the current value of a toggle input */
    getToggleValue(name: string): boolean {
        return this.values()[name] === true;
    }

    /** Resets all input values to their default values */
    reset(): void {
        const defaultValues = Object.fromEntries(
            this.inputs().map(input => [input.name, input.defaultValue])
        );

        this.valuesChange.emit(defaultValues);
    }

    /** Updates the value of a component input */
    updateValue(name: string, value: unknown): void {
        this.valuesChange.emit({
            ...this.values(),
            [name]: value
        });
    }
}