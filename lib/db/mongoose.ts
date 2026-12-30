/**
 * ফাইল: lib/db/mongoose.ts
 * বিবরণ: Mongoose ডাটাবেস সংযোগ ব্যবস্থাপনা (Connection Pooling এবং Caching সহ)।
 */
import mongoose from "mongoose";

// MONGODB_URI এনভায়রনমেন্ট ভেরিয়েবল connectMongo() এর ভেতরে চেক করা হবে
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __hopeMongoose: MongooseCache | undefined;
}

let cached = globalThis.__hopeMongoose;

if (!cached) {
  cached = globalThis.__hopeMongoose = { conn: null, promise: null };
}

/**
 * MongoDB কানেকশন তৈরি এবং ক্যাশ করার ফাংশন।
 * সার্ভারলেস এনভায়রনমেন্টে বারবার নতুন কানেকশন এড়াতে গ্লোবাল ক্যাশ ব্যবহার করা হয়।
 */
export async function connectMongo(): Promise<typeof mongoose> {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
  }

  const globalCache = globalThis.__hopeMongoose!;

  // যদি পূর্বের কানেকশন ক্যাশ করা থাকে তবে সেটাই রিটার্ন করবে
  if (globalCache.conn) {
    return globalCache.conn;
  }

  // যদি কানেকশন প্রমিস না থাকে, তবে নতুন কানেকশন ইনিশিয়ালাইজ করবে
  if (!globalCache.promise) {
    const opts = {
      maxPoolSize: 5, // সার্ভারলেস/ডেভ ইন্সট্যান্স বাজেট
      minPoolSize: 0, // অলস কানেকশন এড়ানো
      maxIdleTimeMS: 30000, // অলস সকেট প্রুন করা
      serverSelectionTimeoutMS: 5000, // দ্রুত ফেইল করা
      connectTimeoutMS: 5000, // TCP/TLS কানেকশন হ্যাং প্রতিরোধ
      socketTimeoutMS: 30000, // দীর্ঘস্থায়ী ঝুলে থাকা কুয়েরি টাইমআউট
      bufferCommands: false, // ডিসকানেক্টেড অবস্থায় সাইলেন্টলি কিউ না করা
    };

    globalCache.promise = mongoose.connect(process.env.MONGODB_URI as string, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  try {
    globalCache.conn = await globalCache.promise;
  } catch (e) {
    globalCache.promise = null;
    throw e;
  }

  return globalCache.conn;
}
