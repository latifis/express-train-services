const data = require("../data/branch.data.js");

const getBranches = (query) => {
  return data;
};
const getBranchesByStatus = (status) => {
  return data.filter((acc) => acc.status === status);
};

const getBranchById = (id) => {
  return data.find((acc) => acc.id === parseInt(id));
};

module.exports = { getBranches, getBranchById, getBranchesByStatus };
