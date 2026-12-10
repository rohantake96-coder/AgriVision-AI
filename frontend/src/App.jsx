import { useRef, useState } from "react";
import { getWeather } from "./services/weatherApi";
import { predictCrop } from "./services/cropApi";
import cropInfo from "./services/cropInfo";
import { loginUser } from "./services/authApi";
import { registerUser } from "./services/registerApi";
import {
  getFarmer,
  updateFarmer,
  deleteFarmer,
} from "./services/farmerApi";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
    // ================= AUTHENTICATION =================
  const [isLoggedIn, setIsLoggedIn] = useState(
   () => Boolean(localStorage.getItem("access_token"))
  );
  // ================= FARMER PROFILE =================
  const [farmerProfile, setFarmerProfile] = useState(null);
  const [isEditingFarmer, setIsEditingFarmer] = useState(false);
  const [farmerLoading, setFarmerLoading] = useState(false);
  const [farmerError, setFarmerError] = useState("");
  const [farmerId, setFarmerId] = useState(
  () => Number(localStorage.getItem("farmer_id")) || null
  );
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loadingLogin, setLoadingLogin] = useState(false);
  // ================= REGISTRATION =================
  const [showRegister, setShowRegister] = useState(false);
  const [registerName, setRegisterName] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");
  const [loadingRegister, setLoadingRegister] = useState(false);
  // ================= REGISTER =================

const handleRegister = async (e) => {
  e.preventDefault();

  setRegisterError("");
  setRegisterSuccess("");

  if (
    !registerName.trim() ||
    !registerPhone.trim() ||
    !registerPassword.trim()
  ) {
    setRegisterError("Please fill in all the fields.");
    return;
  }

  if (!/^\d{10}$/.test(registerPhone)) {
    setRegisterError("Phone number must contain exactly 10 digits.");
    return;
  }

  if (registerPassword.length < 6) {
    setRegisterError("Password must be at least 6 characters.");
    return;
  }

  setLoadingRegister(true);

  try {
    await registerUser(
      registerName,
      registerPhone,
      registerPassword
    );

    setRegisterSuccess(
      "Registration successful! You can now login."
    );

    setRegisterName("");
    setRegisterPhone("");
    setRegisterPassword("");
  } catch (error) {
    console.error(error);
    setRegisterError(
      error.message || "Registration failed."
    );
  } finally {
    setLoadingRegister(false);
  }
};
    // ================= LOGIN =================

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoginError("");

    if (!loginPhone.trim() || !loginPassword.trim()) {
      setLoginError("Please enter phone number and password.");
      return;
    }

    setLoadingLogin(true);

    try {
      const data = await loginUser(loginPhone, loginPassword);

      localStorage.setItem("access_token", data.access_token);
      setFarmerId(data.farmer_id);
      localStorage.setItem("farmer_id", data.farmer_id);
      loadFarmerProfile(data.farmer_id);

      setIsLoggedIn(true);
      setLoginPhone("");
      setLoginPassword("");
    } catch (error) {
      console.error(error);
      setLoginError(error.message || "Login failed.");
    } finally {
      setLoadingLogin(false);
    }
  };
  // ================= LOGOUT =================

const handleLogout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("farmer_id");
  setIsLoggedIn(false);
};
// ================= FARMER PROFILE =================

// ================= FARMER PROFILE =================

