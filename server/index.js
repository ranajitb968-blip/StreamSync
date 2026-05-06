

// import express from 'express';
// import cors from 'cors';
// import bodyParser from 'body-parser';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import userroutes from './routes/auth.js';

// import commentRoutes from "./routes/comment.js";

// dotenv.config();
// const app = express();

// app.use(cors())
// app.use(express.json({limit: "30mb", extended: true }))
// app.use(express.urlencoded({limit: "30mb", extended: true}))



// app.get('/', (req, res) => {
//     res.send("streamsync backend is working!");
// })
// app.use(bodyParser.json());
// app.use('/user', userroutes);


// app.use("/comment", commentRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`)
// })

// const DBURL = process.env.DB_URL;
// mongoose.connect(DBURL).then(() => {
//     console.log("Connected to database successfully");
// }).catch((error) => {
//     console.log("Error connecting to database:", error);
// });




import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import userroutes from "./routes/auth.js";
import commentRoutes from "./routes/comment.js";

dotenv.config();

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ extended: true, limit: "30mb" }));

/* Home Route */
app.get("/", (req, res) => {
  res.send("StreamSync backend is working 🚀");
});

/* Routes */
app.use("/user", userroutes);
app.use("/comment", commentRoutes);

/* MongoDB Connect */
mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log("✅ Connected to MongoDB");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("❌ DB Error:", error);
  });