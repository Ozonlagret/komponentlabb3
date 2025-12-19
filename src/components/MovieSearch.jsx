function MovieSearch({onSearch, search, year, setSearch, setYear}){
    
    function handleInputChange(event) {
        setSearch(event.target.value)
    }

    function handleYearInputChange(event) {
        setYear(event.target.value)
    }

    function handleSubmit(event) {
        event.preventDefault()
        const title = search.trim()
        const yearValue = year.trim()
        if (!title) return
        if (title.length < 3) {
            alert('Please enter at least 3 characters to search')
            return
        }
        if (yearValue) onSearch(title, yearValue);
        else onSearch(title)
    }

    return(
        <form onSubmit={handleSubmit} className="movie-search">
            <input
                type="text"
                value={search}
                onChange={handleInputChange}
                placeholder="Search movie"
            />
            <input style={{width: "40px"}}
                type="text"
                inputMode="numeric"
                maxLength={4} 
                value={year}
                onChange={handleYearInputChange}
                placeholder="Year"
                ></input>
            <button type="submit">Search</button>
        </form>
    );
}

export default MovieSearch