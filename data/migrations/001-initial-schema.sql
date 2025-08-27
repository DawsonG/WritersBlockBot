-- up
CREATE TABLE user_statistics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id VARCHAR(20) NOT NULL,
    word_count INTEGER,
    sprints TEXT
);

-- down
DROP TABLE user_statistics;
