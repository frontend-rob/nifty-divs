
import { Injectable, inject } from '@angular/core';
import { createHighlighter, type Highlighter } from 'shiki';
import { ThemeService } from './theme.service';
import {
    niftyDivsDarkTheme,
    niftyDivsLightTheme
} from '../../utils/shiki-themes';

@Injectable({
    providedIn: 'root'
})
export class CodeHighlighterService {

    /** Injected ThemeService instance.*/
    private readonly themeService = inject(ThemeService);

    /** Promise resolving to the Shiki highlighter instance. */
    private highlighterPromise?: Promise<Highlighter>;

    /** Supported languages for syntax highlighting. */
    private readonly languages = ['html', 'typescript', 'scss'];

    /** Supported themes for syntax highlighting. */
    private readonly themes = [
        niftyDivsLightTheme,
        niftyDivsDarkTheme
    ];

    /** Retrieves the Shiki highlighter instance, creating it if necessary. */
    private getHighlighter(): Promise<Highlighter> {
        if (!this.highlighterPromise) {
            this.highlighterPromise = createHighlighter({
                themes: this.themes,
                langs: this.languages
            });
        }

        return this.highlighterPromise;
    }

    /** Highlights the given code string using the specified language and the current theme. */
    async highlight(code: string, language: string): Promise<string> {
        const highlighter = await this.getHighlighter();

        const theme = this.themeService.theme() === 'dark'
            ? 'nifty-divs-dark'
            : 'nifty-divs-light';

        return highlighter.codeToHtml(code, {
            lang: language,
            theme,
            transformers: [
                {
                    /** Adds a class and data-line attribute to each line node. */
                    line(node, line) {
                        this.addClassToHast(node, 'code-line');
                        node.properties['data-line'] = line;
                    }
                }
            ]
        });
    }
}
