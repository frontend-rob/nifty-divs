
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
    Delete03Icon,
    HeartIcon,
    ArrowRight02Icon,
    Search01Icon
} from '@hugeicons/core-free-icons';

import { FavoritesService } from '../../../services/favorites.service';
import { DEMO_REGISTRY } from '../../../features/components/demo-registry';
import { COMPONENT_REGISTRY } from '../../../features/components/component-registry';

@Component({
    imports: [
        RouterLink,
        HugeiconsIconComponent
    ],
    selector: 'app-favorites',
    styleUrl: './favorites.scss',
    templateUrl: './favorites.html',
})
export class Favorites {

    /** Injected service for managing favorite components */
    private readonly favoritesService = inject(FavoritesService);

    /** Icon for delete action */
    readonly Delete03Icon = Delete03Icon;
    readonly HeartIcon = HeartIcon;
    readonly ArrowRight02Icon = ArrowRight02Icon;
    readonly Search01Icon = Search01Icon;

    /** List of favorite component IDs */
    readonly favorites = this.favoritesService.favorites;

    /** Indicates whether a category filter is active */
    readonly hasActiveFilter = signal(false);

    /** Computed list of favorite demo definitions */
    readonly favoriteDemos = computed(() =>
        DEMO_REGISTRY
            .filter(demo => this.favorites().includes(demo.id))
            .map(demo => ({
                ...demo,
                route: COMPONENT_REGISTRY.find(
                    component => component.id === demo.id
                )?.route
            }))
    );

    /** Empty state messages */
    readonly emptyState = computed(() => ({
        headline: this.hasActiveFilter()
            ? 'No Matching Components'
            : 'No Favorites Yet',
        description: this.hasActiveFilter()
            ? 'Try a different search or clear the filters.'
            : "You haven't added any favorites yet."
    }));

    /** Removes a component from favorites */
    removeFavorite(id: string): void {
        this.favoritesService.removeFavorite(id);
    }

    /** Clears the active category filter */
    clearFilters(): void {
        this.hasActiveFilter.set(false);
    }
}
