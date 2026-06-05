const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const MONGO_URI = process.env.MONGO_URI || '';
        if (!MONGO_URI) {
            throw new Error('MONGO URI not found from env');
        }
        const conn = await mongoose.connect(MONGO_URI);
        if (!conn) {
            throw new Error('Something failed while connecting Mongo URI');
        }
        console.log('MongoDB connected!');
    } catch (err) {
        console.error('Something went wrong while connecting DB: ', err);
        process.exit(1);
    }
};

module.exports = connectDB;
