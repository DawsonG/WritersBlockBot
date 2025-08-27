-- up
CREATE TABLE sprints (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    guild_id VARCHAR(20) NOT NULL,
    channel_id VARCHAR(20) NOT NULL,
    status VARCHAR(25),
    participants TEXT,
    duration INTEGER,
    start_time DATETIME,
    end_time DATETIME
);

-- down
DROP TABLE sprints;