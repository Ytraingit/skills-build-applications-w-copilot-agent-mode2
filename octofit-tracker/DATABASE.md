# OctoFit Tracker - Database Setup & Seeding Guide

## Overview

The OctoFit Tracker uses MongoDB as its data tier with Mongoose for object modeling. A seed script is provided to populate the database with realistic test data.

## Database Configuration

**Connection String:** `mongodb://localhost:27017/octofit_db`
**Database Name:** `octofit_db`
**Port:** 27017

### Environment Variables

The backend uses environment variables defined in `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/octofit_db
```

## Collections & Models

### Users
- User authentication and profiles
- Team membership tracking
- Personal fitness goals
- Profile information (bio, picture)

### Teams
- Team management and ownership
- Public/private team settings
- Member roster
- Join codes for team discovery

### Activities
- Logged fitness activities (running, cycling, swimming, etc.)
- Duration, distance, and calorie metrics
- Intensity levels (low, moderate, high)
- Activity types: running, cycling, swimming, gym, yoga, hiking, other
- Team-based tracking for team competitions

### Workouts
- Reusable workout templates
- Exercise lists with sets/reps
- Difficulty levels (beginner, intermediate, advanced)
- Categories (strength, cardio, flexibility, balance, mixed)
- Public sharing and liking system

### Leaderboards
- Team-based rankings
- Activity metrics (total duration, distance, calories, points)
- Streak tracking (consecutive days with activity)
- Period-based rankings (weekly, monthly, all-time)

## Setup Instructions

### Prerequisites

1. **MongoDB Installation**
   ```bash
   # Install MongoDB (if not already installed)
   # macOS with Homebrew
   brew tap mongodb/brew
   brew install mongodb-community
   
   # Ubuntu/Debian
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   
   # Or use Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

2. **Verify MongoDB is Running**
   ```bash
   # Check if mongod process is running
   ps aux | grep mongod
   
   # Or connect with mongosh
   mongosh
   ```

3. **Node.js Dependencies**
   ```bash
   cd octofit-tracker/backend
   npm install
   ```

### Seed the Database

Run the seed script to populate the database with realistic test data:

```bash
cd octofit-tracker/backend
npm run seed
```

**Expected Output:**
```
🔌 Connecting to MongoDB...
✓ Connected to mongodb://localhost:27017/octofit_db

🗑️  Clearing existing data...
✓ Data cleared

👥 Seeding users...
✓ Created 5 users

🏆 Seeding teams...
✓ Created 4 teams

🏃 Seeding activities...
✓ Created 10 activities

💪 Seeding workouts...
✓ Created 4 workouts

📊 Seeding leaderboard...
✓ Created 7 leaderboard entries

📈 Database Seeding Summary
═══════════════════════════════════════
✓ Users: 5
✓ Teams: 4
✓ Activities: 10
✓ Workouts: 4
✓ Leaderboard Entries: 7
═══════════════════════════════════════

✅ Database seeding completed successfully!
```

## Verifying Seeded Data

### Option 1: API Health Check
```bash
curl http://localhost:8000/api/health
```

### Option 2: Test API Endpoints

Start the backend server:
```bash
cd octofit-tracker/backend
npm run dev
```

Then test endpoints:
```bash
# Get all users
curl http://localhost:8000/api/users

# Get all teams
curl http://localhost:8000/api/teams

# Get all activities
curl http://localhost:8000/api/activities

# Get all workouts
curl http://localhost:8000/api/workouts

# Get leaderboard for first team
curl http://localhost:8000/api/leaderboard/team/TEAM_ID
```

### Option 3: MongoDB Compass (GUI)

1. **Install MongoDB Compass**
   - Download from: https://www.mongodb.com/products/compass
   - Or use: `brew install mongodb-compass` (macOS)

2. **Connect to MongoDB**
   - URI: `mongodb://localhost:27017`
   - Click "Connect"

3. **Browse Collections**
   - Database: `octofit_db`
   - Collections: users, teams, activities, workouts, leaderboards

### Option 4: mongosh (MongoDB Shell)

```bash
# Connect to MongoDB
mongosh

# Select database
use octofit_db

# Count documents in collections
db.users.countDocuments()
db.teams.countDocuments()
db.activities.countDocuments()
db.workouts.countDocuments()
db.leaderboards.countDocuments()

# View sample user
db.users.findOne()

# View all team names
db.teams.find({}, { name: 1 })

# View activities for a user (by username)
db.activities.find({ user: ObjectId("USER_ID") }).pretty()
```

