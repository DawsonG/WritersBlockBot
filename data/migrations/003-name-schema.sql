-- up
CREATE TABLE names (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    origin VARCHAR(255),
    description TEXT
);

-- down
DROP TABLE names;