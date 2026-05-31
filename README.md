# CarDekho AI Assistant

An AI-powered car buying assistant that helps confused buyers go from "I don't know what to buy" to a confident shortlist.

## Live Demo
- Frontend: https://cardekho-ai-three.vercel.app
- Backend: https://cardekho-ai-production.up.railway.app

## What I Built
A web app where buyers set their budget, fuel type, use case, and seat requirements. The backend filters 8,000+ real cars from the CarDekho dataset and sends the top matches to an LLM which picks the best 3 and explains why each suits the buyer specifically.

## What I Cut
- User accounts and saved shortlists
- Car comparison side by side
- User reviews and sentiment
- Filters for transmission type

## Tech Stack
- **Frontend:** React + Vite — fast to scaffold, no overhead
- **Backend:** FastAPI (Python) — easy to serve pandas data, async ready
- **AI:** Groq API (Llama 3.1) — free tier, fast inference
- **Dataset:** CarDekho CSV (8,128 cars)
- **Deploy:** Vercel (frontend) + Railway (backend)

## AI Tools Used
- Used Claude to scaffold boilerplate, debug errors, and structure the prompt
- Wrote the core recommendation prompt myself — that's the product thinking
- Reviewed all AI output before accepting, caught several import errors

## Run Locally

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
echo GROQ_API_KEY=your_key > .env
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## If I Had 4 More Hours
- Add a chat interface so buyers can refine ("make it cheaper", "I want an SUV")
- Show car images from web search
- Add a comparison table for the shortlisted cars
- Persist shortlists with a simple database