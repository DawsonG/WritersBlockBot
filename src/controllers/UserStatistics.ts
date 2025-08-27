import { Database } from "sqlite";

export interface UserStatistics {
    id?: number; // undefined in create
    user_id: string;
    word_count: number;
    sprints: any;
}

class UserStatisticsController {
    constructor(private db: Database) {}

    async createRecord(stats: UserStatistics): Promise<UserStatistics> {
        const sql = 'INSERT INTO user_statistics (user_id, word_count, sprints) VALUES (?, ?, "")';
        const result = await this.db.run(sql, [stats.user_id, 0]);

        if (result.lastID) {
            const createdTask = await this.getRecordById(result.lastID);
            return createdTask!;
        } else {
            throw new Error('Failed to create UserStatistics');
        }
    }

    async getRecordById(id: number): Promise<UserStatistics | undefined> {
        const sql = 'SELECT * FROM user_statistics WHERE id = ?';
        const row = await this.db.get(sql, [id]);
        return row as UserStatistics | undefined;
    }

    async getRecordByUserSnowflake(snowflake: string): Promise<UserStatistics | undefined> {
        const sql = 'SELECT * FROM user_statistics WHERE user_id = ?';
        const row = await this.db.get(sql, [snowflake]);
        return row as UserStatistics | undefined;
    }

    async upsertRecord(stats: UserStatistics): Promise<UserStatistics> {
        const record = await this.getRecordByUserSnowflake(stats.user_id);
        if (!record) {
            return this.createRecord(stats);
        } else {
            return record;
        }
    }
}

export default UserStatisticsController;