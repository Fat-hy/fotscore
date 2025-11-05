// backend/routes/router.js
import express from "express";
import {
  playerSearchController,
  leaguesWithCountriesController,
  leaguesListController,
  popularLeaguesController,
} from "../controllers/fotscoreController.js";

const router = express.Router();

// Player search
router.get("/players", playerSearchController);

// Leagues list (all)
router.get("/leagues", leaguesListController);

// Leagues list grouped by country
router.get("/leagues-with-countries", leaguesWithCountriesController);

// Popular leagues
router.get("/popular-leagues", popularLeaguesController);

export default router;
