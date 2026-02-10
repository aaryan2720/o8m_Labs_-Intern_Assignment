# Project Setup Guide

Complete step-by-step guide to set up the Giakaa CMS project on your local machine.

## Prerequisites

Ensure you have the following installed:
- Node.js (v16 or higher) - [Download](https://nodejs.org/)
- MongoDB (v5.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- Git - [Download](https://git-scm.com/)
- A code editor (VS Code recommended)

## Step 1: Clone the Repository

```bash
git clone <repository-url>
cd o9n
```

## Step 2: Install Dependencies

### Option A: Install All at Once
```bash
npm install
npm run install:all
```

### Option B: Install Separately
```bash
# Root dependencies
npm install

# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install

# Return to root
cd ..
```

## Step 3: Setup Environment Variables

### Backend Environment
```bash
cd backend
copy .env.example .env   # Windows
# cp .env.example .env   # Mac/Linux
```

Edit `backend/.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/giakaa-cms
POSTGRES_URL=postgresql://localhost:5432/giakaa
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### Frontend Environment
```bash
cd ../frontend
copy .env.example .env   # Windows
# cp .env.example .env   # Mac/Linux
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000
```

## Step 4: Setup Databases

### MongoDB Setup

#### Windows
1. Install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. MongoDB should start automatically as a service
3. Verify with: `mongo --version`

#### Mac
```bash
# Install with Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

#### Linux
```bash
# Ubuntu/Debian
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongod
```

#### Docker (All Platforms)
```bash
docker run -d -p 27017:27017 --name mongodb-giakaa mongo:7.0
```

### PostgreSQL Setup (Optional)

PostgreSQL is configured but not required for basic functionality.

#### Windows/Mac/Linux
Download and install from [postgresql.org](https://www.postgresql.org/download/)

#### Docker
```bash
docker run -d -p 5432:5432 --name postgres-giakaa \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=giakaa \
  postgres:16-alpine
```

## Step 5: Verify Database Connections

### Test MongoDB Connection
```bash
# Connect to MongoDB
mongo

# Or with Docker
docker exec -it mongodb-giakaa mongo

# List databases
show dbs

# Exit
exit
```

### Test PostgreSQL Connection (if using)
```bash
psql -U postgres

# List databases
\l

# Exit
\q
```

## Step 6: Start Development Servers

### Option A: Start Both Servers Concurrently
```bash
cd o9n
npm run dev
```

This will start:
- Backend on http://localhost:5000
- Frontend on http://localhost:3000

### Option B: Start Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Step 7: Verify Installation

### Check Backend
1. Open browser: http://localhost:5000/health
2. Should see: `{"status":"OK","timestamp":"...","environment":"development"}`

### Check Frontend
1. Open browser: http://localhost:3000
2. Should see the Giakaa homepage

### Check Admin Panel
1. Navigate to: http://localhost:3000/admin
2. Should see the CMS dashboard

## Step 8: Create Sample Content

### Create Hero Slide
1. Go to http://localhost:3000/admin/hero
2. Click "Add New Hero Slide"
3. Fill in:
   - Title: "Welcome to Giakaa"
   - Description: "Empowering enterprises with AI"
   - Media URL: `https://images.unsplash.com/photo-1451187580459-43490279c0fa`
   - Media Type: Image
   - CTA Text: "Learn More"
   - CTA Link: "/blog"
   - Display Order: 0
4. Click "Create"

### Create Blog Post
1. Go to http://localhost:3000/admin/blogs
2. Click "New Blog Post"
3. Fill in content
4. Click "Save & Publish"
5. View on http://localhost:3000/blog

## Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000   # Windows
lsof -i :5000                  # Mac/Linux

# Kill the process if needed
taskkill /PID <PID> /F         # Windows
kill -9 <PID>                  # Mac/Linux
```

### Frontend won't start
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### MongoDB connection error
```bash
# Check if MongoDB is running
# Windows: Open Task Manager, look for "MongoDB"
# Mac: brew services list
# Linux: sudo systemctl status mongod

# Start MongoDB if not running
# Windows: Start from Services
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Module not found errors
```bash
# Reinstall all dependencies
npm run install:all
```

## Next Steps

1. Explore the admin panel at http://localhost:3000/admin
2. Create sample hero slides and blog posts
3. View the public site at http://localhost:3000
4. Check the API documentation in README.md
5. Review the code structure

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Changes reflect immediately
- Backend: Nodemon restarts server on file changes

### Database GUI Tools
- **MongoDB**: MongoDB Compass, Studio 3T
- **PostgreSQL**: pgAdmin, DBeaver

### Recommended VS Code Extensions
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- MongoDB for VS Code

## Docker Setup (Alternative)

If you prefer Docker for everything:

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

Access points remain the same:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

---

Need help? Check the [README.md](./README.md) or [Troubleshooting section](#troubleshooting)