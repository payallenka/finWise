# FinWise - Setup Checklist

Use this checklist to track your progress setting up the FinWise application.

---

## 🎯 Phase 1: Azure SQL Database Setup

### Azure Portal Setup
- [ ] Login to Azure Portal (https://portal.azure.com)
- [ ] Create Resource Group: `finwise-rg`
- [ ] Create Azure SQL Server
  - [ ] Server name: `finwise-server` (or your unique name)
  - [ ] Location: Selected nearest region
  - [ ] Authentication: SQL authentication
  - [ ] Admin login created
  - [ ] Strong password set
- [ ] Create SQL Database
  - [ ] Database name: `pocketbudgetdb`
  - [ ] Service tier: Basic or Standard S0
  - [ ] Pricing reviewed

### Firewall Configuration
- [ ] Add current client IP to firewall
- [ ] Enable "Allow Azure services and resources to access this server"
- [ ] Firewall rules saved

### Database Connection Details Recorded
```
Server: _________________________________
Database: _______________________________
Username: _______________________________
Password: _______________________________
```

---

## 🗄️ Phase 2: Database Tables Setup

### Option A: Azure Query Editor (Recommended)
- [ ] Opened Query Editor in Azure Portal
- [ ] Logged in with SQL authentication
- [ ] Ran table creation script from AZURE_SETUP_GUIDE.md
- [ ] Verified tables created:
  - [ ] budgets table exists
  - [ ] expenses table exists
  - [ ] categories table exists
- [ ] Sample data inserted
- [ ] Ran verification query to count records

### Option B: Using Setup Script
- [ ] Backend dependencies installed
- [ ] TypeScript compiled (`npm run build`)
- [ ] Setup script executed (`node dist/setupDatabase.js`)
- [ ] Success message received

### Verification
- [ ] Run query: `SELECT * FROM INFORMATION_SCHEMA.TABLES`
- [ ] Confirm 3 tables exist
- [ ] Run query: `SELECT COUNT(*) FROM budgets` (should be > 0)
- [ ] Run query: `SELECT COUNT(*) FROM expenses` (should be > 0)

---

## 🔧 Phase 3: Backend API Setup

### Environment Setup
- [ ] Node.js 18+ installed (verify: `node --version`)
- [ ] npm installed (verify: `npm --version`)
- [ ] Navigated to `backend-api` directory

### Configuration
- [ ] Created `.env` file in `backend-api/`
- [ ] Updated DB_SERVER with Azure server name
- [ ] Updated DB_DATABASE with database name
- [ ] Updated DB_USER with admin username
- [ ] Updated DB_PASSWORD with password
- [ ] PORT set to 3000

### Installation & Build
- [ ] Ran `npm install` (all dependencies installed)
- [ ] Ran `npm run build` (TypeScript compiled successfully)
- [ ] No build errors

### Testing
- [ ] Started server: `npm run dev`
- [ ] Server running on http://localhost:3000
- [ ] Tested health endpoint:
  ```bash
  curl http://localhost:3000/health
  ```
  - [ ] Response: `"status": "healthy"`
  - [ ] No connection errors
  
- [ ] Tested budgets endpoint:
  ```bash
  curl http://localhost:3000/api/budgets
  ```
  - [ ] Response: JSON array with budgets
  - [ ] Data matches database
  
- [ ] Tested expenses endpoint:
  ```bash
  curl http://localhost:3000/api/expenses
  ```
  - [ ] Response: JSON array with expenses
  - [ ] Data matches database

### Create Test Data via API
- [ ] Created test budget via POST request
- [ ] Created test expense via POST request
- [ ] Verified data in database

---

## 📱 Phase 4: React Native Frontend Setup

### Prerequisites
- [ ] Node.js 18+ installed
- [ ] React Native environment set up:
  - **Android**:
    - [ ] Android Studio installed
    - [ ] Android SDK installed
    - [ ] Emulator created and working
  - **iOS** (macOS only):
    - [ ] Xcode installed
    - [ ] iOS Simulator working

### Installation
- [ ] Navigated to project root directory
- [ ] Ran `npm install`
- [ ] All dependencies installed without errors

### Configuration
- [ ] Opened `src/config/environment.ts`
- [ ] Updated `CURRENT_ENV` for your platform:
  - [ ] `'ANDROID_EMULATOR'` for Android
  - [ ] `'IOS_SIMULATOR'` for iOS
  - [ ] `'PHYSICAL_DEVICE'` for real device
- [ ] Updated API URL if using custom IP
- [ ] Saved configuration

### Network Configuration (Android Only)
- [ ] If using Android emulator, verified using `10.0.2.2:3000`
- [ ] Or updated to your machine's local IP address
- [ ] Backend server accessible from emulator

### Running the App
- [ ] Started Metro bundler: `npm start`
- [ ] Metro bundler running without errors
- [ ] Ran app on platform:
  - [ ] Android: `npm run android`
  - [ ] iOS: `npm run ios`
- [ ] App installed on emulator/simulator
- [ ] App launched successfully

---

## ✅ Phase 5: End-to-End Testing

### Backend Verification
- [ ] Backend server running (`npm run dev` in backend-api)
- [ ] Health check returns "healthy"
- [ ] All API endpoints responding
- [ ] Database connection stable

### Frontend Verification
- [ ] App launches without crashes
- [ ] No red screen errors

### Screen Testing

#### Home Screen
- [ ] Screen loads successfully
- [ ] Dashboard shows spending overview
- [ ] Today/Week/Month statistics display
- [ ] Recent expenses list appears
- [ ] Budget progress cards show (if budgets exist)
- [ ] Data matches database

#### Budgets Screen
- [ ] Screen loads successfully
- [ ] Budget list displays
- [ ] Budget progress bars show correctly
- [ ] Can create new budget
- [ ] New budget appears in list
- [ ] Can delete budget
- [ ] Budget deleted from database

#### Add Expense Screen
- [ ] Screen loads successfully
- [ ] Can enter amount
- [ ] Can enter description
- [ ] Can select category
- [ ] Can select payment method
- [ ] Can select date
- [ ] Can submit expense
- [ ] Success message appears
- [ ] Expense appears in database

#### Reports Screen
- [ ] Screen loads successfully
- [ ] Period selector works (Week/Month/Year)
- [ ] Summary statistics display
- [ ] Category breakdown chart renders
- [ ] Recent transactions list shows
- [ ] Data updates when period changes

### Data Flow Testing
- [ ] Created expense via app
- [ ] Expense appears in database (verify in Azure)
- [ ] Expense appears in app immediately
- [ ] Created budget via app
- [ ] Budget appears in database
- [ ] Budget progress updates when expense added
- [ ] Pull-to-refresh works on all screens

---

## 🔒 Phase 6: Security Review

### Database Security
- [ ] Strong password used (12+ chars, mixed case, numbers, symbols)
- [ ] Firewall rules restricted (not 0.0.0.0/0 in production)
- [ ] SSL/TLS encryption enabled (Azure default)
- [ ] SQL authentication credentials not exposed

### Backend Security
- [ ] `.env` file in `.gitignore`
- [ ] No credentials committed to git
- [ ] CORS configured appropriately
- [ ] Error messages don't expose sensitive data
- [ ] SQL queries use parameterized statements

### Frontend Security
- [ ] API URLs use HTTPS in production
- [ ] No hardcoded credentials
- [ ] Sensitive data not logged in console

---

## 📊 Phase 7: Performance Check

### Backend Performance
- [ ] API response time < 500ms for simple queries
- [ ] Database queries optimized
- [ ] Connection pooling configured
- [ ] No memory leaks in long-running server

### Frontend Performance
- [ ] App launches in < 3 seconds
- [ ] Screens render smoothly
- [ ] No UI freezing during data loads
- [ ] Pull-to-refresh responsive
- [ ] Charts render without lag

---

## 🚀 Phase 8: Production Readiness (Optional)

### Production Database
- [ ] Upgrade to Standard/Premium tier
- [ ] Configure automated backups
- [ ] Enable geo-replication (if needed)
- [ ] Set up monitoring and alerts

### Production Backend
- [ ] Deploy to Azure App Service or Container
- [ ] Configure custom domain
- [ ] Enable HTTPS/SSL
- [ ] Set up CI/CD pipeline
- [ ] Configure logging and monitoring

### Production Frontend
- [ ] Build release APK/AAB for Android
- [ ] Sign Android build
- [ ] Archive iOS build in Xcode
- [ ] Test release builds
- [ ] Submit to app stores

---

## 🎉 Final Verification

- [ ] All phases completed
- [ ] No critical errors
- [ ] App fully functional
- [ ] Data persists correctly
- [ ] Ready for use/deployment

---

## 📝 Notes & Issues

Use this space to track any issues or customizations:

```
Issue 1: _______________________________________________
Resolution: _____________________________________________

Issue 2: _______________________________________________
Resolution: _____________________________________________

Custom Configuration: ___________________________________
________________________________________________________
```

---

## 📞 Next Steps

After completing this checklist:

1. **For Development**: Continue building features
2. **For Production**: Follow Phase 8 for deployment
3. **For Issues**: Review troubleshooting in PROJECT_SETUP.md

---

**Completion Date**: ___________________
**Completed By**: ______________________
**Environment**: Development / Staging / Production
