#!/bin/bash

# FinWise Backend API - Quick Start Script
# This script helps you start the backend server and test the connection

set -e  # Exit on error

echo "🚀 FinWise Backend API - Quick Start"
echo "===================================="
echo ""

# Check if we're in the backend-api directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the backend-api directory"
    echo "   cd backend-api && ./start-backend.sh"
    exit 1
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found!"
    echo ""
    echo "Creating .env template..."
    cat > .env << 'EOF'
PORT=3000
DB_SERVER=your-server.database.windows.net
DB_DATABASE=your-database-name
DB_USER=your-username
DB_PASSWORD=your-password
EOF
    echo ""
    echo "✅ Created .env template"
    echo "📝 Please update .env with your Azure SQL credentials"
    echo ""
    read -p "Press Enter to continue after updating .env..."
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
fi

# Check if dist directory exists (TypeScript compiled)
if [ ! -d "dist" ]; then
    echo "🔨 Building TypeScript..."
    npm run build
    echo "✅ Build complete"
    echo ""
fi

# Display current .env configuration (without password)
echo "📋 Current Configuration:"
echo "========================"
if [ -f ".env" ]; then
    grep -v "DB_PASSWORD" .env | sed 's/^/   /'
    echo "   DB_PASSWORD=***hidden***"
fi
echo ""

# Ask user what they want to do
echo "What would you like to do?"
echo "1) Start the backend server"
echo "2) Run database setup (create tables and sample data)"
echo "3) Test database connection only"
echo "4) Exit"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🚀 Starting backend server..."
        echo "📡 Server will run on http://localhost:3000"
        echo "🔍 Health check: http://localhost:3000/health"
        echo ""
        echo "Press Ctrl+C to stop the server"
        echo ""
        npm run dev
        ;;
    2)
        echo ""
        echo "🔧 Running database setup..."
        npm run build
        node dist/setupDatabase.js
        echo ""
        echo "✅ Database setup complete!"
        echo ""
        read -p "Start the server now? (y/n): " start_server
        if [ "$start_server" = "y" ] || [ "$start_server" = "Y" ]; then
            echo ""
            echo "🚀 Starting backend server..."
            npm run dev
        fi
        ;;
    3)
        echo ""
        echo "🔍 Testing database connection..."
        node -e "
        require('dotenv').config();
        const sql = require('mssql');
        
        const config = {
          server: process.env.DB_SERVER,
          database: process.env.DB_DATABASE,
          user: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          port: 1433,
          options: {
            encrypt: true,
            trustServerCertificate: false,
            enableArithAbort: true,
          }
        };
        
        console.log('Connecting to Azure SQL...');
        console.log('Server:', config.server);
        console.log('Database:', config.database);
        console.log('User:', config.user);
        
        sql.connect(config)
          .then(pool => {
            console.log('✅ Connection successful!');
            return pool.request().query('SELECT @@VERSION as version');
          })
          .then(result => {
            console.log('Database version:', result.recordset[0].version);
            process.exit(0);
          })
          .catch(err => {
            console.error('❌ Connection failed:', err.message);
            process.exit(1);
          });
        "
        ;;
    4)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac
