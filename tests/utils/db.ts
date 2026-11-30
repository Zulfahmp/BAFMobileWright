import { Pool } from "pg";

const pool = new Pool({
    host: '172.16.7.85',
    port: 5444,
    user: 'dev',
    password: 'Bussan10',
    database: 'baf_user_management',
    max: 1,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
})

export async function queryDB(sql: string, params: any[] = []){
    const result = await pool.query(sql, params);
    return result.rows
}

export async function closeDB(){
    await pool.end()
}