const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    const primaryUrl = process.env.MONGO_URL;
    const fallbackUrl = process.env.MONGO_URL_FALLBACK || 'mongodb://127.0.0.1:27017/fullstack_project';

    if (!primaryUrl) {
        throw new Error('MONGO_URL is not defined in the environment.');
    }

    try {
        await mongoose.connect(primaryUrl);
        console.log('MongoDB connected to primary URL');
        return;
    } catch (error) {
        console.error('Primary MongoDB connection error:', error.message);

        if (fallbackUrl) {
            console.warn('Attempting MongoDB fallback at', fallbackUrl);
            try {
                await mongoose.connect(fallbackUrl);
                console.log('MongoDB connected to fallback URL');
                return;
            } catch (fallbackError) {
                console.error('Fallback MongoDB connection error:', fallbackError.message);
            }
        }

        throw new Error(`Primary connection failed: ${error.message}${fallbackUrl ? `; fallback also failed.` : ''}`);
    }
};

module.exports = connectDB;