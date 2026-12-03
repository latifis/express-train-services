const {
  getAccounts,
  getAccountById,
} = require("../repositories/account.repository");

const getAccountsService = () => {
  return getAccounts();
};

const getAccountByIdService = (id) => {
  return getAccountById(id);
};

module.exports = { getAccountsService, getAccountByIdService };
