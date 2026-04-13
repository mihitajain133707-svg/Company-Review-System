import mongoose from "mongoose";

const cached = globalThis._mongoose || { conn: null, promise: null };

globalThis._mongoose = cached;

export async function initDb(uri) {
  if (!uri) {
    throw new Error("MONGO_URI is not set");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
