const express = require('express');
const router = express.Router();

const {
    getAllBooks,
    getBook,
    updateBook,
    addBook,
    deleteBook
} = require('../controllers/books.controller');

router.get('/', getAllBooks);
router.get('/:id', getBook);
router.post('/', addBook);
router.patch('/:id', updateBook);
router.delete('/:id', deleteBook);

module.exports = router;
