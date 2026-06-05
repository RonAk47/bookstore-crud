const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Book title is required'],
            trim: true,
            maxLength: [100, 'Book title cannot be more than 100 characters'],
            unique: true
        },
        author: {
            type: String,
            required: [true, 'Author name is required'],
            trim: true
        },
        year: {
            type: Number,
            required: [true, 'Publication year is required'],
            min: [1000, 'Year value must be atleast more than 1000'],
            max: [
                new Date().getFullYear(),
                'Publication year cannot be in the future'
            ]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('book', bookSchema);
