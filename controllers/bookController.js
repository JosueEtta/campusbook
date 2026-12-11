const Book = require('../models/Book');

const send = (res, status, message, data = null) =>
  res.status(status).json({ success: status < 400, message, data });

// Validation errors and bad ids (CastError) are the client's fault -> 400
function handleError(res, err) {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return send(res, 400, err.message);
  }
  console.error(err);
  return send(res, 500, 'Server error');
}

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/books?status=available&minPrice=0&maxPrice=5000&page=1&limit=10
exports.getBooks = async (req, res) => {
  try {
    const { status, minPrice, maxPrice } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 100);

    const books = await Book.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    send(res, 200, 'Books retrieved', books);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/books/search?title=calculus
exports.searchBooks = async (req, res) => {
  try {
    const { title } = req.query;
    if (!title) return send(res, 400, 'Query parameter "title" is required');
    const books = await Book.find({ title: new RegExp(escapeRegex(title), 'i') });
    send(res, 200, 'Search results', books);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/books/:id
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return send(res, 404, 'Book not found');
    send(res, 200, 'Book retrieved', book);
  } catch (err) {
    handleError(res, err);
  }
};

// POST /api/books  (protected)
exports.createBook = async (req, res) => {
  try {
    const { title, author, price, status } = req.body;
    const book = await Book.create({ title, author, price, status, seller: req.user.id });
    send(res, 201, 'Book created', book);
  } catch (err) {
    handleError(res, err);
  }
};

// Shared owner-or-admin check (challenge extension). Returns the book or sends a response.
async function loadOwnedBook(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book) {
    send(res, 404, 'Book not found');
    return null;
  }
  const isOwner = book.seller && book.seller.toString() === req.user.id;
  if (!isOwner && req.user.role !== 'admin') {
    send(res, 403, 'You can only change your own listings');
    return null;
  }
  return book;
}

// PUT /api/books/:id  (protected) - replace the whole book
exports.replaceBook = async (req, res) => {
  try {
    if (!(await loadOwnedBook(req, res))) return;
    const { title, author, price, status } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price, status },
      { new: true, runValidators: true }
    );
    send(res, 200, 'Book updated', book);
  } catch (err) {
    handleError(res, err);
  }
};

// PATCH /api/books/:id  (protected) - seller changes ONLY the status
exports.updateStatus = async (req, res) => {
  try {
    if (!req.body.status) return send(res, 400, 'Field "status" is required');
    if (!(await loadOwnedBook(req, res))) return;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    send(res, 200, 'Book status updated', book);
  } catch (err) {
    handleError(res, err);
  }
};

// DELETE /api/books/:id  (protected, admin only - see routes)
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return send(res, 404, 'Book not found');
    send(res, 200, 'Book deleted', book);
  } catch (err) {
    handleError(res, err);
  }
};
