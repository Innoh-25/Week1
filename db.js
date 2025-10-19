const mongoose = require('mongoose');
require('dotenv').config();

//connect db
const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGOURI);
        console.log("Successfully connected to MongoDB...great work!");
    } catch (error) {
        console.error("Oops, an error occured: ", error.message)
    }
}

module.exports = {connectDB,mongoose}