import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function maxDecimals(maxDigits: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const value = control.value;
        if (value === null || value === undefined || value === '') {
            return null;
        }

        const [, decimalPart = ''] = String(value).split('.');

        return decimalPart.length > maxDigits ?
            { maxDecimals: { max: maxDigits, actual: decimalPart.length } }
            : null;



    };
}

