import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmationModalView } from './confirmation-modal-view';

describe('ConfirmationModalView', () => {
  let component: ConfirmationModalView;
  let fixture: ComponentFixture<ConfirmationModalView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmationModalView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmationModalView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
