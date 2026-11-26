const express = require("express");
const router = express.Router();
const exportController = require("../controller/exportController");

router.get("/export", exportController.exportAll);

module.exports = router;
