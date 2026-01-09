import { api } from "./api";
import {
  Vehicle,
  VehicleCreate,
  VehicleUpdate,
  VehicleDetail,
  PaginatedResult,
} from "@/types/vehicle";

export const vehicleService = {
  // Get all vehicles with pagination
  getVehicles: async (
    pageNumber: number = 1,
    pageSize: number = 10,
    searchTerm?: string
  ): Promise<PaginatedResult<VehicleDetail>> => {
    const params = new URLSearchParams({
      pageNumber: pageNumber.toString(),
      pageSize: pageSize.toString(),
      ...(searchTerm && { searchTerm }),
    });

    const response = await api.get<PaginatedResult<VehicleDetail>>(
      `/vehicles?${params}`
    );
    return response.data;
  },

  // Get vehicle by ID
  getVehicleById: async (id: string): Promise<VehicleDetail> => {
    const response = await api.get<VehicleDetail>(`/vehicles/${id}`);
    return response.data;
  },

  // Create new vehicle
  createVehicle: async (vehicle: VehicleCreate): Promise<string> => {
    const response = await api.post<string>("/vehicles", vehicle);
    return response.data;
  },

  // Update vehicle
  updateVehicle: async (vehicle: VehicleUpdate): Promise<void> => {
    await api.put(`/vehicles/${vehicle.id}`, vehicle);
  },

  // Delete vehicle
  deleteVehicle: async (id: string): Promise<void> => {
    await api.delete(`/vehicles/${id}`);
  },
};
