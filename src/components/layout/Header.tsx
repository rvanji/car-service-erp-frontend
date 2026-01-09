"use client";

import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { useRouter, usePathname } from "next/navigation"; // Built-in

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const navigateTo = (path: string) => {
    router.push(path);
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigateTo("/")}
        >
          Car Service ERP
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            color="inherit"
            onClick={() => navigateTo("/customers")}
            variant={pathname === "/customers" ? "outlined" : "text"}
          >
            Customers
          </Button>
          <Button
            color="inherit"
            onClick={() => navigateTo("/vehicles")}
            variant={pathname === "/vehicles" ? "outlined" : "text"}
          >
            Vehicles
          </Button>
          <Button
            color="inherit"
            onClick={() => navigateTo("/services")}
            variant={pathname === "/services" ? "outlined" : "text"}
          >
            Services
          </Button>
          <Button
            color="inherit"
            onClick={() => navigateTo("/inventory")}
            variant={pathname === "/inventory" ? "outlined" : "text"}
          >
            Inventory
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
