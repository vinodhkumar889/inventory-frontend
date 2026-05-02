import { Grid, Paper, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await API.post("/auth/login", form);
    localStorage.setItem("user", JSON.stringify(res.data));
    navigate("/dashboard");
  };

  return (
    <Grid container style={{ height: "100vh" }}>
      
      {/* LEFT SIDE */}
      <Grid item xs={6} style={{
        background: "#d32f2f",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        width:"51%"
      }}>
        <Typography variant="h3">🔴 StockFlow</Typography>
        <Typography>Manage your inventory smartly</Typography>
      </Grid>

      {/* RIGHT SIDE */}
      <Grid item xs={6} display="flex" alignItems="center" justifyContent="center">
        <Paper sx={{ padding: 33, width: 300 }}>
          <Typography variant="h5">Login</Typography>

          <TextField fullWidth label="Email" margin="normal"
            onChange={e => setForm({...form, email:e.target.value})} />

          <TextField fullWidth label="Password" type="password" margin="normal"
            onChange={e => setForm({...form, password:e.target.value})} />

          <Button fullWidth variant="contained" sx={{ mt:2, background:"#d32f2f" }}
            onClick={handleLogin}>
            Login
          </Button>

          <Button onClick={()=>navigate("/signup")}>Signup</Button>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default Login;