import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { UndoIcon } from '@hugeicons/core-free-icons';

@Component({
    imports: [
        HugeiconsIconComponent
    ],
    selector: 'app-component-customize',
    styleUrl: './component-customize.scss',
    templateUrl: './component-customize.html',
})
export class ComponentCustomize {

    /** Icons used in the component */
    readonly UndoIcon = UndoIcon;
}
