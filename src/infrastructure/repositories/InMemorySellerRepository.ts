import { Seller } from '../../domain/entities/Seller';
import { ISellerRepository } from '../../domain/interfaces/ISellerRepository';

export class InMemorySellerRepository implements ISellerRepository {
  private sellers: Map<string, Seller> = new Map();

  constructor() {
    this.seedData();
  }

  async findById(id: string): Promise<Seller | null> {
    return this.sellers.get(id) || null;
  }

  async findAll(): Promise<Seller[]> {
    return Array.from(this.sellers.values());
  }

  async create(seller: Seller): Promise<Seller> {
    this.sellers.set(seller.id, seller);
    return seller;
  }

  async update(id: string, sellerData: Partial<Seller>): Promise<Seller | null> {
    const existing = this.sellers.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...sellerData, updatedAt: new Date() };
    this.sellers.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.sellers.delete(id);
  }

  private seedData(): void {
    const sampleSellers: Seller[] = [
      {
        id: 'seller-001',
        name: 'Amit Electronics',
        email: 'amit@electronics.com',
        phone: '+91-9123456780',
        companyName: 'Amit Electronics Pvt Ltd',
        gstNumber: 'GST12345ABC',
        location: { latitude: 28.7041, longitude: 77.1025 },
        address: '12, Industrial Area',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110033',
        rating: 4.5,
        totalProducts: 150,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'seller-002',
        name: 'Fashion Hub',
        email: 'contact@fashionhub.com',
        phone: '+91-9123456781',
        companyName: 'Fashion Hub India Ltd',
        gstNumber: 'GST67890DEF',
        location: { latitude: 19.0176, longitude: 72.8562 },
        address: '45, Textile Market',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400013',
        rating: 4.8,
        totalProducts: 300,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    sampleSellers.forEach(seller => this.sellers.set(seller.id, seller));
  }
}
