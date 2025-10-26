# 🎓 Right Fit Matcher

> **Orbit AI Product Enhancement Challenge** - AI-powered university matching system using MERN stack

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green) ![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen) ![React](https://img.shields.io/badge/Frontend-React-blue) ![Bootstrap](https://img.shields.io/badge/UI-Bootstrap-purple)

## 📋 Overview

**Right Fit Matcher** helps students find their perfect university match based on GMAT/GRE scores, GPA, and work experience. Uses a weighted algorithm to calculate admission probabilities and categorizes universities as Safety, Target, or Reach.

### Why This Product?
- **High Impact**: Critical college selection decision
- **Data-Driven**: Quantifiable metrics with real insights
- **Scalable**: Easy to expand with more universities and factors

## ✨ Key Features

- 🎯 **Smart Matching** - Weighted algorithm (GMAT 40%, GPA 35%, Work Exp 25%)
- 🏫 **25+ Universities** - Top business schools with real data
- 📊 **Probability Calculation** - Realistic admission chances
- 🔐 **User Authentication** - JWT-based secure login
- 📝 **Search History** - Track and save searches
- 🎨 **Responsive UI** - Bootstrap 5 with modern design
- ⚡ **Advanced Filtering** - Sort and filter results

## 🛠️ Tech Stack

**Backend:** Node.js, Express, MongoDB, JWT, bcryptjs  
**Frontend:** React, React Router, Bootstrap, Axios  
**Database:** MongoDB with Mongoose

## 📁 Project Structure

```
right-fit-matcher/
├── backend/
│   ├── models/         # User, University, Search schemas
│   ├── routes/         # API endpoints (auth, universities, matches)
│   ├── middleware/     # Authentication & validation
│   ├── utils/          # Matching algorithm & seeder
│   └── server.js       # Main server
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Home, Login, Register, Dashboard
│   │   ├── context/    # Auth state management
│   │   └── services/   # API service layer
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd right-fit-matcher

# Backend Setup
cd backend
npm install
npm run seed    # Seed database with 25 universities
npm run dev     # Start on http://localhost:5000

# Frontend Setup (new terminal)
cd ../frontend
npm install
npm start       # Start on http://localhost:3000
```

### Environment Variables

**backend/.env**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rightfitmatcher
JWT_SECRET=your_secure_secret_key
NODE_ENV=development
```

**frontend/.env**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 💻 Usage

1. **Without Account**: Enter GMAT/GRE, GPA, work experience → Get matches
2. **With Account**: Register → Save profile → Track search history
3. **Filter Results**: Sort by match score, probability, or ranking
4. **View Details**: See strengths, weaknesses, and university stats

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (protected)
- `PUT /api/auth/profile` - Update profile (protected)

### Universities
- `GET /api/universities` - Get all universities
- `GET /api/universities/:id` - Get by ID
- `GET /api/universities/program/:type` - Filter by program

### Matches
- `POST /api/matches` - Get matched universities
- `GET /api/matches/history` - Search history (protected)

## 🧮 Matching Algorithm

**Formula:**
```
Match Score = (GMAT × 0.40) + (GPA × 0.35) + (Work Exp × 0.25)
Probability = Match Score × (Acceptance Rate / 100) × 1.5
```

**Categories:**
- **Safety**: Probability ≥ 70%
- **Target**: Probability 40-70%
- **Reach**: Probability < 40%

## 🎯 Product Enhancements

### Over Original Concept:
1. ✅ **Smarter Algorithm** - Multi-factor weighted scoring
2. ✅ **Better UX** - Color-coded categories, progress bars
3. ✅ **User Accounts** - Save profiles and history
4. ✅ **GRE Support** - Auto-conversion to GMAT equivalent
5. ✅ **Detailed Insights** - Strengths/weaknesses analysis
6. ✅ **Modern Design** - Gradient UI, animations, responsive
7. ✅ **Professional Code** - Clean architecture, error handling

## 🌐 Deployment

### Backend (Railway/Render/Heroku)
```bash
# Set environment variables in platform
MONGODB_URI=<your_atlas_uri>
JWT_SECRET=<secure_secret>
NODE_ENV=production
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy build folder
# Set REACT_APP_API_URL=<backend_url>/api
```

## 📊 Database Schema

**Users:** name, email, password, profile (gmatScore, gpa, workExperience, targetProgram)  
**Universities:** name, location, ranking, requirements, stats, tuition  
**Searches:** userId, searchParams, results, timestamp

## 🔧 Testing

```bash
# Test API health
curl http://localhost:5000/api/health

# Test matching
curl -X POST http://localhost:5000/api/matches \
  -H "Content-Type: application/json" \
  -d '{"gmatScore":720,"gpa":3.8,"workExperience":5,"programType":"MBA"}'
```

## 📝 Features Checklist

### Core Requirements ✅
- [x] Full-stack MERN application
- [x] RESTful API with 8+ endpoints
- [x] MongoDB with 3 normalized schemas
- [x] 25+ universities seeded
- [x] Advanced matching algorithm
- [x] Form validation (client & server)
- [x] Error handling & CORS
- [x] Responsive design

### Bonus Features ✅
- [x] User authentication (JWT)
- [x] Profile management
- [x] Search history
- [x] Advanced filtering & sorting
- [x] Loading states
- [x] Professional UI/UX

## 🎉 Submission

- **Product**: Right Fit Matcher (Enhanced)
- **Stack**: MERN (MongoDB, Express, React, Node.js)
- **UI**: Bootstrap 5 + Custom CSS
- **Database**: 25 universities with comprehensive data
- **Features**: 8 API endpoints, JWT auth, matching algorithm
- **Deployment**: Production-ready code

## 👨‍💻 Developer

Built for Orbit AI Product Enhancement Challenge  
**Deadline**: Monday EOD IST, October 27th, 2025

## 📞 Support

For issues or questions:
- Check environment variables are set correctly
- Ensure MongoDB is running
- Verify all dependencies installed
- Check console for errors

---

**🚀 Ready to find your perfect university match!**