const express = require ("express");
const mongoose = require ("mongoose");
const cors = require ("cors");

const authRoutes = require ("./routes/authRoutes");
const userRoutes = require ("./routes/userRoutes");

const app = express();
app.use (cors());
app.use (express.json());
app.use ("/uploads", express.static ("uploads"));

mongoose.connect ("mongodb://127.0.0.1:27017/mernAuth");

app.use("/api/auth" , authRoutes);
app.use("/api/user" , userRoutes);

app.listen (5000, ()=> console.log ("server sunning on 5000"));
