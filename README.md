# 🚀 AgroYield App - Complete GitHub Deployment Guide

---

## **Step 1: Prepare Your Project for GitHub**

### **1.1 Create a .gitignore file**

In your **project root folder** (AI_Driven_Crop_Yield_Prediction), create a file named `.gitignore`:

```
# Environment variables
.env
.env.local
.env.*.local

# Backend
backend/__pycache__/
backend/*.pyc
backend/*.pyo
backend/venv/
backend/env/
backend/.venv
backend/history.db
backend/ml_model.pkl

# Frontend
frontend/node_modules/
frontend/.vite
frontend/dist/
frontend/.env
frontend/.env.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# OS
Thumbs.db
.DS_Store

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
```

**Why this matters:**
- ✅ Protects your API key (.env)
- ✅ Reduces repo size (removes node_modules, __pycache__)
- ✅ Keeps database file private (history.db)
- ✅ Keeps ML model local (ml_model.pkl)

---

## **Step 2: Create Important Config Files**

### **2.1 Backend - requirements.txt**

In your `backend` folder, create `requirements.txt`:

```
Flask==3.0.0
Flask-CORS==4.0.0
python-dotenv==1.0.0
groq==0.4.1
scikit-learn==1.3.0
numpy==1.24.0
pandas==2.0.0
joblib==1.3.0
```

**How to generate it automatically:**
```bash
cd backend
pip freeze > requirements.txt
```

---

### **2.2 Backend - .env.example**

In your `backend` folder, create `.env.example` (template for others):

```
GROQ_API_KEY=your_api_key_here
FLASK_ENV=development
DATABASE_URL=sqlite:///history.db
```

**Why:** Shows what environment variables are needed without exposing actual keys.

---

### **2.3 Frontend - .env.example**

In your `frontend` folder, create `.env.example`:

```
VITE_API_URL=http://localhost:5000
```

---

### **2.4 Root Directory - README.md**

In your **project root**, create `README.md`:

```markdown
# 🌾 AgroYield - AI-Driven Crop Yield Prediction

An intelligent farming assistant that helps farmers predict crop yields and get AI-powered farming advice.

## 🎯 Features

✅ User Authentication (Sign Up / Login)
✅ AI Chatbot for farming advice (powered by Groq)
✅ Crop Yield Prediction using ML Model
✅ User profile management
✅ Prediction history tracking

---

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- Git

---

## 🚀 Installation & Setup

### **1. Clone the Repository**
```bash
git clone https://github.com/YOUR_USERNAME/AI_Driven_Crop_Yield_Prediction.git
cd AI_Driven_Crop_Yield_Prediction
```

### **2. Backend Setup**

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Add your Groq API key to .env
# GROQ_API_KEY=your_actual_key_here

# Run Flask server
python app.py
```

Server will run on: `http://127.0.0.1:5000`

### **3. Frontend Setup**

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173/`

---

## 🧪 Testing the App

1. **Sign Up**: Create a new farmer account with name, phone, state, password
2. **Log In**: Use phone number and password
3. **Chatbot**: Ask farming-related questions
4. **Predictions**: Enter crop details and get yield predictions

---

## 📁 Project Structure

```
AI_Driven_Crop_Yield_Prediction/
├── backend/
│   ├── app.py                 # Flask main app
│   ├── chatbot.py             # Groq AI chatbot
│   ├── ml_model.pkl           # ML model (not in git)
│   ├── history.db             # Database (not in git)
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example           # Environment template
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Predict.jsx
│   │   │   └── Chatbot.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── .gitignore                 # Root gitignore
├── README.md                  # This file
└── LICENSE                    # Optional

