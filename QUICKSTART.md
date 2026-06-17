# Quick Start Guide

## Prerequisites
- Node.js 20.13+ (or 22.12+)
- npm 10+

## Installation & Setup

### 1. Clone the repository (or extract zip)
```bash
cd collections-optimizer
```

### 2. Backend Setup
```bash
cd backend
npm install
```

**Create .env file** (or copy from .env.example):
```bash
PORT=5001
LLM_API_URL=https://llm-wrapper-741152993481.asia-south1.run.app/llm/query
LLM_API_TOKEN=lw_dROFyXFUyIZ4FXMIqxUs3RFcOPOyUoS8hnZWzqXtHlI
NODE_ENV=development
```

**Start the backend server:**
```bash
npm run dev
```

✅ Backend running on: **http://localhost:5001**

---

### 3. Frontend Setup (New Terminal)
```bash
cd frontend
npm install
```

**Start the frontend:**
```bash
npm run dev
```

✅ Frontend running on: **http://localhost:5173**

---

## Access the Application

Open your browser to: **http://localhost:5173**

You should see a table of 25 borrowers with automatic segmentation.

---

## Quick Test

1. **View Dashboard** - See all 25 borrowers segmented
2. **Click "Sarah Johnson"** - Willing but Delayed segment
3. **Click "Generate Message"** - AI creates empathetic SMS
4. **Click "Explain"** - See reasoning behind segmentation
5. **Try other borrowers** - Test different segments

---

## Troubleshooting

### Backend won't start
- **Port conflict**: Change PORT in `backend/.env` to 5002 or other available port
- **Also update** `frontend/src/services/api.js` to match the new port

### Frontend API errors
- Make sure backend is running first
- Check that ports match (backend .env PORT vs frontend api.js URL)

### Module not found errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Nodemon not found
```bash
cd backend
npm install nodemon --save-dev
```

---

## Key Endpoints

**Health Check:**
```bash
curl http://localhost:5001/health
```

**Get All Borrowers:**
```bash
curl http://localhost:5001/api/recommend/all
```

**Get Recommendation:**
```bash
curl -X POST http://localhost:5001/api/recommend \
  -H "Content-Type: application/json" \
  -d '{"borrowerId":"B001"}'
```

**Generate AI Message:**
```bash
curl -X POST http://localhost:5001/api/generate-message \
  -H "Content-Type: application/json" \
  -d '{"borrowerId":"B001"}'
```

---

## Next Steps

- Review the full [README.md](./README.md) for architecture details
- Check the demo script for interview presentation
- Push to GitHub and share the repo link

---

**Good luck with your interview! 🚀**
