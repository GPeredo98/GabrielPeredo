import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'bp-confirmation-modal-view',
  imports: [],
  templateUrl: './confirmation-modal-view.html',
  styleUrl: './confirmation-modal-view.scss',
})
export class ConfirmationModalView {

  @Input() showModal = false;
  @Input() message = '¿Estás seguro?'
  @Output() confirm = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

}
