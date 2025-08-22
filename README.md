This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.

---

# PocketBudget - Technical Documentation

## 🤖 AI Categorization

### Hugging Face Model Used
PocketBudget uses the **Microsoft DialoGPT-medium** model from Hugging Face for automatic expense categorization.

**Model Details:**
- **Model Name**: `microsoft/DialoGPT-medium`
- **API Endpoint**: `https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium`
- **Purpose**: Text generation for expense category classification
- **Fallback**: Keyword-based categorization when AI is unavailable

**Implementation Features:**
- Mock categorization in development mode
- Keyword-based fallback system with predefined category mappings
- 10-second timeout for API calls
- Confidence scoring and alternative category suggestions

---

## 🗄️ Database Schema - Azure SQL Database

### SQL Commands for Table Creation

#### 1. Drop Existing Tables (if they exist)
```sql
IF OBJECT_ID('expenses', 'U') IS NOT NULL DROP TABLE expenses;
IF OBJECT_ID('budgets', 'U') IS NOT NULL DROP TABLE budgets;
IF OBJECT_ID('categories', 'U') IS NOT NULL DROP TABLE categories;
```

#### 2. Create Categories Table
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

#### 3. Create Budgets Table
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

#### 4. Create Expenses Table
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

#### 5. Insert Sample Categories
```sql
INSERT INTO categories (name) VALUES ('food');
INSERT INTO categories (name) VALUES ('groceries');
INSERT INTO categories (name) VALUES ('transportation');
INSERT INTO categories (name) VALUES ('entertainment');
INSERT INTO categories (name) VALUES ('utilities');
INSERT INTO categories (name) VALUES ('shopping');
INSERT INTO categories (name) VALUES ('healthcare');
INSERT INTO categories (name) VALUES ('education');
INSERT INTO categories (name) VALUES ('miscellaneous');
```

#### 6. Insert Sample Budgets
```sql
INSERT INTO budgets (category, amount, startDate, endDate) 
VALUES ('food', 500, '2025-08-01', '2025-08-31');

INSERT INTO budgets (category, amount, startDate, endDate) 
VALUES ('transportation', 200, '2025-08-01', '2025-08-31');

INSERT INTO budgets (category, amount, startDate, endDate) 
VALUES ('entertainment', 150, '2025-08-01', '2025-08-31');
```

#### 7. Insert Sample Expenses
```sql
INSERT INTO expenses (amount, category, description, date, paymentMethod) 
VALUES (25.50, 'food', 'Lunch at cafe', '2025-08-22', 'credit_card');

INSERT INTO expenses (amount, category, description, date, paymentMethod) 
VALUES (85.00, 'groceries', 'Weekly grocery shopping', '2025-08-21', 'debit_card');

INSERT INTO expenses (amount, category, description, date, paymentMethod) 
VALUES (15.00, 'transportation', 'Bus fare', '2025-08-22', 'cash');

INSERT INTO expenses (amount, category, description, date, paymentMethod) 
VALUES (45.00, 'entertainment', 'Movie tickets', '2025-08-20', 'credit_card');

INSERT INTO expenses (amount, category, description, date, paymentMethod) 
VALUES (120.00, 'utilities', 'Electricity bill', '2025-08-19', 'bank_transfer');
```

### Database Setup
All these SQL commands are executed automatically when you run the database setup script:
```bash
cd backend-api
npm run setup-db
```

---

## 🚀 Application Startup Commands

To run PocketBudget, you need to start both the backend API server and the React Native application:

### Terminal 1: Backend API Server
```bash
cd backend-api && npm run dev
```
*Keep this running - it serves the Azure SQL Database API*

### Terminal 2: Metro Bundler
```bash
npm start
```
*Keep this running - it serves the React Native JavaScript bundle*

### Terminal 3: Android App
```bash
npx react-native run-android
```
*Runs once to install the app, then closes*

The app will connect to:
- **Backend API**: `http://localhost:3000` (development)
- **Android Emulator**: `http://10.0.2.2:3000` (from emulator)
- **Azure SQL Database**: `pocketbudgetserver.database.windows.net`

---

## 🔍 Testing Azure SQL Database Connection

### Verify Database Connection

To confirm that your application is connected to the Azure SQL Database (not local SQLite), use these verification methods:

#### 1. API Health Check
```bash
# Test backend API health endpoint
curl -v http://localhost:3000/health

# Expected response: 200 OK with database connection status
```

#### 2. Check Database Statistics
```bash
# Get expense statistics from Azure SQL Database
curl -s http://localhost:3000/api/expenses/stats | jq .

# Expected response:
# {
#   "totalExpenses": 5,
#   "totalAmount": 290.5,
#   "averageAmount": 58.1,
#   "categories": [...],
#   "monthlyStats": [...]
# }
```

#### 3. Verify Sample Data
```bash
# Get all expenses from Azure database
curl -s http://localhost:3000/api/expenses | jq .

# Should return the sample expenses created during setup:
# - Lunch at cafe (₹25.50)
# - Weekly grocery shopping (₹85.00)
# - Bus fare (₹15.00)
# - Movie tickets (₹45.00)
# - Electricity bill (₹120.00)
```

#### 4. Test from Android Emulator
```bash
# Test connection from emulator's perspective
curl -v http://10.0.2.2:3000/health

# This URL is what the Android app uses to connect
```

#### 5. Backend Console Logs
When you start the backend with `npm run dev`, look for these Azure connection logs:
```
🔧 Setting up database...
Creating new Azure SQL connection...
✅ Connected to Azure SQL Database successfully!
🚀 Server running on port 3000
📊 Sample data inserted
📋 Budgets: 3
💰 Expenses: 5
🏷️  Categories: 9
```

### Connection Configuration
The Azure SQL Database connection is configured in `backend-api/src/database.ts`:
- **Server**: `pocketbudgetserver.database.windows.net`
- **Database**: `pocketbudget`
- **Authentication**: SQL Server Authentication
- **Encryption**: Required (encrypt: true)

### Troubleshooting Connection Issues
If you're not connecting to Azure SQL Database:

1. **Check Environment Variables**: Ensure database credentials are properly set
2. **Verify Network**: Confirm internet connectivity to Azure
3. **Database Status**: Check if Azure SQL Database is running and accessible
4. **Firewall Rules**: Ensure your IP is allowed in Azure SQL Database firewall
5. **Backend Logs**: Check console output for connection errors

### Database vs Local Storage
- ✅ **Azure SQL Database**: Data persists across app restarts, shared across devices
- ❌ **Local SQLite**: Data only exists on device, lost when app is uninstalled
