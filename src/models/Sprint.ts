import { Database } from "sqlite";

export type Status = 'open' | 'in_progress' | 'finished';

export interface ISprint {
    id?: number;
    guild_id: string;
    channel_id: string;
    status?: Status;
    duration: number; // duration in minutes
    start_time?: Date;
    end_time?: Date;
}

export default class Sprint {
    private _sprint: ISprint;
    private _db: Database;

    constructor(sprint: ISprint, db: Database) {
        this._sprint = sprint;
        this._db = db;
    }

    // Factory. Creates a new record and inserts it into the DB
    static async create(sprint: ISprint, db: Database) {
        // Insert into DB and create result
        const sql = 'INSERT INTO sprints (guild_id, channel_id, status, duration, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)';
        const result = await db.run(sql, [
            sprint.guild_id,
            sprint.channel_id,
            'open',
            sprint.duration,
            sprint.start_time,
            sprint.end_time
        ]);

        if (result.lastID) {
            const createdSprint = await Sprint.getSprintById(result.lastID, db);
            return new Sprint(createdSprint!, db);
        } else {
            throw new Error('Failed to create Sprint');
        }
    }

    async addParticipant() {
        const sql = 'UPDATE sprints SET (participants = ?) WHERE id = ?';

    }

    async startSprint() {
        this._updateStatus('in_progress');
    }

    async endSprint() {
        this._updateStatus('finished');
    }

    // Private methods
    private async _updateStoredData() {
        const sprint = await Sprint.getSprintById(this._sprint.id!, this._db);
        if (!sprint) {
            throw new Error('');
        }

        this._sprint = sprint;
    }

    private async _updateStatus(status: Status) {
        const sql = "UPDATE sprints SET status = ? WHERE id = ?";
        await this._db.run(sql, [status, this._sprint.id]);
        await this._updateStoredData();
    }

    // Raw data retrieval - statics
    static async getSprintById(id: number, db: Database): Promise<ISprint | undefined> {
        const sql = 'SELECT * FROM sprints WHERE id = ?';
        const row = await db.get(sql, [id]);
        return row as ISprint | undefined;
    }

    static async getSprintByChannelId(channel_id: string, db: Database, status?: Status): Promise<ISprint | undefined> {
        let sql = 'SELECT * FROM sprints WHERE channel_id = ?';
        const parameters = [channel_id];
        if (status) {
            sql += ' AND status = ?';
            parameters.push(status);
        }
        const row = await db.get(sql, parameters);
        return row as ISprint | undefined;
    }
}
