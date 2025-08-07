// // lib/dbConnect.js
// import mongoose from "mongoose";

// const MONGODB_URI = process.env.MONGODB_URI;

// if (!MONGODB_URI) {
//   throw new Error("Please define the MONGODB_URI environment variable");
// }

// let cached = global.mongoose || { conn: null, promise: null };

// export async function dbConnect() {
//   if (cached.conn) return cached.conn;

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(MONGODB_URI, {
//       bufferCommands: false,
//     }).then((mongoose) => mongoose);
//   }

//   cached.conn = await cached.promise;
//   global.mongoose = cached;
//   return cached.conn;
// }


// lib/dbConnect.js
import mongoose from "mongoose";

export async function dbConnect(uri) {
  if (!uri) {
    throw new Error("Please provide the MongoDB URI to dbConnect()");
  }

  if (mongoose.connection.readyState >= 1) {
    return;
  }

  return mongoose.connect(uri);
}
