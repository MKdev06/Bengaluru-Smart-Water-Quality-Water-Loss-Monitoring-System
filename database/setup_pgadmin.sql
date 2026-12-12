-- ===================================================================
-- Bharat Water Quality (BWQ) - PostgreSQL & pgAdmin Setup Script
-- ===================================================================

-- Step 1: Run this query in pgAdmin 4 Query Tool to create the database:
CREATE DATABASE water_monitoring_db;

-- Step 2: Spring Boot application chalane par Hibernate 'ddl-auto=update'
-- automatically saari tables create kar dega aur 'DataSeeder' initial demo data insert kar dega.

-- Step 3: pgAdmin me data verify karne ke liye queries:
-- SELECT * FROM users;
-- SELECT * FROM complaints ORDER BY created_at DESC;
-- SELECT * FROM status_updates ORDER BY updated_at DESC;
