# Weather to Stay or Not - Warden Assignment

A full-stack property search application with real-time weather-based filtering, built with Express.js, Next.js, TypeScript, and PostgreSQL.

## 🎯 Overview

This application helps users find properties based on current weather conditions. Users can filter properties by temperature, humidity, and weather conditions (Clear, Cloudy, Rainy, Snow, Drizzle) using live weather data from Open-Meteo API.

## 🏗️ Architecture

### Backend (Express.js + TypeScript)

- **MVC Architecture**: Clean separation of concerns
- **Prisma ORM**: Type-safe database access
- **Weather Service**: Real-time weather data integration with caching
- **Error Handling**: Centralized error management with Winston logging
- **Validation**: Request validation middleware

### Frontend (Next.js + TypeScript)

- **App Router**: Modern Next.js routing
- **Tailwind CSS**: Utility-first styling
- **Real-time Filtering**: Debounced search and instant filter updates
- **Responsive Design**: Mobile-first approach

### Key Features

✅ Text search by property name, city, or state  
✅ Temperature range filtering (-20°C to 50°C)  
✅ Humidity range filtering (0% to 100%)  
✅ Weather condition filtering (WMO codes)  
✅ Real-time weather data with 30-minute caching  
✅ Comprehensive error handling and validation  
✅ Request logging and monitoring

---

## 📁 Project Structure

```
warden-test-one/
├── src/                          # Backend (Express.js)
│   ├── server.ts                 # Entry point
│   ├── app.ts                    # Express app setup
│   ├── config/                   # Configuration files
│   ├── controllers/              # Request handlers
│   ├── services/                 # Business logic
│   │   ├── property.service.ts   # Property operations
│   │   └── weather.service.ts    # Weather API integration
│   ├── middlewares/              # Custom middleware
│   ├── routes/                   # API routes
│   ├── types/                    # TypeScript types
│   ├── utils/                    # Utility functions
│   └── database/                 # Prisma client
│
├── frontend/                     # Frontend (Next.js)
│   ├── app/                      # App router pages
│   ├── components/               # React components
│   │   ├── SearchBar.tsx
│   │   ├── WeatherFilters.tsx
│   │   ├── PropertyCard.tsx
│   │   └── PropertyGrid.tsx
│   ├── services/                 # API service
│   └── types/                    # TypeScript types
│
├── prisma/                       # Database
│   ├── schema.prisma
│   └── migrations/
│
├── logs/                         # Application logs
├── .env.example                  # Environment template
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (or use provided readonly credentials)
- Git

### Installation

#### 1. Clone the repository

```bash
git clone <your-repo-url>
cd warden-test-one
```

#### 2. Install backend dependencies

```bash
npm install
```

#### 3. Install frontend dependencies

```bash
cd frontend
npm install
cd ..
```

#### 4. Setup environment variables

**Backend (.env):**

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
##  Database
DATABASE_URL=mysql://candidate_user:StrongPassword!123@arden-dev.c52ea4c0y1ao.ap-south-1.rds.amazonaws.com:3306/warden_test_one?connection_limit=30&pool_timeout=30
PORT=5000

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Logging
LOG_LEVEL=info

env.local - frontend setup
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Frontend (frontend/.env.local):**

```bash
cd frontend
cp .env.local.example .env.local
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

#### 5. Generate Prisma Client

```bash
npm run prisma:gen
```

#### 6. Run database migrations (if using your own database)

```bash
npm run prisma:migrate
```

---

## 🎬 Running the Application

### Option 1: Run Both Servers Concurrently

```bash
npm run dev:all
```

### Option 2: Run Separately (Recommended for Development)

**Terminal 1 - Backend:**

```bash
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

---

## 📡 API Endpoints

### Health Check

```http
GET /api/health
```

### Get Properties

```http
GET /api/properties
```

**Query Parameters:**
| Parameter | Type | Range/Options | Description |
|-----------|------|---------------|-------------|
| `searchText` | string | - | Search by name, city, or state |
| `minTemp` | number | -20 to 50 | Minimum temperature (°C) |
| `maxTemp` | number | -20 to 50 | Maximum temperature (°C) |
| `minHumidity` | number | 0 to 100 | Minimum humidity (%) |
| `maxHumidity` | number | 0 to 100 | Maximum humidity (%) |
| `weatherCondition` | string | Clear, Cloudy, Drizzle, Rainy, Snow | Weather condition filter |

**Example Requests:**

```bash
# Get all properties
curl http://localhost:5000/api/properties

