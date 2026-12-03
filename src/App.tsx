import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ReviewsProvider } from './lib/reviews'
import { SavedProvider } from './lib/saved'
import { ArtistPage } from './pages/ArtistPage'
import { Artists } from './pages/Artists'
import { GenrePage } from './pages/GenrePage'
import { Genres } from './pages/Genres'
import { Home } from './pages/Home'
import { MoviePage } from './pages/MoviePage'
import { Movies } from './pages/Movies'
import { NotFound } from './pages/NotFound'
import { Reviews } from './pages/Reviews'
import { Saved } from './pages/Saved'

export default function App() {
  return (
    <SavedProvider>
      <ReviewsProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="movies" element={<Movies />} />
            <Route path="movie/:id" element={<MoviePage />} />
            <Route path="genres" element={<Genres />} />
            <Route path="genre/:slug" element={<GenrePage />} />
            <Route path="artists" element={<Artists />} />
            <Route path="artist/:slug" element={<ArtistPage />} />
            <Route path="saved" element={<Saved />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ReviewsProvider>
    </SavedProvider>
  )
}
