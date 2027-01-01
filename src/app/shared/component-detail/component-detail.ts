import { Component, computed, effect, inject, linkedSignal, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import type { ComponentInputDefinition } from '../../features/components/component-definition.model';
import { DEMO_REGISTRY } from '../../features/components/demo-registry';
import { ComponentCode } from '../component-code/component-code';
import { ComponentCustomize } from '../component-customize/component-customize';
import { ComponentOverview } from '../component-overview/component-overview';
import { ComponentPreview } from '../component-preview/component-preview';
import { ComponentToolbar } from '../component-toolbar/component-toolbar';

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

    /** Injected router to listen for navigation events */
    private readonly router = inject(Router);

    /** Signal to track the active tab ('preview' or 'code') */
    readonly activeTab = signal<'preview' | 'code'>('preview');

    /** Signal to track the preview mode ('desktop', 'tablet', 'mobile', or null) */
    readonly previewMode = signal<'desktop' | 'tablet' | 'mobile' | null>('desktop');

    /** Signal to track the current preview width */
    readonly currentPreviewWidth = signal<number | null>(null);

    /** Key prefix for storing settings in session storage */
    constructor() {
        this.persistSettings();
        this.clearSettingsOnNavigation();
    }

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
        const demo = this.demo();
        return demo ? this.loadSettings(demo.id, demo.inputs) : {};
    });

    /** Load saved settings and merge them with the demo defaults */
    private loadSettings(demoId: string, inputs: ComponentInputDefinition[]): Record<string, unknown> {
        const defaults = Object.fromEntries(
            inputs.map(input => [input.name, input.defaultValue])
        );

        try {
            const stored = sessionStorage.getItem(this.getSettingsKey(demoId));
            if (!stored) return defaults;
            const savedValues: unknown = JSON.parse(stored);

            if (typeof savedValues !== 'object' || savedValues === null || Array.isArray(savedValues)) {
                return defaults;
            }

            return {
                ...defaults,
                ...Object.fromEntries(
                    Object.entries(savedValues).filter(([key]) => key in defaults)
                )
            };
        } catch {
            return defaults;
        }
    }

    /** Persist the current input values across page reloads */
    private persistSettings(): void {
        effect(() => {
            const demoId = this.demo()?.id;
            if (!demoId) return;
            sessionStorage.setItem(
                this.getSettingsKey(demoId),
                JSON.stringify(this.componentInputs())
            );
        });
    }

    /** Clear saved settings when navigating away from the current demo */
    private clearSettingsOnNavigation(): void {
        this.router.events.pipe(filter((event): event is NavigationStart => event instanceof NavigationStart), takeUntilDestroyed()).subscribe(() => {
            const demoId = this.demo()?.id;
            if (demoId) {
                sessionStorage.removeItem(this.getSettingsKey(demoId));
            }
        });
    }

    /** Get the session storage key for a demo */
    private getSettingsKey(demoId: string): string {
        return `nifty-divs:settings:${demoId}`;
    }
}
