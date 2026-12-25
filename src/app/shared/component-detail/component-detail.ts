import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DEMO_REGISTRY } from '../../features/components/demo-registry';
import { ComponentToolbar } from '../component-toolbar/component-toolbar';
import { ComponentPreview } from '../component-preview/component-preview';
import { ComponentCode } from '../component-code/component-code';
import { ComponentCustomize } from '../component-customize/component-customize';
import { ComponentOverview } from '../component-overview/component-overview';

@Component({
    imports: [
        ComponentToolbar,
        ComponentPreview,
        ComponentCode,
        ComponentCustomize,
        ComponentOverview
    ],
    selector: 'app-component-detail',
    styleUrl: './component-detail.scss',
    templateUrl: './component-detail.html',
})
export class ComponentDetail {

    private readonly route = inject(ActivatedRoute);

    readonly demo = computed(() => {
        const id = this.route.snapshot.paramMap.get('id');

        return DEMO_REGISTRY.find(demo => demo.id === id);
    });
}