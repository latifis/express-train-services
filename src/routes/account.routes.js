const express = require("express");
const {
  getAccountsController,
  getAccountByIdController,
} = require("../controllers/account.controller");

const router = express.Router();

router.get("/accounts", getAccountsController);
router.get("/accounts/:id", getAccountByIdController);

module.exports = router;
