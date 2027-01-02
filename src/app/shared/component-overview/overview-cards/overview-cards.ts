import { Component, input } from '@angular/core';
import { ComponentInputDefinition } from '../../../features/components/component-definition.model';

@Component({
    selector: 'app-overview-cards',
    styleUrl: './overview-cards.scss',
    templateUrl: './overview-cards.html',
})
export class OverviewCards {

    /** The list of input definitions for the component. */
    readonly inputs = input<ComponentInputDefinition[]>([]);

    /** Function to determine the type of an input. */
    readonly getInputType = input.required<(input: ComponentInputDefinition) => string>();
    
}