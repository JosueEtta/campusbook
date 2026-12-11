const express = require('express');
const router = express.Router();
const c = require('../controllers/bookController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Public
router.get('/', c.getBooks);
router.get('/search', c.searchBooks); // MUST be before /:id, or "search" would be read as an id
router.get('/:id', c.getBook);

// Protected
router.post('/', verifyToken, c.createBook);
router.put('/:id', verifyToken, c.replaceBook);
router.patch('/:id', verifyToken, c.updateStatus);
router.delete('/:id', verifyToken, requireRole('admin'), c.deleteBook);

module.exports = router;
