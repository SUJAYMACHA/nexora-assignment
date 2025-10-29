# Setup Verification Script
# Run this to verify your environment is ready

Write-Host "`n=== Vibe Commerce Setup Verification ===" -ForegroundColor Cyan

# Check Node.js
Write-Host "`n1. Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "   ✓ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "   ✗ Node.js not found! Please install from nodejs.org" -ForegroundColor Red
    exit 1
}

# Check npm
Write-Host "`n2. Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "   ✓ npm: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "   ✗ npm not found!" -ForegroundColor Red
    exit 1
}

# Check MongoDB
Write-Host "`n3. Checking MongoDB..." -ForegroundColor Yellow
try {
    $mongoProcess = Get-Process mongod -ErrorAction SilentlyContinue
    if ($mongoProcess) {
        Write-Host "   ✓ MongoDB is running (PID: $($mongoProcess.Id))" -ForegroundColor Green
    } else {
        Write-Host "   ⚠ MongoDB not running. Start with: net start MongoDB" -ForegroundColor Yellow
    }
} catch {
    Write-Host "   ⚠ Could not check MongoDB status" -ForegroundColor Yellow
}

# Check project structure
Write-Host "`n4. Checking project structure..." -ForegroundColor Yellow

$requiredDirs = @("backend", "frontend", "backend\models", "backend\routes", "frontend\src", "frontend\public")
$allPresent = $true

foreach ($dir in $requiredDirs) {
    if (Test-Path $dir) {
        Write-Host "   ✓ $dir" -ForegroundColor Green
    } else {
        Write-Host "   ✗ $dir missing!" -ForegroundColor Red
        $allPresent = $false
    }
}

# Check backend files
Write-Host "`n5. Checking backend files..." -ForegroundColor Yellow

$backendFiles = @(
    "backend\server.js",
    "backend\package.json",
    "backend\.env",
    "backend\models\Product.js",
    "backend\models\Cart.js",
    "backend\models\Order.js",
    "backend\routes\products.js",
    "backend\routes\cart.js",
    "backend\routes\checkout.js"
)

foreach ($file in $backendFiles) {
    if (Test-Path $file) {
        Write-Host "   ✓ $file" -ForegroundColor Green
    } else {
        Write-Host "   ✗ $file missing!" -ForegroundColor Red
        $allPresent = $false
    }
}

# Check frontend files
Write-Host "`n6. Checking frontend files..." -ForegroundColor Yellow

$frontendFiles = @(
    "frontend\package.json",
    "frontend\public\index.html",
    "frontend\src\index.js",
    "frontend\src\App.js",
    "frontend\src\components\ProductGrid.js",
    "frontend\src\components\Cart.js",
    "frontend\src\components\CheckoutModal.js",
    "frontend\src\components\ReceiptModal.js"
)

foreach ($file in $frontendFiles) {
    if (Test-Path $file) {
        Write-Host "   ✓ $file" -ForegroundColor Green
    } else {
        Write-Host "   ✗ $file missing!" -ForegroundColor Red
        $allPresent = $false
    }
}

# Check documentation
Write-Host "`n7. Checking documentation..." -ForegroundColor Yellow

$docFiles = @("README.md", "QUICKSTART.md", "API_TESTING.md", "DEPLOYMENT.md", "PROJECT_SUMMARY.md")

foreach ($file in $docFiles) {
    if (Test-Path $file) {
        Write-Host "   ✓ $file" -ForegroundColor Green
    } else {
        Write-Host "   ✗ $file missing!" -ForegroundColor Red
        $allPresent = $false
    }
}

# Check node_modules
Write-Host "`n8. Checking dependencies..." -ForegroundColor Yellow

if (Test-Path "backend\node_modules") {
    Write-Host "   ✓ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ⚠ Backend dependencies not installed. Run: cd backend; npm install" -ForegroundColor Yellow
}

if (Test-Path "frontend\node_modules") {
    Write-Host "   ✓ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ⚠ Frontend dependencies not installed. Run: cd frontend; npm install" -ForegroundColor Yellow
}

# Summary
Write-Host "`n=== Verification Complete ===" -ForegroundColor Cyan

if ($allPresent) {
    Write-Host "`n✓ All files present! Project structure is correct." -ForegroundColor Green
    Write-Host "`nNext steps:" -ForegroundColor Cyan
    Write-Host "1. Make sure MongoDB is running: net start MongoDB" -ForegroundColor White
    Write-Host "2. Install dependencies if needed:" -ForegroundColor White
    Write-Host "   cd backend; npm install" -ForegroundColor Gray
    Write-Host "   cd ..\frontend; npm install" -ForegroundColor Gray
    Write-Host "3. Start backend: cd backend; npm start" -ForegroundColor White
    Write-Host "4. Start frontend (new terminal): cd frontend; npm start" -ForegroundColor White
    Write-Host "`n✓ Ready to run! Check QUICKSTART.md for detailed instructions." -ForegroundColor Green
} else {
    Write-Host "   Some files are missing. Please check the errors above." -ForegroundColor Red
}

Write-Host ""
