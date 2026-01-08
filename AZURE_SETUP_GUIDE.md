# Azure SQL Database Setup Guide for FinWise

## Overview
This guide will help you set up Azure SQL Database and configure the backend API to connect to it.

---

## 📋 Database Schema Requirements

Based on the backend code analysis, you need **3 tables**:

### 1. **budgets** Table
```sql
CREATE TABLE budgets (
  id INT IDENTITY(1,1) PRIMARY KEY,
  category NVARCHAR(50) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  createdAt DATETIME2 DEFAULT GETDATE(),
  updatedAt DATETIME2 DEFAULT GETDATE()
);
```

### 2. **expenses** Table
```sql
CREATE TABLE expenses (
  id INT IDENTITY(1,1) PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  category NVARCHAR(50) NOT NULL,
  description NVARCHAR(255),
  date DATE NOT NULL,
  paymentMethod NVARCHAR(50) NOT NULL,
  createdAt DATETIME2 DEFAULT GETDATE(),
  updatedAt DATETIME2 DEFAULT GETDATE()
);
```

### 3. **categories** Table
```sql
CREATE TABLE categories (
  id INT IDENTITY(1,1) PRIMARY KEY,
  name NVARCHAR(50) NOT NULL UNIQUE,
  color NVARCHAR(7) DEFAULT '#6366f1',
  icon NVARCHAR(50) DEFAULT 'category',
  createdAt DATETIME2 DEFAULT GETDATE(),
  updatedAt DATETIME2 DEFAULT GETDATE()
);
```

---

## 🚀 Step-by-Step Azure Setup

### Step 1: Create Azure SQL Database

1. **Login to Azure Portal**
   - Go to https://portal.azure.com
   - Sign in with your account

2. **Create SQL Database**
   - Click "Create a resource"
   - Search for "SQL Database"
   - Click "Create"

3. **Configure Database Settings**
   ```
   Subscription: [Your subscription]
   Resource Group: Create new → "finwise-rg"
   Database Name: "pocketbudgetdb"
   Server: Create new
   ```

4. **Create SQL Server**
   ```
   Server name: "finwise-server" (must be globally unique)
   Location: [Choose nearest region, e.g., "East US"]
   Authentication method: "Use SQL authentication"
   Server admin login: "CloudSA0477a8b8" (or your choice)
   Password: "Password@123" (use strong password)
   ```

5. **Compute + Storage**
   ```
   Service tier: Basic (5 DTU, 2GB storage) - for development
   Or: Standard S0 (10 DTU) - for better performance
   ```

6. **Networking**
   ```
   Connectivity method: Public endpoint
   Firewall rules:
   - ✅ Allow Azure services and resources to access this server
   - ✅ Add current client IP address
   ```

7. **Review + Create**
   - Review settings
   - Click "Create"
   - Wait 2-5 minutes for deployment

---

### Step 2: Configure Firewall Rules

1. Go to your SQL Server resource
2. Click "Networking" in left menu
3. Under "Firewall rules":
   - Add your development machine IP
   - Add rule: `0.0.0.0 - 255.255.255.255` (for testing only - remove in production!)
4. Click "Save"

---

### Step 3: Get Connection Details

From Azure Portal, navigate to your SQL Database and note:

```
Server name: finwise-server.database.windows.net
Database name: pocketbudgetdb
Admin login: CloudSA0477a8b8
Password: [your password]
Port: 1433
```

---

### Step 4: Update Backend .env File

Update `/backend-api/.env`:

```env
PORT=3000
DB_SERVER=finwise-server.database.windows.net
DB_DATABASE=pocketbudgetdb
DB_USER=CloudSA0477a8b8
DB_PASSWORD=Password@123
```

⚠️ **Important**: Replace with your actual values from Step 3

---

### Step 5: Create Database Tables

**Option A: Using Azure Query Editor (Recommended for beginners)**

1. In Azure Portal, go to your SQL Database
2. Click "Query editor (preview)" in left menu
3. Login with SQL authentication
4. Copy and paste the setup script below
5. Click "Run"

**Option B: Using the Setup Script**

```bash
cd backend-api
npm install
npm run build
node dist/setupDatabase.js
```

