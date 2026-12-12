
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI?.trim();

    if (!mongoUri) {
      throw new Error("MONGO_URI is missing from .env file");
    }

    if (!/^mongodb(?:\+srv)?:\/\//i.test(mongoUri)) {
      throw new Error("MONGO_URI must start with mongodb:// or mongodb+srv://");
    }

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
      family: 4,
    });

    console.log("MongoDB connected successfully");
  } catch (error) {
    let message = error.message;
    const connectionError = error.cause || error;

    if (
      connectionError.name === "MongoServerSelectionError" ||
      connectionError.name === "MongooseServerSelectionError" ||
      connectionError.constructor?.name === "MongooseServerSelectionError" ||
      /could not connect|whitelist|server selection/i.test(connectionError.message)
    ) {
      message =
        "Could not reach MongoDB. Check the Atlas cluster status, database credentials, and network access/IP allowlist.";
    } else if (connectionError.name === "MongoServerError" && connectionError.code === 18) {
      message = "MongoDB authentication failed. Check MONGO_URI username and password.";
    }

    throw new Error(message, { cause: error });
  }
};

module.exports = connectDB;
