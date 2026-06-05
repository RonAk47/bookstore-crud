require('dotenv').config();
const connectDB = require('./db/index');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

(async function () {
    try {
        await connectDB();
    } catch (err) {
        console.error('Failed to connect database', err);
        process.exit(1);
    }
})();

//Import routes
const bookRouter = require('./routes/books.route');

app.use('/api/books', bookRouter);

app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`);
});
