# Backend API Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- Azure SQL Database created (see AZURE_SETUP_GUIDE.md)
- Database credentials configured in .env

## Quick Start

### 1. Install Dependencies
```bash
cd backend-api
npm install
```

### 2. Configure Environment
Create/update `.env` file:
```env
PORT=3000
DB_SERVER=your-server.database.windows.net
DB_DATABASE=your-database-name
DB_USER=your-username
DB_PASSWORD=your-password
```

### 3. Setup Database (First Time Only)
```bash
npm run build
node dist/setupDatabase.js
```

This will create tables and insert sample data.

### 4. Start Development Server
```bash
npm run dev
```

Server will start on http://localhost:3000

## Testing

### Test Health Endpoint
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

### Test Budgets API
```bash
# Get all budgets
curl http://localhost:3000/api/budgets

# Get budget progress
curl http://localhost:3000/api/budgets/progress
```

### Test Expenses API
```bash
# Get all expenses
curl http://localhost:3000/api/expenses

# Get recent expenses
curl http://localhost:3000/api/expenses/recent?limit=5

# Get expense statistics
curl http://localhost:3000/api/expenses/stats
```

### Create Test Budget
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

### Create Test Expense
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

## Troubleshooting

### Connection Failed
- Verify Azure SQL firewall allows your IP
- Check .env credentials are correct
- Ensure Azure SQL server is running

### Port Already in Use
```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### TypeScript Compilation Errors
```bash
# Clean build
rm -rf dist
npm run build
```

## Development Commands

```bash
# Start with auto-reload
npm run dev

# Build TypeScript
npm run build

# Start production server
npm start

# Run database setup
node dist/setupDatabase.js
```

## API Documentation

See AZURE_SETUP_GUIDE.md for complete API endpoint reference.
