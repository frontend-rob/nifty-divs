import { Component, computed, inject } from '@angular/core';
import { FavoritesService } from '../../../services/favorites.service';
import { DEMO_REGISTRY } from '../../../features/components/demo-registry';

@Component({
    imports: [],
    selector: 'app-favorites',
    styleUrl: './favorites.scss',
    templateUrl: './favorites.html',
})
export class Favorites {

    /** Injected service for managing favorite components */
    private readonly favoritesService = inject(FavoritesService);

    /** List of favorite component IDs */
    readonly favorites = this.favoritesService.favorites;

    /** Favorite demo definitions */
    readonly favoriteDemos = computed(() =>
        DEMO_REGISTRY.filter(demo =>
            this.favorites().includes(demo.id)
        )
    );

    /** Removes a component from favorites */
    removeFavorite(id: string): void {
        this.favoritesService.removeFavorite(id);
    }
}