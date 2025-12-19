import "../css/MovieCard.css"

function MovieCard({movie, setFavorites, isFavorite, onShowDetails}) {
    return (
        <div className="movie-card">
            <img src={movie.Poster} alt={movie.Title} />
            <div className="div-div">
                <div className="title-year-div">
                    <h3>{movie.Title}</h3>
                    <p>{movie.Year}</p>
                </div>
                <button className="favorite-button" onClick={() => 
                    setFavorites(previous => 
                        isFavorite 
                            ? previous.filter(favorite => favorite.imdbID !== movie.imdbID)
                            : [...previous, movie]
                )
                }
                >
                    {isFavorite ? "❤" : "♡"}
                </button>
            </div>
            
            
            <button className="details-button" onClick={onShowDetails}>Details</button>
        </div>
  );
}

export default MovieCard