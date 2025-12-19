import "../css/MovieDetails.css"

function MovieDetails({ movie, onClose }) {
    if (!movie) return null;
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button onClick={onClose} style={{ float: 'right' }}>Close</button>
                <h2>{movie.Title} ({movie.Year})</h2>
                {movie.Poster && movie.Poster !== 'N/A' && (
                    <img src={movie.Poster} alt={movie.Title} style={{ maxWidth: '200px', marginBottom: '1rem' }} />
                )}
                <p><strong>Genre:</strong> {movie.Genre || 'N/A'}</p>
                <p><strong>Director:</strong> {movie.Director || 'N/A'}</p>
                <p><strong>Actors:</strong> {movie.Actors || 'N/A'}</p>
                <p><strong>Plot:</strong> {movie.Plot || 'N/A'}</p>
                <p><strong>IMDB Rating:</strong> {movie.imdbRating || 'N/A'}</p>
                <p><strong>Runtime:</strong> {movie.Runtime || 'N/A'}</p>
                <p><strong>Released:</strong> {movie.Released || 'N/A'}</p>
                <p><strong>Language:</strong> {movie.Language || 'N/A'}</p>
                <p><strong>Country:</strong> {movie.Country || 'N/A'}</p>
            </div>
        </div>
    );
}

export default MovieDetails