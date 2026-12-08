import mongoose from "mongoose"
import config from "../config/env.config.js"

export async function connectDB():Promise<void | never>{
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log(" Database connected successfully.")
    } catch (error) {
      console.log("Failed to connect to the database", error)
      process.exit(1)
    }
}