const {
  getAccounts,
  getAccountById,
  getAccountsByStatus,
  createAccount,
} = require("../repositories/account.repository");
const { createPaginationMeta } = require("../utils/response.utils");

const getAccountsService = (query = {}) => {
  let accounts = query.status
    ? getAccountsByStatus(query.status)
    : getAccounts(query);

  const totalData = accounts.length;

  if (query.page !== undefined || query.limit !== undefined) {
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.max(1, parseInt(query.limit, 10) || 10);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
      data: accounts.slice(startIndex, endIndex),
      pagination: createPaginationMeta(page, limit, totalData),
    };
  }
  return {
    data: accounts,
    pagination: null,
  };
};

const getAccountByIdService = (id) => {
  return getAccountById(id);
};

const createAccountService = (accountData) => {
  console.log("accountData", accountData);
  const newAccount = {
    id: accountData.id,
    name: accountData.name,
    status: accountData.status,
  };
  const savedAccount = createAccount(newAccount);
  return savedAccount;
};

module.exports = {
  getAccountsService,
  getAccountByIdService,
  createAccountService,
};
