import MovieList from '../components/MovieList.jsx'

function Favorites({favorites, setFavorites}) {
    return (
        <MovieList
            movies={favorites}
            setFavorites={setFavorites}
            favorites={favorites}
            isFavoritesPage={true}
        />
    );
}

export default Favorites