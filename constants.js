import dotenv from "dotenv"
dotenv.config()
const BASE_URL = process.env.BASE_URL
const API_KEY = process.env.API_KEY
const MODEL_NAME = process.env.MODEL_NAME
export {
    BASE_URL,
    API_KEY,
    MODEL_NAME,
}