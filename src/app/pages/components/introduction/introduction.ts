import { Component } from '@angular/core';
import { COMPONENT_REGISTRY } from '../../../features/components/component-registry';


@Component({
    imports: [],
    selector: 'app-introduction',
    styleUrl: './introduction.scss',
    templateUrl: './introduction.html',
})
export class Introduction {

    /** Total number of components in the registry. */
    readonly componentCount = COMPONENT_REGISTRY.filter(
        component => component.isComponent
    ).length;

}
