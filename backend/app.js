const express = require('express');
const path = require('path');

const errorHandler = require('./helpers/error-handler');
const authGuard = require('./guards/auth.guard');
const authRoutes = require('./routes/auth.route');

const userRoutes = require('./routes/user.route');
const categoryRoutes = require('./routes/category.route');
const customerRoutes = require('./routes/customer.route');
const supplierRoutes = require('./routes/supplier.route');
const uploadRoutes = require('./routes/upload.route');
const productRoute = require('./routes/product.route');
const purchaseRouter = require("./routes/purchase.route")
const saleRouter = require("./routes/sale.route")
const reportRouter = require("./routes/report.route")
const app = express();
const qs = require('qs');
const morgan = require("morgan")
const cookieParser = require('cookie-parser');
const { default: helmet } = require("helmet")
const { default: rateLimit } = require("express-rate-limit")
const cors = require('cors')


const allowedOrigins = [
    process.env.LOCAL_DOMAIN,
    process.env.CLIENT_DOMAIN,
    process.env.DEMO_CLIENT_DOMAIN,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
].filter(Boolean);


app.use(cors({
    origin: (origin, callback) => {
        console.log('origin:',origin)
        if(!origin || allowedOrigins.includes(origin)){
            callback(null, true)
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Set-Cookie', 'Authorization']
}))


app.set('query parser', (queryString) => {
    return qs.parse(queryString, {
        decoder: (value) => {
            const num = Number(value);
            return isNaN(num) ? value : num;
        }
    });
})
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 1000,
    message: {
        success: false,
        error: 'Too many requests from this IP, please try again!'
    }
})
app.use(limiter)
app.use(helmet({crossOriginResourcePolicy: false}))
app.use(morgan( process.env.NODE_ENV === "production" ? 'combined' : 'dev'))
app.use(cookieParser());
app.use(express.json());
app.use('/upload', express.static(path.join(__dirname, 'upload')));
// Serve uploaded images publicly at /uploads
app.use('/api/auth', authRoutes);
app.use('/api/users', authGuard, userRoutes);
app.use('/api/categories', authGuard, categoryRoutes);
app.use('/api/customers', authGuard, customerRoutes);
app.use('/api/suppliers', authGuard, supplierRoutes);
app.use('/api/upload', authGuard, uploadRoutes)
app.use('/api/products', authGuard, productRoute)
app.use('/api/purchase', authGuard, purchaseRouter)
app.use('/api/sale', authGuard, saleRouter)
app.use("/api/report", authGuard, reportRouter)



app.use(errorHandler);
module.exports = app;