const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const postsRouter = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3000;

// Yhdistää sovelluksen MongoDB-tietokantaan.
// Jos MONGODB_URI puuttuu, varoitetaan ja palataan ilman yhteyttä.
async function connectToDatabase() {
  if (!process.env.MONGODB_URI) {
    console.warn(
      'MONGODB_URI is missing. Create a .env file in backend/ before testing database features.'
    );
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: 'blog' });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
  }
}

// ─── Middlewaret ─────────────────────────────────────────────────────────────
app.use(express.json());

// ─── Reitit ──────────────────────────────────────────────────────────────────
app.use('/api/posts', postsRouter);

// 404 – ei vastaavaa reittiä (JSON-vastaus)
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// 500 – virheenkäsittelijä (JSON-vastaus)
app.use((error, req, res, next) => {
  console.error(error.stack);

  // Virheellinen JSON pyynnön rungossa on asiakkaan virhe
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  res.status(500).json({ error: 'Server error' });
});

// Käynnistetään palvelin vasta tietokantayhteyden jälkeen
connectToDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Mounted routers:');
    console.log('  /api/posts -> routes/posts.js');
  });
});
