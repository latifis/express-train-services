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

module.exports = { getAccounts, getAccountById, getAccountsByStatus };
