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

export default app