import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const API_BASE = process.env.RAPIDAPI_BASE;
const API_KEY = process.env.RAPIDAPI_KEY;
const API_HOST = process.env.RAPIDAPI_HOST;

const callApi = async (path, params = {}) => {
  try {
    const response = await axios.get(`${API_BASE}${path}`, {
      params: params,
      headers: {
        "X-RapidAPI-Key": API_KEY,
        "X-RapidAPI-Host": API_HOST,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(`API call failed: ${path}`);
  }
};

export const searchPlayers = (query) => {
  return callApi("/football-players-search", { search: query });
};

export const getLeaguesListAllWithCountries = () => {
  return callApi("/football-get-all-leagues-with-countries");
};
export const getLeaguesListAll = () => {
  return callApi("/football-get-all-leagues");
};

export const getPopularLeagues = () => {
  return callApi("/football-popular-leagues");
};
