const {
  getAccountsService,
  getAccountByIdService,
  createAccountService,
} = require("../services/account.service");
const { sendSuccess, sendError } = require("../utils/response.utils");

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

const createAccountController = (req, res) => {
  console.log("req.body", req.body);
  const accountData = req.body;
  const newAccount = createAccountService(accountData);
  sendSuccess(res, {
    message: "Account created successfully",
    data: newAccount,
    statusCode: 201,
  });
};

module.exports = {
  getAccountsController,
  getAccountByIdController,
  createAccountController,
};
