const mongoose = require('mongoose');
const Book = require('../models/books.model');

const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find();
        return res.status(200).json({
            message: books.length
                ? 'Books fetched successfully'
                : 'No books found in the database',
            data: books
        });
    } catch (err) {
        if (process.env.NODE_ENV === 'development') {
            console.error('Error while fetching all books: ', err);
        }
        return res.status(500).json({
            message: 'Something went wrong while fetching all the books'
        });
    }
};

const getBook = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid book id'
            });
        }

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                message: "Book with the provided Id doesn't exists"
            });
        }

        return res.status(200).json({
            message: 'Book fetched successfully',
            data: book
        });
    } catch (err) {
        if (process.env.NODE_ENV === 'development') {
            console.error('Error while fetching a particular book', err);
        }
        return res.status(500).json({
            message: 'Something went wrong while fetching the given book'
        });
    }
};

const addBook = async (req, res) => {
    try {
        const { title, year, author } = req.body;

        if (title === undefined || year === undefined || author === undefined) {
            return res.status(400).json({
                message: 'All the fields are required'
            });
        }

        const newBook = await Book.create({
            title,
            year,
            author
        });

        return res.status(201).json({
            message: 'Book added successfully',
            data: newBook
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Book already exists'
            });
        }
        if (process.env.NODE_ENV === 'development') {
            console.error('Something went wrong while adding new book', err);
        }
        return res.status(500).json({
            message: 'Something went wrong while adding new book'
        });
    }
};

const updateBook = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid book id'
            });
        }

        const { title, year, author } = req.body;
        if (title === undefined && year === undefined && author === undefined) {
            return res.status(400).json({
                message: 'Minimum 1 field is required to update the book'
            });
        }

        const updateFields = {};

        if (title !== undefined) updateFields.title = title;
        if (year !== undefined) updateFields.year = year;
        if (author !== undefined) updateFields.author = author;
        const updatedBook = await Book.findByIdAndUpdate(
            id,
            {
                $set: updateFields
            },
            {
                runValidators: true,
                new: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book with the provided id doesn't exist"
            });
        }

        return res.status(200).json({
            message: 'Book updated successfully',
            data: updatedBook
        });
    } catch (err) {
        if (process.env.NODE_ENV === 'development') {
            console.error('Error while updating the book', err);
        }
        return res.status(500).json({
            message: 'Something went wrong while updating the book'
        });
    }
};

const deleteBook = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid book id'
            });
        }

        const response = await Book.findByIdAndDelete(id);

        if (!response) {
            return res.status(404).json({
                message: "Book with the provided id doesn't exist"
            });
        }

        return res.status(200).json({
            message: 'Book deleted successfully'
        });
    } catch (err) {
        if (process.env.NODE_ENV === 'development') {
            console.error('Error while deleting the book', err);
        }
        return res.status(500).json({
            message: 'Something went wrong while deleting the book'
        });
    }
};

module.exports = {
    getAllBooks,
    getBook,
    addBook,
    updateBook,
    deleteBook
};
