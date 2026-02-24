import * as db from "../db.js";
import redisClient from "../config/redisClient.js";

const CACHE_KEY = "clints";


// ================= GET ALL CLIENTS =================
export const getclint = async () => {
    try {
        // 1. Check Redis cache first
        const cachedData = await redisClient.get(CACHE_KEY);

        if (cachedData) {
            console.log("⚡ Data from Redis");
            return JSON.parse(cachedData);
        }

        // 2. If not in cache, fetch from DB
        console.log("🐢 Data from PostgreSQL");
        const clintsData = await db.query("SELECT * FROM post ORDER BY id DESC");

        // 3. Store in Redis cache (expire in 60 sec)
        await redisClient.set(
            CACHE_KEY,
            JSON.stringify(clintsData.rows),
            { EX: 60 }
        );

        return clintsData.rows;

    } catch (error) {
        console.error("Database error:", error);
        throw error;
    }
};


// ================= DELETE CLIENT =================
export const deleteClint = async (id) => {
    try {
        const query = "DELETE FROM post WHERE id = $1 RETURNING *";
        const result = await db.query(query, [id]);

        // ❗ Invalidate cache
        await redisClient.del(CACHE_KEY);

        console.log("🗑 Cache cleared after DELETE");

        return result.rows[0];

    } catch (error) {
        console.error("Database delete error:", error);
        throw error;
    }
};


// ================= CREATE CLIENT =================
export const createClint = async ({ name, email, job, rate, isactive }) => {
    try {
        const query = `
            INSERT INTO post (name, email, job, rate, "isactive")
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        `;

        const values = [
            name,
            email,
            job,
            rate,
            isactive ?? false
        ];

        const result = await db.query(query, values);

        // ❗ Invalidate cache
        await redisClient.del(CACHE_KEY);

        console.log("🆕 Cache cleared after CREATE");

        return result.rows[0];

    } catch (error) {
        console.error("Database create error:", error);
        throw error;
    }
};


// ================= UPDATE CLIENT =================
export const updateClient = async (id, data) => {
    try {
        const { name, email, job, rate, isactive } = data;

        const query = `
            UPDATE post
            SET name = $1,
                email = $2,
                job = $3,
                rate = $4,
                isactive = $5
            WHERE id = $6
            RETURNING *
        `;

        const values = [name, email, job, rate, isactive, id];

        const result = await db.query(query, values);

        // ❗ Invalidate cache
        await redisClient.del(CACHE_KEY);

        console.log("✏ Cache cleared after UPDATE");

        return result.rows[0];

    } catch (error) {
        console.error("Database update error:", error);
        throw error;
    }
};


// ================= UPDATE STATUS =================
export const updateStatus = async (id, isactive) => {
    try {
        const query = `
            UPDATE post
            SET "isactive" = $1
            WHERE id = $2
            RETURNING *
        `;

        const result = await db.query(query, [isactive, id]);

        // ❗ Invalidate cache
        await redisClient.del(CACHE_KEY);

        console.log("🔄 Cache cleared after STATUS UPDATE");

        return result.rows[0];

    } catch (error) {
        console.error("Database status update error:", error);
        throw error;
    }
};


// ================= SEARCH CLIENT =================
export const searchClints = async (searchTerm) => {
    try {
        const query = `
            SELECT * FROM post
            WHERE name ILIKE $1
            OR email ILIKE $1
            OR job ILIKE $1
            ORDER BY id DESC
        `;

        const values = [`%${searchTerm}%`];

        const result = await db.query(query, values);

        return result.rows;

    } catch (error) {
        console.error("Search error:", error);
        throw error;
    }
};