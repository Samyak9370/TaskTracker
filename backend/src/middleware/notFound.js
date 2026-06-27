/**
 * Catches any request that doesn't match a registered route
 * and passes a 404 error to the global error handler.
 */
export default function notFound(req, res, next) {
  const err    = new Error(`Not found — ${req.originalUrl}`);
  res.status(404);
  next(err);
}
