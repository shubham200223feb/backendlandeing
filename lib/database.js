import mongoose from "mongoose"
const database = async()=>{
    try {

    const data = await mongoose.connect(process.env.URL)

    console.log(`MongoDB Connected: ${data.connection.host}`)

  } catch (error) {

    console.log("Database connection error:", error.message)

    process.exit(1)

  }}
export default database;