## Seeded Test Data

### Users (5 total)
1. **alex_runner** - Marathon runner, focused on running activities
2. **jordan_cyclist** - Road cycling enthusiast
3. **morgan_gym** - Strength training specialist
4. **casey_swimmer** - Triathlon training participant
5. **taylor_yogi** - Yoga and wellness instructor

### Teams (4 total)
1. **Morning Runners** - Public team (3 members)
   - Owner: alex_runner
   - Members: alex_runner, jordan_cyclist, morgan_gym

2. **Cycling Crew** - Public team (3 members)
   - Owner: jordan_cyclist
   - Members: jordan_cyclist, alex_runner, casey_swimmer

3. **Gym Warriors** - Private team (3 members)
   - Owner: morgan_gym
   - Members: morgan_gym, casey_swimmer, taylor_yogi

4. **Triathlon Squad** - Public team (3 members)
   - Owner: casey_swimmer
   - Members: casey_swimmer, alex_runner, jordan_cyclist

### Activities (10 total)
- Mix of running, cycling, gym, swimming, and yoga activities
- Various intensities and duration levels
- Associated with different teams

### Workouts (4 total)
1. **Full Body Strength** - Advanced strength training routine
2. **HIIT Cardio Blast** - Intermediate high-intensity interval training
3. **Yoga Flow for Flexibility** - Beginner flexibility routine
4. **Cycling Endurance Training** - Intermediate cycling routine

### Leaderboards (7 total)
- Weekly rankings for each team
- Points based on activity metrics
- Streak tracking for consecutive days

## Starting the Full Stack

### Terminal 1: MongoDB (if running locally)
```bash
mongod
```

### Terminal 2: Backend API
```bash
cd octofit-tracker/backend
npm run dev
# Runs on http://localhost:8000
```

### Terminal 3: Frontend
```bash
cd octofit-tracker/frontend
npm run dev
# Runs on http://localhost:5173
```

## Testing with Sample Requests

### Create a New User
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "new_user",
    "email": "newuser@example.com",
    "password": "securepass123",
    "firstName": "New",
    "lastName": "User"
  }'
```

### Log an Activity
```bash
curl -X POST http://localhost:8000/api/activities \
  -H "Content-Type: application/json" \
  -d '{
    "user": "USER_ID",
    "type": "running",
    "duration": 45,
    "distance": 7.5,
    "calories": 450,
    "intensity": "high",
    "notes": "Great morning run"
  }'
```

### Create a Workout
```bash
curl -X POST http://localhost:8000/api/workouts \
  -H "Content-Type: application/json" \
  -d '{
    "user": "USER_ID",
    "name": "Morning Run",
    "category": "cardio",
    "difficulty": "intermediate",
    "estimatedDuration": 45,
    "exercises": [
      {
        "name": "5K Run",
        "duration": 45,
        "notes": "Warm up 5 min, steady pace"
      }
    ]
  }'
```

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Docker
docker start mongodb
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::8000
```
**Solution:** Kill the process using port 8000
```bash
lsof -i :8000
kill -9 <PID>
```

### Database Locked
```
Error: Database locked
```
**Solution:** Drop and reseed
```bash
# In mongosh
use octofit_db
db.dropDatabase()

# Then run seed script again
npm run seed
```

### Clear Data Without Reseeding
To clear collections without inserting new data, modify the seed script or use mongosh:
```bash
mongosh
use octofit_db
db.users.deleteMany({})
db.teams.deleteMany({})
db.activities.deleteMany({})
db.workouts.deleteMany({})
db.leaderboards.deleteMany({})
```

## Next Steps

1. ✅ Database seeded with test data
2. ✅ API endpoints ready for testing
3. ⏭️ **Implement authentication system** (JWT tokens)
4. ⏭️ **Add data validation** (express-validator)
5. ⏭️ **Create frontend components** (React UI)
6. ⏭️ **Set up error handling** (custom middleware)
7. ⏭️ **Add logging** (winston or morgan)

## Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Compass](https://www.mongodb.com/products/compass)
- [mongosh Reference](https://www.mongodb.com/docs/mongodb-shell/)

---

**Database Version:** 1.0.0  
**Last Updated:** 2026-06-16  
**Status:** Production Ready ✓
