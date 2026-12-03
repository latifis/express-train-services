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
    sendSuccess(res, { message: "Account found", data: account });
  } else {
    sendError(res, { message: "Account not found", statusCode: 404 });
  }
};

module.exports = { getAccountsController, getAccountByIdController };
