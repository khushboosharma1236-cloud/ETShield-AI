const express = require("express");
const router = express.Router();

const { getTopScams } = require("../controllers/topScamController");

router.get("/", getTopScams);

module.exports = router;