const express = require("express");
const router = express.Router();

const {
  blockNumber,
  getBlockedNumbers,
} = require("../controllers/blockController");

router.post("/", blockNumber);
router.get("/", getBlockedNumbers);

module.exports = router;