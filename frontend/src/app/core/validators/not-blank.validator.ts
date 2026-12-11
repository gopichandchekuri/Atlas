import { AbstractControl, ValidationErrors } from "@angular/forms";

// Treats whitespace-only values and quote-only placeholders like '' or "" as blank.
const BLANK_PATTERN = /^[\s'"`]*$/;

export function notBlank(control: AbstractControl): ValidationErrors | null {
    const value = (control.value ?? '') as string;
    return BLANK_PATTERN.test(value) ? { blank: true } : null;
}
