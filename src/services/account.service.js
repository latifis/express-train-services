const {
  getAccounts,
  getAccountById,
} = require("../repositories/account.repository");

const getAccountsService = (query) => {
  return getAccounts(query);
};

const getAccountByIdService = (id) => {
  return getAccountById(id);
};

module.exports = { getAccountsService, getAccountByIdService };
