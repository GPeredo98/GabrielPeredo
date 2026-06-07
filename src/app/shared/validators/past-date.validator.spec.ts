import { FormControl } from '@angular/forms';
import { pastDateValidator } from './past-date.validator';

describe('pastDateValidator', () => {
  const validator = pastDateValidator();

  it('returns null for empy value', () => {
    const control = new FormControl('');
    expect(validator(control)).toBeNull();
  });

  it('returns error for past date', () => {
    const control = new FormControl('2000-01-01');
    expect(validator(control)).toEqual({ pastDate: true });
  });

  it('returns null for today or future date', () => {
    const today = new Date().toISOString().split('T')[0];
    const control = new FormControl(today);
    expect(validator(control)).toBeNull();
  });
});
