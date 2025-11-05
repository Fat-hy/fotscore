// src/service/footballService.js
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL
console.log('Football API URL:', API_URL)

export const FootballService = {
  // Search players
  async searchPlayers(query) {
    try {
      const res = await axios.get(`${API_URL}/players`, { params: { search: query } })
      return res.data
    } catch (error) {
      console.error(`Error searching players with query "${query}":`, error)
      throw new Error(error.response?.data?.message || 'Failed to search players')
    }
  },

  // Get all International or Continental leagues
  async getLeaguesListAll() {
    try {
      const res = await axios.get(`${API_URL}/leagues`)
      return res.data
    } catch (error) {
      console.error('Error fetching all leagues:', error)
      throw new Error(error.response?.data?.message || 'Failed to fetch leagues')
    }
  },

  // Get all Domestic leagues
  async getLeaguesListAllWithCountries() {
    try {
      const res = await axios.get(`${API_URL}/leagues-with-countries`)
      return res.data
    } catch (error) {
      console.error('Error fetching leagues with countries:', error)
      throw new Error(error.response?.data?.message || 'Failed to fetch leagues with countries')
    }
  },
}
