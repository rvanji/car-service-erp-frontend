"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TablePagination,
  Box,
  CircularProgress,
  Button,
  TextField,
  InputAdornment,
  Alert,
  Tabs,
  Tab,
  Typography,
} from "@mui/material";
import {
  Edit,
  Delete,
  Visibility,
  Search,
  Add,
  Email,
} from "@mui/icons-material";
import { useCustomerStore } from "@/stores/customerStore";
import CustomerDialog from "./CustomerDialog";
import CustomerVehiclesCard from "./CustomerVehiclesCard";

export default function CustomerTable() {
  const {
    customers,
    customersWithVehicles,
    selectedCustomer,
    loading,
    pagination,
    fetchCustomers,
    getCustomerByEmail,
    getCustomersWithVehicles,
    deleteCustomer,
    setSearchTerm,
    searchTerm,
    clearSelectedCustomer,
    error,
    clearError,
  } = useCustomerStore();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCustomerLocal, setSelectedCustomerLocal] = useState<any>(null);
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">(
    "create"
  );
  const [emailSearch, setEmailSearch] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [emailSearchResult, setEmailSearchResult] = useState<any>(null);

  useEffect(() => {
    if (activeTab === 0) {
      fetchCustomers(page + 1, rowsPerPage, searchTerm);
    } else if (activeTab === 1) {
      getCustomersWithVehicles();
    }
  }, [
    page,
    rowsPerPage,
    searchTerm,
    fetchCustomers,
    activeTab,
    getCustomersWithVehicles,
  ]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  const handleEmailSearch = async () => {
    if (!emailSearch.trim()) return;

    try {
      clearError();
      await getCustomerByEmail(emailSearch);
      setEmailSearchResult(selectedCustomer);
    } catch (error) {
      setEmailSearchResult(null);
    }
  };

  const handleView = (customer: any) => {
    setSelectedCustomerLocal(customer);
    setDialogMode("view");
    setDialogOpen(true);
  };

  const handleEdit = (customer: any) => {
    setSelectedCustomerLocal(customer);
    setDialogMode("edit");
    setDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedCustomerLocal(null);
    setDialogMode("create");
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      await deleteCustomer(id);
    }
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedCustomerLocal(null);
    clearSelectedCustomer();
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setEmailSearchResult(null);
    clearError();
  };

  if (loading && customers.length === 0 && activeTab === 0) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Paper sx={{ p: 2, mb: 2 }}>
        {/* Tabs for different views */}
        <Tabs value={activeTab} onChange={handleTabChange} sx={{ mb: 2 }}>
          <Tab label="All Customers" />
          <Tab label="Customers with Vehicles" />
          <Tab label="Search by Email" />
        </Tabs>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={clearError}>
            {error}
          </Alert>
        )}

        {/* Tab 1: All Customers */}
        {activeTab === 0 && (
          <>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <TextField
                placeholder="Search customers by name, email, or phone..."
                value={searchTerm}
                onChange={handleSearch}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{ width: 400 }}
              />
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleCreate}
              >
                New Customer
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Address</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {customers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>{`${customer.firstName} ${customer.lastName}`}</TableCell>
                      <TableCell>{customer.email}</TableCell>
                      <TableCell>{customer.phone}</TableCell>
                      <TableCell>{customer.address}</TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleView(customer)}
                        >
                          <Visibility />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="secondary"
                          onClick={() => handleEdit(customer)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(customer.id)}
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={pagination.totalCount}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        )}

        {/* Tab 2: Customers with Vehicles */}
        {activeTab === 1 && (
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6">
                Customers with Vehicles ({customersWithVehicles.length})
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleCreate}
              >
                New Customer
              </Button>
            </Box>

            {customersWithVehicles.map((customer) => (
              <CustomerVehiclesCard key={customer.id} customer={customer} />
            ))}

            {customersWithVehicles.length === 0 && !loading && (
              <Typography
                color="text.secondary"
                sx={{ textAlign: "center", py: 3 }}
              >
                No customers with vehicles found
              </Typography>
            )}
          </Box>
        )}

        {/* Tab 3: Email Search */}
        {activeTab === 2 && (
          <Box>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 3 }}>
              <TextField
                placeholder="Enter customer email..."
                value={emailSearch}
                onChange={(e) => setEmailSearch(e.target.value)}
                size="medium"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email />
                    </InputAdornment>
                  ),
                }}
                sx={{ width: 400 }}
                onKeyPress={(e) => {
                  if (e.key === "Enter") handleEmailSearch();
                }}
              />
              <Button
                variant="contained"
                onClick={handleEmailSearch}
                disabled={!emailSearch.trim()}
              >
                Search by Email
              </Button>
            </Box>

            {emailSearchResult && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Search Result
                </Typography>
                <Paper sx={{ p: 2 }}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 2,
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2">Name</Typography>
                      <Typography>{`${emailSearchResult.firstName} ${emailSearchResult.lastName}`}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2">Email</Typography>
                      <Typography>{emailSearchResult.email}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2">Phone</Typography>
                      <Typography>{emailSearchResult.phone}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2">Address</Typography>
                      <Typography>{emailSearchResult.address}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleView(emailSearchResult)}
                    >
                      View Details
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleEdit(emailSearchResult)}
                    >
                      Edit
                    </Button>
                  </Box>
                </Paper>
              </Box>
            )}

            {!emailSearchResult && !loading && activeTab === 2 && (
              <Typography
                color="text.secondary"
                sx={{ textAlign: "center", py: 3 }}
              >
                Enter an email address to search for a customer
              </Typography>
            )}
          </Box>
        )}
      </Paper>

      <CustomerDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        customer={selectedCustomerLocal}
        mode={dialogMode}
      />
    </>
  );
}
