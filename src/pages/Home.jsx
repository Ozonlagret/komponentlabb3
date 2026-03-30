import { useState, useEffect } from 'react'
import { getMoviePage } from '../api'
import MovieList from "../components/MovieList.jsx"
import MovieSearch from "../components/MovieSearch.jsx"

function Home({favorites, setFavorites, movies, setMovies}) {
    const [search, setSearch] = useState("")
    const [year, setYear] = useState("")
    const [pageNumber, setPageNumber] = useState(1)
    const [query, setQuery] = useState('')
    const [queryYear, setQueryYear] = useState('')

    async function handleSearch(newQuery, yearQuery) {
        const firstPageResults = await getMoviePage(1, newQuery, yearQuery)
        // Search is a property from OMDB response, giving array containing results matching search query
        setMovies(firstPageResults.Search || [])
        setYear(yearQuery || "")

        // pageNumber(2) would be after we've pressed show more once, so it resets upon new search
        setPageNumber(1)
        setQuery(newQuery)
        setQueryYear(yearQuery || '')
    }

    useEffect(() => {
        if (movies.length === 0) {
            const loadDefaultMovies = async () => {
                const firstPageResults = await getMoviePage(1, 'test')
                setMovies(firstPageResults.Search || [])
                setQuery('test')
                setQueryYear('')
                setPageNumber(1)
            }

            loadDefaultMovies()
        }
    }, [movies.length, setMovies])

    async function handleShowMore() {
        if (!query || !query.trim()) return

        const nextPage = pageNumber + 1
        const nextPageResults = await getMoviePage(nextPage, query, queryYear)

        const newMovies = Array.isArray(nextPageResults?.Search) ? nextPageResults.Search : []

        setMovies(previous => 
            [...previous, ...newMovies.filter(m => !previous.some(e => e.imdbID === m.imdbID))]
        )
        setPageNumber(nextPage)
    }

    return (
        <>
            <MovieSearch 
                onSearch={handleSearch} 
                search={search} 
                year={year}
                setSearch={setSearch}
                setYear={setYear}
            />
            <MovieList 
                movies={movies} 
                favorites={favorites} 
                setFavorites={setFavorites}
                isFavoritesPage={false}
            />
            <button className="show-more-btn" onClick={handleShowMore}>Show more</button>
        </>
    )
}

export default Home
