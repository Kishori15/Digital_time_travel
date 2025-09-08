const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const yearRoutes = require("./routes/yearRoutes");

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());

app.use("/api/year", yearRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));