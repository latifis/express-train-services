const express = require("express");
const router = express.Router();
const { cekToken } = require("../middlewares/auth.middleware");

const accountRoutes = require("./account.routes");
const branchRoutes = require("./branch.routes");

router.use("/accounts", cekToken, accountRoutes);
router.use("/branches", branchRoutes);

module.exports = router;
