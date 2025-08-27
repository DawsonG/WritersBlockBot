import { Database } from "sqlite";

export type Status = 'open' | 'in_progress' | 'finished';

export interface Sprint {
    id?: number;
    guild_id: string;
    channel_id: string;
    status?: Status;
    duration: number; // duration in minutes
    start_time?: Date;
    end_time?: Date;
}

class SprintsController {
    constructor(private db: Database) {}

    async createSprint(sprint: Sprint) {
        const sql = 'INSERT INTO sprints (guild_id, channel_id, status, duration, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)';
        const result = await this.db.run(sql, [
            sprint.guild_id,
            sprint.channel_id,
            'open',
            sprint.duration,
            sprint.start_time,
            sprint.end_time
        ]);

        if (result.lastID) {
            const createdTask = await this.getSprintById(result.lastID);
            return createdTask!;
        } else {
            throw new Error('Failed to create UserStatistics');
        }
    }

    async getSprintById(id: number): Promise<Sprint | undefined> {
        const sql = 'SELECT * FROM sprints WHERE id = ?';
        const row = await this.db.get(sql, [id]);
        return row as Sprint | undefined;
    }

    async getSprintByChannelId(channel_id: string, status?: Status): Promise<Sprint | undefined> {
        const parameters = [channel_id];
        let sql = 'SELECT * FROM sprints WHERE channel_id = ?';
        if (status) {
            sql += ' AND status = ?';
            parameters.push(status);
        }
        const row = await this.db.get(sql, parameters);
        return row as Sprint | undefined;
    }
}

export default SprintsController;