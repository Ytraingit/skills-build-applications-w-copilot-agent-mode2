# OctoFit Tracker - API Documentation

## Base URL

- **Development:** `http://localhost:8000`
- **Production:** `https://{CODESPACE_NAME}-8000.app.github.dev` (in GitHub Codespaces)

## Authentication

Currently, the API does not require authentication. This will be implemented in future phases.

## Response Format

All responses are returned as JSON.

### Success Response Example
```json
{
  "message": "Operation successful",
  "data": {}
}
```

### Error Response Example
```json
{
  "message": "Error description",
  "error": "Error details"
}
```

## Endpoints

### Health Check

#### GET /api/health

Check if the API is running and retrieve connection information.

**Response:**
```json
{
  "status": "Backend is running",
  "port": 8000,
  "frontend": "http://localhost:5173",
  "timestamp": "2026-06-16T12:00:00Z"
}
```

---

## Users API

### GET /api/users

Get all users in the system.

**Response:**
```json
[
  {
    "_id": "user_id",
    "username": "john_doe",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "profile": {
      "bio": "Fitness enthusiast",
      "profilePicture": "url",
      "goals": ["run a 5k", "strength training"]
    },
    "teams": ["team_id"],
    "isActive": true,
    "createdAt": "2026-06-16T12:00:00Z",
    "updatedAt": "2026-06-16T12:00:00Z"
  }
]
```

---

### GET /api/users/:id

Get a specific user by ID.

**Parameters:**
- `id` (path): User ID

**Response:**
```json
{
  "_id": "user_id",
  "username": "john_doe",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "profile": {},
  "teams": ["team_id"],
  "isActive": true
}
```

---

### POST /api/users

Create a new user.

**Request Body:**
```json
{
  "username": "jane_doe",
  "email": "jane@example.com",
  "password": "securepassword123",
  "firstName": "Jane",
  "lastName": "Doe"
}
```

**Response:** `201 Created`
```json
{
  "message": "User created",
  "user": {}
}
```

---

### PUT /api/users/:id

Update a user's information.

**Parameters:**
- `id` (path): User ID

**Request Body:**
```json
{
  "firstName": "Jane",
  "profile": {
    "bio": "Updated bio"
  }
}
```

**Response:**
```json
{
  "message": "User updated",
  "user": {}
}
```

---

### DELETE /api/users/:id

Delete a user.

**Parameters:**
- `id` (path): User ID

**Response:**
```json
{
  "message": "User deleted"
}
```

---

## Teams API

### GET /api/teams

Get all teams.

**Response:**
```json
[
  {
    "_id": "team_id",
    "name": "Morning Runners",
    "description": "A group for early morning runners",
    "owner": {
      "_id": "user_id",
      "username": "john_doe",
      "email": "john@example.com"
    },
    "members": [
      {
        "_id": "user_id",
        "username": "jane_doe"
      }
    ],
    "isPublic": true
  }
]
```

---

### GET /api/teams/:id

Get a specific team.

**Parameters:**
- `id` (path): Team ID

**Response:** Same as GET /api/teams (single object)

---

### POST /api/teams

Create a new team.

**Request Body:**
```json
{
  "name": "Cycling Group",
  "description": "Weekend cyclists",
  "owner": "user_id",
  "isPublic": true
}
```

**Response:** `201 Created`
```json
{
  "message": "Team created",
  "team": {}
}
```

---

### PUT /api/teams/:id

Update a team.

**Parameters:**
- `id` (path): Team ID

**Request Body:**
```json
{
  "description": "Updated description"
}
```

**Response:**
```json
{
  "message": "Team updated",
  "team": {}
}
```

---

### POST /api/teams/:id/members

Add a member to a team.

**Parameters:**
- `id` (path): Team ID

**Request Body:**
```json
{
  "userId": "new_member_id"
}
```

**Response:**
```json
{
  "message": "Member added to team",
  "team": {}
}
```

---

### DELETE /api/teams/:id

Delete a team.

**Parameters:**
- `id` (path): Team ID

**Response:**
```json
{
  "message": "Team deleted"
}
```

---

## Activities API

### GET /api/activities

Get all activities.

**Response:**
```json
[
  {
    "_id": "activity_id",
    "user": {
      "_id": "user_id",
      "username": "john_doe"
    },
    "type": "running",
    "duration": 45,
    "distance": 7.5,
    "calories": 450,
    "intensity": "high",
    "date": "2026-06-16T06:00:00Z",
    "notes": "Great morning run",
    "team": "team_id"
  }
]
```

---

### GET /api/activities/user/:userId

Get activities for a specific user.

**Parameters:**
- `userId` (path): User ID

**Response:** Array of activities

---

### GET /api/activities/team/:teamId

Get activities for a specific team.

**Parameters:**
- `teamId` (path): Team ID

**Response:** Array of activities

---

### POST /api/activities

Create a new activity.

**Request Body:**
```json
{
  "user": "user_id",
  "type": "running",
  "duration": 45,
  "distance": 7.5,
  "calories": 450,
  "intensity": "high",
  "date": "2026-06-16T06:00:00Z",
  "notes": "Morning run",
  "team": "team_id"
}
```

**Activity Types:**
- `running`
- `cycling`
- `swimming`
- `gym`
- `yoga`
- `hiking`
- `other`

**Intensity Levels:**
- `low`
- `moderate`
- `high`

