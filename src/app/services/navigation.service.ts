
import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class NavigationService {

    /** Controls the visibility of the active page navigation. */
    readonly menuOpen = signal(false);

    /** Toggles the visibility of the active navigation. */
    toggle(): void {
        this.menuOpen.update(open => !open);
    }

    /** Closes the active navigation. */
    close(): void {
        this.menuOpen.set(false);
    }
}
