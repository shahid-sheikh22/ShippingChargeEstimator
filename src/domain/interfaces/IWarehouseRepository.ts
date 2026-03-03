import { Warehouse } from '../entities/Warehouse';

export interface IWarehouseRepository {
  findById(id: string): Promise<Warehouse | null>;
  findAll(): Promise<Warehouse[]>;
  findActive(): Promise<Warehouse[]>;
  create(warehouse: Warehouse): Promise<Warehouse>;
  update(id: string, warehouse: Partial<Warehouse>): Promise<Warehouse | null>;
  delete(id: string): Promise<boolean>;
}
