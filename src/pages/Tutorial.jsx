import { useState, useEffect } from "react"
import MovieCard from "../components/MovieCard"
import MovieDetails from "../components/MovieDetails"
import MovieList from "../components/MovieList"
import MovieSearch from "../components/MovieSearch"
import Favorites from "../components/Favorites"
import { getMovieDetails, getMoviePage } from "../api"
import "../css/Tutorial.css"

function Tutorial({ favorites, setFavorites, movies, setMovies }) {
    const [presetMovies, setPresetMovies] = useState([])
    const [demoMovies, setDemoMovies] = useState([])
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [demoSearch, setDemoSearch] = useState("")
    const [demoYear, setDemoYear] = useState("")
    const [demoMovie, setDemoMovie] = useState({})

    async function handleSearchDemo(query) {
        if (!query?.trim()) return
        const results = await getMoviePage(1, query)
        const movies = results.Search || []
        // Visa bara första resultatet
        setDemoMovies(movies.slice(0, 4))
    }

    async function handleSearchSingle(query) {
        if (!query?.trim())
            return
        const result = await getMovie(query)
            setDemoMovie(result.Search || {})
    }

    const sampleMovie = {
        Title: "The Shaggy Dog",
        Year: "2006",
        Poster:
            "https://upload.wikimedia.org/wikipedia/en/b/b6/The_Shaggy_Dog_%282006_movie_poster%29.jpg",
        imdbID: "tt0393735",
    }

    async function handleSampleDetails() {
        const details = await getMovieDetails(sampleMovie.imdbID)
        setSelectedMovie(details)
    }

    const isSampleFavorite = favorites?.some((f) => f.imdbID === sampleMovie.imdbID)

    useEffect(() => {
        const addPresetMovies = async () => {
              const presetMovieIds = ["tt0469494", "tt0317705", "tt0780536"]
              
              const movies = (await Promise.all(
                presetMovieIds.map(id => getMovieDetails(id))
              ))
              
              const validMovies = movies.filter(movie => movie && movie.imdbID)
              
            setPresetMovies(validMovies)
        }
    
        addPresetMovies()
      }, []) 
    
    return (
        <div
            className="tutorial"
            style={{
                color: "rgba(228, 220, 194, 1)",
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
                maxWidth: "70%",
                marginLeft: "auto",
                marginRight: "auto",
            }}
        >
            <section className="movie-search-tutorial" style={{ textAlign: "left" }}>
                <h2>MovieSearch</h2>
                <p>
                    MovieSearch hanterar användarens sökningar. 
                    När sökfältet har fått en input som skickas så anropas propen onSearch
                    som tar med sig sök och/eller års variabeln till någon funktion som hanterar queryn. 
                    Och det är där det finns rum för anpassning i programmet. 
                </p>

                <p>Testa gärna</p>

                <div className="tutorial-search-wrapper">
                    <MovieSearch
                        onSearch={handleSearchDemo}
                        search={demoSearch}
                        setSearch={setDemoSearch}
                        year={demoYear}
                        setYear={setDemoYear}
                    />
                </div>
                <MovieList
                    movies={demoMovies}
                    favorites={favorites}
                    setFavorites={setFavorites}
                    isFavoritesPage={false}
                />

                <p>
                    <br></br>
                    <br></br>
                    Ett exempel på MovieSearch tillsammans med MovieList:
                </p>
                <pre>
                    <code>{`import { useState } from "react"
import MovieSearch from "../components/MovieSearch"
import MovieList from "../components/MovieList"
import { getMoviePage } from "../api"

function SearchPage() {
    // State för sökresultat
    const [movies, setMovies] = useState([])
    
    // State för MovieSearch inputs (search & year)
    const [search, setSearch] = useState("")
    const [year, setYear] = useState("")
    
    // State för favoriter
    const [favorites, setFavorites] = useState([])

    // funktionen som anropas när användaren söker, vilket vi når med onSearch propen
    async function handleSearch(query, yearQuery) {
        const results = await getMoviePage(1, query, yearQuery)
        setMovies(results.Search || [])
    }

    return (
        <>
            <MovieSearch 
                onSearch={handleSearch}
                search={search}
                setSearch={setSearch}
                year={year}
                setYear={setYear}
            />
            <MovieList 
                movies={movies}
                favorites={favorites}
                setFavorites={setFavorites}
                isFavoritesPage={false}
            />
        </>
    )
}`}</code>
                </pre>
                <p>

                </p>
            </section>

            <section className="movie-list-tutorial" style={{ textAlign: "left" }}>
                <h2>MovieList</h2>
                <p>
                    MovieList renderar en lista av MovieCard. Skicka in film-arrayen,
                    favoriter och setFavorites. Sätt
                    'isFavoritesPage' till 'true' om listan endast ska bestå av favoriter. Om den ska 
                    användas tillsammans med en Favorites komponent det vill säga. 
                </p>

                <MovieList
                    movies={presetMovies}
                    favorites={favorites}
                    setFavorites={setFavorites}
                    isFavoritesPage={false}
                />

                <h3>Kodexempel</h3>
                <pre>
                    <code>{`import { useState } from "react"
import MovieList from "../components/MovieList"

function MovieDisplay() {
    const [favorites, setFavorites] = useState([])
    
    const movies = [
        {
            Title: "Inception",
            Year: "2010",
            Poster: "https://...",
            imdbID: "tt1375666"
        },
        {
            Title: "The Matrix",
            Year: "1999",
            Poster: "https://...",
            imdbID: "tt0133093"
        }
    ]

    return (
        <MovieList
            movies={movies}
            favorites={favorites}
            setFavorites={setFavorites}
            isFavoritesPage={false}
        />
    )
}`}</code>
                </pre>
            </section>

            <section className="movie-card-tutorial" style={{ textAlign: "left" }}>
                <h2>MovieCard</h2>
                <p>
                    MovieCard visar en enskild film med titel, år och bild och låter
                    användaren favoritmarkera samt visa detaljer.
                </p>
                {/* <pre>
                    <code>{`<MovieCard
    movie={{ 
        Title: "The Shaggy Dog", 
        Year: "2006", 
        Poster: "https://...", 
        imdbID: "tt0393735" 
    }}
    setFavorites={setFavorites}
    isFavorite={false}
    onShowDetails={() => {}}
/>`}</code>
                </pre>
                <MovieCard
                    movie={sampleMovie}
                    setFavorites={setFavorites}
                    isFavorite={!!isSampleFavorite}
                    onShowDetails={handleSampleDetails}
                /> */}

                <div style={{ display: "flex", justifyContent: "center", margin: "1.5rem 0" }}>
                    <MovieCard
                        movie={sampleMovie}
                        setFavorites={setFavorites}
                        isFavorite={!!isSampleFavorite}
                        onShowDetails={handleSampleDetails}
                    />
                </div>

                <h3>Kodexempel</h3>
                <pre>
                    <code>{`import { useState } from "react"
import MovieCard from "../components/MovieCard"
import { getMovieDetails } from "../api"

function SingleMovie() {
    const [favorites, setFavorites] = useState([])
    const [selectedMovie, setSelectedMovie] = useState(null)
    
    const movie = {
        Title: "The Shaggy Dog",
        Year: "2006",
        Poster: "https://...",
        imdbID: "tt0393735"
    }
    
    // Kolla om filmen är i favoriter
    const isFavorite = favorites.some(f => f.imdbID === movie.imdbID)
    
    async function handleShowDetails() {
        const details = await getMovieDetails(movie.imdbID)
        setSelectedMovie(details)
    }

    return (
        <MovieCard
            movie={movie}
            setFavorites={setFavorites}
            isFavorite={isFavorite}
            onShowDetails={handleShowDetails}
        />
    )
}`}</code>
                </pre>

                <p>Men nu vill man nog använda det här kortet för att visa fler filmer åt gången och då 
                    får man använda kortet med hjälp av någon funktion som applicerar en lista med
                    filmer till flera instanser av denna komponent.
                </p>
                <pre>
                    <code>{`const movies = [
    { Title: "Inception", Year: "2010", Poster: "https://...", imdbID: "tt1375666" },
    { Title: "The Matrix", Year: "1999", Poster: "https://...", imdbID: "tt0133093" }
]

return (
    <div style={{ display: "flex", gap: "1rem" }}>
        {movies.map(movie => (
            <MovieCard
                key={movie.imdbID}
                movie={movie}
                setFavorites={setFavorites}
                isFavorite={favorites.some(f => f.imdbID === movie.imdbID)}
                onShowDetails={() => {}}
            />
        ))}
    </div>
)`}</code>
                </pre>
            </section>

            <section className="movie-details-tutorial" style={{ textAlign: "left" }}>
                <h2>MovieDetails</h2>
                <p>
                    MovieDetails visar detaljerad information om en film i en modal overlay. 
                    Den hämtar och visar utökad data som handling, betyg, skådespelare och regissör. 
                    Modalen stängs genom att klicka utanför eller på stäng-knappen.
                </p>

                <p>Klicka på "Details" på kortet i det tidigare exemplet, eller testa här:</p>
                <button onClick={handleSampleDetails} style={{ 
                    padding: "0.5rem 1rem", 
                    background: "#740f0fff", 
                    color: "white", 
                    border: "none", 
                    borderRadius: "4px", 
                    cursor: "pointer",
                    marginBottom: "1rem"
                }}>Visa detaljer för The Shaggy Dog</button>
                <MovieDetails movie={selectedMovie} onClose={() => setSelectedMovie(null)} />

                <pre>
                    <code>{`import { useState } from "react"
import MovieDetails from "../components/MovieDetails"
import MovieCard from "../components/MovieCard"
import { getMovieDetails } from "../api"

function MovieWithDetails() {
    const [selectedMovie, setSelectedMovie] = useState(null)
    
    const movie = {
        Title: "Inception",
        Year: "2010",
        Poster: "https://...",
        imdbID: "tt1375666"
    }
    
    // Hämta fullständiga detaljer när användaren klickar
    async function handleShowDetails() {
        const details = await getMovieDetails(movie.imdbID)
        setSelectedMovie(details)
    }
    
    function handleCloseDetails() {
        setSelectedMovie(null)
    }

    return (
        <>
            <MovieCard
                movie={movie}
                setFavorites={() => {}}
                isFavorite={false}
                onShowDetails={handleShowDetails}
            />
            <MovieDetails 
                movie={selectedMovie} 
                onClose={handleCloseDetails} 
            />
        </>
    )
}`}</code>
                </pre>
                
            </section>

            <section className="favorites-tutorial" style={{ textAlign: "left" }}>
                <h2>Favorites</h2>
                <p>
                    Favorites är en wrapper-komponent som visar användarens sparade favoriter. 
                    Den återanvänder MovieList men med isFavoritesPage={`{true}`} för att 
                    visa "Remove from favorites" istället för "Add to favorites". 
                </p>

                <p>Dina favoritmarkerade filmer visas här (hjärtat):</p>
                <Favorites favorites={favorites} setFavorites={setFavorites} />

                <h3>Kodexempel</h3>
                <pre>
                    <code>{`import { useState, useEffect } from "react"
import Favorites from "../components/Favorites"

function FavoritesPage() {
    // Ladda favoriter från localStorage vid start
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('favorites')
        return saved ? JSON.parse(saved) : []
    })
    
    // Spara till localStorage när favoriter ändras
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])
    
    return (
        <div>
            <h1>Mina Favoriter</h1>
            {favorites.length === 0 ? (
                <p>Du har inga favoriter än. Sök efter filmer och lägg till!</p>
            ) : (
                <Favorites 
                    favorites={favorites} 
                    setFavorites={setFavorites} 
                />
            )}
        </div>
    )
}`}</code>
                </pre>
                
            </section>
        </div>
    )
}

export default Tutorial