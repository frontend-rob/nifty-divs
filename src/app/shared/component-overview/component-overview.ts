import { Component, computed, input } from '@angular/core';
import { ComponentInputDefinition } from '../../features/components/component-definition.model';
import { OverviewTable } from './overview-table/overview-table';
import { OverviewCards } from './overview-cards/overview-cards';

@Component({
    imports: [OverviewTable, OverviewCards],
    selector: 'app-component-overview',
    styleUrl: './component-overview.scss',
    templateUrl: './component-overview.html',
})
export class ComponentOverview {

    /** The list of input definitions for the component. */
    readonly inputs = input<ComponentInputDefinition[]>([]);

    /** The total number of input definitions for the component. */
    readonly totalInputs = computed(() =>
        this.inputs().length
    );

    /** Gets the type of the input based on its control type or default value. */
    getInputType(input: ComponentInputDefinition): string {
        if (input.control?.type === 'select') {
            return input.control.options
                .map(option => `'${option}'`)
                .join(' | ');
        }

        return typeof input.defaultValue;
    }
    
}