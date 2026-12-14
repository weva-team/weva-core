const express = require('express');
const router = express.Router();
const {
  createTeam,
  getAllTeams,
  getTeamById,
  joinTeam,
  updateTeamSettings,
} = require('../controllers/teamController');

router.get('/', getAllTeams);

router.post('/', createTeam);

router.get('/:teamId', getTeamById);

router.post('/:teamId/join', joinTeam);

router.patch('/:teamId/settings', updateTeamSettings)

module.exports = router;