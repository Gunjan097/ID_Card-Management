export const errorHandler = (err, req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  const message = err.expose ? err.message : "Internal server error";
  const payload = { success: false, message };

  if (process.env.NODE_ENV === "development") {
    payload.stack = err.stack;
    payload.details = err.details || err.errors;
  }

  res.status(status).json(payload);
};
