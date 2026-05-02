import { Container, Paper, TextField, Button, Typography } from "@mui/material";
import Navbar from "../components/Navbar";
import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await API.post("/products", form);
    navigate("/products");
  };

  return (
    <div>
      <Navbar />

      <Container maxWidth="sm">
        <Paper sx={{ padding:4, mt:5 }}>
          <Typography variant="h5">Add Product</Typography>

          <TextField fullWidth label="Name" margin="normal"
            onChange={e=>setForm({...form,name:e.target.value})} />

          <TextField fullWidth label="SKU" margin="normal"
            onChange={e=>setForm({...form,sku:e.target.value})} />

          <TextField fullWidth label="Quantity" margin="normal"
            onChange={e=>setForm({...form,quantity:e.target.value})} />

          <Button fullWidth variant="contained" sx={{ mt:2, background:"#d32f2f" }}
            onClick={handleSubmit}>
            Add Product
          </Button>
        </Paper>
      </Container>
    </div>
  );
}

export default AddProduct;