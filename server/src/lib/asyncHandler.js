// Express 5 already forwards rejected promises to errorHandler; this makes that explicit at each route.
export const asyncHandler = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
