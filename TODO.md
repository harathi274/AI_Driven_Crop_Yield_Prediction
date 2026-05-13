# TODO - AI-DRIVEN CROP YIELD PREDICTION SYSTEM

## Backend auth + user-scoped history
- [ ] Add `POST /api/register`
- [ ] Add `POST /api/login`
- [ ] Ensure passwords are hashed with sha256 and `users` table is used
- [ ] Ensure `/api/predict` accepts `user_id` and inserts into `predictions.user_id`
- [ ] Ensure `/api/history` supports optional `user_id` query filtering

## Frontend wiring
- [x] Update `frontend/src/pages/Login.jsx` to call real `/api/register` and `/api/login`
- [ ] Store `user_id` and `loggedIn` in `localStorage`
- [ ] Update `frontend/src/pages/Predict.jsx` to send `user_id` in `/api/predict` payload
- [ ] Update History/Analytics pages (if they call backend) to pass `user_id`

## System checks
- [ ] Run backend server and test routes with sample JSON
- [ ] Run frontend build/lint

