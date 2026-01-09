"use client";

import { Typography, Box } from "@mui/material";
import CustomerTable from "@/components/customers/CustomerTable";

export default function CustomersPage() {
  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Customers
      </Typography>
      <CustomerTable />
    </Box>
  );
}
