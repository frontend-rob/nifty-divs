import { Component, input } from '@angular/core';

@Component({
    selector: 'app-shiny-text',
    template: `
        <span class="shiny-text"
            [class.disabled]="disabled()"
            [attr.data-text]="text()"
            [style.--text-color]="color()"
            [style.--shine-color]="shineColor()"
            [style.--shine-speed]="speed() + 's'"
            [style.--shine-width]="shineWidth() + '%'"
            [style.--shine-animation-direction]="direction() === 'right' ? 'normal' : 'reverse'" >
            {{ text() }}
        </span>
    `,
    styleUrl: './shiny-text.scss',
})
export class ShinyText {

    /** Text displayed by the component */
    readonly text = input<string | undefined>(undefined);

    /** Base text color */
    readonly color = input<string | undefined>(undefined);

    /** Color of the shine effect */
    readonly shineColor = input<string | undefined>(undefined);

    /** Animation speed in seconds */
    readonly speed = input(2);

    /** Width of the shine effect in percent */
    readonly shineWidth = input(40);

    /** Direction of the shine animation */
    readonly direction = input<'left' | 'right'>('right');

    /** Whether the shine animation is disabled */
    readonly disabled = input(false);
}