# AgriVision-AI

AgriVision-AI is a farmer-focused web application with phone-number/password accounts, farmer profile management, weather information, and machine-learning crop prediction.

## Project structure

- `backend/` — FastAPI, SQLAlchemy, PostgreSQL, JWT authentication, weather API, and crop model.
- `frontend/` — React and Vite application.
- `sofetware requirements specifications(SRS)/` — project SRS document.

## Requirements

- Python 3.12
- Node.js 22 or a compatible current LTS release
- PostgreSQL
- An OpenWeather API key for the weather feature

## Run locally (Windows PowerShell)

### 1. Backend

```powershell
cd backend
py -3.12 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set `DATABASE_URL`, `SECRET_KEY`, and `OPENWEATHER_API_KEY`. Generate a unique secret with `py -3.12 -c "import secrets; print(secrets.token_urlsafe(32))"` and replace `CHANGE_ME`; the backend rejects secrets shorter than 32 characters.

Start the API:

```powershell
python -m uvicorn app.main:app --reload
```

API root: `http://127.0.0.1:8000/`  
Swagger documentation: `http://127.0.0.1:8000/docs`

The backend creates missing SQLAlchemy tables at startup. New phone/password registrations also receive a farmer profile with “Not provided” placeholders for village, district, state, and crop; users can update these details in the Farmer Profile section. This startup step does not alter existing tables; schema changes still require reviewed migrations.

### 2. Frontend

Open a second PowerShell window:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).


## Tests

Run backend tests from `backend/` after installing the development requirements:

```powershell
python -m pip install -r requirements-dev.txt
python -m pytest app/ -v
```

Run the frontend production build from `frontend/`:

```powershell
npm ci
npm run build
npm run lint
```

## Environment variables

### Backend

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection URL |
| `SECRET_KEY` | Yes | Signs application JWTs; use a unique random secret of at least 32 characters |
| `ALGORITHM` | Yes | JWT algorithm; currently restricted to `HS256` |
| `CORS_ORIGINS` | Yes for deployment | Comma-separated exact frontend origins |
| `OPENWEATHER_API_KEY` | Weather feature | OpenWeather API key |

### Frontend

| Variable | Required | Purpose |
|---|---|---|
| `VITE_API_URL` | Production | Public base URL of the deployed backend, without a trailing slash |

## Deployment outline

1. Create a managed PostgreSQL database and keep its connection URL private.
2. Deploy the `backend/` directory as a Python web service. Install with `pip install -r requirements.txt` and start with `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
3. Set the backend environment variables in the hosting provider dashboard. Set `CORS_ORIGINS` to the exact deployed frontend origin.
4. Deploy the `frontend/` directory as a Vite static site. Set `VITE_API_URL` to the deployed backend URL before building; use `npm ci` and `npm run build`, and publish `dist/`.
5. Test registration, login, profile access, weather, crop prediction, refresh, and logout on the public site.

Do not commit `.env` files, real API keys, database backups, or production credentials. Do not use the development secret in production.

## Important limitations to verify before public use

- The crop model was serialized with scikit-learn 1.9.0; the backend requirements pin that version to reduce model compatibility risk.
- Weather results depend on a valid OpenWeather API key and its plan/quotas.
- The project currently creates missing database tables at application startup. It does not automatically migrate an existing schema.
- This project has not been security-audited or load-tested. Complete the deployment checklist and test with a non-sensitive test account before inviting users.
