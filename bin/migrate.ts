import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const DATABASE_PATH: string = './data/database.db';
const MIGRATIONS_PATH: string = './data/migrations';

(async function() {
    console.log(`-------------------------------------------------`);
    console.log(`> DB - ${DATABASE_PATH}`);
    console.log(`> Migrations - ${MIGRATIONS_PATH}`);
    console.log(`-------------------------------------------------`);

    // Creates the database if it doesn't exist, open it otherwise
    const db = await open({
        filename: DATABASE_PATH,
        driver: sqlite3.Database
    });

    // check for a migrations table
    await db.migrate({ migrationsPath: MIGRATIONS_PATH });

    console.log('Migration Complete');
})();