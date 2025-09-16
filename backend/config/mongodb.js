//  here we setup the database to set up the data base we use the mongodb atlas
import mongoose from "mongoose";

const connectDB = async () =>{
    mongoose.connection.on('connected', () => console.log("Database connected"))
    await mongoose.connect(`${process.env.MONGODB_URI}/appointment`)
}
export default connectDB;
