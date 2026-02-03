require('dotenv').config();
const express = require("express");
const pkg = require("pg");
const cors = require("cors");
const port = process.env.PORT || 5000;

const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Test DB connection
pool.connect()
  .then(() => console.log("PostgreSQL connected ✅"))
  .catch(err => console.error(err));

// Test route
app.get("/", (req, res) => {
  res.send("Server running...");
});

// Get students
app.get("/students", async (req, res) => {
  const result = await pool.query("SELECT * FROM students");
  res.json(result.rows);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
