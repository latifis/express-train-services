const {
  getBranchesService,
  getBranchByIdService,
} = require("../services/branch.service");

const getBranchesController = (req, res) => {
  const query = req.query;
  const branches = getBranchesService(query);
  res.json(branches);
};

const getBranchByIdController = (req, res) => {
  const paramId = req.params.id;
  const branch = getBranchByIdService(paramId);
  if (branch) {
    sendSuccess(res, { message: "Branch found", data: branch });
  } else {
    sendError(res, { message: "Branch not found", statusCode: 404 });
  }
};

module.exports = { getBranchesController, getBranchByIdController };