# Search by city
curl "http://localhost:5000/api/properties?searchText=San"

# Filter by temperature
curl "http://localhost:5000/api/properties?minTemp=15&maxTemp=25"

# Filter by weather condition
curl "http://localhost:5000/api/properties?weatherCondition=Clear"

# Combined filters
curl "http://localhost:5000/api/properties?searchText=New&minTemp=10&maxTemp=30&weatherCondition=Cloudy"
```

**Response Format:**

```json
{
  "success": true,
  "data": {
    "properties": [
      {
        "id": "1",
        "name": "Sunset Apartments",
        "city": "San Francisco",
        "state": "California",
        "latitude": 37.7749,
        "longitude": -122.4194,
        "address": "123 Market St",
        "zipCode": "94102",
        "weather": {
          "temperature": 18.5,
          "humidity": 65,
          "weatherCode": 0,
          "condition": "Clear"
        }
      }
    ],
    "count": 15,
    "filters": {
      "minTemp": 15,
      "maxTemp": 25
    }
  }
}
```

---

## 🧪 Testing

### Backend Testing (Postman/Thunder Client)

1. Import the Postman collection from `docs/postman_collection.json`
2. Run tests for all endpoints
3. Verify weather data integration
4. Test error handling scenarios

### Manual Testing Checklist

- [ ] Server starts successfully
- [ ] Health endpoint responds
- [ ] Get all properties works
- [ ] Text search filters correctly
- [ ] Temperature filters work
- [ ] Humidity filters work
- [ ] Weather condition filters work
- [ ] Combined filters work correctly
- [ ] Weather data is fetched and cached
- [ ] Error validation works
- [ ] Frontend connects to backend
- [ ] UI filters update correctly
- [ ] Property cards display weather data

---

## 🏗️ Database Schema

```prisma
model Property {
  id        String   @id @default(uuid())
  name      String
  city      String
  state     String
  latitude  Float
  longitude Float
  address   String?
  zipCode   String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Schema Changes

No schema changes were made to the original database. The weather data is fetched in real-time and not stored in the database.

---

## 🎨 Technical Decisions

### 1. Weather Data Caching

**Decision**: Cache weather data for 30 minutes per location  
**Reasoning**:

- Weather doesn't change frequently enough to warrant real-time calls
- Reduces API load and improves response time
- 30 minutes provides good balance between freshness and performance

### 2. Backend vs Frontend Filtering

**Decision**: Backend handles weather filtering  
**Reasoning**:

- Weather API calls should be server-side (security, performance)
- Reduces frontend payload size
- Enables better error handling and logging

### 3. Property Fetch Limit

**Decision**: Fetch up to 100 properties when weather filters are applied, return top 20  
**Reasoning**:

- Ensures enough properties pass weather filters
- Balances between data freshness and API costs
- Provides consistent user experience

### 4. WMO Weather Code Mapping

**Decision**: Group WMO codes into 5 user-friendly categories  
**Reasoning**:

- Simplifies user experience
- Aligns with product requirements
- Easy to extend with more conditions

---

### Backend Build

```bash
npm run build
npm start
```

### Frontend Build

```bash
cd frontend
npm run build
npm start
```

---

## 🐛 Troubleshooting

### Backend Issues

**Server won't start:**

```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill the process if needed
kill -9 <PID>
```

**Database connection error:**

- Verify DATABASE_URL is correct
- Check database is running
- Ensure network access to database

**Weather API not working:**

- Check internet connection
- Verify Open-Meteo API status
- Check logs for detailed error messages

### Frontend Issues

**Can't connect to backend:**

- Verify backend is running on port 5000
- Check NEXT_PUBLIC_API_URL in .env.local
- Check CORS configuration in backend

**Properties not loading:**

- Open browser console for errors
- Verify API endpoint returns data
- Check network tab for failed requests

---

## 📝 Logging

Logs are stored in the `logs/` directory:

- `combined.log`: All logs
- `error.log`: Error logs only

View logs in real-time:

```bash
tail -f logs/combined.log
```
