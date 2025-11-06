import {
  getLeaguesListAll,
  getLeagueStandings,
} from "../services/footballApi.js";

/**
 * GET /api/leagues
 * Returns all available leagues (cached 1 hour)
 */
export const leaguesListController = async (req, res, next) => {
  try {
    const data = await getLeaguesListAll();
    res.json({
      success: true,
      data,
    });
  } catch (err) {
    next(err); //
  }
};

// GET /api/standings?league=39&season=2024&ttl=300
export const leagueStandingsController = async (req, res, next) => {
  try {
    const { league, season, ttl } = req.query;

    // Validate required params
    if (!league || !season) {
      return res.status(400).json({
        success: false,
        message: "Query parameters 'league' and 'season' are required",
      });
    }

    // Validate numeric
    const leagueId = Number(league);
    const seasonYear = Number(season);
    const cacheTtl = ttl ? Math.max(30, Math.min(3600, Number(ttl))) : 300; // 30s to 1h

    if (isNaN(leagueId) || isNaN(seasonYear)) {
      return res.status(400).json({
        success: false,
        message: "league and season must be numeric",
      });
    }

    const data = await getLeagueStandings(leagueId, seasonYear, cacheTtl);

    res.json({
      success: true,
      data,
      meta: { cached: true, ttl: cacheTtl },
    });
  } catch (err) {
    next(err);
  }
};
