const {
  getBranches,
  getBranchById,
  getBranchesByStatus,
} = require("../repositories/branch.repository");
const { createPaginationMeta } = require("../utils/response.utils");

const getBranchesService = (query = {}) => {
  let branches = query.status
    ? getBranchesByStatus(query.status)
    : getBranches(query);

  const totalData = branches.length;

  if (query.page !== undefined || query.limit !== undefined) {
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.max(1, parseInt(query.limit, 10) || 10);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
      data: branches.slice(startIndex, endIndex),
      pagination: createPaginationMeta(page, limit, totalData),
    };
  }
  return {
    data: branches,
    pagination: null,
  };
};

const getBranchByIdService = (id) => {
  return getBranchById(id);
};

module.exports = { getBranchesService, getBranchByIdService };
