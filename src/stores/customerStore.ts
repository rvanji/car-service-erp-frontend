import { create } from "zustand";
import { customerService } from "@/services/customerService";
import {
  Customer,
  CustomerCreate,
  CustomerUpdate,
  PaginatedResult,
  CustomerWithVehicles,
} from "@/types/customer";

interface CustomerState {
  customers: Customer[];
  selectedCustomer: Customer | null;
  loading: boolean;
  error: string | null;
  pagination: {
    pageNumber: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
  searchTerm: string;
  customersWithVehicles: CustomerWithVehicles[];
  // Actions
  fetchCustomers: (
    pageNumber?: number,
    pageSize?: number,
    searchTerm?: string
  ) => Promise<void>;
  getCustomer: (id: string) => Promise<void>;
  createCustomer: (customer: CustomerCreate) => Promise<void>;
  updateCustomer: (customer: CustomerUpdate) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  setSearchTerm: (term: string) => void;
  clearSelectedCustomer: () => void;
  clearError: () => void;
  getCustomerByEmail: (email: string) => Promise<void>;
  getCustomersWithVehicles: () => Promise<void>;
}

export const useCustomerStore = create<CustomerState>((set, get) => ({
  customers: [],
  customersWithVehicles: [],
  selectedCustomer: null,
  loading: false,
  error: null,
  pagination: {
    pageNumber: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
  },
  searchTerm: "",

  fetchCustomers: async (pageNumber = 1, pageSize = 10, searchTerm = "") => {
    set({ loading: true, error: null });
    try {
      const result = await customerService.getCustomers(
        pageNumber,
        pageSize,
        searchTerm
      );
      set({
        customers: result.items,
        pagination: {
          pageNumber: result.pageNumber,
          pageSize: result.pageSize,
          totalCount: result.totalCount,
          totalPages: result.totalPages,
        },
        loading: false,
      });
    } catch (error: any) {
      console.error("Failed to fetch customers:", error);
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to fetch customers",
      });
    }
  },

  getCustomer: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const customer = await customerService.getCustomerById(id);
      set({ selectedCustomer: customer, loading: false });
    } catch (error: any) {
      console.error("Failed to fetch customer:", error);
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to fetch customer",
      });
    }
  },

  createCustomer: async (customerData: CustomerCreate) => {
    set({ error: null });
    try {
      await customerService.createCustomer(customerData);
      // Refresh the customer list
      const { pagination, searchTerm } = get();
      get().fetchCustomers(
        pagination.pageNumber,
        pagination.pageSize,
        searchTerm
      );
    } catch (error: any) {
      console.error("Failed to create customer:", error);
      set({
        error: error.response?.data?.message || "Failed to create customer",
      });
      throw error;
    }
  },

  updateCustomer: async (customerData: CustomerUpdate) => {
    set({ error: null });
    try {
      await customerService.updateCustomer(customerData);
      // Refresh the customer list and clear selection
      const { pagination, searchTerm } = get();
      get().fetchCustomers(
        pagination.pageNumber,
        pagination.pageSize,
        searchTerm
      );
      get().clearSelectedCustomer();
    } catch (error: any) {
      console.error("Failed to update customer:", error);
      set({
        error: error.response?.data?.message || "Failed to update customer",
      });
      throw error;
    }
  },

  deleteCustomer: async (id: string) => {
    set({ error: null });
    try {
      await customerService.deleteCustomer(id);
      // Refresh the customer list
      const { pagination, searchTerm } = get();
      get().fetchCustomers(
        pagination.pageNumber,
        pagination.pageSize,
        searchTerm
      );
    } catch (error: any) {
      console.error("Failed to delete customer:", error);
      set({
        error: error.response?.data?.message || "Failed to delete customer",
      });
      throw error;
    }
  },
  getCustomerByEmail: async (email: string) => {
    set({ loading: true, error: null });
    try {
      const customer = await customerService.getCustomerByEmail(email);
      set({ selectedCustomer: customer, loading: false });
    } catch (error: any) {
      console.error("Failed to fetch customer by email:", error);
      set({
        loading: false,
        error:
          error.response?.data?.message || "Failed to fetch customer by email",
      });
    }
  },

  getCustomersWithVehicles: async () => {
    set({ loading: true, error: null });
    try {
      const customers = await customerService.getCustomersWithVehicles();
      set({ customersWithVehicles: customers, loading: false });
    } catch (error: any) {
      console.error("Failed to fetch customers with vehicles:", error);
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to fetch customers with vehicles",
      });
    }
  },

  setSearchTerm: (term: string) => set({ searchTerm: term }),
  clearSelectedCustomer: () => set({ selectedCustomer: null }),
  clearError: () => set({ error: null }),
}));
