import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/restaurants';
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*';
const NODE_ENV = process.env.NODE_ENV || 'development';

export default {
    PORT,
    MONGO_URI,
    ALLOWED_ORIGINS,
    NODE_ENV,
};
