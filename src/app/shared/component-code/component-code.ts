import { Component, input } from '@angular/core';
import { ComponentCode as ComponentCodeModel } from '../../features/components/component-definition.model';
import { CodeUsage } from './code-usage/code-usage';
import { CodeTS } from './code-ts/code-ts';
import { CodeSCSS } from './code-scss/code-scss';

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
    readonly code = input.required<ComponentCodeModel>();
}