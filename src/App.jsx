import { useEffect, useState } from 'react'
import  {Routes, Route} from "react-router-dom"
import NavBar from "./components/NavBar"
import Home from "./pages/Home"
import Tutorial from "./pages/Tutorial"
import './App.css'
import FavoritesPage from './pages/FavoritesPage'
import { getMovieDetails } from './api'

function App() {
  const [movies, setMovies] = useState([])
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('favorites')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    const addPresetFavorites = async () => {
      if (favorites.length === 0) {
        try {
          const presetMovieIds = ["tt0469494", "tt0780536" , "tt2543164",
            "tt5083738", "tt7282468", "tt0078748", "tt0211915","tt2267998",
            "tt0407887", "tt1856101", "tt0947798", "tt0325980", "tt3460252", 
            "tt0327597", "tt0876563", "tt28607951","tt0145487", "tt0118617",
            "tt0369339", "tt2278388", "tt0080339", "tt5727208", "tt0209144",
            "tt14444726", "tt0317705"]
          
          const presetMovies = await Promise.all(
            presetMovieIds.map(id => getMovieDetails(id))
          )
          
          const validMovies = presetMovies.filter(movie => movie && movie.imdbID)
          
          if (validMovies.length > 0) {
            setFavorites(validMovies)
          }
        } catch (error) {
          console.error('Failed to load preset favorites:', error)
        }
      }
    }

    addPresetFavorites()
  }, [favorites.length]) 

  function handleClearFavorites() {
        setFavorites([])
    }

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites))
    } catch {""}
  }, [favorites])

  return(
    <div>
      <NavBar/>
      <main className="main-content">
        <Routes>
          <Route path="/home" element={
            <Home 
              favorites={favorites} 
              setFavorites={setFavorites}
              movies={movies}
              setMovies={setMovies}
            />}/>

          <Route path="/favoritesPage" element={
            <FavoritesPage
              favorites={favorites} setFavorites={setFavorites} clearList={handleClearFavorites}
              
            />}/>
          <Route path="/tutorial" element={
            <Tutorial
              favorites={favorites} 
              setFavorites={setFavorites}
              movies={movies}
              setMovies={setMovies}
             />}/>
        </Routes>
      </main>
    </div>
    
  );
}

export default App
