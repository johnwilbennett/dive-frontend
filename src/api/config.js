// src/api/config.js

// Automatically choose the correct API base URL
export const API_BASE = import.meta.env.DEV
  ? "http://127.0.0.1:8787"   // Local Worker (wrangler dev)
  : "https://my-dive-worker.johnwilbennett.workers.dev"; // Production Worker
