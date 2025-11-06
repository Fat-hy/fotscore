// backend/routes/router.js
import express from "express";

import {
  leaguesListController,
  leagueStandingsController,
} from "../controllers/fotscoreController.js";

const router = express.Router();

// Leagues list (all)
router.get("/leagues", leaguesListController);

// League standings
router.get("/standings", leagueStandingsController);

export default router;
