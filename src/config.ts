import * as dotenv from 'dotenv';
dotenv.config();

export const config = {
    port: process.env.PORT || 3000,
    airqApiKey: process.env.IQAIR_API_KEY,
    dataBaseURL: process.env.DATABASE_URL,
    redisURL: process.env.REDIS_URL,
    redisDB: process.env.REDIS_DB || 0,
    airqURL: process.env.NEARSET_CITY_URL,
    cron: {
        schedule: process.env.JOB_SCHEDULE || '* * * * *',
        lat: process.env.JOB_LAT || 48.8566,
        long: process.env.JOB_LONG || 2.3522
    }
}