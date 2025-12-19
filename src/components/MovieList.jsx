import MovieCard from "./MovieCard.jsx"
import {useState} from "react"
import MovieDetails from "./MovieDetails.jsx"
import { getMovieDetails } from "../api.js"
import "../css/MovieList.css"

function MovieList({movies, setFavorites, favorites, isFavoritesPage}){
    const [selectedMovie, setSelectedMovie] = useState(null);

    async function handleShowDetails(movie) {
        const details = await getMovieDetails(movie.imdbID)
        setSelectedMovie(details);
    }

    

    const movieList = movies.map((movie) => (
        <MovieCard
            key={movie.imdbID}
            movie={movie}
            setFavorites={setFavorites}
            // if from favorites page then always true. If not, check if favorites contains same id as movie
            // and attribute true if it does. 
            isFavorite={isFavoritesPage? true : favorites.some(favorite => favorite.imdbID === movie.imdbID)}
            isFavoritesPage={isFavoritesPage}
            onShowDetails={() => handleShowDetails(movie)}
        />
    ))

    return (
    <>
        <div className="movie-list">{movieList}</div>
        {selectedMovie && (
            <MovieDetails
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
            />
        )}
    </>
    )

}
export default MovieList