import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import ordersRoutes from './routes/orders.routes.js';
import productsRoutes from './routes/products.routes.js';
import { connectDB } from './config/connect-db.js';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.routes.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
connectDB();


app.use('/auth', authRoutes);
app.use('/orders', ordersRoutes);
app.use('/products', productsRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});