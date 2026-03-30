import { useState, useEffect, useCallback } from 'react'
import { getMoviePage } from '../api'
import MovieList from "../components/MovieList.jsx"
import MovieSearch from "../components/MovieSearch.jsx"

function Home({favorites, setFavorites, movies, setMovies}) {
    const [search, setSearch] = useState("")
    const [year, setYear] = useState("")
    const [pageNumber, setPageNumber] = useState(1)
    const [query, setQuery] = useState('')
    const [queryYear, setQueryYear] = useState('')

    const handleSearch = useCallback(async (newQuery, yearQuery) => {
        const firstPageResults = await getMoviePage(1, newQuery, yearQuery)
        setMovies(firstPageResults.Search || [])
        setYear(yearQuery || "")
        setPageNumber(1)
        setQuery(newQuery)
        setQueryYear(yearQuery || '')
    }, [setMovies])

    useEffect(() => {
        if (movies.length === 0) {
            handleSearch('default')
        }
    }, [handleSearch, movies.length])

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
