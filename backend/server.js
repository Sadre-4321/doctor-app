import express from "express";
import cors from "cors";
import 'dotenv/config';
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import http from "http"
import fs from 'fs'


// app config

const app = express();
const port=process.env.PORT || 5000;
// const options = {
//   key: fs.readFileSync('server.key'),
//   cert: fs.readFileSync('server.cert')
// };

const server=http.createServer(app).listen(port, () => {
  console.log(`HTTPS Server running on port ${port}`);
});
connectDB();
connectCloudinary();

//  app middileware
app.use(cors());
app.use(express.json());

// api endpoints
app.use('/api/admin', adminRouter);
app.get("/", (req, res) => {
  res.send("Api Working!  ");
});

// start the express
app.listen(port, () => {
  console.log(`Server  running on port ${port}`);
});
