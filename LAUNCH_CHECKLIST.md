# AgriVision-AI launch checklist

This source package has been prepared, but it is not deployed yet. Complete every item below before sharing the public URL.

## Local verification

- [ ] In `backend/`, install `requirements-dev.txt` and run `python -m pytest app/ -v`.
- [ ] Confirm registration creates both the user and farmer profile.
- [ ] Confirm login, logout, profile view/edit, weather, and crop prediction.
- [ ] In `frontend/`, run `npm ci`, `npm run build`, and `npm run lint`.

## Production configuration

- [ ] Create a managed PostgreSQL database and keep its connection URL private.
- [ ] Set `DATABASE_URL` on the backend host.
- [ ] Generate a unique production `SECRET_KEY` with `secrets.token_urlsafe(32)`; do not reuse the local key or example value.
- [ ] Set `ALGORITHM=HS256`.
- [ ] Set `CORS_ORIGINS` to the exact public frontend origin, without a trailing slash.
- [ ] Set `OPENWEATHER_API_KEY` if the weather feature is enabled.
- [ ] Set frontend `VITE_API_URL` to the public backend URL before the production build.
- [ ] Confirm the hosted backend can load `app/model/crop_model.pkl` using scikit-learn 1.9.0.

## Public smoke test

- [ ] Open the deployed frontend in a private/incognito browser window.
- [ ] Register a new test account and sign in with phone number and password.
- [ ] Confirm the farmer profile is created and can be edited.
- [ ] Test weather lookup with a valid city.
- [ ] Test crop prediction with valid sample inputs.
- [ ] Refresh the page and confirm the signed-in state behaves correctly.
- [ ] Log out and confirm protected features require login again.
- [ ] Check browser console and backend logs for errors; never paste secrets into logs or chat.

## Deployment notes

- The existing Alembic baseline migration is empty. The app currently creates missing tables with SQLAlchemy at startup; this does not update existing table schemas.
- The uploaded project did not include production database credentials, hosting-provider accounts, or a weather API key. Those must be configured by the project owner in the provider dashboards.
- A successful local test/build is required before calling the application production-ready.
