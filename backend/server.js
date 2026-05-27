const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

const users = [
  { id: 1, name: "Ramya", age: 21 },
  { id: 2, name: "Amit", age: 25 },
  { id: 3, name: "Sara", age: 23 }
];


app.get("/api/users", (req, res) => {
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});