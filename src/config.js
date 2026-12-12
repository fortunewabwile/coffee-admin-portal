// Uses the deployed backend when VITE_API_URL is set, otherwise local json-server
export const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:6001/coffee'