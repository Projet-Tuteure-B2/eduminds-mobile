// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  api.js — couche réseau vers le backend Spring Boot.                     ║
// ║                                                                          ║
// ║  ⚠ Avant de tester sur ton téléphone, mets ici l'IP locale de ton PC :   ║
// ║    Windows  → cmd > `ipconfig` > "Adresse IPv4" (ex: 192.168.1.42)       ║
// ║    Mac      → System Preferences > Wi-Fi > Details                       ║
// ║                                                                          ║
// ║  CORRECTION : les endpoints backend sont exposés sous /api/auth/...      ║
// ║  L'ancienne version utilisait /auth/... — ça ne pouvait pas marcher.    ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⚠ À MODIFIER : mets ici l'IP de ton PC (vue avec ipconfig)
// Le port 8082 correspond à server.port=8082 dans application.properties.
const API_BASE_URL = 'http://172.20.10.2:8082';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// ─── Intercepteur : injecte automatiquement le token JWT ──────────────────────
api.interceptors.request.use(async (config) => {
  try {
    const token = await AsyncStorage.getItem('@eduminds_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    // AsyncStorage indisponible — on n'empêche pas la requête
  }
  return config;
});

// ─── Stockage du token & utilisateur ──────────────────────────────────────────
const STORE_TOKEN = '@eduminds_token';
const STORE_USER  = '@eduminds_user';

export const saveSession = async ({ token, user }) => {
  if (token) await AsyncStorage.setItem(STORE_TOKEN, token);
  if (user)  await AsyncStorage.setItem(STORE_USER, JSON.stringify(user));
};

export const loadSession = async () => {
  const token = await AsyncStorage.getItem(STORE_TOKEN);
  const userRaw = await AsyncStorage.getItem(STORE_USER);
  return {
    token,
    user: userRaw ? JSON.parse(userRaw) : null,
  };
};

export const clearSession = async () => {
  await AsyncStorage.multiRemove([STORE_TOKEN, STORE_USER]);
};

// ─── Health check ─────────────────────────────────────────────────────────────
export const checkHealth = async () => {
  try {
    const res = await api.get('/api/health');
    return res.data;
  } catch (e) {
    console.warn('Health check KO:', e.message);
    return null;
  }
};

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const register = async (name, email, password, filiere = 'Sciences', level = 'L3') => {
  try {
    const res = await api.post('/api/auth/register', { name, email, password, filiere, level });
    return res.data;
  } catch (e) {
    throw e.response?.data ?? { error: 'Impossible de joindre le serveur' };
  }
};

export const login = async (email, password) => {
  try {
    const res = await api.post('/api/auth/login', { email, password });
    // Sauvegarde automatique du token si présent
    if (res.data?.token) {
      await saveSession({
        token: res.data.token,
        user: {
          name:    res.data.name,
          email:   res.data.email,
          filiere: res.data.filiere,
          level:   res.data.level,
        },
      });
    }
    return res.data;
  } catch (e) {
    throw e.response?.data ?? { error: 'Impossible de joindre le serveur' };
  }
};

export const logout = async () => {
  await clearSession();
};

// ─── Endpoints à implémenter côté backend ─────────────────────────────────────
// (pour l'instant ces fonctions appellent les URLs prévues — elles renverront
//  une 404 tant que le backend n'a pas créé les contrôleurs correspondants)

export const getDueFlashcards = async () => {
  const res = await api.get('/api/flashcards/due');
  return res.data;
};

export const submitReview = async (flashcardId, quality) => {
  const res = await api.post('/api/reviews', { flashcardId, quality });
  return res.data;
};

export const generateFlashcardsFromText = async (text, subjectId) => {
  const res = await api.post('/api/ai/generate', { text, subjectId });
  return res.data;
};

export const getSubjects = async () => {
  const res = await api.get('/api/subjects');
  return res.data;
};

export const getSubjectStats = async (id) => {
  const res = await api.get(`/api/subjects/${id}/stats`);
  return res.data;
};

export const getStatsSummary = async () => {
  const res = await api.get('/api/stats/summary');
  return res.data;
};

export const getStatsHeatmap = async () => {
  const res = await api.get('/api/stats/heatmap');
  return res.data;
};

export default api;
