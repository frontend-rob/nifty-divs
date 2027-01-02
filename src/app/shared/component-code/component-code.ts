import { Component, input } from '@angular/core';
import { ComponentCode as ComponentCodeModel } from '../../features/components/component-definition.model';
import { CodeUsage } from './code-usage/code-usage';
import { CodeTS } from './code-ts/code-ts';
import { CodeSCSS } from './code-scss/code-scss';
import type { ComponentInputDefinition } from '../../features/components/component-definition.model';

@Component({
    imports: [
        CodeUsage,
        CodeTS,
        CodeSCSS
    ],
    selector: 'app-component-code',
    styleUrl: './component-code.scss',
    templateUrl: './component-code.html',
})
export class ComponentCode {
    
    /** The code object containing usage, TypeScript, and SCSS code for the component. */
    readonly code = input.required<ComponentCodeModel>();
    
    /** The input definitions for the component. */
    readonly inputs = input<ComponentInputDefinition[]>([]);
    
    /** The values for the component inputs. */
    readonly values = input<Record<string, unknown>>({});
}