"use client";

import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { DirectionsCar } from "@mui/icons-material";
import { CustomerWithVehicles } from "@/types/customer";

interface CustomerVehiclesCardProps {
  customer: CustomerWithVehicles;
}

export default function CustomerVehiclesCard({
  customer,
}: CustomerVehiclesCardProps) {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {customer.firstName} {customer.lastName}'s Vehicles
          <Typography
            variant="body2"
            color="text.secondary"
            component="span"
            sx={{ ml: 1 }}
          >
            ({customer.vehicles.length} vehicles)
          </Typography>
        </Typography>

        {/* Use Box with display: grid instead of Grid component */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {customer.vehicles.map((vehicle) => (
            <Box
              key={vehicle.id}
              sx={{
                p: 2,
                border: 1,
                borderColor: "divider",
                borderRadius: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <DirectionsCar sx={{ mr: 1, color: "primary.main" }} />
                <Typography variant="subtitle1" fontWeight="medium">
                  {vehicle.make} {vehicle.model}
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>Year:</strong> {vehicle.year}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>License:</strong> {vehicle.licensePlate}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>Mileage:</strong> {vehicle.mileage.toLocaleString()}{" "}
                miles
              </Typography>
            </Box>
          ))}
        </Box>

        {customer.vehicles.length === 0 && (
          <Typography
            color="text.secondary"
            sx={{ textAlign: "center", py: 3 }}
          >
            No vehicles registered for this customer
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
