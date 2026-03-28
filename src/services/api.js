import axios from 'axios';

// Replace this with your Cloud Run URL once deployed
// During local dev, use your machine's local IP e.g. http://192.168.1.x:3000
const BASE_URL = 'https://talic-api-358070575951.us-central1.run.app/api';

const api = axios.create({ baseURL: BASE_URL, timeout: 8000 });

export const getProfiles = async () => {
  try {
    const res = await api.get('/profiles');
    return res.data;
  } catch (e) {
    console.log('getProfiles error:', e.message);
    return [];
  }
};

export const createProfile = async (profile) => {
  try {
    const res = await api.post('/profiles', profile);
    return res.data;
  } catch (e) {
    console.log('createProfile error:', e.message);
    return null;
  }
};

export const updateXP = async (id, xpEarned, correctAnswers) => {
  try {
    const res = await api.put(`/profiles/${id}/xp`, { xpEarned, correctAnswers });
    return res.data;
  } catch (e) {
    console.log('updateXP error:', e.message);
    return null;
  }
};

export const getLeaderboard = async () => {
  try {
    const res = await api.get('/profiles/leaderboard');
    return res.data;
  } catch (e) {
    console.log('getLeaderboard error:', e.message);
    return [];
  }
};