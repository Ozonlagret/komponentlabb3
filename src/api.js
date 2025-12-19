const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = 'https://www.omdbapi.com/'

async function fetchFromOMDb(params) {
  const url = `${BASE_URL}?apikey=${API_KEY}&${params}`
  const res = await fetch(url)
  const data = await res.json()
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}

export async function searchMovies(query) {
  return fetchFromOMDb(`s=${encodeURIComponent(query)}`)
}

export async function getMovieDetails(id) {
  return fetchFromOMDb(`i=${id}&plot=full`)
}

export async function getMoviePage(page, query, year) {
  const y = year ? `&y=${encodeURIComponent(year)}` : '';
  return fetchFromOMDb(`s=${encodeURIComponent(query)}&page=${page}${y}`)
}

export async function getMovie(query, year) {
  const y = year ? `&y=${encodeURIComponent(year)}` : '';
  return fetchFromOMDb(`t=${encodeURIComponent(query)}${y}`);
}



