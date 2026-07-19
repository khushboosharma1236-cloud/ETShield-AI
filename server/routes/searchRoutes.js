const express = require("express");
const router = express.Router();

const { searchNumber } = require("../controllers/searchController");

router.get("/", searchNumber);

module.exports = router;