```

---

## 🔐 Environment Variables

### **Backend (.env)**
```
GROQ_API_KEY=gsk_your_actual_key_here
FLASK_ENV=development
DATABASE_URL=sqlite:///history.db
```

### **Frontend (.env)**
```
VITE_API_URL=http://localhost:5000
```

---

## 🛠 API Endpoints

### **Authentication**
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### **Chatbot**
- `POST /api/chatbot` - Send message to AI chatbot

### **Predictions**
- `POST /api/predict` - Get crop yield prediction
- `GET /api/history` - Get prediction history

### **Analytics**
- `GET /api/analytics` - Get user analytics

---

## 📦 Technologies Used

**Backend:**
- Flask - Web framework
- SQLite - Database
- Groq API - AI Chatbot
- Scikit-learn - ML Model
- Python-dotenv - Environment management

**Frontend:**
- React - UI framework
- Vite - Build tool
- Axios - HTTP client
- CSS - Styling

---

## 🚀 Deployment

### **Deploy Backend (Render.com)**
1. Push code to GitHub
2. Create account on Render.com
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### **Deploy Frontend (Vercel)**
1. Push code to GitHub
2. Create account on Vercel
3. Connect GitHub repository
4. Set environment variables
5. Deploy

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## ❓ Troubleshooting

**Issue: ModuleNotFoundError: No module named 'backend'**
- Solution: Remove `from backend.` imports, use simple imports

**Issue: API key not working**
- Solution: Make sure .env file has correct GROQ_API_KEY

**Issue: CORS errors**
- Solution: Backend already has CORS enabled, make sure frontend uses correct API_URL

**Issue: Database errors**
- Solution: Delete history.db and restart the app to recreate it

---

## 📞 Support

If you face any issues, please create an issue on GitHub or contact the developer.

---

**Happy Farming! 🌾**
```

---

## **Step 3: Create GitHub Repository**

### **3.1 Create Repository on GitHub**

1. Go to **https://github.com/new**
2. Fill in:
   - **Repository name**: `AI_Driven_Crop_Yield_Prediction`
   - **Description**: `AI-Driven Crop Yield Prediction App with Chatbot`
   - **Public** (so others can see it)
   - **Add .gitignore**: Python
3. Click **Create Repository**

---

### **3.2 Push Your Code to GitHub**

Open your terminal in your **project root folder** and run:

```bash
# Initialize git (if not already done)
git init

# Add all files to git
git add .

# Create first commit
git commit -m "Initial commit: AgroYield app with Flask backend and React frontend"

# Add remote repository (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/AI_Driven_Crop_Yield_Prediction.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## **Step 4: Verify on GitHub**

1. Go to **https://github.com/YOUR_USERNAME/AI_Driven_Crop_Yield_Prediction**
2. Check if all files are there:
   - ✅ backend/ folder
   - ✅ frontend/ folder
   - ✅ .gitignore
   - ✅ README.md
3. Make sure `.env` file is NOT there (protected by .gitignore) ✅

---

## **Step 5: Before Deployment - Updates Needed**

For deployment, you'll need to update these files:

### **5.1 Backend - app.py Updates**

Change these lines:

```python
# BEFORE (development)
app.run(debug=True, host='127.0.0.1', port=5000)

# AFTER (production-ready)
if __name__ == '__main__':
    app.run(
        debug=os.getenv('FLASK_ENV') == 'development',
        host='0.0.0.0',
        port=int(os.getenv('PORT', 5000))
    )
```

### **5.2 Frontend - API URL Config**

Update your API calls to use environment variable:

```javascript
// In your API service file (e.g., api.js)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

### **5.3 Create Backend - Procfile (for Heroku/Render)**

In `backend` folder, create `Procfile`:

```
web: python app.py
```

### **5.4 Create Backend - runtime.txt**

In `backend` folder, create `runtime.txt`:

```
python-3.9.18
```

---

## **Step 6: Final GitHub Push**

After making these changes:

```bash
git add .
git commit -m "Add deployment configurations and documentation"
git push origin main
```

---

## **Next Steps - Deployment Options**

### **Option 1: Deploy Backend on Render.com** ⭐ EASIEST
- Free tier available
- Auto-deploy from GitHub
- PostgreSQL support

### **Option 2: Deploy Backend on Heroku**
- Easy deployment
- Good documentation
- Free tier limited

### **Option 3: Deploy Frontend on Vercel** ⭐ RECOMMENDED
- Optimized for React
- Super fast
- Free tier generous

---

## **Summary Checklist**

✅ Created `.gitignore` file  
✅ Created `requirements.txt` for backend  
✅ Created `.env.example` files  
✅ Created `README.md` with full documentation  
✅ Created GitHub repository  
✅ Pushed code to GitHub  
✅ Verified files on GitHub  
✅ Updated backend for production  
✅ Configured environment variables  

---

**You're ready for deployment! 🚀**

Next, follow the deployment guide for Render.com or Vercel.
