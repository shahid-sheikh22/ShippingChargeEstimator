import { Customer } from '../../domain/entities/Customer';
import { ICustomerRepository } from '../../domain/interfaces/ICustomerRepository';

export class InMemoryCustomerRepository implements ICustomerRepository {
  private customers: Map<string, Customer> = new Map();

  constructor() {
    this.seedData();
  }

  async findById(id: string): Promise<Customer | null> {
    return this.customers.get(id) || null;
  }

  async findAll(): Promise<Customer[]> {
    return Array.from(this.customers.values());
  }

  async create(customer: Customer): Promise<Customer> {
    this.customers.set(customer.id, customer);
    return customer;
  }

  async update(id: string, customerData: Partial<Customer>): Promise<Customer | null> {
    const existing = this.customers.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...customerData, updatedAt: new Date() };
    this.customers.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.customers.delete(id);
  }

  private seedData(): void {
    const sampleCustomers: Customer[] = [
      {
        id: 'cust-001',
        name: 'Rajesh Kumar',
        email: 'rajesh@kiranastore.com',
        phone: '+91-9876543210',
        businessName: 'Kumar Kirana Store',
        businessType: 'kirana_store',
        location: { latitude: 28.6139, longitude: 77.2090 },
        address: '123, MG Road',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'cust-002',
        name: 'Priya Sharma',
        email: 'priya@retailhub.com',
        phone: '+91-9876543211',
        businessName: 'Sharma Retail Hub',
        businessType: 'retail',
        location: { latitude: 19.0760, longitude: 72.8777 },
        address: '456, Link Road',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400050',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'cust-003',
        name: 'Arjun Patel',
        email: 'arjun@pateltrade.com',
        phone: '+91-9876543212',
        businessName: 'Patel Trading Co',
        businessType: 'wholesale',
        location: { latitude: 12.9716, longitude: 77.5946 },
        address: '789, Brigade Road',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    sampleCustomers.forEach(customer => this.customers.set(customer.id, customer));
  }
}
