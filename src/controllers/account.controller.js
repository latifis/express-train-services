const {
  getAccountsService,
  getAccountByIdService,
} = require("../services/account.service");

const getAccountsController = (req, res) => {
  const query = req.query;
  const accounts = getAccountsService(query);
  res.json(accounts);
};

const getAccountByIdController = (req, res) => {
  const paramId = req.params.id;
  const account = getAccountByIdService(paramId);
  if (account) {
    res.status(200).json(account);
  } else {
    res.status(404).json({ message: "Account not found" });
  }
};

module.exports = { getAccountsController, getAccountByIdController };
