import { Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild } from '@angular/core';
import { Product } from '@features/products/domain/entities/product.entity';
import { DatePipe } from '@angular/common';
import { InfoTooltipView } from '@shared/components/info-tooltip-view/info-tooltip-view';
import { FormsModule } from '@angular/forms';
import { FormMode } from '@shared/enums/form-mode.enum';

@Component({
  selector: 'bp-products-table-view',
  imports: [DatePipe, InfoTooltipView, FormsModule],
  templateUrl: './products-table-view.html',
  styleUrl: './products-table-view.scss',
})
export class ProductsTableView {

  @Input({ required: true }) products!: Product[];
  @Input() loading = false;
  @Output() openForm = new EventEmitter<{ mode: FormMode, product?: Product }>();
  @Output() confirmDeleteProduct = new EventEmitter<Product>();
  @ViewChild('tableContainer', { static: true }) tableContainer!: ElementRef<HTMLElement>;

  public pageSize = 5;
  public currentPage = 1;
  private _searchTerm = '';
  public openMenuProductId: string | null = null;
  public readonly skeletonRows = Array.from({ length: 5 });

  public readonly DESCRIPTION_TOOLTIP = 'Esta es la descripción del producto. Proporciona más detalles sobre el producto.';
  public readonly RELEASE_TOOLTIP = 'Esta es la fecha cuando se lanzó por primera vez el producto.';
  public readonly REVISION_TOOLTIP = 'Esta es la fecha cuando se revisó por última vez el producto.';

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.tableContainer?.nativeElement.contains(event.target as Node)) {
      this.closeMenu();
    }
  }

  get searchTerm(): string {
    return this._searchTerm;
  }

  set searchTerm(value: string) {
    this._searchTerm = value;
    this.currentPage = 1;
  }

  get filteredProducts(): Product[] {
    const term = this._searchTerm.trim().toLowerCase();
    if (!term) return this.products;
    return this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    );
  }

  get totalResults(): number {
    return this.filteredProducts.length;
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.totalResults / this.pageSize));
  }

  get safeCurrentPage(): number {
    return Math.min(this.currentPage, this.totalPages);
  }

  get paginatedProducts(): Product[] {
    const start = (this.safeCurrentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredProducts.slice(start, end);
  }

  get isPreviousDisabled(): boolean {
    return this.safeCurrentPage <= 1;
  }

  get isNextDisabled(): boolean {
    return this.safeCurrentPage >= this.totalPages;
  }

  public previousPage() {
    if (this.isPreviousDisabled) return;
    this.currentPage = this.safeCurrentPage - 1;
  }

  public nextPage() {
    if (this.isNextDisabled) return;
    this.currentPage = this.safeCurrentPage + 1;
  }

  public onPageSizeChange() {
    this.currentPage = 1;
  }

  public toggleMenu(product: Product, event: MouseEvent) {
    event.stopPropagation();
    this.openMenuProductId = this.openMenuProductId === product.id ? null : product.id;
  }

  public closeMenu() {
    this.openMenuProductId = null;
  }

  public isMenuOpen(productId: string): boolean {
    return this.openMenuProductId === productId;
  }

  public editProduct(product: Product) {
    this.openForm.emit({ mode: FormMode.UPDATE, product });
    this.closeMenu();
  }

  public removeProduct(product: Product) {
    this.confirmDeleteProduct.emit(product);
    this.closeMenu();
  }

  public onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.onerror = null;
    img.src = '/placeholder.svg';
  }

  public addProduct() {
    this.openForm.emit({ mode: FormMode.CREATE });
  }
}
