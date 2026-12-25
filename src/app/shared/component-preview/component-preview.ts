import { Component, input } from '@angular/core';
import { Type } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';    

@Component({
    imports: [NgComponentOutlet],
    selector: 'app-component-preview',
    styleUrl: './component-preview.scss',
    templateUrl: './component-preview.html',
})
export class ComponentPreview {
    component = input.required<Type<unknown>>();
}