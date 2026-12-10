import { MongoClient } from "mongodb";

const DB_NAME = process.env.MONGODB_DB || "yt-plan";
const STATUS_COLLECTION = "topic_statuses";
const TOPICS_COLLECTION = "topics";

/**
 * The app's one MongoClient, shared by the topic routes and Better Auth.
 * Made without connecting, so it can be handed to Better Auth when the server
 * starts; the driver connects on first use.
 */
export function getMongoClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set.");
  }
  if (!globalThis._mongoClient) {
    globalThis._mongoClient = new MongoClient(uri);
  }
  return globalThis._mongoClient;
}

/** The app's database (MONGODB_DB, default yt-plan). */
export const getDb = () => getMongoClient().db(DB_NAME);

function getClientPromise() {
  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = getMongoClient().connect();
  }
  return globalThis._mongoClientPromise;
}

/**
 * Returns the MongoDB collection for topic statuses, ensuring the unique index exists.
 */
export async function getStatusCollection() {
  const client = await getClientPromise();
  const db = client.db(DB_NAME);
  const col = db.collection(STATUS_COLLECTION);

  if (!globalThis._ytPlanIndexReady) {
    await col.createIndex({ channel: 1, key: 1 }, { unique: true });
    globalThis._ytPlanIndexReady = true;
  }

  return col;
}

/**
 * Returns the MongoDB collection for all channel topics, ensuring indexes exist.
 */
export async function getTopicsCollection() {
  const client = await getClientPromise();
  const db = client.db(DB_NAME);
  const col = db.collection(TOPICS_COLLECTION);

  if (!globalThis._ytPlanTopicsIndexReady) {
    await Promise.all([
      col.createIndex({ channel: 1, key: 1 }, { unique: true }),
      col.createIndex({ channel: 1, isCustom: 1 }),
    ]);
    globalThis._ytPlanTopicsIndexReady = true;
  }

  return col;
}
