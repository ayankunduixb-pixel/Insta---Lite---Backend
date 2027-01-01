import express from "express"
import morgan from "morgan"
import cookieParser from "cookie-parser"
import router from "./routes/index.route.js";


const app = express();

// MiddleWares
app.use(morgan('dev'))
app.use(express.json())
app.use(cookieParser())
app.use(express.static('public'))

// Routes
app.use('/api',router)

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || (err.name === 'MulterError' || err.name === 'ValidationError' ? 400 : 500);
    res.status(status).json({
        message: err.message || 'Internal Server Error'
    });
});

export default app