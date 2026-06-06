import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormMode } from '@shared/enums/form-mode.enum';

@Component({
  selector: 'bp-products-form',
  imports: [FormsModule],
  templateUrl: './products-form.html',
  styleUrl: './products-form.scss',
})
export class ProductsForm {

  @Output() back = new EventEmitter<void>();

  public formMode: FormMode = FormMode.CREATE;
  public product: any = {};

  public readonly CREATE = FormMode.CREATE;
  public readonly UPDATE = FormMode.UPDATE;

  public submitForm(): void {
    // Aquí iría la lógica para enviar el formulario, como llamar a un servicio o emitir un evento con los datos del producto.
    console.log('Formulario enviado en modo:', this.formMode);
  }

}
