import { Component, Input } from '@angular/core';
import { Product } from '../../../domain/entities/product.entity';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-products-table',
  imports: [DatePipe],
  templateUrl: './products-table.html',
  styleUrl: './products-table.scss',
})
export class ProductsTable {
  @Input({ required: true }) products!: Product[];
}
