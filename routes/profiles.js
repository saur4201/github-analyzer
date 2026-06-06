const express = require('express');
const router = express.Router();
const {
  analyzeProfile,
  getAllProfiles,
  getProfile,
  deleteProfile
} = require('../controllers/profileController');

// POST   /api/profiles/analyze/:username  → Fetch from GitHub & store
// GET    /api/profiles                    → Get all stored profiles
// GET    /api/profiles/:username          → Get single profile
// DELETE /api/profiles/:username          → Delete a profile

router.post('/analyze/:username', analyzeProfile);
router.get('/', getAllProfiles);
router.get('/:username', getProfile);
router.delete('/:username', deleteProfile);

module.exports = router;
