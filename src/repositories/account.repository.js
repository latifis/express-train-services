const data = require("../data/account.data.js");

const getAccounts = (query) => {
  return data;
};
const getAccountsByStatus = (status) => {
  return data.filter((acc) => acc.status === status);
};

const getAccountById = (id) => {
  return data.find((acc) => acc.id === parseInt(id));
};

const createAccount = (accountData) => {
  data.push(accountData);
  return accountData;
};

module.exports = {
  getAccounts,
  getAccountById,
  getAccountsByStatus,
  createAccount,
};
