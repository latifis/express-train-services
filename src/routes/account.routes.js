const express = require("express");
const {
  getAccountsController,
  getAccountByIdController,
  createAccountController,
} = require("../controllers/account.controller");

const router = express.Router();

router.get("/", getAccountsController);
router.get("/:id", getAccountByIdController);

router.post("/", createAccountController);

module.exports = router;
