import { Type } from '@angular/core';

export interface DemoDefinition {
    id: string;
    title: string;
    description: string;
    category: string;
    component: Type<unknown>;
    inputs: ComponentInputDefinition[];
    code: ComponentCode;
}

/** Describes an input of an Angular component */
export interface ComponentInputDefinition {
    name: string;
    defaultValue: unknown;
    control?: ControlDefinition;
}

/** Base configuration for customize controls */
interface BaseControlDefinition {
    label: string;
}

export interface SliderControlDefinition extends BaseControlDefinition {
    type: 'slider';
    min: number;
    max: number;
    step: number;
}

export interface SelectControlDefinition extends BaseControlDefinition {
    type: 'select';
    options: string[];
}

export interface ColorControlDefinition extends BaseControlDefinition {
    type: 'color';
}

export interface ToggleControlDefinition extends BaseControlDefinition {
    type: 'toggle';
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