import { Type } from '@angular/core';

export interface DemoDefinition {
    id: string;
    title: string;
    description: string;
    category: string;
    component: Type<unknown>;
    controls: ControlDefinition[];
    code: ComponentCode;
}

interface BaseControlDefinition {
    name: string;
    label: string;
}

export interface SliderControlDefinition extends BaseControlDefinition {
    type: 'slider';
    min: number;
    max: number;
    step: number;
    defaultValue: number;
}

export interface SelectControlDefinition extends BaseControlDefinition {
    type: 'select';
    options: string[];
    defaultValue: string;
}

export interface ColorControlDefinition extends BaseControlDefinition {
    type: 'color';
    defaultValue: string;
}

export interface ToggleControlDefinition extends BaseControlDefinition {
    type: 'toggle';
    defaultValue: boolean;
}

export type ControlDefinition =
    | SliderControlDefinition
    | SelectControlDefinition
    | ColorControlDefinition
    | ToggleControlDefinition;

export interface ComponentCode {
    typescript: string;
    html: string;
    scss: string;
}