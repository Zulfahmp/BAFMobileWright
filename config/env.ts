import dotenv from 'dotenv';

dotenv.config()

export const env = {
    No_HP: process.env.NOHP || '089536389914',
    Password: process.env.PASSWORD || 'Bussan@100'
}