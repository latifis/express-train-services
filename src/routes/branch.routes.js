const express = require("express");
const {
  getBranchesController,
  getBranchByIdController,
} = require("../controllers/branch.controller");

const router = express.Router();

router.get("/", getBranchesController);
router.get("/:id", getBranchByIdController);

module.exports = router;
