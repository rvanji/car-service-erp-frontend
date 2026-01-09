"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
  MenuItem,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { Vehicle, VehicleCreate, VehicleUpdate } from "@/types/vehicle";
import { useVehicleStore } from "@/stores/vehicleStore";
import { useCustomerStore } from "@/stores/customerStore";
import { useEffect } from "react";

interface VehicleDialogProps {
  open: boolean;
  onClose: () => void;
  vehicle?: Vehicle | null;
  mode: "create" | "edit" | "view";
}

export default function VehicleDialog({
  open,
  onClose,
  vehicle,
  mode,
}: VehicleDialogProps) {
  const { createVehicle, updateVehicle, loading, error, clearError } =
    useVehicleStore();
  const { customers, fetchCustomers } = useCustomerStore();
  const isView = mode === "view";
  const isEdit = mode === "edit";

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VehicleCreate | VehicleUpdate>({
    defaultValues: vehicle || {
      customerId: "",
      make: "",
      model: "",
      year: new Date().getFullYear(),
      vin: "",
      licensePlate: "",
      mileage: 0,
    },
  });

  useEffect(() => {
    if (open) {
      fetchCustomers(1, 100); // Load customers for dropdown
      clearError();
    }
  }, [open, fetchCustomers, clearError]);

  useEffect(() => {
    if (vehicle) {
      reset(vehicle);
    } else {
      reset({
        customerId: "",
        make: "",
        model: "",
        year: new Date().getFullYear(),
        vin: "",
        licensePlate: "",
        mileage: 0,
      });
    }
  }, [vehicle, reset]);

  const onSubmit = async (data: VehicleCreate | VehicleUpdate) => {
    try {
      if (mode === "create") {
        await createVehicle(data as VehicleCreate);
      } else if (mode === "edit" && vehicle) {
        await updateVehicle({ ...data, id: vehicle.id } as VehicleUpdate);
      }
      onClose();
      reset();
    } catch (err) {
      // Error handled by store
    }
  };

  const handleClose = () => {
    clearError();
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {mode === "create" && "Add New Vehicle"}
        {mode === "edit" && "Edit Vehicle"}
        {mode === "view" && "Vehicle Details"}
      </DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={clearError}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <Controller
              name="customerId"
              control={control}
              rules={{ required: "Customer is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Customer"
                  fullWidth
                  error={!!errors.customerId}
                  helperText={errors.customerId?.message}
                  disabled={isView}
                >
                  {customers.map((customer) => (
                    <MenuItem key={customer.id} value={customer.id}>
                      {`${customer.firstName} ${customer.lastName}`}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />

            <Controller
              name="make"
              control={control}
              rules={{ required: "Make is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Make"
                  fullWidth
                  error={!!errors.make}
                  helperText={errors.make?.message}
                  disabled={isView}
                />
              )}
            />
          </Box>

          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <Controller
              name="model"
              control={control}
              rules={{ required: "Model is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Model"
                  fullWidth
                  error={!!errors.model}
                  helperText={errors.model?.message}
                  disabled={isView}
                />
              )}
            />

            <Controller
              name="year"
              control={control}
              rules={{
                required: "Year is required",
                min: { value: 1900, message: "Year must be after 1900" },
                max: {
                  value: new Date().getFullYear() + 1,
                  message: "Year cannot be in the future",
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Year"
                  type="number"
                  fullWidth
                  error={!!errors.year}
                  helperText={errors.year?.message}
                  disabled={isView}
                />
              )}
            />
          </Box>

          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <Controller
              name="vin"
              control={control}
              rules={{ required: "VIN is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="VIN"
                  fullWidth
                  error={!!errors.vin}
                  helperText={errors.vin?.message}
                  disabled={isView}
                />
              )}
            />

            <Controller
              name="licensePlate"
              control={control}
              rules={{ required: "License Plate is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="License Plate"
                  fullWidth
                  error={!!errors.licensePlate}
                  helperText={errors.licensePlate?.message}
                  disabled={isView}
                />
              )}
            />
          </Box>

          <Controller
            name="mileage"
            control={control}
            rules={{
              required: "Mileage is required",
              min: { value: 0, message: "Mileage cannot be negative" },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Mileage"
                type="number"
                fullWidth
                error={!!errors.mileage}
                helperText={errors.mileage?.message}
                disabled={isView}
              />
            )}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          {!isView && (
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? "Saving..." : mode === "create" ? "Create" : "Save"}
            </Button>
          )}
        </DialogActions>
      </form>
    </Dialog>
  );
}
