// backend/app.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { readdirSync } = require('fs');
const passport = require('passport');
const session = require('express-session');
const { WebAppStrategy } = require('ibmcloud-appid');
require('dotenv').config();

// ---------- Create Express app ----------
const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL;

// ---------- Basic middlewares ----------
app.use(express.json());
app.use(cors());
mongoose.set('strictQuery', false);

// ---------- MongoDB Connection ----------
mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// ---------- App ID WebAppStrategy (Regular Web App) ----------
app.use(
  session({
    secret: 'some-very-secret-string', // change in production
    resave: true,
    saveUninitialized: true,
  })
);

app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, cb) => cb(null, user));
passport.deserializeUser((user, cb) => cb(null, user));

passport.use(
  new WebAppStrategy({
    tenantId: process.env.APPID_TENANT_ID,
    clientId: process.env.APPID_CLIENT_ID,
    secret: process.env.APPID_SECRET,
    oauthServerUrl: process.env.APPID_OAUTH_SERVER_URL,
    // MUST match both .env and App ID "Web redirect URL"
    // APPID_REDIRECT_URI=http://localhost:5000/appid/callback
    redirectUri: process.env.APPID_REDIRECT_URI,
  })
);

// ---------- App ID routes ----------

// 1) Start login – frontend will redirect the browser here
app.get(
  '/appid/login',
  passport.authenticate(WebAppStrategy.STRATEGY_NAME, {
    forceLogin: true,
  })
);

// 2) Callback from IBM App ID after successful login
app.get(
  '/appid/callback',
  passport.authenticate(WebAppStrategy.STRATEGY_NAME, {
    failureRedirect: '/appid/login',
  }),
  (req, res) => {
    // ✅ SUCCESS: redirect to main React app on localhost:3000
    // We add ?loggedIn=true so the frontend knows not to send us back to App ID.
    return res.redirect('http://localhost:3000/?loggedIn=true');
  }
);

// Optional: who-am-I API (for later if you want profile info)
app.get('/api/user', (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  res.json({ user: req.user });
});

// ---------- Your existing API routes ----------
readdirSync('./routes').map((route) =>
  app.use('/api/v1', require('./routes/' + route))
);

// Root of backend (not used in login flow)
app.get('/', (req, res) => {
  res.send('Backend is running. App ID login is at /appid/login');
});

// ---------- Start Server ----------
app.listen(PORT, () => {
  console.log('Server is running on PORT ' + PORT);
  console.log('App ID login entry: http://localhost:5000/appid/login');
});
