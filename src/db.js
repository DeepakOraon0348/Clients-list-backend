import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

if (!process.env.DATABASE_URL) {
  console.error("❌ DATABASE_URL is missing in .env");
  process.exit(1);
}

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

db.on("connect", () => {
  console.log("✅ Neon Database connected");
});

db.on("error", (err) => {
  console.error("❌ Neon Database error:", err.message);
});

export const query = (text, params) => db.query(text, params);

export default db;