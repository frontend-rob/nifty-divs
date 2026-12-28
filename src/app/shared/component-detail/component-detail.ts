
import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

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

    /** Injected route to access route parameters */
    private readonly route = inject(ActivatedRoute);

    /** Signal to track the active tab ('preview' or 'code') */
    readonly activeTab = signal<'preview' | 'code'>('preview');

    /** Signal to track the preview mode ('desktop', 'tablet', 'mobile', or null) */
    readonly previewMode = signal<'desktop' | 'tablet' | 'mobile' | null>('desktop');

    /** Signal to track the current preview width */
    readonly currentPreviewWidth = signal<number | null>(null);

    /** Signal containing the current route ID */
    private readonly routeId = toSignal(
        this.route.paramMap.pipe(
            map(params => params.get('id'))
        )
    );

    /** Computed signal to get the current demo based on the route parameter */
    readonly demo = computed(() =>
        DEMO_REGISTRY.find(demo => demo.id === this.routeId())
    );

    /** Signal containing the current input values of the active demo */
    readonly componentInputs = linkedSignal<Record<string, unknown>>(() => {
        const inputs = this.demo()?.inputs ?? [];

        return Object.fromEntries(
            inputs.map(input => [input.name, input.defaultValue])
        );
    });
}
