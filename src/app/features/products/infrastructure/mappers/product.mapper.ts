import { Product } from "../../domain/entities/product.entity";
import { ProductDto } from "../dtos/product.dto";

export class ProductMapper {
	static toEntity(dto: ProductDto): Product {
		return {
			id: dto.id,
			name: dto.name,
			description: dto.description,
			logo: dto.logo,
			dateRelease: new Date(dto.date_release),
			dateRevision: new Date(dto.date_revision),
		};
	}
	static toDto(entity: Product): ProductDto {
		return {
			id: entity.id,
			name: entity.name,
			description: entity.description,
			logo: entity.logo,
			date_release: entity.dateRelease,
			date_revision: entity.dateRevision,
		};
	}
}