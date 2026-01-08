# FinWise - Complete Project Setup & Deployment Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Azure Resources Setup](#azure-resources-setup)
4. [Backend API Setup](#backend-api-setup)
5. [Frontend App Setup](#frontend-app-setup)
6. [Testing & Verification](#testing--verification)
7. [Deployment](#deployment)

---

## 🎯 Project Overview

**FinWise** is a personal budget tracking mobile application built with:
- **Frontend**: React Native (iOS & Android)
- **Backend**: Node.js/Express API
- **Database**: Azure SQL Database
- **Authentication**: SQL Authentication (can be upgraded to Azure AD)

### Key Features
- Track expenses by category
- Set and monitor budgets
- Generate spending reports with charts
- Real-time budget progress tracking
- AI-powered expense categorization

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Native App                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │   Home   │  │ Budgets  │  │ Expenses │  │ Reports │ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
│                         │                                │
│                    API Service                           │
└─────────────────────────┼───────────────────────────────┘
                          │
                    HTTP/REST API
                          │
┌─────────────────────────▼───────────────────────────────┐
│                  Express Backend API                     │
│                   (Port 3000)                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Routes: /api/budgets, /api/expenses, /health     │ │
│  └────────────────────────────────────────────────────┘ │
└─────────────────────────┼───────────────────────────────┘
                          │
                   mssql (Node.js)
                          │
┌─────────────────────────▼───────────────────────────────┐
│                  Azure SQL Database                      │
│  ┌──────────┐  ┌───────────┐  ┌─────────────────────┐  │
│  │ budgets  │  │ expenses  │  │ categories          │  │
│  └──────────┘  └───────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## ☁️ Azure Resources Setup

### Required Azure Resources

1. **Azure SQL Server**
   - Location: Your nearest region
   - Authentication: SQL Server authentication
   - Firewall: Configured for your IP and Azure services

2. **Azure SQL Database**
   - Service Tier: Basic (Development) or Standard S0 (Production)
   - Collation: SQL_Latin1_General_CP1_CI_AS
   - Zone Redundancy: Disabled (for development)

### Step-by-Step Azure Setup

See **[AZURE_SETUP_GUIDE.md](./AZURE_SETUP_GUIDE.md)** for detailed instructions on:
- Creating Azure SQL Database
- Configuring firewall rules
- Creating database tables
- Inserting sample data
- Security best practices

### Quick Azure Resources Summary

**Server**: `finwise-server.database.windows.net`
**Database**: `pocketbudgetdb`
**User**: `CloudSA0477a8b8` (or your choice)
**Port**: `1433`
**Encryption**: `Enabled` (required for Azure)

---

## 🔧 Backend API Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Azure SQL Database created and configured

### Installation Steps

1. **Navigate to backend directory**
   ```bash
   cd backend-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create `.env` file in `backend-api/` directory:
   ```env
   PORT=3000
   DB_SERVER=finwise-server.database.windows.net
   DB_DATABASE=pocketbudgetdb
   DB_USER=CloudSA0477a8b8
   DB_PASSWORD=YourStrongPassword123!
   ```

4. **Setup database tables**
   ```bash
   npm run build
   node dist/setupDatabase.js
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Verify server is running**
   ```bash
   curl http://localhost:3000/health
   ```

### Quick Start Scripts

**Linux/Mac**:
```bash
./start-backend.sh
```

**Windows**:
```bash
start-backend.bat
```

### Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/budgets` | Get all budgets |
| GET | `/api/budgets/progress` | Get budget progress |
| GET | `/api/budgets/:id` | Get budget by ID |
| POST | `/api/budgets` | Create new budget |
| GET | `/api/expenses` | Get all expenses |
| GET | `/api/expenses/recent` | Get recent expenses |
| GET | `/api/expenses/total` | Get total expenses |
| GET | `/api/expenses/stats` | Get expense statistics |
| GET | `/api/expenses/:id` | Get expense by ID |
| POST | `/api/expenses` | Create new expense |

---

## 📱 Frontend App Setup

### Prerequisites
- Node.js 18+ installed
- React Native development environment
  - For Android: Android Studio, SDK, Emulator
  - For iOS: Xcode (macOS only)
- Backend API running

### Installation Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure API endpoint**
   
   Edit `src/config/environment.ts`:
   ```typescript
   export const ENV_CONFIG = {
     CURRENT_ENV: 'ANDROID_EMULATOR', // or 'IOS_SIMULATOR'
     // ...
   };
   ```

3. **Start Metro bundler**
   ```bash
   npm start
   ```

4. **Run on Android**
   ```bash
   npm run android
   ```

5. **Run on iOS** (macOS only)
   ```bash
   npm run ios
   ```

### Network Configuration

**Android Emulator**: Use `10.0.2.2:3000` or your machine's IP
**iOS Simulator**: Use `localhost:3000`
**Physical Device**: Use your machine's local IP (e.g., `192.168.1.100:3000`)

Update `src/config/environment.ts` accordingly.

---

## 🧪 Testing & Verification

### 1. Test Backend API

**Health Check**:
```bash
curl http://localhost:3000/health
```

**Get Budgets**:
```bash
curl http://localhost:3000/api/budgets
```

**Get Expenses**:
```bash
curl http://localhost:3000/api/expenses
```

**Create Budget**:
```bash
curl -X POST http://localhost:3000/api/budgets \
  -H "Content-Type: application/json" \
  -d '{
    "category": "groceries",
    "amount": 500,
    "startDate": "2025-12-01",
    "endDate": "2025-12-31"
  }'
```

### 2. Test Frontend Connection

1. Start backend server
2. Start React Native app
3. Check app console for API connection logs
4. Navigate through screens:
   - Home: Should show dashboard with expenses
   - Budgets: Should show budget list and progress
   - Add Expense: Should allow creating expenses
   - Reports: Should show charts and statistics

### 3. Verify Database

**Azure Query Editor**:
```sql
-- Check tables
SELECT * FROM INFORMATION_SCHEMA.TABLES;

-- Count records
SELECT 'Budgets' as TableName, COUNT(*) as Count FROM budgets
UNION ALL
SELECT 'Expenses', COUNT(*) FROM expenses;

-- View recent data
SELECT TOP 5 * FROM expenses ORDER BY date DESC;
SELECT TOP 5 * FROM budgets ORDER BY createdAt DESC;
```

---

## 🚀 Deployment

### Backend Deployment Options

#### Option 1: Azure App Service
1. Create Azure App Service (Node.js)
2. Configure connection strings
3. Deploy using:
   - Azure CLI: `az webapp up`
   - GitHub Actions
   - VS Code Azure Extension

#### Option 2: Azure Container Instances
1. Dockerize backend API
2. Push to Azure Container Registry
3. Deploy to Azure Container Instances

#### Option 3: Azure Kubernetes Service (AKS)
For scalable production deployments.

### Frontend Deployment

#### Android
1. Generate signed APK/AAB
2. Upload to Google Play Store

#### iOS
1. Archive in Xcode
2. Upload to App Store Connect

### Environment Configuration

**Production .env**:
```env
NODE_ENV=production
PORT=443
DB_SERVER=production-server.database.windows.net
DB_DATABASE=pocketbudget-prod
DB_USER=production-user
DB_PASSWORD=SecureProductionPassword!
```

---

## 📊 Database Schema

### budgets Table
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

### expenses Table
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

### categories Table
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

## 🔒 Security Checklist

- [ ] Strong database passwords (12+ characters)
- [ ] Azure SQL firewall restricted to known IPs
- [ ] SSL/TLS encryption enabled
- [ ] `.env` file in `.gitignore`
- [ ] API rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] SQL injection protection (parameterized queries)
- [ ] CORS configured properly
- [ ] Error messages don't expose sensitive info

---

## 🐛 Troubleshooting

### Backend Issues

**Connection Timeout**
- Check firewall rules in Azure
- Verify server name is correct
- Ensure port 1433 is not blocked

**Authentication Failed**
- Verify username/password in .env
- Check SQL Server authentication is enabled

**Port Already in Use**
```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Frontend Issues

**Network Request Failed**
- Verify backend is running
- Check API URL in environment.ts
- For Android emulator, use `10.0.2.2` not `localhost`
- Check network security config allows HTTP (development)

**Build Errors**
```bash
# Clean Metro bundler cache
npx react-native start --reset-cache

# Clean Android build
cd android && ./gradlew clean

# Reinstall dependencies
rm -rf node_modules && npm install
```

---

## 📚 Additional Resources

- [AZURE_SETUP_GUIDE.md](./AZURE_SETUP_GUIDE.md) - Detailed Azure setup
- [backend-api/BACKEND_README.md](./backend-api/BACKEND_README.md) - Backend API docs
- [React Native Docs](https://reactnative.dev/)
- [Azure SQL Docs](https://docs.microsoft.com/azure/azure-sql/)
- [Express.js Docs](https://expressjs.com/)

---

## 👥 Support

For issues or questions:
1. Check troubleshooting section
2. Review documentation
3. Check Azure portal for service health
4. Review application logs

---

**Last Updated**: December 6, 2025
**Version**: 1.0.0
