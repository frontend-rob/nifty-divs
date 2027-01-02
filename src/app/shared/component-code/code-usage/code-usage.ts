import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ThemeService } from '../../../services/theme.service';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { CheckIcon, Copy01Icon } from '@hugeicons/core-free-icons';
import { CodeHighlighterService } from '../../../services/code-highlighter.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import type { ComponentInputDefinition } from '../../../features/components/component-definition.model';

@Component({
    imports: [HugeiconsIconComponent],
    selector: 'app-code-usage',
    styleUrl: './code-usage.scss',
    templateUrl: './code-usage.html',
})
export class CodeUsage {
    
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

    /** Signal indicating if the code has been copied. */
    readonly isCopied = signal(false);

    /** Input definitions of the current component. */
    readonly inputs = input<ComponentInputDefinition[]>([]);

    /** Current values of the component inputs. */
    readonly values = input<Record<string, unknown>>({});

    /** Icons used in the template. */
    readonly CheckIcon = CheckIcon;
    readonly Copy01Icon = Copy01Icon;

    constructor() {
        effect(() => {
            this.themeService.theme();
            void this.highlightCode(this.usageCode());
        });
    }

    /** Highlights the given code string and updates the highlightedCode signal. */
    private async highlightCode(code: string): Promise<void> {
        const highlighted = await this.codeHighlighter.highlight(code, 'html');

        this.highlightedCode.set(
            this.sanitizer.bypassSecurityTrustHtml(highlighted)
        );
    }

    /** Copies the original HTML code to the clipboard. */
    async copyCode(): Promise<void> {
        await navigator.clipboard.writeText(this.usageCode());

        this.isCopied.set(true);

        setTimeout(() => {
            this.isCopied.set(false);
        }, 2000);
    }

    /** Dynamically generated usage code based on current input values. */
    readonly usageCode = computed(() => {
        let code = this.code();

        for (const input of this.inputs()) {
            const value = this.values()[input.name];

            if (value === undefined) continue;

            const formattedValue = typeof value === 'string'
                ? `'${value}'`
                : String(value);

            const pattern = new RegExp(
                `\\[${input.name}\\]="[^"]*"`,
                'g'
            );

            code = code.replace(
                pattern,
                `[${input.name}]=${JSON.stringify(formattedValue)}`
            );
        }

        return code;
    });

}