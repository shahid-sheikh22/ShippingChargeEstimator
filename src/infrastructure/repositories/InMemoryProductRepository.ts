import { Product } from '../../domain/entities/Product';
import { IProductRepository } from '../../domain/interfaces/IProductRepository';

export class InMemoryProductRepository implements IProductRepository {
  private products: Map<string, Product> = new Map();

  constructor() {
    this.seedData();
  }

  async findById(id: string): Promise<Product | null> {
    return this.products.get(id) || null;
  }

  async findBySellerId(sellerId: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.sellerId === sellerId);
  }

  async findByWarehouseId(warehouseId: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.warehouseId === warehouseId);
  }

  async findAll(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async create(product: Product): Promise<Product> {
    this.products.set(product.id, product);
    return product;
  }

  async update(id: string, productData: Partial<Product>): Promise<Product | null> {
    const existing = this.products.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...productData, updatedAt: new Date() };
    this.products.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  private seedData(): void {
    const sampleProducts: Product[] = [
      {
        id: 'prod-001',
        sellerId: 'seller-001',
        name: 'Samsung LED TV 43 inch',
        description: 'Full HD Smart LED TV',
        sku: 'SAM-TV-43-001',
        category: 'Electronics',
        price: 35000,
        weight: 8.5,
        dimensions: { length: 100, width: 60, height: 10 },
        inStock: true,
        stockQuantity: 25,
        warehouseId: 'wh-001',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'prod-002',
        sellerId: 'seller-001',
        name: 'Sony Headphones',
        description: 'Wireless Noise Cancelling Headphones',
        sku: 'SONY-HP-001',
        category: 'Electronics',
        price: 15000,
        weight: 0.5,
        dimensions: { length: 20, width: 18, height: 8 },
        inStock: true,
        stockQuantity: 50,
        warehouseId: 'wh-002',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'prod-003',
        sellerId: 'seller-002',
        name: 'Cotton T-Shirt Pack',
        description: 'Pack of 5 Premium Cotton T-Shirts',
        sku: 'TSHIRT-PACK-001',
        category: 'Apparel',
        price: 2500,
        weight: 1.2,
        dimensions: { length: 30, width: 25, height: 5 },
        inStock: true,
        stockQuantity: 100,
        warehouseId: 'wh-003',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'prod-004',
        sellerId: 'seller-001',
        name: 'Laptop Dell Inspiron',
        description: 'Dell Inspiron 15 with i5 processor',
        sku: 'DELL-LAP-001',
        category: 'Electronics',
        price: 55000,
        weight: 2.3,
        dimensions: { length: 40, width: 30, height: 3 },
        inStock: true,
        stockQuantity: 15,
        warehouseId: 'wh-001',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    sampleProducts.forEach(product => this.products.set(product.id, product));
  }
}
