"use client";

import { Typography, Box, Paper } from "@mui/material";
import { People, DirectionsCar, Build, Assessment } from "@mui/icons-material";

export default function Home() {
  const stats = [
    {
      title: "Total Customers",
      value: "124",
      icon: <People />,
      color: "#1976d2",
    },
    {
      title: "Active Vehicles",
      value: "89",
      icon: <DirectionsCar />,
      color: "#2e7d32",
    },
    {
      title: "Pending Services",
      value: "12",
      icon: <Build />,
      color: "#ed6c02",
    },
    {
      title: "Monthly Revenue",
      value: "$8,245",
      icon: <Assessment />,
      color: "#d32f2f",
    },
  ];

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      {/* Stats Cards - Using simple Box for grid layout */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        {stats.map((stat) => (
          <Paper
            key={stat.title}
            sx={{
              p: 3,
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box sx={{ color: stat.color, fontSize: 40 }}>{stat.icon}</Box>
            <Box>
              <Typography variant="h6">{stat.value}</Typography>
              <Typography variant="body2" color="text.secondary">
                {stat.title}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* Recent Activities & Upcoming Services */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
          },
          gap: 3,
        }}
      >
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Recent Activities
          </Typography>
          <Typography color="text.secondary">No recent activities</Typography>
        </Paper>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Upcoming Services
          </Typography>
          <Typography color="text.secondary">No upcoming services</Typography>
        </Paper>
      </Box>
    </Box>
  );
}
