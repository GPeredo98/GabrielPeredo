import { Observable } from "rxjs";
import { Product } from "../entities/product.entity";

export abstract class ProductRepository {
  abstract getAll(): Observable<Product[]>;
  abstract create(product: Product): Observable<Product>;
  abstract verifyExistingId(id: string): Observable<boolean>;
//   abstract update(id: number, product: Product): Observable<Product>;
//   abstract delete(id: number): Observable<void>;
}