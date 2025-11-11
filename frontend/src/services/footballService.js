// src/service/footballService.js
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

if (!API_URL) {
  console.warn('VITE_API_URL is not defined. Check your .env file.')
}
export const formatSeason = (season) => {
  return `${season}/${String(season + 1).slice(-2)}`
}
export const FootballService = {
  /**
   * GET /api/leagues
   */
  async getLeaguesListAll() {
    try {
      const response = await axios.get(`${API_URL}/leagues`)
      return response.data
    } catch (error) {
      console.error('Error fetching leagues:', error.message)
      throw new Error('Failed to load leagues')
    }
  },

  /**
   * GET /api/standings?league=39&season=2024&ttl=300
   */
  async getLeagueStandings(leagueId, seasonYear, ttl = 300) {
    try {
      const response = await axios.get(`${API_URL}/standings`, {
        params: {
          league: leagueId,
          season: seasonYear,
          ttl,
        },
      })
      return response.data
    } catch (error) {
      console.error('Error fetching league standings:', error.message)
      throw new Error('Failed to load standings')
    }
  },
}
