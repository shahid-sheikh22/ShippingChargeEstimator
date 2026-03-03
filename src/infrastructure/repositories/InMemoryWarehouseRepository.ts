import { Warehouse } from '../../domain/entities/Warehouse';
import { IWarehouseRepository } from '../../domain/interfaces/IWarehouseRepository';

export class InMemoryWarehouseRepository implements IWarehouseRepository {
  private warehouses: Map<string, Warehouse> = new Map();

  constructor() {
    this.seedData();
  }

  async findById(id: string): Promise<Warehouse | null> {
    return this.warehouses.get(id) || null;
  }

  async findAll(): Promise<Warehouse[]> {
    return Array.from(this.warehouses.values());
  }

  async findActive(): Promise<Warehouse[]> {
    return Array.from(this.warehouses.values()).filter(w => w.isActive);
  }

  async create(warehouse: Warehouse): Promise<Warehouse> {
    this.warehouses.set(warehouse.id, warehouse);
    return warehouse;
  }

  async update(id: string, warehouseData: Partial<Warehouse>): Promise<Warehouse | null> {
    const existing = this.warehouses.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...warehouseData, updatedAt: new Date() };
    this.warehouses.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.warehouses.delete(id);
  }

  private seedData(): void {
    const sampleWarehouses: Warehouse[] = [
      {
        id: 'wh-001',
        name: 'Delhi North Warehouse',
        code: 'DLH-N-001',
        location: { latitude: 28.7041, longitude: 77.1025 },
        address: 'Plot 15, Sector 8, Rohini',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110085',
        capacity: 10000,
        currentOccupancy: 6500,
        isActive: true,
        operatingHours: { open: '08:00', close: '20:00' },
        contactPerson: 'Ramesh Singh',
        contactPhone: '+91-9111222333',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'wh-002',
        name: 'Mumbai Central Warehouse',
        code: 'MUM-C-001',
        location: { latitude: 19.0760, longitude: 72.8777 },
        address: 'Godown 22, Andheri MIDC',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400093',
        capacity: 15000,
        currentOccupancy: 9000,
        isActive: true,
        operatingHours: { open: '07:00', close: '21:00' },
        contactPerson: 'Suresh Patil',
        contactPhone: '+91-9222333444',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'wh-003',
        name: 'Bangalore Tech Park Warehouse',
        code: 'BLR-TP-001',
        location: { latitude: 12.9716, longitude: 77.5946 },
        address: 'Whitefield Industrial Area',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560066',
        capacity: 12000,
        currentOccupancy: 7500,
        isActive: true,
        operatingHours: { open: '08:00', close: '20:00' },
        contactPerson: 'Venkat Rao',
        contactPhone: '+91-9333444555',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'wh-004',
        name: 'Chennai Port Warehouse',
        code: 'CHN-P-001',
        location: { latitude: 13.0827, longitude: 80.2707 },
        address: 'Port Area, Ennore',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600057',
        capacity: 20000,
        currentOccupancy: 12000,
        isActive: true,
        operatingHours: { open: '06:00', close: '22:00' },
        contactPerson: 'Kumar Swamy',
        contactPhone: '+91-9444555666',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'wh-005',
        name: 'Kolkata East Warehouse',
        code: 'KOL-E-001',
        location: { latitude: 22.5726, longitude: 88.3639 },
        address: 'Salt Lake, Sector V',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700091',
        capacity: 8000,
        currentOccupancy: 5000,
        isActive: true,
        operatingHours: { open: '08:00', close: '19:00' },
        contactPerson: 'Biswas Chatterjee',
        contactPhone: '+91-9555666777',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    sampleWarehouses.forEach(warehouse => this.warehouses.set(warehouse.id, warehouse));
  }
}
