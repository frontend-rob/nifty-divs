import { Component, input } from '@angular/core';
import { ComponentInputDefinition } from '../../../features/components/component-definition.model';

@Component({
    selector: 'app-overview-table',
    templateUrl: './overview-table.html',
    styleUrl: './overview-table.scss',
})
export class OverviewTable {

    /** The list of input definitions for the component. */
    readonly inputs = input<ComponentInputDefinition[]>([]);

    /** Function to determine the type of an input. */
    readonly getInputType = input.required<(input: ComponentInputDefinition) => string>();
    
}