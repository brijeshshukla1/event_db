// Replaces req.body with the parsed value, so handlers get trimmed, typed data and no unknown keys.
// A ZodError goes to errorHandler, which answers 400 with the field issues.
export const validate = (schema) => (req, res, next) => {
  req.body = schema.parse(req.body);
  next();
};
