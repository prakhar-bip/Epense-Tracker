const mg = require("mongoose")
const connectDB = async ()=> {
    try{
        await mg.connect(process.env.MONGO_URI,{})
        console.log("MongoDB connected")
    } catch (err) {
        console.log("Error occured during connecting mongoDB" , err)
        process.exit(1)
    }
}

module.exports = connectDB;