import { Observable } from "rxjs";
import { Product } from "../entities/product.entity";

export abstract class ProductRepository {
  abstract getAll(): Observable<{ data: Product[] }>;
//   abstract create(product: Product): Observable<Product>;
//   abstract update(id: number, product: Product): Observable<Product>;
//   abstract delete(id: number): Observable<void>;
}