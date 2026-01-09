"use client";

import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { People, DirectionsCar, Build, Inventory } from "@mui/icons-material";
import { useRouter, usePathname } from "next/navigation"; // Built-in, no install needed

const menuItems = [
  { text: "Customers", icon: <People />, path: "/customers" },
  { text: "Vehicles", icon: <DirectionsCar />, path: "/vehicles" },
  { text: "Services", icon: <Build />, path: "/services" },
  { text: "Inventory", icon: <Inventory />, path: "/inventory" },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          top: "64px", // Below header
        },
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              selected={pathname === item.path}
              sx={{
                "&.Mui-selected": {
                  backgroundColor: "primary.main",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "primary.dark",
                  },
                },
                "&.Mui-selected .MuiListItemIcon-root": {
                  color: "white",
                },
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
