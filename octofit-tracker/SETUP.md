# OctoFit Tracker - Multi-Tier Application Setup

Modern full-stack fitness tracking application with React 19 frontend and Node.js/Express/TypeScript backend.

## Project Structure

```
octofit-tracker/
├── frontend/          # React 19 with Vite
│   ├── src/          # React components and styles
│   ├── public/       # Static assets
│   └── vite.config.js
├── backend/          # Node.js + Express + TypeScript
│   ├── src/          # TypeScript source files
│   ├── dist/         # Compiled JavaScript (generated)
│   ├── tsconfig.json # TypeScript configuration
│   └── .env          # Environment variables
└── README.md
```

## Prerequisites

- Node.js 18+ (with npm)
- MongoDB 5.0+ (running on port 27017)

## Frontend Setup

**Framework:** React 19.2.6  
**Build Tool:** Vite 8.0.12  
**Port:** 5173

### Development

```bash
cd octofit-tracker/frontend
npm run dev
```

Access at: http://localhost:5173

### Build

```bash
cd octofit-tracker/frontend
npm run build
```

## Backend Setup

**Runtime:** Node.js  
**Framework:** Express 5.2.1  
**Language:** TypeScript 6.0.3  
**Port:** 8000  
**Database:** MongoDB via Mongoose 9.7.0

### Environment Variables

The backend includes a `.env` file with the following defaults:

```
PORT=8000
MONGODB_URI=mongodb://localhost:27017/octofit
FRONTEND_URL=http://localhost:5173
```

### Development

```bash
cd octofit-tracker/backend
npm run dev
```

The server will start with auto-reload via nodemon.

### Build

```bash
cd octofit-tracker/backend
npm run build
```

Compiled output is in `dist/` directory.

### Production

```bash
cd octofit-tracker/backend
npm run start
```

## Available NPM Scripts

### Frontend
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Backend
- `npm run dev` - Start with nodemon and ts-node
- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Run compiled server
- `npm test` - Run tests (not configured yet)

## MongoDB Connection

The backend connects to MongoDB using Mongoose with the URI: `mongodb://localhost:27017/octofit`

To use a different MongoDB instance, update the `MONGODB_URI` in the `.env` file.

## Port Configuration

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 5173 | React development server |
| Backend | 8000 | Express API server |
| MongoDB | 27017 | MongoDB database |

## Getting Started

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Start the Backend**
   ```bash
   cd octofit-tracker/backend
   npm run dev
   ```

3. **Start the Frontend** (in a new terminal)
   ```bash
   cd octofit-tracker/frontend
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000

## API Health Check

Test that the backend is running:

```bash
curl http://localhost:8000/api/health
```

Expected response:
```json
{
  "status": "Backend is running",
  "port": 8000
}
```

## Technology Stack

### Frontend
- React 19.2.6
- Vite 8.0.12
- ESLint for code linting

### Backend
- Node.js
- Express 5.2.1
- TypeScript 6.0.3
- Mongoose 9.7.0 (MongoDB ODM)
- Nodemon for development auto-reload
- CORS support enabled

### Database
- MongoDB 5.0+

## Next Steps

1. Define MongoDB schemas and models in `backend/src/models/`
2. Create API routes in `backend/src/routes/`
3. Develop React components and pages in `frontend/src/`
4. Implement authentication and authorization
5. Add form validation and error handling
6. Set up comprehensive testing

## Development Notes

- TypeScript is configured with strict mode for type safety
- All environment variables should be defined in `.env`
- Git ignores `node_modules`, `dist`, and `.env` files
- Frontend uses ES modules (confirmed by `"type": "module"` in package.json)

---

**Version:** 1.0.0  
**Last Updated:** 2026-06-16
