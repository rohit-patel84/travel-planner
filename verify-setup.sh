#!/bin/bash

# Color codes for terminal output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔══════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  🧳 Travel Planner - Setup Verification Script          ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if Node.js is installed
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js is installed: ${NODE_VERSION}${NC}"
else
    echo -e "${RED}✗ Node.js is NOT installed${NC}"
    echo "  Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
echo ""
echo -e "${YELLOW}Checking npm installation...${NC}"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓ npm is installed: ${NPM_VERSION}${NC}"
else
    echo -e "${RED}✗ npm is NOT installed${NC}"
    exit 1
fi

# Check if we're in the right directory
echo ""
echo -e "${YELLOW}Checking project structure...${NC}"
if [ -f "package.json" ]; then
    echo -e "${GREEN}✓ Found package.json${NC}"
else
    echo -e "${RED}✗ package.json not found${NC}"
    echo "  Make sure you're in the travel-planner directory"
    exit 1
fi

if [ -d "src" ]; then
    echo -e "${GREEN}✓ Found src/ directory${NC}"
else
    echo -e "${RED}✗ src/ directory not found${NC}"
    exit 1
fi

if [ -d "public" ]; then
    echo -e "${GREEN}✓ Found public/ directory${NC}"
else
    echo -e "${RED}✗ public/ directory not found${NC}"
    exit 1
fi

# Check for required files
echo ""
echo -e "${YELLOW}Checking essential files...${NC}"
REQUIRED_FILES=(
    "src/App.jsx"
    "src/index.js"
    "public/index.html"
    ".env"
    "README.md"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓ Found ${file}${NC}"
    else
        echo -e "${RED}✗ Missing ${file}${NC}"
    fi
done

# Check for node_modules
echo ""
echo -e "${YELLOW}Checking node_modules...${NC}"
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓ node_modules/ exists${NC}"
    echo "  Dependencies appear to be installed"
else
    echo -e "${YELLOW}ℹ node_modules/ not found${NC}"
    echo "  Run 'npm install' to install dependencies"
fi

# Check .env file
echo ""
echo -e "${YELLOW}Checking environment variables...${NC}"
if [ -f ".env" ]; then
    echo -e "${GREEN}✓ Found .env file${NC}"
    if grep -q "REACT_APP_WEATHER_API_KEY" .env; then
        echo -e "${GREEN}✓ API keys configured${NC}"
    else
        echo -e "${YELLOW}ℹ API keys might not be configured${NC}"
    fi
else
    echo -e "${RED}✗ .env file not found${NC}"
    echo "  Create a .env file with API keys"
fi

# Check documentation
echo ""
echo -e "${YELLOW}Checking documentation...${NC}"
DOCS=(
    "README.md"
    "SETUP.md"
    "DEVELOPMENT.md"
    "PROJECT_SUMMARY.md"
    "VISUAL_GUIDE.md"
    "INDEX.md"
)

MISSING_DOCS=0
for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo -e "${GREEN}✓ Found ${doc}${NC}"
    else
        echo -e "${YELLOW}ℹ Missing ${doc}${NC}"
        ((MISSING_DOCS++))
    fi
done

# Summary
echo ""
echo -e "${BLUE}╔══════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║                  VERIFICATION SUMMARY                    ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════════════════╝${NC}"

# Check if all critical checks passed
CRITICAL_PASS=true
if [ ! -f "package.json" ] || [ ! -d "src" ] || [ ! -d "public" ]; then
    CRITICAL_PASS=false
fi

if [ "$CRITICAL_PASS" = true ]; then
    echo -e "${GREEN}✓ All critical checks passed!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. If node_modules doesn't exist, run: npm install"
    echo "  2. Start the app: npm start"
    echo "  3. Open http://localhost:3000"
    echo ""
    echo "Login with ANY credentials (e.g., demo@example.com / password)"
else
    echo -e "${RED}✗ Some critical checks failed${NC}"
    echo "Please ensure you're in the travel-planner directory"
    exit 1
fi

echo ""
echo -e "${GREEN}Setup verification complete! 🎉${NC}"
