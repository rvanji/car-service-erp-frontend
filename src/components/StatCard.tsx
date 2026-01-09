"use client";

import { Paper, PaperProps } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

export default function StatCard({
  children,
  ...props
}: PaperProps & { children: React.ReactNode }) {
  return <StyledPaper {...props}>{children}</StyledPaper>; // ✅ only render children, not props object
}
