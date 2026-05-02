import { Grid, Paper, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    organizationName: "",
  });

  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await API.post("/auth/signup", form);
      alert("Signup successful!");
      navigate("/");
    } catch (err) {
      alert("Signup failed");
      console.log(err);
    }
  };

  return (
    <Grid container style={{ height: "100vh" }}>
      
      {/* LEFT SIDE - BRAND */}
      <Grid
        item
        xs={6}
        style={{
          background: "#d32f2f",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
           width:"51%"
        }}
      >
        <Typography variant="h3">🔴 StockFlow</Typography>
        <Typography>Start managing your inventory today</Typography>
      </Grid>

      {/* RIGHT SIDE - FORM */}
      <Grid
        item
        xs={6}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Paper sx={{ padding: 30, width: 320 }}>
          <Typography variant="h5" gutterBottom>
            Signup
          </Typography>

          <TextField
            fullWidth
            label="Email"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Organization"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, organizationName: e.target.value })
            }
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2, backgroundColor: "#d32f2f" }}
            onClick={handleSignup}
          >
            Signup
          </Button>

          <Button
            fullWidth
            sx={{ mt: 1 }}
            onClick={() => navigate("/")}
          >
            Already have an account? Login
          </Button>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default Signup;