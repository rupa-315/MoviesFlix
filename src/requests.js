
const API_KEY = process.env.REACT_APP_OMDB_API_KEY || "1673b7ca";
const BASE_URL = "https://www.omdbapi.com/";

const requests = {
  fetchTrending: `${BASE_URL}?apikey=${API_KEY}&s=avengers&type=movie`,
  
  fetchNetflixOriginals: `${BASE_URL}?apikey=${API_KEY}&s=dark&type=series`,
  
  fetchTopRated: `${BASE_URL}?apikey=${API_KEY}&s=inception&type=movie`,
  
  fetchActionMovies: `${BASE_URL}?apikey=${API_KEY}&s=action&type=movie`,
  
  fetchComedyMovies: `${BASE_URL}?apikey=${API_KEY}&s=comedy&type=movie`,
  
  fetchHorrorMovies: `${BASE_URL}?apikey=${API_KEY}&s=horror&type=movie`,
  
  fetchRomanceMovies: `${BASE_URL}?apikey=${API_KEY}&s=romance&type=movie`,
  
  fetchDocumentaries: `${BASE_URL}?apikey=${API_KEY}&s=documentary&type=movie`,
};

export default requests;
