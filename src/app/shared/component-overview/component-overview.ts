import { Component, computed, input } from '@angular/core';
import { ComponentInputDefinition } from '../../features/components/component-definition.model';

@Component({
    imports: [],
    selector: 'app-component-overview',
    styleUrl: './component-overview.scss',
    templateUrl: './component-overview.html',
})
export class ComponentOverview {
    readonly inputs = input<ComponentInputDefinition[]>([]);

    readonly totalInputs = computed(() =>
        this.inputs().length
    );

    getInputType(input: ComponentInputDefinition): string {
        if (input.control?.type === 'select') {
            return input.control.options
                .map(option => `'${option}'`)
                .join(' | ');
        }

        return typeof input.defaultValue;
    }
}