const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Log requests
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Root route
app.get("/", (req, res) => {
  res.send("Student API is running");
});

// Student routes
app.use("/api/students", studentRoutes);

// ❌ NO force:true
// ❌ NO Student.create()
sequelize
  .sync()
  .then(() => {
    console.log("Database connected");

    app.listen(5000, () => {
      console.log("Backend running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.error("DB error:", err);
  });
