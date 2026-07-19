const express = require("express");
const router = express.Router();

const {
  createReport,
  getReports,
} = require("../controllers/scamreportcontroller");

router.post("/", createReport);
router.get("/", getReports);

module.exports = router;