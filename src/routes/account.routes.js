const express = require("express");
const {
  getAccountsController,
  getAccountByIdController,
} = require("../controllers/account.controller");

const router = express.Router();

router.get("/", getAccountsController);
router.get("/:id", getAccountByIdController);

module.exports = router;
