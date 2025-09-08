const express = require("express");
const router = express.Router();
const { getYearData } = require("../controllers/yearController");

router.get("/:year", getYearData);

module.exports = router;