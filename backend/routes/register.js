// routes/register.js
const express = require('express');
const router = express.Router();

/**
 * This backend no longer creates users in MongoDB.
 * User registration is managed by IBM Cloud App ID (Cloud Directory / IdPs).
 * Frontend should use the App ID signup / login UI.
 */

// POST /api/v1/register
router.post('/register', (req, res) => {
  return res.status(501).json({
    message:
      'Registration is now handled by IBM Cloud App ID. This endpoint is deprecated; please use the App ID signup/login flow.',
  });
});

module.exports = router;
