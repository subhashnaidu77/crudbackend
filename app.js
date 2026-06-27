require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');


const app = express();
const cors = require("cors");
// middleware 
app.use(express.json());
app.use(cors());
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Database Connected"))
  .catch((err) => console.log(err));

// routes 
app.use("/users",userRoutes);
// server 
app.listen(9000,()=>{
    console.log("server is running on port 9000");
});

// http://localhost:9000/users