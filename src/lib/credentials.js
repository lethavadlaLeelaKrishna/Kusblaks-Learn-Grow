// Trainer (admin) credentials.
//
// The env vars below take priority when they are set (copy `.env.example` to
// `.env`, or add them in your host's dashboard). `.env` is git-ignored, so the
// values set there are never committed.
//
//   VITE_TRAINER_USERNAME=...
//   VITE_TRAINER_PASSWORD=...
//
// If the env vars are missing, the built-in defaults are used so the trainer
// console still has a working login (e.g. on a host where env vars were not
// configured). Change the defaults here to change the permanent account.

const DEFAULT_TRAINER_USERNAME = 'Kusblaks03';
const DEFAULT_TRAINER_PASSWORD = 'Krishna73@73';

const TRAINER_USERNAME = (
  import.meta.env.VITE_TRAINER_USERNAME || DEFAULT_TRAINER_USERNAME
).trim();
const TRAINER_PASSWORD = import.meta.env.VITE_TRAINER_PASSWORD || DEFAULT_TRAINER_PASSWORD;

// True when a trainer login is available (used to show a friendly hint).
export const isTrainerConfigured = () =>
  Boolean(TRAINER_USERNAME && TRAINER_PASSWORD);

// Constant check for the permanent trainer account.
export const verifyTrainer = (identifier, password) =>
  isTrainerConfigured() &&
  String(identifier ?? '').trim() === TRAINER_USERNAME &&
  String(password ?? '') === TRAINER_PASSWORD;
