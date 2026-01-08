@echo off
REM FinWise Backend API - Quick Start Script for Windows
REM This script helps you start the backend server and test the connection

echo ===================================
echo FinWise Backend API - Quick Start
echo ===================================
echo.

REM Check if we're in the backend-api directory
if not exist package.json (
    echo Error: Please run this script from the backend-api directory
    echo    cd backend-api
    echo    start-backend.bat
    exit /b 1
)

REM Check if .env file exists
if not exist .env (
    echo Warning: .env file not found!
    echo.
    echo Creating .env template...
    (
        echo PORT=3000
        echo DB_SERVER=your-server.database.windows.net
        echo DB_DATABASE=your-database-name
        echo DB_USER=your-username
        echo DB_PASSWORD=your-password
    ) > .env
    echo.
    echo Created .env template
    echo Please update .env with your Azure SQL credentials
    echo.
    pause
)

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    call npm install
    echo Dependencies installed
    echo.
)

REM Check if dist directory exists
if not exist dist (
    echo Building TypeScript...
    call npm run build
    echo Build complete
    echo.
)

REM Display menu
echo What would you like to do?
echo 1) Start the backend server
echo 2) Run database setup (create tables and sample data)
echo 3) Test database connection only
echo 4) Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto start_server
if "%choice%"=="2" goto setup_database
if "%choice%"=="3" goto test_connection
if "%choice%"=="4" goto exit
echo Invalid choice
exit /b 1

:start_server
echo.
echo Starting backend server...
echo Server will run on http://localhost:3000
echo Health check: http://localhost:3000/health
echo.
echo Press Ctrl+C to stop the server
echo.
call npm run dev
goto end

:setup_database
echo.
echo Running database setup...
call npm run build
node dist\setupDatabase.js
echo.
echo Database setup complete!
echo.
set /p start_now="Start the server now? (y/n): "
if /i "%start_now%"=="y" (
    echo.
    echo Starting backend server...
    call npm run dev
)
goto end

:test_connection
echo.
echo Testing database connection...
node -e "require('dotenv').config();const sql=require('mssql');const config={server:process.env.DB_SERVER,database:process.env.DB_DATABASE,user:process.env.DB_USER,password:process.env.DB_PASSWORD,port:1433,options:{encrypt:true,trustServerCertificate:false,enableArithAbort:true}};console.log('Connecting to Azure SQL...');console.log('Server:',config.server);console.log('Database:',config.database);console.log('User:',config.user);sql.connect(config).then(pool=>{console.log('Connection successful!');return pool.request().query('SELECT @@VERSION as version')}).then(result=>{console.log('Database version:',result.recordset[0].version);process.exit(0)}).catch(err=>{console.error('Connection failed:',err.message);process.exit(1)});"
goto end

:exit
echo Goodbye!
exit /b 0

:end
pause
