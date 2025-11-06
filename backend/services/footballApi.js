import axios from "axios";
import dotenv from "dotenv";
import { setCache, getCache } from "./cache.js";

dotenv.config();

const API_BASE_URL = process.env.API_FOOTBALL_BASE_URL;
const API_KEY = process.env.API_FOOTBALL_API_KEY;

const callApi = async (path, params = {}) => {
  const cacheKey = `${path}:${JSON.stringify(params)}`;
  const cached = getCache(cacheKey);

  if (cached) {
    console.log(`[CACHE HIT] Returning cached data for key: ${cacheKey}`);
    return cached; // Return cached data if exists
  }

  console.log(
    `[CACHE MISS] Fetching from API: ${path} with params: ${JSON.stringify(
      params
    )}`
  );
  try {
    const response = await axios.get(`${API_BASE_URL}${path}`, {
      params,
      headers: {
        "x-apisports-key": API_KEY,
      },
    });

    console.log(`[CACHE STORE] Caching response for key: ${cacheKey}`);
    setCache(cacheKey, response.data, 300); // cache for 5 minutes
    return response.data;
  } catch (error) {
    console.error(`[API ERROR] Failed to fetch: ${path}`, error.message);
    throw new Error(`API call failed: ${path}`);
  }
};

// GET All leagues
export const getLeaguesListAll = async () => {
  return callApi("/leagues");
};

// GET League standings
export const getLeagueStandings = async (league, season, ttl = 300) => {
  return callApi("/standings", { league, season }, ttl);
};
