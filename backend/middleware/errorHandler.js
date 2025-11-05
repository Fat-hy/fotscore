export const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // log the error for debugging

  // Set default status code and message
  const statusCode =
    res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const message = err.message || "Internal Server Error";

  // Send JSON response
  res.status(statusCode).json({
    success: false,
    message,
  });
};
