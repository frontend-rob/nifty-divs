
import { Component, ElementRef, effect, input, output, signal, viewChild } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
    ViewIcon,
    CodeXmlIcon,
    ComputerIcon,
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
export class ComponentToolbar {

    /** Active tab of the component toolbar ('preview' or 'code') */
    readonly activeTab = input<'preview' | 'code'>('preview');

    /** Preview mode of the component toolbar ('desktop' or 'mobile') */
    readonly previewMode = input<'desktop' | 'mobile'>('desktop');

    /** Name of the component being displayed in the toolbar */
    readonly componentName = input.required<string>();

    /** Event emitted when the active tab changes */
    readonly activeTabChange = output<'preview' | 'code'>();

    /** Event emitted when the preview mode changes */
    readonly previewModeChange = output<'desktop' | 'mobile'>();

    /** Icons used in the component toolbar */
    readonly ViewIcon = ViewIcon;
    readonly CodeXmlIcon = CodeXmlIcon;
    readonly ComputerIcon = ComputerIcon;
    readonly SmartPhone01Icon = SmartPhone01Icon;
    readonly HeartIcon = HeartIcon;
    readonly Share08Icon = Share08Icon;
    readonly MoreHorizontalIcon = MoreHorizontalIcon;
    readonly CheckIcon = CheckIcon;

    /** State indicating whether the mobile menu is open */
    readonly isMobileMenuOpen = signal(false);

    /** State indicating whether the component is liked */
    readonly isLiked = signal(false);

    /** Signal for displaying notifications */
    readonly notification = signal('');

    /** Reference to the mobile menu element */
    private readonly mobileMenu = viewChild<ElementRef<HTMLElement>>('mobileMenu');

    /** Key used for storing favorites in local storage */
    private readonly favoritesStorageKey = 'nifty-divs-favorites';

    /** Timeout ID for clearing notifications */
    private notificationTimeout?: ReturnType<typeof setTimeout>;

    /** Constructor initializing the component toolbar */
    constructor() {
        effect(() => {
            this.isLiked.set(
                this.getFavorites().includes(this.componentName())
            );
        });
    }

    /** Sets the active tab of the component toolbar */
    setActiveTab(tab: 'preview' | 'code') {
        this.activeTabChange.emit(tab);
    }

    /** Sets the preview mode of the component toolbar */
    setPreviewMode(mode: 'desktop' | 'mobile') {
        this.previewModeChange.emit(mode);
    }

    /** Toggles the mobile menu open or closed */
    toggleMobileMenu() {
        this.isMobileMenuOpen.update(open => !open);
    }

    /** Likes or unlikes the current component */
    likeThisComponent() {
        const favorites = this.getFavorites();
        const componentName = this.componentName();

        if (favorites.includes(componentName)) {
            const updatedFavorites = favorites.filter(name => name !== componentName);
            localStorage.setItem(this.favoritesStorageKey, JSON.stringify(updatedFavorites));
            this.isLiked.set(false);
            this.showNotification('Removed from favorites');
        } else {
            favorites.push(componentName);
            localStorage.setItem(this.favoritesStorageKey, JSON.stringify(favorites));
            this.isLiked.set(true);
            this.showNotification('Added to favorites');
        }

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

    /** Retrieves the list of favorite components from local storage */
    private getFavorites(): string[] {
        const favorites = localStorage.getItem(this.favoritesStorageKey);
        return favorites ? JSON.parse(favorites) as string[] : [];
    }

}
