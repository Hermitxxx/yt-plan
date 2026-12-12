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
    // Serverless friendly: a small pool per instance, idle connections closed after a minute
    globalThis._mongoClient = new MongoClient(uri, { maxPoolSize: 10, minPoolSize: 0, maxIdleTimeMS: 60000 });
  }
  return globalThis._mongoClient;
}

/**
 * Connects the shared client, and reconnects it when an earlier attempt failed.
 * When a first connection fails (a slow cold start on Vercel, Atlas refusing the
 * address), the driver closes the client's topology but keeps it, so every later
 * query on that server instance answers "Topology is closed". Calling connect()
 * again builds a fresh topology, so the next request works instead.
 */
export async function ensureMongo() {
  const client = getMongoClient();
  const topology = client.topology;
  if (topology && !topology.isConnected()) globalThis._mongoClientPromise = null;
  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = client.connect().catch((err) => {
      globalThis._mongoClientPromise = null; // let the next request try again
      throw err;
    });
  }
  return globalThis._mongoClientPromise;
}

const getClientPromise = ensureMongo;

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
      // custom topics newest first: the statuses route reads its version from this index
      col.createIndex({ channel: 1, isCustom: 1, updatedAt: -1 }),
    ]);
    globalThis._ytPlanTopicsIndexReady = true;
  }

  return col;
}
