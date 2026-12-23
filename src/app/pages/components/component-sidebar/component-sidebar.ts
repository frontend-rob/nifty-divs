
import { Component, inject, input, output, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { COMPONENT_REGISTRY } from '../../../features/components/component-registry';

type ComponentEntry = typeof COMPONENT_REGISTRY[number];

interface SidebarLink {
    id: string;
    label: string;
    route: string;
}

interface SidebarSection {
    id: string;
    title: string;
    links: SidebarLink[];
}

@Component({
    selector: 'app-component-sidebar',
    imports: [
        RouterLink,
        RouterLinkActive
    ],
    templateUrl: './component-sidebar.html',
    styleUrl: './component-sidebar.scss',
})
export class ComponentSidebar {

    /** Router instance for navigation. */
    readonly router = inject(Router);

    /** Controls sidebar visibility. */
    readonly open = input(false);

    /** Emits an event when a navigation link is selected. */
    readonly close = output<void>();

    /** Navigation sections generated from the component registry. */
    readonly sections = this.createSidebarSections(COMPONENT_REGISTRY);

    /** Tracks whether the sidebar has been scrolled. */
    readonly isScrolled = signal(false);

    /** Formats the category title for display in the sidebar. */
    private createSidebarSections(components: readonly ComponentEntry[]): SidebarSection[] {
        const groups = new Map<string, SidebarLink[]>();

        for (const component of components) {
            const links = groups.get(component.category) ?? [];

            links.push({
                id: component.id,
                label: component.title,
                route: component.route
            });

            groups.set(component.category, links);
        }

        return Array.from(groups, ([category, links]) => ({
            id: category,
            title: this.formatCategoryTitle(category),
            links: this.sortSidebarLinks(links, category)
        }));
    }

    /** Sorts the sidebar links alphabetically by their label. */
    private formatCategoryTitle(category: string): string {
        return category.replace(/-/g, ' ');
    }

    /** Sorts the sidebar links alphabetically by their label. */
    private sortSidebarLinks(links: SidebarLink[], category: string): SidebarLink[] {
        if (category === 'get started') {
            const order = ['introduction', 'favorites'];

            return [...links].sort((a, b) =>
                order.indexOf(a.id) - order.indexOf(b.id)
            );
        }

        return [...links].sort((a, b) =>
            a.label.localeCompare(b.label, 'en', {
                sensitivity: 'base'
            })
        );
    }

    /** Handles the scroll event for the sidebar. */
    onSidebarScroll(event: Event): void {
        const element = event.target as HTMLElement;
        this.isScrolled.set(element.scrollTop > 0);
    }
}
