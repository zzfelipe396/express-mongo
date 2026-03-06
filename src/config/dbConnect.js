import mongoose, { mongo } from "mongoose";

async function dbConnectMongoose() {
    mongoose.connect(process.env.MONGOOSE_CONNECT)
    return mongoose.connection;
};

export default dbConnectMongoose;