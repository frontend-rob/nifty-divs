import { 
    Component,
    ElementRef,
    OnDestroy,
    computed,
    inject,
    input,
    output,
    signal,
    viewChild } from '@angular/core';
import { FavoritesService } from '../../services/favorites.service';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
    ViewIcon,
    CodeXmlIcon,
    ComputerIcon,
    Tablet01Icon,
    SmartPhone01Icon,
    HeartIcon,
    Share08Icon,
    MoreHorizontalIcon,
    CheckIcon
} from '@hugeicons/core-free-icons';

@Component({
    imports: [HugeiconsIconComponent],
    selector: 'app-component-toolbar',
    styleUrl: './component-toolbar.scss',
    templateUrl: './component-toolbar.html',
    host: {
        '(document:click)': 'onDocumentClick($event)',
    },
})
export class ComponentToolbar implements OnDestroy {

    /** Injected service for managing favorite components */
    private readonly favoritesService = inject(FavoritesService);

    /** ID of the component being displayed in the toolbar */
    readonly componentId = input.required<string>();

    /** State indicating whether the component is liked */
    readonly isLiked = computed(() =>
        this.favoritesService.isFavorite(this.componentId())
    );

    /** Active tab of the component toolbar ('preview' or 'code') */
    readonly activeTab = input<'preview' | 'code'>('preview');

    /** Preview mode of the component toolbar ('desktop', 'tablet', 'mobile', or null) */
    readonly previewMode = input<'desktop' | 'tablet' | 'mobile' | null>('desktop');
    
    /** Event emitted when the active tab changes */
    readonly activeTabChange = output<'preview' | 'code'>();

    /** Event emitted when the preview mode changes */
    readonly previewModeChange = output<'desktop' | 'tablet' | 'mobile' | null>();

    /** Event emitted when the preview width changes */
    readonly previewWidth = input<number | null>(null);

    /** Icons used in the component toolbar */
    readonly ViewIcon = ViewIcon;
    readonly CodeXmlIcon = CodeXmlIcon;
    readonly ComputerIcon = ComputerIcon;
    readonly Tablet01Icon = Tablet01Icon;
    readonly SmartPhone01Icon = SmartPhone01Icon;
    readonly HeartIcon = HeartIcon;
    readonly Share08Icon = Share08Icon;
    readonly MoreHorizontalIcon = MoreHorizontalIcon;
    readonly CheckIcon = CheckIcon;

    /** State indicating whether the mobile menu is open */
    readonly isMobileMenuOpen = signal(false);

    /** Signal for displaying notifications */
    readonly notification = signal('');

    /** Reference to the mobile menu element */
    private readonly mobileMenu = viewChild<ElementRef<HTMLElement>>('mobileMenu');

    /** Timeout ID for clearing notifications */
    private notificationTimeout?: ReturnType<typeof setTimeout>;


    /** Cleans up resources when the component is destroyed */
    ngOnDestroy() {
        clearTimeout(this.notificationTimeout);
    }

    /** Sets the active tab of the component toolbar */
    setActiveTab(tab: 'preview' | 'code') {
        this.activeTabChange.emit(tab);
    }

    /** Sets the preview mode of the component toolbar */
    setPreviewMode(mode: 'desktop' | 'tablet' | 'mobile') {
        this.previewModeChange.emit(mode);
    }

    /** Toggles the mobile menu open or closed */
    toggleMobileMenu() {
        this.isMobileMenuOpen.update(open => !open);
    }

    /** Likes or unlikes the current component */
    likeThisComponent() {
        const isLiked = this.favoritesService.isFavorite(this.componentId());
        this.favoritesService.toggleFavorite(this.componentId());
        this.showNotification(
            isLiked ? 'Removed from favorites' : 'Added to favorites'
        );

        this.isMobileMenuOpen.set(false);
    }

    /** Handles clicks outside the mobile menu to close it */
    onDocumentClick(event: MouseEvent) {
        const target = event.target;
        const menu = this.mobileMenu()?.nativeElement;

        if (!(target instanceof Node) || !menu?.contains(target)) {
            this.isMobileMenuOpen.set(false);
        }
    }

    /** Copies the share link to the clipboard */
    async copyShareLink(): Promise<void> {
        await navigator.clipboard.writeText(window.location.href);
        this.showNotification('Link copied');
        this.isMobileMenuOpen.set(false);
    }

    /** Displays a notification for a limited time */
    showNotification(message: string) {
        this.notification.set(message);
        
        clearTimeout(this.notificationTimeout);

        this.notificationTimeout = setTimeout(() => {
            this.notification.set('');
        }, 3000);
    }

}