---

## 📝 Complete Database Setup Script

Run this SQL script in Azure Query Editor:

```sql
-- Drop existing tables if they exist
IF OBJECT_ID('expenses', 'U') IS NOT NULL DROP TABLE expenses;
IF OBJECT_ID('budgets', 'U') IS NOT NULL DROP TABLE budgets;
IF OBJECT_ID('categories', 'U') IS NOT NULL DROP TABLE categories;

-- Create categories table
CREATE TABLE categories (
  id INT IDENTITY(1,1) PRIMARY KEY,
  name NVARCHAR(50) NOT NULL UNIQUE,
  color NVARCHAR(7) DEFAULT '#6366f1',
  icon NVARCHAR(50) DEFAULT 'category',
  createdAt DATETIME2 DEFAULT GETDATE(),
  updatedAt DATETIME2 DEFAULT GETDATE()
);

-- Create budgets table
CREATE TABLE budgets (
  id INT IDENTITY(1,1) PRIMARY KEY,
  category NVARCHAR(50) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  createdAt DATETIME2 DEFAULT GETDATE(),
  updatedAt DATETIME2 DEFAULT GETDATE()
);

-- Create expenses table
CREATE TABLE expenses (
  id INT IDENTITY(1,1) PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  category NVARCHAR(50) NOT NULL,
  description NVARCHAR(255),
  date DATE NOT NULL,
  paymentMethod NVARCHAR(50) NOT NULL,
  createdAt DATETIME2 DEFAULT GETDATE(),
  updatedAt DATETIME2 DEFAULT GETDATE()
);

-- Insert sample categories
INSERT INTO categories (name, color) VALUES 
  ('food', '#EF4444'),
  ('groceries', '#EC4899'),
  ('transportation', '#F97316'),
  ('entertainment', '#EAB308'),
  ('utilities', '#06B6D4'),
  ('shopping', '#22C55E'),
  ('healthcare', '#3B82F6'),
  ('education', '#6366F1'),
  ('travel', '#8B5CF6'),
  ('housing', '#F59E0B'),
  ('insurance', '#84CC16'),
  ('miscellaneous', '#6B7280');

-- Insert sample budgets (December 2025)
INSERT INTO budgets (category, amount, startDate, endDate) VALUES 
  ('groceries', 500.00, '2025-12-01', '2025-12-31'),
  ('transportation', 200.00, '2025-12-01', '2025-12-31'),
  ('entertainment', 150.00, '2025-12-01', '2025-12-31'),
  ('food', 300.00, '2025-12-01', '2025-12-31'),
  ('utilities', 250.00, '2025-12-01', '2025-12-31');

-- Insert sample expenses (December 2025)
INSERT INTO expenses (amount, category, description, date, paymentMethod) VALUES 
  (45.50, 'groceries', 'Weekly grocery shopping', '2025-12-01', 'credit_card'),
  (12.00, 'transportation', 'Bus fare', '2025-12-02', 'cash'),
  (25.00, 'food', 'Lunch at restaurant', '2025-12-02', 'debit_card'),
  (85.00, 'groceries', 'Costco bulk shopping', '2025-12-03', 'credit_card'),
  (30.00, 'entertainment', 'Movie tickets', '2025-12-03', 'credit_card'),
  (15.00, 'transportation', 'Uber ride', '2025-12-04', 'digital_wallet'),
  (120.00, 'utilities', 'Electric bill', '2025-12-04', 'bank_transfer'),
  (55.00, 'groceries', 'Fresh produce market', '2025-12-05', 'cash'),
  (40.00, 'food', 'Dinner with friends', '2025-12-05', 'credit_card'),
  (18.00, 'transportation', 'Gas station', '2025-12-06', 'debit_card');

-- Verify data
SELECT 'Budgets' as TableName, COUNT(*) as RecordCount FROM budgets
UNION ALL
SELECT 'Expenses', COUNT(*) FROM expenses
UNION ALL
SELECT 'Categories', COUNT(*) FROM categories;
```

---

## 🧪 Step 6: Test Database Connection

### Test from Backend

