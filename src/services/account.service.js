const {
  getAccounts,
  getAccountById,
  getAccountsByStatus,
} = require("../repositories/account.repository");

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
      pagination: {
        currentPage: page,
        limit,
        totalData,
        totalPages: Math.ceil(totalData / limit),
      },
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

module.exports = { getAccountsService, getAccountByIdService };
