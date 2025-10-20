-- Create user
CREATE USER IF NOT EXISTS ''@'localhost' IDENTIFIED BY '';

-- Grant privileges
GRANT SELECT, INSERT, UPDATE, DELETE ON flyershockeyteam.* TO ''@'localhost';

-- update privileges
FLUSH PRIVILEGES;