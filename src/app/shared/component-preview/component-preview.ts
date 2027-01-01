import {
    Component,
    ElementRef,
    OnDestroy,
    effect,
    input,
    output,
    signal,
    viewChild,
    type Type
} from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { GripVerticalIcon, Refresh03Icon } from '@hugeicons/core-free-icons';

@Component({
    imports: [NgComponentOutlet, HugeiconsIconComponent],
    selector: 'app-component-preview',
    styleUrls: ['./component-preview.scss'],
    templateUrl: './component-preview.html',
})
export class ComponentPreview implements OnDestroy {

    /** The component to be previewed */
    readonly component = input.required<Type<unknown>>();

    /** Inputs passed to the dynamically rendered component */
    readonly componentInputs = input<Record<string, unknown>>({});

    /** The current preview mode */
    readonly mode = input<'desktop' | 'tablet' | 'mobile' | null>('desktop');

    /** Event emitted when the preview panel width changes */
    readonly previewWidthChange = output<number>();

    /** Event emitted when the preview mode changes */
    readonly previewModeChange = output<'desktop' | null>();

    /** The current width of the preview panel */
    readonly previewWidth = signal<number | null>(null);

    /** Whether the preview panel is currently being resized */
    readonly isResizing = signal(false);

    /** Whether the preview width indicator is visible */
    readonly showWidthIndicator = signal(false);

    /** The wrapper element of the preview panel */
    private readonly previewWrapper = viewChild<ElementRef<HTMLElement>>('previewWrapper');

    /** Icons used in the component */
    readonly GripVerticalIcon = GripVerticalIcon;
    readonly Refresh03Icon = Refresh03Icon;

    /** Internal Resize States */
    private resizeHandle: HTMLElement | null = null;
    private resizeStartX = 0;
    private resizeStartWidth = 0;
    private isInitialMode = true;

    /** Timer for hiding the preview width indicator */
    private widthIndicatorTimeout?: ReturnType<typeof setTimeout>;

    /** Indicates whether the component supports animation refresh */
    readonly supportsAnimationRefresh = input(false);

    /** Trigger for refreshing the animation */
    readonly animationTrigger = signal(0);

    /** Refreshes the animation if supported */
    refreshAnimation(): void {
        this.animationTrigger.update(value => value + 1);
    }

    constructor() {
        effect(() => {
            const mode = this.mode();
            if (mode === null) return;
            this.previewWidth.set(mode === 'desktop' ? null : mode === 'tablet' ? 768 : 375);

            if (this.isInitialMode) {
                this.isInitialMode = false;
                return;
            }

            this.showWidthIndicatorTemporarily();
        });

        effect((onCleanup) => {
            const panel = this.previewWrapper()?.nativeElement;
            if (!panel) return;

            const observer = new ResizeObserver(entries => {
                const width = Math.round(entries[0].contentRect.width);
                this.previewWidthChange.emit(width);
            });

            observer.observe(panel);
            onCleanup(() => observer.disconnect());
        });
    }

    /** Cleans up resources when the component is destroyed */
    ngOnDestroy() {
        clearTimeout(this.widthIndicatorTimeout);
        this.stopResize();
    }

    /** Starts the resize action */
    startResize(event: PointerEvent) {
        event.preventDefault();
        this.isResizing.set(true);
        this.resizeStartX = event.clientX;
        this.resizeStartWidth = this.previewWidth() ?? (this.previewWrapper()?.nativeElement.clientWidth ?? 16) - 16;
        this.resizeHandle = event.currentTarget as HTMLElement;
        this.resizeHandle.setPointerCapture(event.pointerId);
        this.resizeHandle.addEventListener('pointermove', this.onResize);
        this.resizeHandle.addEventListener('pointerup', this.stopResize);
        this.resizeHandle.addEventListener('pointercancel', this.stopResize);
    }

    /** Shows the preview width indicator temporarily */
    private showWidthIndicatorTemporarily() {
        this.showWidthIndicator.set(true);

        clearTimeout(this.widthIndicatorTimeout);
        this.widthIndicatorTimeout = setTimeout(() => {
            this.showWidthIndicator.set(false);
        }, 1500);
    }

    /** Handles the resize action */
    private onResize = (event: PointerEvent) => {
        if (!this.isResizing()) return;

        const delta = event.clientX - this.resizeStartX;
        const wrapperWidth = (this.previewWrapper()?.nativeElement.clientWidth ?? 16) - 16;
        const newWidth = Math.round(Math.min(wrapperWidth, Math.max(375, this.resizeStartWidth + delta)));

        this.previewWidth.set(newWidth);
        this.previewModeChange.emit(newWidth >= wrapperWidth ? 'desktop' : null);
        this.showWidthIndicatorTemporarily();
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
