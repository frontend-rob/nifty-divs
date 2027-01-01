
import { Component, inject } from '@angular/core';
import { ThemeService } from './services/theme.service';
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
export class App {

    /** Central theme service */
    private readonly themeService = inject(ThemeService);

    /** Current active theme */
    readonly theme = this.themeService.theme;

    /**
     * Toggles between light and dark mode.
     */
    toggleTheme(): void {
        this.themeService.toggleTheme();
    }
}
