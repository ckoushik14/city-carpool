const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let rides = [];

// Create ride
app.post("/create-ride", (req, res) => {
  rides.push(req.body);
  res.json({ message: "Ride created" });
});

// Get rides
app.get("/rides", (req, res) => {
  res.json(rides);
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
