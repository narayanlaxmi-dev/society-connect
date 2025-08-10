# MySQL Database Setup for Society Management

## 🗄️ Database Information

- **Database Name:** `society_db`
- **Username:** `root`
- **Password:** password(empty - change as needed)
- **Port:** `3306`

## 📋 Prerequisites

1. **Install MySQL Server** (if not already installed)
2. **Start MySQL Service**
3. **Access MySQL Command Line**

## 🚀 Setup Instructions

### Step 1: Install MySQL (if not installed)

**Windows:**
```bash
# Download MySQL Installer from: https://dev.mysql.com/downloads/installer/
# Run the installer and follow the setup wizard
```

**Using Chocolatey:**
```bash
choco install mysql
```

### Step 2: Start MySQL Service

**Windows:**
```bash
# Start MySQL service
net start mysql

# Or through Services app
# Open Services → MySQL → Start
```

### Step 3: Access MySQL Command Line

```bash
# Connect to MySQL
mysql -u root -p

# If no password is set, just press Enter
```

### Step 4: Create Database and Tables

**Option A: Using the SQL Script**
```bash
# In MySQL command line
source path/to/your/project/backend/society_db_setup.sql;
```

**Option B: Manual Setup**
```sql
-- Create database
CREATE DATABASE IF NOT EXISTS society_db;
USE society_db;

-- Run the SQL commands from society_db_setup.sql
```

### Step 5: Verify Setup

```sql
-- Check if database exists
SHOW DATABASES;

-- Use the database
USE society_db;

-- Check tables
SHOW TABLES;

-- Check sample data
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Flats', COUNT(*) FROM flats
UNION ALL
SELECT 'Notices', COUNT(*) FROM notices;
```

## 🔧 Configuration

### Update application.properties

The file is already configured with:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/society_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=
```

### If you have a password:
```properties
spring.datasource.password=your_mysql_password
```

## 🎯 Database Schema

### Tables Created:

1. **users** - User accounts and authentication
2. **flats** - Apartment information
3. **complaints** - Resident complaints
4. **notices** - Society announcements
5. **visitors** - Visitor management
6. **maintenance_bills** - Billing system
7. **documents** - File uploads

### Sample Data Included:

- **3 Users:** admin, resident, security
- **3 Flats:** A101, B202, C303
- **2 Notices:** Water maintenance, Society meeting
- **2 Complaints:** Parking issue, Garbage collection
- **2 Visitors:** John Doe, Jane Smith
- **3 Maintenance Bills:** Various amounts and statuses

## 🔍 How to Check Data

### Using MySQL Command Line:
```sql
USE society_db;

-- Check users
SELECT * FROM users;

-- Check flats
SELECT * FROM flats;

-- Check notices
SELECT * FROM notices;

-- Check complaints
SELECT * FROM complaints;
```

### Using MySQL Workbench:
1. **Connect to:** `localhost:3306`
2. **Username:** `root`
3. **Database:** `society_db`
4. **Browse tables and data**

### Using API:
```bash
# Test API endpoints
curl http://localhost:8081/api/users
curl http://localhost:8081/api/flats
curl http://localhost:8081/api/notices
```

## 🚨 Troubleshooting

### Common Issues:

1. **Connection Refused:**
   - Make sure MySQL service is running
   - Check if port 3306 is available

2. **Access Denied:**
   - Verify username/password
   - Check if user has proper permissions

3. **Database Not Found:**
   - Run the SQL script to create database
   - Check if database name is correct

4. **Tables Not Created:**
   - Check if JPA is set to `create-drop`
   - Verify entity mappings

### Useful Commands:

```sql
-- Check MySQL version
SELECT VERSION();

-- Check current user
SELECT USER();

-- Check databases
SHOW DATABASES;

-- Check tables in society_db
USE society_db;
SHOW TABLES;

-- Check table structure
DESCRIBE users;
DESCRIBE flats;
```

## 🎉 Success Indicators

✅ **Database created:** `society_db`
✅ **Tables created:** 7 tables
✅ **Sample data inserted:** All tables have data
✅ **API working:** Backend connects to MySQL
✅ **Frontend working:** Can login and view data

## 📊 Data Verification

After setup, you should see:
- **3 users** in the users table
- **3 flats** in the flats table
- **2 notices** in the notices table
- **2 complaints** in the complaints table
- **2 visitors** in the visitors table
- **3 maintenance bills** in the maintenance_bills table

Your MySQL database is now ready! 🎉
