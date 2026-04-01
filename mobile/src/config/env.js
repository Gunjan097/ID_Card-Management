const FALLBACK_API_URL = "http://10.0.2.2:5000/api";

const trimSlash = (value) => value.replace(/\/+$/, "");

export const API_URL = trimSlash(process.env.EXPO_PUBLIC_API_URL || FALLBACK_API_URL);
