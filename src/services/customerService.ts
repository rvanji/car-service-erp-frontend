import { api } from "./api";
import {
  Customer,
  CustomerCreate,
  CustomerUpdate,
  PaginatedResult,
  CustomerVehicleDetail,
  CustomerWithVehicles
} from "@/types/customer";

export const customerService = {
  // Get all customers with pagination
  getCustomers: async (
    pageNumber: number = 1,
    pageSize: number = 10,
    searchTerm?: string
  ): Promise<PaginatedResult<Customer>> => {
    const params = new URLSearchParams({
      pageNumber: pageNumber.toString(),
      pageSize: pageSize.toString(),
      ...(searchTerm && { searchTerm }),
    });

    // Remove the ApiResult wrapper - your API returns PaginatedResult directly
    const response = await api.get<PaginatedResult<Customer>>(
      `/customers?${params}`
    );
    return response.data;
  },

  // Get customer by ID
  getCustomerById: async (id: string): Promise<Customer> => {
    // Your API probably returns Customer directly, not wrapped in ApiResult
    const response = await api.get<Customer>(`/customers/${id}`);
    return response.data;
  },

  // Create new customer
  createCustomer: async (customer: CustomerCreate): Promise<string> => {
    // Your API probably returns the ID directly, not wrapped in ApiResult
    const response = await api.post<string>("/customers", customer);
    return response.data;
  },

  // Update customer
  updateCustomer: async (customer: CustomerUpdate): Promise<void> => {
    await api.put(`/customers/${customer.id}`, customer);
  },

  // Delete customer
  deleteCustomer: async (id: string): Promise<void> => {
    await api.delete(`/customers/${id}`);
  },

  // Get customer by email
  getCustomerByEmail: async (email: string): Promise<Customer> => {
    const response = await api.get<Customer>(
      `/customers/email/${encodeURIComponent(email)}`
    );
    return response.data;
  },

  // Get customers with vehicles
  getCustomersWithVehicles: async (): Promise<CustomerWithVehicles[]> => {
    const response = await api.get<CustomerWithVehicles[]>(
      "/customers/with-vehicles"
    );
    return response.data;
  },
};
