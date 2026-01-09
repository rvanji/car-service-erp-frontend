export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CustomerCreate {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

export interface CustomerUpdate extends CustomerCreate {
  id: string;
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
// Add new types
export interface CustomerWithVehicles extends Customer {
  vehicles: CustomerVehicleDetail[];
}

export interface CustomerVehicleDetail {
  id: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  mileage: number;
  vin: string;
}
