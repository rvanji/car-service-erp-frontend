export interface Vehicle {
  id: string;
  customerId: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  mileage: number;
  createdAt: string;
  updatedAt?: string;
}

export interface VehicleCreate {
  customerId: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  mileage: number;
}

export interface VehicleUpdate extends VehicleCreate {
  id: string;
}

export interface VehicleDetail extends Vehicle {
  customerName: string;
}
export interface PaginatedResult<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}
