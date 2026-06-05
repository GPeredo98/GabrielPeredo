import { Observable } from "rxjs";
import { Product } from "../entities/product.entity";

export abstract class ProductRepository {
  abstract getAll(): Observable<{ data: Product[] }>;
}