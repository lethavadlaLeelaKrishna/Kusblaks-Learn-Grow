// Trainer (admin) credentials.
//
// The username/password are read from environment variables, so the real values
// never appear in the source code. Copy `.env.example` to `.env` and set them:
//
//   VITE_TRAINER_USERNAME=...
//   VITE_TRAINER_PASSWORD=...
//
// `.env` is git-ignored, so the credentials are never committed.

const TRAINER_USERNAME = (import.meta.env.VITE_TRAINER_USERNAME ?? '').trim();
const TRAINER_PASSWORD = import.meta.env.VITE_TRAINER_PASSWORD ?? '';

// True when the env vars have been configured (used to show a friendly hint).
export const isTrainerConfigured = () =>
  Boolean(TRAINER_USERNAME && TRAINER_PASSWORD);

// Constant check for the permanent trainer account.
export const verifyTrainer = (identifier, password) =>
  isTrainerConfigured() &&
  String(identifier ?? '').trim() === TRAINER_USERNAME &&
  String(password ?? '') === TRAINER_PASSWORD;
