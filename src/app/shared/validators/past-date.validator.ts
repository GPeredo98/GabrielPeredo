import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function pastDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const selectedDate = control.value;
    if (!selectedDate) return null;
    const today = new Date().toISOString().split('T')[0];
    return selectedDate < today ? { pastDate: true } : null;
  };
}