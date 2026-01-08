const express = require("express");
const swaggerUI = require("swagger-ui-express");
const cors = require("cors");

const connectDB = require("./config/db");
const swaggerSpec = require("./config/swagger");

// Routes
const testRoutes = require("./routes/testRoutes");
// const authRoutes = require("./routes/authRoutes"); // enable later


const authRoutes=require("./routes/auth.routes");

const createAdmin=require("./config/createAdmin");

// const testRoutes = require("./routes/test.routes");
const adminRoutes = require("./routes/admin.routes.js");


// routes related to job posting
const jobRoutes = require("./routes/job.routes");
// job applications
const applicationRoutes = require("./routes/application.routes");

const app = express();


app.use(cors());
app.use(express.json());

connectDB();


app.get("/", (req, res) => {
  res.send("<h2>🚀 Job Posting Backend API Running</h2>");
});
createAdmin();
// Test / Utility Routes
app.use("/api/test", testRoutes);

// Auth Routes (future)
// app.use("/api/auth", authRoutes);
app.use("/api/auth", authRoutes);


app.use("/api/admin", adminRoutes);




app.use("/api/jobs", jobRoutes);





app.use("/api", applicationRoutes);


app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

module.exports = app;
