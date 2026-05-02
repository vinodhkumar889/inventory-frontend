import { Grid, Card, CardContent, Typography, Container } from "@mui/material";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import API from "../api";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products").then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <Navbar />

      {/* CENTERED CONTENT */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        
        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
          All Products
        </Typography>

        <Grid container spacing={3} justifyContent="center">

          {products.map((p) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
              <Card
                sx={{
                  borderTop: "5px solid #d32f2f",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography color="text.secondary">SKU: {p.sku}</Typography>
                  <Typography>Quantity: {p.quantity}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}

        </Grid>
      </Container>
    </div>
  );
}

export default Products;