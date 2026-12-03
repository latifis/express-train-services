const data = require("../data/account.data.js");

const getAccounts = (query) => {
  if (query.status) {
    return data.filter((acc) => acc.status === query.status);
  }
  return data;
};

const getAccountById = (id) => {
  return data.find((acc) => acc.id === parseInt(id));
};

module.exports = { getAccounts, getAccountById };
