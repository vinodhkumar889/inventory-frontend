import { Grid, Card, CardContent, Typography, Box, Container } from "@mui/material";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [data, setData] = useState({
    totalProducts: 0,
    totalQuantity: 0,
    lowStock: [],
  });

  useEffect(() => {
    API.get("/products/dashboard").then(res => setData(res.data));
  }, []);

  return (
    <div>
      <Navbar />

      {/* CENTER CONTAINER */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        
        <Typography variant="h5" sx={{ mb: 4, fontWeight: "bold" }}>
          Dashboard Overview
        </Typography>

        <Grid container spacing={3} justifyContent="center">

          {/* CARD 1 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ background: "#ffe5e5", textAlign: "center", p: 2 }}>
              <CardContent>
                <Typography variant="h6">Total Products</Typography>
                <Typography variant="h3">{data.totalProducts}</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* CARD 2 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ background: "#ffe5e5", textAlign: "center", p: 2 }}>
              <CardContent>
                <Typography variant="h6">Total Quantity</Typography>
                <Typography variant="h3">{data.totalQuantity}</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* LOW STOCK */}
          <Grid item xs={12} md={8}>
            <Card sx={{background: "Red"}}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 , color:"white"}}>
                  🔴 Low Stock Items
                </Typography>

                {data.lowStock.length === 0 ? (
                  <Typography>No low stock items</Typography>
                ) : (
                  data.lowStock.map((p) => (
                    <Box key={p.id} sx={{ mb: 1 ,color:"white"}}>
                      {p.name} - {p.quantity}
                    </Box>
                  ))
                )}
              </CardContent>
            </Card>
          </Grid>

        </Grid>
      </Container>
    </div>
  );
}

export default Dashboard;