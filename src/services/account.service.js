// ambil data dari repository
const { getAccounts } = require("../repositories/account.repository");

const getAccount = () => {
  return getAccounts();
};

module.exports = { getAccounts };
