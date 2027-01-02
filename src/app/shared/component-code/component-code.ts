import { Component } from '@angular/core';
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
export class ComponentCode { }
