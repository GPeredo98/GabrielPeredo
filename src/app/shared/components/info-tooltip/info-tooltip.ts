import { Component, Input } from '@angular/core';

@Component({
  selector: 'bp-info-tooltip',
  imports: [],
  templateUrl: './info-tooltip.html',
  styleUrl: './info-tooltip.scss',
})
export class InfoTooltip {
  @Input() text = '';
}
