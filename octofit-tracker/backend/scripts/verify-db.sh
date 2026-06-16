#!/bin/bash

# Verification script for OctoFit Tracker database
# Tests all API endpoints to verify seeded data

API_URL="http://localhost:8000/api"

echo "╔════════════════════════════════════════╗"
echo "║  OctoFit Tracker - Data Verification  ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to test endpoint
test_endpoint() {
    local endpoint=$1
    local description=$2
    
    echo -e "${BLUE}Testing:${NC} $description"
    echo "  Endpoint: GET $endpoint"
    
    response=$(curl -s "$API_URL$endpoint")
    count=$(echo "$response" | grep -o '"_id"' | wc -l)
    
    if [ $? -eq 0 ]; then
        echo -e "  ${GREEN}✓${NC} Response received"
        echo "  Records found: $count"
    else
        echo -e "  ${YELLOW}⚠${NC} Error fetching data"
    fi
    echo ""
}

# Check if API is running
echo "Checking API connectivity..."
if curl -s "$API_URL/health" > /dev/null; then
    echo -e "${GREEN}✓${NC} API is running on port 8000"
    echo ""
else
    echo -e "${YELLOW}⚠${NC} API is not running. Start it with: npm run dev"
    exit 1
fi

# Test all endpoints
test_endpoint "/health" "Health Check"
test_endpoint "/users" "All Users"
test_endpoint "/teams" "All Teams"
test_endpoint "/activities" "All Activities"
test_endpoint "/workouts" "All Workouts"
test_endpoint "/leaderboard/team" "Leaderboard"

# Display full health check
echo -e "${BLUE}Full Health Status:${NC}"
curl -s "$API_URL/health" | jq '.' 2>/dev/null || curl -s "$API_URL/health"
echo ""

echo "╔════════════════════════════════════════╗"
echo "║  Verification Complete                ║"
echo "╚════════════════════════════════════════╝"
echo ""
echo "Next steps:"
echo "  1. Review the seeded data in MongoDB Compass (mongodb://localhost:27017)"
echo "  2. Test API endpoints with curl or Postman"
echo "  3. Start the frontend: cd octofit-tracker/frontend && npm run dev"
