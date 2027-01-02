import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { CheckIcon, Copy01Icon } from '@hugeicons/core-free-icons';

@Component({
    imports: [HugeiconsIconComponent],
    selector: 'app-code-usage',
    styleUrl: './code-usage.scss',
    templateUrl: './code-usage.html',
})
export class CodeUsage { 

    // Icons used in the template
    readonly CheckIcon = CheckIcon;
    readonly Copy01Icon = Copy01Icon;

    // Method to handle copy code action
    copyCode() {
        // Implement the logic to copy code to clipboard
    }

    // Method to check if the code has been copied
    isCopied() {
        // Implement the logic to check if the code has been copied
        return false;
    }
}
