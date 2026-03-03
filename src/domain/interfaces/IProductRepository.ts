import { Product } from '../entities/Product';

export interface IProductRepository {
  findById(id: string): Promise<Product | null>;
  findBySellerId(sellerId: string): Promise<Product[]>;
  findByWarehouseId(warehouseId: string): Promise<Product[]>;
  findAll(): Promise<Product[]>;
  create(product: Product): Promise<Product>;
  update(id: string, product: Partial<Product>): Promise<Product | null>;
  delete(id: string): Promise<boolean>;
}
