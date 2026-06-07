import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn } from '@angular/common/http';
import { of, throwError } from 'rxjs';

import { httpInterceptor } from './http-interceptor';

describe('httpInterceptor', () => {
  const interceptor: HttpInterceptorFn = (req, next) => 
    TestBed.runInInjectionContext(() => httpInterceptor(req, next));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should forward successful responses', (done) => {
    const next = jest.fn(() => of('ok'));

    interceptor({} as any, next as any).subscribe({
      next: (value) => {
        expect(value).toBe('ok');
        expect(next).toHaveBeenCalled();
        done();
      },
      error: done,
    });
  });

  it('should map http error to generic error', (done) => {
    const next = jest.fn(() => throwError(() => new Error('http fails')));

    interceptor({} as any, next as any).subscribe({
      next: () => done(new Error('Expected error')),
      error: (err) => {
        expect(err).toBeInstanceOf(Error);
        expect(err.message).toContain('An error occurred while processing the HTTP request.');
        done();
      },
    });
  });
});
