const notFound = (req, res, next) => {
  res.status(404);
  next(new Error("Route not found: " + req.originalUrl));
};

const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || "Something went wrong";
  let errors = [];

  if (err.name === "ValidationError") {
    statusCode = 400;
    errors = Object.values(err.errors).map((item) => item.message);
    message = "Validation failed";
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid value for field " + err.path;
  }

  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Request body is not valid JSON";
  }

  res.status(statusCode).json({ message, errors });
};

module.exports = { notFound, errorHandler };
