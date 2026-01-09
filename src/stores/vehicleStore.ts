import { create } from "zustand";
import { vehicleService } from "@/services/vehicleService";
import {
  Vehicle,
  VehicleCreate,
  VehicleUpdate,
  VehicleDetail,
  PaginatedResult,
} from "@/types/vehicle";

interface VehicleState {
  vehicles: VehicleDetail[];
  selectedVehicle: VehicleDetail | null;
  loading: boolean;
  error: string | null;
  pagination: {
    pageNumber: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
  searchTerm: string;

  // Actions
  fetchVehicles: (
    pageNumber?: number,
    pageSize?: number,
    searchTerm?: string
  ) => Promise<void>;
  getVehicle: (id: string) => Promise<void>;
  createVehicle: (vehicle: VehicleCreate) => Promise<void>;
  updateVehicle: (vehicle: VehicleUpdate) => Promise<void>;
  deleteVehicle: (id: string) => Promise<void>;
  setSearchTerm: (term: string) => void;
  clearSelectedVehicle: () => void;
  clearError: () => void;
}

export const useVehicleStore = create<VehicleState>((set, get) => ({
  vehicles: [],
  selectedVehicle: null,
  loading: false,
  error: null,
  pagination: {
    pageNumber: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
  },
  searchTerm: "",

  fetchVehicles: async (pageNumber = 1, pageSize = 10, searchTerm = "") => {
    set({ loading: true, error: null });
    try {
      const result = await vehicleService.getVehicles(
        pageNumber,
        pageSize,
        searchTerm
      );
      set({
        vehicles: result.items,
        pagination: {
          pageNumber: result.pageNumber,
          pageSize: result.pageSize,
          totalCount: result.totalCount,
          totalPages: result.totalPages,
        },
        loading: false,
      });
    } catch (error: any) {
      console.error("Failed to fetch vehicles:", error);
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to fetch vehicles",
      });
    }
  },

  getVehicle: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const vehicle = await vehicleService.getVehicleById(id);
      set({ selectedVehicle: vehicle, loading: false });
    } catch (error: any) {
      console.error("Failed to fetch vehicle:", error);
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to fetch vehicle",
      });
    }
  },

  createVehicle: async (vehicleData: VehicleCreate) => {
    set({ error: null });
    try {
      await vehicleService.createVehicle(vehicleData);
      const { pagination, searchTerm } = get();
      get().fetchVehicles(
        pagination.pageNumber,
        pagination.pageSize,
        searchTerm
      );
    } catch (error: any) {
      console.error("Failed to create vehicle:", error);
      set({
        error: error.response?.data?.message || "Failed to create vehicle",
      });
      throw error;
    }
  },

  updateVehicle: async (vehicleData: VehicleUpdate) => {
    set({ error: null });
    try {
      await vehicleService.updateVehicle(vehicleData);
      const { pagination, searchTerm } = get();
      get().fetchVehicles(
        pagination.pageNumber,
        pagination.pageSize,
        searchTerm
      );
      get().clearSelectedVehicle();
    } catch (error: any) {
      console.error("Failed to update vehicle:", error);
      set({
        error: error.response?.data?.message || "Failed to update vehicle",
      });
      throw error;
    }
  },

  deleteVehicle: async (id: string) => {
    set({ error: null });
    try {
      await vehicleService.deleteVehicle(id);
      const { pagination, searchTerm } = get();
      get().fetchVehicles(
        pagination.pageNumber,
        pagination.pageSize,
        searchTerm
      );
    } catch (error: any) {
      console.error("Failed to delete vehicle:", error);
      set({
        error: error.response?.data?.message || "Failed to delete vehicle",
      });
      throw error;
    }
  },

  setSearchTerm: (term: string) => set({ searchTerm: term }),
  clearSelectedVehicle: () => set({ selectedVehicle: null }),
  clearError: () => set({ error: null }),
}));
