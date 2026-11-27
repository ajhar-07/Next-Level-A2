import express, { type Application } from "express"
import cors from "cors"
import { authRouter } from "./modules/auth/auth.route";
const app:Application=express()
app.use(express.json())
app.use(express.text())
app.use(express.urlencoded({ extended: true }));
app.use(express.raw());

const corsOptions = {
  origin:['http://localhost:3000'],
  optionsSuccessStatus: 200 
}

app.use(cors(corsOptions))
app.use('/api/v1/auth',authRouter)
export default app