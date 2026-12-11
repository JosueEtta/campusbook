// JSON 404 for any unmatched route
function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    data: null,
  });
}

// Error handler: four parameters, registered last
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // Malformed JSON body from express.json()
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Invalid JSON body', data: null });
  }
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.status ? err.message : 'Internal server error',
    data: null,
  });
}

module.exports = { notFound, errorHandler };
