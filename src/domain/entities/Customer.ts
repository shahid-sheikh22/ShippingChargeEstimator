import { GeoLocation } from '../../types/common.types';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: 'kirana_store' | 'retail' | 'wholesale';
  location: GeoLocation;
  address: string;
  city: string;
  state: string;
  pincode: string;
  createdAt: Date;
  updatedAt: Date;
}
