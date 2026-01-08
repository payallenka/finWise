# FinWise - Quick Reference Card

## 🚀 Quick Start Commands

### Start Backend Server
```bash
cd backend-api
npm run dev
```
Server runs on: http://localhost:3000

### Start React Native App
```bash
# Terminal 1: Start Metro bundler
npm start

# Terminal 2: Run app
npm run android  # For Android
npm run ios      # For iOS (macOS only)
```

---

## 🔍 Test Backend API

### Health Check
```bash
curl http://localhost:3000/health
```

### Get All Budgets
```bash
curl http://localhost:3000/api/budgets
```

### Get Budget Progress
```bash
curl http://localhost:3000/api/budgets/progress
```

### Get All Expenses
```bash
curl http://localhost:3000/api/expenses
```

### Get Recent Expenses
```bash
curl http://localhost:3000/api/expenses/recent?limit=5
```

### Get Expense Statistics
```bash
curl http://localhost:3000/api/expenses/stats
```

### Create Budget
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

### Create Expense
```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 45.50,
    "category": "groceries",
    "description": "Weekly shopping",
    "date": "2025-12-06",
    "paymentMethod": "credit_card"
  }'
```

---

## 🗄️ Database Queries (Azure Query Editor)

### Check Tables
```sql
SELECT * FROM INFORMATION_SCHEMA.TABLES;
```

### Count Records
```sql
SELECT 'Budgets' as Table, COUNT(*) as Count FROM budgets
UNION ALL
SELECT 'Expenses', COUNT(*) FROM expenses
UNION ALL
SELECT 'Categories', COUNT(*) FROM categories;
```

### View Recent Data
```sql
-- Recent expenses
SELECT TOP 10 * FROM expenses ORDER BY date DESC;

-- All budgets
SELECT * FROM budgets ORDER BY startDate DESC;

-- Budget progress (manual calculation)
SELECT 
  b.category,
  b.amount as budgeted,
  ISNULL(SUM(e.amount), 0) as spent,
  b.amount - ISNULL(SUM(e.amount), 0) as remaining
FROM budgets b
LEFT JOIN expenses e ON e.category = b.category 
  AND e.date BETWEEN b.startDate AND b.endDate
GROUP BY b.id, b.category, b.amount, b.startDate, b.endDate;
```

### Clear All Data
```sql
DELETE FROM expenses;
DELETE FROM budgets;
```

### Reset Database
```sql
-- Warning: This deletes ALL data!
TRUNCATE TABLE expenses;
TRUNCATE TABLE budgets;
```

---

## 📱 React Native Commands

### Clean Build
```bash
# Clean Metro cache
npx react-native start --reset-cache

# Clean Android build
cd android && ./gradlew clean && cd ..

# Clean iOS build (macOS only)
cd ios && pod install && cd ..
```

### Reinstall Dependencies
```bash
# Remove and reinstall
rm -rf node_modules
npm install

# iOS only - reinstall pods
cd ios && pod install && cd ..
```

### Debug Commands
```bash
# View Android logs
npx react-native log-android

# View iOS logs
npx react-native log-ios

# Open dev menu (Android)
adb shell input keyevent 82

# Open dev menu (iOS)
Cmd + D in simulator
```

---

## 🔧 Troubleshooting Commands

### Kill Process on Port 3000
```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID [PID] /F
```

### Check Backend Server Status
```bash
# Linux/Mac
ps aux | grep node

# Windows
tasklist | findstr node
```

### Test Database Connection
```bash
cd backend-api
node -e "
require('dotenv').config();
const sql = require('mssql');
sql.connect({
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: { encrypt: true }
}).then(() => {
  console.log('✅ Connected!');
  process.exit(0);
}).catch(err => {
  console.error('❌ Failed:', err.message);
  process.exit(1);
});
"
```

---

## 📋 Valid Values Reference

### Categories
```
food, groceries, transportation, entertainment,
utilities, shopping, healthcare, education,
travel, housing, insurance, miscellaneous
```

### Payment Methods
```
cash, credit_card, debit_card, 
bank_transfer, digital_wallet
```

### Date Format
```
YYYY-MM-DD (e.g., 2025-12-06)
```

---

## 🌐 Network Configuration

### Android Emulator
```typescript
// Use in src/config/environment.ts
API_URLS: {
  ANDROID_EMULATOR: 'http://10.0.2.2:3000/api'
}
```

### iOS Simulator
```typescript
API_URLS: {
  IOS_SIMULATOR: 'http://localhost:3000/api'
}
```

### Physical Device
```typescript
// Replace with your machine's IP
API_URLS: {
  PHYSICAL_DEVICE: 'http://192.168.1.100:3000/api'
}
```

---

## 🔐 Environment Variables (.env)

```env
PORT=3000
DB_SERVER=your-server.database.windows.net
DB_DATABASE=pocketbudgetdb
DB_USER=your-username
DB_PASSWORD=your-password
```

---

## 📊 Project Structure

```
finWise/
├── backend-api/          # Express.js backend
│   ├── src/
│   │   ├── server.ts     # Main server file
│   │   ├── database.ts   # DB connection
│   │   ├── routes/       # API routes
│   │   └── setupDatabase.ts
│   ├── .env              # Environment config
│   └── package.json
├── src/                  # React Native app
│   ├── screens/          # App screens
│   ├── components/       # Reusable components
│   ├── database/         # Repository layer
│   ├── services/         # API services
│   ├── config/           # Configuration
│   ├── navigation/       # Navigation setup
│   ├── styles/           # Theme & styles
│   └── utils/            # Utility functions
├── android/              # Android native code
├── ios/                  # iOS native code
└── package.json          # App dependencies
```

---

## 📞 Quick Help

| Issue | Solution |
|-------|----------|
| Backend won't start | Check `.env` file exists with correct values |
| Can't connect to DB | Verify Azure firewall allows your IP |
| Port 3000 in use | Kill process: `lsof -ti:3000 \| xargs kill -9` |
| App can't reach API | Check network config in `environment.ts` |
| Build errors | Clean build and reinstall: `rm -rf node_modules && npm install` |
| Metro bundler issues | Reset cache: `npx react-native start --reset-cache` |

---

## 📚 Documentation Links

- **Main Setup**: [PROJECT_SETUP.md](./PROJECT_SETUP.md)
- **Azure Guide**: [AZURE_SETUP_GUIDE.md](./AZURE_SETUP_GUIDE.md)
- **Backend Docs**: [backend-api/BACKEND_README.md](./backend-api/BACKEND_README.md)
- **Checklist**: [SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)

---

**Last Updated**: December 6, 2025
