"use client";

import { Typography, Box } from "@mui/material";
import VehicleTable from "@/components/vehicles/VehicleTable";

export default function VehiclesPage() {
  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Vehicle Management
      </Typography>
      <VehicleTable />
    </Box>
  );
}
