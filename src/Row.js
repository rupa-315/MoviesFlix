import React, { useEffect, useState } from 'react';
import axios from './axios';
import './Row.css';
import Youtube from "react-youtube";
import movieTrailer from "movie-trailer";

function Row({title,fetchUrl,isLargeRow}){
    const [movies, setMovies] = useState([]);
    const [trailerUrl, setTrailerUrl] = useState("");

    useEffect(()=>{
        async function fetchData(){
            try {
                const request = await axios.get(fetchUrl);
                setMovies(request.data.Search || []);
            } catch (error) {
                console.error("Unable to load movies:", error);
                setMovies([]);
            }
        }
        fetchData();
    },[fetchUrl]);

    const opts = {
        height: "390",
        width: "100%",
        playerVars:{
            autoplay: 1,
        },
    };

    const handleClick = (movie) =>{
        if(trailerUrl){ 
            setTrailerUrl("");
        }else{
            movieTrailer(movie?.Title || "")
            .then((url)=>{
                const urlParams = new URLSearchParams(new URL(url).search);
                setTrailerUrl(urlParams.get("v"));
            })
            .catch((error)=> console.log(error));
        }
    };


    return(
        <div className="row">
            <h2>{title}</h2>
            <div className="row_posters">
                {movies
                    .filter(movie => movie.Poster && movie.Poster !== "N/A")
                    .map(movie =>(
                    <img 
                        key={movie.imdbID}
                        onClick={() => handleClick(movie)}
                        className={`row_poster ${isLargeRow && "row_posterLarge"}`}
                        src={movie.Poster}
                        alt={movie.Title} 
                    />
                ))}
            </div>
            {trailerUrl && <Youtube videoId = {trailerUrl} opts={opts}/>}
        </div>
    )
}
export default Row;