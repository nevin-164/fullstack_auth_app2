require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

connectDB()
    .then(() => {
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Failed to start server due to MongoDB connection error:', error.message);
        process.exit(1);
    });