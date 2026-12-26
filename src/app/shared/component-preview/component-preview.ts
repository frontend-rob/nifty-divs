
import { Component, ElementRef, effect, input, signal, viewChild, type Type } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { GripVerticalIcon } from '@hugeicons/core-free-icons';

@Component({
    imports: [NgComponentOutlet, HugeiconsIconComponent],
    selector: 'app-component-preview',
    styleUrls: ['./component-preview.scss'],
    templateUrl: './component-preview.html',
})
export class ComponentPreview {

    /** The component to be previewed */
    component = input.required<Type<unknown>>();

    /** The current preview mode */
    mode = input<'desktop' | 'mobile'>('desktop');

    /** The current width of the preview panel */
    readonly previewWidth = signal<number | null>(null);

    /** Whether the preview panel is currently being resized */
    readonly isResizing = signal(false);

    /** Whether the preview width indicator is visible */
    readonly showWidthIndicator = signal(false);

    /** Timer for hiding the preview width indicator */
    private widthIndicatorTimeout?: ReturnType<typeof setTimeout>;

    /** The wrapper element of the preview panel */
    private readonly previewWrapper = viewChild<ElementRef<HTMLElement>>('previewWrapper');

    /** The icon for the resize handle */
    readonly GripVerticalIcon = GripVerticalIcon;

    /** Internal resize state */
    private resizeHandle: HTMLElement | null = null;
    private resizeStartX = 0;
    private resizeStartWidth = 0;
    private isInitialMode = true;

    constructor() {
        effect(() => {
            const mode = this.mode();

            this.previewWidth.set(
                mode === 'desktop' ? null : 375
            );

            if (this.isInitialMode) {
                this.isInitialMode = false;
                return;
            }

            this.showWidthIndicator.set(true);

            clearTimeout(this.widthIndicatorTimeout);

            this.widthIndicatorTimeout = setTimeout(() => {
                this.showWidthIndicator.set(false);
            }, 1500);
        });
    }

    /** Starts the resize action */
    startResize(event: PointerEvent) {
        event.preventDefault();

        this.isResizing.set(true);
        this.resizeStartX = event.clientX;

        this.resizeStartWidth =
            this.previewWidth() ??
            (this.previewWrapper()?.nativeElement.clientWidth ?? 16) - 16;

        this.resizeHandle = event.currentTarget as HTMLElement;
        this.resizeHandle.setPointerCapture(event.pointerId);

        this.resizeHandle.addEventListener('pointermove', this.onResize);
        this.resizeHandle.addEventListener('pointerup', this.stopResize);
        this.resizeHandle.addEventListener('pointercancel', this.stopResize);
    }

    /** Handles the resize action */
    private onResize = (event: PointerEvent) => {
        if (!this.isResizing()) return;

        const delta = event.clientX - this.resizeStartX;
        const wrapperWidth = (this.previewWrapper()?.nativeElement.clientWidth ?? 16) - 16;

        const newWidth = Math.round(Math.min(
            wrapperWidth,
            Math.max(375, this.resizeStartWidth + delta)
        ));

        this.previewWidth.set(newWidth);
        this.showWidthIndicator.set(true);

        clearTimeout(this.widthIndicatorTimeout);

        this.widthIndicatorTimeout = setTimeout(() => {
            this.showWidthIndicator.set(false);
        }, 1500);
    };

    /** Stops the resize action */
    private stopResize = () => {
        this.isResizing.set(false);

        if (!this.resizeHandle) return;

        this.resizeHandle.removeEventListener('pointermove', this.onResize);
        this.resizeHandle.removeEventListener('pointerup', this.stopResize);
        this.resizeHandle.removeEventListener('pointercancel', this.stopResize);

        this.resizeHandle = null;
    };
}
