
import { Component, DestroyRef, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { CheckIcon, Copy01Icon } from '@hugeicons/core-free-icons';

type ColorFormat = 'HEX' | 'RGB' | 'HSL';
type HexChannel = 'Hex';
type RgbChannel = 'r' | 'g' | 'b';
type HslChannel = 'h' | 's' | 'l';

interface HsbColor {
    h: number;
    s: number;
    b: number;
}

interface RgbColor {
    r: number;
    g: number;
    b: number;
}

interface HslColor {
    h: number;
    s: number;
    l: number;
}

@Component({
    imports: [HugeiconsIconComponent],
    selector: 'app-color-picker',
    templateUrl: './color-picker.html',
    styleUrl: './color-picker.scss',
})
export class ColorPicker {

    // Dependencies
    private readonly destroyRef = inject(DestroyRef);

    // Inputs & Outputs
    readonly value = input<string | undefined>();
    readonly valueChange = output<string>();

    // Constants
    readonly hexChannels: HexChannel[] = ['Hex'];
    readonly rgbChannels: RgbChannel[] = ['r', 'g', 'b'];
    readonly hslChannels: HslChannel[] = ['h', 's', 'l'];
    readonly CheckIcon = CheckIcon;
    readonly Copy01Icon = Copy01Icon;

    private readonly clipboardFeedbackDuration = 2500;

    // State
    readonly hue = linkedSignal(() =>
        hexToHsb(this.value() ?? '#ffffff')?.h ?? 0
    );

    readonly saturation = linkedSignal(() =>
        hexToHsb(this.value() ?? '#ffffff')?.s ?? 100
    );

    readonly brightness = linkedSignal(() =>
        hexToHsb(this.value() ?? '#ffffff')?.b ?? 100
    );

    readonly hexValue = linkedSignal(() =>
        this.value() ?? '#ffffff'
    );

    readonly colorFormat = signal<ColorFormat>('HEX');
    readonly isCopied = signal(false);

    // Computed values
    readonly hueColor = computed(() =>
        `hsl(${this.hue()} 100% 50%)`
    );

    readonly currentHex = computed(() =>
        hsbToHex({
            h: this.hue(),
            s: this.saturation(),
            b: this.brightness()
        })
    );

    readonly rgb = computed(() =>
        hexToRgb(this.currentHex()) ?? { r: 0, g: 0, b: 0 }
    );

    readonly hsl = computed(() =>
        hexToHsl(this.currentHex()) ?? { h: 0, s: 0, l: 0 }
    );

    // Lifecycle
    private copyTimeout?: ReturnType<typeof setTimeout>;

    constructor() {
        this.destroyRef.onDestroy(() => {
            this.clearCopyTimeout();
        });
    }

    /** Toggle the color format between HEX, RGB, and HSL. */
    toggleColorFormat(): void {
        const formats: ColorFormat[] = ['HEX', 'RGB', 'HSL'];

        this.colorFormat.update(current => {
            const index = formats.indexOf(current);
            return formats[(index + 1) % formats.length];
        });
    }

    // Color area interaction

    /** Handle pointer down events on the color area. */
    onColorAreaPointerDown(event: PointerEvent): void {
        this.capturePointer(event);
        this.updateColorArea(event);
    }

    /** Handle pointer move events on the color area. */
    onColorAreaPointerMove(event: PointerEvent): void {
        if (event.buttons !== 1) return;
        this.updateColorArea(event);
    }

    /** Update the color based on pointer position within the color area. */
    private updateColorArea(event: PointerEvent): void {
        const area = this.getPointerElement(event);
        if (!area) return;

        const rect = area.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = this.getNormalizedPosition(event.clientX, rect.left, rect.width);
        const y = this.getNormalizedPosition(event.clientY, rect.top, rect.height);

        this.saturation.set(x * 100);
        this.brightness.set((1 - y) * 100);

        this.emitCurrentColor();
    }

    // Hue interaction

    /** Handle pointer down events on the hue slider. */
    onHuePointerDown(event: PointerEvent): void {
        this.capturePointer(event);
        this.updateHue(event);
    }

    /** Handle pointer move events on the hue slider. */
    onHuePointerMove(event: PointerEvent): void {
        if (event.buttons !== 1) return;
        this.updateHue(event);
    }

    /** Update the hue based on pointer position within the hue slider. */
    private updateHue(event: PointerEvent): void {
        const slider = this.getPointerElement(event);
        if (!slider) return;

        const rect = slider.getBoundingClientRect();
        if (!rect.width) return;

        const position = this.getNormalizedPosition(
            event.clientX,
            rect.left,
            rect.width
        );

        this.hue.set(position * 360);
        this.emitCurrentColor();
    }

    // Pointer helpers

    /** Capture the pointer for the given event. */
    private capturePointer(event: PointerEvent): void {
        this.getPointerElement(event)?.setPointerCapture(event.pointerId);
    }

    /** Get the element associated with the pointer event. */
    private getPointerElement(event: PointerEvent): HTMLElement | null {
        return event.currentTarget instanceof HTMLElement
            ? event.currentTarget
            : null;
    }

    /** Get the normalized position of the pointer within a given range. */
    private getNormalizedPosition(position: number, start: number, size: number): number {
        return Math.min(1, Math.max(0, (position - start) / size));
    }

    // Color synchronization

    /** Set the HSB values based on the given HEX color. */
    private setHsbFromHex(hex: string): void {
        const color = hexToHsb(hex);
        if (!color) return;

        this.hue.set(color.h);
        this.saturation.set(color.s);
        this.brightness.set(color.b);
    }

    /** Update the current color based on the given HEX value. */
    private updateColor(hex: string): void {
        this.setHsbFromHex(hex);
        this.hexValue.set(hex);
        this.valueChange.emit(hex);
    }

    /** Emit the current color as a HEX value. */
    private emitCurrentColor(): void {
        this.updateColor(this.currentHex());
    }

    // HEX input

    /** Handle changes to the HEX input field. */
    onHexValueChange(event: Event): void {
        const target = this.getInputElement(event);
        if (!target) return;

        const hex = target.value.trim();

        if (!/^#[0-9a-fA-F]{6}$/.test(hex)) {
            target.value = this.hexValue();
            return;
        }

        this.updateColor(hex.toLowerCase());
    }

    // RGB input

    /** Handle changes to the RGB input fields. */
    onRgbValueChange(channel: RgbChannel, event: Event): void {
        const target = this.getInputElement(event);
        if (!target) return;

        const value = Number(target.value);

        if (
            target.value.trim() === '' ||
            !Number.isInteger(value) ||
            value < 0 ||
            value > 255
        ) {
            target.value = String(this.rgb()[channel]);
            return;
        }

        const hex = rgbToHex({
            ...this.rgb(),
            [channel]: value
        });

        this.updateColor(hex);
    }

    // HSL input

    /** Handle changes to the HSL input fields. */
    onHslValueChange(channel: HslChannel, event: Event): void {
        const target = this.getInputElement(event);
        if (!target) return;

        const value = Number(target.value);

        const limits = {
            h: 360,
            s: 100,
            l: 100
        };

        if (
            target.value.trim() === '' ||
            !Number.isInteger(value) ||
            value < 0 ||
            value > limits[channel]
        ) {
            target.value = String(this.hsl()[channel]);
            return;
        }

        const hex = hslToHex({
            ...this.hsl(),
            [channel]: value
        });

        this.updateColor(hex);
    }

    /** Get the input element from the event, if available. */
    private getInputElement(event: Event): HTMLInputElement | null {
        return event.target instanceof HTMLInputElement
            ? event.target
            : null;
    }

    // Clipboard

    /** Copy the current color to the clipboard. */
    async copyColor(): Promise<void> {
        const color = this.getFormattedColor();

        try {
            await navigator.clipboard.writeText(color);

            this.isCopied.set(true);
            this.clearCopyTimeout();

            this.copyTimeout = setTimeout(() => {
                this.isCopied.set(false);
            }, this.clipboardFeedbackDuration);
        } catch {
            this.isCopied.set(false);
        }
    }

    /** Get the current color formatted according to the selected color format. */
    private getFormattedColor(): string {
        switch (this.colorFormat()) {
            case 'RGB': {
                const { r, g, b } = this.rgb();
                return `rgb(${r}, ${g}, ${b})`;
            }

            case 'HSL': {
                const { h, s, l } = this.hsl();
                return `hsl(${h}, ${s}%, ${l}%)`;
            }

            default:
                return this.currentHex();
        }
    }

    /** Clear the copy-to-clipboard timeout, if it exists. */
    private clearCopyTimeout(): void {
        if (this.copyTimeout === undefined) return;

        clearTimeout(this.copyTimeout);
        this.copyTimeout = undefined;
    }
}

// Color conversion utilities

/** Convert HSB to HEX. */
function hsbToHex({ h, s, b }: HsbColor): string {
    const saturation = s / 100;
    const brightness = b / 100;
    const chroma = brightness * saturation;
    const hue = h / 60;
    const x = chroma * (1 - Math.abs((hue % 2) - 1));

    let r = 0;
    let g = 0;
    let blue = 0;

    if (hue >= 0 && hue < 1) {
        [r, g, blue] = [chroma, x, 0];
    } else if (hue < 2) {
        [r, g, blue] = [x, chroma, 0];
    } else if (hue < 3) {
        [r, g, blue] = [0, chroma, x];
    } else if (hue < 4) {
        [r, g, blue] = [0, x, chroma];
    } else if (hue < 5) {
        [r, g, blue] = [x, 0, chroma];
    } else {
        [r, g, blue] = [chroma, 0, x];
    }

    const match = brightness - chroma;

    const toHex = (value: number): string =>
        Math.round((value + match) * 255).toString(16).padStart(2, '0');

    return `#${toHex(r)}${toHex(g)}${toHex(blue)}`;
}

/** Convert HEX to HSB. */
function hexToHsb(hex: string): HsbColor | null {
    const rgb = hexToRgb(hex);
    if (!rgb) return null;

    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;

    let h = 0;

    if (delta !== 0) {
        if (max === r) {
            h = 60 * (((g - b) / delta) % 6);
        } else if (max === g) {
            h = 60 * ((b - r) / delta + 2);
        } else {
            h = 60 * ((r - g) / delta + 4);
        }
    }

    if (h < 0) h += 360;

    return {
        h,
        s: max === 0 ? 0 : (delta / max) * 100,
        b: max * 100
    };
}

/** Convert HEX to RGB. */
function hexToRgb(hex: string): RgbColor | null {
    const normalized = normalizeHex(hex);
    if (!normalized) return null;

    return {
        r: parseInt(normalized.slice(1, 3), 16),
        g: parseInt(normalized.slice(3, 5), 16),
        b: parseInt(normalized.slice(5, 7), 16)
    };
}

/** Convert RGB to HEX. */
function rgbToHex({ r, g, b }: RgbColor): string {
    const toHex = (value: number): string =>
        Math.round(value).toString(16).padStart(2, '0');

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** Convert HEX to HSL. */
function hexToHsl(hex: string): HslColor | null {
    const rgb = hexToRgb(hex);
    if (!rgb) return null;

    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;

    const l = (max + min) / 2;

    let h = 0;
    let s = 0;

    if (delta !== 0) {
        s = delta / (1 - Math.abs(2 * l - 1));

        if (max === r) {
            h = 60 * (((g - b) / delta) % 6);
        } else if (max === g) {
            h = 60 * ((b - r) / delta + 2);
        } else {
            h = 60 * ((r - g) / delta + 4);
        }
    }

    if (h < 0) h += 360;

    return {
        h: Math.round(h),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

/** Convert HSL to HEX. */
function hslToHex({ h, s, l }: HslColor): string {
    const saturation = s / 100;
    const lightness = l / 100;

    const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
    const hue = h / 60;
    const x = chroma * (1 - Math.abs((hue % 2) - 1));

    let r = 0;
    let g = 0;
    let b = 0;

    if (hue >= 0 && hue < 1) {
        [r, g, b] = [chroma, x, 0];
    } else if (hue < 2) {
        [r, g, b] = [x, chroma, 0];
    } else if (hue < 3) {
        [r, g, b] = [0, chroma, x];
    } else if (hue < 4) {
        [r, g, b] = [0, x, chroma];
    } else if (hue < 5) {
        [r, g, b] = [x, 0, chroma];
    } else {
        [r, g, b] = [chroma, 0, x];
    }

    const match = lightness - chroma / 2;

    const toHex = (value: number): string =>
        Math.round((value + match) * 255).toString(16).padStart(2, '0');

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** Normalize a HEX color to six-digit format. */
function normalizeHex(hex: string): string | null {
    const value = hex.trim();

    if (/^#[0-9a-fA-F]{6}$/.test(value)) {
        return value;
    }

    if (/^#[0-9a-fA-F]{3}$/.test(value)) {
        return `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`;
    }

    return null;
}
