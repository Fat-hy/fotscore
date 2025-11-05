import {
  searchPlayers,
  getLeaguesListAllWithCountries,
  getLeaguesListAll,
  getPopularLeagues,
} from "../services/footballApi.js";

// Search players by query or search param
export const playerSearchController = async (req, res) => {
  try {
    const query = req.query.search || req.query.query;
    if (!query) {
      return res.status(400).json({ error: "Missing search query" });
    }

    const result = await searchPlayers(query);
    res.json(result);
  } catch (err) {
    console.error("playerSearchController error:", err.message);
    res.status(500).json({ error: "Failed to fetch players" });
  }
};

// Get all leagues with countries
export const leaguesWithCountriesController = async (req, res) => {
  try {
    const data = await getLeaguesListAllWithCountries();
    res.json(data);
  } catch (err) {
    console.error("leaguesWithCountriesController error:", err.message);
    res.status(500).json({ error: "Failed to fetch leagues with countries" });
  }
};

// Get all leagues
export const leaguesListController = async (req, res) => {
  try {
    const data = await getLeaguesListAll();
    res.json(data);
  } catch (err) {
    console.error("leaguesListController error:", err.message);
    res.status(500).json({ error: "Failed to fetch leagues list" });
  }
};

// Get popular leagues
export const popularLeaguesController = async (req, res) => {
  try {
    const data = await getPopularLeagues();
    res.json(data);
  } catch (err) {
    console.error("poularLeaguesController error:", err.message);
    res.status(500).json({ error: "Failed to fetch popular leagues list" });
  }
};
