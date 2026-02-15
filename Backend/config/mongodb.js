import mongoose from "mongoose";

const connectDB = async () => {

    // mongoose.connection.on('connected',() => {
    //     console.log("DB Connected");
    // })

    await mongoose.connect(`mongodb://db:27017/Ecommerce`).then(()=>console.log("database connected"))

}

export default connectDB;