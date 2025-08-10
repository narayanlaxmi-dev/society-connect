-- Society Management Database Setup
-- Database: society_db

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS society_db;
USE society_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(50) DEFAULT 'resident',
    is_approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Flats table
CREATE TABLE IF NOT EXISTS flats (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    number VARCHAR(50) NOT NULL UNIQUE,
    block VARCHAR(10) NOT NULL,
    floor INT NOT NULL,
    residents INT DEFAULT 0,
    size_sqft INT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Complaints table
CREATE TABLE IF NOT EXISTS complaints (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    subject VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'Pending',
    user_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Notices table
CREATE TABLE IF NOT EXISTS notices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Visitors table
CREATE TABLE IF NOT EXISTS visitors (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    purpose VARCHAR(255),
    entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    exit_time TIMESTAMP NULL,
    flat_number VARCHAR(50),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Maintenance Bills table
CREATE TABLE IF NOT EXISTS maintenance_bills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    flat_number VARCHAR(50) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    due_date DATE,
    paid_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    doc_type VARCHAR(100) NOT NULL,
    doc_number VARCHAR(100),
    file_path VARCHAR(500),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified BOOLEAN DEFAULT FALSE,
    verified_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Insert sample data

-- Sample Users
INSERT INTO users (name, email, password, phone, role) VALUES
('Admin User', 'admin@society.com', '$2a$10$BLRm4RBN1/p986eIFk/1/uSXIVWRd.0f7pbUlwI6M.Ifte5.v8Rne', '1234567890', 'admin'),
('John Resident', 'resident@society.com', '$2a$10$BLRm4RBN1/p986eIFk/1/uSXIVWRd.0f7pbUlwI6M.Ifte5.v8Rne', '9876543210', 'resident'),
('Security Guard', 'security@society.com', '$2a$10$BLRm4RBN1/p986eIFk/1/uSXIVWRd.0f7pbUlwI6M.Ifte5.v8Rne', '5555555555', 'security');

-- Sample Flats
INSERT INTO flats (number, block, floor, residents, size_sqft) VALUES
('A101', 'A', 1, 4, 1200),
('B202', 'B', 2, 3, 1000),
('C303', 'C', 3, 2, 800);

-- Sample Notices
INSERT INTO notices (title, content, created_by) VALUES
('Water Supply Maintenance', 'Water supply will be interrupted tomorrow from 10 AM to 2 PM for maintenance work.', 1),
('Society Meeting', 'Monthly society meeting scheduled for Sunday at 6 PM in the community hall.', 1);

-- Sample Complaints
INSERT INTO complaints (subject, description, status, user_id) VALUES
('Parking Issue', 'No parking space available in the basement', 'Pending', 2),
('Garbage Collection', 'Garbage not collected for 2 days', 'In Progress', 2);

-- Sample Visitors
INSERT INTO visitors (name, purpose, flat_number, phone) VALUES
('John Doe', 'Meeting with resident', 'A101', '1234567890'),
('Jane Smith', 'Delivery', 'B202', '9876543210');

-- Sample Maintenance Bills
INSERT INTO maintenance_bills (flat_number, amount, status, due_date) VALUES
('A101', 5000.00, 'Pending', DATE_ADD(CURDATE(), INTERVAL 30 DAY)),
('B202', 4500.00, 'Paid', CURDATE()),
('C303', 4800.00, 'Pending', DATE_ADD(CURDATE(), INTERVAL 15 DAY));

-- Show created tables
SHOW TABLES;

-- Show sample data
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Flats', COUNT(*) FROM flats
UNION ALL
SELECT 'Notices', COUNT(*) FROM notices
UNION ALL
SELECT 'Complaints', COUNT(*) FROM complaints
UNION ALL
SELECT 'Visitors', COUNT(*) FROM visitors
UNION ALL
SELECT 'Maintenance Bills', COUNT(*) FROM maintenance_bills;
