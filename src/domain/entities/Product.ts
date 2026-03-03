export interface Product {
  id: string;
  sellerId: string;
  name: string;
  description: string;
  sku: string;
  category: string;
  price: number;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  inStock: boolean;
  stockQuantity: number;
  warehouseId: string;
  createdAt: Date;
  updatedAt: Date;
}
