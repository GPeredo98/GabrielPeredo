import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoTooltipView } from './info-tooltip-view';

describe('InfoTooltipView', () => {
  let component: InfoTooltipView;
  let fixture: ComponentFixture<InfoTooltipView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoTooltipView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoTooltipView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
