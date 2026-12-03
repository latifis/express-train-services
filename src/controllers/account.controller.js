const { getAccounts } = require("../services/account.service");

const getAccountController = (req, res) => {
  const accounts = getAccounts();
  res.json(accounts);
};

module.exports = { getAccountController };
