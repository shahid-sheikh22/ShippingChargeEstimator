import { Seller } from '../entities/Seller';

export interface ISellerRepository {
  findById(id: string): Promise<Seller | null>;
  findAll(): Promise<Seller[]>;
  create(seller: Seller): Promise<Seller>;
  update(id: string, seller: Partial<Seller>): Promise<Seller | null>;
  delete(id: string): Promise<boolean>;
}
