import { GeoLocation } from '../../types/common.types';

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  location: GeoLocation;
  address: string;
  city: string;
  state: string;
  pincode: string;
  capacity: number;
  currentOccupancy: number;
  isActive: boolean;
  operatingHours: {
    open: string;
    close: string;
  };
  contactPerson: string;
  contactPhone: string;
  createdAt: Date;
  updatedAt: Date;
}