**Response:** `201 Created`
```json
{
  "message": "Activity created",
  "activity": {}
}
```

---

### PUT /api/activities/:id

Update an activity.

**Parameters:**
- `id` (path): Activity ID

**Response:**
```json
{
  "message": "Activity updated",
  "activity": {}
}
```

---

### DELETE /api/activities/:id

Delete an activity.

**Parameters:**
- `id` (path): Activity ID

**Response:**
```json
{
  "message": "Activity deleted"
}
```

---

## Workouts API

### GET /api/workouts

Get all workouts.

**Response:**
```json
[
  {
    "_id": "workout_id",
    "user": {
      "_id": "user_id",
      "username": "trainer_joe"
    },
    "name": "Full Body Strength",
    "description": "A complete workout routine",
    "exercises": [
      {
        "name": "Squats",
        "sets": 3,
        "reps": 10,
        "notes": "Heavy weight"
      }
    ],
    "difficulty": "intermediate",
    "category": "strength",
    "estimatedDuration": 60,
    "isPublic": true,
    "likes": ["user_id"]
  }
]
```

---

### GET /api/workouts/user/:userId

Get workouts created by a specific user.

**Parameters:**
- `userId` (path): User ID

**Response:** Array of workouts

---

### GET /api/workouts/category/:category

Get workouts by category.

**Parameters:**
- `category` (path): Workout category (`strength`, `cardio`, `flexibility`, `balance`, `mixed`)

**Response:** Array of workouts

---

### POST /api/workouts

Create a new workout.

**Request Body:**
```json
{
  "user": "user_id",
  "name": "HIIT Training",
  "description": "High intensity interval training",
  "exercises": [
    {
      "name": "Burpees",
      "sets": 4,
      "reps": 15,
      "notes": "Do as many as possible"
    }
  ],
  "difficulty": "advanced",
  "category": "cardio",
  "estimatedDuration": 30,
  "isPublic": true
}
```

**Difficulty Levels:**
- `beginner`
- `intermediate`
- `advanced`

**Categories:**
- `strength`
- `cardio`
- `flexibility`
- `balance`
- `mixed`

**Response:** `201 Created`
```json
{
  "message": "Workout created",
  "workout": {}
}
```

---

### PUT /api/workouts/:id

Update a workout.

**Parameters:**
- `id` (path): Workout ID

**Response:**
```json
{
  "message": "Workout updated",
  "workout": {}
}
```

---

### POST /api/workouts/:id/like

Like a workout.

**Parameters:**
- `id` (path): Workout ID

**Request Body:**
```json
{
  "userId": "user_id"
}
```

**Response:**
```json
{
  "message": "Workout liked",
  "workout": {}
}
```

---

### DELETE /api/workouts/:id

Delete a workout.

**Parameters:**
- `id` (path): Workout ID

**Response:**
```json
{
  "message": "Workout deleted"
}
```

---

## Leaderboard API

### GET /api/leaderboard/team/:teamId

Get the leaderboard for a team.

**Parameters:**
- `teamId` (path): Team ID
- `period` (query, optional): `weekly`, `monthly`, `all-time` (default: `weekly`)

**Response:**
```json
[
  {
    "_id": "leaderboard_id",
    "user": {
      "_id": "user_id",
      "username": "john_doe"
    },
    "rank": 1,
    "totalActivities": 15,
    "totalDuration": 720,
    "totalDistance": 120.5,
    "totalCalories": 7500,
    "points": 500,
    "streak": 7,
    "period": "weekly"
  }
]
```

---

### GET /api/leaderboard/:userId/position

Get a user's position on the leaderboard.

**Parameters:**
- `userId` (path): User ID
- `teamId` (query): Team ID
- `period` (query, optional): `weekly`, `monthly`, `all-time` (default: `weekly`)

**Response:**
```json
{
  "_id": "leaderboard_id",
  "user": {
    "_id": "user_id",
    "username": "john_doe"
  },
  "rank": 3,
  "totalActivities": 12,
  "points": 420
}
```

---

### POST /api/leaderboard

Create a leaderboard entry.

**Request Body:**
```json
{
  "team": "team_id",
  "user": "user_id",
  "period": "weekly"
}
```

**Response:** `201 Created`
```json
{
  "message": "Leaderboard entry created",
  "entry": {}
}
```

---

### PUT /api/leaderboard/:id

Update a leaderboard entry.

**Parameters:**
- `id` (path): Leaderboard entry ID

**Response:**
```json
{
  "message": "Leaderboard entry updated",
  "entry": {}
}
```

---

### DELETE /api/leaderboard/:id

Delete a leaderboard entry.

**Parameters:**
- `id` (path): Leaderboard entry ID

**Response:**
```json
{
  "message": "Leaderboard entry deleted"
}
```

---

## Testing the API

### Using curl

```bash
# Health check
curl http://localhost:8000/api/health

# Get all users
curl http://localhost:8000/api/users

# Create a user
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "secret123",
    "firstName": "John",
    "lastName": "Doe"
  }'

# Get user by ID
curl http://localhost:8000/api/users/USER_ID
```

### Using Postman

1. Create a new collection for OctoFit Tracker
2. Set the base URL: `http://localhost:8000/api`
3. Create requests for each endpoint
4. Use environment variables for dynamic data (user IDs, team IDs, etc.)

---

## Error Handling

The API uses standard HTTP status codes:

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request parameters
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

All errors return a JSON response with a `message` field describing the error.
