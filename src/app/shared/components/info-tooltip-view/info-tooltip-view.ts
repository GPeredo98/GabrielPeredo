import { Component, Input } from '@angular/core';

@Component({
  selector: 'bp-info-tooltip-view',
  imports: [],
  templateUrl: './info-tooltip-view.html',
  styleUrl: './info-tooltip-view.scss',
})
export class InfoTooltipView {
  @Input() text = '';
}
