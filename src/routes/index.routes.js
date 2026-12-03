const express = require("express");
const router = express.Router();

const accountRoutes = require("./account.routes");
const branchRoutes = require("./branch.routes");

router.use("/accounts", accountRoutes);
router.use("/branches", branchRoutes);

module.exports = router;
