import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class FavoritesService {

    /** Key used for storing favorites in local storage */
    private readonly favoritesStorageKey = 'nifty-divs-favorites';

    /** Signal containing all favorite component IDs */
    readonly favorites = signal<string[]>(this.loadFavorites());

    /** Loads favorite component IDs from local storage */
    private loadFavorites(): string[] {
        const favorites = localStorage.getItem(this.favoritesStorageKey);
        if (!favorites) return [];

        try {
            const parsed: unknown = JSON.parse(favorites);
            return Array.isArray(parsed)
                ? parsed.filter((item): item is string => typeof item === 'string')
                : [];
        } catch {
            return [];
        }
    }

    /** Adds or removes a component from favorites */
    toggleFavorite(id: string): void {
        this.favorites.update(favorites =>
            favorites.includes(id)
                ? favorites.filter(favorite => favorite !== id)
                : [...favorites, id]
        );

        localStorage.setItem(
            this.favoritesStorageKey,
            JSON.stringify(this.favorites())
        );
    }

    /** Checks whether a component is in favorites */
    isFavorite(id: string): boolean {
        return this.favorites().includes(id);
    }

    /** Removes a component from favorites */
    removeFavorite(id: string): void {
        this.favorites.update(favorites =>
            favorites.filter(favorite => favorite !== id)
        );

        localStorage.setItem(
            this.favoritesStorageKey,
            JSON.stringify(this.favorites())
        );
    }

}