1. Start the backend server:
```bash
cd backend-api
npm run dev
```

2. Test the health endpoint:
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "healthy",
  "message": "API server is running and database is connected",
  "timestamp": "2025-12-06T..."
}
```

### Test API Endpoints

```bash
# Get all budgets
curl http://localhost:3000/api/budgets

# Get budget progress
curl http://localhost:3000/api/budgets/progress

# Get all expenses
curl http://localhost:3000/api/expenses

# Get expense statistics
curl http://localhost:3000/api/expenses/stats
```

---

## 📱 Step 7: Configure React Native App

The app should already be configured to use the backend API. Verify these files:

### Check API Configuration

**File**: `src/config/environment.ts`

Should have localhost/10.0.2.2 configuration for development.

### Start the App

```bash
# Install dependencies
npm install

# Start Metro bundler
npm start

# Run on Android
npm run android

# Or iOS
npm run ios
```

---

## 🔍 API Endpoints Reference

### Budgets
- `GET /api/budgets` - Get all budgets
- `GET /api/budgets/progress` - Get budget progress with spent amounts
- `GET /api/budgets/:id` - Get budget by ID
- `POST /api/budgets` - Create new budget
  ```json
  {
    "category": "groceries",
    "amount": 500,
    "startDate": "2025-12-01",
    "endDate": "2025-12-31"
  }
  ```

### Expenses
- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/recent?limit=10` - Get recent expenses
- `GET /api/expenses/total?startDate=2025-12-01&endDate=2025-12-31` - Get total
- `GET /api/expenses/stats` - Get statistics by category
- `GET /api/expenses/:id` - Get expense by ID
- `POST /api/expenses` - Create new expense
  ```json
  {
    "amount": 45.50,
    "category": "groceries",
    "description": "Weekly shopping",
    "date": "2025-12-06",
    "paymentMethod": "credit_card"
  }
  ```

---

## 🛡️ Security Best Practices

### For Production:

1. **Strong Passwords**
   - Use complex passwords (min 12 chars, mixed case, numbers, symbols)
   - Never commit passwords to git

2. **Firewall Rules**
   - Remove the `0.0.0.0 - 255.255.255.255` rule
   - Only allow specific IP addresses

3. **Environment Variables**
   - Add `.env` to `.gitignore`
   - Use Azure Key Vault for secrets in production

4. **Connection Security**
   - Always use SSL/TLS (`encrypt: true` in connection config)
   - Enable Advanced Threat Protection in Azure

5. **Service Tier**
   - Start with Basic for development
   - Scale up to Standard/Premium for production

---

## 📊 Cost Estimation

**Basic Tier** (Development):
- Cost: ~$5/month
- 5 DTU, 2GB storage
- Good for development and testing

**Standard S0** (Small production):
- Cost: ~$15/month
- 10 DTU, 250GB storage
- Better performance for real usage

---

## 🐛 Troubleshooting

### Connection Timeout
- Check firewall rules include your IP
- Verify server name is correct
- Ensure "Allow Azure services" is enabled

### Authentication Failed
- Double-check username and password
- Verify using SQL authentication (not Azure AD)

### Table Not Found
- Run the setup script in Azure Query Editor
- Verify tables exist: `SELECT * FROM INFORMATION_SCHEMA.TABLES`

### Backend Can't Connect
- Check `.env` file has correct credentials
- Verify port 1433 is not blocked by local firewall
- Test with Azure Query Editor first

---

## 📞 Support Resources

- [Azure SQL Documentation](https://docs.microsoft.com/azure/azure-sql/)
- [mssql npm package](https://www.npmjs.com/package/mssql)
- [Azure Portal](https://portal.azure.com)

---

## ✅ Checklist

- [ ] Azure SQL Database created
- [ ] Firewall rules configured
- [ ] Tables created using setup script
- [ ] Sample data inserted
- [ ] `.env` file updated with credentials
- [ ] Backend server starts successfully
- [ ] Health endpoint returns "healthy"
- [ ] API endpoints return data
- [ ] React Native app connects successfully

---

**Last Updated**: December 6, 2025
**Next Steps**: After Azure setup, run backend locally and test with React Native app
