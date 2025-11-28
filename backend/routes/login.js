// routes/login.js
const express = require('express');
const router = express.Router();

/**
 * This backend no longer handles username/password login.
 * Authentication is now managed by IBM Cloud App ID.
 * Frontend should use the App ID login flow instead.
 */

// POST /api/v1/login
router.post('/login', (req, res) => {
  return res.status(501).json({
    message:
      'Login is now handled by IBM Cloud App ID. This endpoint is deprecated; please use the App ID login flow from the frontend.',
  });
});

module.exports = router;
