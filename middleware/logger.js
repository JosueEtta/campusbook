// Prints time, method and URL of every request, then passes control on.
module.exports = function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next(); // without this (or a reply) the request would hang forever
};
