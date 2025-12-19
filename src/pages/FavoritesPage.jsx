import Favorites from "../components/Favorites"
import '../css/Favorites.css'

function FavoritesPage({favorites, setFavorites, clearList}) {
    return (
        <div>
            {favorites.length > 0 && (
                <div className="favorites-header">
                    <button onClick={clearList} className="clear-favorites-btn">
                        Ta bort favoriter
                    </button>
                </div>
            )}
            <Favorites 
                favorites={favorites} 
                setFavorites={setFavorites}
                clearList={clearList}
            />
        </div>
    )
}

export default FavoritesPage