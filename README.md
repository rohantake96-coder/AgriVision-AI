# 🌱 AgriVision-AI – AI-Powered Farmer Assistant

An AI-powered web application designed to support farmers with weather information, machine-learning-based crop recommendations, and farmer profile management.

**Live Demo:** https://agri-vision-ai-ttn9-two.vercel.app/

**GitHub Repository:** https://github.com/rohantake96-coder/AgriVision-AI

**Backend API Documentation:** https://agrivision-ai-zzkf.onrender.com/docs

## How It Works

1. **User Registration:** Farmers create an account using their details.
2. **Authentication:** Secure login using JWT-based authentication.
3. **Weather Information:** Retrieves weather information through the OpenWeather API.
4. **AI Crop Prediction:** Uses a machine learning model trained on an agricultural dataset obtained from Kaggle to generate crop recommendations.
5. **Farmer Profile:** Allows authenticated farmers to view their profile information.
6. **Dashboard:** Provides access to the application's main features through a user-friendly interface.

## Key Features

- User registration and login.
- JWT-based authentication.
- Weather information integration.
- Machine-learning-based crop prediction.
- Farmer profile management.
- Responsive user interface.
- REST API documentation using Swagger UI.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL (Neon) |
| ORM | SQLAlchemy |
| Authentication | JWT |
| Machine Learning | Python |
| Dataset Source | Kaggle |
| Weather API | OpenWeather API |
| Backend Deployment | Render |
| Frontend Deployment | Vercel |
| Database Hosting | Neon |

## Dataset and Model Training

- Used an agricultural dataset sourced from Kaggle.
- Prepared the dataset for machine learning model training.
- Trained a machine learning model using the available dataset.
- Integrated the trained model into the backend to generate crop recommendations.

**Dataset Source:** Kaggle (https://www.kaggle.com/)

## Project Architecture

```text
                 User
                  |
                  v
          React + Vite Frontend
               (Vercel)
                  |
                  v
             FastAPI Backend
               (Render)
                  |
          +-------+-------+
          |               |
          v               v
    PostgreSQL DB     ML Model
       (Neon)       Crop Prediction
          |
          v
     Farmer Data

     OpenWeather API
          |
          v
     Weather Information
```

## Project Structure

```text
AgriVision-AI/
│
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── models/
│   │   └── ...
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
```

## Deployment

The application is deployed using separate hosting platforms:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| PostgreSQL Database | Neon |
| Source Code | GitHub |

- **Vercel:** Hosts the React frontend.
- **Render:** Hosts the FastAPI backend.
- **Neon:** Provides the cloud-hosted PostgreSQL database.
- **GitHub:** Stores and manages the project source code.

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/rohantake96-coder/AgriVision-AI.git
cd AgriVision-AI
```

### 2. Backend setup

```bash
cd backend
py -3.12 -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
DATABASE_URL=your_postgresql_database_url
SECRET_KEY=your_secret_key
ALGORITHM=HS256
OPENWEATHER_API_KEY=your_openweather_api_key
```

Start the backend:

```bash
py -3.12 -m uvicorn app.main:app --reload
```

Backend: `http://127.0.0.1:8000`

API Documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite.

## Security Notes

- Never upload `.env` files or API keys to GitHub.
- Keep database credentials private.
- Use strong secret keys for JWT authentication.
- Use HTTPS for deployed application access.

## Limitations

- Crop recommendations depend on the training dataset and machine learning model.
- Weather information depends on the availability of the external API.
- Predictions are decision-support information, not guaranteed agricultural outcomes.
- Internet connectivity is required for the deployed application.

## Future Scope

- Add multilingual support for regional farmers.
- Improve crop recommendations using larger agricultural datasets.
- Include soil and crop health analysis.
- Introduce additional AI-powered agricultural assistance features.

## Project Status

**Deployed – Basic functional testing completed.**

Registration, login, dashboard, weather, crop prediction, farmer profile, and logout have been tested.

## Developer

**Rohan Sandip Take**

Diploma in Artificial Intelligence and Machine Learning

GitHub: https://github.com/rohantake96-coder

## 📜 License

This project is licensed under the **MIT License**. See the [LICENSE](https://github.com/rohantake96-coder/AgriVision-AI/blob/main/LICENSE) file for details.

---

⭐ If you find this project interesting, consider giving the repository a star!
