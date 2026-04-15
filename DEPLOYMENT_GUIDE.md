# TELE-MED - Deployment Guide

## Overview
This guide covers containerizing your application with Docker and deploying it for free on various platforms.

---

## Part 1: Containerization with Docker

### Step 1: Create Dockerfiles

#### Backend Dockerfile
Create `backend/Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Expose port
EXPOSE 5001

# Start the application
CMD ["node", "server.js"]
```

#### Frontend Dockerfile
Create `frontend/Dockerfile`:

```dockerfile
FROM node:18-alpine as build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files to nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Frontend nginx.conf
Create `frontend/nginx.conf`:

```nginx
server {
    listen 80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 2: Create Docker Compose

Create `docker-compose.yml` in root:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:6
    container_name: nabha-mongo
    restart: always
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_DATABASE: nabha-tele

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: nabha-backend
    restart: always
    ports:
      - "5001:5001"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongodb:27017/nabha-tele
      - PORT=5001
    depends_on:
      - mongodb
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: nabha-frontend
    restart: always
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

### Step 3: Create .dockerignore

Create `backend/.dockerignore`:
```
node_modules
npm-debug.log
.env
.git
.gitignore
```

Create `frontend/.dockerignore`:
```
node_modules
npm-debug.log
.env
.git
.gitignore
dist
```

### Step 4: Build and Run

```bash
# Build all containers
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

---

## Part 2: Free Deployment Options

### Option 1: Render.com (Recommended - Easiest)

**Pros:** Free tier, automatic deployments, managed database
**Cons:** Services sleep after inactivity

#### Steps:

1. **Create Account**: Go to https://render.com and sign up

2. **Deploy MongoDB**:
   - Click "New +" → "MongoDB"
   - Name: nabha-mongo
   - Free tier selected
   - Click "Create Database"
   - Copy the Internal Connection String

3. **Deploy Backend**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Name: nabha-backend
   - Root Directory: `backend`
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Add Environment Variables:
     - `MONGODB_URI`: [paste connection string]
     - `PORT`: 5001
     - `NODE_ENV`: production
   - Free tier selected
   - Click "Create Web Service"

4. **Deploy Frontend**:
   - Click "New +" → "Static Site"
   - Connect your GitHub repository
   - Name: nabha-frontend
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Add Environment Variable:
     - `VITE_API_URL`: [your backend URL]
   - Click "Create Static Site"

5. **Update Frontend API URL**:
   - In `frontend/src/api/axios.js`, update baseURL to use environment variable:
   ```javascript
   const api = axios.create({
     baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001'
   });
   ```

**Cost**: FREE (with limitations)
- Backend sleeps after 15 min inactivity
- 750 hours/month free
- MongoDB 500MB free

---

### Option 2: Railway.app

**Pros:** Easy deployment, good free tier
**Cons:** $5 credit/month (runs out quickly)

#### Steps:

1. **Create Account**: https://railway.app

2. **New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository

3. **Add MongoDB**:
   - Click "+ New"
   - Select "Database" → "MongoDB"
   - Copy connection string

4. **Configure Backend**:
   - Click on backend service
   - Settings → Root Directory: `backend`
   - Variables → Add:
     - `MONGODB_URI`
     - `PORT`: 5001
   - Deploy

5. **Configure Frontend**:
   - Click on frontend service
   - Settings → Root Directory: `frontend`
   - Build Command: `npm run build`
   - Start Command: `npx serve -s dist`
   - Variables → Add:
     - `VITE_API_URL`: [backend URL]
   - Deploy

**Cost**: $5 credit/month (FREE to start)

---

### Option 3: Fly.io

**Pros:** Good free tier, global deployment
**Cons:** Requires CLI, more complex setup

#### Steps:

1. **Install Fly CLI**:
```bash
curl -L https://fly.io/install.sh | sh
```

2. **Login**:
```bash
flyctl auth login
```

3. **Deploy Backend**:
```bash
cd backend
flyctl launch
# Follow prompts
# Name: nabha-backend
# Region: Choose closest
# PostgreSQL: No
# Redis: No
```

4. **Add MongoDB**:
```bash
flyctl postgres create
# Or use external MongoDB Atlas (free tier)
```

5. **Set Secrets**:
```bash
flyctl secrets set MONGODB_URI="your-connection-string"
```

6. **Deploy**:
```bash
flyctl deploy
```

7. **Repeat for Frontend**

**Cost**: FREE
- 3 shared-cpu-1x VMs
- 160GB outbound data transfer

---

### Option 4: Vercel (Frontend) + Render (Backend)

**Best for**: Separating frontend and backend

#### Frontend on Vercel:

1. Go to https://vercel.com
2. Import your GitHub repository
3. Framework: Vite
4. Root Directory: `frontend`
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Environment Variables:
   - `VITE_API_URL`: [your backend URL]
8. Deploy

#### Backend on Render:
Follow Render steps above for backend only

**Cost**: FREE
- Vercel: Unlimited bandwidth
- Render: 750 hours/month

---

### Option 5: MongoDB Atlas (Database Only)

**For any deployment**, use MongoDB Atlas for free database:

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create free cluster (M0)
4. Create database user
5. Whitelist IP: 0.0.0.0/0 (allow from anywhere)
6. Get connection string
7. Use in your deployment

**Cost**: FREE
- 512MB storage
- Shared RAM
- No credit card required

---

## Part 3: Environment Variables

### Backend .env (Production)
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/nabha-tele
PORT=5001
CORS_ORIGIN=https://your-frontend-url.com
```

### Frontend .env (Production)
```env
VITE_API_URL=https://your-backend-url.com
```

---

## Part 4: Deployment Checklist

### Before Deployment:

- [ ] Update CORS origins in backend
- [ ] Set production environment variables
- [ ] Update API URLs in frontend
- [ ] Test build locally: `npm run build`
- [ ] Remove console.logs
- [ ] Add error handling
- [ ] Set up MongoDB indexes
- [ ] Test with production database

### After Deployment:

- [ ] Test all features
- [ ] Check video calls work
- [ ] Verify Socket.io connection
- [ ] Test document upload
- [ ] Check mobile responsiveness
- [ ] Monitor logs for errors
- [ ] Set up custom domain (optional)

---

## Part 5: Custom Domain (Optional)

### On Render:
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records:
   - Type: CNAME
   - Name: www
   - Value: [your-app].onrender.com

### On Vercel:
1. Go to Settings → Domains
2. Add your domain
3. Follow DNS instructions

---

## Part 6: Monitoring & Logs

### Render:
- Dashboard → Logs tab
- Real-time log streaming
- Download logs

### Railway:
- Click on service → Logs
- Real-time updates

### Fly.io:
```bash
flyctl logs
```

---

## Part 7: Scaling (When Needed)

### Free Tier Limitations:

**Render:**
- Sleeps after 15 min inactivity
- First request takes ~30 seconds to wake

**Solutions:**
1. Use UptimeRobot to ping every 14 minutes
2. Upgrade to paid tier ($7/month)
3. Use multiple free services

---

## Part 8: CI/CD (Automatic Deployments)

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Render
      run: |
        curl -X POST ${{ secrets.RENDER_DEPLOY_HOOK }}
```

Add `RENDER_DEPLOY_HOOK` to GitHub Secrets.

---

## Recommended Setup for NABHA TELE

### Best Free Option:

1. **Frontend**: Vercel (unlimited bandwidth, fast)
2. **Backend**: Render (750 hours free)
3. **Database**: MongoDB Atlas (512MB free)
4. **Total Cost**: $0/month

### Steps:

1. Deploy MongoDB on Atlas
2. Deploy backend on Render
3. Deploy frontend on Vercel
4. Connect everything
5. Test thoroughly

### Expected Performance:
- First load: 2-5 seconds (cold start)
- Subsequent loads: <1 second
- Video calls: Real-time (Jitsi handles this)
- Suitable for: Demo, MVP, small user base

---

## Part 9: Production Optimizations

### Backend:
```javascript
// Add compression
const compression = require('compression');
app.use(compression());

// Add rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// Add helmet for security
const helmet = require('helmet');
app.use(helmet());
```

### Frontend:
```javascript
// Code splitting
const LazyComponent = lazy(() => import('./Component'));

// Image optimization
// Use WebP format
// Lazy load images
```

---

## Part 10: Troubleshooting

### Issue: CORS errors
**Solution**: Update backend CORS origin to match frontend URL

### Issue: Socket.io not connecting
**Solution**: Ensure WebSocket support enabled on hosting platform

### Issue: Video calls not working
**Solution**: Jitsi works independently, check browser permissions

### Issue: Database connection failed
**Solution**: Check MongoDB Atlas IP whitelist (use 0.0.0.0/0)

### Issue: Build fails
**Solution**: Check Node version compatibility (use 18.x)

---

## Summary

**Easiest Path**: Render (all-in-one)
**Best Performance**: Vercel + Render + Atlas
**Most Control**: Fly.io or Railway
**Cheapest**: All options are FREE!

**Recommended for TELE-MED**:
- Start with Render (easiest)
- Move to Vercel + Render when traffic grows
- Upgrade to paid tiers when needed ($7-15/month)

---

## Next Steps

1. Choose your deployment platform
2. Follow the specific guide above
3. Deploy and test
4. Share your live URL!
5. Monitor and optimize

**Your app will be live at**:
- Frontend: https://nabha-tele.vercel.app
- Backend: https://nabha-backend.onrender.com
- Total time: 30-60 minutes
- Total cost: $0
