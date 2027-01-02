import { Type } from '@angular/core';

export interface DemoDefinition {
    id: string;
    title: string;
    description: string;
    category: string;
    component: Type<unknown>;
    supportsAnimationRefresh?: boolean;
    inputs: ComponentInputDefinition[];
    code: ComponentCode;
}

/** Describes an input of an Angular component */
export interface ComponentInputDefinition {
    name: string;
    defaultValue: unknown;
    description?: string;
    order?: number;
    control?: ControlDefinition;
}

/** Base configuration for customize controls */
interface BaseControlDefinition {
    label: string;
}

/** Configuration for a slider control */
export interface SliderControlDefinition extends BaseControlDefinition {
    type: 'slider';
    min: number;
    max: number;
    step: number;
    unit?: string;
}

/** Configuration for a select control */
export interface SelectControlDefinition extends BaseControlDefinition {
    type: 'select';
    options: string[];
}

/** Configuration for a color control */
export interface ColorControlDefinition extends BaseControlDefinition {
    type: 'color';
}

/** Configuration for a toggle control */
export interface ToggleControlDefinition extends BaseControlDefinition {
    type: 'toggle';
}

/** Union type for all supported control definitions */
export type ControlDefinition =
    | SliderControlDefinition
    | SelectControlDefinition
    | ColorControlDefinition
    | ToggleControlDefinition;

/** Describes the code files associated with an Angular component */
export interface ComponentCode {
    usage: string;
    typescript: string;
    scss: string;
}