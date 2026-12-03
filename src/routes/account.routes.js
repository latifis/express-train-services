const express = require("express");
const { getAccountController } = require("../controllers/account.controller");

const router = express.Router();

router.get("/accounts", getAccountController);

module.exports = router;
