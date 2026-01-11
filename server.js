const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const logger = require("./middleware/logger");
const booksRoutes = require("./routes/books");

const app = express();

app.use(express.json());
app.use(logger);

// Routes
app.use("/api/books", booksRoutes);

// Invalid routes (global handler)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Connect DB + Start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.log("MongoDB error:", err.message));