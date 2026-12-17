
import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';

type Theme = 'light' | 'dark';

@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        Header
    ],
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App implements OnInit {

    /** Central state for the currently active theme. */
    theme = signal<Theme>('light');

    /**
     * Initializes the theme state using the theme
     * already applied to the document in index.html.
     */
    ngOnInit(): void {
        const currentTheme = document.documentElement.getAttribute('data-theme') as Theme;
        this.theme.set(currentTheme);
    }

    /**
     * Applies the selected theme and synchronizes
     * the document, local storage, and browser theme color.
     *
     * @param theme - The theme to apply ('light' or 'dark').
     */
    private setTheme(theme: Theme): void {
        this.theme.set(theme);
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateThemeColor(theme);
    }

    /**
     * Updates the browser's theme color,
     * for example the address bar color on mobile devices.
     *
     * @param theme - The currently active theme.
     */
    private updateThemeColor(theme: Theme): void {
        const metaThemeColor = document.querySelector(
            'meta[name="theme-color"]'
        );

        const color = theme === 'dark'
            ? '#09090b'
            : '#fafafa';

        metaThemeColor?.setAttribute('content', color);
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
}
