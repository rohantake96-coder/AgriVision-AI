# 🌱 AgriVision-AI

### AI-Powered Farmer Assistant

AgriVision-AI is a farmer-focused web application designed to support farmers through technology. It provides farmer profile management, secure phone-number/password authentication, weather information and machine-learning-based crop prediction.

## 🚀 Key Features

- **User Authentication:** Register and log in using a phone number and password.
- **Farmer Profile Management:** Create, view, update and delete farmer profiles.
- **Weather Information:** Access weather information using the OpenWeather API.
- **Crop Prediction:** Use a machine learning model for crop prediction.
- **REST API:** Backend services built with FastAPI.
- **Database Integration:** Store application data using PostgreSQL.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Authentication | JWT |
| Machine Learning | Scikit-learn |
| Weather API | OpenWeather API |

## 📁 Project Structure

```text
AgriVision-AI/
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── ml/
│   ├── migrations/
│   ├── requirements.txt
│   └── requirements-dev.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── sofetware requirements specifications(SRS)/
│   └── SRS.docx
│
├── .gitignore
├── LICENSE
└── README.md
```

## 💻 Requirements

- Python 3.12
- Node.js 22 or compatible LTS release
- PostgreSQL
- OpenWeather API key (for weather functionality)
- Git

## ⚙️ Installation and Setup

### 1. Clone the repository

```powershell
git clone https://github.com/rohantake96-coder/AgriVision-AI.git
cd AgriVision-AI
```

### 2. Backend Setup

```powershell
cd backend
py -3.12 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Configure `backend/.env` with your PostgreSQL connection URL, a unique secret key and your OpenWeather API key.

Generate a secure secret key:

```powershell
py -3.12 -c "import secrets; print(secrets.token_urlsafe(32))"
```

Replace `CHANGE_ME` in your `.env` file with the generated value.

Start the backend:

```powershell
python -m uvicorn app.main:app --reload
```

Backend URLs:

- API: http://127.0.0.1:8000/
- Swagger API Documentation: http://127.0.0.1:8000/docs

**Database note:** The application creates missing SQLAlchemy tables at startup. It does not automatically migrate existing database schemas. Schema changes require reviewed migrations.

New registrations also receive a farmer profile with placeholder details that can be updated through the Farmer Profile section.

### 3. Frontend Setup

Open a second PowerShell terminal:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Open the local URL displayed by Vite, normally:

http://localhost:5173

## 🧪 Testing

### Backend Tests

From the `backend/` directory:

```powershell
python -m pip install -r requirements-dev.txt
python -m pytest app/ -v
```

### Frontend Build and Lint

From the `frontend/` directory:

```powershell
npm ci
npm run build
npm run lint
```

## 🔐 Environment Variables

### Backend Configuration

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection URL |
| `SECRET_KEY` | Secret used for JWT signing; minimum 32 characters |
| `ALGORITHM` | JWT signing algorithm (`HS256`) |
| `CORS_ORIGINS` | Comma-separated list of allowed frontend origins |
| `OPENWEATHER_API_KEY` | API key for weather information |

### Frontend Configuration

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Base URL of the deployed backend API |

Keep all actual credentials in local environment files or hosting-provider environment settings. Never commit them to GitHub.

## ☁️ Deployment Overview

The application can be deployed using separate frontend and backend hosting services.

1. Create a managed PostgreSQL database.
2. Deploy the FastAPI backend as a Python web service.
3. Configure the backend environment variables.
4. Set `CORS_ORIGINS` to the exact deployed frontend origin.
5. Deploy the React frontend as a static website.
6. Set `VITE_API_URL` to the deployed backend URL before building.
7. Test registration, login, farmer profiles, weather information and crop prediction on the deployed application.

Backend start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Frontend build command:

```bash
npm ci
npm run build
```

Publish the generated `dist/` directory.

## ⚠️ Important Limitations

- The crop prediction model was serialized using Scikit-learn 1.9.0. The backend requirements pin this version to reduce compatibility issues.
- Weather functionality depends on a valid OpenWeather API key and its usage limits.
- Database table creation at startup does not replace database migrations.
- The application has not undergone a professional security audit or load testing.
- Deployment configuration and live application behavior must be verified before inviting real users.

## 📄 Project Documentation

The Software Requirements Specification (SRS) document is available in:

`sofetware requirements specifications(SRS)/SRS.docx`

## 🔒 License

Copyright © 2026 Rohan Sandip Take.

All Rights Reserved. See the [LICENSE](LICENSE) file for details.

---

**AgriVision-AI — Bringing Artificial Intelligence closer to farmers.** 🌱