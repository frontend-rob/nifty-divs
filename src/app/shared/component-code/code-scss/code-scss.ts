import { Component, effect, inject, input, signal } from '@angular/core';
import { ThemeService } from '../../../services/theme.service';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { CheckIcon, Copy01Icon } from '@hugeicons/core-free-icons';
import { CodeHighlighterService } from '../../../services/code-highlighter.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
    imports: [HugeiconsIconComponent],
    selector: 'app-code-scss',
    styleUrl: './code-scss.scss',
    templateUrl: './code-scss.html',
})
export class CodeSCSS {
    
    /** Injected CodeHighlighterService instance. */
    private readonly codeHighlighter = inject(CodeHighlighterService);
    
    /** Injected DomSanitizer instance. */
    private readonly sanitizer = inject(DomSanitizer);
    
    /** Injected ThemeService instance. */
    private readonly themeService = inject(ThemeService);

    /** Input for the code string to be highlighted. */
    readonly code = input.required<string>();
    
    /** Signal holding the highlighted code as SafeHtml. */
    readonly highlightedCode = signal<SafeHtml>('');

    /** Signal indicating whether the code has been copied. */
    readonly isCopied = signal(false);

    /** Icons used in the template. */
    readonly CheckIcon = CheckIcon;
    readonly Copy01Icon = Copy01Icon;

    constructor() {
        effect(() => {
            this.themeService.theme();
            void this.highlightCode(this.code());
        });
    }

    /** Highlights the given code string and updates the highlightedCode signal. */
    private async highlightCode(code: string): Promise<void> {
        const highlighted = await this.codeHighlighter.highlight(code, 'scss');

        this.highlightedCode.set(
            this.sanitizer.bypassSecurityTrustHtml(highlighted)
        );
    }

    /** Copies the original SCSS code to the clipboard. */
    async copyCode(): Promise<void> {
        await navigator.clipboard.writeText(this.code());

        this.isCopied.set(true);

        setTimeout(() => {
            this.isCopied.set(false);
        }, 2000);
    }
    
}