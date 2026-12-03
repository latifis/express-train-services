const createPaginationMeta = (page, limit, totalData) => {
  const totalPages = Math.ceil(totalData / limit);
  return {
    currentPage: page,
    limit,
    totalData,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

const sendSuccess = (
  res,
  { message = "Success", data = null, meta = null, statusCode = 200 },
) => {
  const response = {
    status: "success",
    message,
    data,
  };

  if (meta) {
    response.meta = meta;
  }

  return res.status(statusCode).json(response);
};

const sendError = (
  res,
  { message = "Error", data = null, statusCode = 500 },
) => {
  const response = {
    status: "error",
    message,
    data,
  };
  return res.status(statusCode).json(response);
};

module.exports = { createPaginationMeta, sendSuccess };
