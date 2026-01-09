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
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { Customer, CustomerCreate, CustomerUpdate } from "@/types/customer";
import { useCustomerStore } from "@/stores/customerStore";
import { useEffect } from "react";

interface CustomerDialogProps {
  open: boolean;
  onClose: () => void;
  customer?: Customer | null;
  mode: "create" | "edit" | "view";
}

export default function CustomerDialog({
  open,
  onClose,
  customer,
  mode,
}: CustomerDialogProps) {
  const { createCustomer, updateCustomer, loading, error, clearError } =
    useCustomerStore();
  const isView = mode === "view";
  const isEdit = mode === "edit";

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerCreate | CustomerUpdate>({
    defaultValues: customer || {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
    },
  });

  // Reset form when customer changes
  useEffect(() => {
    if (customer) {
      reset(customer);
    } else {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
      });
    }
  }, [customer, reset]);

  // Clear error when dialog opens/closes
  useEffect(() => {
    if (open) {
      clearError();
    }
  }, [open, clearError]);

  const onSubmit = async (data: CustomerCreate | CustomerUpdate) => {
    try {
      if (mode === "create") {
        await createCustomer(data as CustomerCreate);
      } else if (mode === "edit" && customer) {
        await updateCustomer({ ...data, id: customer.id } as CustomerUpdate);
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
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {mode === "create" && "Create New Customer"}
        {mode === "edit" && "Edit Customer"}
        {mode === "view" && "Customer Details"}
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
              name="firstName"
              control={control}
              rules={{ required: "First name is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="First Name"
                  fullWidth
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                  disabled={isView}
                />
              )}
            />
            <Controller
              name="lastName"
              control={control}
              rules={{ required: "Last name is required" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Last Name"
                  fullWidth
                  error={!!errors.lastName}
                  helperText={errors.lastName?.message}
                  disabled={isView}
                />
              )}
            />
          </Box>

          <Controller
            name="email"
            control={control}
            rules={{
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email"
                fullWidth
                type="email"
                error={!!errors.email}
                helperText={errors.email?.message}
                disabled={isView || isEdit} // Don't allow email changes in edit mode
                sx={{ mb: 2 }}
              />
            )}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Phone"
                fullWidth
                error={!!errors.phone}
                helperText={errors.phone?.message}
                disabled={isView}
                sx={{ mb: 2 }}
              />
            )}
          />

          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Address"
                fullWidth
                multiline
                rows={3}
                error={!!errors.address}
                helperText={errors.address?.message}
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
