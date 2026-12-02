# WS06 React – Blogisovellus (React + Express + MongoDB)

Full stack -blogisovellus, jossa React-frontend (Vite) käyttää Express/Mongoose-REST-rajapintaa.

## Rakenne

```text
backend/    Express + Mongoose REST API (/api/posts)
frontend/   React + Vite + react-router-dom
```

## Käynnistys

### Backend

```bash
cd backend
npm install
cp .env.example .env     # täytä MONGODB_URI
npm run dev
```

`.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blog
PORT=3000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite ohjaa `/api`-pyynnöt osoitteeseen `http://localhost:3000`.

## Toteutetut tehtävät

### Backend

| # | Tehtävä | Tiedosto |
|---|---------|----------|
| 1 | Express-palvelin: dotenv, `express.json()`, `/api/posts`-reitti, JSON-muotoiset 404- ja 500-käsittelijät, MongoDB-yhteys, `listen()` yhteyden jälkeen | `server.js` |
| 2 | Post-malli: `title` (min 3), `content` (min 10), `author`, `timestamps` | `models/Post.js` |
| 3 | `PUT /api/posts/:id` – `findByIdAndUpdate` + `{ new: true, runValidators: true }`, 400 / 404 / 500 | `routes/posts.js` |
| 4 | `DELETE /api/posts/:id` – `findByIdAndDelete`, 404, JSON-viesti, 500 | `routes/posts.js` |

### Frontend

| # | Tehtävä | Tiedosto |
|---|---------|----------|
| 5 | Reitit tarkistettu (`/`, `/about`, `/contact`, `/blog`, `/posts/new`, `/posts/:id`, `/posts/:id/edit`, `*`) | `src/App.jsx` |
| 6 | NavLink-linkit: About, Contact, New post | `src/components/Header.jsx` |
| 7 | Postausten haku, loading- ja error-tilat | `src/pages/HomePage.jsx` |
| 8 | Uuden postauksen luonti ja siirtyminen `/posts/:id` | `src/pages/NewPostPage.jsx` |
| 9 | Yksittäisen postauksen näyttö ja poisto | `src/pages/PostPage.jsx` |
| 10 | Muokkaus: haku, `PUT`, siirtyminen takaisin postaukseen | `src/pages/EditPostPage.jsx` |

## API

| Metodi | Polku | Kuvaus | Virhekoodit |
|--------|-------|--------|-------------|
| GET | `/api/posts` | Kaikki postaukset (uusin ensin) | 500 |
| GET | `/api/posts/:id` | Yksi postaus | 400, 404, 500 |
| POST | `/api/posts` | Luo postaus | 400, 500 |
| PUT | `/api/posts/:id` | Päivitä postaus | 400, 404, 500 |
| DELETE | `/api/posts/:id` | Poista postaus | 400, 404, 500 |

## Huomioita

- `PUT` päivittää vain kentät `title`, `content` ja `author`.
- Virheellinen JSON pyynnön rungossa palauttaa 400.
- Poistaminen kysyy vahvistuksen (`window.confirm`).
- `node_modules`, `.env` ja `dist` on jätetty pois (`.gitignore`).