const loadFarmerProfile = async (farmerId) => {
  if (!farmerId) {
    setFarmerError("Farmer profile is not available.");
    return;
  }

  setFarmerLoading(true);
  setFarmerError("");

  try {
    const data = await getFarmer(farmerId);
    setFarmerProfile(data);
  } catch (error) {
    console.error(error);
    setFarmerError(
      error.message || "Failed to load farmer profile."
    );
  } finally {
    setFarmerLoading(false);
  }
};
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState("");
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [weatherApplied, setWeatherApplied] = useState(false);

  const [cropData, setCropData] = useState({
    Nitrogen: "",
    Phosphorus: "",
    Potassium: "",
    Temperature: "",
    Humidity: "",
    pH_Value: "",
    Rainfall: "",
  });

  const [prediction, setPrediction] = useState("");
  const [confidence, setConfidence] = useState(null);
  const [topCrops, setTopCrops] = useState([]);
  const [selectedCropInfo, setSelectedCropInfo] = useState(null);
  const [cropError, setCropError] = useState("");
  const [loadingCrop, setLoadingCrop] = useState(false);
  const predictionSectionRef = useRef(null);

  // ================= WEATHER =================

  const handleWeather = async () => {
    if (!city.trim()) {
      setWeatherError("Please enter a city name.");
      return;
    }

    setWeatherError("");
    setWeather(null);
    setWeatherApplied(false);
    setLoadingWeather(true);

    try {
      const token = localStorage.getItem("access_token");

      if (!token) {
       throw new Error("Please log in again.");
      }

      const data = await getWeather(city, token);
setWeather(data);

// Automatically use weather data in crop prediction
setCropData((prev) => ({
  ...prev,
  Temperature: data.temperature ?? "",
  Humidity: data.humidity ?? "",
}));
    } catch (error) {
      console.error(error);
      setWeatherError("Unable to get weather data. Please try again.");
    } finally {
      setLoadingWeather(false);
    }
  };

  // ================= CROP INPUT =================

  const handleCropChange = (e) => {
    setCropData({
      ...cropData,
      [e.target.name]: e.target.value,
    });
  };
  // ================= USE WEATHER DATA =================

  const handleUseWeatherData = () => {
    if (!weather) {
      setCropError("Please check the weather first.");
      return;
    }

    setCropData((prev) => ({
      ...prev,
      Temperature: weather.temperature ?? "",
      Humidity: weather.humidity ?? "",
    }));

    setCropError("");
    setWeatherApplied(true);

    setTimeout(() => {
      predictionSectionRef.current?.scrollIntoView({
       behavior: "smooth",
       block: "start",
      });
    }, 300);
 };
  // ================= RESET CROP FORM =================

  const handleResetCrop = () => {
    setCropData({
      Nitrogen: "",
      Phosphorus: "",
      Potassium: "",
      Temperature: "",
      Humidity: "",
      pH_Value: "",
      Rainfall: "",
    });

    setPrediction("");
    setConfidence(null);
    setTopCrops([]);
    setSelectedCropInfo(null);
    setCropError("");
  };

  // ================= CROP PREDICTION =================

  const handleCropPrediction = async () => {
    setCropError("");
    setPrediction("");
    setConfidence(null);
    setSelectedCropInfo(null);
    setTopCrops([]);
    const values = Object.values(cropData);

    if (values.some((value) => value === "")) {
      setCropError("Please fill in all the fields.");
      return;
    }
    // Validate agricultural values
    const nitrogen = Number(cropData.Nitrogen);
    const phosphorus = Number(cropData.Phosphorus);
    const potassium = Number(cropData.Potassium);
    const temperature = Number(cropData.Temperature);
    const humidity = Number(cropData.Humidity);
    const ph = Number(cropData.pH_Value);
    const rainfall = Number(cropData.Rainfall);

    if (nitrogen < 0 || nitrogen > 300) {
      setCropError("Nitrogen must be between 0 and 300.");
      return;
    }

    if (phosphorus < 0 || phosphorus > 300) {
      setCropError("Phosphorus must be between 0 and 300.");
      return;
    }

    if (potassium < 0 || potassium > 300) {
      setCropError("Potassium must be between 0 and 300.");
      return;
    }

    if (temperature < -50 || temperature > 60) {
      setCropError("Temperature must be between -50°C and 60°C.");
      return;
    }

    if (humidity < 0 || humidity > 100) {
      setCropError("Humidity must be between 0% and 100%.");
      return;
    }

    if (ph < 0 || ph > 14) {
      setCropError("Soil pH must be between 0 and 14.");
      return;
    }

    if (rainfall < 0 || rainfall > 1000) {
      setCropError("Rainfall must be between 0 and 1000 mm.");
      return;
    }

    setLoadingCrop(true);

    try {
      const data = {
        Nitrogen: Number(cropData.Nitrogen),
        Phosphorus: Number(cropData.Phosphorus),
        Potassium: Number(cropData.Potassium),
        Temperature: Number(cropData.Temperature),
        Humidity: Number(cropData.Humidity),
        pH_Value: Number(cropData.pH_Value),
        Rainfall: Number(cropData.Rainfall),
      };

      const token = localStorage.getItem("access_token");

      if (!token) {
  throw new Error("Please log in again.");
      }

      const result = await predictCrop(data, token);

      console.log("Crop API Response:", result);

setPrediction(
  result.predicted_crop ||
  result.crop ||
  result.prediction ||
  result.crop_name ||
  result.recommended_crop ||
  result.recommendation ||
  "No prediction received"
);

setConfidence(result.confidence ?? null);
setTopCrops(result.top_3 ?? []);
const cropKey = String(
  result.recommended_crop || ""
).toLowerCase().replace(/\s+/g, "");

setSelectedCropInfo(cropInfo[cropKey] ?? null);
    } catch (error) {
      console.error(error);
      setCropError("Unable to predict crop. Please try again.");
    } finally {
      setLoadingCrop(false);
    }
  };

  return (
    <div className="app">
            {!isLoggedIn && (
        <div className="login-overlay">
          <div className="login-card">

            <div className="login-icon">🌾</div>

            <h2>Welcome to AgriVision-AI</h2>

            <p className="login-subtitle">
              Login to access your smart farming assistant
            </p>

            <form onSubmit={handleLogin}>

              <label>Phone Number</label>

              <input
                type="tel"
                placeholder="Enter phone number"
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                maxLength="10"
              />

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />

              {loginError && (
                <div className="login-error">
                  ⚠️ {loginError}
                </div>
              )}

              <button
                type="submit"
                className="login-button"
                disabled={loadingLogin}
              >
                {loadingLogin ? "Logging in..." : "Login →"}
              </button>

              <button
                type="button"
                className="register-link-button"
                onClick={() => {
                  setShowRegister(true);
                  setLoginError("");
                }}
              >
                Don't have an account? <strong>Create Account</strong>
              </button>

            </form>
            {showRegister && (
  <div className="register-form">

    <h3>Create Farmer Account</h3>

    <p className="register-subtitle">
      Register to use AgriVision-AI
    </p>

    <form onSubmit={handleRegister}>

      <label>Full Name</label>

      <input
        type="text"
        placeholder="Enter your name"
        value={registerName}
        onChange={(e) => setRegisterName(e.target.value)}
      />

      <label>Phone Number</label>

      <input
        type="tel"
        placeholder="Enter 10-digit phone number"
        value={registerPhone}
        onChange={(e) =>
          setRegisterPhone(e.target.value.replace(/\D/g, ""))
        }
        maxLength="10"
      />

      <label>Password</label>

      <input
        type="password"
        placeholder="Minimum 6 characters"
        value={registerPassword}
        onChange={(e) => setRegisterPassword(e.target.value)}
      />

      {registerError && (
        <div className="login-error">
          ⚠️ {registerError}
        </div>
      )}

      {registerSuccess && (
        <div className="register-success">
          ✅ {registerSuccess}
        </div>
      )}

      <button
        type="submit"
        className="login-button"
        disabled={loadingRegister}
      >
        {loadingRegister ? "Creating Account..." : "Create Account →"}
      </button>

    </form>

    <button
      type="button"
      className="back-login-button"
      onClick={() => {
        setShowRegister(false);
        setRegisterError("");
        setRegisterSuccess("");
      }}
    >
      ← Back to Login
    </button>

  </div>
)}

          </div>
        </div>
      )}

      {/* ================= NAVBAR ================= */}

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          <span className="logo-icon">🌾</span>

          <div>
            <h2>AgriVision<span>-AI</span></h2>
            <p>Smart Agriculture</p>
          </div>
        </div>

       <div className="nav-links">
         <a href="#weather">Weather</a>
         <a href="#prediction">Crop AI</a>
         <a href="#profile">Farmer Profile</a>
         <a href="#about">About</a>
</div>
        {isLoggedIn && (
          <div className="nav-auth">
            <span className="login-status">● Logged in</span>

            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
           >
              Logout
           </button>
         </div>
        )}

      </nav>

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <div className="badge">
            ✨ AI-POWERED AGRICULTURE
          </div>

          <h1>
            Smarter Farming.
            <br />
            <span>Better Harvests.</span>
          </h1>

          <p>
            Make intelligent farming decisions using artificial
            intelligence, weather insights and crop prediction.
          </p>

          <div className="hero-buttons">
            <a href="#prediction" className="primary-button">
              🌱 Predict My Crop
            </a>

            <a href="#weather" className="secondary-button">
              🌤️ Check Weather
            </a>
          </div>

        </div>

        <div className="hero-visual">

          <div className="floating-card card-one">
            🌱
            <div>
              <strong>Smart Farming</strong>
              <small>AI Recommendations</small>
            </div>
          </div>

          <div className="plant-circle">
            🌾
          </div>

          <div className="floating-card card-two">
            🤖
            <div>
              <strong>AI Prediction</strong>
              <small>Data Driven</small>
            </div>
          </div>

        </div>

      </section>

      {/* ================= FEATURES ================= */}

      <section className="features">

        <div className="feature">
          <div className="feature-icon">🌦️</div>
          <div>
            <h3>Weather Insights</h3>
            <p>Get current weather information for your location.</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon">🧠</div>
          <div>
            <h3>AI Crop Prediction</h3>
            <p>Use soil and weather data to predict suitable crops.</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon">📈</div>
          <div>
            <h3>Data Driven</h3>
            <p>Make better decisions using agricultural data.</p>
          </div>
        </div>

      </section>

      {/* ================= WEATHER ================= */}

      <section className="main-section" id="weather">

        <div className="section-heading">

          <div className="section-tag">
            🌤️ WEATHER
          </div>

          <h2>
            Know Your <span>Weather</span>
          </h2>

          <p>
            Check the latest weather conditions before making
            farming decisions.
          </p>

        </div>

        <div className="weather-search">

          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleWeather();
              }
            }}
          />

          <button onClick={handleWeather} disabled={loadingWeather}>
            {loadingWeather ? "Checking..." : "Get Weather →"}
          </button>

        </div>

        {weatherError && (
          <div className="error-box">
            ⚠️ {weatherError}
          </div>
        )}

        {weather && (

          <div className="weather-container">

            <div className="location-title">
              <span>📍</span>

              <div>
                <h3>{weather.city || city}</h3>

                <p>
                  {weather.condition ||
                    weather.description ||
                    "Current Weather"}
                </p>
              </div>
            </div>

            <div className="weather-cards">

              <div className="weather-card temperature-card">

                <div className="weather-card-top">
                  <span className="weather-big-icon">🌡️</span>
                  <span className="weather-label">TEMPERATURE</span>
                </div>

                <h3>
                  {weather.temperature ?? "--"}
                  <span>°C</span>
                </h3>

                <p>Current temperature</p>

              </div>

              <div className="weather-card humidity-card">

                <div className="weather-card-top">
                  <span className="weather-big-icon">💧</span>
                  <span className="weather-label">HUMIDITY</span>
                </div>

                <h3>
                  {weather.humidity ?? "--"}
                  <span>%</span>
                </h3>

                <p>Relative humidity</p>

              </div>

              <div className="weather-card condition-card">

                <div className="weather-card-top">
                  <span className="weather-big-icon">☁️</span>
                  <span className="weather-label">CONDITION</span>
                </div>

                <h3>
                   {weather.weather ||
                    weather.condition ||
                    weather.description ||
                    "Unavailable"}
                </h3>

                <p>Current sky condition</p>
              </div>

              <div className="weather-card rain-card">

                 <div className="weather-card-top">
                   <span className="weather-big-icon">🌧️</span>
                   <span className="weather-label">RAINFALL</span>
                 </div>

                 <h3>
                  {weather.rainfall ?? 0}
                  <span> mm</span>
                 </h3>

                 <p>Rainfall in the last hour</p>

              </div>

              <div className="weather-card wind-card">

                <div className="weather-card-top">
                 <span className="weather-big-icon">💨</span>
                 <span className="weather-label">WIND SPEED</span>
                </div>

                <h3>
                 {weather.wind_speed ?? "--"}
                 <span> m/s</span>
                </h3>

                <p>Current wind speed</p>

              </div>
              

            </div>
            <button
              className="use-weather-button"
              onClick={handleUseWeatherData}
            >
              🌦️ Use Weather Data for Crop Prediction
            </button>

            {weatherApplied && (
               <div className="weather-applied-message">
                   ✅ Weather data applied to crop prediction
               </div>
            )}

          </div>

        )}

      </section>

      {/* ================= CROP PREDICTION ================= */}

      <section
        className="main-section prediction-section"
        id="prediction"
        ref={predictionSectionRef}
      >

        <div className="section-heading">

          <div className="section-tag">
            🤖 ARTIFICIAL INTELLIGENCE
          </div>

          <h2>
            AI Crop <span>Prediction</span>
          </h2>
          {weatherApplied && (
             <p className="weather-crop-status">
                🌦️ Temperature and humidity are using the latest weather data.
             </p>
          )}

          <p>
            Enter your soil and environmental conditions and let
            AI recommend a suitable crop.
          </p>

        </div>

        <div className="prediction-layout">

          {/* LEFT INFO */}

          <div className="ai-info">

            <div className="ai-circle">
              🤖
            </div>

            <h3>Smart Crop Advisor</h3>

            <p>
              Our machine learning model analyses seven important
              agricultural parameters to predict a suitable crop.
            </p>

            <div className="ai-points">

              <div>
                <span>✓</span>
                Soil nutrients
              </div>

              <div>
                <span>✓</span>
                Temperature
              </div>

              <div>
                <span>✓</span>
                Humidity
              </div>

              <div>
                <span>✓</span>
                Soil pH
              </div>

              <div>
                <span>✓</span>
                Rainfall
              </div>

            </div>

          </div>

          {/* FORM */}

          <div className="crop-form-container">

            <div className="form-title">
              <h3>Enter Agricultural Data</h3>
              <p>Provide the values below for prediction.</p>
            </div>

            <div className="crop-form">

              <div className="input-group">
                <label>🌿 Nitrogen (N) — kg/ha</label>
                <input
                  type="number"
                  min="0"
                  max="300"
                  name="Nitrogen"
                  placeholder="e.g. 90"
                  value={cropData.Nitrogen}
                  onChange={handleCropChange}
                />
              </div>

              <div className="input-group">
                <label>🌱 Phosphorus (P) — kg/ha</label>
                <input
                  type="number"
                  name="Phosphorus"
                  min="0"
                  max="300"
                  placeholder="e.g. 42"
                  value={cropData.Phosphorus}
                  onChange={handleCropChange}
                />
              </div>

              <div className="input-group">
                <label>🍃 Potassium (K) — kg/ha</label>
                <input
                  type="number"
                  min="0"
                  max="300"
                  name="Potassium"
                  placeholder="e.g. 43"
                  value={cropData.Potassium}
                  onChange={handleCropChange}
                />
              </div>

              <div className="input-group">
                <label>
                   Temperature (°C)
                   {weatherApplied && <span className="weather-badge">Weather</span>}
                </label>
                <input
                  type="number"
                  min="-50"
                  max="60"
                  step="0.1"
                  name="Temperature"
                  placeholder="e.g. 25"
                  value={cropData.Temperature}
                  onChange={handleCropChange}
                  className={weatherApplied ? "weather-filled-input" : ""}
                />
              </div>

              <div className="input-group">
                <label>
                   Humidity (%)
                   {weatherApplied && <span className="weather-badge">Weather</span>}
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  name="Humidity"
                  placeholder="e.g. 80"
                  value={cropData.Humidity}
                  onChange={handleCropChange}
                  className={weatherApplied ? "weather-filled-input" : ""}
                />
              </div>

              <div className="input-group">
                <label>🧪 Soil pH — 0 to 14</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="14"
                  name="pH_Value"
                  placeholder="e.g. 6.5"
                  value={cropData.pH_Value}
                  onChange={handleCropChange}
                />
              </div>

              <div className="input-group full-width">
                <label>🌧️ Rainfall (mm)</label>
                <input
                  type="number"
                  min="0"
                  max="1000"
                  step="0.1"
                  name="Rainfall"
                  placeholder="e.g. 200"
                  value={cropData.Rainfall}
                  onChange={handleCropChange}
                />
              </div>

            </div>

            <div className="crop-action-buttons">
               <button
                 className="predict-button"
                 onClick={handleCropPrediction}
                 disabled={loadingCrop}
               >
                 {loadingCrop
                   ? "🤖 Analysing Data..."
                   : "🌾 Predict Suitable Crop"}
               </button>

               <button
                  className="reset-button"
                  onClick={handleResetCrop}
                  disabled={loadingCrop}
               >
                 🔄 Reset Form
               </button>
               

               
            </div>
            {selectedCropInfo && (
              <div className="crop-info">
                <h4>🌾 About {selectedCropInfo.name}</h4>

                <p>{selectedCropInfo.description}</p>

                <div className="crop-info-grid">
                 <div>
                   <strong>Season</strong>
                   <span>{selectedCropInfo.season}</span>
                 </div>

                 <div>
                   <strong>Soil</strong>
                   <span>{selectedCropInfo.soil}</span>
                </div>
            </div>
         </div>
       )}

            {cropError && (
              <div className="error-box">
                ⚠️ {cropError}
              </div>
            )}

            {prediction && (

              <div className="prediction-result">

                {topCrops.length > 0 && (
  <div className="top-crops">
    <h4>🌱 Top 3 Crop Recommendations</h4>

    {topCrops.map((item, index) => (
      <div
        className="top-crop-item"
        key={item.crop}
        onClick={() => {
          const cropKey = String(item.crop)
            .toLowerCase()
            .replace(/\s+/g, "");

          setSelectedCropInfo(cropInfo[cropKey] ?? null);
        }}
      >
        <span className="crop-rank">
          {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
        </span>

        <span className="crop-name">
          {item.crop}
        </span>

        <span className="crop-confidence">
          {item.confidence}%
        </span>
      </div>
    ))}
  </div>
)}
         <div className="prediction-complete">
           ✅ AI Analysis Complete
         </div>
        <div className="result-icon">
                  🌾
                </div>

                <div>
                 <span>AI RECOMMENDATION</span>
<h3>{prediction}</h3>

{confidence !== null && (
  <p className="confidence">
    🎯 AI Confidence: <strong>{confidence}%</strong>
  </p>
)}
{confidence !== null && (
  <div className="confidence-bar-container">
    <div
      className="confidence-bar"
      style={{ width: `${confidence}%` }}
    ></div>
  </div>
)}
                  <p>
                    This crop was predicted based on the
                    agricultural data provided.
                  </p>
                </div>

              </div>

            )}

          </div>

        </div>

      </section>
      {/* ================= FARMER PROFILE ================= */}

<section className="main-section farmer-profile-section" id="profile">

  <div className="section-heading">

    <div className="section-tag">
      👨‍🌾 FARMER PROFILE
    </div>

    <h2>
      Your <span>Farmer Profile</span>
    </h2>

    <p>
      View your registered farmer information.
    </p>

  </div>

  <div className="farmer-profile-container">

    <button
      type="button"
      className="profile-button"
      onClick={() => loadFarmerProfile(farmerId)}
    >
      👨‍🌾 View Farmer Profile
    </button>

    {farmerLoading && (
      <p>Loading farmer profile...</p>
    )}

    {farmerError && (
      <div className="error-box">
        ⚠️ {farmerError}
      </div>
    )}

    {farmerProfile && (
      <div className="farmer-profile-card">

        <h3>👨‍🌾 Farmer Details</h3>

        {/* ================= PROFILE ACTIONS ================= */}

        {!isEditingFarmer && (
          <div className="farmer-profile-actions">

            <button
              type="button"
              className="profile-button"
              onClick={() => setIsEditingFarmer(true)}
            >
              ✏️ Edit Profile
            </button>

            <button
              type="button"
              className="profile-button"
              onClick={async () => {

                const confirmed = window.confirm(
                  "Are you sure you want to delete this farmer profile? This action cannot be undone."
                );

                if (!confirmed) {
                  return;
                }

                try {
                  await deleteFarmer(farmerId);

                  setFarmerProfile(null);
                  setIsEditingFarmer(false);

                  alert("Farmer profile deleted successfully!");

                } catch (error) {

                  console.error(error);

                  alert(
                    error.message ||
                    "Failed to delete farmer profile."
                  );

                }

              }}
            >
              🗑️ Delete Profile
            </button>

          </div>
        )}

        {/* ================= EDIT FARMER PROFILE ================= */}

        {isEditingFarmer && (
          <div className="farmer-edit-form">

            <h3>✏️ Edit Farmer Profile</h3>

            <input
              type="text"
              placeholder="Name"
              value={farmerProfile.name}
              onChange={(e) =>
                setFarmerProfile({
                  ...farmerProfile,
                  name: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Phone"
              value={farmerProfile.phone}
              onChange={(e) =>
                setFarmerProfile({
                  ...farmerProfile,
                  phone: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Village"
              value={farmerProfile.village}
              onChange={(e) =>
                setFarmerProfile({
                  ...farmerProfile,
                  village: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="District"
              value={farmerProfile.district}
              onChange={(e) =>
                setFarmerProfile({
                  ...farmerProfile,
                  district: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="State"
              value={farmerProfile.state}
              onChange={(e) =>
                setFarmerProfile({
                  ...farmerProfile,
                  state: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Crop"
              value={farmerProfile.crop}
              onChange={(e) =>
                setFarmerProfile({
                  ...farmerProfile,
                  crop: e.target.value,
                })
              }
            />

            {/* ================= EDIT ACTIONS ================= */}

            <div className="farmer-profile-actions">

              <button
                type="button"
                className="profile-button"
                onClick={async () => {

                  try {

                    await updateFarmer(
                      farmerId,
                      farmerProfile
                    );

                    setIsEditingFarmer(false);

                    alert(
                      "Farmer profile updated successfully!"
                    );

                  } catch (error) {

                    console.error(error);

                    alert(
                      error.message ||
                      "Failed to update farmer profile."
                    );

                  }

                }}
              >
                💾 Save Changes
              </button>

              <button
                type="button"
                className="profile-button"
                onClick={() => {

                  setIsEditingFarmer(false);

                  loadFarmerProfile(farmerId);

                }}
              >
                ❌ Cancel
              </button>

            </div>

          </div>
        )}

        {/* ================= FARMER DETAILS ================= */}

        {!isEditingFarmer && (
          <div className="farmer-details">

            <p>
              <strong>Name:</strong>{" "}
              {farmerProfile.name}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {farmerProfile.phone}
            </p>

            <p>
              <strong>Village:</strong>{" "}
              {farmerProfile.village}
            </p>

            <p>
              <strong>District:</strong>{" "}
              {farmerProfile.district}
            </p>

            <p>
              <strong>State:</strong>{" "}
              {farmerProfile.state}
            </p>

            <p>
              <strong>Crop:</strong>{" "}
              {farmerProfile.crop}
            </p>

          </div>
        )}

      </div>
    )}

  </div>

</section>

      {/* ================= ABOUT ================= */}

      <section className="about-section" id="about">

        <div className="about-content">

          <div className="section-tag">
            🌍 ABOUT AGRIVISION-AI
          </div>

          <h2>
            Technology for a
            <span> Smarter Future</span>
          </h2>

          <p>
            AgriVision-AI combines agriculture, data and artificial
            intelligence to help farmers make informed decisions.
          </p>

          <div className="about-stats">

            <div>
              <strong>7</strong>
              <span>Key Parameters</span>
            </div>

            <div>
              <strong>AI</strong>
              <span>Powered</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Smart Assistance</span>
            </div>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-logo">
          🌾 AgriVision-AI
        </div>

        <p>
          Smart Agriculture • Artificial Intelligence • Better Farming
        </p>

        <small>
          © 2026 AgriVision-AI. Built for smarter agriculture.
        </small>

      </footer>

    </div>
  );
}

export default App;