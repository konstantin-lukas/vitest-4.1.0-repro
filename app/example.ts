import { Pool } from "pg";

export function createDBConnection() {
    const pool = new Pool({
        host: "postgres",
        database: "grizzl",
        user: "admin",
        password: "admin",
        ssl: false,
        max: 1,
    });

    return { pool };
}
