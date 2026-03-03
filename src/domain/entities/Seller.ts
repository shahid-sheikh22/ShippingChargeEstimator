import { GeoLocation } from '../../types/common.types';

export interface Seller {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  gstNumber: string;
  location: GeoLocation;
  address: string;
  city: string;
  state: string;
  pincode: string;
  rating: number;
  totalProducts: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
