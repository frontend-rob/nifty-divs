
import {
    afterNextRender,
    Component,
    effect,
    ElementRef,
    input,
    OnDestroy,
    viewChild,
} from '@angular/core';

import {
    DEFAULT_DOT_GRID_SETTINGS,
    DotGridEngine,
    DotGridSettings,
    DotGridShape,
} from './dot-grid.engine';

/**
 * An interactive WebGL2 dot grid with configurable appearance,
 * pointer interaction and animation effects.
 *
 * The rendering engine is initialized after the component has been
 * rendered and automatically destroyed when the component is removed.
 */
@Component({
    selector: 'app-dot-grid',
    templateUrl: './dot-grid.html',
    styleUrl: './dot-grid.scss',
})
export class DotGrid implements OnDestroy {

    // Appearance
    readonly shape = input<DotGridShape>('circle');
    readonly baseColor = input('#d4d4d8');
    readonly activeColor = input('#18181b');
    readonly dotSize = input(5);
    readonly gap = input(18);

    // Interaction
    readonly proximity = input(200);
    readonly strength = input(0.5);
    readonly bounce = input(0.3);
    readonly tension = input(0.4);
    readonly returnDuration = input(1.4);

    // Click shock
    readonly shockRadius = input(400);
    readonly shockStrength = input(3);
    readonly clickShock = input(true);

    // Animation
    readonly swell = input(0.4);
    readonly stretch = input(0.2);
    readonly glow = input(0.5);
    readonly fade = input(0);
    readonly opacity = input(0.3);
    readonly intro = input(false);
    readonly mouseInteraction = input(true);


    // Rendering
    /** Optional device pixel ratio override. */
    readonly dpr = input<number | undefined>(undefined);

    // Styling
    /** Additional CSS class applied to the component's root element. */
    readonly className = input('');
    private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
    private engine: DotGridEngine | null = null;


    /**
     * Sets up the rendering lifecycle and reacts to input changes.
     */
    constructor() {
        afterNextRender(() => {
            this.initializeEngine();
        });

        effect(() => {
            this.engine?.updateSettings(this.getSettings());
        });
    }


    /**
     * Releases the rendering engine and its associated resources.
     */
    ngOnDestroy(): void {
        this.engine?.destroy();
        this.engine = null;
    }


    /**
     * Collects the current component inputs into engine settings.
     */
    private getSettings(): DotGridSettings {
        return {
            ...DEFAULT_DOT_GRID_SETTINGS,

            dotSize: this.dotSize(),
            gap: this.gap(),
            baseColor: this.baseColor(),
            activeColor: this.activeColor(),
            shape: this.shape(),

            proximity: this.proximity(),
            strength: this.strength(),
            bounce: this.bounce(),
            tension: this.tension(),
            returnDuration: this.returnDuration(),

            shockRadius: this.shockRadius(),
            shockStrength: this.shockStrength(),
            clickShock: this.clickShock(),

            swell: this.swell(),
            stretch: this.stretch(),
            glow: this.glow(),
            fade: this.fade(),
            opacity: this.opacity(),
            intro: this.intro(),

            mouseInteraction: this.mouseInteraction(),

            dpr: this.dpr(),
        };
    }


    /**
     * Creates and initializes the WebGL rendering engine.
     */
    private initializeEngine(): void {
        const canvas = this.canvasRef().nativeElement;

        try {
            this.engine = new DotGridEngine(canvas, this.getSettings());
        } catch (error) {
            console.error('Failed to initialize DotGrid:', error);
        }
    }
}
