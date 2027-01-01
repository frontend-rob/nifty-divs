import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {

    readonly theme = signal<Theme>('light');

    constructor() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'light' || currentTheme === 'dark') {
            this.theme.set(currentTheme);
        }
    }

    /**
     * Toggles between light and dark mode.
     */
    toggleTheme(): void {
        const newTheme = this.theme() === 'light'
            ? 'dark'
            : 'light';

        this.setTheme(newTheme);
    }

    /**
     * Sets the active theme.
     */
    setTheme(theme: Theme): void {
        this.theme.set(theme);
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateThemeColor(theme);
    }

    /**
     * Updates the browser theme color.
     */
    private updateThemeColor(theme: Theme): void {
        const metaThemeColor = document.querySelector(
            'meta[name="theme-color"]'
        );

        const color = theme === 'dark'
            ? '#0b0b0c'
            : '#ffffff';

        metaThemeColor?.setAttribute('content', color);
    }
}