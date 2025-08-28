import { Database } from "sqlite";
import { ISprint } from "./Sprint";

export interface IUserStatistic {
    id?: number; // undefined in create
    user_id: string;
    word_count: number;
    sprints: any;
}

export default class UserStatistic {
    private _stats: IUserStatistic;
    private _db: Database;

    constructor(stats: IUserStatistic, db: Database) {
        this._stats = stats;
        this._db = db;
    }

    // Factory. This is more of an Upsert since we assume users will usually
    // have statistics following them.
    static async create(user: IUserStatistic, db: Database) {
        const stats = await UserStatistic.getRecordByUserId(user.user_id, db);
        if (stats) {
            return new UserStatistic(stats, db);
        }

        const sql = 'INSERT INTO user_statistics (user_id, word_count, sprints) VALUES (?, ?, ?)';
        const result = await db.run(sql, [
            user.user_id,
            user.word_count,
            user.sprints,
        ]);

        if (result.lastID) {
            const createdStats = await UserStatistic.getRecordById(result.lastID, db);
            return new UserStatistic(createdStats!, db);
        } else {
            throw new Error('Failed to create UserStatistics');
        }
    }

    // public functions
    async addToWordCount(value: number) {
        const sql = 'UPDATE user_statistics SET word_count = ? WHERE id = ?';
        this._db.run(sql, [this._stats.word_count + value, this._stats.id]);
    }

    async joinSprint(sprint: ISprint) {
        const sprints = JSON.parse(this._stats.sprints) || [];
        sprints.push(sprint);

        const sql = 'UPDATE user_statistics SET sprints = ? WHERE id = ?';
        this._db.run(sql, [JSON.stringify(sprints), this._stats.id]);
    }

    // static methods
    static async getRecordById(id: number, db: Database): Promise<IUserStatistic | undefined> {
        const sql = 'SELECT * FROM user_statistics WHERE id = ?';
        const row = await db.get(sql, [id]);
        return row as IUserStatistic | undefined;
    }

    static async getRecordByUserId(userId: string, db: Database): Promise<IUserStatistic | undefined> {
        const sql = 'SELECT * FROM user_statistics WHERE user_id = ?';
        const row = await db.get(sql, [userId]);
        return row as IUserStatistic | undefined;
    }
}
