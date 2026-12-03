const data = require("../data/account.data.js");

const getAccounts = () => {
  return data;
};

const getAccountById = (id) => {
  return data.find((acc) => acc.id === parseInt(id));
};

module.exports = { getAccounts, getAccountById };
